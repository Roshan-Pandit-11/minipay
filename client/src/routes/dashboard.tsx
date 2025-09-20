import axios from "axios";
import { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";

export default function Dashboard() {
  const [firstname , setfirstname] = useState("") ;
  const [lastname , setlastname] = useState("") ;
  const [balance , setbalance] = useState(null) ;
  const [filter , setfilter] = useState("") ;
  const [users , setusers] = useState([]) ;
  const navigate = useNavigate() ;

  useEffect(() => {
  const token = localStorage.getItem("token") ;
  if (!token){
    navigate("/login") ;
  }
  }, [])

  async function userdetails() {
    const response = await axios.get("http://localhost:3001/user/me" , {
      headers : {
        Authorization : localStorage.getItem("token")
      }
    })
    if (!response.data.error){
      setfirstname(response.data.response.user.firstname) ;
      setlastname(response.data.response.user.lastname) ;
      setbalance(response.data.response.balance.balance) ;
    }
  }

  async function userlists() {
    const response = await axios.get("http://localhost:3001/user/bulk?filter=" + filter , {
      headers : {
        Authorization : localStorage.getItem("token")
      }
    })
    setusers(response.data.users || []) ;
  }

  useEffect(() => {
    userlists()
  }, [filter]) ;

  useEffect(() => {
    userdetails() 
  } , []) ;

  function handleclick (email : any) {
    navigate(`/send?to=${email}`) ;
  }

  return (
    <div className="min-h-screen w-full bg-gradient-to-br from-gray-900 via-gray-800 to-gray-900 p-6">
      
      <div className="flex justify-between items-center bg-gray-900/80 backdrop-blur-lg border border-gray-700 rounded-2xl shadow-lg px-6 py-4 mb-6">
        <h1 className="text-2xl font-bold text-yellow-400 tracking-wide">
          Minipay
        </h1>
        <div className="flex items-center gap-3">
          <p className="text-gray-300">Hello, {firstname} {" "} {lastname}</p>
          <div className="w-10 h-10 rounded-full border-2 text-2xl font-bold pt-[1px] flex justify-center text-white border-yellow-500 shadow-md">
            {firstname[0]}
          </div>
        </div>
      </div>

      
      <div className="bg-gray-900/80 backdrop-blur-lg border border-gray-700 rounded-2xl shadow-lg p-6 mb-6 text-center">
        <h1 className="text-xl text-gray-300">Your Balance</h1>
        <p className="text-4xl font-bold text-yellow-400 mt-2">₹ {balance}</p>
      </div>

      
      <div className="bg-gray-900/80 backdrop-blur-lg border border-gray-700 rounded-2xl shadow-lg p-6 mb-6">
        <p className="text-gray-300 mb-3">Persons</p>
        <input
          type="text"
          placeholder="Search user..." 
          value={filter} 
          onChange={(e) => setfilter(e.target.value)}
          className="w-full rounded-xl border border-gray-600 bg-gray-800 text-gray-100 px-4 py-3 focus:outline-none focus:ring-2 focus:ring-yellow-500 shadow-inner"
        />
      </div>

      
      <div className="space-y-4">
        {users?.map((user : any) => (<div key={user.id} className="flex justify-between items-center bg-gray-900/80 backdrop-blur-lg border border-gray-700 rounded-2xl shadow-lg px-6 py-4">
          <div className="flex items-center gap-4">
            <div className="w-10 h-10 rounded-full border-2 text-2xl font-bold  flex justify-center text-white border-yellow-500 shadow-md">
            {(user.firstname[0])}
          </div>
            <p className="text-gray-200 font-medium">{user.firstname} {user.lastname}</p>
          </div>
          <button onClick={() => handleclick(user.email)} className="px-4 py-2 rounded-xl bg-gradient-to-r from-yellow-600 to-yellow-500 text-gray-900 font-semibold shadow-md hover:from-yellow-500 hover:to-yellow-400 transition-all duration-300">
            Send Money
          </button>
        </div>)) }
      </div>
    </div>
  );
}
