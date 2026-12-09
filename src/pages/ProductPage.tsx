import { Link, useParams } from 'react-router-dom';
import { findProduct } from '../data/products';

type ProductParams = { id: string };

export function ProductPage() {
  const { id } = useParams<ProductParams>();
  const product = id && /^\d+$/.test(id) ? findProduct(Number(id)) : undefined;
  if (!product) {
    return (
      <>
        <h1>Товар не найден</h1>
        <p>Нет товара с id «{id}».</p>
        <Link to="/products">К списку товаров</Link>
      </>
    );
  }
  return (
    <>
      <h1>{product.title}</h1>
      <p>{product.description}</p>
      <p data-testid="price">{product.price.toLocaleString('ru-RU')} ₽</p>
      <Link to="/products">К списку товаров</Link>
    </>
  );
}
