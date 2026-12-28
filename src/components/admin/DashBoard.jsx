
import { useEffect } from "react";
import { useDispatch, useSelector } from "react-redux";

import {
    FaUsers,
    FaFish,
} from "react-icons/fa";

import {
    FiShoppingBag,
    FiTrendingUp,
    FiArrowUpRight,
} from "react-icons/fi";

import { adminGetOrders, adminGetFoods } from "../../actions/adminAction";

import { allUsersGet } from "../../actions/usersAction";

export default function AdminDashboard() {

    const dispatch = useDispatch();

    const { adminOrders = [], adminFishes = [], loading: adminLoading,
        error: adminError
    } = useSelector(state => state.adminState);

    const {
        users = [],
        loading: usersLoading,
        error: usersError
    } = useSelector(state => state.usersState);

    useEffect(() => {
        dispatch(adminGetOrders());
        dispatch(adminGetFoods());
        dispatch(allUsersGet());
    }, [dispatch]);

    const stats = [
        {
            title: "Total Users",
            value: users.length,
            icon: FaUsers,
            description: "Registered customers"
        },
        {
            title: "Total Orders",
            value: adminOrders.length,
            icon: FiShoppingBag,
            description: "All customer orders"
        },
        {
            title: "Total Fishes",
            value: adminFishes.length,
            icon: FaFish,
            description: "Available fish products"
        }
    ];

    const recentOrders = [...adminOrders].slice(-5).reverse();

    const isLoading = adminLoading || usersLoading;

    return ( 
        <main className="h-screen overflow-y-auto w-full bg-gray-900 p-4 text-gray-100 sm:p-6 lg:p-8">
            <section className="mb-8">
                <p className="mb-1 text-sm text-gray-500">
                    Overview
                </p>

                <h1 className="text-3xl font-bold text-white">
                    Dashboard
                </h1>

                <p className="mt-1 text-sm text-gray-400">
                    Monitor your users, orders and fish products.
                </p>
            </section>

            {/* Error */}
            {(adminError || usersError) && (
                <div className="mb-5 rounded-xl border border-red-500/20 bg-red-500/10 p-4 text-sm text-red-400">
                    {adminError || usersError}
                </div>
            )}

            {/* Stats */}
            <section className="grid grid-cols-1 gap-5 sm:grid-cols-2 xl:grid-cols-3">

                {stats.map((stat) => {
                    const Icon = stat.icon;

                    return (
                        <div
                            key={stat.title}
                            className="rounded-2xl border border-gray-800 bg-gray-800/80 p-6 shadow-lg transition hover:-translate-y-1 hover:border-gray-600"
                        >
                            <div className="mb-5 flex items-center justify-between">

                                <div className="flex h-12 w-12 items-center justify-center rounded-xl bg-gray-700 text-white">
                                    <Icon size={22} />
                                </div>

                                <FiTrendingUp
                                    size={20}
                                    className="text-emerald-400"
                                />

                            </div>

                            <p className="text-sm text-gray-400">
                                {stat.title}
                            </p>

                            <h2 className="mt-2 text-3xl font-bold text-white">
                                {isLoading ? "..." : stat.value.toLocaleString()}
                            </h2>

                            <p className="mt-2 text-xs text-gray-500">
                                {stat.description}
                            </p>
                        </div>
                    );
                })}

            </section>

            {/* Recent Orders */}
            <section className="mt-8 overflow-hidden rounded-2xl border border-gray-800 bg-gray-800/80">

                <div className="flex items-center justify-between border-b border-gray-700 p-5">

                    <div>
                        <h2 className="font-bold text-white">
                            Recent Orders
                        </h2>

                        <p className="mt-1 text-xs text-gray-500">
                            Latest customer orders
                        </p>
                    </div>

                    <FiArrowUpRight
                        size={20}
                        className="text-gray-400"
                    />

                </div>

                <div className="overflow-x-auto">

                    <table className="w-full min-w-[650px] text-left">

                        <thead>
                            <tr className="border-b border-gray-700 bg-gray-900/50">

                                <th className="px-5 py-4 text-xs text-gray-500">
                                    ORDER ID
                                </th>

                                <th className="px-5 py-4 text-xs text-gray-500">
                                    CUSTOMER
                                </th>

                                <th className="px-5 py-4 text-xs text-gray-500">
                                    TOTAL
                                </th>

                                <th className="px-5 py-4 text-xs text-gray-500">
                                    STATUS
                                </th>

                            </tr>
                        </thead>

                        <tbody>

                            {recentOrders.map((order) => (

                                <tr
                                    key={order._id}
                                    className="border-b border-gray-700/70 hover:bg-gray-700/30"
                                >

                                    <td className="px-5 py-4 text-sm font-semibold text-gray-200">
                                        {order._id}
                                    </td>

                                    <td className="px-5 py-4 text-sm text-gray-400">
                                        {order.user?.name || "Customer"}
                                    </td>

                                    <td className="px-5 py-4 text-sm font-semibold text-white">
                                        ₹{order.totalPrice}
                                    </td>

                                    <td className="px-5 py-4">
                                        <span className="rounded-full bg-emerald-500/10 px-3 py-1 text-xs text-emerald-400">
                                            {order.orderStatus}
                                        </span>
                                    </td>

                                </tr>

                            ))}

                            {!isLoading && recentOrders.length === 0 && (
                                <tr>
                                    <td
                                        colSpan="4"
                                        className="p-8 text-center text-sm text-gray-500"
                                    >
                                        No orders found
                                    </td>
                                </tr>
                            )}

                        </tbody>

                    </table>

                </div>

            </section>

            {/* Total Users and Fishes */}
            <section className="mt-8 grid grid-cols-1 gap-5 lg:grid-cols-2">

                <div className="rounded-2xl border border-gray-800 bg-gray-800/80 p-6">

                    <div className="flex items-center justify-between">

                        <h2 className="font-bold text-white">
                            Users Overview
                        </h2>

                        <FaUsers className="text-gray-400" size={22} />

                    </div>

                    <p className="mt-5 text-3xl font-bold text-white">
                        {isLoading ? "..." : users.length}
                    </p>

                    <p className="mt-2 text-sm text-gray-500">
                        Total registered users
                    </p>

                </div>

                <div className="rounded-2xl border border-gray-800 bg-gray-800/80 p-6">

                    <div className="flex items-center justify-between">

                        <h2 className="font-bold text-white">
                            Fish Products Overview
                        </h2>

                        <FaFish className="text-gray-400" size={22} />

                    </div>

                    <p className="mt-5 text-3xl font-bold text-white">
                        {isLoading ? "..." : adminFishes.length}
                    </p>

                    <p className="mt-2 text-sm text-gray-500">
                        Total fish products
                    </p>

                </div>

            </section>

        </main>
    );
}
