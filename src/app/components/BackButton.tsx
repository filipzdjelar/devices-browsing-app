'use client';

import { useRouter } from 'next/navigation';

export default function BackButton({
  className = 'rounded pointer bg-black/5 px-3 py-2 text-sm font-medium hover:bg-black/10 ',
}: {
  fallbackHref?: string;
  className?: string;
}) {
  const router = useRouter();

  return (
    <div className="flex items-center gap-2">
      <button type="button" className={className} onClick={() => router.back()}>
        Back
      </button>
    </div>
  );
}
