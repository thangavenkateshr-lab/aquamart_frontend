import React, { useEffect, useState } from "react";
import {
  HiOutlineMapPin,
  HiOutlineCreditCard,
  HiOutlineClipboardDocumentCheck,
  HiOutlineCheckCircle,
  HiOutlineArrowLeft,
  HiOutlineArrowRight,
  HiOutlineShoppingBag,
  HiOutlineBanknotes,
} from "react-icons/hi2";

import { useDispatch, useSelector } from "react-redux";
import { useLocation, useNavigate } from "react-router-dom";

import { getAllCarts } from "../../actions/cartAction";
import MetaData from "../layouts/MetaData";

const PaymentCheckout = () => {
  const dispatch = useDispatch();
  const navigate = useNavigate();
  const location = useLocation();

  // =========================
  // REDUX
  // =========================

  const { carts, loading } = useSelector(
    (state) => state.cartState
  );

  const { isAuthenticate } = useSelector(
    (state) => state.authState
  );

  // =========================
  // ADDRESS FROM PREVIOUS PAGE
  // =========================

  const address = location.state?.address;

  // =========================
  // PAYMENT
  // =========================

  const [paymentMethod, setPaymentMethod] = useState("");

  // =========================
  // GET CART
  // =========================

  useEffect(() => {
    if (isAuthenticate) {
      dispatch(getAllCarts());
    }
  }, [dispatch, isAuthenticate]);

  // =========================
  // IF USER DIRECTLY OPENS
  // PAYMENT PAGE
  // =========================

  useEffect(() => {
    if (!address) {
      navigate("/checkout/address", {
        replace: true,
      });
    }
  }, [address, navigate]);

  // =========================
  // CART CALCULATION
  // =========================

  const subtotal =
    carts?.reduce((total, item) => {
      return total + item.food.price * item.quantity;
    }, 0) || 0;

  const shippingFee = subtotal >= 500 ? 0 : 40;

  const totalAmount = subtotal + shippingFee;

  // =========================
  // CONTINUE
  // =========================

  const handleContinue = () => {
    if (!paymentMethod) {
      alert("Please select a payment method");
      return;
    }

    navigate("/checkout/review", {
      state: {
        address,
        paymentMethod,
      },
    });
  };

  // =========================
  // LOGIN
  // =========================

  if (!isAuthenticate) {
    return (
      <div className="min-h-screen flex items-center justify-center bg-gray-100 px-4">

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

  // =========================
  // LOADING
  // =========================

  if (loading) {
    return (
      <div className="min-h-screen flex items-center justify-center">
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
      <div className="min-h-screen flex items-center justify-center bg-gray-50 px-4">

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

  return (
    <div className="min-h-screen bg-gray-50 px-4 pb-12 pt-28 sm:px-6 lg:px-10">

      <MetaData title="Checkout - Payment" />

      <div className="mx-auto max-w-7xl">

        {/* =================================
            HEADER
        ================================= */}

        <div className="mb-8">

          <h1 className="text-3xl font-bold text-gray-900 sm:text-4xl">
            Checkout
          </h1>

          <p className="mt-2 text-sm text-gray-500">
            Complete your order step by step
          </p>

        </div>

        {/* =================================
            STEPPER
        ================================= */}

        <div className="mb-10 flex items-center justify-center">

          {/* ADDRESS */}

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

          {/* LINE */}

          <div className="mx-3 h-[2px] w-12 bg-green-500 sm:mx-6 sm:w-24" />

          {/* PAYMENT */}

          <div className="flex items-center">

            <div className="flex h-11 w-11 items-center justify-center rounded-full bg-red-600 text-white shadow-md">
              <HiOutlineCreditCard className="text-xl" />
            </div>

            <div className="ml-2 hidden sm:block">

              <p className="text-sm font-bold text-red-600">
                Step 2
              </p>

              <p className="text-xs text-gray-500">
                Payment
              </p>

            </div>

          </div>

          {/* LINE */}

          <div className="mx-3 h-[2px] w-12 bg-gray-200 sm:mx-6 sm:w-24" />

          {/* REVIEW */}

          <div className="flex items-center">

            <div className="flex h-11 w-11 items-center justify-center rounded-full bg-gray-200 text-gray-400">
              <HiOutlineClipboardDocumentCheck className="text-xl" />
            </div>

            <div className="ml-2 hidden sm:block">

              <p className="text-sm font-semibold text-gray-400">
                Step 3
              </p>

              <p className="text-xs text-gray-400">
                Review
              </p>

            </div>

          </div>

        </div>

        {/* =================================
            MAIN
        ================================= */}

        <div className="grid grid-cols-1 gap-6 lg:grid-cols-[1fr_380px]">

          {/* =================================
              LEFT - PAYMENT
          ================================= */}

          <div className="rounded-2xl bg-white p-5 shadow-sm sm:p-7">

            <div className="mb-8 flex items-center gap-3">

              <div className="flex h-12 w-12 items-center justify-center rounded-xl bg-red-50 text-red-600">
                <HiOutlineCreditCard className="text-2xl" />
              </div>

              <div>

                <h2 className="text-xl font-bold text-gray-900 sm:text-2xl">
                  Payment Method
                </h2>

                <p className="text-sm text-gray-500">
                  Choose how you want to pay
                </p>

              </div>

            </div>

            {/* =================================
                PAYMENT OPTIONS
            ================================= */}

            <div className="space-y-4">

              {/* COD */}

              <button
                type="button"
                onClick={() =>
                  setPaymentMethod("Cash on delivery")
                }
                className={`w-full rounded-2xl border p-5 text-left transition-all duration-200 ${
                  paymentMethod === "Cash on delivery"
                    ? "border-red-500 bg-red-50 ring-2 ring-red-100"
                    : "border-gray-200 bg-white hover:border-gray-300 hover:bg-gray-50"
                }`}
              >

                <div className="flex items-center gap-4">

                  {/* RADIO */}

                  <div
                    className={`flex h-5 w-5 shrink-0 items-center justify-center rounded-full border-2 ${
                      paymentMethod ===
                      "Cash on delivery"
                        ? "border-red-600"
                        : "border-gray-300"
                    }`}
                  >

                    {paymentMethod ===
                      "Cash on delivery" && (
                      <div className="h-2.5 w-2.5 rounded-full bg-red-600" />
                    )}

                  </div>

                  {/* ICON */}

                  <div
                    className={`flex h-12 w-12 shrink-0 items-center justify-center rounded-xl ${
                      paymentMethod ===
                      "Cash on delivery"
                        ? "bg-red-100 text-red-600"
                        : "bg-gray-100 text-gray-500"
                    }`}
                  >
                    <HiOutlineBanknotes className="text-2xl" />
                  </div>

                  {/* CONTENT */}

                  <div className="min-w-0 flex-1">

                    <h3 className="font-semibold text-gray-900">
                      Cash on Delivery
                    </h3>

                    <p className="mt-1 text-sm text-gray-500">
                      Pay with cash when your order arrives
                    </p>

                  </div>

                  <span className="hidden rounded-lg bg-gray-100 px-3 py-1 text-xs font-semibold text-gray-500 sm:block">
                    COD
                  </span>

                </div>

              </button>

              {/* ONLINE */}

              <button
                type="button"
                onClick={() =>
                  setPaymentMethod("Online Payment")
                }
                className={`w-full rounded-2xl border p-5 text-left transition-all duration-200 ${
                  paymentMethod === "Online Payment"
                    ? "border-red-500 bg-red-50 ring-2 ring-red-100"
                    : "border-gray-200 bg-white hover:border-gray-300 hover:bg-gray-50"
                }`}
              >

                <div className="flex items-center gap-4">

                  {/* RADIO */}

                  <div
                    className={`flex h-5 w-5 shrink-0 items-center justify-center rounded-full border-2 ${
                      paymentMethod ===
                      "Online Payment"
                        ? "border-red-600"
                        : "border-gray-300"
                    }`}
                  >

                    {paymentMethod ===
                      "Online Payment" && (
                      <div className="h-2.5 w-2.5 rounded-full bg-red-600" />
                    )}

                  </div>

                  {/* ICON */}

                  <div
                    className={`flex h-12 w-12 shrink-0 items-center justify-center rounded-xl ${
                      paymentMethod ===
                      "Online Payment"
                        ? "bg-red-100 text-red-600"
                        : "bg-gray-100 text-gray-500"
                    }`}
                  >
                    <HiOutlineCreditCard className="text-2xl" />
                  </div>

                  {/* CONTENT */}

                  <div className="min-w-0 flex-1">

                    <h3 className="font-semibold text-gray-900">
                      Online Payment
                    </h3>

                    <p className="mt-1 text-sm text-gray-500">
                      Pay securely using UPI, Card or Net Banking
                    </p>

                  </div>

                  <span className="hidden rounded-lg bg-gray-100 px-3 py-1 text-xs font-semibold text-gray-500 sm:block">
                    ONLINE
                  </span>

                </div>

              </button>

            </div>

            {/* SECURITY */}

            <div className="mt-6 rounded-xl border border-green-100 bg-green-50 p-4">

              <div className="flex gap-3">

                <HiOutlineCheckCircle className="mt-0.5 shrink-0 text-xl text-green-600" />

                <div>

                  <p className="text-sm font-semibold text-green-800">
                    Secure Payment
                  </p>

                  <p className="mt-1 text-xs leading-5 text-green-700">
                    Your payment information is securely processed.
                  </p>

                </div>

              </div>

            </div>

            {/* BUTTONS */}

            <div className="mt-8 flex items-center justify-between border-t border-gray-100 pt-6">

              <button
                onClick={() =>
                  navigate("/checkout/address", {
                    state: {
                      address,
                    },
                  })
                }
                className="flex items-center gap-2 rounded-xl border border-gray-300 px-4 py-3 text-sm font-medium text-gray-700 transition hover:bg-gray-50"
              >
                <HiOutlineArrowLeft />
                Back
              </button>

              <button
                onClick={handleContinue}
                className="flex items-center gap-2 rounded-xl bg-red-600 px-6 py-3 text-sm font-semibold text-white shadow-sm transition hover:bg-red-700 active:scale-95"
              >
                Continue
                <HiOutlineArrowRight />
              </button>

            </div>

          </div>

          {/* =================================
              RIGHT - ORDER SUMMARY
          ================================= */}

          <div className="h-fit rounded-2xl bg-white p-5 shadow-sm lg:sticky lg:top-28">

            <div className="mb-5 flex items-center justify-between">

              <div className="flex items-center gap-2">

                <HiOutlineShoppingBag className="text-xl text-red-600" />

                <h2 className="text-lg font-bold text-gray-900">
                  Your Order
                </h2>

              </div>

              <span className="rounded-full bg-red-50 px-3 py-1 text-xs font-semibold text-red-600">
                {carts.length} Items
              </span>

            </div>

            {/* ITEMS */}

            <div className="max-h-[420px] space-y-4 overflow-y-auto pr-1">

              {carts.map((item) => (

                <div
                  key={item._id}
                  className="flex gap-3"
                >

                  <div className="relative shrink-0">

                    <img
                      src={item.food.images?.[0]?.url}
                      alt={item.food.name}
                      className="h-16 w-16 rounded-xl object-cover"
                    />

                    <span className="absolute -right-2 -top-2 flex h-6 w-6 items-center justify-center rounded-full bg-red-600 text-xs font-bold text-white">
                      {item.quantity}
                    </span>

                  </div>

                  <div className="min-w-0 flex-1">

                    <h3 className="truncate text-sm font-semibold text-gray-900">
                      {item.food.name}
                    </h3>

                    <p className="mt-1 text-xs text-gray-500">
                      ₹{item.food.price} × {item.quantity}
                    </p>

                  </div>

                  <p className="shrink-0 text-sm font-bold text-gray-900">
                    ₹
                    {(
                      item.food.price *
                      item.quantity
                    ).toFixed(2)}
                  </p>

                </div>

              ))}

            </div>

            {/* SUMMARY */}

            <div className="mt-5 border-t border-gray-100 pt-5">

              <div className="mb-3 flex justify-between text-sm">

                <span className="text-gray-500">
                  Subtotal
                </span>

                <span>
                  ₹{subtotal.toFixed(2)}
                </span>

              </div>

              <div className="mb-3 flex justify-between text-sm">

                <span className="text-gray-500">
                  Delivery Fee
                </span>

                <span className="font-semibold text-green-600">
                  {shippingFee === 0
                    ? "FREE"
                    : `₹${shippingFee}`}
                </span>

              </div>

              <div className="my-4 border-t border-dashed" />

              <div className="flex justify-between">

                <span className="font-bold text-gray-900">
                  Total
                </span>

                <span className="text-xl font-bold text-red-600">
                  ₹{totalAmount.toFixed(2)}
                </span>

              </div>

            </div>

          </div>

        </div>

      </div>

    </div>
  );
};

export default PaymentCheckout;