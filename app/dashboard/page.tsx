'use client';

import { useEffect } from 'react';
import { useRouter } from 'next/navigation';

export default function DashboardPage() {
  const router = useRouter();

  useEffect(() => {
    // Redirect dashboard to the unified search page
    router.replace('/search');
  }, [router]);

  return null;
}
