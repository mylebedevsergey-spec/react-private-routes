import { Link, useLocation } from 'react-router-dom';

export function NotFound() {
  const { pathname } = useLocation();
  return (
    <>
      <h1>404</h1>
      <p>Страницы {pathname} нет.</p>
      <Link to="/">На главную</Link>
    </>
  );
}
