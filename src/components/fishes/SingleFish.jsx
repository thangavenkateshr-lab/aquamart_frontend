import { useEffect, useState } from "react";
import { useDispatch, useSelector } from "react-redux";
import { useParams } from "react-router-dom";
import { FaArrowAltCircleLeft, FaArrowAltCircleRight, FaHeart, FaStar, FaTrash } from "react-icons/fa";
import { fishGet } from "../../actions/fishAction";
import { addToCarts } from "../../actions/cartAction";
import { reviewCreate, reviewsGet, reviewDelete } from "../../actions/reviewsAction";
import { addWishLists, clearErrorWish } from '../../actions/wishAction';
import { toast } from 'react-toastify'

export const SingleFish = () => {
    const dispatch = useDispatch();
    const { id } = useParams();

    const { loading: fishLoading, fish } = useSelector((state) => state.fishState);
    const { loading: reviewLoading, reviews, error: reviewError } = useSelector((state) => state.reviewsState);
    const { loading: wishLoading, error: wishError } = useSelector((state) => state.wishState);
    const { user } = useSelector((state) => state.authState);

    const [quantity, setQuantity] = useState(1);
    const [current, setCurrent] = useState(0);
    const [rating, setRating] = useState(5);
    const [comment, setComment] = useState("");

    useEffect(() => {
        dispatch(fishGet(id));
    }, [dispatch, id]);

    useEffect(() => {
        if (id) {
            dispatch(reviewsGet(id));
        }
    }, [dispatch, id]);


    useEffect(() => {
        setCurrent(0);
    }, [fish]);

    if (fishLoading) {
        return (
            <div className="min-h-screen bg-gray-950 flex items-center justify-center">
                <p className="text-white text-lg">Loading...</p>
            </div>
        );
    }

    if (!fish) {
        return (
            <div className="min-h-screen bg-gray-950 flex items-center justify-center">
                <p className="text-white text-lg">
                    fish not found.
                </p>
            </div>
        );
    }

    const images = fish?.images || [];

    const previousSlide = () => {
        if (images.length === 0) return;
        setCurrent((prev) => prev === 0 ? images.length - 1 : prev - 1);
    };

    const nextSlide = () => {
        if (images.length === 0) return;
        setCurrent((prev) => prev === images.length - 1 ? 0  : prev + 1);
    };

    const increaseQuantity = () => {
        setQuantity((prev) => prev + 1);
    };


    const decreaseQuantity = () => {
        setQuantity((prev) => prev > 1 ? prev - 1 : 1);
    };

    const AddToCart = (fishId) => {
        dispatch(addToCarts(fishId, quantity));
    };
    
    const AddToWishList = (id) => {
        dispatch(addWishLists(id))
        if(wishError){
            toast(wishError, {
                position : 'bottom-center',
                type : 'error',
                onOpen : () => {dispatch(clearErrorWish())}
            })
        }
    }

    const submitReview = (e) => {
        e.preventDefault();
        if (!user) {
            alert("Please login to add a review");
            return;
        }
        if (!comment.trim()) {
            alert("Please enter your comment");
            return;
        }
        const formData = {
            fishId: fish._id,
            ratings: Number(rating),
            comments: comment.trim()
        };
        dispatch(reviewCreate(formData));
        setComment("");
        setRating(5);
    };

    const handleDeleteReview = () => {
        if (!window.confirm("Are you sure you want to delete your review?")) {
            return;
        }
        dispatch(reviewDelete(fish._id));
    };

    const isMyReview = (review) => {
        if (!user || !review?.user) {
            return false;
        }

        const reviewUserId =
            typeof review.user === "object" ? review.user._id : review.user;

        return (
            reviewUserId?.toString() ===
            user?._id?.toString()
        );

    };


    return (
        <div className="min-h-screen w-full bg-gray-950 py-20 md:py-25">
            <div className="w-full max-w-7xl mx-auto px-4 sm:px-6 md:px-10 lg:px-16">
                <div className="flex flex-col lg:flex-row items-center justify-center gap-8 lg:gap-12">
                    <div className="w-full lg:w-1/2">
                        <div className="relative w-full h-80 sm:h-96 md:h-120 lg:h-130 bg-gray-900 rounded-2xl overflow-hidden">
                            {images.length > 0 ? (
                                <img src={images[current]?.url} alt={fish?.name} className="w-full h-full object-cover"/>
                            ) : (
                                <div className="w-full h-full flex items-center justify-center">
                                    <p className="text-gray-500">No image available</p>
                                </div>
                            )}
                            {images.length > 1 && (
                                <button onClick={previousSlide} className="absolute left-4 top-1/2 -translate-y-1/2 text-white text-3xl hover:text-orange-500 transition"><FaArrowAltCircleLeft /></button>
                            )}
                            {images.length > 1 && (
                                <button onClick={nextSlide} className="absolute right-4 top-1/2 -translate-y-1/2 text-white text-3xl hover:text-orange-500 transition"><FaArrowAltCircleRight /></button>
                            )}
                            {images.length > 1 && (
                                <div className="absolute bottom-4 left-1/2 -translate-x-1/2 flex gap-2">
                                    {images.map((_, index) => (
                                        <button
                                            key={index}
                                            onClick={() =>
                                                setCurrent(index)
                                            }
                                            className={`w-2.5 h-2.5 rounded-full transition ${
                                                current === index
                                                    ? "bg-orange-500"
                                                    : "bg-white/50"
                                            }`}
                                        />

                                    ))}

                                </div>
                            )}
                        </div>
                    </div>

                    <div className="w-full lg:w-1/2 text-white">
                        <p className="text-orange-400 font-semibold uppercase tracking-wider text-sm md:text-base">
                            {fish?.category}
                        </p>
                        <h1 className="text-3xl sm:text-4xl md:text-5xl font-bold mt-2">
                            {fish?.name}
                        </h1>
                        <div className="flex items-center gap-3 mt-5">
                            <div className="flex items-center gap-2 bg-orange-500 text-white px-3 py-1.5 rounded-lg">
                                <FaStar />
                                <span className="font-semibold">
                                    {Number(fish?.ratings || 0).toFixed(1)}
                                </span>
                            </div>
                            <p className="text-gray-400">
                                {fish?.noOfReviews || 0} Reviews
                            </p>
                        </div>
                        <p className="text-gray-400 leading-7 mt-6 text-base md:text-lg">
                            {fish?.description}
                        </p>
                        <div className="flex items-center gap-4 mt-6">
                            <span className="text-3xl md:text-4xl font-bold text-orange-500">
                                ${fish?.price}
                            </span>
                            {fish?.offer > 0 && (
                                <span className="bg-red-500 text-white px-3 py-1 rounded-full text-sm font-semibold">
                                    {fish?.offer}% OFF
                                </span>
                            )}
                        </div>
                        <div className="flex items-center gap-4 mt-6">
                            <button disabled={quantity == 1} onClick={decreaseQuantity} className="px-4 py-2 rounded-xl bg-orange-500 hover:bg-orange-600 text-white">-</button>
                            <div className="px-4 py-2 rounded-xl bg-white text-gray-600">{quantity}</div>
                            <button disabled={quantity == fish?.stock} onClick={increaseQuantity} className="px-4 py-2 rounded-xl bg-orange-500 hover:bg-orange-600 text-white">+</button>
                        </div>
                        <div className="flex flex-wrap gap-3 mt-6">
                            <div className="bg-gray-900 border border-gray-800 px-4 py-2 rounded-xl">
                                {fish?.stock >= 0 ? (
                                    <span className="text-green-400">
                                        Available
                                    </span>
                                ) : (
                                    <span className="text-red-400">
                                        Currently Unavailable
                                    </span>
                                )}
                            </div>
                        </div>
                        <button disabled={fish?.stock <= 0} onClick={() =>AddToCart(fish._id)} className="w-full sm:w-auto mt-8 bg-orange-500 hover:bg-orange-600 disabled:bg-gray-700 disabled:text-gray-500 text-white font-semibold px-8 py-4 rounded-xl transition duration-300">Add to Cart</button>
                        <button disabled={fish?.stock <= 0} onClick={() => AddToWishList(fish._id)} className="w-full sm:w-auto mt-8 bg-pink-400 hover:bg-pink-500 disabled:bg-gray-700 disabled:text-gray-500 text-white font-semibold px-8 py-4 rounded-xl transition duration-300 flex flex-row gap-1 items-center justify-center"><FaHeart/><span>Add to Wishlist</span></button>
                    </div>
                </div>
                <div className="mt-16 border-t border-gray-800 pt-12">
                    <h2 className="text-3xl font-bold text-white">Customer Reviews</h2>
                    <p className="text-gray-400 mt-2">{reviews?.length || 0} customer reviews</p>
                    {user ? (
                        <div className="mt-8 bg-gray-900 border border-gray-800 rounded-2xl p-6">
                            <h3 className="text-xl font-semibold text-white mb-5">Write a Review</h3>
                            <form onSubmit={submitReview} className="space-y-5">
                                <div>
                                    <label className="block text-gray-300 mb-2">Rating</label>
                                    <div className="flex gap-2">
                                        {[1, 2, 3, 4, 5].map(
                                            (star) => (
                                                <button
                                                    type="button"
                                                    key={star}
                                                    onClick={() =>
                                                        setRating(star)
                                                    }
                                                    className={`text-2xl transition ${
                                                        star <= rating
                                                            ? "text-orange-500"
                                                            : "text-gray-600"
                                                    }`}
                                                ><FaStar /></button>
                                            )
                                        )}
                                    </div>
                                </div>

                                {/* Comment */}
                                <div>
                                    <label className="block text-gray-300 mb-2">Comment</label>
                                    <textarea
                                        value={comment}
                                        onChange={(e) =>
                                            setComment(e.target.value)
                                        }
                                        rows="4"
                                        placeholder="Write your review..."
                                        className="w-full bg-gray-950 border border-gray-700 rounded-xl px-4 py-3 text-white outline-none focus:border-orange-500 resize-none"
                                    />
                                </div>
                                {reviewError && (
                                    <p className="text-red-400">{reviewError}</p>
                                )}
                                <button
                                    type="submit"
                                    disabled={reviewLoading}
                                    className="bg-orange-500 hover:bg-orange-600 disabled:bg-gray-700 text-white font-semibold px-6 py-3 rounded-xl"
                                >
                                    {reviewLoading ? "Submitting..."  : "Submit Review"}</button>
                            </form>
                        </div>
                    ) : (
                        <div className="mt-8 bg-gray-900 border border-gray-800 rounded-2xl p-6">
                            <p className="text-gray-400">Please login to write a review.</p>
                        </div>

                    )}

                    <div className="mt-10 space-y-5">
                        {reviews?.length > 0 ? (
                            reviews.map((review) => (
                                <div
                                    key={review._id}
                                    className="bg-gray-900 border border-gray-800 rounded-2xl p-6"
                                >
                                    <div className="flex items-center justify-between">
                                        <div>
                                            <h4 className="text-white font-semibold">
                                                {typeof review.user === "object"
                                                    ? review.user?.name
                                                    : "Customer"
                                                }
                                            </h4>
                                            <div className="flex gap-1 mt-2">
                                                {[1, 2, 3, 4, 5].map(
                                                    (star) => (
                                                        <FaStar
                                                            key={star}
                                                            className={
                                                                star <= review.ratings
                                                                    ? "text-orange-500"
                                                                    : "text-gray-600"
                                                            }
                                                        />
                                                    )
                                                )}
                                            </div>
                                        </div>
                                        {isMyReview(review) && (
                                            <button
                                                onClick={handleDeleteReview}
                                                className="text-red-400 hover:text-red-500 transition"
                                                title="Delete review"
                                            >
                                                <FaTrash />
                                            </button>
                                        )}
                                    </div>
                                    <p className="text-gray-300 mt-4 leading-7">{review.comments}</p>
                                </div>
                            ))
                        ) : (
                            <div className="bg-gray-900 border border-gray-800 rounded-2xl p-8 text-center">
                                <p className="text-gray-400">No reviews yet.</p>
                                <p className="text-gray-500 text-sm mt-2">Be the first person to review this fish.</p>
                            </div>
                        )}
                    </div>
                </div>
            </div>
        </div>
    );
};