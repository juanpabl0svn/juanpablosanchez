import { useId, useState, type ComponentProps } from 'react';
import { AnimatePresence, motion, useReducedMotion } from 'motion/react';

interface Props {
  email: string;
  labels: {
    name: string;
    email: string;
    message: string;
    send: string;
    note: string;
    sent: string;
    errName: string;
    errEmail: string;
    errMessage: string;
    subject: string;
  };
}

type Field = 'name' | 'email' | 'message';

// No server: the form writes the email for the visitor and opens their mail app.
export default function ContactForm({ email, labels }: Props) {
  const id = useId();
  const reduce = useReducedMotion();
  const [values, setValues] = useState<Record<Field, string>>({ name: '', email: '', message: '' });
  const [errors, setErrors] = useState<Partial<Record<Field, string>>>({});
  const [sent, setSent] = useState(false);

  const validate = (v: Record<Field, string>) => {
    const e: Partial<Record<Field, string>> = {};
    if (!v.name.trim()) e.name = labels.errName;
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(v.email.trim())) e.email = labels.errEmail;
    if (v.message.trim().length < 8) e.message = labels.errMessage;
    return e;
  };

  const onChange = (field: Field, value: string) => {
    setValues((prev) => ({ ...prev, [field]: value }));
    if (errors[field]) setErrors((prev) => ({ ...prev, [field]: undefined }));
    setSent(false);
  };

  const onSubmit: ComponentProps<'form'>['onSubmit'] = (event) => {
    event.preventDefault();
    const e = validate(values);
    setErrors(e);
    const first = (Object.keys(e) as Field[])[0];
    if (first) {
      document.getElementById(`${id}-${first}`)?.focus();
      return;
    }
    const body = `${values.message.trim()}\n\n— ${values.name.trim()} (${values.email.trim()})`;
    window.location.href = `mailto:${email}?subject=${encodeURIComponent(labels.subject)}&body=${encodeURIComponent(body)}`;
    setSent(true);
  };

  const field = (name: Field, label: string, type: 'text' | 'email' | 'textarea', autoComplete: string) => {
    const err = errors[name];
    const common = {
      id: `${id}-${name}`,
      name,
      value: values[name],
      autoComplete,
      'aria-invalid': err ? true : undefined,
      'aria-describedby': err ? `${id}-${name}-err` : undefined,
      className:
        'mt-2 w-full rounded-2xl border border-line bg-paper/70 px-4 py-3 text-base text-ink placeholder:text-ink-muted/60 transition-colors focus:border-accent focus:outline-none focus-visible:outline-2 focus-visible:outline-accent aria-[invalid=true]:border-accent',
    };
    return (
      <div>
        <label htmlFor={`${id}-${name}`} className="text-sm font-semibold text-ink">
          {label}
        </label>
        {type === 'textarea' ? (
          <textarea {...common} rows={5} onChange={(e) => onChange(name, e.target.value)} />
        ) : (
          <input {...common} type={type} onChange={(e) => onChange(name, e.target.value)} />
        )}
        <AnimatePresence initial={false}>
          {err && (
            <motion.p
              id={`${id}-${name}-err`}
              className="mt-2 text-sm font-medium text-accent"
              initial={reduce ? false : { opacity: 0, y: -4 }}
              animate={{ opacity: 1, y: 0 }}
              exit={reduce ? undefined : { opacity: 0 }}
            >
              {err}
            </motion.p>
          )}
        </AnimatePresence>
      </div>
    );
  };

  return (
    <form noValidate onSubmit={onSubmit} className="space-y-5">
      {field('name', labels.name, 'text', 'name')}
      {field('email', labels.email, 'email', 'email')}
      {field('message', labels.message, 'textarea', 'off')}
      <div className="flex flex-wrap items-center gap-4 pt-2">
        <button type="submit" className="btn btn-solid">
          {labels.send}
        </button>
        <p className="text-sm text-ink-muted" aria-live="polite">
          {sent ? labels.sent : labels.note}
        </p>
      </div>
    </form>
  );
}
