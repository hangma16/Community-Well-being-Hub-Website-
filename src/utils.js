const d = (iso) => new Date(iso + 'T00:00');
export const day = (iso) => d(iso).getDate();
export const monthShort = (iso) => d(iso).toLocaleDateString('en-GB', { month: 'short' });
export const dateLong = (iso) => d(iso).toLocaleDateString('en-GB', { weekday: 'long', day: 'numeric', month: 'long', year: 'numeric' });
export const dateMed = (iso) => d(iso).toLocaleDateString('en-GB', { weekday: 'short', day: 'numeric', month: 'short' });
export const validEmail = (s) => /^\S+@\S+\.\S+$/.test(s);
// Move keyboard focus to the first invalid field so errors are noticed (WCAG 3.3.1)
export const focusFirstError = (form) => form?.querySelector('[aria-invalid="true"]')?.focus();
