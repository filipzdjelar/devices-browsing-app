import Link from 'next/link';
import { Device } from '../../interfaces/device';
import SimpleTable from '../ui/SimpleTable';

function formatDeviceDataPreview(data: Device['data']): string {
  if (!data || typeof data !== 'object') return '—';
  const entries = Object.entries(data);
  if (entries.length === 0) return '—';

  const rendered = entries.slice(0, 3).map(([key, value]) => {
    if (value == null) return `${key}: —`;
    if (typeof value === 'string' || typeof value === 'number') {
      return `${key}: ${value}`;
    }
    if (typeof value === 'boolean')
      return `${key}: ${value ? 'true' : 'false'}`;
    return `${key}: ${JSON.stringify(value)}`;
  });

  return rendered.join(', ') + (entries.length > 3 ? ', …' : '');
}

export default function ProductsTable({ devices }: { devices: Device[] }) {
  return (
    <SimpleTable<Device>
      caption="Devices"
      rows={devices}
      emptyMessage="No devices found."
      columns={[
        {
          key: 'name',
          header: 'Name',
          render: (d) => (
            <Link className="font-medium underline" href={`/product/${d.id}`}>
              {d.name}
            </Link>
          ),
        },
        {
          key: 'id',
          header: 'ID',
          render: (d) => <span className="font-mono text-xs">{d.id}</span>,
          className: 'w-[1%]',
        },
        {
          key: 'data',
          header: 'Product Details',
          render: (d) => (
            <span className="text-black/70">
              {formatDeviceDataPreview(d.data)}
            </span>
          ),
        },
        {
          key: 'actions',
          header: 'Actions',
          render: (d) => (
            <Link
              href={`/product/${d.id}`}
              className="inline-block rounded bg-lime-500 px-3 py-2 font-medium"
            >
              View
            </Link>
          ),
          className: 'w-[1%]',
        },
      ]}
    />
  );
}
