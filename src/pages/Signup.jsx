import { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { Mail, User, ArrowRight } from 'lucide-react';
import { Input } from '../components/ui/Input';
import { Button } from '../components/ui/Button';
import { PasswordInput } from '../components/auth/PasswordInput';
import { StrengthMeter } from '../components/auth/StrengthMeter';
import { useAuth } from '../context/AuthContext';
import { useToast } from '../context/ToastContext';
import { useForm } from '../hooks/useForm';
import { validators, passwordStrength } from '../lib/validation';
import styles from '../components/auth/Auth.module.css';

const RULES = {
  name: [validators.required('Full name'), validators.minLength('Full name', 2)],
  email: validators.email,
  password: [
    validators.required('Password'),
    validators.minLength('Password', 8),
    (v) => (passwordStrength(v).score < 3 ? 'Make it stronger — try adding a number or symbol.' : ''),
  ],
  confirm: (v, all) => (!v ? 'Please confirm your password.' : v !== all.password ? 'Passwords don’t match.' : ''),
  terms: (v) => (v ? '' : 'Please accept the terms to continue.'),
};
const INITIAL = { name: '', email: '', password: '', confirm: '', terms: false };

export default function Signup() {
  const { signup } = useAuth();
  const toast = useToast();
  const navigate = useNavigate();
  const [loading, setLoading] = useState(false);
  const form = useForm(INITIAL, RULES);

  const onSubmit = async (e) => {
    e.preventDefault();
    if (!form.validateAll()) {
      toast.error('Check the highlighted fields', 'A few details need fixing before we can continue.');
      return;
    }
    setLoading(true);
    try {
      const user = await signup(form.values);
      toast.success(`Welcome to Tabulo, ${user.name.split(' ')[0]}`, 'Your studio is ready.');
      navigate('/dashboard', { replace: true });
    } catch (err) {
      form.setServerErrors({ [err.field || 'email']: err.message });
      setLoading(false);
    }
  };

  return (
    <>
      <header className={styles.head}>
        <p className={`eyebrow ${styles.eyebrow}`}>Free for up to 5 clients</p>
        <h1 className={styles.title}>Create your studio</h1>
        <p className={styles.subtitle}>Already have an account? <Link to="/login">Log in</Link></p>
      </header>

      <form className={styles.form} onSubmit={onSubmit} noValidate>
        <Input label="Full name" autoComplete="name" placeholder="Maya Okonkwo" icon={<User />} {...form.field('name')} />
        <Input label="Work email" type="email" autoComplete="email" placeholder="you@studio.com" icon={<Mail />} {...form.field('email')} />
        <PasswordInput label="Password" autoComplete="new-password" placeholder="At least 8 characters" {...form.field('password')} />
        <StrengthMeter password={form.values.password} />
        <PasswordInput label="Confirm password" autoComplete="new-password" placeholder="Type it again" {...form.field('confirm')} />
        <div>
          <label className={styles.check}>
            <input type="checkbox" name="terms" checked={form.values.terms} onChange={form.handleChange}
              aria-invalid={form.errors.terms ? true : undefined} aria-describedby={form.errors.terms ? 'terms-error' : undefined} />
            <span>I agree to the <a href="#terms" className={styles.textLink}>Terms</a> and <a href="#privacy" className={styles.textLink}>Privacy Policy</a></span>
          </label>
          {form.errors.terms && <p id="terms-error" role="alert" className={styles.meterText} style={{ color: 'var(--color-danger)', marginTop: 6, fontWeight: 500 }}>{form.errors.terms}</p>}
        </div>
        <Button type="submit" size="lg" block loading={loading} iconRight={<ArrowRight />}>Create account</Button>
      </form>
    </>
  );
}
