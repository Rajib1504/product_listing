const SkeletonCard = () => {
  return (
    <div className="rounded-2xl overflow-hidden bg-[#1c1207] border border-orange-950/50">
      {/* Image area */}
      <div className="skeleton w-full h-52" />
      {/* Content area */}
      <div className="p-5 space-y-3">
        <div className="flex gap-2">
          <div className="skeleton h-5 w-16 rounded-full" />
          <div className="skeleton h-5 w-20 rounded-full" />
        </div>
        <div className="skeleton h-4 w-full rounded-lg" />
        <div className="skeleton h-4 w-3/4 rounded-lg" />
        <div className="skeleton h-3 w-1/2 rounded-lg" />
        <div className="pt-2 flex items-center justify-between">
          <div className="skeleton h-7 w-24 rounded-lg" />
          <div className="skeleton h-10 w-28 rounded-xl" />
        </div>
      </div>
    </div>
  );
};

export default SkeletonCard;
