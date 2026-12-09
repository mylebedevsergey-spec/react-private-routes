import { useState, type FormEvent } from 'react';
import { useLocation, useNavigate, type Location } from 'react-router-dom';
import { useAuth } from '../auth/AuthContext';

interface LoginState {
  from?: Location;
}

export function Login() {
  const { login } = useAuth();
  const navigate = useNavigate();
  const location = useLocation();
  const from = (location.state as LoginState | null)?.from;
  const [name, setName] = useState('');

  const submit = (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    if (!name.trim()) return;
    login(name.trim());
    // Возврат туда, куда человек шёл до редиректа
    navigate(from ? `${from.pathname}${from.search}${from.hash}` : '/', { replace: true });
  };

  return (
    <form onSubmit={submit} className="card">
      <h1>Вход</h1>
      {from && <p data-testid="from">После входа вернём на {from.pathname}</p>}
      <label>
        Имя <input value={name} onChange={(e) => setName(e.target.value)} placeholder="Имя" />
      </label>
      <button type="submit">Войти</button>
    </form>
  );
}
