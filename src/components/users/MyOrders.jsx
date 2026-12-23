import { useEffect, useState } from "react";
import { HiOutlineShoppingBag, HiOutlineMapPin, HiOutlineCreditCard, HiOutlineCalendarDays, HiOutlineChevronDown, HiOutlineChevronUp, HiOutlineArrowPath, HiOutlineEye, HiOutlineXMark, HiOutlineCheckCircle, HiOutlineTruck, HiOutlineClock, HiOutlineClipboardDocumentCheck, HiOutlineBanknotes } from "react-icons/hi2";
import { useDispatch, useSelector } from "react-redux";
import { useNavigate } from "react-router-dom";
import { ordersGet } from "../../actions/orderAction";

const MyOrders = () => {
  const navigate = useNavigate();
  const dispatch = useDispatch();
  const { isAuthenticate } = useSelector((state) => state.authState);
  const { orders, loading, error } = useSelector((state) => state.orderState);
  const [expandedOrder, setExpandedOrder] = useState(null);

  useEffect(() => {
    if (isAuthenticate) {
      dispatch(ordersGet());
    }
  }, [dispatch, isAuthenticate]);

  const formatDate = (date) => {
    return new Date(date).toLocaleDateString("en-IN", {
      day: "2-digit",
      month: "short",
      year: "numeric",
    });
  };

  const formatTime = (date) => {
    return new Date(date).toLocaleTimeString("en-IN", {
      hour: "2-digit",
      minute: "2-digit",
    });
  };

  const getStatusConfig = (status) => {
    switch (status) {
      case "Order confirmed":
        return {
          icon: HiOutlineCheckCircle,
          bg: "bg-blue-500/10",
          text: "text-blue-400",
          border: "border-blue-400/20",
          dot: "bg-blue-400",
        };

      case "Out for delivery":
        return {
          icon: HiOutlineTruck,
          bg: "bg-orange-500/10",
          text: "text-orange-400",
          border: "border-orange-400/20",
          dot: "bg-orange-400",
        };

      case "Delivered":
        return {
          icon: HiOutlineCheckCircle,
          bg: "bg-green-500/10",
          text: "text-green-400",
          border: "border-green-400/20",
          dot: "bg-green-400",
        };

      case "Cancelled":
        return {
          icon: HiOutlineXMark,
          bg: "bg-red-500/10",
          text: "text-red-400",
          border: "border-red-400/20",
          dot: "bg-red-400",
        };

      default:
        return {
          icon: HiOutlineClock,
          bg: "bg-gray-500/10",
          text: "text-gray-400",
          border: "border-gray-400/20",
          dot: "bg-gray-400",
        };
    }
  };

  const toggleOrder = (id) => {
    setExpandedOrder((previous) =>
      previous === id ? null : id
    );
  };

  const handleReorder = (order) => {
    console.log("Reorder:", order._id);
    alert(
      `Reorder functionality for ${order._id} will be connected next.`
    );
  };

  const handleCancelOrder = (order) => {
    console.log("Cancel order:", order._id);

    alert(
      `Cancel functionality for ${order._id} will be connected next.`
    );
  };

  if (!isAuthenticate) {
    return (
      <div className="relative min-h-screen overflow-hidden">
        <div className="fixed inset-0 bg-cover bg-center bg-no-repeat" style={{backgroundImage: "url('/order.png')"}}/>
        <div className="fixed inset-0 bg-black/75" />
        <div className="relative z-10 flex min-h-screen items-center justify-center px-4">
          <div className="w-full max-w-md rounded-3xl border border-white/10 bg-white/10 p-8 text-center shadow-2xl backdrop-blur-2xl sm:p-10">
            <div className="mx-auto flex h-20 w-20 items-center justify-center rounded-full bg-orange-500/10">
              <HiOutlineShoppingBag className="text-4xl text-orange-400" />
            </div>
            <h2 className="mt-6 text-2xl font-bold text-white">Login to view your orders</h2>
            <p className="mt-3 text-sm leading-6 text-gray-400">
              Login to access your previous orders,
              delivery status and order details.
            </p>
            <button onClick={() => navigate("/login")} className="mt-7 w-full rounded-xl bg-[#ff7900] px-6 py-3.5 font-semibold text-white transition hover:bg-[#e86d00] active:scale-[0.98]">Login</button>
          </div>
        </div>
      </div>
    );
  }

  if (error) {
    return (
      <div className="relative min-h-screen overflow-hidden">
        <div className="fixed inset-0 bg-cover bg-center" style={{backgroundImage: "url('/order.png')"}}/>
        <div className="fixed inset-0 bg-black/80" />
        <div className="relative z-10 flex min-h-screen items-center justify-center px-4">
          <div className="w-full max-w-md rounded-3xl border border-red-500/20 bg-white/10 p-8 text-center backdrop-blur-2xl">
            <HiOutlineXMark className="mx-auto text-6xl text-red-400" />
            <h2 className="mt-5 text-2xl font-bold text-white">Unable to load orders</h2>
            <p className="mt-3 text-sm text-gray-400">{error}</p>
            <button onClick={() => dispatch(ordersGet())} className="mt-6 flex mx-auto items-center gap-2 rounded-xl bg-[#ff7900] px-6 py-3 font-semibold text-white hover:bg-[#e86d00]"><HiOutlineArrowPath />Try Again</button>
          </div>
        </div>

      </div>
    );
  }

  if (loading) {
    return (
      <div className="relative min-h-screen overflow-hidden">
        <div className="fixed inset-0 bg-cover bg-center" style={{backgroundImage: "url('/order.png')",}}/>
        <div className="fixed inset-0 bg-black/80" />
        <div className="relative z-10 flex min-h-screen items-center justify-center">
          <div className="text-center">
            <div className="mx-auto h-12 w-12 animate-spin rounded-full border-4 border-white/20 border-t-orange-500" />
            <p className="mt-5 text-sm text-gray-300">Loading your orders...</p>
          </div>
        </div>
      </div>
    );
  }

  if (!orders || orders.length === 0) {
    return (
      <div className="relative min-h-screen overflow-hidden">
        <div className="fixed inset-0 bg-cover bg-center bg-no-repeat" style={{backgroundImage: "url('/order.png')"}}/>
        <div className="fixed inset-0 bg-black/75" />
        <div className="relative z-10 flex min-h-screen items-center justify-center px-4">
          <div className="w-full max-w-lg rounded-3xl border border-white/10 bg-white/10 p-10 text-center shadow-2xl backdrop-blur-2xl">
            <div className="mx-auto flex h-24 w-24 items-center justify-center rounded-full bg-white/10">
              <HiOutlineShoppingBag className="text-5xl text-gray-400" />
            </div>
            <h2 className="mt-6 text-2xl font-bold text-white">No orders yet</h2>
            <p className="mt-3 text-sm leading-6 text-gray-400">
              Looks like you haven't placed an order yet.
              Discover something delicious and place your
              first order.
            </p>
            <button onClick={() => navigate("/menu")} className="mt-7 rounded-xl bg-[#ff7900] px-7 py-3.5 font-semibold text-white transition hover:bg-[#e86d00]">Start Shopping</button>
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="relative min-h-screen overflow-hidden">


      {/* BACKGROUND */}

      <div
        className="fixed inset-0 bg-cover bg-center bg-no-repeat"
        style={{
          backgroundImage: "url('/order.png')",
        }}
      />

      <div className="fixed inset-0 bg-black/75" />

      <div className="fixed inset-0 bg-linear-to-b from-black/30 via-black/10 to-black/60" />
      {/* CONTENT */}

      <main className="relative z-10 min-h-screen px-4 pb-16 pt-28 sm:px-6 md:pt-32 lg:px-10">
        <div className="mx-auto max-w-6xl">
          {/* HEADER */}

          <div className="mb-8">
            <div className="flex flex-col justify-between gap-6 lg:flex-row lg:items-end">
              <div>
                <div className="flex items-center gap-3">
                  <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-2xl bg-[#ff7900] text-white shadow-lg shadow-orange-900/30">
                    <HiOutlineShoppingBag className="text-2xl" />
                  </div>
                  <div>
                    <p className="text-xs font-semibold uppercase tracking-[0.2em] text-orange-400 sm:text-sm">
                      Your account
                    </p>
                    <h1 className="mt-1 text-3xl font-bold text-white sm:text-4xl">
                      My Orders
                    </h1>
                  </div>
                </div>
                <p className="mt-4 max-w-xl text-sm leading-6 text-gray-300">
                  Track your recent orders, view delivery
                  status, payment information and complete
                  order details.
                </p>
              </div>

              {/* TOTAL ORDERS */}

              <div className="w-full rounded-2xl border border-white/10 bg-white/10 px-5 py-4 backdrop-blur-xl sm:w-auto">
                <div className="flex items-center justify-between gap-8 sm:block">
                  <div>
                    <p className="text-xs font-medium uppercase tracking-wider text-gray-400">
                      Total Orders
                    </p>
                    <p className="mt-1 text-2xl font-bold text-white">
                      {orders.length}
                    </p>
                  </div>
                  <div className="hidden sm:block">
                    <HiOutlineClipboardDocumentCheck className="text-3xl text-orange-400" />
                  </div>
                </div>
              </div>
            </div>
          </div>

          {/* ORDER LIST */}

          <div className="space-y-5">

            {orders.map((order) => {

              const status = getStatusConfig(
                order.orderStatus
              );

              const StatusIcon = status.icon;

              const isExpanded =
                expandedOrder === order._id;

              return (
                <div
                  key={order._id}
                  className="overflow-hidden rounded-3xl border border-white/10 bg-white/20 shadow-2xl backdrop-blur-2xl transition-all duration-300 hover:bg-white/10"
                >

                  {/* ORDER HEADER */}

                  <div className="p-5 sm:p-6 lg:p-7">

                    <div className="flex flex-col gap-6 lg:flex-row lg:items-center lg:justify-between">

                      {/* ORDER INFO */}

                      <div className="flex min-w-0 items-start gap-4">

                        <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-xl bg-white/10">

                          <HiOutlineClipboardDocumentCheck className="text-xl text-orange-400" />

                        </div>

                        <div className="min-w-0">

                          <div className="flex flex-wrap items-center gap-3">

                            <h2 className="truncate text-base font-bold text-white sm:text-lg">
                              Order #{order._id}
                            </h2>

                            <div
                              className={`flex items-center gap-1.5 rounded-full border px-3 py-1.5 text-xs font-semibold ${status.bg} ${status.text} ${status.border}`}
                            >

                              <span
                                className={`h-1.5 w-1.5 rounded-full ${status.dot}`}
                              />

                              <StatusIcon className="text-sm" />

                              {order.orderStatus}

                            </div>

                          </div>

                          <div className="mt-2 flex flex-wrap gap-x-5 gap-y-2 text-xs text-gray-400">

                            <span className="flex items-center gap-1.5">

                              <HiOutlineCalendarDays />

                              {formatDate(order.createdAt)}

                            </span>

                            <span>
                              {formatTime(order.createdAt)}
                            </span>

                            <span>
                              {order.items.length} Items
                            </span>

                          </div>

                        </div>

                      </div>

                      {/* TOTAL */}

                      <div className="flex items-center justify-between gap-5 border-t border-white/10 pt-5 lg:border-0 lg:pt-0">

                        <div className="text-left lg:text-right">

                          <p className="text-[10px] uppercase tracking-[0.15em] text-gray-500 sm:text-xs">
                            Total Amount
                          </p>

                          <p className="mt-1 text-2xl font-bold text-orange-400">
                            ₹{Number(order.totalAmount).toFixed(2)}
                          </p>

                        </div>

                        <button
                          onClick={() =>
                            toggleOrder(order._id)
                          }
                          className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl border border-white/10 bg-white/5 text-gray-300 transition hover:bg-white/10 hover:text-white"
                        >

                          {isExpanded ? (
                            <HiOutlineChevronUp className="text-lg" />
                          ) : (
                            <HiOutlineChevronDown className="text-lg" />
                          )}

                        </button>

                      </div>

                    </div>

                    {/* FOOD PREVIEW */}

                    <div className="mt-6 flex items-center justify-between border-t border-white/10 pt-5">

                      <div className="flex min-w-0 items-center">

                        {order.items
                          .slice(0, 4)
                          .map((item, index) => (

                            <img
                              key={item._id || `${order._id}-${index}`}
                              src={
                                item.product
                                  ?.images?.[0]?.url
                              }
                              alt={
                                item.product?.name || "Food"
                              }
                              className={`h-12 w-12 shrink-0 rounded-xl border-2 border-[#171717] object-cover shadow-lg ${
                                index !== 0 ? "-ml-3" : ""
                              }`}
                            />

                          ))}

                        {order.items.length > 4 && (

                          <div className="-ml-3 flex h-12 w-12 shrink-0 items-center justify-center rounded-xl border-2 border-[#171717] bg-white/10 text-xs font-bold text-gray-300">

                            +{order.items.length - 4}

                          </div>

                        )}

                      </div>

                      <button
                        onClick={() =>
                          toggleOrder(order._id)
                        }
                        className="hidden items-center gap-2 text-sm font-semibold text-orange-400 transition hover:text-orange-300 sm:flex"
                      >

                        <HiOutlineEye />

                        {isExpanded
                          ? "Hide Details"
                          : "View Details"}

                      </button>

                    </div>

                  </div>

                  {/* EXPANDED DETAILS */}

                  {isExpanded && (

                    <div className="border-t border-white/10 bg-black/20 p-5 sm:p-6 lg:p-7">

                      <div className="grid grid-cols-1 gap-5 lg:grid-cols-3">

                        {/* ITEMS */}

                        <div className="rounded-2xl border border-white/10 bg-white/5 p-5 lg:col-span-2">

                          <div className="mb-5 flex items-center justify-between">

                            <div>

                              <h3 className="font-bold text-white">
                                Ordered Items
                              </h3>

                              <p className="mt-1 text-xs text-gray-500">
                                Items included in this order
                              </p>

                            </div>

                            <span className="rounded-full bg-white/5 px-3 py-1 text-xs text-gray-400">
                              {order.items.length} items
                            </span>

                          </div>

                          <div className="space-y-4">

                            {order.items.map((item, index) => (

                              <div
                                key={
                                  item._id ||
                                  `${order._id}-${index}`
                                }
                                className="flex gap-4 border-b border-white/10 pb-4 last:border-0 last:pb-0"
                              >

                                <img
                                  src={
                                    item.product
                                      ?.images?.[0]?.url
                                  }
                                  alt={
                                    item.product?.name ||
                                    "Food"
                                  }
                                  className="h-16 w-16 shrink-0 rounded-xl object-cover"
                                />

                                <div className="min-w-0 flex-1">

                                  <h4 className="truncate font-semibold text-white">
                                    {item.product?.name}
                                  </h4>

                                  <p className="mt-1 text-sm text-gray-400">
                                    ₹{item.price} ×{" "}
                                    {item.quantity}
                                  </p>

                                </div>

                                <p className="shrink-0 font-bold text-white">
                                  ₹
                                  {(
                                    Number(item.price) *
                                    Number(item.quantity)
                                  ).toFixed(2)}
                                </p>

                              </div>

                            ))}

                          </div>

                        </div>

                        {/* PAYMENT */}

                        <div className="rounded-2xl border border-white/10 bg-white/5 p-5">

                          <div className="flex items-center gap-3">

                            <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-orange-500/10">

                              {order.paymentMethod ===
                              "Cash on delivery" ? (
                                <HiOutlineBanknotes className="text-lg text-orange-400" />
                              ) : (
                                <HiOutlineCreditCard className="text-lg text-orange-400" />
                              )}

                            </div>

                            <div>

                              <h3 className="font-bold text-white">
                                Payment
                              </h3>

                              <p className="text-xs text-gray-500">
                                Payment information
                              </p>

                            </div>

                          </div>

                          <div className="mt-5 rounded-xl bg-black/20 p-4">

                            <p className="text-sm font-semibold text-white">
                              {order.paymentMethod}
                            </p>

                            <div className="mt-2 flex items-center gap-2">

                              <span
                                className={`h-2 w-2 rounded-full ${
                                  order.paymentStatus ===
                                  "Paid"
                                    ? "bg-green-400"
                                    : order.paymentStatus ===
                                      "Failed"
                                    ? "bg-red-400"
                                    : "bg-orange-400"
                                }`}
                              />

                              <p
                                className={`text-xs font-semibold ${
                                  order.paymentStatus ===
                                  "Paid"
                                    ? "text-green-400"
                                    : order.paymentStatus ===
                                      "Failed"
                                    ? "text-red-400"
                                    : "text-orange-400"
                                }`}
                              >
                                {order.paymentStatus}
                              </p>
                            </div>
                          </div>
                        </div>

                        <div className="rounded-2xl border border-white/10 bg-white/5 p-5 lg:col-span-2">
                          <div className="flex items-start gap-3">
                            <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-orange-500/10">
                              <HiOutlineMapPin className="text-lg text-orange-400" />
                            </div>
                            <div className="min-w-0">
                              <h3 className="font-bold text-white">Delivery Address</h3>
                              <p className="mt-1 text-xs text-gray-500">Order will be delivered to</p>
                              <p className="mt-3 text-sm leading-6 text-gray-400">
                                {order.address?.address}
                                <br />
                                {order.address?.city},{" "}
                                {order.address?.district}
                                <br />
                                {order.address?.state} -{" "}
                                {order.address?.postalCode}
                              </p>
                            </div>
                          </div>
                        </div>

                        {/* PRICE */}

                        <div className="rounded-2xl border border-white/10 bg-white/5 p-5">

                          <div className="flex items-center gap-3">

                            <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-orange-500/10">

                              <HiOutlineCreditCard className="text-lg text-orange-400" />

                            </div>

                            <h3 className="font-bold text-white">
                              Price Details
                            </h3>

                          </div>

                          <div className="mt-5 space-y-3 text-sm">

                            <div className="flex justify-between">

                              <span className="text-gray-500">
                                Subtotal
                              </span>

                              <span className="font-medium text-gray-200">
                                ₹{Number(order.subtotal).toFixed(2)}
                              </span>

                            </div>

                            <div className="flex justify-between">

                              <span className="text-gray-500">
                                Delivery
                              </span>

                              <span className="font-semibold text-green-400">

                                {Number(order.shippingFee) === 0
                                  ? "FREE"
                                  : `₹${Number(
                                      order.shippingFee
                                    ).toFixed(2)}`}

                              </span>

                            </div>

                            <div className="border-t border-white/10 pt-3">

                              <div className="flex items-center justify-between">

                                <span className="font-bold text-white">
                                  Total
                                </span>

                                <span className="text-lg font-bold text-orange-400">
                                  ₹{Number(order.totalAmount).toFixed(2)}
                                </span>

                              </div>

                            </div>

                          </div>

                        </div>

                      </div>

                      {/* ACTIONS */}

                      <div className="mt-6 flex flex-col gap-3 border-t border-white/10 pt-5 sm:flex-row sm:justify-end">

                        {order.orderStatus ===
                          "Delivered" && (

                          <button
                            onClick={() =>
                              handleReorder(order)
                            }
                            className="flex items-center justify-center gap-2 rounded-xl border border-white/10 bg-white/5 px-5 py-3 text-sm font-semibold text-gray-300 transition hover:bg-white/10 hover:text-white"
                          >

                            <HiOutlineArrowPath className="text-lg" />

                            Reorder

                          </button>

                        )}

                        {order.orderStatus !==
                          "Delivered" &&
                          order.orderStatus !==
                            "Cancelled" && (

                          <button
                            onClick={() =>
                              handleCancelOrder(order)
                            }
                            className="flex items-center justify-center gap-2 rounded-xl border border-red-500/20 bg-red-500/10 px-5 py-3 text-sm font-semibold text-red-400 transition hover:bg-red-500/20"
                          >

                            <HiOutlineXMark className="text-lg" />

                            Cancel Order

                          </button>

                        )}

                      </div>

                    </div>

                  )}

                </div>
              );
            })}

          </div>

          {/* BOTTOM INFO */}

          <div className="mt-8 rounded-2xl border border-white/10 bg-white/[0.06] p-5 backdrop-blur-xl sm:p-6">

            <div className="flex flex-col gap-4 sm:flex-row sm:items-center">

              <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-orange-500/10">

                <HiOutlineTruck className="text-xl text-orange-400" />

              </div>

              <div>

                <p className="font-semibold text-white">
                  Need help with your order?
                </p>

                <p className="mt-1 text-xs leading-5 text-gray-400">
                  If you have any questions about your
                  order or delivery, please contact our
                  support team.
                </p>
              </div>
            </div>
          </div>
        </div>
      </main>
    </div>
  );
};

export default MyOrders;