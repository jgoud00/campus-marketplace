import React from 'react';

export const SkeletonCard: React.FC = () => {
  return (
    <div className="bg-white rounded-2xl border border-slate-200/80 p-4 animate-pulse flex flex-col space-y-3">
      <div className="aspect-[4/3] bg-slate-200 rounded-xl w-full" />
      <div className="h-5 bg-slate-200 rounded w-1/3" />
      <div className="h-4 bg-slate-200 rounded w-3/4" />
      <div className="h-4 bg-slate-200 rounded w-1/2" />
      <div className="pt-3 border-t border-slate-100 flex items-center justify-between">
        <div className="h-5 w-20 bg-slate-200 rounded-full" />
        <div className="h-4 w-16 bg-slate-200 rounded" />
      </div>
    </div>
  );
};
