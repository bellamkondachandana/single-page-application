import React from "react";
import {Link,Routes,Route} from 'react-router-dom'
import Home from "./Home";
import Contact from "./Contact";
import Login from "./Login";
import Register from "./Register";
import About from "./About";
import Footer from "./Footer";
const App=()=>{
  return(<>
  <div>
    <Link to="/" style={{marginRight:100}}>Home</Link>
    <Link to="/contact" style={{marginRight:100}}>Contact</Link>
    <Link to="/about" style={{marginRight:100}}>About</Link>
    <Link to="/login" style={{marginRight:100}}>Login</Link>
    <Link to="/register" style={{marginRight:100}}>Register</Link>
  </div>
  <hr></hr>
  <div>
    <Routes>
<Route path="/" element={<Home />}></Route>
<Route path="/contact" element={<Contact />}></Route>
<Route path="/about" element={<About />}></Route>
<Route path="/login" element={<Login />}></Route>
<Route path="/register" element={<Register />}></Route>
    </Routes>
  </div>
  <hr></hr>
  <Footer />
  </>)
}
export default App;
