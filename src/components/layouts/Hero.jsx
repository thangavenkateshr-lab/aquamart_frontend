import { assets, profiles } from "../../assets/assets";
import { Swiper, SwiperSlide } from "swiper/react";
import { Autoplay } from "swiper/modules";
import "swiper/css";
import { useNavigate } from "react-router-dom";

const Hero = () => {
    const nav = useNavigate();
    return (
        <section className="relative min-h-screen overflow-hidden">
            {/* Background */}
            <img
                src={assets.bg}
                alt=""
                className="absolute inset-0 w-full h-full object-cover"
            />
            <div className="absolute inset-0 bg-black/65"></div>
            {/* Container */}
            <div className="relative z-10 flex items-center min-h-screen">
                <div className="mx-auto w-full max-w-screen-2xl px-5 sm:px-8 md:px-12 lg:px-20 xl:px-28 pt-25">
                    <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 xl:gap-20 items-center">
                        {/* LEFT */}
                        <div className="flex flex-col">
                            {/* Customers */}
                            <div className="flex items-center w-fit rounded-full border border-white/20 bg-white/15 backdrop-blur-xl px-4 py-2">
                                {profiles.map((profile, index) => (
                                    <img key={profile.id} src={profile.image} alt="" className={`w-10 h-10 rounded-full border-2 border-white ${
                                            index !== 0 ? "-ml-3" : ""
                                        }`}
                                    />
                                ))}
                                <span className="ml-4 whitespace-nowrap text-sm sm:text-base font-medium text-white">2.6K+ Happy Aquarium Lovers</span>
                            </div>
                            {/* Rating */}
                            <p className="mt-8 text-sm sm:text-base font-semibold tracking-wide text-blue-400">● Trusted by 2.6K+ Aquarium Enthusiasts</p>
                            {/* Heading */}
                            <h1 className="mt-5 max-w-4xl text-3xl md:text-4xl lg:text-6xl font-bold leading-tight text-white">Bring the Ocean.<br />Into Your Home.</h1>
                            {/* Description */}
                            <p className="mt-7 max-w-2xl text-base sm:text-lg md:text-xl leading-8 text-gray-300">
                                Explore a beautiful collection of exotic aquarium
                                fish, premium fish tanks, and accessories.
                                Create your own underwater paradise with us.
                            </p>
                            <div className="mt-10 ">
                                <button onClick={() => nav('/menu')} className="w-full sm:w-auto rounded-full bg-blue-500 px-10 py-4 font-semibold text-white shadow-xl transition hover:bg-blue-600">Explore Collection</button>
                            </div>
                            {/* Stats */}
                            <div className="mt-14 flex flex-row gap-6">
                                <div>
                                    <h2 className="text-2xl sm:text-3xl font-bold text-white">100+</h2>
                                    <p className="text-sm sm:text-base text-gray-300">Fish Varieties</p>
                                </div>
                                <div>
                                    <h2 className="text-2xl sm:text-3xl font-bold text-white">2.6K+</h2>
                                    <p className="text-sm sm:text-base text-gray-300">Happy Customers</p>
                                </div>
                                <div>
                                    <h2 className="text-2xl sm:text-3xl font-bold text-white">4.9/5</h2>
                                    <p className="text-sm sm:text-base text-gray-300">Customer Rating</p>
                                </div>
                            </div>
                        </div>
                        {/* RIGHT */}
                        <div className="mt-5 flex justify-center lg:mt-0 lg:justify-end">
                            <div className="w-full max-w-md">
                                <Swiper
                                    direction="vertical"
                                    modules={[Autoplay]}
                                    slidesPerView={1}
                                    spaceBetween={20}
                                    loop
                                    speed={900}
                                    autoplay={{
                                        delay: 3000,
                                        disableOnInteraction: false,
                                    }}
                                    className="h-96"
                                >
                                    {profiles.map((profile) => (
                                        <SwiperSlide key={profile.id}>
                                            <div className="h-80 rounded-3xl border border-white/20 bg-white/15 p-6 backdrop-blur-xl flex flex-col justify-between">
                                                <div>
                                                    <div className="mb-5 flex flex-col items-center gap-4">
                                                        <img
                                                            src={profile.image}
                                                            alt=""
                                                            className="w-16 h-16 rounded-full object-cover"
                                                        />
                                                        <div className="flex flex-col items-center gap-1">
                                                            <h3 className="text-lg font-semibold text-white">{profile.name}</h3>
                                                            <p className="text-yellow-400">★★★★★</p>
                                                        </div>
                                                    </div>
                                                    <p className="leading-8 text-center text-gray-200">{profile.comment}</p>
                                                </div>
                                            </div>
                                        </SwiperSlide>
                                    ))}
                                </Swiper>
                            </div>
                        </div>
                    </div>
                </div>
            </div>
        </section>
    );
};

export default Hero;