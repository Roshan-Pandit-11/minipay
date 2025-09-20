import axios from "axios";
import { useState } from "react";
import { useNavigate } from "react-router-dom";

export default function Signin() {
  const [email , setemail] = useState("") ;
  const [password , setpassword] = useState("") ;
  const navigate = useNavigate() ;
  async function handleclick() {
    const response = await axios.post("http://localhost:3001/user/signin" , {
      email , password
    })
    if (!response.data.error){
      setemail("") ;
      setpassword("") ;
      localStorage.setItem("token" , response.data.token) ;
      navigate("/dashboard") 
    }
    else if (response.data.error){
      alert(response.data.error) ;
    }
  }
  return (
    <div className="min-h-screen flex items-center justify-center bg-gradient-to-br from-gray-900 via-gray-800 to-gray-900">
      <div className="w-full max-w-md bg-gray-900/80 backdrop-blur-xl p-8 rounded-2xl shadow-2xl border border-gray-700">
        
        <h1 className="text-3xl font-bold text-center text-gray-100 mb-2">
          Welcome Back
        </h1>
        <p className="text-center text-gray-400 mb-8">
          Enter your credentials to access your account
        </p>

        <div className="space-y-6">
          
          <div>
            <label
              htmlFor="email"
              className="block text-sm font-medium text-gray-300"
            >
              Email
            </label>
            <input
              type="email"
              id="email"
              value={email} 
              onChange={(e) => setemail(e.target.value)}
              className="mt-2 w-full rounded-xl border border-gray-600 bg-gray-800 text-gray-100 px-4 py-3 focus:outline-none focus:ring-2 focus:ring-gray-500 shadow-inner"
              placeholder="Enter your email"
            />
          </div>

          
          <div>
            <label
              htmlFor="password"
              className="block text-sm font-medium text-gray-300"
            >
              Password
            </label>
            <input
              type="password"
              id="password"
              value={password} 
              onChange={(e) => setpassword(e.target.value)}
              className="mt-2 w-full rounded-xl border border-gray-600 bg-gray-800 text-gray-100 px-4 py-3 focus:outline-none focus:ring-2 focus:ring-gray-500 shadow-inner"
              placeholder="Enter your password"
            />
          </div>
        </div>

        
        <button className="mt-8 w-full py-3 rounded-xl bg-gradient-to-r from-yellow-600 to-yellow-500 text-gray-900 font-semibold tracking-wide shadow-lg hover:from-yellow-500 hover:to-yellow-400 transition-all duration-300" onClick={handleclick}>
          Login
        </button>

        
        <h3 className="mt-6 text-center text-gray-400">
          Create new account{" "}
          <a
            href="/signup"
            className="text-yellow-400 font-semibold hover:underline"
          >
            Signup
          </a>
        </h3>
      </div>
    </div>
  );
}
