import { redirect } from 'next/navigation';

import { ROUTES } from '@/src/constants';

export default function Home() {
  redirect(ROUTES.USERS);
}
