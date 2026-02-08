import { Link } from "react-router-dom";

const Navbar = () => {
    return(
        <nav className="navbar navbar-expand-lg navbar-custom shadow-sm">
            <div className="container">
                <Link className="navbar-brand brand-custom" to="/">
                    My Blog
                </Link>

                <button
                    className="navbar-toggler"
                    type="button"
                    data-bs-toggle="collapse"
                    data-bs-target="#navbarNav"
                    aria-controls="navbarNav"
                    aria-expanded="false"
                    aria-label="Toggle navigation"
                >
                    <span className="navbar-toggler-icon"></span>
                </button>

                <div className="collapse navbar-collapse" id="navbarNav">
                    <ul className="navbar-nav ms-auto gap-lg-3">
                        <li className="nav-item">
                            <Link className="nav-link nav-link-custom" to="/">Home</Link>
                        </li>

                        <li className="nav-item">
                            <Link className="nav-link nav-link-custom" to="/posts">Posts</Link>
                        </li>

                        <li className="nav-item">
                            <Link className="nav-link nav-link-custom" to="/about">About</Link>
                        </li>

                        <li className="nav-item">
                            <Link className="nav-link nav-link-custom" to="/contact">Contact</Link>
                        </li>
                    </ul>
                </div>
            </div>
        </nav>
    )
}

export default Navbar;