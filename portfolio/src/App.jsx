import { BrowserRouter , Routes , Route } from "react-router-dom"; // basic libraries
import Navbar from "./components/Navbar"; 


import Home from "./pages/Home";
import About from "./pages/About";
import Skills from "./pages/Skills";
import Projects from "./pages/Projects";
import Contact from "./pages/Contact";

function App(){
  // defines path and routes for different webpages.
  return(
    <BrowserRouter>
    <Navbar />

    <Routes>

      <Route path="/" element = {<Home/>} />
      <Route path="/Skills" element = {<Skills/>} />
      <Route path="/About" element = {<About/>} />
      <Route path="/Contact" element = {<Contact/>} />
      <Route path="/Projects" element = {<Projects/>} />

    </Routes>
    </BrowserRouter>
  );
}

export default App; //for sharing