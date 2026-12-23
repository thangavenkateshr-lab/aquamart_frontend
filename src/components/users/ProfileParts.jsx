import React from 'react'
import { FiHeart, FiMapPin, FiCreditCard, FiLogOut, FiShoppingBag, FiChevronRight, FiShoppingCart} from "react-icons/fi";
import { useDispatch } from 'react-redux';
import { userLogout } from '../../actions/authAction';
import { useNavigate } from 'react-router-dom';
const ProfileParts = () => {
    const dispatch = useDispatch();
    const nav = useNavigate();
    const logout = () => {
        dispatch(userLogout());
        nav('/')
    }
    return (
        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
            <div className="bg-[#111111] border border-gray-800 rounded-2xl p-6 flex justify-between items-center hover:border-blue-500 hover:-translate-y-1 transition-all cursor-pointer">
                <div className="flex items-center gap-4">
                    <div className="w-12 h-12 rounded-xl bg-[#1b1b1b] flex items-center justify-center text-blue-500"><FiShoppingBag size={20} /></div>
                    <div>
                        <h3 className="font-semibold text-lg">Orders</h3>
                        <p className="text-sm text-gray-500">Track & View Order History</p>
                    </div>
                </div>
                <FiChevronRight className="text-gray-500" size={20} />
            </div>
            <div onClick={() => nav('/wishlist')} className="bg-[#111111] border border-gray-800 rounded-2xl p-6 flex justify-between items-center hover:border-blue-500 hover:-translate-y-1 transition-all cursor-pointer">
                <div className="flex items-center gap-4">
                    <div className="w-12 h-12 rounded-xl bg-[#1b1b1b] flex items-center justify-center text-red-500"><FiHeart size={20} /></div>
                    <div>
                        <h3 className="font-semibold text-lg">Wishlist</h3>
                        <p className="text-sm text-gray-500">Your Favourite Foods</p>
                    </div>
                </div>
                <FiChevronRight className="text-gray-500" size={20} />
            </div>
            <div className="bg-[#111111] border border-gray-800 rounded-2xl p-6 flex justify-between items-center hover:border-blue-500 hover:-translate-y-1 transition-all cursor-pointer">
                <div className="flex items-center gap-4">
                    <div className="w-12 h-12 rounded-xl bg-[#1b1b1b] flex items-center justify-center text-green-500"><FiMapPin size={20} /></div>
                    <div>
                        <h3 className="font-semibold text-lg">Saved Address</h3>
                        <p className="text-sm text-gray-500">Manage Delivery Address</p>
                    </div>
                </div>
                <FiChevronRight className="text-gray-500" size={20} />
            </div>
            <div className="bg-[#111111] border border-gray-800 rounded-2xl p-6 flex justify-between items-center hover:border-blue-500 hover:-translate-y-1 transition-all cursor-pointer">
                <div className="flex items-center gap-4">
                    <div className="w-12 h-12 rounded-xl bg-[#1b1b1b] flex items-center justify-center text-yellow-500"><FiShoppingCart size={20} /></div>
                    <div>
                        <h3 className="font-semibold text-lg">Carts</h3>
                        <p className="text-sm text-gray-500">Saved Foods for Orders</p>
                    </div>
                </div>
                <FiChevronRight className="text-gray-500" size={20} />
            </div>
            <div className="bg-[#111111] border border-gray-800 rounded-2xl p-6 flex justify-between items-center hover:border-blue-500 hover:-translate-y-1 transition-all cursor-pointer">
                <div className="flex items-center gap-4">
                    <div className="w-12 h-12 rounded-xl bg-[#1b1b1b] flex items-center justify-center text-blue-500"><FiCreditCard size={20} /></div>
                    <div>
                        <h3 className="font-semibold text-lg">Payments</h3>
                        <p className="text-sm text-gray-500">Cards & Wallets</p>
                    </div>
                </div>
                <FiChevronRight className="text-gray-500" size={20} />
            </div>
            <div onClick={logout} className="bg-[#111111] border border-gray-800 rounded-2xl p-6 flex justify-between items-center hover:border-blue-500 hover:-translate-y-1 transition-all cursor-pointer">
                <div className="flex items-center gap-4">
                    <div className="w-12 h-12 rounded-xl bg-[#1b1b1b] flex items-center justify-center text-red-500"><FiLogOut size={20} /></div>
                    <div>
                        <h3 className="font-semibold text-lg">Logout</h3>
                        <p className="text-sm text-gray-500">Sign out from account</p>
                    </div>
                </div>
                <FiChevronRight className="text-gray-500" size={20} />
            </div>
        </div>
    )
}

export default ProfileParts