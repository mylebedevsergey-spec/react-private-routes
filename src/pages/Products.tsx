import { Link } from 'react-router-dom';
import { products } from '../data/products';

export function Products() {
  return (
    <>
      <h1>Товары</h1>
      <ul>
        {products.map((p) => (
          <li key={p.id}>
            <Link to={`/products/${p.id}`}>{p.title}</Link>
          </li>
        ))}
      </ul>
    </>
  );
}
