'use client';

import { useEffect, useRef } from 'react';

import type { TCreateUserInput, TUser } from '@/src/types';

import { Form } from '../Form';
import styles from './EditDialog.module.scss';

type TEditDialogProps = {
  user: TUser;
  error: string | null;
  isSubmitting: boolean;
  onClose: () => void;
  onSubmit: (payload: TCreateUserInput) => Promise<boolean>;
};

export function EditDialog({
  user,
  error,
  isSubmitting,
  onClose,
  onSubmit,
}: TEditDialogProps) {
  const dialogRef = useRef<HTMLDialogElement>(null);
  const titleId = `edit-user-title-${user.id}`;

  useEffect(() => {
    const dialog = dialogRef.current;
    if (!dialog) {
      return;
    }

    dialog.showModal();

    return () => {
      if (dialog.open) {
        dialog.close();
      }
    };
  }, []);

  return (
    <dialog
      ref={dialogRef}
      className={styles.dialog}
      aria-labelledby={titleId}
      onCancel={(event) => {
        if (isSubmitting) {
          event.preventDefault();
          return;
        }

        onClose();
      }}
      onClick={(event) => {
        if (!isSubmitting && event.target === event.currentTarget) {
          onClose();
        }
      }}
    >
      <div className={styles.header}>
        <h2 id={titleId} className={styles.title}>
          Изменить пользователя
        </h2>
        <button
          type="button"
          className={styles.closeButton}
          aria-label="Закрыть"
          disabled={isSubmitting}
          onClick={onClose}
        >
          ×
        </button>
      </div>

      <Form
        initialUser={user}
        isSubmitting={isSubmitting}
        onSubmit={onSubmit}
        onCancel={onClose}
      />

      {error ? (
        <p className={styles.error} role="alert">
          {error}
        </p>
      ) : null}
    </dialog>
  );
}
