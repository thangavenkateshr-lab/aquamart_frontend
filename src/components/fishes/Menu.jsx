import { fishesGet } from '../../actions/fishesAction';
import { assets } from '../../assets/assets'
import { useDispatch, useSelector } from 'react-redux'
import { useEffect } from 'react';
import AllFishes from './AllFishes';
import MetaData from '../layouts/MetaData';
export const Menu = () => {
  const dispatch = useDispatch()
  useEffect(() => {
  dispatch(fishesGet());
  }, [dispatch]);

  const { loading, fishes } = useSelector((state) => state.fishesState);
    return (
    <div className="min-h-screen">
      <MetaData title={'Menu'}/>
      <div className="relative w-full h-32 sm:h-40 md:h-52 lg:h-64 overflow-hidden rounded-b-2xl">
        <img
          src={assets.bg1}
          alt="Menu banner"
          className="h-full w-full object-cover brightness-50"
        />
        <div className="absolute inset-0" />

        {/* Title */}
        <div className="absolute inset-0 flex items-center justify-center">
          <h1 className="font-bold text-white text-2xl md:text-3xl lg:text-4xl">
            Menu
          </h1>
        </div>
      </div>

      {/* Food Section */}
      <div className="mt-10">
        {loading ? (
          <div className="flex min-h-50 items-center justify-center">
            <p className="text-base font-medium text-gray-400 sm:text-lg">
              Loading....
            </p>
          </div>
        ) : (
          <AllFishes fishes={fishes} />
        )}
      </div>
    </div>
  );
}