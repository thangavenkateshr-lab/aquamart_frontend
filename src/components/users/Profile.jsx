import { FiEdit2} from "react-icons/fi";
import { FaCrown } from "react-icons/fa";
import { useDispatch, useSelector } from "react-redux";
import { assets } from "../../assets/assets";
import { useNavigate } from "react-router-dom";
import ProfileParts from "./ProfileParts";
import { useEffect } from "react";
import { toast } from "react-toastify";
import { clearAuthErrors } from "../../actions/authAction";

const Profile = () => {
  const { user, isAuthenticate, error } = useSelector((state) => state.authState);
  const dispatch = useDispatch();
  const nav = useNavigate();
  if(!isAuthenticate){
    nav('/login')
  }

  useEffect(() => {
    if(error){
      toast(error, {
        position : 'bottom-center',
        type : error,
        onOpen : () => {dispatch(clearAuthErrors())}
      })
    }
  }, [error, dispatch])
  return (
    <section className="min-h-screen bg-black text-white px-4 md:px-10 lg:px-24 py-12">
      <div className="max-w-7xl mx-auto space-y-8 mt-20">
        <div className="bg-[#111111] border border-gray-800 rounded-3xl p-8 flex flex-col md:flex-row justify-between items-center gap-8">
          <div className="flex flex-col md:flex-row items-center gap-6">
            <div className="relative">
              <img src={assets.profile3} alt="" className="w-28 h-28 rounded-full border-4 border-blue-500 object-cover"/>
              <button className="absolute bottom-1 right-1 bg-blue-500 p-2 rounded-full hover:bg-blue-600 transition"><FiEdit2 size={14} /></button>
            </div>
            <div>
              <h2 className="text-xl md:text-3xl font-bold">{user?.name}</h2>
              <p className="text-gray-400 mt-1">{user?.email}</p>
              <div className="flex flex-wrap gap-3 mt-5">
                <span className="bg-blue-500/20 text-blue-400 px-4 py-2 rounded-full text-sm font-medium">Gold Member</span>
                <span className="bg-green-500/20 text-green-400 px-4 py-2 rounded-full text-sm font-medium">5 Orders</span>
              </div>
            </div>
          </div>
          <button className="bg-blue-500 hover:bg-blue-600 px-6 py-3 rounded-xl font-semibold transition" onClick={() => nav('/myprofile/update')}>Edit Profile</button>
        </div>
        <ProfileParts/>
        <div className="rounded-3xl overflow-hidden bg-linear-to-r from-blue-500 via-blue-600 to-yellow-500 p-1">
          <div className="bg-[#111111] rounded-3xl p-10 flex flex-col lg:flex-row justify-between items-center gap-8">
            <div>
              <div className="flex items-center gap-3">
                <FaCrown className="text-yellow-400" size={32}/>
                <h2 className="text-3xl font-bold">AquaMart Gold</h2>
              </div>
              <p className="text-gray-400 mt-4 max-w-xl">
                Enjoy unlimited free delivery, exclusive discounts,
                priority support and special member-only offers every month.
              </p>
            </div>
            <button className="bg-blue-500 hover:bg-blue-600 px-8 py-4 rounded-xl font-semibold transition">View Benefits</button>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Profile;