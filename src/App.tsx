import { Routes, Route } from "react-router"
import Home from "./pages/Home";
import About from "./pages/About"
import Projects from "./pages/Projects"
import Header from "./components/layout/Header"
import './App.css'

export default function App() {
  return (
    <div className="site">
      <Header />
      <div className="layout">
        <main className="content">
          <Routes>
            <Route path="/" element = {<Home />} />
            <Route path="/about" element = {<About />} />
            <Route path="/projects" element = {<Projects />} />
          </Routes>
        </main>
      </div>
    </div>
  );
}
