'use client';

import {
  AutoTable,
  type TAutoTableColumn,
} from '@/src/components/ui/AutoTable/AutoTable';
import { Button } from '@/src/components/ui/Button';
import type { TUser, TVehicle } from '@/src/types';

type TVehiclesTableProps = {
  vehicles: TVehicle[];
  users: TUser[];
  isLoading: boolean;
  onDelete: (vehicleId: number) => void | Promise<void>;
};

export function VehiclesTable({
  vehicles,
  users,
  isLoading,
  onDelete,
}: TVehiclesTableProps) {
  function getUserLabel(userId: number) {
    const user = users.find((item) => item.id === userId);
    if (!user) {
      return `User #${userId}`;
    }

    return user.name || user.email;
  }

  const columns: TAutoTableColumn<TVehicle>[] = [
    { key: 'id', header: 'ID', render: (vehicle) => vehicle.id },
    { key: 'make', header: 'Марка', render: (vehicle) => vehicle.make },
    { key: 'model', header: 'Модель', render: (vehicle) => vehicle.model },
    {
      key: 'year',
      header: 'Год',
      render: (vehicle) => vehicle.year ?? '—',
    },
    {
      key: 'user',
      header: 'Пользователь',
      render: (vehicle) => getUserLabel(vehicle.userId),
    },
    {
      key: 'actions',
      header: 'Действие',
      render: (vehicle) => (
        <Button
          type="button"
          variant="danger"
          onClick={() => void onDelete(vehicle.id)}
        >
          Удалить
        </Button>
      ),
    },
  ];

  return (
    <AutoTable
      ariaLabel="Список машин"
      columns={columns}
      rows={vehicles}
      getRowKey={(vehicle) => vehicle.id}
      minWidth={860}
      loading={isLoading}
      loadingContent="Загрузка..."
      emptyContent="Машин пока нет."
    />
  );
}
