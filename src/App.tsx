import { Routes, Route } from "react-router"
import NavBar from "./components/NavBar"
import Home from "./pages/Home";
import About from "./pages/About"
import Projects from "./pages/Projects"
import './App.css'

export default function App() {
  return (
    <>
    <NavBar/>
    <main>
      <Routes>
        <Route path="/" element = {<Home />} />
        <Route path="/about" element = {<About />} />
        <Route path="/projects" element = {<Projects />} />
      </Routes>
    </main>
    </>
  );
}
