export default function Loading() {
  return (
    <div className="p-6">
      <div className="mb-4 h-7 w-48 animate-pulse rounded bg-black/10" />
      <div className="rounded-md border border-black/10 bg-white p-4">
        <div className="h-4 w-32 animate-pulse rounded bg-black/10" />
        <div className="mt-3 h-4 w-full animate-pulse rounded bg-black/10" />
        <div className="mt-2 h-4 w-5/6 animate-pulse rounded bg-black/10" />
      </div>
    </div>
  );
}
