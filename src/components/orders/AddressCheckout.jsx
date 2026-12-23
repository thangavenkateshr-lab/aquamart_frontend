import React, { useEffect, useState } from "react";
import {
  HiOutlineMapPin,
  HiOutlineCreditCard,
  HiOutlineClipboardDocumentCheck,
  HiOutlineCheckCircle,
  HiOutlineArrowRight,
  HiOutlineArrowLeft,
  HiOutlineShoppingBag,
} from "react-icons/hi2";

import { useDispatch, useSelector } from "react-redux";
import { useNavigate } from "react-router-dom";

import { getAllCarts } from "../../actions/cartAction";
import MetaData from "../layouts/MetaData";
import { addressCreate } from "../../actions/addressAction";

const AddressCheckout = () => {
  const dispatch = useDispatch();
  const navigate = useNavigate();
  const { carts, loading } = useSelector((state) => state.cartState);
  const { isAuthenticate } = useSelector((state) => state.authState);
  const { loading: addressLoading, error } = useSelector((state) => state.addressState);
  const [address, setAddress] = useState({
    address: "",
    state: "",
    district: "",
    city: "",
    postalCode: "",
  });

  useEffect(() => {
    if (isAuthenticate) {
      dispatch(getAllCarts());
    }
  }, [dispatch, isAuthenticate]);

  const handleChange = (e) => {
    const { name, value } = e.target;
    setAddress((prev) => ({
      ...prev,
      [name]: value,
    }));
  };

  const validateAddress = () => {
    if (!address.address.trim()) {
      alert("Please enter your address");
      return false;
    }

    if (!address.state.trim()) {
      alert("Please enter your state");
      return false;
    }

    if (!address.district.trim()) {
      alert("Please enter your district");
      return false;
    }

    if (!address.city.trim()) {
      alert("Please enter your city");
      return false;
    }

    if (!address.postalCode.trim()) {
      alert("Please enter your postal code");
      return false;
    }
    return true;
  };


  const handleContinue = () => {
    if (!validateAddress()) return;
    dispatch(addressCreate(address));
    navigate("/checkout/payment", {
      state: {
        address,
      },
    });
  };

  const subtotal = carts?.reduce((total, item) => { return total + item.food.price * item.quantity; }, 0) || 0;
  const shippingFee = subtotal >= 500 ? 0 : 40;
  const totalAmount = subtotal + shippingFee;

  if (!isAuthenticate) {
    return (
      <div className="min-h-screen flex items-center justify-center bg-gray-100 px-4">
        <div className="text-center">
          <HiOutlineShoppingBag className="mx-auto text-6xl text-gray-300" />
          <h2 className="mt-4 text-2xl font-bold text-gray-900">Please Login</h2>
          <p className="mt-2 text-gray-500">Login to continue your order.</p>
          <button
            onClick={() => navigate("/login")}
            className="mt-5 rounded-xl bg-red-600 px-6 py-3 font-semibold text-white hover:bg-red-700"
          >Login</button>
        </div>
      </div>
    );
  }

  if (loading) {
    return (
      <div className="min-h-screen flex items-center justify-center">
        <p className="text-gray-600">
          Loading your cart...
        </p>
      </div>
    );
  }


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

      <MetaData title="Checkout - Address" />

      <div className="mx-auto max-w-7xl">

        {/* =================================
            TOP TITLE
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

          {/* STEP 1 */}

          <div className="flex items-center">

            <div className="flex h-11 w-11 items-center justify-center rounded-full bg-red-600 text-white shadow-md">
              <HiOutlineMapPin className="text-xl" />
            </div>

            <div className="ml-2 hidden sm:block">

              <p className="text-sm font-bold text-red-600">
                Step 1
              </p>

              <p className="text-xs text-gray-500">
                Address
              </p>

            </div>

          </div>

          {/* LINE */}

          <div className="mx-3 h-0.5 w-12 bg-gray-200 sm:mx-6 sm:w-24" />

          {/* STEP 2 */}

          <div className="flex items-center">

            <div className="flex h-11 w-11 items-center justify-center rounded-full bg-gray-200 text-gray-400">
              <HiOutlineCreditCard className="text-xl" />
            </div>

            <div className="ml-2 hidden sm:block">

              <p className="text-sm font-semibold text-gray-400">
                Step 2
              </p>

              <p className="text-xs text-gray-400">
                Payment
              </p>

            </div>

          </div>

          {/* LINE */}

          <div className="mx-3 h-0.5 w-12 bg-gray-200 sm:mx-6 sm:w-24" />

          {/* STEP 3 */}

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
            MAIN CONTENT
        ================================= */}

        <div className="grid grid-cols-1 gap-6 lg:grid-cols-[1fr_380px]">

          {/* =================================
              LEFT - ADDRESS
          ================================= */}

          <div className="rounded-2xl bg-white p-5 shadow-sm sm:p-7">

            <div className="mb-7 flex items-center gap-3">

              <div className="flex h-12 w-12 items-center justify-center rounded-xl bg-red-50 text-red-600">
                <HiOutlineMapPin className="text-2xl" />
              </div>

              <div>

                <h2 className="text-xl font-bold text-gray-900 sm:text-2xl">
                  Delivery Address
                </h2>

                <p className="text-sm text-gray-500">
                  Where should we deliver your order?
                </p>
              </div>
            </div>

            <div className="grid grid-cols-1 gap-5 sm:grid-cols-2">
              <div className="sm:col-span-2">
                <label className="mb-2 block text-sm font-semibold text-gray-700">Full Address</label>
                <textarea
                  name="address"
                  value={address.address}
                  onChange={handleChange}
                  rows={4}
                  placeholder="House No, Street, Area..."
                  className="w-full resize-none rounded-xl border border-gray-300 px-4 py-3 text-sm outline-none transition focus:border-red-500 focus:ring-2 focus:ring-red-100"/>
              </div>

              <div>
                <label className="mb-2 block text-sm font-semibold text-gray-700">
                  State
                </label>

                <input
                  type="text"
                  name="state"
                  value={address.state}
                  onChange={handleChange}
                  placeholder="Tamil Nadu"
                  className="w-full rounded-xl border border-gray-300 px-4 py-3 text-sm outline-none transition focus:border-red-500 focus:ring-2 focus:ring-red-100"
                />

              </div>

              {/* DISTRICT */}

              <div>

                <label className="mb-2 block text-sm font-semibold text-gray-700">
                  District
                </label>

                <input
                  type="text"
                  name="district"
                  value={address.district}
                  onChange={handleChange}
                  placeholder="Chennai"
                  className="w-full rounded-xl border border-gray-300 px-4 py-3 text-sm outline-none transition focus:border-red-500 focus:ring-2 focus:ring-red-100"
                />

              </div>

              {/* CITY */}

              <div>

                <label className="mb-2 block text-sm font-semibold text-gray-700">
                  City
                </label>

                <input
                  type="text"
                  name="city"
                  value={address.city}
                  onChange={handleChange}
                  placeholder="Chennai"
                  className="w-full rounded-xl border border-gray-300 px-4 py-3 text-sm outline-none transition focus:border-red-500 focus:ring-2 focus:ring-red-100"
                />
              </div>

              <div>
                <label className="mb-2 block text-sm font-semibold text-gray-700">Postal Code</label>
                <input
                  type="text"
                  name="postalCode"
                  value={address.postalCode}
                  onChange={handleChange}
                  placeholder="600001"
                  maxLength={6}
                  className="w-full rounded-xl border border-gray-300 px-4 py-3 text-sm outline-none transition focus:border-red-500 focus:ring-2 focus:ring-red-100"
                />
              </div>
            </div>
            <div className="mt-8 flex items-center justify-between border-t border-gray-100 pt-6">
              <button
                onClick={() => navigate("/cart")}
                className="flex items-center gap-2 rounded-xl border border-gray-300 px-4 py-3 text-sm font-medium text-gray-700 transition hover:bg-gray-50"
              >
                <HiOutlineArrowLeft />
                Back to Cart
              </button>

              <button
                onClick={handleContinue}
                className="flex items-center gap-2 rounded-xl bg-red-600 px-6 py-3 text-sm font-semibold text-white shadow-sm transition hover:bg-red-700 active:scale-95"
              >
                Continue
                <HiOutlineArrowRight className="text-lg" />
              </button>

            </div>
          </div>

          <div className="h-fit rounded-2xl bg-white p-5 shadow-sm lg:sticky lg:top-28">
            <div className="mb-5 flex items-center justify-between">
              <div className="flex items-center gap-2">
                <HiOutlineShoppingBag className="text-xl text-red-600" />
                <h2 className="text-lg font-bold text-gray-900">Your Order</h2>
              </div>
              <span className="rounded-full bg-red-50 px-3 py-1 text-xs font-semibold text-red-600">{carts.length} Items</span>
            </div>

            <div className="max-h-96 space-y-4 overflow-y-auto pr-1">
              {carts.map((item) => (
                <div key={item._id} className="flex gap-3">
                  {/* IMAGE */}
                  <div className="relative shrink-0">
                    <img src={item.food.images?.[0]?.url} alt={item.food.name} className="h-16 w-16 rounded-xl object-cover"/>
                    <span className="absolute -right-2 -top-2 flex h-6 w-6 items-center justify-center rounded-full bg-red-600 text-xs font-bold text-white">{item.quantity}</span>
                  </div>
                  <div className="min-w-0 flex-1">
                    <h3 className="truncate text-sm font-semibold text-gray-900">{item.food.name}</h3>
                    <p className="mt-1 text-xs text-gray-500">₹{item.food.price} × {item.quantity}</p>
                  </div>
                  <div className="shrink-0">
                    <p className="text-sm font-bold text-gray-900">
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

            {/* SUMMARY */}

            <div className="mt-5 border-t border-gray-100 pt-5">
              <div className="mb-3 flex justify-between text-sm">
                <span className="text-gray-500">Subtotal</span>
                <span className="font-medium text-gray-900">₹{subtotal.toFixed(2)}</span>
              </div>
              <div className="mb-3 flex justify-between text-sm">
                <span className="text-gray-500">Delivery Fee</span>
                <span className="font-semibold text-green-600">
                  {shippingFee === 0
                    ? "FREE"
                    : `₹${shippingFee}`}
                </span>
              </div>
              <div className="my-4 border-t border-dashed border-gray-200" />
              <div className="flex items-center justify-between">
                <span className="font-bold text-gray-900">Total</span>
                <span className="text-xl font-bold text-red-600">₹{totalAmount.toFixed(2)}</span>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default AddressCheckout;