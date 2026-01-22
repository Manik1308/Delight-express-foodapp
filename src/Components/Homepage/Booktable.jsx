import React from "react";
import './Booktable.css';
import client1 from "../../Assest/client1.jpg";
import client2 from "../../Assest/client2.jpg";
class Booktable extends React.Component{
    render(){
        return(
            <>
            <div className="book">
                <div className="leftside">
                    <h1>Book Table</h1>
                    <form>
                        <input type="text" placeholder="Your Name"  /><br /><br />
                        <input type="tel" placeholder="Phone Number"/><br /><br />
                        <input type="email" placeholder="Your Email" /><br /><br />
                        <select name="How many persons?">
                            <option selected disabled>How many persons?</option>
                            <option>2</option>
                            <option>3</option>
                            <option>4</option>
                            <option>5</option>
                        </select><br /><br />
                        <input type="date" /> <br /><br />
                        <button className="orderbtn">Book now</button>
                    </form>
                </div>
                <div className="rightside">
                    <div style={{width:"100%"}}><iframe  frameborder="0" 
                    scrolling="no" marginheight="0" marginwidth="0" 
                    src="https://maps.google.com/maps?width=100%25&amp;height=600&amp;hl=en&amp;q=ney%20york%20city+(My%20Business%20Name)&amp;
                    t=&amp;z=14&amp;ie=UTF8&amp;iwloc=B&amp;output=embed">
                        <a href="https://www.mapsdirections.info/it/calcola-la-popolazione-su-una-mappa/">
                        popolazione comuni Italia mappa interattiva</a></iframe></div>
                </div>
            </div>

            <div className="feedback">
                <h1>What says our customers</h1>
                <div className="review">
                    <div className="customer">
                        <div className="customerreview">
                             <p>Lorem ipsum dolor sit, amet consectetur adipisicing elit. Dignissimos, deserunt. 
                            Explicabo, sed qui! Fugiat officia voluptatibus perspiciatis? Velit sunt officiis,
                            cupiditate nostrum animi numquam possimus, eum natus excepturi voluptas culpa!</p>
                        <h3>Moana Michell</h3>
                        <h4>magna aliqua</h4>
                        </div>
                        <div className="customerimg">
                            <img src={client1} alt="client1 img" />
                        </div>
                    </div>
                    <div className="customer">
                        <div className="customerreview">
                             <p>Lorem ipsum dolor sit, amet consectetur adipisicing elit. Dignissimos, deserunt. 
                            Explicabo, sed qui! Fugiat officia voluptatibus perspiciatis? Velit sunt officiis,
                            cupiditate nostrum animi numquam possimus, eum natus excepturi voluptas culpa!</p>
                        <h3>Mike Hamell</h3>
                        <h4>magna aliqua</h4>
                        </div>
                        <div className="customerimg">
                            <img src={client2} alt="client2 img" />
                        </div>
                    </div>
                </div>
            </div>
            </>
        )
    }
}
export default Booktable;