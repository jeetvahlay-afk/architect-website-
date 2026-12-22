export function RouteLoadingFallback() {
  return (
    <div
      className="min-h-[75vh] bg-[#FAF8F4] text-[#524B43] flex items-center justify-center font-mono text-xs uppercase tracking-[0.24em]"
      role="status"
      aria-live="polite"
    >
      Loading Section
    </div>
  );
}
