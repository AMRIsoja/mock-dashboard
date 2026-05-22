import { Bell, Menu, Search } from "lucide-react"

const Topbar = ({ setIsOpen }) => {
  return (
    <header
      className="
        flex items-center justify-between
        bg-white p-4 rounded-xl shadow-sm
      "
    >
      {/* Left */}
      <div className="flex items-center gap-3">
        <button
          className="md:hidden"
          onClick={() => setIsOpen(true)}
        >
          <Menu />
        </button>

        <h2 className="text-lg sm:text-xl font-semibold">
          Dashboard Overview
        </h2>
      </div>

      {/* Right */}
      <div className="flex items-center gap-4">
        <div
          className="
            hidden md:flex items-center gap-2
            bg-slate-100 px-3 py-2 rounded-lg
          "
        >
          <Search size={18} />
          <input
            type="text"
            placeholder="Search..."
            className="
              bg-transparent outline-none
            "
          />
        </div>

        <button className="relative">
          <Bell />

          <span
            className="
              absolute -top-1 -right-1
              w-2 h-2 rounded-full bg-red-500
            "
          />
        </button>

        <img
          src="https://i.pravatar.cc/40"
          alt="profile"
          className="w-10 h-10 rounded-full"
        />
      </div>
    </header>
  )
}

export default Topbar
