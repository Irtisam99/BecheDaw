type DetailListProps = {
  items: { name: string; value?: React.ReactNode }[];
};

// Names on the left, values on the right. Empty values are left out.
export default function DetailList({ items }: DetailListProps) {
  return (
    <dl className="divide-y border-y">
      {items
        .filter((item) => item.value)
        .map((item) => (
          <div key={item.name} className="flex justify-between gap-6 py-3">
            <dt className="shrink-0 text-muted-foreground">{item.name}</dt>
            <dd className="min-w-0 text-right wrap-anywhere">{item.value}</dd>
          </div>
        ))}
    </dl>
  );
}
