import { NavLink, Outlet } from 'react-router-dom';
import { useAuth } from '../auth/AuthContext';

const link = ({ isActive }: { isActive: boolean }) => (isActive ? 'active' : undefined);

export function Layout() {
  const { user, logout } = useAuth();
  return (
    <>
      <nav className="nav">
        <NavLink to="/" end className={link}>Главная</NavLink>
        <NavLink to="/products" className={link}>Товары</NavLink>
        <NavLink to="/about" className={link}>О проекте</NavLink>
        <NavLink to="/profile" className={link}>Профиль</NavLink>
        <span className="spacer" />
        {user ? (
          <>
            <span data-testid="who">{user}</span>
            <button onClick={logout}>Выйти</button>
          </>
        ) : (
          <NavLink to="/login" className={link}>Войти</NavLink>
        )}
      </nav>
      <main>
        <Outlet />
      </main>
    </>
  );
}
