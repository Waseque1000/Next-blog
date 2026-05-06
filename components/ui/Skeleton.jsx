import { cn } from "@/lib/utils"

export function Skeleton({ className, ...props }) {
  return (
    <div
      className={cn("animate-pulse rounded-md bg-slate-200 ", className)}
      {...props}
    />
  )
}

export function PostCardSkeleton() {
  return (
    <div className="rounded-3xl border border-slate-100  overflow-hidden bg-white  h-full">
      <Skeleton className="aspect-[16/10] rounded-none" />
      <div className="p-6 space-y-4">
        <div className="flex items-center space-x-3">
          <Skeleton className="w-6 h-6 rounded-full" />
          <Skeleton className="h-3 w-20" />
        </div>
        <Skeleton className="h-6 w-full" />
        <Skeleton className="h-6 w-2/3" />
        <div className="space-y-2 pt-4">
          <Skeleton className="h-3 w-full" />
          <Skeleton className="h-3 w-full" />
        </div>
      </div>
    </div>
  )
}
