
import { motion, AnimatePresence } from "framer-motion";
import {
  FiX,
  FiShoppingBag,
  FiHeart,
  FiShield,
  FiChevronRight,
  FiGrid,
  FiShoppingCart,
} from "react-icons/fi";
import { FaUtensils } from "react-icons/fa";
import { NavLink } from "react-router-dom";

export default function Sidebar1({ isOpen, setIsOpen }) {
  const menuItems = [
    {
      name: "Carts",
      path: "/cart",
      icon: FiShoppingCart,
    },
    {
      name: "Orders",
      path: "/my-orders",
      icon: FiShoppingBag,
    },
    {
      name: "Wishlist",
      path: "/wishlist",
      icon: FiHeart,
    },
    {
      name: "Admin Panel",
      path: "/admin/dashboard",
      icon: FiShield,
    },
    {
      name: "Menu",
      path: "/menu",
      icon: FaUtensils,
    },
    {
      name: "Categories",
      path: "/categories",
      icon: FiGrid,
    },
  ];

  return (
    <AnimatePresence>
      {isOpen && (
        <>
          {/* Overlay */}
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={() => setIsOpen(false)}
            className="fixed inset-0 z-40 bg-black/60 backdrop-blur-sm"
          />

          {/* Sidebar */}
          <motion.aside
            initial={{ x: "-100%" }}
            animate={{ x: 0 }}
            exit={{ x: "-100%" }}
            transition={{ type: "spring", stiffness: 280, damping: 28 }}
            className="fixed top-0 left-0 z-50 h-screen w-[320px] max-w-[85vw] bg-gray-950 border-r border-gray-800 shadow-2xl flex flex-col"
          >
            {/* Header inside sidebar */}
            <div className="px-6 py-6 border-b border-gray-800">
              <div className="flex items-center justify-between">
                <div className="flex items-center gap-3">
                  <div className="w-11 h-11 rounded-xl bg-blue-500 flex items-center justify-center shadow-lg shadow-blue-500/20">
                    <FaUtensils size={21} className="text-white" />
                  </div>

                  <div>
                    <h2 className="text-lg font-bold text-white">
                      Aqua<span className="text-blue-500">Mart</span>
                    </h2>
                    <p className="text-xs text-gray-500">
                      Food at your doorstep
                    </p>
                  </div>
                </div>

                <button
                  onClick={() => setIsOpen(false)}
                  className="w-10 h-10 rounded-xl flex items-center justify-center bg-gray-900 border border-gray-800 text-gray-400 hover:text-white hover:border-gray-600 transition"
                >
                  <FiX size={20} />
                </button>
              </div>
            </div>

            {/* Navigation */}
            <div className="flex-1 px-4 py-6 overflow-y-auto">
              <p className="px-3 mb-4 text-[11px] uppercase tracking-[0.2em] font-semibold text-gray-600">
                Explore
              </p>

              <nav className="space-y-2">
                {menuItems.map((item) => {
                  const Icon = item.icon;

                  return (
                    <NavLink
                      key={item.name}
                      to={item.path}
                      onClick={() => setIsOpen(false)}
                      className={({ isActive }) =>
                        `group relative flex items-center gap-4 px-4 py-3 rounded-xl border transition-all duration-300${
                          isActive
                            ? " bg-blue-500/10 border-blue-500/20 text-blue-400"
                            : " border-transparent text-gray-400 hover:bg-gray-900 hover:text-white hover:border-gray-800"
                        }`
                      }
                    >
                      {({ isActive }) => (
                        <>
                          {isActive && (
                            <span className="absolute left-0 top-1/2 -translate-y-1/2 w-1 h-7 rounded-r-full bg-blue-500" />
                          )}

                          <div
                            className={`w-10 h-10 rounded-lg flex items-center justify-center transition-all
                            ${
                              isActive
                                ? "bg-blue-500 text-white"
                                : "bg-gray-900 text-gray-500 group-hover:text-blue-400 group-hover:bg-gray-800"
                            }`}
                          >
                            <Icon size={19} />
                          </div>

                          <span className="flex-1 text-sm font-medium">
                            {item.name}
                          </span>

                          <FiChevronRight
                            size={17}
                            className={`transition ${
                              isActive
                                ? "text-blue-400"
                                : "text-gray-700 group-hover:text-gray-400"
                            }`}
                          />
                        </>
                      )}
                    </NavLink>
                  );
                })}
              </nav>
            </div>

            {/* Bottom card */}
            <div className="px-4 pb-5">
              <div className="relative overflow-hidden p-4 rounded-2xl border border-blue-500/20 bg-linear-to-br from-blue-500/10 via-gray-900 to-gray-950">
                <div className="relative">
                  <p className="text-xs text-blue-400 font-semibold mb-1">
                    SPECIAL OFFERS
                  </p>

                  <h3 className="text-sm font-semibold text-white">
                    Delicious deals await
                  </h3>

                  <p className="text-xs text-gray-500 mt-1">
                    Discover exclusive food offers.
                  </p>

                  <button className="mt-4 flex items-center gap-1 text-xs font-semibold text-blue-400 hover:text-blue-300">
                    Explore offers
                    <FiChevronRight size={14} />
                  </button>
                </div>
              </div>
            </div>
          </motion.aside>
        </>
      )}
    </AnimatePresence>
  );
}
