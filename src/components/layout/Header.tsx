import { Link } from "react-router";

export default function Header() {
    return (
        <header className ="site-header">
            <Link to="/" className="logo">
                <span className="logo-text">AlondragoWork.com</span>
                <span className="tagline">Projects, experience, &amp; other shenanigans</span>
            </Link>

            <div className="header-buttons">
                <a className="pill-btn" href="#">RESUME</a>
                <span>OR</span>
                <a className="pill-btn" href="#">CONTACT</a>
            </div>

            <div className="header-tab">Welcome!</div>
        </header> 
    )
}