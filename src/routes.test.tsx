import { fireEvent, render, screen } from '@testing-library/react';
import { readFileSync } from 'node:fs';
import { MemoryRouter } from 'react-router-dom';
import { AuthProvider } from './auth/AuthContext';
import { AppRoutes } from './AppRoutes';

function renderAt(path: string) {
  return render(
    <AuthProvider>
      <MemoryRouter initialEntries={[path]}>
        <AppRoutes />
      </MemoryRouter>
    </AuthProvider>,
  );
}

beforeEach(() => sessionStorage.clear());

test.each([
  ['/', 'Главная'],
  ['/products', 'Товары'],
  ['/about', 'О проекте'],
  ['/login', 'Вход'],
])('маршрут %s открывает страницу «%s»', (path, title) => {
  renderAt(path);
  expect(screen.getByRole('heading', { level: 1 }).textContent).toBe(title);
});

test('динамический маршрут читает id из useParams', () => {
  renderAt('/products/3');
  expect(screen.getByRole('heading', { level: 1 }).textContent).toBe('Монитор');
  expect(screen.getByTestId('price').textContent).toContain('18');
});

test('несуществующий id товара', () => {
  renderAt('/products/99');
  expect(screen.getByRole('heading', { level: 1 }).textContent).toBe('Товар не найден');
});

test('без входа /profile уводит на /login и после входа возвращает в профиль', () => {
  renderAt('/profile');
  expect(screen.getByRole('heading', { level: 1 }).textContent).toBe('Вход');
  expect(screen.getByTestId('from').textContent).toContain('/profile');
  fireEvent.change(screen.getByPlaceholderText('Имя'), { target: { value: 'Сергей' } });
  fireEvent.click(screen.getByRole('button', { name: 'Войти' }));
  expect(screen.getByRole('heading', { level: 1 }).textContent).toBe('Профиль');
  expect(screen.getByTestId('who').textContent).toBe('Сергей');
});

test('выход закрывает доступ к профилю', () => {
  sessionStorage.setItem('router-demo-user', 'Сергей');
  renderAt('/profile');
  fireEvent.click(screen.getByRole('button', { name: 'Выйти' }));
  expect(screen.getByRole('heading', { level: 1 }).textContent).toBe('Вход');
});

test('неизвестный адрес даёт 404', () => {
  renderAt('/no/such/page');
  expect(screen.getByRole('heading', { level: 1 }).textContent).toBe('404');
});

test('внутренние переходы без тега <a href>', () => {
  for (const f of ['components/Layout.tsx', 'pages/Products.tsx', 'pages/ProductPage.tsx', 'pages/NotFound.tsx']) {
    expect(readFileSync(`src/${f}`, 'utf8')).not.toMatch(/<a\s/);
  }
});
