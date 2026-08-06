type SelectEmptyProps = {
  loading?: boolean;
  message?: string;
};

export function SelectEmpty({ loading = false, message = 'No results found' }: SelectEmptyProps) {
  return (
    <div
      className="
flex
items-center
justify-center
px-4
py-8
text-sm
text-muted-foreground
"
    >
      {loading ? 'Loading...' : message}
    </div>
  );
}
