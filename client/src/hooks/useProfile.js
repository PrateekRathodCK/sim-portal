import { useState } from 'react';
import { auth, profile } from '../api/endpoints';

export function useProfile() {
  const [showDeleteModal, setShowDeleteModal] = useState(false);
  const [loading, setLoading] = useState(false);
  const [passwordLoading, setPasswordLoading] = useState(false);

  const handleLogout = async () => {
    try {
      await auth.logout();
      window.location.href = '/login';
    } catch (error) {
      console.error('Logout failed:', error);
    }
  };

  const handleDeleteAccount = async () => {
    try {
      setLoading(true);
      await auth.deleteAccount();
      window.location.href = '/login';
    } catch (error) {
      console.error('Failed to delete account:', error);
      alert('Failed to delete account. Please try again.');
    } finally {
      setLoading(false);
    }
  };

  const handleExportData = async () => {
    try {
      const response = await profile.exportData();
      const blob = new Blob([response.data], { type: 'text/csv;charset=utf-8;' });
      const url = URL.createObjectURL(blob);
      const link = document.createElement('a');
      link.href = url;
      link.download = `placement-tracker-${new Date().toISOString().split('T')[0]}.csv`;
      document.body.appendChild(link);
      link.click();
      document.body.removeChild(link);
      URL.revokeObjectURL(url);
    } catch (error) {
      console.error('Export failed:', error);
      alert('Failed to export data. Please try again.');
    }
  };

  const handleChangePassword = async (currentPassword, newPassword) => {
    try {
      setPasswordLoading(true);
      await profile.changePassword({ currentPassword, newPassword });
      return { success: true, message: 'Password changed successfully' };
    } catch (error) {
      const message = error.response?.data?.message || 'Failed to change password';
      return { success: false, message };
    } finally {
      setPasswordLoading(false);
    }
  };

  return {
    showDeleteModal,
    setShowDeleteModal,
    loading,
    passwordLoading,
    handleLogout,
    handleDeleteAccount,
    handleExportData,
    handleChangePassword
  };
}
