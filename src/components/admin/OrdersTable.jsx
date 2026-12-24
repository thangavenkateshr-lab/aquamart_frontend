import { useEffect, useState } from 'react';
import { useDispatch, useSelector } from 'react-redux';
import {
    FiChevronLeft,
    FiChevronRight,
    FiPackage,
    FiRefreshCw
} from 'react-icons/fi';
import { adminGetOrders, adminEditOrder } from '../../actions/adminAction';

const OrdersTable = () => {
    const dispatch = useDispatch();

    const { adminOrders = [], loading, error } = useSelector(
        (state) => state.adminState
    );

    const [currentPage, setCurrentPage] = useState(1);
    const ordersPerPage = 5;
    const [selectedStatus, setSelectedStatus] = useState({});

    const statuses = [
        'Order confirmed',
        'Out for delivery',
        'Delivered',
        'Cancelled'
    ];

    useEffect(() => {
        dispatch(adminGetOrders());
    }, [dispatch]);

    const totalPages = Math.ceil(adminOrders.length / ordersPerPage);
    const startIndex = (currentPage - 1) * ordersPerPage;

    const currentOrders = adminOrders.slice(
        startIndex,
        startIndex + ordersPerPage
    );

    // Change page
    const handlePageChange = (page) => {
        setCurrentPage(page);

        window.scrollTo({
            top: 0,
            behavior: 'smooth'
        });
    };

    // Status change
    const handleStatusChange = (orderId, status) => {
        setSelectedStatus((prev) => ({
            ...prev,
            [orderId]: status
        }));
    };

    // Update status
    const handleUpdateStatus = (orderId, currentStatus) => {
        const newStatus = selectedStatus[orderId] || currentStatus;

        if (newStatus === currentStatus) return;

        dispatch(adminEditOrder(orderId, newStatus));
    };

    // Status styling
    const getStatusClass = (status) => {
        switch (status) {
            case 'Order confirmed':
                return 'bg-blue-500/10 text-blue-400 border-blue-500/20';

            case 'Out for delivery':
                return 'bg-yellow-500/10 text-yellow-400 border-yellow-500/20';

            case 'Delivered':
                return 'bg-green-500/10 text-green-400 border-green-500/20';

            case 'Cancelled':
                return 'bg-red-500/10 text-red-400 border-red-500/20';

            default:
                return 'bg-gray-500/10 text-gray-400 border-gray-500/20';
        }
    };

    return (
        <div className="min-h-screen w-full bg-[#0b0b0b] text-white p-4 md:p-6 lg:p-8">

            {/* Header */}
            <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4 mb-8">
                <div className="flex items-center gap-3">

                    <div className="w-11 h-11 rounded-xl bg-red-500/10 flex items-center justify-center">
                        <FiPackage size={22} className="text-red-500" />
                    </div>

                    <div>
                        <h1 className="text-2xl md:text-3xl font-bold">
                            Orders
                        </h1>

                        <p className="text-gray-500 text-sm mt-1">
                            Manage customer orders
                        </p>
                    </div>
                </div>

                {/* Refresh */}
                <button
                    onClick={() => dispatch(adminGetOrders())}
                    disabled={loading}
                    className="flex items-center justify-center gap-2 px-4 py-2.5 rounded-lg border border-white/10 bg-white/5 hover:bg-white/10 transition disabled:opacity-50"
                >
                    <FiRefreshCw
                        size={17}
                        className={loading ? 'animate-spin' : ''}
                    />
                    Refresh
                </button>
            </div>

            {/* Error */}
            {error && (
                <div className="mb-5 p-4 rounded-xl border border-red-500/20 bg-red-500/10 text-red-400">
                    {error}
                </div>
            )}

            {loading && adminOrders.length === 0 ? (

                <div className="flex justify-center items-center py-20">
                    <div className="w-10 h-10 border-4 border-white/10 border-t-red-500 rounded-full animate-spin" />
                </div>

            ) : adminOrders.length === 0 ? (

                /* Empty State */
                <div className="border border-white/10 rounded-2xl bg-white/[0.03] py-20 text-center">

                    <FiPackage
                        size={50}
                        className="mx-auto text-gray-600 mb-4"
                    />

                    <h2 className="text-xl font-semibold">
                        No Orders Found
                    </h2>

                    <p className="text-gray-500 mt-2">
                        There are no customer orders yet.
                    </p>

                </div>

            ) : (

                <>
                    {/* Desktop Table */}
                    <div className="hidden lg:block overflow-hidden rounded-2xl border border-white/10 bg-white/[0.02]">

                        <div className="overflow-x-auto">
                            <table className="w-full">

                                <thead>
                                    <tr className="border-b border-white/10 bg-white/[0.03]">

                                        <th className="text-left px-5 py-4 text-xs uppercase tracking-wider text-gray-500">
                                            Order
                                        </th>

                                        <th className="text-left px-5 py-4 text-xs uppercase tracking-wider text-gray-500">
                                            Customer
                                        </th>

                                        <th className="text-left px-5 py-4 text-xs uppercase tracking-wider text-gray-500">
                                            Items
                                        </th>

                                        <th className="text-left px-5 py-4 text-xs uppercase tracking-wider text-gray-500">
                                            Total
                                        </th>

                                        <th className="text-left px-5 py-4 text-xs uppercase tracking-wider text-gray-500">
                                            Payment
                                        </th>

                                        <th className="text-left px-5 py-4 text-xs uppercase tracking-wider text-gray-500">
                                            Status
                                        </th>

                                    </tr>
                                </thead>

                                <tbody>
                                    {currentOrders.map((order) => (

                                        <tr
                                            key={order._id}
                                            className="border-b border-white/5 hover:bg-white/[0.025] transition"
                                        >

                                            {/* Order */}
                                            <td className="px-5 py-5">
                                                <p className="font-semibold">
                                                    #{order._id.slice(-8).toUpperCase()}
                                                </p>

                                                <p className="text-xs text-gray-500 mt-1">
                                                    {new Date(order.createdAt).toLocaleDateString()}
                                                </p>
                                            </td>

                                            {/* Customer */}
                                            <td className="px-5 py-5">
                                                <p className="font-medium">
                                                    {order.user?.name || 'N/A'}
                                                </p>

                                                <p className="text-xs text-gray-500 mt-1">
                                                    {order.user?.email || 'N/A'}
                                                </p>
                                            </td>

                                            {/* Items */}
                                            <td className="px-5 py-5">
                                                <div className="space-y-1">
                                                    {order.items?.map((item) => (
                                                        <p
                                                            key={item._id}
                                                            className="text-sm text-gray-300"
                                                        >
                                                            {item.product?.name || 'Product'} × {item.quantity}
                                                        </p>
                                                    ))}
                                                </div>
                                            </td>

                                            {/* Total */}
                                            <td className="px-5 py-5">
                                                <p className="font-semibold text-white">
                                                    ₹{order.totalAmount}
                                                </p>

                                                <p className="text-xs text-gray-500 mt-1">
                                                    Subtotal ₹{order.subtotal}
                                                </p>
                                            </td>

                                            {/* Payment */}
                                            <td className="px-5 py-5">
                                                <p className="text-sm">
                                                    {order.paymentMethod}
                                                </p>

                                                <span className="text-xs text-gray-500">
                                                    {order.paymentStatus}
                                                </span>
                                            </td>

                                            {/* Status */}
                                            <td className="px-5 py-5">
                                                <div className="flex flex-col gap-3 min-w-[190px]">

                                                    <span className={`w-fit px-3 py-1 rounded-full border text-xs ${getStatusClass(order.orderStatus)}`}>
                                                        {order.orderStatus}
                                                    </span>

                                                    <div className="flex gap-2">

                                                        <select
                                                            value={selectedStatus[order._id] || order.orderStatus}
                                                            onChange={(e) => handleStatusChange(order._id, e.target.value)}
                                                            className="flex-1 bg-[#151515] border border-white/10 rounded-lg px-2 py-2 text-xs outline-none focus:border-red-500"
                                                        >
                                                            {statuses.map((status) => (
                                                                <option
                                                                    key={status}
                                                                    value={status}
                                                                    className="bg-[#151515]"
                                                                >
                                                                    {status}
                                                                </option>
                                                            ))}
                                                        </select>

                                                        <button
                                                            onClick={() => handleUpdateStatus(order._id, order.orderStatus)}
                                                            disabled={
                                                                loading ||
                                                                (!selectedStatus[order._id] ||
                                                                    selectedStatus[order._id] === order.orderStatus)
                                                            }
                                                            className="px-3 py-2 rounded-lg bg-red-600 hover:bg-red-700 disabled:opacity-30 disabled:cursor-not-allowed text-xs font-medium transition"
                                                        >
                                                            Update
                                                        </button>

                                                    </div>
                                                </div>
                                            </td>

                                        </tr>
                                    ))}
                                </tbody>

                            </table>
                        </div>
                    </div>

                    {/* Mobile Cards */}
                    <div className="lg:hidden space-y-4">

                        {currentOrders.map((order) => (

                            <div
                                key={order._id}
                                className="rounded-2xl border border-white/10 bg-white/[0.03] p-4"
                            >

                                <div className="flex justify-between gap-3">

                                    <div>
                                        <p className="font-semibold">
                                            #{order._id.slice(-8).toUpperCase()}
                                        </p>

                                        <p className="text-xs text-gray-500 mt-1">
                                            {new Date(order.createdAt).toLocaleDateString()}
                                        </p>
                                    </div>

                                    <span className={`h-fit px-3 py-1 rounded-full border text-xs ${getStatusClass(order.orderStatus)}`}>
                                        {order.orderStatus}
                                    </span>

                                </div>

                                {/* Customer */}
                                <div className="mt-5">
                                    <p className="text-xs text-gray-500">
                                        CUSTOMER
                                    </p>

                                    <p className="font-medium mt-1">
                                        {order.user?.name || 'N/A'}
                                    </p>

                                    <p className="text-sm text-gray-500">
                                        {order.user?.email || 'N/A'}
                                    </p>
                                </div>

                                {/* Items */}
                                <div className="mt-5">

                                    <p className="text-xs text-gray-500 mb-2">
                                        ITEMS
                                    </p>

                                    <div className="space-y-1">
                                        {order.items?.map((item) => (
                                            <div
                                                key={item._id}
                                                className="flex justify-between text-sm"
                                            >
                                                <span className="text-gray-300">
                                                    {item.product?.name || 'Product'}
                                                </span>

                                                <span className="text-gray-500">
                                                    × {item.quantity}
                                                </span>
                                            </div>
                                        ))}
                                    </div>

                                </div>

                                {/* Total */}
                                <div className="flex justify-between mt-5 pt-4 border-t border-white/10">

                                    <span className="text-gray-500">
                                        Total
                                    </span>

                                    <span className="font-bold">
                                        ₹{order.totalAmount}
                                    </span>

                                </div>

                                {/* Payment */}
                                <div className="mt-3 text-sm">
                                    <span className="text-gray-500">
                                        Payment:
                                    </span>

                                    <span className="ml-1">
                                        {order.paymentMethod}
                                    </span>
                                </div>

                                {/* Update Status */}
                                <div className="mt-5 flex gap-2">

                                    <select
                                        value={selectedStatus[order._id] || order.orderStatus}
                                        onChange={(e) => handleStatusChange(order._id, e.target.value)}
                                        className="flex-1 bg-[#151515] border border-white/10 rounded-lg px-3 py-2.5 text-sm outline-none focus:border-red-500"
                                    >
                                        {statuses.map((status) => (
                                            <option
                                                key={status}
                                                value={status}
                                                className="bg-[#151515]"
                                            >
                                                {status}
                                            </option>
                                        ))}
                                    </select>

                                    <button
                                        onClick={() => handleUpdateStatus(order._id, order.orderStatus)}
                                        disabled={
                                            loading ||
                                            (!selectedStatus[order._id] ||
                                                selectedStatus[order._id] === order.orderStatus)
                                        }
                                        className="px-4 py-2 rounded-lg bg-red-600 hover:bg-red-700 disabled:opacity-30 disabled:cursor-not-allowed text-sm font-medium"
                                    >
                                        Update
                                    </button>

                                </div>

                            </div>
                        ))}
                    </div>

                    {/* Pagination */}
                    {totalPages > 1 && (

                        <div className="flex flex-col sm:flex-row items-center justify-between gap-4 mt-6">

                            <p className="text-sm text-gray-500">

                                Showing{' '}

                                <span className="text-gray-300">
                                    {startIndex + 1}
                                </span>

                                {' '}to{' '}

                                <span className="text-gray-300">
                                    {Math.min(startIndex + ordersPerPage, adminOrders.length)}
                                </span>

                                {' '}of{' '}

                                <span className="text-gray-300">
                                    {adminOrders.length}
                                </span>

                                {' '}orders

                            </p>

                            <div className="flex items-center gap-2">

                                <button
                                    onClick={() => handlePageChange(currentPage - 1)}
                                    disabled={currentPage === 1}
                                    className="w-9 h-9 flex items-center justify-center rounded-lg border border-white/10 bg-white/5 hover:bg-white/10 disabled:opacity-30 disabled:cursor-not-allowed"
                                >
                                    <FiChevronLeft size={17} />
                                </button>

                                {Array.from(
                                    { length: totalPages },
                                    (_, index) => index + 1
                                ).map((page) => (

                                    <button
                                        key={page}
                                        onClick={() => handlePageChange(page)}
                                        className={`w-9 h-9 rounded-lg text-sm transition ${
                                            currentPage === page
                                                ? 'bg-red-600 text-white'
                                                : 'border border-white/10 bg-white/5 text-gray-400 hover:bg-white/10'
                                        }`}
                                    >
                                        {page}
                                    </button>

                                ))}

                                <button
                                    onClick={() => handlePageChange(currentPage + 1)}
                                    disabled={currentPage === totalPages}
                                    className="w-9 h-9 flex items-center justify-center rounded-lg border border-white/10 bg-white/5 hover:bg-white/10 disabled:opacity-30 disabled:cursor-not-allowed"
                                >
                                    <FiChevronRight size={17} />
                                </button>

                            </div>
                        </div>
                    )}

                </>
            )}

        </div>
    );
};

export default OrdersTable;
