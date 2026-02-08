import {useState} from "react";
import ApiService from "../services/apiService";




const CreatePostForm = ({onPostCreated}) => {

    const [tittle,setTittle]=useState('');

    const [body, setBody]=useState('');
    const [submited,setSubmited]=useState(false);

    const handleSubmit = async (e)=>{
        e.preventDefault();
        setSubmited(true);
        try{
            const newPost={
                tittle,
                body,
                userId:1// for demo purpose
            }
            const createdPost=await ApiService.createPost(newPost);
            alert('post created successfully');
            onPostCreated(createdPost);
            setBody('');
            setTittle('')
        } catch (error) {

        } finally {
            setSubmited(false);
        }
    }

    return(
        <form onSubmit={handleSubmit}>
            <div>
            <label htmlFor="title">Title</label>
            <input type="text" id="postTitle" value={tittle} placeholder={"Enter Post Title"} onChange={(e)=>setTittle(e.target.value)} required disabled={submited}/>
            </div>

            <div>
                <label htmlFor="title">Title</label>
                <textarea  id="PostBody" value={tittle} placeholder={"Enter Post body"} onChange={(e)=>setBody(e.target.value)} required disabled={submited}></textarea>
            </div>

            <div>
            <button type="submit" disabled={submited}>
                {submited ? "Posting..." : "Create Post"}
            </button>
            </div>
        </form>
    )
}
export default CreatePostForm