import React from 'react'
import './Footer.css'
import { assets } from '../../assets/frontend_assets/assets'

const Footer = () => {
  return (
    <div className='footer' id='footer'>
        <div className='footer-content'>
            <div className='footer-left'>
                <img src={assets.logo} alt=""/>
                <p>Lorem ipsum dolor sit amet consectetur adipisicing elit. Aliquam officiis, dicta mollitia laudantium adipisci error atque repellat fugiat et odit vitae laboriosam odio blanditiis eaque harum earum architecto quae quibusdam!</p>
                <div className='footer-social-icon'>
                    <img src={assets.facebook_icon} alt=""/>
                    <img src={assets.twitter_icon} alt=""/>
                    <img src={assets.linkedin_icon} alt=""/>
                </div>
            </div>
            <div className='footer-center'>
                <h2>COMPANY</h2>
                <ul>
                <li>Home</li>
                <li>About us</li>
                <li>Delivery</li>
                <li>Privacy Policy</li>
                </ul>
            </div>
            <div className='footer-right'>
                <h2>GIT IN TOUCH</h2>
                <ul>
                    <li>+93-777-887-347</li>
                    <li>vortexonx@gmail.com</li>
                </ul>
            </div>
        </div>
    <hr/>
 <div className='footer-copyright'>
    <p> Copyright 2024 &copy; Tomato.com All Right Reserved</p>
 </div>
    </div>
  )
}

export default Footer