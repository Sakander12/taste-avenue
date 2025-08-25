import { Route, Routes } from "react-router-dom"
import Navbar from "./components/Navbar/Navbar"
import Home from './Pages/Home/Home'
import Cart from './Pages/Cart/Cart'
import PlaceOrder from "./Pages/PlaceOrder/PlaceOrder"
import Footer from './components/Footer/Footer'
import { useState } from "react"
import LoginPopup from "./components/LoginPopup/LoginPopup"


function App() {

  const [loginShow,setLoginShow] =useState(false)

  return (
  <>
 {loginShow?<LoginPopup setLoginShow= {setLoginShow}/>: <> </>}
    <div className="app">
      <Navbar setLoginShow={setLoginShow}/>
      <Routes>
        <Route path="/" element = {<Home/>}/>
        <Route path="/Cart" element = {<Cart/>}/>
       <Route path="/PlaceOrder" element = {<PlaceOrder/>}/>
      </Routes>
    </div>
    <Footer/>
    </>
  )
}

export default App