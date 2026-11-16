'use client';

import { useEffect, useState } from 'react';

import { Panel } from '@/src/components/ui/Panel/Panel';
import {
  createUser,
  deleteUser,
  getUsers,
  updateUser,
} from '@/src/server/users';
import type { TCreateUserInput, TUser } from '@/src/types';

import { UserForm } from './UserForm';
import styles from './UsersPage.module.scss';
import { UsersTable } from './UsersTable';
import { UserVehiclesDialog } from './UserVehiclesDialog';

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

  async function handleSubmitUser(payload: TCreateUserInput) {
    setError(null);
    setIsSubmitting(true);

    try {
      if (editingUser) {
        await updateUser(editingUser.id, payload);
      } else {
        await createUser(payload);
      }

      await loadUsers();
      setEditingUser(null);
      return true;
    } catch (submitError) {
      setError(
        submitError instanceof Error
          ? submitError.message
          : 'Не удалось сохранить пользователя.'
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

  return (
    <div className={styles.sections}>
      <Panel
        title={
          editingUser ? 'Редактировать пользователя' : 'Новый пользователь'
        }
        titleId="user-form-heading"
      >
        <UserForm
          key={editingUser?.id ?? 'new-user'}
          initialUser={editingUser ?? undefined}
          isSubmitting={isSubmitting}
          onSubmit={handleSubmitUser}
          onCancel={() => setEditingUser(null)}
        />
        {error ? (
          <p className={styles.error} role="alert">
            {error}
          </p>
        ) : null}
      </Panel>

      <Panel title="Список пользователей" titleId="users-list-heading">
        <UsersTable
          users={users}
          isLoading={isLoading}
          onDelete={handleDeleteUser}
          onEdit={setEditingUser}
          onViewVehicles={setViewingVehiclesFor}
        />
      </Panel>

      {viewingVehiclesFor ? (
        <UserVehiclesDialog
          user={viewingVehiclesFor}
          onClose={() => setViewingVehiclesFor(null)}
        />
      ) : null}
    </div>
  );
}
