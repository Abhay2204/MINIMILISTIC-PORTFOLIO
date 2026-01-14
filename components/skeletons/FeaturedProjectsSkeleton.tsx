import React from 'react';
import { Skeleton } from '../ui/Skeleton';

const FeaturedProjectsSkeleton: React.FC = () => {
  return (
    <section className="px-4 py-10 md:px-8 max-w-7xl mx-auto">
      <div className="flex flex-col md:flex-row justify-between items-end mb-12">
        <Skeleton className="h-16 w-3/4 md:w-1/2 rounded-xl" />
        
        <div className="flex items-center gap-4 mt-8 md:mt-0">
          <Skeleton className="h-10 w-32 rounded-full" />
          <Skeleton className="h-10 w-32 rounded-full" />
          <Skeleton className="h-12 w-12 rounded-full" />
        </div>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        {[1, 2, 3].map((item) => (
          <div key={item} className="">
            <Skeleton className="aspect-[4/5] w-full rounded-3xl mb-6" />
            <div className="space-y-3">
              <Skeleton className="h-8 w-2/3 rounded-lg" />
              <Skeleton className="h-4 w-1/2 rounded-lg" />
              <Skeleton className="h-3 w-1/4 rounded-lg mt-2" />
            </div>
          </div>
        ))}
      </div>
    </section>
  );
};

export default FeaturedProjectsSkeleton;