'use client';

import { useEffect, useState } from 'react';

import { Panel } from '@/src/components/ui/Panel';
import {
  createUser,
  deleteUser,
  getUsers,
  updateUser,
} from '@/src/server/users';
import type { TCreateUserInput, TUser } from '@/src/types';

import { EditDialog } from './EditDialog';
import { Form } from './Form';
import { Table } from './Table';
import styles from './UsersPage.module.scss';
import { VehiclesDialog } from './VehiclesDialog';

export function UsersPage() {
  const [users, setUsers] = useState<TUser[]>([]);
  const [editingUser, setEditingUser] = useState<TUser | null>(null);
  const [viewingVehiclesFor, setViewingVehiclesFor] = useState<TUser | null>(
    null
  );
  const [isLoading, setIsLoading] = useState(true);
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [error, setError] = useState<string | null>(null);

  async function loadUsers() {
    setError(null);
    setIsLoading(true);

    try {
      const nextUsers = await getUsers();
      setUsers(nextUsers);
    } catch (loadError) {
      setError(
        loadError instanceof Error
          ? loadError.message
          : 'Не удалось загрузить пользователей.'
      );
    } finally {
      setIsLoading(false);
    }
  }

  useEffect(() => {
    void loadUsers();
  }, []);

  async function handleCreateUser(payload: TCreateUserInput) {
    setError(null);
    setIsSubmitting(true);

    try {
      await createUser(payload);
      await loadUsers();
      return true;
    } catch (submitError) {
      setError(
        submitError instanceof Error
          ? submitError.message
          : 'Не удалось создать пользователя.'
      );
      return false;
    } finally {
      setIsSubmitting(false);
    }
  }

  async function handleUpdateUser(payload: TCreateUserInput) {
    if (!editingUser) {
      return false;
    }

    setError(null);
    setIsSubmitting(true);

    try {
      await updateUser(editingUser.id, payload);
      await loadUsers();
      setEditingUser(null);
      return true;
    } catch (submitError) {
      setError(
        submitError instanceof Error
          ? submitError.message
          : 'Не удалось обновить пользователя.'
      );
      return false;
    } finally {
      setIsSubmitting(false);
    }
  }

  async function handleDeleteUser(userId: number) {
    setError(null);

    try {
      await deleteUser(userId);
      if (editingUser?.id === userId) {
        setEditingUser(null);
      }
      await loadUsers();
    } catch (deleteError) {
      setError(
        deleteError instanceof Error
          ? deleteError.message
          : 'Не удалось удалить пользователя.'
      );
    }
  }

  function handleEditUser(user: TUser) {
    setError(null);
    setEditingUser(user);
  }

  function handleCloseEditDialog() {
    setEditingUser(null);
    setError(null);
  }

  return (
    <div className={styles.sections}>
      <Panel title="Новый пользователь" titleId="user-form-heading">
        <Form isSubmitting={isSubmitting} onSubmit={handleCreateUser} />
        {error && !editingUser ? (
          <p className={styles.error} role="alert">
            {error}
          </p>
        ) : null}
      </Panel>

      <Panel title="Список пользователей" titleId="users-list-heading">
        <Table
          users={users}
          isLoading={isLoading}
          onDelete={handleDeleteUser}
          onEdit={handleEditUser}
          onViewVehicles={setViewingVehiclesFor}
        />
      </Panel>

      {editingUser ? (
        <EditDialog
          key={editingUser.id}
          user={editingUser}
          error={error}
          isSubmitting={isSubmitting}
          onClose={handleCloseEditDialog}
          onSubmit={handleUpdateUser}
        />
      ) : null}

      {viewingVehiclesFor ? (
        <VehiclesDialog
          user={viewingVehiclesFor}
          onClose={() => setViewingVehiclesFor(null)}
        />
      ) : null}
    </div>
  );
}
