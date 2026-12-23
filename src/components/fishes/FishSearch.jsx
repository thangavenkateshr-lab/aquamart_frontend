import { useParams } from "react-router-dom";
import { useDispatch, useSelector } from 'react-redux';
import { useEffect } from "react";
import { toast } from 'react-toastify';
import { fishesGet } from "../../actions/fishesAction";
import AllFishes from "./AllFishes";

const FishSearch = () => {
    const dispatch = useDispatch();
    const { loading, error, fishes } = useSelector((state) => state.fishesState);
    const { keyword } = useParams();
    useEffect(() => {
        toast(error, {
            position : 'bottom-center',
            type : error
        });
        dispatch(fishesGet(keyword, null));
    }, [dispatch, error, keyword]);
  return (
    <div>
        <p className="text-black font-semibold text-2xl mt-20">Search Foods</p>
        {loading ? <p>Loading....</p> : <AllFishes fishes={fishes}/>}
    </div>
  )
}

export default FishSearch 