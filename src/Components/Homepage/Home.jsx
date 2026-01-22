import React from "react";
import './Home.css';
class Home extends React.Component{
    render(){
        return(
            <div className="herosection">
                <div className="layer"></div>
                <div className="content">
                <h1>Fast Food Restaurant</h1>
                <p>Doloremque, itaque aperiam facilis rerum, commodi, temporibus sapiente ad mollitia 
                    \laborum quam quisquam esse error unde. Tempora ex doloremque, labore, sunt repellat 
                    dolore, iste magni quos nihil ducimus libero ipsam.</p>
                <div className="btn1">
                    <button>Order Online</button>
                </div> 
                </div>
            </div>

        )
    }
}
export default Home;