import { Link } from "react-router-dom";

const NotFound = () => {
    return (
        <div className="not-found-container">
            <div className="not-found-content">
                <h1 className="error-code">404</h1>
                <h2 className="error-title">Page Not Found</h2>
                <p className="error-description">
                    The page you're looking for doesn't exist.
                </p>
                <Link to="/" className="btn-home">
                    Go Home
                </Link>
            </div>
        </div>
    );
};

export default NotFound;