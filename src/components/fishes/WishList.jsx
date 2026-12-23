
import { useEffect } from "react";
import { useNavigate } from "react-router-dom";
import { useDispatch, useSelector } from "react-redux";
import {
    FaHeart,
    FaShoppingCart,
    FaTrash,
    FaStar,
    FaArrowRight
} from "react-icons/fa";

import {
    clearErrorWish,
    deleteWishList,
    getAllWishLists
} from "../../actions/wishAction";

import { toast } from "react-toastify";

export default function Wishlist() {
    const nav = useNavigate();
    const dispatch = useDispatch();

    const { loading, wishLists, error } = useSelector(
        (state) => state.wishState
    );

    useEffect(() => {
        dispatch(getAllWishLists());
    }, [dispatch]);

    useEffect(() => {
        if (error) {
            toast(error, {
                position: "bottom-center",
                type: "error",
                onOpen: () => {
                    dispatch(clearErrorWish());
                }
            });
        }
    }, [error, dispatch]);

    const wishListDelete = (id) => {
        dispatch(deleteWishList(id));
    };

    if (loading) {
        return (
            <p>Loading...</p>
        );
    }

    return (
        <section className="min-h-screen bg-gray-950 px-4 py-8 text-white sm:px-6 lg:px-10">
            <div className="mx-auto max-w-7xl">

                <div className="mb-8 flex flex-col justify-between gap-5 sm:flex-row sm:items-end">
                    <div>
                        <div className="mb-3 flex items-center gap-2 text-sm text-gray-400">
                            <span
                                className="cursor-pointer"
                                onClick={() => nav("/")}
                            >
                                Home
                            </span>

                            <FaArrowRight size={14} />

                            <span className="text-white">
                                Wishlist
                            </span>
                        </div>

                        <h1 className="text-3xl font-bold tracking-tight sm:text-4xl">
                            My Wishlist
                        </h1>

                        <p className="mt-2 text-sm text-gray-400">
                            Save your favorite fishs and shop them whenever you want.
                        </p>
                    </div>

                    <div className="flex items-center gap-2 rounded-full border border-white/10 bg-white/10 px-4 py-2">
                        <FaHeart
                            size={17}
                            className="fill-red-500 text-red-500"
                        />

                        <span className="text-sm text-gray-300">
                            {wishLists.length} Items
                        </span>
                    </div>
                </div>

                {wishLists.length > 0 ? (
                    <div className="grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4">

                        {wishLists.map((wishList) => (
                            <div
                                onClick={() => nav(`/fish/${wishList.fish._id}`)}
                                key={wishList._id}
                                className="group overflow-hidden rounded-2xl border border-white/10 bg-white/7 shadow-xl shadow-black/10 transition duration-300 hover:-translate-y-1 hover:border-white/20 hover:bg-white/10"
                            >

                                <div className="relative aspect-square overflow-hidden bg-gray-900">
                                    <img
                                        src={wishList?.fish?.images?.[0].url}
                                        alt={wishList?.fish?.name}
                                        className="h-full w-full object-cover transition duration-500 group-hover:scale-105"
                                    />

                                    <button
                                        onClick={() => wishListDelete(wishList?._id)}
                                        className="absolute right-3 top-3 flex h-9 w-9 items-center justify-center rounded-full border border-white/10 bg-black/60 text-gray-300 backdrop-blur-md transition hover:bg-red-500 hover:text-white"
                                        title="Remove from wishlist"
                                    >
                                        <FaTrash size={16} />
                                    </button>
                                </div>

                                <div className="p-4">

                                    <div className="mb-2 flex items-center gap-2">
                                        <div className="flex items-center gap-1 rounded-md bg-green-500/10 px-2 py-1">
                                            <FaStar
                                                size={13}
                                                className="fill-yellow-400 text-yellow-400"
                                            />

                                            <span className="text-xs font-semibold text-green-400">
                                                {wishList?.fish?.ratings}
                                            </span>
                                        </div>

                                        <span className="text-xs text-gray-500">
                                            ({wishList?.fish?.noOfReviews} reviews)
                                        </span>
                                    </div>

                                    <h2 className="line-clamp-2 min-h-12 text-[15px] font-semibold leading-6 text-gray-100">
                                        {wishList?.fish?.name}
                                    </h2>

                                    <div className="mt-3 flex items-center gap-2">
                                        <span className="text-xl font-bold">
                                            ₹{wishList?.fish?.price.toLocaleString("en-IN")}
                                        </span>
                                    </div>

                                    <div className="mt-2">
                                        {wishList?.fish?.stock ? (
                                            <span className="text-xs font-medium text-emerald-400">
                                                ● In Stock
                                            </span>
                                        ) : (
                                            <span className="text-xs font-medium text-red-400">
                                                ● Currently unavailable
                                            </span>
                                        )}
                                    </div>

                                    <div className="mt-5 flex gap-2">
                                        <button
                                            disabled={!wishList?.fish?.stock}
                                            className={`flex flex-1 items-center justify-center gap-2 rounded-xl px-3 py-3 text-sm font-semibold transition ${
                                                wishList?.fish?.stock
                                                    ? "bg-white text-gray-950 hover:bg-gray-200"
                                                    : "cursor-not-allowed bg-gray-800 text-gray-500"
                                            }`}
                                        >
                                            <FaShoppingCart size={17} />

                                            {wishList?.fish?.stock
                                                ? "Add to Cart"
                                                : "Out of Stock"}
                                        </button>

                                        <button
                                            className="flex h-11 w-11 items-center justify-center rounded-xl border border-white/10 bg-white/10 text-gray-400 transition hover:border-red-500/30 hover:bg-red-500/10 hover:text-red-400"
                                            title="Remove"
                                        >
                                            <FaHeart
                                                size={17}
                                                className="fill-red-500 text-red-500"
                                            />
                                        </button>
                                    </div>

                                </div>
                            </div>
                        ))}

                    </div>
                ) : (
                    <div className="flex min-h-120 flex-col items-center justify-center rounded-3xl border border-dashed border-white/10 bg-white/10 px-6 text-center">

                        <div className="mb-5 flex h-20 w-20 items-center justify-center rounded-full bg-red-500/10">
                            <FaHeart
                                size={34}
                                className="text-red-400"
                            />
                        </div>

                        <h2 className="text-2xl font-bold">
                            Your wishlist is empty
                        </h2>

                        <p className="mt-2 max-w-md text-sm leading-6 text-gray-500">
                            Looks like you haven't saved anything yet. Explore our products
                            and add your favorites here.
                        </p>

                        <button
                            onClick={() => nav("/menu")}
                            className="mt-6 rounded-xl bg-white px-6 py-3 text-sm font-semibold text-gray-950 transition hover:bg-gray-200"
                        >
                            Explore fishs
                        </button>

                    </div>
                )}

            </div>
        </section>
    );
}
