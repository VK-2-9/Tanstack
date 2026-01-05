import { useEffect, useState } from "react";
import axios from "axios";

const RegularFetch = () => {
    const [posts,setPosts]=useState([])
    const[isLoading,setIsLoading]=useState(true)
    const[isError,setIsError]=useState(false)
    const fetchPosts=async()=>{
        try{
            const response=await axios.get(" http://localhost:3001/posts")
            setPosts(response.data)
        }catch(err){
            setIsError(err)
        }finally{
            setIsLoading(false)
        }
    }

    useEffect(()=>{
        fetchPosts()
    },[])

  if (isLoading) {
      return <h3>Loading...</h3>;
  }
  if (isError) {
      return <h3>error in fetching {isError.message}</h3>;
  }
  return (
      <div className="container">
          <h3>Regular Fetch</h3>
          <ul className="posts">
              {posts.map((post) => (
                  <li className="post" key={post.id}>
                      <h4>{post.title}</h4>
                      <p>{post.body}</p>
                  </li>
              ))}
          </ul>
      </div>
  );
};

export default RegularFetch;
