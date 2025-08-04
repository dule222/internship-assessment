import { useEffect, useState } from 'react';
import api from '@/lib/api';
import Layout from '../../components/Layout';
import styles from './products.module.scss';

interface Product {
  id: number;
  name: string;
  description: string;
  price: number;
}

export default function AdminProducts() {
  const [products, setProducts] = useState<Product[]>([]);

  useEffect(() => {
    api.get('/products')
      .then(res => setProducts(res.data))
      .catch(() => alert('Unable to fetch products'));
  }, []);

  return (
    <Layout>
      <h2>Products List</h2>
      <ul className={styles.list}>
        {products.map(p => (
          <li key={p.id} className={styles.item}>
            <strong>{p.name}</strong> — ₹{p.price}
            <p>{p.description}</p>
          </li>
        ))}
      </ul>
    </Layout>
  );
}
