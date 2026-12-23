import { useNavigate } from "react-router-dom";
import MetaData from "./MetaData";

const categories = [
  {
    id: 1,
    name: "Fresh Fish",
    image:
      "https://images.unsplash.com/photo-1510130387422-82bed34b37e9?w=800",
  },
  {
    id: 2,
    name: "Prawns",
    image:
      "https://images.unsplash.com/photo-1565680018434-b513d5e5fd47?w=800",
  },
  {
    id: 3,
    name: "Crabs",
    image:
      "https://images.unsplash.com/photo-1559737558-2f5a35f4523b?w=800",
  },
  {
    id: 4,
    name: "Squid",
    image:
      "https://images.unsplash.com/photo-1565680018434-b513d5e5fd47?w=800",
  },
  {
    id: 5,
    name: "Lobster",
    image:
      "https://images.unsplash.com/photo-1559737558-2f5a35f4523b?w=800",
  },
  {
    id: 6,
    name: "Dry Fish",
    image:
      "https://images.unsplash.com/photo-1510130387422-82bed34b37e9?w=800",
  },
  {
    id: 7,
    name: "Fish Fillets",
    image:
      "https://images.unsplash.com/photo-1519708227418-c8fd9a32b7a2?w=800",
  },
  {
    id: 8,
    name: "Shellfish",
    image:
      "https://images.unsplash.com/photo-1559737558-2f5a35f4523b?w=800",
  },
  {
    id: 9,
    name: "Goldfish",
    image:
      "https://images.unsplash.com/photo-1524704654690-b56c05c78a00?w=800",
  },
  {
    id: 10,
    name: "Betta Fish",
    image:
      "https://images.unsplash.com/photo-1522069169874-c58ec4b76be5?w=800",
  },
  {
    id: 11,
    name: "Guppy",
    image:
      "https://images.unsplash.com/photo-1535591273668-578e31182c4f?w=800",
  },
  {
    id: 12,
    name: "Molly",
    image:
      "https://images.unsplash.com/photo-1522069169874-c58ec4b76be5?w=800",
  },
  {
    id: 13,
    name: "Tetra",
    image:
      "https://images.unsplash.com/photo-1535591273668-578e31182c4f?w=800",
  },
  {
    id: 14,
    name: "Angelfish",
    image:
      "https://images.unsplash.com/photo-1524704654690-b56c05c78a00?w=800",
  },
  {
    id: 15,
    name: "Koi Fish",
    image:
      "https://images.unsplash.com/photo-1522069169874-c58ec4b76be5?w=800",
  },
  {
    id: 16,
    name: "Discus",
    image:
      "https://images.unsplash.com/photo-1535591273668-578e31182c4f?w=800",
  },
];

const AllCategory = () => {
  const nav = useNavigate();

  return (
    <section className="w-full bg-[#0f0f0f] px-4 sm:px-6 md:px-10 lg:px-16 xl:px-20 py-16 sm:py-20">
      <MetaData title={'Categories'}/>
      <div className="max-w-7xl mx-auto mb-10 sm:mb-12 text-center">
        <p className="text-cyan-400 text-xs sm:text-sm font-semibold uppercase tracking-[0.3em] mb-3">
          Explore Our Collection
        </p>
        <h2 className="text-3xl sm:text-4xl md:text-5xl font-bold text-white tracking-tight">
          Browse By Category
        </h2>
        <div className="w-16 h-1 bg-cyan-500 mx-auto mt-5 rounded-full"></div>
        <p className="max-w-2xl mx-auto mt-5 text-sm sm:text-base text-gray-400 leading-7">
          Explore our fresh seafood collection and beautiful aquarium fish.
          Discover premium quality fish and seafood products in every category.
        </p>
      </div>
      <div className="max-w-7xl mx-auto grid grid-cols-1 xs:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-4 sm:gap-5 lg:gap-6">
        {categories.map((cate, index) => (
          <div
            onClick={() =>
              nav(`/category/${encodeURIComponent(cate.name)}`)
            }
            key={cate.id || index}
            className="group relative h-64 sm:h-72 md:h-80 lg:h-96 overflow-hidden rounded-2xl cursor-pointer bg-gray-900 shadow-xl"
          >
            <img
              src={cate.image}
              alt={cate.name}
              loading="lazy"
              className="w-full h-full object-cover transition-transform duration-700 ease-out group-hover:scale-110"
            />
            <div className="absolute inset-0 bg-linear-to-t from-black/90 via-black/20 to-transparent"></div>
            <div className="absolute inset-0 bg-cyan-500/10 opacity-0 group-hover:opacity-100 transition-opacity duration-500"></div>
            <div className="absolute inset-x-0 bottom-0 p-5 sm:p-6">
              <div className="w-8 h-0.5 bg-cyan-400 mb-3 transition-all duration-500 group-hover:w-14"></div>
              <h3 className="text-lg sm:text-xl md:text-2xl font-semibold text-white tracking-wide">
                {cate.name}
              </h3>
              <div className="mt-2 flex items-center gap-2 text-xs sm:text-sm text-gray-300 opacity-0 translate-y-3 group-hover:opacity-100 group-hover:translate-y-0 transition-all duration-500">
                <span>Explore Category</span>
                <span className="text-cyan-400 text-base">→</span>
              </div>
            </div>
            <div className="absolute inset-0 rounded-2xl border border-white/10 group-hover:border-cyan-400/40 transition-colors duration-500"></div>
          </div>
        ))}
      </div>
    </section>
  );
};

export default AllCategory;
