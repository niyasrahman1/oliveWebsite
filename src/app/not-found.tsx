import Link from "next/link";
import { PageShell } from "@/components/layout/PageShell";

export default function NotFound() {
  return (
    <PageShell
      title="We couldn't find that page"
      intro="It may have moved or is no longer available."
    >
      <div className="flex flex-wrap gap-3">
        <Link href="/" className="btn-primary">
          Back to home
        </Link>
        <Link href="/menu" className="btn-secondary">
          View menu
        </Link>
      </div>
    </PageShell>
  );
}
