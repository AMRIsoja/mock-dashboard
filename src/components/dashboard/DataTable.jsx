import { tableData } from "../../data/mockData"

const getStatusStyles = (status) => {
  switch (status) {
    case "Active":
      return "bg-emerald-100 text-emerald-700"

    case "Pending":
      return "bg-yellow-100 text-yellow-700"

    case "Inactive":
      return "bg-red-100 text-red-700"

    default:
      return "bg-slate-100 text-slate-700"
  }
}

const DataTable = () => {
  return (
    <div
      className="
        bg-white rounded-2xl
        shadow-sm border border-slate-100
        overflow-hidden
      "
    >
      {/* Header */}
      <div className="p-6 border-b border-slate-100">
        <h2 className="text-2xl font-bold">
          Recent Customers
        </h2>

        <p className="text-slate-500 mt-1">
          Latest customer activity
        </p>
      </div>

      {/* Table */}
      <div className="overflow-x-auto">
        <table className="w-full min-w-[700px]">
          <thead className="bg-slate-50">
            <tr>
              <th className="text-left p-4 font-semibold">
                ID
              </th>

              <th className="text-left p-4 font-semibold">
                Customer
              </th>

              <th className="text-left p-4 font-semibold">
                Email
              </th>

              <th className="text-left p-4 font-semibold">
                Status
              </th>

              <th className="text-left p-4 font-semibold">
                Amount
              </th>
            </tr>
          </thead>

          <tbody>
            {tableData.length > 0 ? (
             tableData.map((item) => (
              <tr
                key={item.id}
                className="
                  border-t border-slate-100
                  hover:bg-slate-50
                  transition
                "
              >
                <td className="p-4">
                  #{item.id}
                </td>

                <td className="p-4 font-medium">
                  {item.customer}
                </td>

                <td className="p-4 text-slate-500">
                  {item.email}
                </td>

                <td className="p-4">
                  <span
                    className={`
                      px-3 py-1 rounded-full
                      text-sm font-medium
                      ${getStatusStyles(item.status)}
                    `}
                  >
                    {item.status}
                  </span>
                </td>

                <td className="p-4 font-semibold">
                  {item.amount}
                </td>
              </tr>
            ))
              ) : (
              <tr>
                 <td
                 colSpan="5"
                 className="text-center p-8 text-slate-500"
              >
                No customer data available.
              </td>
            </tr>
            )}
          </tbody>
        </table>
      </div>
    </div>
  )
}

export default DataTable
