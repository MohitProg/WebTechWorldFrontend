import React from "react";
import { Skeleton } from "@/components/ui/skeleton";

const SingleLoader = () => {
  return (
    <div className="reading-container py-16 sm:py-24 space-y-8">
      <div className="space-y-4">
        <Skeleton className="h-4 w-28 bg-muted" />
        <Skeleton className="h-12 w-full bg-muted" />
        <Skeleton className="h-12 w-3/4 bg-muted" />
        <div className="flex items-center gap-3 pt-2">
          <Skeleton className="h-10 w-10 rounded-full bg-muted" />
          <div className="space-y-1.5">
            <Skeleton className="h-4 w-28 bg-muted" />
            <Skeleton className="h-3 w-20 bg-muted" />
          </div>
        </div>
      </div>
      <Skeleton className="aspect-[16/9] w-full rounded-xl bg-muted" />
      <div className="space-y-3 pt-4">
        <Skeleton className="h-4 w-full bg-muted" />
        <Skeleton className="h-4 w-11/12 bg-muted" />
        <Skeleton className="h-4 w-full bg-muted" />
        <Skeleton className="h-4 w-4/5 bg-muted" />
      </div>
    </div>
  );
};

export default SingleLoader;
