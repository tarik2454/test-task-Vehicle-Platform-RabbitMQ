'use client';

import { useState, type SubmitEvent } from 'react';

import { Button } from '@/src/components/ui/Button';
import type { TCreateUserInput, TUser } from '@/src/types';

import styles from './Form.module.scss';

type TFormState = {
  email: string;
  name: string;
};

type TFormProps = {
  initialUser?: TUser;
  isSubmitting: boolean;
  onSubmit: (payload: TCreateUserInput) => Promise<boolean>;
  onCancel?: () => void;
};

const initialFormState: TFormState = {
  email: '',
  name: '',
};

export function Form({
  initialUser,
  isSubmitting,
  onSubmit,
  onCancel,
}: TFormProps) {
  const [form, setForm] = useState<TFormState>(() => ({
    email: initialUser?.email ?? '',
    name: initialUser?.name ?? '',
  }));
  const isEditing = initialUser !== undefined;

  async function handleSubmit(event: SubmitEvent<HTMLFormElement>) {
    event.preventDefault();

    const didSave = await onSubmit({
      email: form.email.trim(),
      name: form.name.trim() || undefined,
    });

    if (didSave && !isEditing) {
      setForm(initialFormState);
    }
  }

  function handleSecondaryAction() {
    if (isEditing) {
      onCancel?.();
      return;
    }

    setForm(initialFormState);
  }

  let submitLabel = 'Создать пользователя';
  if (isEditing) {
    submitLabel = 'Сохранить изменения';
  }
  if (isSubmitting) {
    submitLabel = 'Сохраняем...';
  }

  return (
    <form className={styles.form} onSubmit={handleSubmit}>
      <div className={styles.fields}>
        <label className={styles.field}>
          <span className={styles.label}>Email</span>
          <input
            required
            autoFocus={isEditing}
            type="email"
            className={styles.input}
            value={form.email}
            onChange={(event) =>
              setForm((current) => ({ ...current, email: event.target.value }))
            }
            placeholder="user@example.com"
          />
        </label>

        <label className={styles.field}>
          <span className={styles.label}>Имя</span>
          <input
            type="text"
            className={styles.input}
            value={form.name}
            onChange={(event) =>
              setForm((current) => ({ ...current, name: event.target.value }))
            }
            placeholder="Например, Alex"
          />
        </label>
      </div>

      <div className={styles.actions}>
        <Button type="submit" disabled={isSubmitting}>
          {submitLabel}
        </Button>
        <Button
          type="button"
          variant="secondary"
          onClick={handleSecondaryAction}
          disabled={isSubmitting}
        >
          {isEditing ? 'Отмена' : 'Очистить'}
        </Button>
      </div>
    </form>
  );
}
