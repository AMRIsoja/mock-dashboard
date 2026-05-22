import {
  ResponsiveContainer,
  LineChart,
  Line,
  XAxis,
  YAxis,
  Tooltip,
  CartesianGrid,
} from "recharts"

import { chartData } from "../../data/mockData"

const ChartSection = () => {
  return (
    <div
      className="
        bg-white rounded-2xl
        p-6 shadow-sm
        border border-slate-100
      "
    >
      {/* Header */}
      <div className="mb-6">
        <h2 className="text-2xl font-bold">
          Revenue Analytics
        </h2>

        <p className="text-slate-500 mt-1">
          Monthly revenue performance
        </p>
      </div>

      {/* Chart */}
      <div className="h-[350px]">
        <ResponsiveContainer width="100%" height="100%">
          <LineChart data={chartData}>
            <CartesianGrid strokeDasharray="3 3" />

            <XAxis dataKey="name" />

            <YAxis />

            <Tooltip />
            <Line
              type="monotone"
              dataKey="revenue"
              stroke="#2563eb"
              strokeWidth={3}
              dot={{ r: 4 }}
              activeDot={{ r: 7 }}
            />
          </LineChart>
        </ResponsiveContainer>
      </div>
    </div>
  )
}

export default ChartSection
