import { useAuth } from '../auth/AuthContext';

export function Profile() {
  const { user } = useAuth();
  return (
    <>
      <h1>Профиль</h1>
      <p>Вы вошли как {user}. Эта страница защищена PrivateRoute.</p>
    </>
  );
}
