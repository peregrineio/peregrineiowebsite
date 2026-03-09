import { cn } from "@/lib/utils"

interface SkeletonProps extends React.HTMLAttributes<HTMLDivElement> {
  className?: string
}

export function Skeleton({ className, ...props }: SkeletonProps) {
  return (
    <div
      className={cn("animate-pulse rounded-md bg-muted", className)}
      {...props}
    />
  )
}

// Section-level loading skeleton for dynamic imports
export function SectionSkeleton({ rows = 3, hasTitle = true }: { rows?: number; hasTitle?: boolean }) {
  return (
    <div className="py-16 md:py-24 bg-background">
      <div className="container space-y-8">
        {hasTitle && (
          <div className="space-y-4 max-w-2xl mx-auto text-center">
            <Skeleton className="h-8 w-3/4 mx-auto" />
            <Skeleton className="h-4 w-full" />
            <Skeleton className="h-4 w-5/6 mx-auto" />
          </div>
        )}

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {[...Array(rows)].map((_, i) => (
            <div key={i} className="space-y-4 p-6 border border-border rounded-lg">
              <Skeleton className="h-6 w-2/3" />
              <div className="space-y-3">
                <Skeleton className="h-4 w-full" />
                <Skeleton className="h-4 w-5/6" />
                <Skeleton className="h-4 w-4/6" />
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  )
}

// Card skeleton for individual card loading
export function CardSkeleton() {
  return (
    <div className="space-y-4 p-6 border border-border rounded-lg bg-card">
      <Skeleton className="h-6 w-2/3" />
      <div className="space-y-3">
        <Skeleton className="h-4 w-full" />
        <Skeleton className="h-4 w-5/6" />
        <Skeleton className="h-4 w-4/6" />
      </div>
    </div>
  )
}

// Hero skeleton for hero sections
export function HeroSkeleton() {
  return (
    <div className="py-20 md:py-32 bg-background">
      <div className="container max-w-4xl mx-auto text-center space-y-6">
        <Skeleton className="h-12 w-3/4 mx-auto" />
        <Skeleton className="h-6 w-full mx-auto" />
        <Skeleton className="h-6 w-5/6 mx-auto" />
        <div className="flex justify-center gap-4 pt-4">
          <Skeleton className="h-12 w-32" />
          <Skeleton className="h-12 w-32" />
        </div>
      </div>
    </div>
  )
}

// Form skeleton for questionnaire
export function FormSkeleton() {
  return (
    <div className="space-y-8">
      {/* Progress indicator skeleton */}
      <div className="flex justify-center gap-2">
        {[...Array(7)].map((_, i) => (
          <Skeleton key={i} className="h-2 w-8 rounded-full" />
        ))}
      </div>

      {/* Form fields skeleton */}
      <div className="space-y-6 p-6 md:p-8 rounded-2xl border bg-card">
        <Skeleton className="h-8 w-1/2" />
        <div className="space-y-4">
          {[...Array(4)].map((_, i) => (
            <div key={i} className="space-y-2">
              <Skeleton className="h-4 w-1/4" />
              <Skeleton className="h-10 w-full" />
            </div>
          ))}
        </div>

        {/* Navigation buttons skeleton */}
        <div className="flex justify-between pt-6 border-t">
          <Skeleton className="h-10 w-24" />
          <Skeleton className="h-10 w-24" />
        </div>
      </div>
    </div>
  )
}
