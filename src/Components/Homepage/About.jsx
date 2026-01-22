import React from "react";
import './About.css';
import aboutimg from '../../Assest/aboutimg.png';
class About extends React.Component{
    render(){
        return(
            <div className="about">
                <div className="leftpart">
                    <img src={aboutimg} alt="img" />
                </div>
                <div className="rightpart">
                    <h2>We Are Feane</h2>
                    <p>There are many variations of passages of Lorem Ipsum available, but the majority 
                        have suffered alteration in some form, by injected humour, or randomised words 
                        which don't look even slightly believable. If you are going to use a passage of 
                        Lorem Ipsum, you need to be sure there isn't anything embarrassing hidden in the 
                        middle of text. All</p>
                    <button>Read More</button>
                </div>
            </div> 
        )
    }
}
export default About;