import { BrowserRouter, Routes, Route, Link } from "react-router-dom";
import Home from "./page/Home";
import About from "./page/About";
import "./App.css";

function Contact() {
    return (
        <div className="page">
            <h1>Welcome to the Contact Page</h1>
            <p>This is the contact page of the application.</p>
        </div>
    );
}

function App() {
    return (
        <BrowserRouter>
            <nav className="navbar">
                <div className="nav-container">
                    <Link to="/" className="nav-link">Home</Link>
                    <Link to="/about" className="nav-link">About</Link>
                    <Link to="/contact" className="nav-link">Contact</Link>
                </div>
            </nav>
            <div className="container">
                <Routes>
                    <Route path="/" element={<Home />} />
                    <Route path="/about" element={<About />} />
                    <Route path="/contact" element={<Contact />} />
                </Routes>
            </div>
        </BrowserRouter>
    );
}

export default App;
