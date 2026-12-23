import { useState, useEffect } from "react";
import { assets } from "../../assets/assets";
import { useNavigate } from 'react-router-dom'
import { useDispatch, useSelector } from 'react-redux';
import { clearAuthErrors, userRegister } from "../../actions/authAction";
import { toast } from 'react-toastify';

const Register = () => {
  const nav = useNavigate();
  const dispatch = useDispatch();
  const [userData, setUserData] = useState({
    name: "",
    email: "",
    password: ""
  });


  const onChange = (e) => {
    setUserData({
      ...userData,
      [e.target.name]: e.target.value
    }
    )
  }
const { registerSuccess, error, user } = useSelector((state) => state.authState);
  const submitHandler = (e) => {
    e.preventDefault();
    const formData = new FormData();
    formData.append("name", userData.name);
    formData.append("email", userData.email);
    formData.append("password", userData.password);
    dispatch(userRegister(formData));
  }

    useEffect(()=>{
    console.log(error);
    if(error){
      toast(error,{
        position : 'bottom-center',
        type : 'error',
        onOpen : () => {dispatch(clearAuthErrors())}
      })
    }
  },[error, dispatch])

useEffect(() => {
  if(registerSuccess){
    toast.success('Registered Successfully',{
      position : 'bottom-center'
    })
    nav('/login');
  }
},[registerSuccess, nav])

  return (
    <div
      className="relative min-h-screen w-full bg-cover bg-center bg-no-repeat flex items-center justify-center px-4 py-8"
      style={{
        backgroundImage: `url(${assets.bg})`,
      }}
    >
      {/* Dark overlay */}
      <div className="absolute inset-0 bg-black/40"></div>

      {/* Center Form */}
      <div className="relative z-10 mt-7 w-full max-w-md">
        <div className="rounded-3xl border border-white/30 bg-white/15 p-6 shadow-2xl backdrop-blur-md sm:p-8">

          <div className="mb-6 text-center">
            <h1 className="text-2xl font-bold text-white sm:text-3xl">
              Create Account
            </h1>
            <p className="mt-2 text-sm text-white/80">
              Create your account and start ordering delicious food.
            </p>
          </div>
          <form onSubmit={submitHandler} className="flex flex-col gap-4">
            <div className="flex flex-col gap-1">
              <label htmlFor="name" className="text-sm font-medium text-white">Name</label>
              <input id="name" name="name" type="text" onChange={onChange} placeholder="Eg: John Doe" value={userData.name} className="w-full rounded-xl border border-white/30 bg-white/20 px-4 py-3 text-white placeholder:text-white/60 outline-none focus:border-white focus:bg-white/30" />
            </div>
            <div className="flex flex-col gap-1">
              <label htmlFor="email" className="text-sm font-medium text-white">Email</label>
              <input id="email" name="email" type="email" onChange={onChange} value={userData.email} placeholder="Eg: john@example.com" className="w-full rounded-xl border border-white/30 bg-white/20 px-4 py-3 text-white placeholder:text-white/60 outline-none focus:border-white focus:bg-white/30" />
            </div>
            <div className="flex flex-col gap-1">
              <label htmlFor="password" className="text-sm font-medium text-white">Password</label>
              <input id="password" name="password" type="password" onChange={onChange} value={userData.password} placeholder="Enter your password" className="w-full rounded-xl border border-white/30 bg-white/20 px-4 py-3 text-white placeholder:text-white/60 outline-none focus:border-white focus:bg-white/30" />
            </div>
            <button type="submit" className="mt-2 w-full rounded-xl bg-orange-500 px-4 py-3 font-semibold text-white transition hover:bg-orange-600 active:scale-[0.98]">Create Account</button>
            <p className="text-center text-sm text-white/80">Already have an account?{" "}
              <button type="button" onClick={() => nav('/login')} className="font-semibold text-orange-300 hover:text-orange-200">Login</button>
            </p>
          </form>
        </div>
      </div>
    </div>
  );
};

export default Register;