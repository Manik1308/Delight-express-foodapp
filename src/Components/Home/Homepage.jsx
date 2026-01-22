import React from "react";
import Home from '../Homepage/Home.jsx';
import Menu from '../Homepage/Menu.jsx';
import About from '../Homepage/About.jsx';
import Booktable from '../Homepage/Booktable.jsx';
class Homepage extends React.Component{
    render(){
        return(
            <>
              <Home/>
              <Menu/>
              <About/>
              <Booktable/>
            </>
        )
    }
}

export default Homepage;