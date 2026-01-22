import React from "react";
import './Menu.css';
import burgerimg from '../../Assest/burgerimg.png';
import pizzaimg from '../../Assest/pizzaimg.jpg';
import pizzaimg1 from '../../Assest/pizzaimg1.jpeg';
import burgerimg1 from '../../Assest/burgerimg1.png';
import pizzaimg2 from '../../Assest/pizzaimg2.png';
import pastaimg1 from '../../Assest/pastaimg1.png';
import friesimg1 from '../../Assest/friesimg1.png';
import pizzaimg3 from '../../Assest/pizzaimg3.png';
import burgerimg2 from '../../Assest/burgerimg2.png';
import burgerimg3 from '../../Assest/burgerimg3.png';
import pastaimg2 from '../../Assest/pastaimg2.png';
import { FaShoppingCart } from "react-icons/fa";
class Menu extends React.Component{
    render(){
        return(
            <div className="Menu">
                <div className="row">
                    <div className="box">
                        <div className="boximg">
                        <img src={burgerimg} alt="burger img" />
                        </div>
                        <div className="boxcontent">
                            <h4>Tasty Thursdays</h4>
                            <h2>20% Off</h2>
                             <button>Order Online</button>
                        </div>   
                    </div>
                    <div className="box">
                        <div className="boximg">
                        <img src={pizzaimg} alt="pizza img" />
                        </div>
                        <div className="boxcontent">
                            <h4>Tasty Thursdays</h4>
                            <h2>15% Off</h2>
                             <button>Order Online</button>
                        </div>   
                    </div>
                </div>
                <div className="ourmenu">
                    <h1>Our Menu</h1>
                    <div className="menubar">
                        <ul>
                            <li><a href="#">All</a></li>
                            <li><a href="#">Burger</a></li>
                            <li><a href="#">Pizza</a></li>
                            <li><a href="#">Pasta</a></li>
                            <li><a href="#">Fries</a></li>
                       </ul>
                    </div>
                </div>
               
                <div className="ourmenulist">
                    <div className="boxmenu">
                        <div className="menuimg">
                            <img src={pizzaimg1} alt="pizza img1" />
                        </div>
                        <div className="menucontent">
                            <h2>Delicious Pizza</h2>
                            <p>Veniam debitis quaerat officiis quasi cupiditate quo, quisquam velit, 
                                magnam voluptatem repellendus sed eaque</p>
                            <div className="offer">
                               <h3>$20</h3>
                               <h3 className="cart"><a href="#"><FaShoppingCart /></a></h3>
                            </div>
                        </div>
                    </div>
                    <div className="boxmenu">
                        <div className="menuimg">
                            <img src={burgerimg1} alt="burger img1" />
                        </div>
                        <div className="menucontent">
                            <h2>Delicious Burger</h2>
                            <p>Veniam debitis quaerat officiis quasi cupiditate quo, quisquam velit, 
                                magnam voluptatem repellendus sed eaque</p>
                            <div className="offer">
                               <h3>$15</h3>
                               <h3 className="cart"><a href="#"><FaShoppingCart /></a></h3>
                            </div>
                        </div>
                    </div>
                    <div className="boxmenu">
                        <div className="menuimg">
                            <img src={pizzaimg2} alt="pizza img2" />
                        </div>
                        <div className="menucontent">
                            <h2>Delicious Pizza</h2>
                            <p>Veniam debitis quaerat officiis quasi cupiditate quo, quisquam velit, 
                                magnam voluptatem repellendus sed eaque</p>
                        <div className="offer">
                               <h3>$17</h3>
                               <h3 className="cart"><a href="#"><FaShoppingCart /></a></h3>
                            </div>
                        </div>
                    </div>
                </div>

                <div className="ourmenulist">
                    <div className="boxmenu">
                        <div className="menuimg">
                            <img src={pastaimg1} alt="pasta img1" />
                        </div>
                        <div className="menucontent">
                            <h2>Delicious Pasta</h2>
                            <p>Veniam debitis quaerat officiis quasi cupiditate quo, quisquam velit, 
                                magnam voluptatem repellendus sed eaque</p>
                            <div className="offer">
                               <h3>$18</h3>
                               <h3 className="cart"><a href="#"><FaShoppingCart /></a></h3>
                            </div>
                        </div>
                    </div>
                    <div className="boxmenu">
                        <div className="menuimg">
                            <img src={friesimg1} alt="fries img1" />
                        </div>
                        <div className="menucontent">
                            <h2>French Fries</h2>
                            <p>Veniam debitis quaerat officiis quasi cupiditate quo, quisquam velit, 
                                magnam voluptatem repellendus sed eaque</p>
                            <div className="offer">
                               <h3>$10</h3>
                               <h3 className="cart"><a href="#"><FaShoppingCart /></a></h3>
                            </div>
                        </div>
                    </div>
                    <div className="boxmenu">
                        <div className="menuimg">
                            <img src={pizzaimg3} alt="pizza img3" />
                        </div>
                        <div className="menucontent">
                            <h2>Delicious Pizza</h2>
                            <p>Veniam debitis quaerat officiis quasi cupiditate quo, quisquam velit, 
                                magnam voluptatem repellendus sed eaque</p>
                        <div className="offer">
                               <h3>$15</h3>
                               <h3 className="cart"><a href="#"><FaShoppingCart /></a></h3>
                            </div>
                        </div>
                    </div>
                </div>

                <div className="ourmenulist">
                    <div className="boxmenu">
                        <div className="menuimg">
                            <img src={burgerimg2} alt="burger img2" />
                        </div>
                        <div className="menucontent">
                            <h2>Tasty Burger</h2>
                            <p>Veniam debitis quaerat officiis quasi cupiditate quo, quisquam velit, 
                                magnam voluptatem repellendus sed eaque</p>
                            <div className="offer">
                               <h3>$12</h3>
                               <h3 className="cart"><a href="#"><FaShoppingCart /></a></h3>
                            </div>
                        </div>
                    </div>
                    <div className="boxmenu">
                        <div className="menuimg">
                            <img src={burgerimg3} alt="burger img3" />
                        </div>
                        <div className="menucontent">
                            <h2>Tasty Burger</h2>
                            <p>Veniam debitis quaerat officiis quasi cupiditate quo, quisquam velit, 
                                magnam voluptatem repellendus sed eaque</p>
                            <div className="offer">
                               <h3>$14</h3>
                               <h3 className="cart"><a href="#"><FaShoppingCart /></a></h3>
                            </div>
                        </div>
                    </div>
                    <div className="boxmenu">
                        <div className="menuimg">
                            <img src={pastaimg2} alt="pasta img2" />
                        </div>
                        <div className="menucontent">
                            <h2>Delicious Pasta</h2>
                            <p>Veniam debitis quaerat officiis quasi cupiditate quo, quisquam velit, 
                                magnam voluptatem repellendus sed eaque</p>
                        <div className="offer">
                               <h3>$10</h3>
                               <h3 className="cart"><a href="#"><FaShoppingCart /></a></h3>
                            </div>
                        </div>
                    </div>
                </div>
                <div className="btn2">
                <button>View More</button>
                </div>
            </div>
        )
    }
}

export default Menu;