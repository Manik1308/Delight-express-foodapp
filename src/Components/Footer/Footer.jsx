import React from "react";
import "./Footer.css";
import { FaLocationDot } from "react-icons/fa6";
import { MdAddCall } from "react-icons/md";
import { MdEmail } from "react-icons/md";
import { FaFacebook } from "react-icons/fa6";
import { FaTwitterSquare } from "react-icons/fa";
import { FaLinkedin } from "react-icons/fa";
import { FaInstagramSquare } from "react-icons/fa";
import { FaPinterest } from "react-icons/fa";
class Footer extends React.Component{
    render(){
        return(
            <div className="footer">
                <div className="contactdetails">
                    <div className="contact">
                        <h1>Contact us</h1>
                        <ul style={{"padding":0}}>
                            <li><a href="#"><FaLocationDot /> Location</a></li>
                            <li><a href="#"><MdAddCall /> Call +01 1234567890</a></li>
                            <li><a href="#"><MdEmail /> demo@gmail.com</a></li>
                        </ul>
                    </div>
                    <div className="feane">
                        <h1>Feane</h1>
                        <p>Necessary, making this the first true generator on the Internet. 
                            It uses a dictionary of over 200 Latin words, combined with</p>
                        <div className="contacticons">
                            <ul>
                                <li><a href="#"><FaFacebook /></a></li>
                                <li><a href="#"><FaTwitterSquare /></a></li>
                                <li><a href="#"><FaLinkedin /></a></li>
                                <li><a href="#"><FaInstagramSquare /></a></li>
                                <li><a href="#"><FaPinterest /></a></li>
                            </ul>
                        </div>
                    </div>
                    <div className="openingtime">
                        <h1>Opening Hours</h1>
                        <h3>Every day</h3>
                        <h4>10.00 AM - 10.00 PM</h4>
                    </div>
                </div>
                <p>2025 All Rights Reserved By <a href="https://html.design/">Free Html Templates</a></p>
                <p>Distributed By <a href="https://themewagon.com/">ThemeWagon</a></p>
            </div>
        )
    }
}

export default Footer;