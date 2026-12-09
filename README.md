# КТ 3. Роутинг и защищённые маршруты

React 18, TypeScript, Vite, react-router-dom 6. Живая страница https://mylebedevsergey-spec.github.io/react-private-routes/

| Требование | Где |
|---|---|
| BrowserRouter, 7 маршрутов в Routes/Route | `src/App.tsx`, `src/AppRoutes.tsx` |
| Динамический маршрут `/products/:id`, типизированный `useParams<{ id: string }>` | `src/pages/ProductPage.tsx` |
| PrivateRoute с редиректом на `/login` | `src/components/PrivateRoute.tsx` |
| Возврат на исходную страницу, `Navigate` со `state` и `useLocation` | `PrivateRoute.tsx`, `src/pages/Login.tsx` |
| Навигация только через `Link` и `NavLink` | `src/components/Layout.tsx`, страницы |
| Страница 404 на `path="*"` | `src/pages/NotFound.tsx` |

Проверить руками: открыть «Профиль» без входа, ввести имя, после входа откроется профиль.

```bash
npm install
npm run dev
npm test         # 10 тестов Vitest
npm run build
```

Сборка для GitHub Pages: `GH_PAGES=1 npm run build`. Чтобы прямые ссылки вроде `/products/2` работали на Pages, в ветке gh-pages лежит копия `index.html` под именем `404.html`.
