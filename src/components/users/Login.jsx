import React, { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";
import { FaRegEnvelope, FaLock } from "react-icons/fa6";
import { useDispatch, useSelector } from "react-redux";
import { clearAuthErrors, userLogin } from "../../actions/authAction";
import { toast } from "react-toastify";

const Login = () => {
  const nav = useNavigate();
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const dispatch = useDispatch();
  const { error, isAuthenticate } = useSelector((state) => state.authState);

  const submitHandler = (e) => {
    e.preventDefault();
    const formData = new FormData();
    formData.append("email", email);
    formData.append("password", password);
    dispatch(userLogin(formData));
  };

  useEffect(() => {
    if(error){
      toast(error, {
        position : 'bottom-center',
        type : error,
        onOpen : () => {dispatch(clearAuthErrors())}
      })
    }
  },[error])

  useEffect(() => {
    if(isAuthenticate){
      nav('/')
    }
  }, [isAuthenticate, nav])

  return (
    <div className="relative min-h-screen w-full bg-[url('/bg4.png')] bg-cover bg-center bg-no-repeat flex items-center justify-center px-4 py-8">
      <div className="absolute inset-0 bg-black/50"></div>
      <div className="relative z-10 w-full max-w-md">
        <div className="rounded-3xl bg-white/20 backdrop-blur p-6 shadow-2xl sm:p-8 md:p-10 mt-10">
          <div className="mb-8 text-center">
            <h1 className="text-3xl font-extrabold text-white">burger<span className="text-orange-500">Hut</span></h1>
            <h2 className="mt-5 text-2xl font-bold text-white">Welcome Back!</h2>
            <p className="mt-2 text-sm text-gray-300">Login to continue ordering delicious food.</p>
          </div>
          <form onSubmit={submitHandler} className="flex flex-col gap-5">
            <div>
              <label htmlFor="email" className="mb-2 block text-sm font-semibold text-white">Email Address</label>
              <div className="relative">
                <FaRegEnvelope className="absolute left-4 top-1/2 -translate-y-1/2 text-gray-200" size={16}/>
                <input id="email" type="email" value={email} onChange={(e) => setEmail(e.target.value)} placeholder="Enter your email" className="h-12 w-full rounded-xl border border-gray-200 bg-gray-50/20 pl-11 pr-4 text-sm backdrop-blur text-gray-800 outline-none transition focus:border-orange-500 focus:bg-white focus:ring-2 focus:ring-orange-100"/>
              </div>
            </div>
            <div>
              <label htmlFor="password" className="mb-2 block text-sm font-semibold text-white">Password</label>
              <div className="relative">
                <FaLock className="absolute left-4 top-1/2 -translate-y-1/2 text-gray-200" size={15}/>
                <input id="password" type="password" value={password} onChange={(e) => setPassword(e.target.value)} placeholder="Enter your password" className="h-12 w-full rounded-xl border border-gray-200 bg-gray-50/20 backdrop-blur pl-11 pr-4 text-sm text-gray-800 outline-none transition focus:border-orange-500 focus:bg-white focus:ring-2 focus:ring-orange-100"/>
              </div>
            </div>
            <div className="flex items-center justify-between">
              <div className="flex items-center gap-2">
                <input type="checkbox" id="remember" className="h-4 w-4 accent-orange-500"/>
                <label htmlFor="remember" className="cursor-pointer text-sm text-gray-500">Remember me</label>
              </div>
              <button type="button" className="text-sm font-semibold text-orange-500 transition hover:text-orange-600" onClick={() => nav('/change/forgot/password')}>Forgot Password?</button>
            </div>
            <button type="submit" className="h-12 w-full rounded-xl bg-orange-500 font-semibold text-white shadow-lg shadow-orange-500/20 transition hover:bg-orange-600 active:scale-[0.98]">Login</button>
          </form>
          <div className="mt-7 text-center">
            <p className="text-sm text-white">Don't have an account?{" "}
              <button type="button" onClick={() => nav("/register")} className="font-semibold text-orange-500 transition hover:text-orange-600">Create Account</button>
            </p>
          </div>
          <button type="button" onClick={() => nav("/")}className="mt-5 w-full text-sm text-white transition hover:text-orange-500">← Back to Home</button>
        </div>
      </div>
    </div>
  );
};

export default Login;