import './App.css';
import Header from '../src/Components/Header/Header.jsx';
import Homepage from '../src/Components/Home/Homepage.jsx';
import Menupage from '../src/Components/Menupage/Menupage.jsx';
import Aboutpage from './Components/Aboutpage/Aboutpage.jsx';
import Book from '../src/Components/Booktablepage/Book.jsx';
import Footer from './Components/Footer/Footer.jsx';
import {Routes, Route} from 'react-router-dom';
function App() {
  return (
    <>
        <Header/>
        <Routes>
            <Route path='/' element={  <Homepage/> } />
            <Route path='/Menu' element={  <Menupage/> } />
            <Route path='/About' element={  <Aboutpage/> } />
            <Route path='/Book' element={  <Book/> } />
          </Routes>
        <Footer/>

    </>
  );
}

export default App;
