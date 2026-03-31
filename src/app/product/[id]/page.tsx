import ProductDetails from '@/app/components/products/ProductDetails';
import BackButton from '@/app/components/BackButton';
import RetryButton from '@/app/components/RetryButton';
import { Device } from '@/app/interfaces/device';

async function getDevice(id: string): Promise<{
  device?: Device;
  error?: { title: string; message: string; isRetryable: boolean };
}> {
  try {
    const res = await fetch(`https://api.restful-api.dev/objects/${id}`, {
      next: { revalidate: 60 },
    });

    if (res.status === 504) {
      return {
        error: {
          title: 'Gateway Timeout (504)',
          message: 'The service took too long to respond. Please try again.',
          isRetryable: true,
        },
      };
    }

    if (!res.ok) {
      const bodyText = await res.text().catch(() => '');
      return {
        error: {
          title: `Request failed (${res.status})`,
          message: bodyText?.trim() || res.statusText || 'Unknown error',
          isRetryable: res.status >= 500,
        },
      };
    }

    const device = (await res.json()) as Device;
    return { device };
  } catch (e) {
    const message = e instanceof Error ? e.message : 'Unknown error';
    return {
      error: { title: 'Network error', message, isRetryable: true },
    };
  }
}

export default async function ProductPage({
  params,
}: {
  params: Promise<{ id: string }>;
}) {
  const { id } = await params;
  const { device, error } = await getDevice(id);

  if (error) {
    return (
      <div className="p-6">
        <div className="mb-4 flex items-center justify-between gap-4">
          <div className="flex items-center gap-3">
            <BackButton />
            <h1 className="text-xl font-semibold">Device details</h1>
          </div>
          <RetryButton>Refresh</RetryButton>
        </div>

        <div className="rounded-md border border-black/10 bg-white p-4">
          <p className="font-semibold">{error.title}</p>
          <p className="mt-1 text-black/70">{error.message}</p>
          {error.isRetryable && (
            <div className="mt-3">
              <RetryButton />
            </div>
          )}
        </div>
      </div>
    );
  }

  if (!device) {
    return (
      <div className="p-6">
        <div className="mb-4">
          <BackButton />
        </div>
        <div className="rounded-md border border-black/10 bg-white p-4">
          <p className="font-semibold">Not found</p>
          <p className="mt-1 text-black/70">This device could not be loaded.</p>
        </div>
      </div>
    );
  }

  return (
    <div>
      <div className="p-6 pb-0">
        <BackButton />
      </div>
      <ProductDetails device={device} />
    </div>
  );
}
