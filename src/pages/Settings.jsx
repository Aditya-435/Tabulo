import { useRef, useState } from 'react';
import { Upload, Trash2, CheckCircle2, Save } from 'lucide-react';
import { useAuth } from '../context/AuthContext';
import { useTheme } from '../context/ThemeContext';
import { useToast } from '../context/ToastContext';
import { useForm } from '../hooks/useForm';
import { validators } from '../lib/validation';
import { storage } from '../lib/storage';
import { FAIL_KEY } from '../lib/api';
import { PageHeader } from '../components/dashboard/PageHeader';
import { Card, CardHeader, Input, Button, Switch, Avatar } from '../components/ui';
import styles from './Settings.module.css';

const PREFS_KEY = 'tabulo:prefs';
const DEFAULT_PREFS = { emailNotifs: true, paymentAlerts: true, weeklySummary: false };
const MAX_AVATAR_BYTES = 2 * 1024 * 1024;
const RULES = { name: [validators.required('Name'), validators.minLength('Name', 2)], email: validators.email };

export default function Settings() {
  const { user, updateProfile } = useAuth();
  const { theme, setTheme } = useTheme();
  const toast = useToast();
  const fileRef = useRef(null);

  const form = useForm({ name: user?.name || '', email: user?.email || '' }, RULES);
  const [avatar, setAvatar] = useState(user?.avatar || null);
  const [avatarError, setAvatarError] = useState('');
  const [prefs, setPrefs] = useState(() => ({ ...DEFAULT_PREFS, ...storage.get(PREFS_KEY, {}) }));
  const [simulateErrors, setSimulateErrors] = useState(() => storage.get(FAIL_KEY, false));
  const [saving, setSaving] = useState(false);
  const [savedAt, setSavedAt] = useState(null);

  const onAvatar = (e) => {
    const file = e.target.files?.[0];
    e.target.value = '';
    if (!file) return;
    if (!file.type.startsWith('image/')) { setAvatarError('Please choose an image file (PNG, JPG or WebP).'); return; }
    if (file.size > MAX_AVATAR_BYTES) { setAvatarError('That image is over 2 MB — try a smaller one.'); return; }
    setAvatarError('');
    // Downscale to 192px so it stays small in localStorage.
    const img = new Image();
    const url = URL.createObjectURL(file);
    img.onload = () => {
      const size = 192;
      const canvas = document.createElement('canvas');
      canvas.width = size; canvas.height = size;
      const ctx = canvas.getContext('2d');
      const s = Math.min(img.width, img.height);
      ctx.drawImage(img, (img.width - s) / 2, (img.height - s) / 2, s, s, 0, 0, size, size);
      setAvatar(canvas.toDataURL('image/jpeg', 0.85));
      URL.revokeObjectURL(url);
    };
    img.src = url;
  };

  const onSave = async (e) => {
    e.preventDefault();
    if (!form.validateAll()) {
      toast.error('Check your profile details', 'Some fields need attention.');
      return;
    }
    setSaving(true);
    await new Promise((r) => setTimeout(r, 600));
    updateProfile({ name: form.values.name.trim(), email: form.values.email.trim(), avatar });
    storage.set(PREFS_KEY, prefs);
    setSaving(false);
    setSavedAt(new Date());
    toast.success('Settings saved', 'Your profile and preferences are up to date.');
  };

  const setPref = (key) => (val) => setPrefs((p) => ({ ...p, [key]: val }));

  return (
    <form onSubmit={onSave} noValidate>
      <PageHeader
        eyebrow="Account"
        title="Settings"
        description="Manage your profile, notifications and how Tabulo looks."
        actions={<Button type="submit" loading={saving} iconLeft={<Save />}>Save changes</Button>}
      />

      {savedAt && (
        <div className={styles.success} role="status">
          <CheckCircle2 aria-hidden="true" />
          <span>Changes saved at {savedAt.toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })}.</span>
        </div>
      )}

      <div className={styles.grid}>
        <Card aria-labelledby="profile-title" className={styles.section}>
          <CardHeader titleId="profile-title" eyebrow="01" title="Profile" description="This is how you appear on invoices and to teammates." />
          <div className={styles.avatarRow}>
            <Avatar name={form.values.name || user?.name} src={avatar} size={80} />
            <div className={styles.avatarCtrls}>
              <div className={styles.avatarBtns}>
                <input ref={fileRef} id="avatar-upload" type="file" accept="image/png,image/jpeg,image/webp" onChange={onAvatar} className="sr-only" aria-describedby="avatar-hint" />
                <Button variant="secondary" size="sm" iconLeft={<Upload />} onClick={() => fileRef.current?.click()}>Upload photo</Button>
                {avatar && <Button variant="ghost" size="sm" iconLeft={<Trash2 />} onClick={() => setAvatar(null)}>Remove</Button>}
              </div>
              <p id="avatar-hint" className={avatarError ? styles.avatarError : styles.hint} role={avatarError ? 'alert' : undefined}>
                {avatarError || 'PNG, JPG or WebP, up to 2 MB. Preview updates instantly.'}
              </p>
            </div>
          </div>
          <div className={styles.fields}>
            <Input label="Full name" autoComplete="name" {...form.field('name')} />
            <Input label="Email" type="email" autoComplete="email" {...form.field('email')} />
          </div>
        </Card>

        <div className={styles.side}>
          <Card aria-labelledby="prefs-title" className={styles.section}>
            <CardHeader titleId="prefs-title" eyebrow="02" title="Notifications" />
            <Switch label="Email notifications" description="Product updates and account activity." checked={prefs.emailNotifs} onChange={setPref('emailNotifs')} />
            <Switch label="Payment alerts" description="Tell me the moment a client pays." checked={prefs.paymentAlerts} onChange={setPref('paymentAlerts')} />
            <Switch label="Weekly summary" description="A Monday digest of what’s due." checked={prefs.weeklySummary} onChange={setPref('weeklySummary')} />
          </Card>

          <Card aria-labelledby="appearance-title" className={styles.section}>
            <CardHeader titleId="appearance-title" eyebrow="03" title="Appearance" />
            <Switch
              label="Dark theme"
              description="Applies immediately and is remembered on this device."
              checked={theme === 'dark'}
              onChange={(on) => setTheme(on ? 'dark' : 'light')}
            />
          </Card>

          <Card aria-labelledby="dev-title" className={`${styles.section} ${styles.dev}`}>
            <CardHeader titleId="dev-title" eyebrow="Demo" title="Developer options" description="For reviewers: exercise the error and empty states." />
            <Switch
              label="Simulate network errors"
              description="Data requests will fail so you can see the “Try again” states."
              checked={simulateErrors}
              onChange={(on) => {
                setSimulateErrors(on);
                storage.set(FAIL_KEY, on);
                toast.info(on ? 'Error simulation on' : 'Error simulation off', on ? 'Visit Overview or Invoices to see the error state.' : 'Requests will succeed again.');
              }}
            />
          </Card>
        </div>
      </div>
    </form>
  );
}
