import { useNavigate } from "react-router-dom";
import { HiOutlineShoppingBag } from "react-icons/hi2";

const AllFishes = ({ fishes = [] }) => {
  const nav = useNavigate();
  return (
    <div className="w-full px-4 sm:px-6 md:px-8 lg:px-12 xl:px-16 py-6">
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 2xl:grid-cols-4 gap-6">
        {fishes.map((item) => (
          <div key={item._id} onClick={() => nav(`/fish/${item._id}`)} className="flex flex-col rounded-2xl border border-gray-200 bg-white shadow-sm hover:shadow-xl transition-all duration-300 cursor-pointer overflow-hidden">
            <div className="relative overflow-hidden group h-64 sm:h-72 md:h-80">
              <img src={item.images[0].url} alt={item.name} className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-110"/>
              <p className="absolute top-4 left-4 bg-green-700 p-1 rounded-xl text-white font-semibold">{item.offer}% offer</p>
            </div>
            <div className="flex flex-col flex-1 p-4 gap-2">
              <h2 className="text-lg md:text-xl font-bold line-clamp-1">{item.name}</h2>
              <p className="text-lg font-semibold text-amber-700">${item.price}</p>
              <p className="text-gray-600 text-sm md:text-base min-h-12">{item.description.slice(0, 60)}...</p>
              <hr className="text-gray-200"/>
              <div className="flex flex-col sm:flex-row gap-3 sm:items-center sm:justify-between mt-auto">
                <button className="bg-orange-500 hover:bg-orange-600 text-white rounded-lg px-4 py-3 flex items-center justify-center gap-2 transition"><HiOutlineShoppingBag size={20} /><span>Add to Cart</span></button>
                <span className="text-amber-700 font-semibold underline text-center sm:text-right">View More</span>
              </div>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};

export default AllFishes;