import { useQueries } from "@tanstack/react-query";
import axios from "axios";


 const fetchPost=async(id)=>{
        const response=await axios.get(`http://localhost:3001/posts/${id}`);
        return response.data;
    }
   export const MultiplePosts=({postIds})=>{
        const postQueries = useQueries({
            queries: postIds.map(id => ({
                queryKey: ["post", id],
                queryFn: ()=> fetchPost(id),
            }))
        })
       console.log(postQueries);
      return(
          <div>
              {postQueries.map((postQuery,index)=>(
                  <div key={index} className="post">
                      <h3>{postQuery?.data?.title}</h3>
                      <p>{postQuery?.data?.body}</p>
                  </div>
              ))}
          </div>
      )
    }

const useQueriesDemo = () => {
   
     const postIds=[1,7,3];
    return (
       
        <div className="container">
            <h1>Use Queries Demo Component</h1>
            <MultiplePosts postIds={postIds}/>
        </div>
    );
}
export default useQueriesDemo;