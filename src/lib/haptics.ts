// Haptics utility – wraps navigator.vibrate() with graceful fallback
// iOS and some desktops don't support vibrate, so every call is no-op safe.

export function hapticTap() {
  try {
    navigator?.vibrate?.(10);
  } catch {}
}

export function hapticSuccess() {
  try {
    navigator?.vibrate?.([10, 30, 10]);
  } catch {}
}

export function hapticError() {
  try {
    navigator?.vibrate?.([50, 20, 50]);
  } catch {}
}
