import { useEffect } from "react";
import { useDispatch, useSelector } from "react-redux"
import { useParams } from "react-router-dom";
import { toast } from "react-toastify";
import { clearFishesErrors, fishesGet } from "../../actions/fishesAction";
import { assets } from "../../assets/assets";
import AllFishes from "./AllFishes";

const FishCategory = () => {
    const dispatch = useDispatch();
    const { category } = useParams();
    const { loading, error, fishes } = useSelector((state) => state.fishesState);
    useEffect(() => {
    dispatch(fishesGet(null, category));
}, [dispatch, category]);

useEffect(() => {
    if (error) {
        toast.error(error, {
            position: "bottom-center"
        });

        dispatch(clearFishesErrors());
    }
}, [error, dispatch]);
  return (
    <div className="w-full">
    <div className="relative w-full h-40 md:h-56 overflow-hidden rounded-b-3xl">
    <img src={assets.bg2} alt="" className="w-full h-full object-cover"/>
    <div className="absolute inset-0 bg-black/40"></div>
    <h1 className="absolute inset-0 flex items-center justify-center text-2xl md:text-3xl lg:text-4xl font-bold text-white uppercase">{category}</h1>
    </div>
    {loading || fishes.length == 0 ? <p className="mt-2 text-2xl font-semibold mb-80">Loading...</p> : <AllFishes fishes={fishes}/>}
    </div>
  )
}

export default FishCategory