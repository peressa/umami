import type { Metadata } from 'next';
import { redirect } from 'next/navigation';
import { LoginPage } from './LoginPage';

export const dynamic = 'force-dynamic';

export default async function () {
  // Río360 — sin login: la pantalla de login lleva directo al panel (a /websites,
  // porque la portada manda a /login cuando el navegador no tiene token).
  if (process.env.SIN_LOGIN) {
    redirect(`${process.env.BASE_PATH || ''}/websites`);
  }

  if (process.env.DISABLE_LOGIN || process.env.CLOUD_MODE) {
    return null;
  }

  return <LoginPage />;
}

export const metadata: Metadata = {
  title: 'Login',
};
