import ProductsTable from './components/products/ProductsTable';
import RetryButton from './components/RetryButton';
import { Device } from './interfaces/device';

async function getDevices(): Promise<{
  devices: Device[];
  error?: { title: string; message: string; isRetryable: boolean };
}> {
  try {
    const res = await fetch('https://api.restful-api.dev/objects', {
      next: { revalidate: 60 },
    });

    if (res.status === 504) {
      return {
        devices: [],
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
        devices: [],
        error: {
          title: `Request failed (${res.status})`,
          message: bodyText?.trim() || res.statusText || 'Unknown error',
          isRetryable: res.status >= 500,
        },
      };
    }

    const devices = (await res.json()) as Device[];
    return { devices };
  } catch (e) {
    const message = e instanceof Error ? e.message : 'Unknown error';
    return {
      devices: [],
      error: {
        title: 'Network error',
        message,
        isRetryable: true,
      },
    };
  }
}

export default async function Home() {
  const { devices, error } = await getDevices();

  return (
    <div className="p-6">
      <div className="mb-4 flex items-center justify-between gap-4">
        <h1 className="text-xl font-semibold">Products</h1>
        <RetryButton>Refresh</RetryButton>
      </div>

      {error && (
        <div className="mb-4 rounded-md border border-black/10 bg-white p-4">
          <p className="font-semibold">{error.title}</p>
          <p className="mt-1 text-black/70">{error.message}</p>
          {error.isRetryable && (
            <div className="mt-3">
              <RetryButton />
            </div>
          )}
        </div>
      )}

      <ProductsTable devices={devices} />
    </div>
  );
}
