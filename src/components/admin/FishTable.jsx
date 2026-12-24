import {
  useEffect,
  useState,
} from "react";
import { useNavigate } from "react-router-dom";
import { useDispatch, useSelector } from "react-redux";
import {
  FiSearch,
  FiPlus,
  FiEdit2,
  FiTrash2,
  FiEye,
  FiChevronLeft,
  FiChevronRight,
  FiPackage,
  FiStar,
  FiRefreshCw,
} from "react-icons/fi";
import { GiSeaCreature } from "react-icons/gi";
import { fishesGet } from "../../actions/fishesAction";
export default function FishTable() {
  const nav = useNavigate();
  const dispatch = useDispatch();
  const { loading, fishes, error } = useSelector((state) => state.fishesState);
  const { user } = useSelector((state) => state.authState);

  const [keyword, setKeyword] = useState("");
  const [category, setCategory] = useState("");

  const [currentPage, setCurrentPage] = useState(1);
  const fishesPerPage = 5;
  const totalFishes = fishes?.length || 0;

  const totalPages = Math.ceil(
    totalFishes / fishesPerPage
  );

  const indexOfLastFish = currentPage * fishesPerPage;
  const indexOfFirstFish = indexOfLastFish - fishesPerPage;

  const currentFishes = fishes?.slice(
    indexOfFirstFish,
    indexOfLastFish
  ) || [];

  useEffect(() => {
    if (user && user.role !== "admin") {
      nav("/");
    }
  }, [user, nav]);

  useEffect(() => {
    const timer = setTimeout(() => {
      dispatch(fishesGet(keyword, category));
      setCurrentPage(1);
    }, 400);

    return () => clearTimeout(timer);
  }, [dispatch, keyword, category]);

  // PAGINATION RESET
  useEffect(() => {
    if (totalPages > 0 && currentPage > totalPages) {
      setCurrentPage(totalPages);
    }
  }, [currentPage, totalPages]);

  const goToNextPage = () => {
    if (currentPage < totalPages) {
      setCurrentPage((prev) => prev + 1);
    }
  };

  const goToPreviousPage = () => {
    if (currentPage > 1) {
      setCurrentPage((prev) => prev - 1);
    }
  };

  const pageNumbers = Array.from(
    { length: totalPages },
    (_, index) => index + 1
  );

  const getStockStatus = (stock) => {
    if (stock > 0) return "In Stock";
    return "Out of Stock";
  };

  return (
    <main className="min-h-screen w-full bg-gray-950 p-3 sm:p-5 lg:p-7">
      <div className="mx-auto w-full max-w-[1800px] overflow-hidden rounded-2xl border border-gray-800 bg-gray-900">
        <section className="border-b border-gray-800 p-5 sm:p-6">
          <div className="flex flex-col justify-between gap-5 sm:flex-row sm:items-center">
            <div>
              <div className="mb-2 flex items-center gap-2">
                <p className="text-violet-200">Fifish</p>
                <span className="text-xs font-semibold uppercase tracking-widest text-orange-400">
                  Aquarium Management
                </span>
              </div>

              <h1 className="text-2xl font-bold text-white sm:text-3xl">
                Fish Management
              </h1>
              <p className="mt-1 text-sm text-gray-400">
                Manage your fish collection, categories, pricing and stock.
              </p>
            </div>
            <button
              onClick={() => nav("/admin/create/fish")}
              className="flex w-full items-center justify-center gap-2 rounded-xl bg-orange-500 px-5 py-3 text-sm font-semibold text-white shadow-lg shadow-orange-500/10 transition hover:bg-orange-600 active:scale-95 sm:w-auto"
            >
              <FiPlus size={19} />
              Add Fish
            </button>
          </div>
        </section>

        <section className="border-b border-gray-800 p-4 sm:p-6">
          <div className="grid grid-cols-1 gap-3 sm:grid-cols-2">
            <div className="relative">
              <FiSearch
                size={18}
                className="pointer-events-none absolute left-3 top-1/2 -translate-y-1/2 text-gray-500"
              />
              <input
                type="text"
                value={keyword}
                onChange={(e) => setKeyword(e.target.value)}
                placeholder="Search fish..."
                className="h-11 w-full rounded-xl border border-gray-700 bg-gray-800 pl-10 pr-4 text-sm text-white outline-none transition placeholder:text-gray-500 focus:border-orange-500 focus:ring-2 focus:ring-orange-500/20"
              />
            </div>

            <select
              value={category}
              onChange={(e) => setCategory(e.target.value)}
              className="h-11 w-full rounded-xl border border-gray-700 bg-gray-800 px-4 text-sm text-gray-300 outline-none transition focus:border-orange-500 focus:ring-2 focus:ring-orange-500/20"
            >
              <option value="">All Categories</option>
              <option value="Goldfish">Goldfish</option>
              <option value="Betta Fish">Betta Fish</option>
              <option value="Guppy">Guppy</option>
              <option value="Molly">Molly</option>
              <option value="Tetra">Tetra</option>
              <option value="Angelfish">Angelfish</option>
              <option value="Koi Fish">Koi Fish</option>
              <option value="Discus">Discus</option>
              <option value="Fresh Fish">Fresh Fish</option>
              <option value="Prawns">Prawns</option>
              <option value="Crabs">Crabs</option>
              <option value="Squid">Squid</option>
              <option value="Lobster">Lobster</option>
              <option value="Dry Fish">Dry Fish</option>
              <option value="Fish Fillets">Fish Fillets</option>
              <option value="Shellfish">Shellfish</option>
            </select>

          </div>

        </section>

        {/* DESKTOP TABLE */}
        <div className="hidden overflow-x-auto md:block">
          <table className="w-full min-w-[850px] text-left">
            <thead className="bg-gray-800/80">
              <tr>
                <th className="px-6 py-4 text-xs font-semibold uppercase tracking-wider text-gray-400">
                  Fish
                </th>
                <th className="px-6 py-4 text-xs font-semibold uppercase tracking-wider text-gray-400">
                  Category
                </th>
                <th className="px-6 py-4 text-xs font-semibold uppercase tracking-wider text-gray-400">
                  Price
                </th>
                <th className="px-6 py-4 text-xs font-semibold uppercase tracking-wider text-gray-400">
                  Stock
                </th>
                <th className="px-6 py-4 text-xs font-semibold uppercase tracking-wider text-gray-400">
                  Rating
                </th>
                <th className="px-6 py-4 text-center text-xs font-semibold uppercase tracking-wider text-gray-400">
                  Actions
                </th>
              </tr>
            </thead>
            {loading ? (
              <tbody>
                <tr>
                  <td colSpan="6" className="py-20 text-center">
                    <div className="flex flex-col items-center gap-3">
                      <div className="h-9 w-9 animate-spin rounded-full border-2 border-gray-700 border-t-orange-500" />
                      <p className="text-sm text-gray-400">
                        Loading fishes...
                      </p>
                    </div>
                  </td>
                </tr>
              </tbody>
            ) : error ? (
              <tbody>
                <tr>
                  <td colSpan="6" className="py-20 text-center text-sm text-red-400">
                    {error}
                  </td>
                </tr>
              </tbody>
            ) : currentFishes.length > 0 ? (
              <tbody className="divide-y divide-gray-800">
                {currentFishes.map((fish) => (
                  <tr
                    key={fish._id}
                    className="transition-colors hover:bg-gray-800/50"
                  >
                    {/* FISH */}
                    <td className="px-6 py-4">
                      <div className="flex min-w-[210px] items-center gap-3">
                        <img
                          src={fish?.images?.[0]?.url}
                          alt={fish?.name || "Fish"}
                          onError={(e) => {
                            e.currentTarget.style.visibility = "hidden";
                          }}
                          className="h-14 w-14 shrink-0 rounded-xl border border-gray-700 bg-gray-800 object-cover"
                        />
                        <div className="min-w-0">
                          <p className="max-w-[200px] truncate text-sm font-semibold text-white">
                            {fish?.name}
                          </p>
                          <p className="mt-1 max-w-[180px] truncate text-xs text-gray-500">
                            ID: #{fish?._id}
                          </p>
                        </div>
                      </div>
                    </td>
                    {/* CATEGORY */}
                    <td className="px-6 py-4">
                      <span className="whitespace-nowrap rounded-lg border border-blue-500/20 bg-blue-500/10 px-3 py-1.5 text-xs font-medium text-blue-400">
                        {fish?.category}
                      </span>
                    </td>

                    {/* PRICE */}
                    <td className="px-6 py-4">
                      <span className="whitespace-nowrap text-sm font-bold text-white">
                        ₹{fish?.price?.toLocaleString("en-IN")}
                      </span>
                    </td>

                    {/* STOCK */}
                    <td className="px-6 py-4">
                      <div className="flex flex-col gap-1">
                        <span
                          className={`w-fit rounded-full border px-3 py-1.5 text-xs font-semibold ${
                            fish?.stock > 0
                              ? "border-emerald-500/20 bg-emerald-500/10 text-emerald-400"
                              : "border-red-500/20 bg-red-500/10 text-red-400"
                          }`}
                        >
                          {getStockStatus(fish?.stock)}
                        </span>

                        <span className="text-xs text-gray-500">
                          {fish?.stock || 0} available
                        </span>

                      </div>

                    </td>

                    {/* RATING */}
                    <td className="px-6 py-4">

                      <div className="flex items-center gap-1.5">

                        <FiStar
                          size={15}
                          className="fill-amber-400 text-amber-400"
                        />

                        <span className="text-sm font-semibold text-gray-200">
                          {Number(fish?.ratings || 0).toFixed(1)}
                        </span>

                        <span className="text-xs text-gray-500">
                          ({fish?.noOfReviews || 0})
                        </span>

                      </div>

                    </td>

                    {/* ACTIONS */}
                    <td className="px-6 py-4">

                      <div className="flex items-center justify-center gap-2">

                        <button
                          title="View"
                          onClick={() => nav(`/fish/${fish._id}`)}
                          className="flex h-9 w-9 items-center justify-center rounded-lg bg-blue-500/10 text-blue-400 transition hover:bg-blue-500/20"
                        >
                          <FiEye size={17} />
                        </button>

                        <button
                          title="Edit"
                          onClick={() => nav(`/admin/fish/${fish._id}`)}
                          className="flex h-9 w-9 items-center justify-center rounded-lg bg-emerald-500/10 text-emerald-400 transition hover:bg-emerald-500/20"
                        >
                          <FiEdit2 size={17} />
                        </button>

                        <button
                          title="Delete"
                          onClick={() => {
                            // Connect deleteFish action here.
                          }}
                          className="flex h-9 w-9 items-center justify-center rounded-lg bg-red-500/10 text-red-400 transition hover:bg-red-500/20"
                        >
                          <FiTrash2 size={17} />
                        </button>

                      </div>

                    </td>

                  </tr>

                ))}

              </tbody>

            ) : (

              <tbody>
                <tr>
                  <td colSpan="6" className="py-20 text-center">

                    <p>Fi</p>

                    <p className="text-sm text-gray-400">
                      No fishes found
                    </p>

                  </td>
                </tr>
              </tbody>

            )}

          </table>

        </div>

        {/* MOBILE CARDS */}
        <div className="md:hidden">

          {loading ? (

            <div className="flex flex-col items-center gap-3 py-16">

              <div className="h-8 w-8 animate-spin rounded-full border-2 border-gray-700 border-t-orange-500" />

              <p className="text-sm text-gray-400">
                Loading fishes...
              </p>

            </div>

          ) : error ? (

            <div className="py-16 text-center text-sm text-red-400">
              {error}
            </div>

          ) : currentFishes.length > 0 ? (

            <div className="space-y-3 p-3 sm:p-4">

              {currentFishes.map((fish) => (

                <div
                  key={fish._id}
                  className="rounded-2xl border border-gray-700 bg-gray-800/70 p-3 transition hover:border-gray-600 sm:p-4"
                >

                  {/* FISH DETAILS */}
                  <div className="flex items-start gap-3">

                    <img
                      src={fish?.images?.[0]?.url}
                      alt={fish?.name || "Fish"}
                      className="h-16 w-16 shrink-0 rounded-xl border border-gray-700 bg-gray-900 object-cover sm:h-20 sm:w-20"
                    />

                    <div className="min-w-0 flex-1">

                      <h3 className="truncate text-sm font-bold text-white sm:text-base">
                        {fish?.name}
                      </h3>

                      <p className="mt-1 text-[10px] text-gray-500">
                        #{fish?._id}
                      </p>

                      <p className="mt-2 text-xs text-gray-400">
                        {fish?.category}
                      </p>

                      <p className="mt-2 text-base font-bold text-orange-400">
                        ₹{fish?.price?.toLocaleString("en-IN")}
                      </p>

                    </div>

                  </div>

                  {/* BADGES */}
                  <div className="mt-4 flex flex-wrap items-center gap-2">

                    <span
                      className={`rounded-full border px-2.5 py-1 text-[10px] font-semibold ${
                        fish?.stock > 0
                          ? "border-emerald-500/20 bg-emerald-500/10 text-emerald-400"
                          : "border-red-500/20 bg-red-500/10 text-red-400"
                      }`}
                    >
                      {getStockStatus(fish?.stock)}
                    </span>

                    <span className="rounded-full border border-blue-500/20 bg-blue-500/10 px-2.5 py-1 text-[10px] font-semibold text-blue-400">
                      {fish?.stock || 0} Units
                    </span>

                    <span className="flex items-center gap-1 rounded-full border border-amber-500/20 bg-amber-500/10 px-2.5 py-1 text-[10px] font-semibold text-amber-400">
                      <FiStar size={11} className="fill-amber-400" />
                      {Number(fish?.ratings || 0).toFixed(1)}
                      ({fish?.noOfReviews || 0})
                    </span>

                  </div>

                  <div className="my-3 h-px bg-gray-700/70" />

                  {/* ACTIONS */}
                  <div className="flex items-center justify-between">

                    <p className="text-xs text-gray-500">
                      Fish Actions
                    </p>

                    <div className="flex items-center gap-2">

                      <button
                        title="View"
                        onClick={() => nav(`/fish/${fish._id}`)}
                        className="flex h-9 w-9 items-center justify-center rounded-lg bg-blue-500/10 text-blue-400 transition hover:bg-blue-500/20"
                      >
                        <FiEye size={17} />
                      </button>

                      <button
                        title="Edit"
                        onClick={() => nav(`/admin/fish/${fish._id}`)}
                        className="flex h-9 w-9 items-center justify-center rounded-lg bg-emerald-500/10 text-emerald-400 transition hover:bg-emerald-500/20"
                      >
                        <FiEdit2 size={17} />
                      </button>

                      <button
                        title="Delete"
                        onClick={() => {
                          // Connect deleteFish action here.
                        }}
                        className="flex h-9 w-9 items-center justify-center rounded-lg bg-red-500/10 text-red-400 transition hover:bg-red-500/20"
                      >
                        <FiTrash2 size={17} />
                      </button>

                    </div>

                  </div>

                </div>

              ))}

            </div>

          ) : (

            <div className="py-16 text-center">

              <GiSeaCreature
                size={35}
                className="mx-auto mb-3 text-gray-600"
              />

              <p className="text-sm text-gray-400">
                No fishes found
              </p>

            </div>

          )}

        </div>

        {/* PAGINATION */}
        {!loading && !error && totalFishes > 0 && (

          <div className="flex flex-col items-center justify-between gap-4 border-t border-gray-800 px-4 py-4 sm:flex-row sm:px-6">

            <p className="text-xs text-gray-500 sm:text-sm">

              Showing{" "}

              <span className="font-medium text-gray-300">
                {indexOfFirstFish + 1}
              </span>

              {" - "}

              <span className="font-medium text-gray-300">
                {Math.min(indexOfLastFish, totalFishes)}
              </span>

              {" of "}

              <span className="font-medium text-gray-300">
                {totalFishes}
              </span>

              {" fishes"}

            </p>

            <div className="flex items-center gap-1.5">

              <button
                onClick={goToPreviousPage}
                disabled={currentPage === 1}
                className="flex h-9 items-center gap-1 rounded-lg border border-gray-700 px-3 text-xs text-gray-400 transition hover:bg-gray-800 disabled:cursor-not-allowed disabled:opacity-30"
              >
                <FiChevronLeft size={16} />
                Previous
              </button>

              <div className="flex items-center gap-1">

                {pageNumbers.map((page) => (

                  <button
                    key={page}
                    onClick={() => setCurrentPage(page)}
                    className={`h-9 w-9 rounded-lg text-xs font-semibold transition ${
                      currentPage === page
                        ? "bg-orange-500 text-white shadow-lg shadow-orange-500/20"
                        : "text-gray-400 hover:bg-gray-800 hover:text-white"
                    }`}
                  >
                    {page}
                  </button>

                ))}

              </div>

              <button
                onClick={goToNextPage}
                disabled={currentPage === totalPages}
                className="flex h-9 items-center gap-1 rounded-lg border border-gray-700 px-3 text-xs text-gray-400 transition hover:bg-gray-800 disabled:cursor-not-allowed disabled:opacity-30"
              >
                Next
                <FiChevronRight size={16} />
              </button>

            </div>

          </div>

        )}

      </div>
    </main>
  );
}
