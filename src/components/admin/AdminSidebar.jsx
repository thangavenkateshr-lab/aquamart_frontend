import { NavLink, useNavigate } from "react-router-dom";
import { MdDashboard } from "react-icons/md";
import { LuUsers } from "react-icons/lu";
import { IoFastFoodSharp } from "react-icons/io5";
import { IoMdAddCircleOutline } from "react-icons/io";
import { FiShoppingBag, FiLogOut } from "react-icons/fi";

const AdminSidebar = () => {
  const nav = useNavigate();

  const menuItems = [
    {
      name: "Dashboard",
      path: "/admin/dashboard",
      icon: <MdDashboard size={21} />,
    },
    {
      name: "Users",
      path: "/admin/users",
      icon: <LuUsers size={21} />,
    },
    {
      name: "Foods",
      path: "/admin/fishes",
      icon: <IoFastFoodSharp size={21} />,
    },
    {
      name: "Add Food",
      path: "/admin/create/fish",
      icon: <IoMdAddCircleOutline size={22} />,
    },
    {
      name: "Orders",
      path: "/admin/orders",
      icon: <FiShoppingBag size={21} />,
    },
  ];

  return (
    <aside className="hidden lg:flex w-[260px] h-screen flex-col bg-[#111111] border-r border-white/10 text-white">
      {/* ================= LOGO ================= */}
      <div className="px-6 py-5">
        <div
          onClick={() => nav("/")}
          className="cursor-pointer group"
        >
          <h1 className="text-3xl font-bold tracking-tight">
            Aqua
            <span className="text-blue-500 group-hover:text-blue-400 transition">
              Mart
            </span>
          </h1>

          <div className="flex items-center gap-2 mt-2">
            <span className="w-2 h-2 rounded-full bg-blue-500 shadow-[0_0_10px_rgba(249,115,22,0.8)]"></span>
            <p className="text-xs uppercase tracking-[0.2em] text-gray-500">Admin Panel</p>
          </div>
        </div>
      </div>

      {/* Divider */}
      <div className="bg-white/10"></div>
      <div className="flex-1 px-4">
        <p className="px-3 mb-4 text-[10px] font-semibold uppercase tracking-[0.2em] text-gray-500">
          Main Menu
        </p>
        <nav className="flex flex-col gap-2">
          {menuItems.map((item) => (
            <NavLink
              key={item.path}
              to={item.path}
              className={({ isActive }) =>
                `group relative flex items-center gap-3 px-3 py-3 rounded-xl transition-all duration-300
                ${
                  isActive
                    ? "bg-blue-500 text-white shadow-lg shadow-blue-500/20"
                    : "text-gray-400 hover:bg-white/[0.06] hover:text-white"
                }`
              }
            >
              {({ isActive }) => (
                <>
                  {/* Active indicator */}
                  {isActive && (
                    <span className="absolute left-0 top-1/2 -translate-y-1/2 w-1 h-7 rounded-r-full bg-white"></span>
                  )}

                  {/* Icon */}
                  <span
                    className={`flex items-center justify-center w-9 h-9 rounded-lg transition-all
                    ${
                      isActive
                        ? "bg-white/15"
                        : "bg-white/[0.04] group-hover:bg-blue-500/10"
                    }`}
                  >
                    {item.icon}
                  </span>
                  <span className="font-medium text-sm">{item.name}</span>
                  {/* Active dot */}
                  {isActive && (
                    <span className="ml-auto w-1.5 h-1.5 rounded-full bg-white"></span>
                  )}
                </>
              )}
            </NavLink>
          ))}

        </nav>
      </div>
      <div className="px-4 pb-5">
        <button
          onClick={() => nav("/")}
          className="w-full flex items-center gap-3 px-4 py-3 rounded-xl text-gray-400
          hover:bg-red-500/10 hover:text-red-400 transition-all duration-300 group"
        >
          <span className="flex items-center justify-center w-9 h-9 rounded-lg bg-white/[0.04] group-hover:bg-red-500/10 transition">
            <FiLogOut size={20} />
          </span>
          <span className="text-sm font-medium">
            Logout
          </span>
        </button>
      </div>
      <div className="px-4 pb-3">
        <div className="p-3 rounded-2xl bg-white/[0.04] border border-white/5">
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 rounded-xl bg-gradient-to-br from-blue-400 to-blue-600 flex items-center justify-center font-bold shadow-lg shadow-blue-500/20">
              A
            </div>
            <div className="flex-1 min-w-0">
              <p className="text-sm font-semibold text-white truncate">
                Administrator
              </p>
              <p className="text-xs text-gray-500">
                Burger Hut
              </p>
            </div>
            <span className="w-2 h-2 rounded-full bg-green-500 shadow-[0_0_8px_rgba(34,197,94,0.7)]"></span>
          </div>
        </div>
      </div>
    </aside>
  );
};

export default AdminSidebar;