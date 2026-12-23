import {
  FaFacebookF,
  FaInstagram,
  FaTwitter,
  FaYoutube,
  FaFish,
  FaTruck,
  FaShieldAlt,
  FaHeadset,
  FaMapMarkerAlt,
  FaPhoneAlt,
  FaEnvelope,
  FaArrowRight,
  FaHeart,
} from "react-icons/fa";

import { MdWaves } from "react-icons/md";
import { Link } from "react-router-dom";

export default function Footer() {
  return (
    <footer className="bg-[#071923] text-gray-300">

      {/* Newsletter */}
      <div className="border-b border-white/10">
        <div className="max-w-7xl mx-auto px-6 py-12 flex flex-col lg:flex-row justify-between items-center gap-8">

          <div>
            <h2 className="text-2xl md:text-3xl font-bold text-white">
              Stay Connected with AquaMart
            </h2>
            <p className="text-gray-400 mt-2 text-sm">
              Get fresh updates, exclusive offers and special deals.
            </p>
          </div>

          <div className="flex w-full lg:w-[420px] bg-white/10 rounded-xl p-1.5">
            <input
              type="email"
              placeholder="Enter your email address"
              className="flex-1 min-w-0 bg-transparent px-4 outline-none text-white text-sm"
            />

            <button className="bg-orange-500 hover:bg-orange-600 text-white px-5 py-3 rounded-lg font-semibold flex items-center gap-2 transition">
              Subscribe <FaArrowRight />
            </button>
          </div>

        </div>
      </div>

      {/* Main Footer */}
      <div className="max-w-7xl mx-auto px-6 py-14">

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-12">

          {/* Brand */}
          <div>
            <Link to="/" className="flex items-center gap-2 mb-5">

              <div className="w-11 h-11 bg-orange-500 rounded-xl flex items-center justify-center">
                <FaFish className="text-white text-2xl" />
              </div>

              <span className="text-2xl font-extrabold text-white">
                Aqua<span className="text-orange-500">Mart</span>
              </span>

            </Link>

            <p className="text-sm text-gray-400 leading-7">
              Discover the finest seafood and beautiful aquatic life.
              Quality, freshness and customer satisfaction are our priorities.
            </p>

            <div className="flex gap-3 mt-6">

              {[
                { Icon: FaFacebookF, link: "#" },
                { Icon: FaInstagram, link: "#" },
                { Icon: FaTwitter, link: "#" },
                { Icon: FaYoutube, link: "#" },
              ].map(({ Icon, link }, i) => (

                <a
                  key={i}
                  href={link}
                  className="w-10 h-10 rounded-full bg-white/10 flex items-center justify-center hover:bg-orange-500 hover:text-white transition"
                >
                  <Icon size={17} />
                </a>

              ))}

            </div>
          </div>

          {/* Quick Links */}
          <div>
            <h3 className="text-white font-bold text-lg mb-6">
              Quick Links
            </h3>

            <ul className="space-y-4 text-sm">

              <li><Link to="/" className="hover:text-orange-400 transition">Home</Link></li>

              <li><Link to="/menu" className="hover:text-orange-400 transition">Shop Fishes</Link></li>

              <li><Link to="/categories" className="hover:text-orange-400 transition">Categories</Link></li>

              <li><Link to="/cart" className="hover:text-orange-400 transition">My Cart</Link></li>

              <li><Link to="/wishlist" className="hover:text-orange-400 transition">Wishlist</Link></li>

              <li><Link to="/myProfile" className="hover:text-orange-400 transition">My Account</Link></li>

            </ul>
          </div>

          {/* Customer Service */}
          <div>
            <h3 className="text-white font-bold text-lg mb-6">
              Customer Service
            </h3>

            <ul className="space-y-4 text-sm">

              {[
                "About Us",
                "Contact Us",
                "Shipping Policy",
                "Return Policy",
                "Privacy Policy",
                "Terms & Conditions",
              ].map((item) => (

                <li key={item}>
                  <a href="#" className="hover:text-orange-400 transition">
                    {item}
                  </a>
                </li>

              ))}

            </ul>
          </div>

          {/* Contact */}
          <div>
            <h3 className="text-white font-bold text-lg mb-6">
              Contact Us
            </h3>

            <div className="space-y-5 text-sm">

              <div className="flex gap-3">
                <FaMapMarkerAlt className="text-orange-500 shrink-0 text-lg" />
                <p className="text-gray-400">
                  Chennai, Tamil Nadu, India
                </p>
              </div>

              <div className="flex gap-3">
                <FaPhoneAlt className="text-orange-500 shrink-0 text-lg" />
                <p className="text-gray-400">
                  +91 XXXXX XXXXX
                </p>
              </div>

              <div className="flex gap-3">
                <FaEnvelope className="text-orange-500 shrink-0 text-lg" />
                <p className="text-gray-400 break-all">
                  support@aquamart.com
                </p>
              </div>

            </div>
          </div>

        </div>

        {/* Features */}
        <div className="grid grid-cols-1 sm:grid-cols-3 gap-6 border-y border-white/10 py-9 mt-14">

          <div className="flex items-center gap-4">
            <FaTruck className="text-orange-500 text-3xl shrink-0" />
            <div>
              <h4 className="text-white font-semibold text-sm">Fast Delivery</h4>
              <p className="text-gray-500 text-xs mt-1">Quick doorstep delivery</p>
            </div>
          </div>

          <div className="flex items-center gap-4">
            <FaShieldAlt className="text-orange-500 text-3xl shrink-0" />
            <div>
              <h4 className="text-white font-semibold text-sm">Secure Payments</h4>
              <p className="text-gray-500 text-xs mt-1">100% secure checkout</p>
            </div>
          </div>

          <div className="flex items-center gap-4">
            <FaHeadset className="text-orange-500 text-3xl shrink-0" />
            <div>
              <h4 className="text-white font-semibold text-sm">Customer Support</h4>
              <p className="text-gray-500 text-xs mt-1">We're here to help</p>
            </div>
          </div>

        </div>

        {/* Copyright */}
        <div className="flex flex-col md:flex-row justify-between items-center gap-4 pt-8">

          <p className="text-xs text-gray-500 text-center">
            © {new Date().getFullYear()} AquaMart. All Rights Reserved.
          </p>

          <p className="text-xs text-gray-500 flex items-center gap-2">
            Made with
            <FaHeart className="text-orange-500" />
            for Ocean Lovers
            <MdWaves className="text-orange-500 text-lg" />
          </p>

        </div>

      </div>
    </footer>
  );
}