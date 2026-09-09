export function DemoCheckoutNotice({
  message = "Demo checkout — payment integration will be connected when KRM Gadgets goes live.",
}: {
  message?: string;
}) {
  return (
    <p className="text-xs leading-relaxed text-muted-foreground" role="status">
      {message}
    </p>
  );
}
