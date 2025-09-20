import { BrowserRouter, Route, Routes } from "react-router-dom"
import Signup from "./routes/signup"
import Signin from "./routes/signin"
import Dashboard from "./routes/dashboard"
import Transitions from "./routes/transition"
import { useNavigate , useLocation  } from "react-router-dom"
import { useEffect } from "react"


function App() {

  const location = useLocation() ;
  const navigate = useNavigate() ;
  useEffect(() => {
  if (location.pathname == "/"){
    navigate("/dashboard")
  }
  } , [location , navigate])

  return (
    <Routes>
      <Route path="/signup" element={<Signup/>} />
      <Route path="/login" element={<Signin/>} />
      <Route path="/dashboard" element={<Dashboard/>} />
      <Route path="/send" element={<Transitions/>}/>
    </Routes>
  )
}

export default App
