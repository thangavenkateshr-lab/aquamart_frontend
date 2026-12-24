
import {
  FaUsers,
  FaStar,
  FaRupeeSign,
} from "react-icons/fa";

import {
  FiShoppingBag,
  FiTrendingUp,
  FiArrowUpRight,
  FiClock,
  FiCheckCircle,
  FiXCircle,
  FiCalendar,
  FiMoreHorizontal,
} from "react-icons/fi";

import {
  MdRestaurant,
  MdEventSeat,
} from "react-icons/md";

import { GiChefToque } from "react-icons/gi";

const stats = [
  {
    title: "Total Users",
    value: "12,480",
    change: "+12.8%",
    icon: FaUsers,
    description: "vs last month",
  },
  {
    title: "Food Products",
    value: "486",
    change: "+8.4%",
    icon: MdRestaurant,
    description: "new products added",
  },
  {
    title: "Total Orders",
    value: "8,642",
    change: "+18.2%",
    icon: FiShoppingBag,
    description: "vs last month",
  },
  {
    title: "Seat Bookings",
    value: "1,284",
    change: "+9.6%",
    icon: MdEventSeat,
    description: "restaurant bookings",
  },
  {
    title: "Catering Bookings",
    value: "328",
    change: "+6.2%",
    icon: GiChefToque,
    description: "events booked",
  },
  {
    title: "Total Revenue",
    value: "₹8.42L",
    change: "+14.5%",
    icon: FaRupeeSign,
    description: "this month",
  },
];

const mostReviewed = [
  {
    name: "Chicken Biryani",
    category: "Main Course",
    reviews: 428,
    rating: 4.9,
    image:
      "https://images.unsplash.com/photo-1563379091339-03246963d51a?auto=format&fit=crop&w=300&q=80",
  },
  {
    name: "Butter Chicken",
    category: "North Indian",
    reviews: 364,
    rating: 4.8,
    image:
      "https://images.unsplash.com/photo-1603894584373-5ac82b2ae398?auto=format&fit=crop&w=300&q=80",
  },
  {
    name: "Paneer Tikka",
    category: "Starters",
    reviews: 297,
    rating: 4.7,
    image:
      "https://images.unsplash.com/photo-1567188040759-fb8a883dc6d8?auto=format&fit=crop&w=300&q=80",
  },
  {
    name: "Masala Dosa",
    category: "South Indian",
    reviews: 251,
    rating: 4.8,
    image:
      "https://images.unsplash.com/photo-1630383249896-424e482df921?auto=format&fit=crop&w=300&q=80",
  },
];

const recentOrders = [
  {
    id: "#ORD-10284",
    customer: "Arun Kumar",
    item: "Chicken Biryani",
    amount: "₹480",
    status: "Delivered",
  },
  {
    id: "#ORD-10283",
    customer: "Priya S",
    item: "Paneer Tikka",
    amount: "₹320",
    status: "Preparing",
  },
  {
    id: "#ORD-10282",
    customer: "Rahul M",
    item: "Butter Chicken",
    amount: "₹540",
    status: "Delivered",
  },
  {
    id: "#ORD-10281",
    customer: "Sneha R",
    item: "Masala Dosa",
    amount: "₹180",
    status: "Cancelled",
  },
  {
    id: "#ORD-10280",
    customer: "Vignesh K",
    item: "Veg Meals",
    amount: "₹250",
    status: "Preparing",
  },
];

const bookingData = [
  {
    title: "Restaurant Seats",
    booked: 1284,
    total: 1800,
    icon: MdEventSeat,
  },
  {
    title: "Catering Members",
    booked: 328,
    total: 500,
    icon: GiChefToque,
  },
];

export default function AdminDashboard() {
  return (
    <main className="h-screen w-full overflow-y-auto bg-gray-900 p-4 text-gray-100 sm:p-6 lg:p-8">

      {/* Header */}
      <section className="mb-8 flex flex-col justify-between gap-5 sm:flex-row sm:items-center">
        <div>
          <p className="mb-1 text-sm font-medium text-gray-500">
            Overview
          </p>

          <h1 className="text-2xl font-bold tracking-tight text-white sm:text-3xl">
            Dashboard
          </h1>

          <p className="mt-1 text-sm text-gray-400">
            Monitor your restaurant performance and activity.
          </p>
        </div>

        <button className="flex w-fit items-center gap-2 rounded-xl border border-gray-700 bg-gray-800 px-4 py-2.5 text-sm font-semibold text-gray-300 shadow-sm transition hover:border-gray-600 hover:text-white">
          <FiCalendar size={17} />
          Aug 2026
        </button>
      </section>

      {/* Stats */}
      <section className="grid grid-cols-1 gap-4 sm:grid-cols-2 xl:grid-cols-3 2xl:grid-cols-6">
        {stats.map((stat) => {
          const Icon = stat.icon;

          return (
            <div
              key={stat.title}
              className="group rounded-2xl border border-gray-800 bg-gray-800/80 p-5 shadow-lg shadow-black/10 transition duration-300 hover:-translate-y-1 hover:border-gray-700 hover:bg-gray-800 hover:shadow-xl"
            >
              <div className="mb-5 flex items-center justify-between">
                <div className="flex h-11 w-11 items-center justify-center rounded-xl bg-gray-700 text-gray-300 transition group-hover:bg-white group-hover:text-gray-900">
                  <Icon size={21} />
                </div>

                <span className="flex items-center gap-1 rounded-full bg-emerald-500/10 px-2.5 py-1 text-xs font-semibold text-emerald-400">
                  <FiTrendingUp size={13} />
                  {stat.change}
                </span>
              </div>

              <p className="text-sm font-medium text-gray-400">
                {stat.title}
              </p>

              <h2 className="mt-1 text-2xl font-bold tracking-tight text-white">
                {stat.value}
              </h2>

              <p className="mt-1 text-xs text-gray-500">
                {stat.description}
              </p>
            </div>
          );
        })}
      </section>

      {/* Main Grid */}
      <section className="mt-6 grid grid-cols-1 gap-6 xl:grid-cols-3">

        {/* Most Reviewed */}
        <div className="rounded-2xl border border-gray-800 bg-gray-800/80 shadow-lg xl:col-span-2">

          <div className="flex items-center justify-between border-b border-gray-700 p-5">
            <div>
              <h2 className="font-bold text-white">
                Most Reviewed Products
              </h2>

              <p className="mt-1 text-xs text-gray-500">
                Products receiving the most customer reviews
              </p>
            </div>

            <button className="flex items-center gap-1 text-sm font-semibold text-gray-400 transition hover:text-white">
              View all
              <FiArrowUpRight size={16} />
            </button>
          </div>

          <div className="divide-y divide-gray-700">
            {mostReviewed.map((product, index) => (
              <div
                key={product.name}
                className="flex items-center gap-4 p-5 transition hover:bg-gray-750"
              >
                <span className="w-5 text-sm font-bold text-gray-600">
                  0{index + 1}
                </span>

                <img
                  src={product.image}
                  alt={product.name}
                  className="h-14 w-14 rounded-xl object-cover ring-1 ring-gray-700"
                />

                <div className="min-w-0 flex-1">
                  <h3 className="truncate text-sm font-bold text-gray-100">
                    {product.name}
                  </h3>

                  <p className="mt-1 text-xs text-gray-500">
                    {product.category}
                  </p>
                </div>

                <div className="hidden text-right sm:block">
                  <div className="flex items-center justify-end gap-1">
                    <FaStar
                      size={14}
                      className="text-amber-400"
                    />

                    <span className="text-sm font-bold text-gray-200">
                      {product.rating}
                    </span>
                  </div>

                  <p className="mt-1 text-xs text-gray-500">
                    {product.reviews} reviews
                  </p>
                </div>

                <button className="rounded-lg p-2 text-gray-500 transition hover:bg-gray-700 hover:text-gray-200">
                  <FiMoreHorizontal size={18} />
                </button>
              </div>
            ))}
          </div>
        </div>

        {/* Booking Overview */}
        <div className="rounded-2xl border border-gray-800 bg-gray-800/80 p-5 shadow-lg">

          <div className="mb-6">
            <h2 className="font-bold text-white">
              Booking Overview
            </h2>

            <p className="mt-1 text-xs text-gray-500">
              Current booking activity
            </p>
          </div>

          <div className="space-y-7">
            {bookingData.map((booking) => {
              const Icon = booking.icon;

              const percentage = Math.round(
                (booking.booked / booking.total) * 100
              );

              return (
                <div key={booking.title}>
                  <div className="mb-3 flex items-center justify-between">
                    <div className="flex items-center gap-3">
                      <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-gray-700 text-gray-300">
                        <Icon size={19} />
                      </div>

                      <div>
                        <p className="text-sm font-semibold text-gray-200">
                          {booking.title}
                        </p>

                        <p className="text-xs text-gray-500">
                          {booking.booked.toLocaleString()} booked
                        </p>
                      </div>
                    </div>

                    <span className="text-sm font-bold text-white">
                      {percentage}%
                    </span>
                  </div>

                  <div className="h-2 overflow-hidden rounded-full bg-gray-700">
                    <div
                      className="h-full rounded-full bg-gray-200 transition-all duration-700"
                      style={{ width: `${percentage}%` }}
                    />
                  </div>

                  <div className="mt-2 flex justify-between text-[11px] text-gray-500">
                    <span>Booked</span>
                    <span>
                      {booking.total.toLocaleString()} capacity
                    </span>
                  </div>
                </div>
              );
            })}
          </div>

          {/* Active Bookings */}
          <div className="mt-8 rounded-xl border border-gray-700 bg-gray-900 p-4">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-xs text-gray-500">
                  Total Active Bookings
                </p>

                <p className="mt-1 text-2xl font-bold text-white">
                  1,612
                </p>
              </div>

              <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-gray-800 text-gray-300">
                <FiCalendar size={19} />
              </div>
            </div>

            <div className="mt-3 flex items-center gap-1 text-xs text-emerald-400">
              <FiTrendingUp size={13} />
              11.4% from last month
            </div>
          </div>
        </div>
      </section>

      {/* Recent Orders */}
      <section className="mt-6 rounded-2xl border border-gray-800 bg-gray-800/80 shadow-lg">

        <div className="flex items-center justify-between border-b border-gray-700 p-5">
          <div>
            <h2 className="font-bold text-white">
              Recent Orders
            </h2>

            <p className="mt-1 text-xs text-gray-500">
              Latest orders placed by customers
            </p>
          </div>

          <button className="flex items-center gap-1 text-sm font-semibold text-gray-400 transition hover:text-white">
            View all
            <FiArrowUpRight size={16} />
          </button>
        </div>

        <div className="overflow-x-auto">
          <table className="w-full min-w-[700px] text-left">
            <thead>
              <tr className="border-b border-gray-700 bg-gray-900/50">
                <th className="px-5 py-3 text-xs font-semibold uppercase tracking-wider text-gray-500">
                  Order ID
                </th>

                <th className="px-5 py-3 text-xs font-semibold uppercase tracking-wider text-gray-500">
                  Customer
                </th>

                <th className="px-5 py-3 text-xs font-semibold uppercase tracking-wider text-gray-500">
                  Item
                </th>

                <th className="px-5 py-3 text-xs font-semibold uppercase tracking-wider text-gray-500">
                  Amount
                </th>

                <th className="px-5 py-3 text-xs font-semibold uppercase tracking-wider text-gray-500">
                  Status
                </th>

                <th className="px-5 py-3 text-xs font-semibold uppercase tracking-wider text-gray-500">
                  Action
                </th>
              </tr>
            </thead>

            <tbody>
              {recentOrders.map((order) => (
                <tr
                  key={order.id}
                  className="border-b border-gray-700/70 last:border-0 hover:bg-gray-750"
                >
                  <td className="px-5 py-4 text-sm font-bold text-gray-200">
                    {order.id}
                  </td>

                  <td className="px-5 py-4 text-sm text-gray-400">
                    {order.customer}
                  </td>

                  <td className="px-5 py-4 text-sm text-gray-400">
                    {order.item}
                  </td>

                  <td className="px-5 py-4 text-sm font-bold text-gray-200">
                    {order.amount}
                  </td>

                  <td className="px-5 py-4">
                    <StatusBadge status={order.status} />
                  </td>

                  <td className="px-5 py-4">
                    <button className="rounded-lg p-2 text-gray-500 transition hover:bg-gray-700 hover:text-gray-200">
                      <FiArrowUpRight size={17} />
                    </button>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </section>

      {/* Bottom Analytics */}
      <section className="mt-6 grid grid-cols-1 gap-6 pb-8 lg:grid-cols-2">

        {/* Order Performance */}
        <div className="rounded-2xl border border-gray-800 bg-gray-800/80 p-5 shadow-lg">

          <div className="flex items-center justify-between">
            <div>
              <h2 className="font-bold text-white">
                Order Performance
              </h2>

              <p className="mt-1 text-xs text-gray-500">
                Today's order statistics
              </p>
            </div>

            <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-emerald-500/10 text-emerald-400">
              <FiShoppingBag size={19} />
            </div>
          </div>

          <div className="mt-6 grid grid-cols-3 gap-3">
            <PerformanceCard
              label="Completed"
              value="624"
              icon={<FiCheckCircle size={17} />}
            />

            <PerformanceCard
              label="Preparing"
              value="86"
              icon={<FiClock size={17} />}
            />

            <PerformanceCard
              label="Cancelled"
              value="24"
              icon={<FiXCircle size={17} />}
            />
          </div>

          <div className="mt-6 flex items-center justify-between rounded-xl border border-gray-700 bg-gray-900 p-4">
            <div>
              <p className="text-xs text-gray-500">
                Completion rate
              </p>

              <p className="mt-1 text-xl font-bold text-white">
                84.8%
              </p>
            </div>

            <div className="flex h-12 w-12 items-center justify-center rounded-full border-4 border-gray-700 border-t-gray-200">
              <span className="text-[10px] font-bold text-gray-300">
                85%
              </span>
            </div>
          </div>
        </div>

        {/* Business Summary */}
        <div className="rounded-2xl border border-gray-800 bg-black/20 p-6 shadow-lg">

          <div className="flex items-start justify-between">
            <div>
              <p className="text-sm font-medium text-gray-500">
                Business Summary
              </p>

              <h2 className="mt-1 text-2xl font-bold text-white">
                August Performance
              </h2>
            </div>

            <div className="flex h-11 w-11 items-center justify-center rounded-xl bg-gray-800 text-gray-300">
              <FiTrendingUp size={21} />
            </div>
          </div>

          <div className="mt-8 grid grid-cols-2 gap-4">
            <SummaryItem
              label="Avg. Order Value"
              value="₹684"
            />

            <SummaryItem
              label="Customer Rating"
              value="4.8 / 5"
            />

            <SummaryItem
              label="Seat Occupancy"
              value="71.3%"
            />

            <SummaryItem
              label="Catering Growth"
              value="+18.6%"
            />
          </div>

          <button className="mt-7 flex w-full items-center justify-center gap-2 rounded-xl bg-white px-4 py-3 text-sm font-bold text-gray-900 transition hover:bg-gray-200">
            View Detailed Analytics
            <FiArrowUpRight size={17} />
          </button>
        </div>
      </section>
    </main>
  );
}

/* Status Badge */
function StatusBadge({ status }) {
  const styles = {
    Delivered: "bg-emerald-500/10 text-emerald-400",
    Preparing: "bg-amber-500/10 text-amber-400",
    Cancelled: "bg-red-500/10 text-red-400",
  };

  return (
    <span
      className={`rounded-full px-3 py-1.5 text-xs font-semibold ${
        styles[status] || "bg-gray-700 text-gray-400"
      }`}
    >
      {status}
    </span>
  );
}

/* Performance Card */
function PerformanceCard({ label, value, icon }) {
  return (
    <div className="rounded-xl border border-gray-700 bg-gray-900 p-4">
      <div className="mb-3 text-gray-500">
        {icon}
      </div>

      <p className="text-xl font-bold text-white">
        {value}
      </p>

      <p className="mt-1 text-xs text-gray-500">
        {label}
      </p>
    </div>
  );
}

/* Summary Item */
function SummaryItem({ label, value }) {
  return (
    <div className="rounded-xl border border-gray-700 bg-gray-800/70 p-4">
      <p className="text-xs text-gray-500">
        {label}
      </p>

      <p className="mt-1 text-lg font-bold text-white">
        {value}
      </p>
    </div>
  );
}
