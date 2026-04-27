import { useAuth } from '../context/AuthContext';

export const useAuth = () => {
  const { user, login, register, logout, isOwner, isStudent, loading } = useAuth();
  return { user, loading, login, register, logout, isOwner, isStudent };
};
