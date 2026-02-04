import axios from 'axios';

const API_BASE_URL = 'https://dummyjson.com';

const apiService = {
    //get all posts
    getPosts: async () => {
        try{
            const response=await axios.get(`${API_BASE_URL}/posts`);
            return response.data.posts;
        }catch(error){
            console.log(error);
        }
    },

    getPosrById: async (id)=>{
        try{
            const response=await axios.get(`${API_BASE_URL}/posts/${id}`);
            return response.data;

        }catch(error){
            console.error(`Error fetching post id ${id}}`,error);
            throw error;
        }
    },
    createPost: async (postData)=>{
        try {
            const response=await axios.post(`${API_BASE_URL}/posts/add`,postData);
             return response.data;
        }catch (error) {
            console.log(error);
        }

    },
    getPostcomments: async (id)=>{
        try{
            const response=await axios.get(`${API_BASE_URL}/posts/${id}/comments`);
            return response.data;

        }catch(error){
            console.error(`Error fetching post id ${id}}`,error);
            throw error;
        }
    },

}

export default apiService;