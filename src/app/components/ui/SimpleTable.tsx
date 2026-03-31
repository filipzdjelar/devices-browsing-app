export type SimpleTableColumn<T> = {
  key: string;
  header: string;
  render: (row: T) => React.ReactNode;
  className?: string;
};

export default function SimpleTable<T extends { id?: string | number }>({
  caption,
  columns,
  rows,
  emptyMessage = 'No data.',
}: {
  caption?: string;
  columns: Array<SimpleTableColumn<T>>;
  rows: T[];
  emptyMessage?: string;
}) {
  return (
    <div className="overflow-x-auto rounded-md border border-black/10 bg-white">
      <table className="min-w-full border-separate border-spacing-0 text-sm">
        {caption && (
          <caption className="px-4 py-3 text-left text-sm font-semibold">
            {caption}
          </caption>
        )}

        <thead>
          <tr className="bg-black/5">
            {columns.map((col) => (
              <th
                key={col.key}
                scope="col"
                className={`whitespace-nowrap border-b border-black/10 px-4 py-3 text-left font-semibold ${
                  col.className ?? ''
                }`}
              >
                {col.header}
              </th>
            ))}
          </tr>
        </thead>

        <tbody>
          {rows.length === 0 ? (
            <tr>
              <td
                colSpan={columns.length}
                className="px-4 py-6 text-center text-black/60"
              >
                {emptyMessage}
              </td>
            </tr>
          ) : (
            rows.map((row, i) => (
              <tr key={(row.id ?? i).toString()} className="hover:bg-black/5">
                {columns.map((col) => (
                  <td
                    key={col.key}
                    className="border-b border-black/10 px-4 py-3 align-top"
                  >
                    {col.render(row)}
                  </td>
                ))}
              </tr>
            ))
          )}
        </tbody>
      </table>
    </div>
  );
}
