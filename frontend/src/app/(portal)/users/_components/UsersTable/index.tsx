'use client';

import { AutoTable } from '@/src/components/ui/AutoTable/AutoTable';
import type { TAutoTableColumn } from '@/src/components/ui/AutoTable/AutoTable';
import { Button } from '@/src/components/ui/Button';
import type { TUser } from '@/src/types';

import styles from './UsersTable.module.scss';

type TUsersTableProps = {
  users: TUser[];
  isLoading: boolean;
  onDelete: (userId: number) => void | Promise<void>;
  onEdit: (user: TUser) => void;
  onViewVehicles: (user: TUser) => void;
};

export function UsersTable({
  users,
  isLoading,
  onDelete,
  onEdit,
  onViewVehicles,
}: TUsersTableProps) {
  const columns: TAutoTableColumn<TUser>[] = [
    { key: 'id', header: 'ID', render: (user) => user.id },
    { key: 'email', header: 'Email', render: (user) => user.email },
    { key: 'name', header: 'Имя', render: (user) => user.name || '—' },
    {
      key: 'actions',
      header: 'Действия',
      render: (user) => (
        <div className={styles.actions}>
          <Button type="button" onClick={() => onEdit(user)}>
            Изменить
          </Button>
          <Button
            type="button"
            variant="secondary"
            onClick={() => onViewVehicles(user)}
          >
            Посмотреть машины
          </Button>
          <Button
            type="button"
            variant="danger"
            onClick={() => void onDelete(user.id)}
          >
            Удалить
          </Button>
        </div>
      ),
    },
  ];

  return (
    <AutoTable
      ariaLabel="Список пользователей"
      columns={columns}
      rows={users}
      getRowKey={(user) => user.id}
      minWidth={1040}
      loading={isLoading}
      loadingContent="Загрузка..."
      emptyContent="Пользователей пока нет."
    />
  );
}
