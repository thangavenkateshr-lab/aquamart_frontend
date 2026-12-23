import { useEffect, useState } from "react";

import {
  HiOutlineMapPin,
  HiOutlineCreditCard,
  HiOutlineClipboardDocumentCheck,
  HiOutlineCheckCircle,
  HiOutlineShoppingBag,
  HiOutlineBanknotes,
  HiOutlineLockClosed,
} from "react-icons/hi2";

import { useDispatch, useSelector } from "react-redux";
import { useLocation, useNavigate } from "react-router-dom";

import { getAllCarts } from "../../actions/cartAction";
import { addressGet } from "../../actions/addressAction";
import { orderCreate } from "../../actions/orderAction";

import MetaData from "../layouts/MetaData";


const ReviewOrder = () => {

  const dispatch = useDispatch();
  const navigate = useNavigate();
  const location = useLocation();


  // =========================
  // REDUX
  // =========================

  const { carts, loading: cartLoading } = useSelector(
    (state) => state.cartState
  );

  const { isAuthenticate } = useSelector(
    (state) => state.authState
  );

  const {
    address,
    loading: addressLoading,
  } = useSelector(
    (state) => state.addressState
  );

  const {
    loading: orderLoading,
    order,
    error: orderError,
  } = useSelector(
    (state) => state.orderState
  );


  // =========================
  // PAYMENT METHOD
  // =========================

  const paymentMethod = location.state?.paymentMethod;

  const [placingOrder, setPlacingOrder] = useState(false);


  // =========================
  // GET CART + ADDRESS
  // =========================

  useEffect(() => {

    if (isAuthenticate) {

      dispatch(getAllCarts());

      dispatch(addressGet());

    }

  }, [dispatch, isAuthenticate]);


  // =========================
  // CHECK ADDRESS + PAYMENT
  // =========================

  useEffect(() => {
    if (!address || !paymentMethod) {
      navigate("/checkout/address", {
        replace: true,
      });
    }
  }, [address, paymentMethod, navigate]);


  useEffect(() => {
    if (order && order._id) {

      // Order successfully created
      // Navigate to order success page
      navigate(`/order-success/${order._id}`, {
        replace: true,
      });
    }
  }, [order, navigate]);

  useEffect(() => {
    if (orderError) {
      alert(orderError);
      setPlacingOrder(false);
    }
  }, [orderError]);

  const subtotal = carts?.reduce((total, item) => {
        return total + item.food.price * item.quantity;
      }, 0) || 0;
  const shippingFee = subtotal >= 500 ? 0 : 40;
  const totalAmount = subtotal + shippingFee;

  const handlePlaceOrder = async () => {
    if (!address?._id) {
      alert("Delivery address not found");
      return;
    }


    if (!paymentMethod) {
      alert("Please select a payment method");
      return;
    }


    if (!carts || carts.length === 0) {
      alert("Your cart is empty");
      return;
    }


    try {
      setPlacingOrder(true);
      const orderData = {
        address: address._id,
        items: carts.map((item) => ({
          product: item.food._id,
          quantity: item.quantity,
        })),
        subtotal: subtotal,
        shippingFee: shippingFee,
        totalAmount: totalAmount,
        paymentMethod: paymentMethod,
      };
      console.log("Order Data:", orderData);
      dispatch(orderCreate(orderData));
    } catch (error) {
      console.error("Place order error:", error);
      setPlacingOrder(false);
      alert("Something went wrong while placing your order");
    }
  };


  if (!isAuthenticate) {
    return (
      <div className="flex min-h-screen items-center justify-center bg-gray-100 px-4">
        <div className="text-center">
          <HiOutlineShoppingBag className="mx-auto text-6xl text-gray-300" />
          <h2 className="mt-4 text-2xl font-bold text-gray-900">
            Please Login
          </h2>

          <p className="mt-2 text-gray-500">
            Login to continue your order.
          </p>

          <button
            onClick={() => navigate("/login")}
            className="mt-5 rounded-xl bg-red-600 px-6 py-3 font-semibold text-white hover:bg-red-700"
          >
            Login
          </button>
        </div>
      </div>
    );
  }


  if (cartLoading || addressLoading) {

    return (

      <div className="flex min-h-screen items-center justify-center">

        <p className="text-gray-600">
          Loading your order...
        </p>

      </div>

    );

  }


  // =========================
  // EMPTY CART
  // =========================

  if (!carts || carts.length === 0) {

    return (

      <div className="flex min-h-screen items-center justify-center bg-gray-50 px-4">

        <div className="text-center">

          <HiOutlineShoppingBag className="mx-auto text-6xl text-gray-300" />

          <h2 className="mt-4 text-2xl font-bold text-gray-900">
            Your Cart is Empty
          </h2>

          <button
            onClick={() => navigate("/")}
            className="mt-5 rounded-xl bg-red-600 px-6 py-3 font-semibold text-white"
          >
            Continue Shopping
          </button>

        </div>

      </div>

    );

  }


  // =========================
  // UI
  // =========================

  return (

    <div className="min-h-screen bg-gray-50 px-4 pb-12 pt-28 sm:px-6 lg:px-10">

      <MetaData title="Checkout - Review Order" />


      <div className="mx-auto max-w-7xl">


        {/* HEADER */}

        <div className="mb-8">

          <h1 className="text-3xl font-bold text-gray-900 sm:text-4xl">
            Review Your Order
          </h1>

          <p className="mt-2 text-sm text-gray-500">
            Check everything before placing your order
          </p>

        </div>


        {/* STEPPER */}

        <div className="mb-10 flex items-center justify-center">


          {/* STEP 1 */}

          <div className="flex items-center">

            <div className="flex h-11 w-11 items-center justify-center rounded-full bg-green-500 text-white shadow-md">

              <HiOutlineCheckCircle className="text-xl" />

            </div>

            <div className="ml-2 hidden sm:block">

              <p className="text-sm font-bold text-green-600">
                Step 1
              </p>

              <p className="text-xs text-gray-500">
                Address
              </p>

            </div>

          </div>


          <div className="mx-3 h-0.5 w-12 bg-green-500 sm:mx-6 sm:w-24" />


          {/* STEP 2 */}

          <div className="flex items-center">

            <div className="flex h-11 w-11 items-center justify-center rounded-full bg-green-500 text-white shadow-md">

              <HiOutlineCheckCircle className="text-xl" />

            </div>

            <div className="ml-2 hidden sm:block">

              <p className="text-sm font-bold text-green-600">
                Step 2
              </p>

              <p className="text-xs text-gray-500">
                Payment
              </p>

            </div>

          </div>


          <div className="mx-3 h-0.5 w-12 bg-green-500 sm:mx-6 sm:w-24" />


          {/* STEP 3 */}

          <div className="flex items-center">

            <div className="flex h-11 w-11 items-center justify-center rounded-full bg-red-600 text-white shadow-md">

              <HiOutlineClipboardDocumentCheck className="text-xl" />

            </div>

            <div className="ml-2 hidden sm:block">

              <p className="text-sm font-bold text-red-600">
                Step 3
              </p>

              <p className="text-xs text-gray-500">
                Review
              </p>

            </div>

          </div>

        </div>


        {/* MAIN GRID */}

        <div className="grid grid-cols-1 gap-6 lg:grid-cols-[1fr_380px]">


          {/* LEFT */}

          <div className="space-y-6">


            {/* ADDRESS */}

            <div className="rounded-2xl bg-white p-5 shadow-sm sm:p-6">

              <div className="mb-5 flex items-center justify-between">

                <div className="flex items-center gap-3">

                  <div className="flex h-11 w-11 items-center justify-center rounded-xl bg-red-50 text-red-600">

                    <HiOutlineMapPin className="text-xl" />

                  </div>

                  <div>

                    <h2 className="font-bold text-gray-900">
                      Delivery Address
                    </h2>

                    <p className="text-xs text-gray-500">
                      Your order will be delivered here
                    </p>

                  </div>

                </div>


                <button
                  onClick={() =>
                    navigate("/checkout/address", {
                      state: {
                        address,
                      },
                    })
                  }
                  className="text-sm font-semibold text-red-600 hover:text-red-700"
                >
                  Change
                </button>

              </div>


              <div className="rounded-xl bg-gray-50 p-4">

                <p className="font-semibold text-gray-900">
                  {address?.address}
                </p>

                <p className="mt-1 text-sm text-gray-600">
                  {address?.city}, {address?.district}
                </p>

                <p className="text-sm text-gray-600">
                  {address?.state} - {address?.postalCode}
                </p>

              </div>

            </div>


            {/* PAYMENT */}

            <div className="rounded-2xl bg-white p-5 shadow-sm sm:p-6">

              <div className="mb-5 flex items-center justify-between">

                <div className="flex items-center gap-3">

                  <div className="flex h-11 w-11 items-center justify-center rounded-xl bg-red-50 text-red-600">

                    {paymentMethod === "Cash on delivery" ? (

                      <HiOutlineBanknotes className="text-xl" />

                    ) : (

                      <HiOutlineCreditCard className="text-xl" />

                    )}

                  </div>


                  <div>

                    <h2 className="font-bold text-gray-900">
                      Payment Method
                    </h2>

                    <p className="text-xs text-gray-500">
                      Selected payment method
                    </p>

                  </div>

                </div>


                <button
                  onClick={() =>
                    navigate("/checkout/payment", {
                      state: {
                        address,
                      },
                    })
                  }
                  className="text-sm font-semibold text-red-600 hover:text-red-700"
                >
                  Change
                </button>

              </div>


              <div className="flex items-center gap-4 rounded-xl bg-gray-50 p-4">

                <div className="flex h-10 w-10 items-center justify-center rounded-lg bg-white">

                  {paymentMethod === "Cash on delivery" ? (

                    <HiOutlineBanknotes className="text-xl text-green-600" />

                  ) : (

                    <HiOutlineCreditCard className="text-xl text-green-600" />

                  )}

                </div>


                <div>

                  <p className="font-semibold text-gray-900">
                    {paymentMethod}
                  </p>

                  <p className="mt-1 text-xs text-gray-500">

                    {paymentMethod === "Cash on delivery"
                      ? "Pay when your order arrives"
                      : "Secure online payment"}

                  </p>

                </div>

              </div>

            </div>


            {/* ITEMS */}

            <div className="rounded-2xl bg-white p-5 shadow-sm sm:p-6">

              <div className="mb-5 flex items-center gap-3">

                <div className="flex h-11 w-11 items-center justify-center rounded-xl bg-red-50 text-red-600">

                  <HiOutlineShoppingBag className="text-xl" />

                </div>


                <div>

                  <h2 className="font-bold text-gray-900">
                    Order Items
                  </h2>

                  <p className="text-xs text-gray-500">
                    {carts.length} different items
                  </p>

                </div>

              </div>


              <div className="space-y-4">

                {carts.map((item) => (

                  <div
                    key={item._id}
                    className="flex gap-4 border-b border-gray-100 pb-4 last:border-0 last:pb-0"
                  >

                    <img
                      src={item.food.images?.[0]?.url}
                      alt={item.food.name}
                      className="h-20 w-20 shrink-0 rounded-xl object-cover"
                    />


                    <div className="min-w-0 flex-1">

                      <h3 className="font-semibold text-gray-900">
                        {item.food.name}
                      </h3>

                      <p className="mt-1 text-sm text-gray-500">
                        ₹{item.food.price} × {item.quantity}
                      </p>

                    </div>


                    <div className="text-right">

                      <p className="font-bold text-gray-900">

                        ₹
                        {(
                          item.food.price *
                          item.quantity
                        ).toFixed(2)}

                      </p>

                    </div>

                  </div>

                ))}

              </div>

            </div>

          </div>


          {/* RIGHT SUMMARY */}

          <div className="h-fit lg:sticky lg:top-28">

            <div className="rounded-2xl bg-white p-5 shadow-sm sm:p-6">


              <div className="mb-6 flex items-center gap-2">

                <HiOutlineClipboardDocumentCheck className="text-xl text-red-600" />

                <h2 className="text-lg font-bold text-gray-900">
                  Order Summary
                </h2>

              </div>


              <div className="space-y-4">


                <div className="flex justify-between text-sm">

                  <span className="text-gray-500">
                    Subtotal
                  </span>

                  <span className="font-medium text-gray-900">
                    ₹{subtotal.toFixed(2)}
                  </span>

                </div>


                <div className="flex justify-between text-sm">

                  <span className="text-gray-500">
                    Delivery Fee
                  </span>

                  <span className="font-semibold text-green-600">

                    {shippingFee === 0
                      ? "FREE"
                      : `₹${shippingFee}`}

                  </span>

                </div>


                <div className="border-t border-dashed border-gray-200 pt-4">

                  <div className="flex items-center justify-between">

                    <span className="text-lg font-bold text-gray-900">
                      Total
                    </span>

                    <span className="text-2xl font-bold text-red-600">
                      ₹{totalAmount.toFixed(2)}
                    </span>

                  </div>

                </div>


              </div>


              {/* PLACE ORDER */}

              <button
                onClick={handlePlaceOrder}
                disabled={placingOrder || orderLoading}
                className="mt-6 flex w-full items-center justify-center gap-2 rounded-xl bg-red-600 px-5 py-4 font-bold text-white shadow-lg transition hover:bg-red-700 active:scale-[0.98] disabled:cursor-not-allowed disabled:opacity-60"
              >

                {placingOrder || orderLoading ? (

                  "Placing Order..."

                ) : (

                  <>

                    <HiOutlineLockClosed className="text-lg" />

                    Place Order

                  </>

                )}

              </button>


              <p className="mt-4 text-center text-xs leading-5 text-gray-400">

                By placing your order, you agree to our
                terms and conditions.

              </p>


            </div>

          </div>

        </div>

      </div>

    </div>

  );

};


export default ReviewOrder;
