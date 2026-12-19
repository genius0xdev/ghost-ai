export default function EditorLoading() {
  return (
    <div
      role="status"
      aria-busy="true"
      aria-label="Loading workspace"
      className="flex min-h-screen flex-col bg-base text-copy-primary"
    >
      <div className="h-14 w-full border-b border-border-default bg-surface" />
      <div className="flex-1 bg-base" />
    </div>
  );
}
