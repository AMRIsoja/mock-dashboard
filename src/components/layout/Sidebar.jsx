import {
  LayoutDashboard,
  BarChart3,
  ShoppingCart,
  Users,
  Settings,
  X,
} from "lucide-react"

const Sidebar = ({ isOpen, setIsOpen }) => {
  const menuItems = [
    {
      name: "Dashboard",
      icon: <LayoutDashboard size={20} />,
    },
    {
      name: "Analytics",
      icon: <BarChart3 size={20} />,
    },
    {
      name: "Orders",
      icon: <ShoppingCart size={20} />,
    },
    {
      name: "Customers",
      icon: <Users size={20} />,
    },
    {
      name: "Settings",
      icon: <Settings size={20} />,
    },
  ]

  return (
    <>
      {/* Mobile Overlay */}
      {isOpen && (
	<div
          className="
            fixed inset-0 bg-black/50 z-40
            md:hidden
            backdrop-blur-sm
            transition-opacity
  "
            onClick={() => setIsOpen(false)}
        />
      )}

      <aside
        className={`
          fixed top-0 left-0 z-50 h-screen w-64
          bg-slate-900 text-white

          transform transition-transform duration-300 ease-in-out
          ${isOpen ? "translate-x-0" : "-translate-x-full"}

            md:translate-x-0 
`}
      >
        <div className="flex items-center justify-between p-5 border-b border-slate-700">
          <h1 className="text-xl font-bold">Dashboard</h1>

          <button
            className="md:hidden"
            onClick={() => setIsOpen(false)}
          >
            <X />
          </button>
        </div>

        <nav className="p-4 space-y-2">
          {menuItems.map((item) => (
            <button
              key={item.name}
              className="
                w-full flex items-center gap-3
                px-4 py-3 rounded-lg
                hover:bg-slate-800
                transition
              "
            >
              {item.icon}
              <span>{item.name}</span>
            </button>
          ))}
        </nav>
      </aside>
    </>
  )
}

export default Sidebar
