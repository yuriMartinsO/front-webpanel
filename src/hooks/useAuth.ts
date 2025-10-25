import { useAuthStore } from '../stores/authStore';

export const useAuth = () => {
  const { user, login, logout } = useAuthStore();

  return {
    user,
    isAuthenticated: !!user?.isAuthenticated,
    login,
    logout
  };
};