import { ReactNode } from 'react';
import { useRouter } from 'next/router';
import api from '@/lib/api';
import styles from './Layout.module.scss';

interface LayoutProps {
  children: ReactNode;
}

export default function Layout({ children }: LayoutProps) {
  const router = useRouter();

  const logout = async () => {
  try {
    await api.get('/sanctum/csrf-cookie');  // get CSRF cookie first
    await api.post('/logout');               
    router.push('/admin/login');
  } catch (err) {
    console.error('Logout failed:', err);
    alert('Failed to logout. Please try again.');
  }
};


  return (
    <div className={styles.container}>
      <main className={styles.mainContent}>{children}</main>
      <div className={styles.logoutContainer}>
        <button className={styles.logoutButton} onClick={logout}>Logout</button>
      </div>
    </div>
  );
}
