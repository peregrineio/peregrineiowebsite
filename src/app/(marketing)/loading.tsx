import { Skeleton } from '@/components/ui/skeleton';

export default function Loading() {
  return (
    <div className="min-h-screen bg-[#FAF6EE]">
      {/* Hero skeleton */}
      <div className="py-20 md:py-32">
        <div className="container max-w-4xl space-y-6">
          <div className="flex items-center gap-3">
            <Skeleton className="h-3 w-32 bg-[#F4EFE0]" />
            <div className="flex-1 h-px bg-[#D8D2C2]" />
          </div>
          <Skeleton className="h-14 w-3/4 bg-[#F4EFE0]" />
          <Skeleton className="h-14 w-2/3 bg-[#F4EFE0]" />
          <Skeleton className="h-6 w-full bg-[#F4EFE0] mt-6" />
          <Skeleton className="h-6 w-5/6 bg-[#F4EFE0]" />
          <div className="flex gap-3 pt-4">
            <Skeleton className="h-12 w-36 rounded-full bg-[#F4EFE0]" />
            <Skeleton className="h-12 w-36 rounded-full bg-[#F4EFE0]" />
          </div>
        </div>
      </div>

      {/* Content section skeleton */}
      <div className="py-16 md:py-24">
        <div className="container space-y-12">
          <div className="space-y-4">
            <div className="flex items-center gap-3">
              <Skeleton className="h-3 w-24 bg-[#F4EFE0]" />
              <div className="flex-1 h-px bg-[#D8D2C2]" />
            </div>
            <Skeleton className="h-10 w-2/3 bg-[#F4EFE0]" />
            <Skeleton className="h-5 w-1/2 bg-[#F4EFE0]" />
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {[...Array(3)].map((_, i) => (
              <div
                key={i}
                className="space-y-4 p-6 border border-[#D8D2C2] rounded-lg bg-[#FAF6EE]"
              >
                <Skeleton className="h-12 w-12 rounded-md bg-[#F4EFE0]" />
                <Skeleton className="h-6 w-2/3 bg-[#F4EFE0]" />
                <Skeleton className="h-4 w-full bg-[#F4EFE0]" />
                <Skeleton className="h-4 w-5/6 bg-[#F4EFE0]" />
                <Skeleton className="h-4 w-4/6 bg-[#F4EFE0]" />
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}
