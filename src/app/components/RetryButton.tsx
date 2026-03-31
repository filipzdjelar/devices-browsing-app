'use client';

import { useRouter } from 'next/navigation';

export default function RetryButton({
  children = 'Retry',
  className = 'rounded bg-lime-500 px-4 py-2 font-medium',
}: {
  children?: string;
  className?: string;
}) {
  const router = useRouter();
  return (
    <button type="button" className={className} onClick={() => router.refresh()}>
      {children}
    </button>
  );
}
