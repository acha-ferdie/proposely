import { cn } from "@/lib/utils";
import type { ProposalStatus } from "@/types/proposal";

const statusConfig: Record<
  ProposalStatus,
  { label: string; className: string }
> = {
  draft: {
    label: "Draft",
    className: "bg-neutral-100 text-neutral-600",
  },
  sent: {
    label: "Sent",
    className: "bg-blue-50 text-blue-600",
  },
  signed: {
    label: "Signed",
    className: "bg-amber-50 text-amber-600",
  },
  paid: {
    label: "Paid",
    className: "bg-emerald-50 text-emerald-600",
  },
};

interface BadgeProps {
  status: ProposalStatus;
  className?: string;
}

export default function Badge({ status, className }: BadgeProps) {
  const config = statusConfig[status];
  return (
    <span
      className={cn(
        "inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-medium",
        config.className,
        className
      )}
    >
      {config.label}
    </span>
  );
}
