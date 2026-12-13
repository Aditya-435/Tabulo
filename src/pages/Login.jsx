import { useState } from 'react';
import { Link, useLocation, useNavigate } from 'react-router-dom';
import { Mail, ArrowRight, Sparkles } from 'lucide-react';
import { Input } from '../components/ui/Input';
import { Button } from '../components/ui/Button';
import { PasswordInput } from '../components/auth/PasswordInput';
import { useAuth } from '../context/AuthContext';
import { useToast } from '../context/ToastContext';
import { useForm } from '../hooks/useForm';
import { validators } from '../lib/validation';
import styles from '../components/auth/Auth.module.css';

const RULES = {
  email: validators.email,
  password: validators.required('Password'),
};
const INITIAL = { email: '', password: '', remember: true };

export default function Login() {
  const { login } = useAuth();
  const toast = useToast();
  const navigate = useNavigate();
  const location = useLocation();
  const [loading, setLoading] = useState(false);
  const form = useForm(INITIAL, RULES);

  const onSubmit = async (e) => {
    e.preventDefault();
    if (!form.validateAll()) return;
    setLoading(true);
    try {
      const user = await login(form.values);
      toast.success(`Welcome back, ${user.name.split(' ')[0]}`, 'You’re signed in.');
      navigate(location.state?.from || '/dashboard', { replace: true });
    } catch (err) {
      form.setServerErrors({ [err.field || 'password']: err.message });
      toast.error('Couldn’t sign you in', err.message);
      setLoading(false);
    }
  };

  const fillDemo = () => form.setValues({ email: 'demo@tabulo.studio', password: 'Demo#2026', remember: true });

  return (
    <>
      <header className={styles.head}>
        <p className={`eyebrow ${styles.eyebrow}`}>Welcome back</p>
        <h1 className={styles.title}>Log in to Tabulo</h1>
        <p className={styles.subtitle}>New here? <Link to="/signup">Create an account</Link></p>
      </header>

      <form className={styles.form} onSubmit={onSubmit} noValidate>
        <div className={styles.demo}>
          <span>Just looking around? Use the demo account.</span>
          <Button size="sm" variant="secondary" iconLeft={<Sparkles />} onClick={fillDemo}>Fill</Button>
        </div>
        <Input label="Email" type="email" autoComplete="email" placeholder="you@studio.com" icon={<Mail />} {...form.field('email')} />
        <PasswordInput label="Password" autoComplete="current-password" placeholder="Your password" {...form.field('password')} />
        <div className={styles.row}>
          <label className={styles.check}>
            <input type="checkbox" name="remember" checked={form.values.remember} onChange={form.handleChange} />
            Keep me signed in
          </label>
          <button type="button" className={styles.textLink} onClick={() => toast.info('Reset link sent', 'If an account exists, you’ll get an email shortly.')}>
            Forgot password?
          </button>
        </div>
        <Button type="submit" size="lg" block loading={loading} iconRight={<ArrowRight />}>Log in</Button>
      </form>
    </>
  );
}
