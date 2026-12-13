import { useCallback, useMemo, useState } from 'react';

/**
 * Minimal form hook: validates on every change (once a field has been touched or
 * the form submitted) so errors appear inline as the user types.
 */
export function useForm(initialValues, rules) {
  const [values, setValues] = useState(initialValues);
  const [touched, setTouched] = useState({});
  const [submitted, setSubmitted] = useState(false);
  const [serverErrors, setServerErrors] = useState({});

  const validateField = useCallback(
    (name, vals) => {
      const fns = [].concat(rules[name] || []);
      for (const fn of fns) {
        const msg = fn(vals[name], vals);
        if (msg) return msg;
      }
      return '';
    },
    [rules],
  );

  const allErrors = useMemo(() => {
    const out = {};
    Object.keys(rules).forEach((k) => {
      const msg = validateField(k, values);
      if (msg) out[k] = msg;
    });
    return out;
  }, [values, rules, validateField]);

  const errors = useMemo(() => {
    const visible = {};
    Object.keys(rules).forEach((k) => {
      if ((touched[k] || submitted) && allErrors[k]) visible[k] = allErrors[k];
      else if (serverErrors[k]) visible[k] = serverErrors[k];
    });
    return visible;
  }, [allErrors, touched, submitted, serverErrors, rules]);

  const handleChange = useCallback((e) => {
    const { name, type, checked, value } = e.target;
    setValues((v) => ({ ...v, [name]: type === 'checkbox' ? checked : value }));
    setTouched((t) => (t[name] ? t : { ...t, [name]: true }));
    setServerErrors((s) => (s[name] ? { ...s, [name]: '' } : s));
  }, []);

  const handleBlur = useCallback((e) => {
    const { name } = e.target;
    setTouched((t) => ({ ...t, [name]: true }));
  }, []);

  /** Returns true when valid; marks every field as submitted so errors show. */
  const validateAll = useCallback(() => {
    setSubmitted(true);
    return Object.keys(allErrors).length === 0;
  }, [allErrors]);

  const reset = useCallback((next = initialValues) => {
    setValues(next);
    setTouched({});
    setSubmitted(false);
    setServerErrors({});
  }, [initialValues]);

  const field = (name) => ({
    name,
    value: values[name] ?? '',
    onChange: handleChange,
    onBlur: handleBlur,
    error: errors[name],
  });

  return {
    values, setValues, errors, isValid: Object.keys(allErrors).length === 0,
    handleChange, handleBlur, validateAll, reset, field, setServerErrors,
  };
}
