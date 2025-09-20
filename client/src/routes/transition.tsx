import axios from "axios";
import { useEffect, useState } from "react";
import { useLocation, useNavigate } from "react-router-dom";

export default function Transitions() {
  const search = useLocation().search;
  const email = new URLSearchParams(search).get('to');
  const [firstname , setfirstname] = useState("") ;
  const [lastname , setlastname] = useState("") ;
  const [amount , setamount] = useState("") ;
  const [message , setmessage] = useState("") ;
  const navigate = useNavigate() ;

  async function finduser () {
    const response = await axios.get("http://localhost:3001/user/moneysend?to="+email , {
      headers : {
        Authorization : localStorage.getItem("token")
      }
    })
    if (response.data){
      setfirstname(response.data.response.firstname) ;
      setlastname(response.data.response.lastname) ;
    }
  }
  useEffect(() => {
    finduser()
  })

  async function handletransfer () {
    const data = {
      to : email ,
      amount : amount
    }
    const response = await axios.post("http://localhost:3001/account/moneytransfer" , data , {
      headers : {
        Authorization : localStorage.getItem("token")
      }
    })
    setmessage(response.data.message) ;
    setamount("") ;
    setTimeout(() => {
      setmessage("") ;
      navigate("/dashboard") ;
    }, 1000);
  }


  return (
    <div className="min-h-screen flex items-center justify-center bg-gradient-to-br from-gray-900 via-gray-800 to-gray-900 p-6">
      <div className="w-full max-w-md bg-gray-900/80 backdrop-blur-lg border border-gray-700 rounded-2xl shadow-2xl p-8">
        
        
        <h1 className="text-3xl font-bold text-center text-yellow-400 mb-6">
          Send Money
        </h1>

        
        <div className="flex items-center gap-4 mb-6">
          <div className="w-12 h-12 flex justify-center items-center text-3xl rounded-full
           border-2 text-white border-yellow-500 ">
          <h1>{firstname[0]}</h1>
          </div>
          <h1 className="text-gray-200 text-lg font-semibold">
            {firstname} {lastname}
          </h1>
        </div>

        
        <div className="mb-6">
          <p className="text-gray-300 mb-2">Amount (in ₹)</p>
          <input
            type="number"
            min={0} 
            value={amount} 
            onChange={(e) => setamount(e.target.value)}
            placeholder="Enter Amount"
            className="w-full rounded-xl border border-gray-600 bg-gray-800 text-gray-100 px-4 py-3 focus:outline-none focus:ring-2 focus:ring-yellow-500 shadow-inner"
          />
        </div>

        
        {(!message) ? <button onClick={handletransfer} className="w-full py-3 rounded-xl bg-gradient-to-r from-yellow-600 to-yellow-500 text-gray-900 font-semibold shadow-lg hover:from-yellow-500 hover:to-yellow-400 transition-all duration-300">
          Transfer
        </button> : <div className="w-full py-3 rounded-xl bg-gradient-to-r from-green-600 to-green-500 text-gray-900 font-semibold shadow-lg flex justify-center items-center"><h1 className="text-2xl font-semibold">Successful</h1></div>}
      </div>
    </div>
  );
}
