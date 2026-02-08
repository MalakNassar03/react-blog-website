import {useCallback, useEffect, useState} from "react";
import apiServices from "../services/apiService";
import {useParams} from "react-router-dom";


const PostDetails =()=>{
    const {postid}= useParams();
    const [post,setPost]=useState(null);
    const[comments,setComments]=useState([])
    const[loading,setLoading]=useState(true);
    const [error,setError]=useState(null);

    const fetchPostData = useCallback(async ()=>{
        try {
            setLoading(true);
            const [postData,commentData]=await Promise.all([
                apiServices.getPostById(postid),
                apiServices.getPostcomments(postid)
            ]);
            setPost(postData);
            setComments(commentData.comments);

        }catch (error) {
            setError("failed to fetch post data");
            console.error("failed to fetch post data",error);

        }finally {
            setLoading(false);
        }
    }, [postid]);

    useEffect(()=>{
        fetchPostData()

    },[postid,fetchPostData])

    // templetes
    if(loading){
        return <div className="loading-container">
            <div className="spinner"></div>
            <p className="loading-text">Loading Posts...</p>
        </div>
    }

    if (error) {
        return <div className={"alert"}>Error: {error}</div>;
    }

    if (!post) {
        return <div>Post not found</div>;
    }




    return(
        <div>
            <div className={"container"}>
                <div className={"card"}>
                    <div className={"card-body"}>
                        <div className={"contact-title"}>{post.title}</div>
                        <p className={"card-text"}>{post.body}</p>

                    </div>
                    <div className={"card-comments"}>
                        {comments.length>0 ? comments.map(comment=>(
                           <div key={comment.id}>
                            <div>{comment.user.fullName || "Anonymous"}</div>
                            <p>{comment.body}</p>
                           </div>

                        )):<div>No comments yet</div>}


                    </div>

                </div>
            </div>
        </div>
    )
}
export default PostDetails;