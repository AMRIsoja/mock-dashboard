const StatCard = ({
  title,
  value,
  change,
  icon: Icon,
}) => {
  return (
    <div
      className="
        bg-white rounded-2xl p-6
        shadow-sm border border-slate-100
        hover:shadow-lg hover:-translate-y-1
	cursor-pointer
        transition-all duration-300
"
    >
      {/* Top */}
      <div className="flex items-center justify-between">
        <div>
          <p className="text-slate-500 text-sm">
            {title}
          </p>

          <h3 className="text-3xl font-bold mt-2">
            {value}
          </h3>
        </div>

        <div
          className="
            w-14 h-14 rounded-xl
            bg-slate-100
            flex items-center justify-center
          "
        >
          <Icon className="text-slate-700" />
        </div>
      </div>

      {/* Bottom */}
      <div className="mt-5">
        <span
          className="
            text-emerald-600
            bg-emerald-50
            px-3 py-1 rounded-full
            text-sm font-medium
          "
        >
          {change}
        </span>

        <span className="text-slate-500 text-sm ml-2">
          from last month
        </span>
      </div>
    </div>
  )
}

export default StatCard
