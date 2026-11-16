'use client';

import { useState, type SubmitEvent } from 'react';

import { Button } from '@/src/components/ui/Button';
import type { TCreateVehicleInput, TUser } from '@/src/types';

import styles from './VehicleForm.module.scss';

type TVehicleFormState = {
  make: string;
  model: string;
  year: string;
  userId: string;
};

type TVehicleFormProps = {
  users: TUser[];
  isSubmitting: boolean;
  onSubmit: (payload: TCreateVehicleInput) => Promise<boolean>;
};

const initialFormState: TVehicleFormState = {
  make: '',
  model: '',
  year: '',
  userId: '',
};

export function VehicleForm({
  users,
  isSubmitting,
  onSubmit,
}: TVehicleFormProps) {
  const [form, setForm] = useState<TVehicleFormState>(initialFormState);

  async function handleSubmit(event: SubmitEvent<HTMLFormElement>) {
    event.preventDefault();

    const didCreate = await onSubmit({
      make: form.make.trim() || undefined,
      model: form.model.trim() || undefined,
      year: form.year ? Number(form.year) : undefined,
      userId: Number(form.userId),
    });

    if (didCreate) {
      setForm(initialFormState);
    }
  }

  return (
    <form className={styles.form} onSubmit={handleSubmit}>
      <div className={styles.fields}>
        <label className={styles.field}>
          <span className={styles.label}>Пользователь</span>
          <select
            required
            className={styles.select}
            value={form.userId}
            onChange={(event) =>
              setForm((current) => ({ ...current, userId: event.target.value }))
            }
          >
            <option value="">Выберите пользователя</option>
            {users.map((user) => (
              <option key={user.id} value={user.id}>
                {user.name || user.email}
              </option>
            ))}
          </select>
        </label>

        <label className={styles.field}>
          <span className={styles.label}>Марка</span>
          <input
            type="text"
            className={styles.input}
            value={form.make}
            onChange={(event) =>
              setForm((current) => ({ ...current, make: event.target.value }))
            }
            placeholder="Toyota"
          />
        </label>

        <label className={styles.field}>
          <span className={styles.label}>Модель</span>
          <input
            type="text"
            className={styles.input}
            value={form.model}
            onChange={(event) =>
              setForm((current) => ({ ...current, model: event.target.value }))
            }
            placeholder="Corolla"
          />
        </label>

        <label className={styles.field}>
          <span className={styles.label}>Год</span>
          <input
            type="number"
            className={styles.input}
            value={form.year}
            onChange={(event) =>
              setForm((current) => ({ ...current, year: event.target.value }))
            }
            placeholder="2024"
          />
        </label>
      </div>

      <div className={styles.actions}>
        <Button type="submit" disabled={isSubmitting || users.length === 0}>
          {isSubmitting ? 'Сохраняем...' : 'Создать машину'}
        </Button>
      </div>
    </form>
  );
}
