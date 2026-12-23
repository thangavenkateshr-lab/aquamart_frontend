import { useNavigate } from "react-router-dom";

const Category = () => {
    const nav = useNavigate();

    return (
        <section className="bg-cyan-50 px-4 sm:px-6 md:px-10 lg:px-16 xl:px-20 py-8 md:py-12">

            {/* Header */}
            <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-2">
                <h2 className="text-2xl sm:text-3xl font-bold text-gray-900">
                    Popular Categories
                </h2>

                <p
                    className="font-semibold text-base sm:text-lg md:text-xl text-cyan-700 cursor-pointer hover:text-cyan-900 transition-colors"
                    onClick={() => nav("/categories")}
                >
                    View All
                </p>
            </div>

            <div className="mt-5 md:mt-7 flex flex-col md:flex-row gap-2 md:gap-3 w-full">

                {/* LEFT - FIGHTER FISH */}
                <div
                    onClick={() => nav("/category/Fighter_Fish")}
                    className="w-full md:w-1/2 h-64 sm:h-80 md:h-96 lg:h-130 overflow-hidden rounded-xl group relative cursor-pointer"
                >
                    <img
                        src="https://www.aquafanat.com.ua/uploads/news/news-4cwUwQ0J1t.jpg"
                        alt="Fighter Fish"
                        className="w-full brightness-90 hover:brightness-100 h-full object-cover group-hover:scale-105 transition-transform duration-500 ease-in-out"
                    />

                    <div className="flex flex-col gap-2 absolute text-white bottom-4 left-4">
                        <p className="text-xl md:text-3xl font-bold whitespace-nowrap">
                            Premium Fighter Fish
                        </p>

                        <p className="text-lg font-semibold">
                            Beautiful & Colorful Betta Fish
                        </p>

                        <p className="bg-cyan-600 font-semibold text-white px-4 py-2 text-center rounded-2xl w-fit">
                            Explore Now
                        </p>
                    </div>
                </div>

                {/* RIGHT */}
                <div className="w-full md:w-1/2 h-auto md:h-96 lg:h-130 flex flex-col gap-2 md:gap-3">

                    {/* GOLDEN FISH */}
                    <div
                        onClick={() => nav("/category/Goldfish")}
                        className="w-full h-56 sm:h-64 md:h-1/2 overflow-hidden rounded-xl group relative cursor-pointer"
                    >
                        <img
                            src="https://images.ctfassets.net/v2ttxn7xhtad/34q0xqczlpwRz2cqbXcYyd/0d7fb095cf4d925c5b62fbaf10b455a2/Zoetwatervissen_6.jpg"
                            alt="Goldfish"
                            className="brightness-90 hover:brightness-100 w-full h-full object-cover group-hover:scale-105 transition-transform duration-500 ease-in-out"
                        />

                        <div className="flex flex-col gap-1 absolute text-white top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 items-center">
                            <p className="text-xl md:text-3xl font-bold whitespace-nowrap">
                                Golden Fish
                            </p>
                            <p className="text-sm md:text-base font-medium">
                                Elegant Aquarium Collection
                            </p>
                        </div>
                    </div>

                    {/* BOTTOM TWO CATEGORIES */}
                    <div className="w-full h-48 sm:h-56 md:h-1/2 flex flex-row gap-2 md:gap-3">

                        {/* CRABS */}
                        <div
                            onClick={() => nav("/category/Crabs")}
                            className="w-1/2 h-full overflow-hidden rounded-xl group relative cursor-pointer"
                        >
                            <img
                                src="https://storage.chictrip.com.tw/poi/012bf50e-040d-4ce0-80b9-710bc1dae9f8.jpg"
                                alt="Fresh Crabs"
                                className="brightness-90 hover:brightness-100 w-full h-full object-cover group-hover:scale-105 transition-transform duration-500 ease-in-out"
                            />

                            <div className="flex flex-col gap-1 absolute text-white top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 items-center">
                                <p className="text-base sm:text-2xl md:text-3xl font-bold whitespace-nowrap">
                                    Fresh Crabs
                                </p>
                                <p className="text-xs sm:text-sm font-medium">
                                    Fresh Seafood
                                </p>
                            </div>
                        </div>

                        {/* TROPICAL FISH */}
                        <div
                            onClick={() => nav("/category/Tropical Fish")}
                            className="w-1/2 h-full overflow-hidden rounded-xl group relative cursor-pointer"
                        >
                            <img
                                src="https://www.aquaticsworld.co.uk/wp-content/uploads/2018/04/The-Best-Tropical-Aquarium-Fish-for-Beginners.jpg"
                                alt="Tropical Aquarium Fish"
                                className="brightness-90 hover:brightness-100 w-full h-full object-cover group-hover:scale-105 transition-transform duration-500 ease-in-out"
                            />

                            <div className="flex flex-col gap-1 absolute text-white top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 items-center">
                                <p className="text-base sm:text-2xl md:text-3xl font-bold whitespace-nowrap">
                                    Tropical Fish
                                </p>
                                <p className="text-xs sm:text-sm font-medium">
                                    Exotic Collection
                                </p>
                            </div>
                        </div>

                    </div>
                </div>
            </div>
        </section>
    );
};

export default Category;
