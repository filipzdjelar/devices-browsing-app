import { Device } from '../../interfaces/device';
import SimpleTable from '../ui/SimpleTable';

function toKeyValueRows(
  data: Device['data'],
): Array<{ id: string; key: string; value: string }> {
  if (!data || typeof data !== 'object') return [];
  return Object.entries(data).map(([k, v]) => ({
    id: k,
    key: k,
    value: typeof v === 'string' ? v : JSON.stringify(v),
  }));
}

export default function ProductDetails({ device }: { device: Device }) {
  return (
    <div className="p-6">
      <div className="mb-4">
        <h1 className="text-xl font-semibold">{device.name}</h1>
      </div>

      <div className="space-y-4">
        <div className="rounded-md border border-black/10 bg-white p-4">
          <div className="text-sm text-black/70">
            <span className="font-medium text-black">ID:</span>{' '}
            <span className="font-mono text-xs">{device.id}</span>
          </div>
        </div>

        <SimpleTable<{ id: string; key: string; value: string }>
          caption="Product details"
          rows={toKeyValueRows(device.data)}
          emptyMessage="No data available for this device."
          columns={[
            { key: 'key', header: 'Key', render: (r) => r.key },
            {
              key: 'value',
              header: 'Value',
              render: (r) => <span className="text-black/70">{r.value}</span>,
            },
          ]}
        />
      </div>
    </div>
  );
}
