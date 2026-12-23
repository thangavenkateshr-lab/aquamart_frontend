import React, { useEffect, useState } from "react";
import { HiOutlineMinus, HiOutlinePlus, HiOutlineTrash, HiOutlineLockClosed, HiOutlineGift, HiOutlineTruck,} from "react-icons/hi2";
import { useDispatch, useSelector } from "react-redux";
import { deleteCarts, getAllCarts, updateCartsQuantity } from "../../actions/cartAction";
import { useNavigate } from "react-router-dom";
import MetaData from "../layouts/MetaData";

const Cart = () => {
  const nav = useNavigate();
  const { carts, loading, error } = useSelector((state) => state.cartState);
  const { isAuthenticate } = useSelector((state) => state.authState);
  const dispatch = useDispatch();
  useEffect(() => {
    dispatch(getAllCarts());
  }, []);

  const increaseQuantity = (item) => {
    dispatch(updateCartsQuantity(item._id, item.quantity+1));
  }
  const decreaseQuantity = (item) => {
    if(item.quantity == 1){
      return
    }
    dispatch(updateCartsQuantity(item._id, item.quantity-1));
  }

  const deleteFromCart = (id) => {
    dispatch(deleteCarts(id));
  }

  const subtotal = 48;
  const tax = 4.08;
  const deliveryFee = 0;
  const total = subtotal + tax + deliveryFee;
  if(loading){
    return(
      <p>Loading....</p>
    )
  }

  return (
    <div className="relative w-full min-h-screen bg-[url('/login.png')] bg-cover bg-center bg-fixed px-4 sm:px-6 md:px-10 lg:px-16 xl:px-20 pt-28 md:pt-32 pb-12">
      <MetaData title={'Cart'}/>
      <div className="absolute inset-0 bg-black/60"></div>
      <div className="relative max-w-7xl mx-auto">
        <div className="mb-8">
          <h1 className="text-3xl sm:text-4xl md:text-5xl font-bold text-white">My Cart</h1>
          <p className="mt-2 text-sm text-gray-300">⏱ Estimated arrival: <span className="ml-1 font-semibold text-white">25-35 mins</span></p>
        </div>
        <div className="grid grid-cols-1 lg:grid-cols-[minmax(0,1fr)_330px] gap-6 items-start">
          {isAuthenticate ? <div className="space-y-4">
            {carts?.map((item) => (
              <div key={item._id} className="bg-white/30 backdrop-blur-sm rounded-2xl p-4 sm:p-5 shadow-lg flex flex-col sm:flex-row gap-4 sm:gap-5 border border-white/10 hover:scale-103 transition-all ease-in-out duration-300 hover:shadow-lg">
                <img src={item.fish?.images[0].url} alt={item?.fish?.name} className="w-full sm:w-24 md:w-28 h-40 sm:h-24 md:h-28 object-cover rounded-xl shrink-0" />
                <div className="flex-1 min-w-0">
                  <div className="flex justify-between items-start gap-4">
                    <div className="min-w-0">
                      <h2 className="text-lg sm:text-xl font-semibold text-white truncate">{item.fish.name}</h2>
                      <p className="text-sm text-gray-200 mt-1 leading-5">{item.fish.description}</p>
                    </div>
                    <p className="text-lg sm:text-xl font-bold text-orange-400 shrink-0">${item.fish.price.toFixed(2)}</p>
                  </div>
                  <div className="flex items-center justify-between mt-5">
                    <div className="flex items-center bg-white/90 rounded-full overflow-hidden">
                      <button className="w-9 h-8 flex items-center justify-center hover:bg-gray-200 transition" onClick={() => decreaseQuantity(item)}><HiOutlineMinus size={15} /></button>
                      <span className="w-8 text-center text-sm font-medium text-gray-900">{item.quantity}</span>
                      <button className="w-9 h-8 flex items-center justify-center hover:bg-gray-200 transition" onClick={() => increaseQuantity(item)}><HiOutlinePlus size={15} /></button>
                    </div>
                    <button className="flex items-center gap-1 text-xs text-red-400 hover:text-red-300 transition" onClick={() => {deleteFromCart(item._id)}}><HiOutlineTrash size={14} />Remove</button>
                  </div>
                </div>
              </div>
            ))}
            <div className="bg-white/30 backdrop-blur-md border border-[#eadfd7] rounded-2xl p-4 sm:p-5 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4">
              <div className="flex items-center gap-4">
                <div className="w-11 h-11 rounded-full bg-white flex items-center justify-center text-white shrink-0">
                  <HiOutlineGift size={22} />
                </div>
                <div>
                  <p className="font-semibold text-sm text-white">Loyalty Reward Points</p>
                  <p className="text-xs text-gray-200 mt-1">You'll earn <span className="font-semibold text-white">148 points</span> with this order.</p>
                </div>
              </div>
              <button className="text-xs font-medium text-[#b84b13]">View Rewards</button>
            </div>
          </div> : <p className="text-white font-semibold text-xl">Login To Access The Cart Section</p> }
          <div className="w-full">
            <div className="bg-white/30 backdrop-blur-2xl rounded-2xl p-5 sm:p-6 shadow-lg">
              <h2 className="text-xl font-semibold text-white mb-6">Order Summary</h2>
              <div className="flex justify-between text-sm mb-4">
                <span className="text-gray-100">Subtotal</span>
                <span className="text-gray-200">${subtotal.toFixed(2)}</span>
              </div>
              <div className="flex justify-between text-sm mb-4">
                <span className="text-gray-100">Tax (8.5%)</span>
                <span className="text-gray-200">${tax.toFixed(2)}</span>
              </div>
              <div className="flex justify-between text-sm pb-4 border-b border-gray-200">
                <span className="text-gray-100">Delivery Fee</span>
                <span className="font-semibold text-green-600">FREE</span>
              </div>
              <div className="flex justify-between items-center mt-5">
                <span className="text-lg font-semibold text-white">Total</span>
                <span className="text-xl font-bold text-[#b84b13]">${total.toFixed(2)}</span>
              </div>
              <button onClick={() => nav("/checkout/address")} className="w-full mt-6 bg-[#ff7900] hover:bg-[#e86d00] text-white rounded-lg py-3.5 flex items-center justify-center gap-2 font-semibold transition"><HiOutlineLockClosed size={18} />Secure Checkout</button>
              <div className="flex justify-center gap-5 text-gray-400 mt-5">
                <span>▣</span>
                <span>▤</span>
                <span>▧</span>
              </div>
            </div>
            <div className="flex gap-3 mt-5 px-2">
              <HiOutlineTruck size={22} className="text-orange-400 mt-1 shrink-0" />
              <div>
                <p className="text-sm font-semibold text-white">Free delivery for VIPs</p>
                <p className="text-xs text-gray-300 leading-5 mt-1">Your order qualifies for complimentary luxury doorstep delivery.</p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Cart;