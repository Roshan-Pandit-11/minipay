import axios from "axios";
import { useState } from "react";
import { useNavigate } from "react-router-dom";

export default function Signup() {
  const [firstname , setfirstname] = useState("") ;
  const [lastname , setlastname] = useState("") ;
  const [email , setemail] = useState("") ;
  const [password , setpassword] = useState("") ;
  const navigate = useNavigate() ;
  async function handleclick () {
    const response = await axios.post("http://localhost:3001/user/signup" , {
      firstname , lastname , email , password
    })
    if (!response.data.error){
      console.log(response)
      setfirstname("") ;
      setlastname("") ;
      setemail("") ;
      setpassword("") ;
      navigate("/login") ;
    }
    if (response.data.error){
      console.log(response.data) ;
      if (typeof(response.data.error) == "string"){
        alert(response.data.error) ;
      }else if (typeof(response.data.error) == "object"){
        alert(response.data.error[0].path[0] +" "+ response.data.error[0].code) ;
      }
    }
  }
  return (
    <div className="min-h-screen flex items-center justify-center bg-gradient-to-br from-gray-900 via-gray-800 to-gray-900">
      <div className="w-full max-w-md bg-gray-900/80 backdrop-blur-xl p-8 rounded-2xl shadow-2xl border border-gray-700">
        
        <h1 className="text-3xl font-bold text-center text-gray-100 mb-2">
          Create an Account
        </h1>
        <p className="text-center text-gray-400 mb-8">
          Enter your information to create an account
        </p>

        <div className="space-y-6">
          
          <div>
            <label htmlFor="firstname" className="block text-sm font-medium text-gray-300">
              First Name
            </label>
            <input
              type="text"
              id="firstname"
              value={firstname} 
              onChange={(e) => setfirstname(e.target.value)}
              className="mt-2 w-full rounded-xl border border-gray-600 bg-gray-800 text-gray-100 px-4 py-3 focus:outline-none focus:ring-2 focus:ring-gray-500 shadow-inner"
              placeholder="Enter your first name"
            />
          </div>

          
          <div>
            <label htmlFor="lastname" className="block text-sm font-medium text-gray-300">
              Last Name
            </label>
            <input
              type="text"
              value={lastname} 
              onChange={(e) => setlastname(e.target.value)}
              id="lastname"
              className="mt-2 w-full rounded-xl border border-gray-600 bg-gray-800 text-gray-100 px-4 py-3 focus:outline-none focus:ring-2 focus:ring-gray-500 shadow-inner"
              placeholder="Enter your last name"
            />
          </div>

          
          <div>
            <label htmlFor="email" className="block text-sm font-medium text-gray-300">
              Email
            </label>
            <input
              type="email"
              value={email} 
              onChange={(e) => setemail(e.target.value)}
              id="email"
              className="mt-2 w-full rounded-xl border border-gray-600 bg-gray-800 text-gray-100 px-4 py-3 focus:outline-none focus:ring-2 focus:ring-gray-500 shadow-inner"
              placeholder="Enter your email"
            />
          </div>

          
          <div>
            <label htmlFor="password" className="block text-sm font-medium text-gray-300">
              Password
            </label>
            <input
              type="password"
              id="password"
              min={6}
              value={password} 
              onChange={(e) => setpassword(e.target.value)}
              className="mt-2 w-full rounded-xl border border-gray-600 bg-gray-800 text-gray-100 px-4 py-3 focus:outline-none focus:ring-2 focus:ring-gray-500 shadow-inner"
              placeholder="Enter your password"
            />
          </div>
        </div>

        
        <button onClick={handleclick} className="mt-8 w-full py-3 rounded-xl bg-gradient-to-r from-yellow-600 to-yellow-500 text-gray-900 font-semibold tracking-wide shadow-lg hover:from-yellow-500 hover:to-yellow-400 transition-all duration-300">
         Sign Up
        </button>

        
        <h3 className="mt-6 text-center text-gray-400">
          Already have an account?{" "}
          <a
            href="/login"
            className="text-gray-200 font-semibold hover:underline"
          >
            Login
          </a>
        </h3>
      </div>
    </div>
  );
}
