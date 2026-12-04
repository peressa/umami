import type { Metadata } from 'next';
import { redirect } from 'next/navigation';
import { LoginPage } from './LoginPage';

export const dynamic = 'force-dynamic';

export default async function () {
  // Río360 — sin login: la pantalla de login lleva directo al panel.
  if (process.env.SIN_LOGIN) {
    redirect(`${process.env.BASE_PATH || ''}/`);
  }

  if (process.env.DISABLE_LOGIN || process.env.CLOUD_MODE) {
    return null;
  }

  return <LoginPage />;
}

export const metadata: Metadata = {
  title: 'Login',
};
