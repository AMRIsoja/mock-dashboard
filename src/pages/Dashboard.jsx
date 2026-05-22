import { useEffect, useState } from "react"
import Sidebar from "../components/layout/Sidebar"
import Topbar from "../components/layout/Topbar"
import StatCard from "../components/dashboard/StatCard"
import { statsData } from "../data/mockData"
import ChartSection from "../components/dashboard/ChartSection"
import DataTable from "../components/dashboard/DataTable"
import { DashboardSkeleton } from "../components/dashboard/Skeletons"

const Dashboard = () => {
  const [isOpen, setIsOpen] = useState(false)
  const [loading, setLoading] = useState(true)
  useEffect(() => {
  const timer = setTimeout(() => {
    setLoading(false)
  }, 1500)

  return () => clearTimeout(timer)
}, [])

  return (
    <div className="min-h-screen bg-slate-50">
      {/* Sidebar */}
      <Sidebar
        isOpen={isOpen}
        setIsOpen={setIsOpen}
      />

      {/* Main Content */}
      <main className="md:ml-64 min-h-screen p-4 md:p-6 lg:p-8">
        <Topbar setIsOpen={setIsOpen} />

	<div className="mt-6">
          {loading ? (
           <DashboardSkeleton />
          ) : (
          <>
          {/* Stat Cards */}
        <div
          className="
          grid grid-cols-1
          sm:grid-cols-2
          xl:grid-cols-3
          gap-6
        "
        >
          {statsData.map((stat) => (
            <StatCard
            key={stat.title}
            title={stat.title}
            value={stat.value}
            change={stat.change}
            icon={stat.icon}
            />
          ))}
        </div>

            {/* Chart */}
            <div className="mt-6">
              <ChartSection />
            </div>

            {/* Table */}
            <div className="mt-6">
            <DataTable />
            </div>
            </>
           )}
        </div>
      </main>
    </div>
  )
}

export default Dashboard
