import "./App.css";
import { BrowserRouter, Routes, Route } from "react-router-dom";
import { About } from "./components/About/About";
import { Skills } from "./components/Skills/Skills";
import { Contact } from "./components/Contact/Contact";
import { Experience } from "./components/Experience/Experience";
import { Girl } from "./components/Girl/Girl";
import { Navbar } from "./components/Navbar/Navbar";
import { Projects } from "./components/Projects/Projects";
import { Blog } from "./components/Blog/Blog";

function App() {
  return (
    <BrowserRouter>
      <Routes>
        {/* Trang chính có Navbar */}
        <Route
          path="/"
          element={
            <>
              <Navbar />
              <Girl />
              <About />
              <Skills />
              <Experience />
              <Projects />
              <Contact />
            </>
          }
        />
        {/* Trang Blog không có Navbar */}
        <Route path="/blog" element={<Blog />} />
      </Routes>
    </BrowserRouter>
  );
}

export default App;
