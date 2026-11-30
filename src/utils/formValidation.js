/**
 * Synchronizes native `:user-invalid` validation state (and provides a fallback
 * for browsers lacking `:user-invalid`) with `aria-invalid`, `aria-describedby`,
 * and a single polite live-region announcer so screen readers receive errors only
 * after user interaction.
 */

let announcerEl = null;
let announceTimer = null;
let announcedField = null;
const flagged = new WeakSet();
const announced = new WeakSet();
const dirtyState = new WeakMap();

const CONTROL_SELECTOR = 'input, select, textarea';

function getAnnouncer() {
  if (typeof document === 'undefined') return null;
  if (!announcerEl || !document.body.contains(announcerEl)) {
    announcerEl = document.createElement('div');
    announcerEl.setAttribute('aria-live', 'polite');
    announcerEl.className = 'visually-hidden';
    document.body.append(announcerEl);
  }
  return announcerEl;
}

function linkError(el, shown) {
  const errorId = el.dataset.error;
  if (!errorId) return;
  const ids = (el.getAttribute('aria-describedby') || '')
    .split(/\s+/)
    .filter((id) => id && id !== errorId);
  if (shown) ids.push(errorId);
  if (ids.length) el.setAttribute('aria-describedby', ids.join(' '));
  else el.removeAttribute('aria-describedby');
}

function spokenText(node) {
  const copy = node.cloneNode(true);
  copy.querySelectorAll('[aria-hidden="true"]').forEach((n) => n.remove());
  copy
    .querySelectorAll('[role="img"][aria-label]')
    .forEach((n) => n.replaceWith(`${n.getAttribute('aria-label')}: `));
  return copy.textContent.replace(/\s+/g, ' ').trim();
}

function announceError(el) {
  const error = document.getElementById(el.dataset.error);
  const announcer = getAnnouncer();
  if (!error || !announcer) return;

  const label = el.labels?.[0] ? `${spokenText(el.labels[0])}: ` : '';
  clearTimeout(announceTimer);
  announcer.textContent = '';
  announcedField = el;
  announceTimer = setTimeout(() => {
    announcer.textContent = label + spokenText(error);
  }, 500);
}

function supportsUserInvalid() {
  try {
    return typeof CSS !== 'undefined' && CSS.supports('selector(:user-invalid)');
  } catch {
    return false;
  }
}

export function syncFieldAria(el, announce = false) {
  if (!el || !el.matches?.(CONTROL_SELECTOR)) return;

  const hasNative = supportsUserInvalid();
  const invalid = hasNative
    ? el.matches(':user-invalid')
    : el.classList.contains('user-invalid-fallback');

  if (invalid) {
    if (announce && !announced.has(el)) {
      announceError(el);
      announced.add(el);
    }
    el.setAttribute('aria-invalid', 'true');
    linkError(el, true);
    flagged.add(el);
  } else if (flagged.has(el) || el.getAttribute('aria-invalid') !== 'true') {
    el.setAttribute('aria-invalid', 'false');
    linkError(el, false);
    flagged.delete(el);
    announced.delete(el);
    if (announcedField === el && announcerEl) {
      clearTimeout(announceTimer);
      announcerEl.textContent = '';
    }
  }
}

export function attachAccessibleFormSync(formEl) {
  if (!formEl) return () => {};
  const hasNative = supportsUserInvalid();

  formEl.querySelectorAll(CONTROL_SELECTOR).forEach((el) => {
    el.setAttribute('aria-invalid', 'false');
    syncFieldAria(el);
  });

  const onBlur = (e) => {
    const el = e.target;
    if (!el.matches?.(CONTROL_SELECTOR)) return;

    if (!hasNative && el.checkValidity) {
      const state = dirtyState.get(el) || { hasInteracted: false, hasBlurred: false };
      state.hasBlurred = true;
      dirtyState.set(el, state);
      if (state.hasInteracted) {
        const isValid = el.validity.valid;
        el.classList.toggle('user-invalid-fallback', !isValid);
        el.classList.toggle('user-valid-fallback', isValid);
      }
    }
    syncFieldAria(el, true);
  };

  const onInput = (e) => {
    const el = e.target;
    if (!el.matches?.(CONTROL_SELECTOR)) return;

    if (!hasNative && el.checkValidity) {
      const state = dirtyState.get(el) || { hasInteracted: false, hasBlurred: false };
      state.hasInteracted = true;
      dirtyState.set(el, state);
      if (state.hasBlurred) {
        const isValid = el.validity.valid;
        el.classList.toggle('user-invalid-fallback', !isValid);
        el.classList.toggle('user-valid-fallback', isValid);
      }
    }

    if (el.hasAttribute('aria-invalid')) {
      syncFieldAria(el, false);
    }
  };

  const onChange = (e) => {
    const el = e.target;
    if (!el.matches?.(CONTROL_SELECTOR)) return;
    if (!hasNative && el.checkValidity) {
      const state = dirtyState.get(el) || { hasInteracted: false, hasBlurred: false };
      state.hasInteracted = true;
      dirtyState.set(el, state);
      if (state.hasBlurred) {
        const isValid = el.validity.valid;
        el.classList.toggle('user-invalid-fallback', !isValid);
        el.classList.toggle('user-valid-fallback', isValid);
      }
    }
    syncFieldAria(el, true);
  };

  const onInvalid = (e) => {
    const el = e.target;
    if (!el.matches?.(CONTROL_SELECTOR)) return;
    if (!hasNative && el.checkValidity) {
      dirtyState.set(el, { hasInteracted: true, hasBlurred: true });
      el.classList.add('user-invalid-fallback');
      el.classList.remove('user-valid-fallback');
    }
    announced.add(el);
    syncFieldAria(el, false);
  };

  const onReset = () => {
    setTimeout(() => {
      [...formEl.elements].forEach((el) => {
        dirtyState.delete(el);
        el.classList.remove('user-invalid-fallback', 'user-valid-fallback');
        syncFieldAria(el, false);
      });
    });
  };

  formEl.addEventListener('blur', onBlur, true);
  formEl.addEventListener('input', onInput);
  formEl.addEventListener('change', onChange, true);
  formEl.addEventListener('invalid', onInvalid, true);
  formEl.addEventListener('reset', onReset, true);

  return () => {
    formEl.removeEventListener('blur', onBlur, true);
    formEl.removeEventListener('input', onInput);
    formEl.removeEventListener('change', onChange, true);
    formEl.removeEventListener('invalid', onInvalid, true);
    formEl.removeEventListener('reset', onReset, true);
  };
}
