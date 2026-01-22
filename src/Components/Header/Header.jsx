// import React from "react";
// import './Header.css';
// import { Link } from "react-router-dom";
// import { CiMenuFries } from "react-icons/ci";
// import { FaUser } from "react-icons/fa6";
// import { FaShoppingCart } from "react-icons/fa";
// import { IoSearchSharp } from "react-icons/io5";
// import { IoMdCloseCircleOutline } from "react-icons/io";
// // import { useState } from "react";
// class Header extends React.Component{
//     render(){
//         // const MenuToggle = () => {
//         // const [open, setOpen] = useState(false);

//         // const handleToggle = () => {
//         //     if (open === true) {
//         //     setOpen(false);
//         //     } else {
//         //     setOpen(true);
//         //     }
//         // };

//         const[opent,setOpen]=useState(false);
//         const menuOpen = ()=>{
//             setOpen(!open)
//         }
//         const menuClose =()=>{
//             setOpen(false)
//         }
//         return(
//             <header className="header">
//                 {/* <div onClick={handleToggle}>
//                     {open ? <IoMdCloseCircleOutline /> : <CiMenuFries />}
//                     </div> */}


//                 <div className="logo">
//                   <h1>Delight Express</h1>
//                   <h3 onClick={menuOpen}><CiMenuFries /></h3>

//                   {open : setOpen ? "menus active" : "menus"}
//                 </div>
//                 <div className="menus" id="menubar">
//                 <div className="navbar">
//                     <ul>
//                         <li><Link to="/">Home</Link></li>
//                         <li><Link to="/Menu">Menu</Link></li>
//                         <li><Link to="/About">About</Link></li>
//                         <li><Link to="/Book">Book Table</Link></li>
//                     </ul>
//                 </div>
//                 <div className="menulogo">
//                     <ul>
//                         <li><a href="#"><FaUser /></a></li>
//                         <li><a href="#"><FaShoppingCart /></a></li>
//                         <li><a href="#"><IoSearchSharp /></a></li>
//                     </ul>
//                     <div className="btn">
//                     <button>Order Online</button></div>
//                    </div>
//                 </div>
                
//             </header>
//         )
//     }
// }; 
// export default Header;


import React from "react";
import './Header.css';
import { Link } from "react-router-dom";
import { CiMenuFries } from "react-icons/ci";
import { FaUser } from "react-icons/fa6";
import { FaShoppingCart } from "react-icons/fa";
import { IoSearchSharp } from "react-icons/io5";
import { IoMdCloseCircleOutline } from "react-icons/io";

class Header extends React.Component {

    constructor(props) {
        super(props);
        this.state = {
            open: false
        };
    }

    menuToggle = () => {
        this.setState({ open: !this.state.open });
    };

    menuClose = () => {
        this.setState({ open: false });
    };

    render() {
        return (
            <header className="header">

                <div className="logo">
                    <h1>Delight Express</h1>

                    {/* Toggle Button */}
                    <h3 onClick={this.menuToggle}>
                        {this.state.open ? <IoMdCloseCircleOutline /> : <CiMenuFries />}
                    </h3>
                </div>

                {/* Menu Section */}
                <div className={this.state.open ? "menus active" : "menus"} id="menubar">
                    <div className="navbar">
                        <ul>
                            <li><Link to="/" onClick={this.menuClose}>Home</Link></li>
                            <li><Link to="/Menu" onClick={this.menuClose}>Menu</Link></li>
                            <li><Link to="/About" onClick={this.menuClose}>About</Link></li>
                            <li><Link to="/Book" onClick={this.menuClose}>Book Table</Link></li>
                        </ul>
                    </div>

                    <div className="menulogo">
                        <ul>
                            <li><a href="#"><FaUser /></a></li>
                            <li><a href="#"><FaShoppingCart /></a></li>
                            <li><a href="#"><IoSearchSharp /></a></li>
                        </ul>

                        <div className="btn">
                            <button>Order Online</button>
                        </div>
                    </div>
                </div>

            </header>
        );
    }
}

export default Header;
