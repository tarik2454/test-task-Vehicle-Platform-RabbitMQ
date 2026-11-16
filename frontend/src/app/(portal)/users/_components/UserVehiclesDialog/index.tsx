'use client';

import { useEffect, useRef, useState } from 'react';

import {
  AutoTable,
  type TAutoTableColumn,
} from '@/src/components/ui/AutoTable/AutoTable';
import { getVehicles } from '@/src/server/vehicles';
import type { TUser, TVehicle } from '@/src/types';

import styles from './UserVehiclesDialog.module.scss';

type TUserVehiclesDialogProps = {
  user: TUser;
  onClose: () => void;
};

export function UserVehiclesDialog({
  user,
  onClose,
}: TUserVehiclesDialogProps) {
  const dialogRef = useRef<HTMLDialogElement>(null);
  const [vehicles, setVehicles] = useState<TVehicle[]>([]);
  const [isLoading, setIsLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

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

  useEffect(() => {
    let isActive = true;

    async function loadUserVehicles() {
      setError(null);
      setIsLoading(true);

      try {
        const allVehicles = await getVehicles();
        if (isActive) {
          setVehicles(
            allVehicles.filter((vehicle) => vehicle.userId === user.id)
          );
        }
      } catch (loadError) {
        if (isActive) {
          setError(
            loadError instanceof Error
              ? loadError.message
              : 'Не удалось загрузить машины пользователя.'
          );
        }
      } finally {
        if (isActive) {
          setIsLoading(false);
        }
      }
    }

    void loadUserVehicles();

    return () => {
      isActive = false;
    };
  }, [user.id]);

  const columns: TAutoTableColumn<TVehicle>[] = [
    { key: 'id', header: 'ID', render: (vehicle) => vehicle.id },
    { key: 'make', header: 'Марка', render: (vehicle) => vehicle.make },
    { key: 'model', header: 'Модель', render: (vehicle) => vehicle.model },
    {
      key: 'year',
      header: 'Год',
      render: (vehicle) => vehicle.year ?? '—',
    },
  ];

  const titleId = `user-vehicles-title-${user.id}`;

  return (
    <dialog
      ref={dialogRef}
      className={styles.dialog}
      aria-labelledby={titleId}
      onCancel={onClose}
      onClick={(event) => {
        if (event.target === event.currentTarget) {
          onClose();
        }
      }}
    >
      <div className={styles.header}>
        <h2 id={titleId} className={styles.title}>
          Машины пользователя {user.name || user.email}
        </h2>
        <button
          type="button"
          className={styles.closeButton}
          aria-label="Закрыть"
          onClick={onClose}
        >
          ×
        </button>
      </div>

      <div className={styles.content}>
        {error ? (
          <p className={styles.error} role="alert">
            {error}
          </p>
        ) : (
          <AutoTable
            ariaLabel={`Машины пользователя ${user.name || user.email}`}
            columns={columns}
            rows={vehicles}
            getRowKey={(vehicle) => vehicle.id}
            minWidth={520}
            loading={isLoading}
            loadingContent="Загружаем машины..."
            emptyContent="У этого пользователя пока нет машин."
            className={styles.table}
          />
        )}
      </div>
    </dialog>
  );
}
