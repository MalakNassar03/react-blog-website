import {Link} from "react-router-dom";

const Navbar = () => {
    return(
        <nav className="navbar navbar-expand-lg navbar-light bg-light shadow-sm rounded-bottom"  >
            <div className="container">
                <Link className={"title navbar-brand fw-bold fs-4 text-primary "} to={"/"} >My Blog</Link>
                <ul className="navbar-nav flex-row ms-auto gap-3 fs-5">
                    <li className="nav-item ">
                        <Link className="nav-link " to={"/"}>Home</Link>
                    </li>

                    <li className="nav-item">
                        <Link className="nav-link" to={"/posts"}>Posts</Link>
                    </li>

                    <li className="nav-item">
                        <Link className="nav-link" to={"/about"}>About</Link>
                    </li>
                    <li className="nav-item">
                        <Link className="nav-link" to={"/contact"}>Contact</Link>
                    </li>


                </ul>

            </div>
        </nav>

    )
}
export default Navbar