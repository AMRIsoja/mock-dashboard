const Skeleton = ({ className }) => {
  return (
    <div
      className={`
        animate-pulse
        bg-slate-200
        rounded-lg
        ${className}
      `}
    />
  )
}

export const DashboardSkeleton = () => {
  return (
    <div>
      {/* Stat Cards */}
      <div
        className="
          grid grid-cols-1
          sm:grid-cols-2
          xl:grid-cols-3
          gap-6
        "
      >
        {[1, 2, 3].map((item) => (
          <div
            key={item}
            className="
              bg-white rounded-2xl
              p-6 shadow-sm
            "
          >
            <div className="flex justify-between">
              <div className="flex-1">
                <Skeleton className="h-4 w-24" />

                <Skeleton className="h-8 w-32 mt-4" />
              </div>

              <Skeleton className="w-14 h-14 rounded-xl" />
            </div>

            <Skeleton className="h-6 w-28 mt-6" />
          </div>
        ))}
      </div>

      {/* Chart */}
      <div
        className="
          mt-6 bg-white rounded-2xl
          p-6 shadow-sm
        "
      >
        <Skeleton className="h-6 w-48" />

        <Skeleton className="h-4 w-64 mt-3" />

        <Skeleton className="h-[300px] w-full mt-6" />
      </div>

      {/* Table */}
      <div
        className="
          mt-6 bg-white rounded-2xl
          p-6 shadow-sm
        "
      >
        <Skeleton className="h-6 w-48" />

        <Skeleton className="h-4 w-64 mt-3" />

        <div className="mt-6 space-y-4">
          {[1, 2, 3, 4, 5].map((item) => (
            <Skeleton
              key={item}
              className="h-12 w-full"
            />
          ))}
        </div>
      </div>
    </div>
  )
}

export default Skeleton
