import { Link } from "react-router-dom";

const Home = () => {
    return(
        <div className="home-wrapper">
            {/* Hero Section */}
            <section className="hero-section">
                <div className="container">
                    <div className="hero-content">
                        <h1 className="hero-title">Welcome to My Blog</h1>
                        <p className="hero-subtitle">
                            Discover stories, insights, and ideas worth sharing
                        </p>
                        <Link className="btn-hero" to="/posts">
                            View All Posts
                            <svg
                                width="20"
                                height="20"
                                viewBox="0 0 24 24"
                                fill="none"
                                stroke="currentColor"
                                strokeWidth="2"
                            >
                                <path d="M5 12h14M12 5l7 7-7 7"/>
                            </svg>
                        </Link>
                    </div>
                </div>
            </section>

            {/* Latest Posts Section */}
            <section className="latest-posts-section">
                <div className="container">
                    <h2 className="section-title">Latest Posts</h2>
                    <div className="row g-4">
                        <div className="col-md-4">
                            <div className="post-card-home">
                                <div className="post-icon">📝</div>
                                <h3 className="post-card-title">Getting Started</h3>
                                <p className="post-card-text">
                                    Learn how to create amazing content for your blog
                                </p>
                                <Link to="/posts" className="post-link">
                                    Read more →
                                </Link>
                            </div>
                        </div>
                        <div className="col-md-4">
                            <div className="post-card-home">
                                <div className="post-icon">✨</div>
                                <h3 className="post-card-title">Best Practices</h3>
                                <p className="post-card-text">
                                    Discover tips and tricks for better writing
                                </p>
                                <Link to="/posts" className="post-link">
                                    Read more →
                                </Link>
                            </div>
                        </div>
                        <div className="col-md-4">
                            <div className="post-card-home">
                                <div className="post-icon">🚀</div>
                                <h3 className="post-card-title">Advanced Topics</h3>
                                <p className="post-card-text">
                                    Take your blogging to the next level
                                </p>
                                <Link to="/posts" className="post-link">
                                    Read more →
                                </Link>
                            </div>
                        </div>
                    </div>
                </div>
            </section>
        </div>
    )
}

export default Home;