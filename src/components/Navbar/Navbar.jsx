import { useState } from "react";
import { assets } from "../../assets/frontend_assets/assets";
import "./Navbar.css";
import {Link} from 'react-router-dom'
function Navbar({setLoginShow}) {
  const [menu, setMenu] = useState("Home");
  return (
    <div className="navbar">
     <Link to='/'> <p className="logo">Taste Avenue</p></Link>
      <ul className="navbar-minue">
        <Link  to='/' onClick={ () => setMenu('Home')} className={menu === "Home" ? "active" : ""}>Home</Link>
        <a href="#explore-menu" onClick={() => setMenu('Minu')} className={menu === "Minu" ? "active" : ""}>Menu</a>
        <a href="#app-download " onClick={() => setMenu('Mobail-app')} className={menu === "Mobail-app" ? "active" : ""}>Mobail-app</a>
        <a href="#footer" onClick={ () => setMenu('Contact-us')} className={menu === "Contact-us" ? "active" : ""}>Contact Us</a>
      </ul>
      <div className="navbar-right">
        <img src={assets.search_icon} alt="" />
        <div className="navbar-search-icon">
          <Link to='/Cart'><img src={assets.basket_icon} alt="" /> </Link>
          <div className="dot"></div>
        </div>
        <button onClick={()=>setLoginShow(true)} className="button">Sign in</button>
      </div>
    </div>
  
  );
}

export default Navbar;
