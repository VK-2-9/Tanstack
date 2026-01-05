import axios from "axios";
import { useQuery } from "@tanstack/react-query";
import { Link } from "react-router-dom";

const ReactQueryFetch = () => {
    const fetchPosts=()=>{
        return axios.get("http://localhost:3001/posts")
    }
    const {data,isLoading,isError,error}=useQuery({
        queryKey:["posts"],
        queryFn:()=>fetchPosts(),
        staleTime:5000,
    })
  return (
    <div className="container">
      <h3>React Query Fetch</h3>
        {isLoading && <h2>Loading...</h2>}
        {isError && <h2>{error.message}</h2>}
        <div className="posts">
            {
                data?.data?.map(post=>(
                    <Link key={post.id} className="post" to={`/react-query/${post.id}`}>
                        <h4>{post.title}</h4>
                    </Link>
                ))
            }
        </div>
    </div>
  );
};

export default ReactQueryFetch;
