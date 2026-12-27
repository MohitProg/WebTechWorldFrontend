import React from "react";
import { Skeleton } from "@/components/ui/skeleton";

const Loader = ({ count = 4 }) => {
  return (
    <div className="grid grid-cols-1 gap-8 md:grid-cols-2">
      {Array.from({ length: count }).map((_, index) => (
        <div
          key={index}
          className="overflow-hidden rounded-xl border border-border bg-card"
        >
          <Skeleton className="aspect-[16/10] w-full rounded-none bg-muted" />
          <div className="space-y-3 p-6">
            <div className="flex items-center gap-2">
              <Skeleton className="h-5 w-16 rounded-full bg-muted" />
              <Skeleton className="h-4 w-24 bg-muted" />
            </div>
            <Skeleton className="h-7 w-4/5 bg-muted" />
            <Skeleton className="h-4 w-full bg-muted" />
            <Skeleton className="h-4 w-2/3 bg-muted" />
            <div className="flex items-center justify-between pt-4">
              <div className="flex items-center gap-2">
                <Skeleton className="h-7 w-7 rounded-full bg-muted" />
                <Skeleton className="h-4 w-24 bg-muted" />
              </div>
              <Skeleton className="h-4 w-16 bg-muted" />
            </div>
          </div>
        </div>
      ))}
    </div>
  );
};

export default Loader;
