import { Button } from "../components/ui/Button";
import { PageMeta } from "../components/PageMeta";

export default function NotFound() {
  return (
    <div className="flex min-h-[70vh] items-center justify-center">
      <PageMeta title="Not found" description="The requested page does not exist." />
      <div className="max-w-lg text-center">
        <p className="mono-label text-accent">404 / Missing module</p>
        <h1 className="mt-4 font-display text-5xl font-semibold tracking-[-0.05em]">This route isn't in the lab.</h1>
        <p className="mt-4 text-muted">The page may have moved, or the link may be incomplete. Head back to the main console.</p>
        <Button to="/" className="mt-8">Return home</Button>
      </div>
    </div>
  );
}
