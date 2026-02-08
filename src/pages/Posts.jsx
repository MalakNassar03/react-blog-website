import { useNavigate } from "react-router-dom";
import { useEffect, useState } from "react";
import CreatePostForm from "../components/CreatePostForm";
import apiServices from "../services/apiService";

const Posts = () => {
    const [posts, setPosts] = useState([]);
    const [showForm, setShowForm] = useState(false);
    const [isLoading, setIsLoading] = useState(false);

    const navigate = useNavigate();

    useEffect(() => {
        fetchPosts();
    }, [])

    const fetchPosts = async () => {
        setIsLoading(true);
        try {
            const fetchedPosts = await apiServices.getPosts();
            setPosts(fetchedPosts.slice(0, 20));
        } catch (error) {
            console.error("Error fetching posts")
        } finally {
            setIsLoading(false);
        }
    }

    const routerToPostDetailsPage = (Postid) => {
        navigate(`/posts/${Postid}`);
    }

    const HandlePostCreated = (newPost) => {
        setPosts([newPost, ...posts]);
        setShowForm(false);
    }

    return (
        <div className="container">
            <div className="posts-header">
                <h1 className="posts-title">Blog Posts</h1>
                <button
                    className={`create-btn ${showForm ? "active" : ""}`}
                    onClick={() => setShowForm(!showForm)}
                >
                    {showForm ? "✕ Hide Form" : "+ Create New Post"}
                </button>
            </div>

            {showForm && (
                <div className="form-wrapper">
                    <CreatePostForm onPostCreated={HandlePostCreated} />
                </div>
            )}

            {isLoading ? (
                <div className="loading-container">
                    <div className="spinner"></div>
                    <p className="loading-text">Loading Posts...</p>
                </div>
            ) : (
                <div className="posts-grid">
                    {posts.length > 0 ? (
                        posts.map(post => (
                            <article key={post.id} className="post-card">
                                <h5 className="post-title">{post.title}</h5>
                                <p className="post-body">
                                    {post.body.length > 100
                                        ? `${post.body.substring(0, 100)}...`
                                        : post.body}
                                </p>
                                <button
                                    className="read-more-btn"
                                    onClick={() => routerToPostDetailsPage(post.id)}
                                >
                                    Read More →
                                </button>
                            </article>
                        ))
                    ) : (
                        <div className="no-posts">
                            <p>No posts found</p>
                        </div>
                    )}
                </div>
            )}
        </div>
    )
}

export default Posts;