'use client';

import { useEffect, useState } from 'react';

import { Panel } from '@/src/components/ui/Panel/Panel';
import { getUsers } from '@/src/server/users';
import {
  createVehicle,
  deleteVehicle,
  getVehicles,
} from '@/src/server/vehicles';
import type { TCreateVehicleInput, TUser, TVehicle } from '@/src/types';

import { VehicleForm } from './VehicleForm';
import styles from './VehiclesPage.module.scss';
import { VehiclesTable } from './VehiclesTable';

export function VehiclesPage() {
  const [vehicles, setVehicles] = useState<TVehicle[]>([]);
  const [users, setUsers] = useState<TUser[]>([]);
  const [isLoading, setIsLoading] = useState(true);
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [error, setError] = useState<string | null>(null);

  async function loadData() {
    setError(null);
    setIsLoading(true);

    try {
      const [nextVehicles, nextUsers] = await Promise.all([
        getVehicles(),
        getUsers(),
      ]);

      setVehicles(nextVehicles);
      setUsers(nextUsers);
    } catch (loadError) {
      setError(
        loadError instanceof Error
          ? loadError.message
          : 'Не удалось загрузить транспорт.'
      );
    } finally {
      setIsLoading(false);
    }
  }

  useEffect(() => {
    void loadData();
  }, []);

  async function handleCreateVehicle(payload: TCreateVehicleInput) {
    setError(null);
    setIsSubmitting(true);

    try {
      await createVehicle(payload);
      await loadData();
      return true;
    } catch (submitError) {
      setError(
        submitError instanceof Error
          ? submitError.message
          : 'Не удалось создать машину.'
      );
      return false;
    } finally {
      setIsSubmitting(false);
    }
  }

  async function handleDeleteVehicle(vehicleId: number) {
    setError(null);

    try {
      await deleteVehicle(vehicleId);
      await loadData();
    } catch (deleteError) {
      setError(
        deleteError instanceof Error
          ? deleteError.message
          : 'Не удалось удалить машину.'
      );
    }
  }

  return (
    <div className={styles.sections}>
      <Panel title="Новая машина" titleId="new-vehicle-heading">
        <VehicleForm
          users={users}
          isSubmitting={isSubmitting}
          onSubmit={handleCreateVehicle}
        />
        {error ? (
          <p className={styles.error} role="alert">
            {error}
          </p>
        ) : null}
      </Panel>

      <Panel title="Список машин" titleId="vehicles-list-heading">
        <VehiclesTable
          vehicles={vehicles}
          users={users}
          isLoading={isLoading}
          onDelete={handleDeleteVehicle}
        />
      </Panel>
    </div>
  );
}
