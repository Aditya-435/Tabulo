export const EMAIL_RE = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/;

export const validators = {
  required: (label) => (v) => (String(v ?? '').trim() ? '' : `${label} is required.`),
  email: (v) => {
    if (!String(v ?? '').trim()) return 'Email is required.';
    return EMAIL_RE.test(v) ? '' : 'Enter a valid email, like name@studio.com.';
  },
  minLength: (label, n) => (v) => (String(v ?? '').length >= n ? '' : `${label} must be at least ${n} characters.`),
  positiveNumber: (label) => (v) => (Number(v) > 0 ? '' : `${label} must be greater than 0.`),
};

/** Scores a password 0–4 and returns a label + list of unmet hints. */
export function passwordStrength(pw = '') {
  const checks = [
    { ok: pw.length >= 8, hint: '8+ characters' },
    { ok: /[A-Z]/.test(pw) && /[a-z]/.test(pw), hint: 'upper & lower case' },
    { ok: /\d/.test(pw), hint: 'a number' },
    { ok: /[^A-Za-z0-9]/.test(pw), hint: 'a symbol' },
  ];
  const score = pw ? checks.filter((c) => c.ok).length : 0;
  const labels = ['Too short', 'Weak', 'Fair', 'Good', 'Strong'];
  return { score, label: labels[score], missing: checks.filter((c) => !c.ok).map((c) => c.hint) };
}
