import Link from "next/link";
import Button from "@/components/ui/Button";

export default function EmptyState() {
  return (
    <div className="flex flex-col items-center justify-center py-24 text-center">
      <div className="w-16 h-16 bg-neutral-50 rounded-2xl flex items-center justify-center mb-6 border border-neutral-100">
        <svg className="w-8 h-8 text-neutral-300" fill="none" viewBox="0 0 24 24" stroke="currentColor">
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M9 12h6m-6 4h6m2 5H7a2 2 0 01-2-2V5a2 2 0 012-2h5.586a1 1 0 01.707.293l5.414 5.414a1 1 0 01.293.707V19a2 2 0 01-2 2z" />
        </svg>
      </div>
      <h3 className="font-semibold text-neutral-900 mb-2">No proposals yet</h3>
      <p className="text-sm text-neutral-400 mb-8 max-w-xs">
        Create your first proposal and share it with a client in under 2 minutes.
      </p>
      <Link href="/new">
        <Button size="lg">Create proposal</Button>
      </Link>
    </div>
  );
}
