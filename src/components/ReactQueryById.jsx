import { useQuery } from "@tanstack/react-query";
import { useParams } from "react-router-dom";
import axios from "axios";

const fetchPostById=(id)=>{
    return axios.get(`http://localhost:3001/posts/${id}`)
}
const ReactQueryById=()=>{
    const {postId}=useParams()
    console.log(postId)
    const {data}=useQuery({
        queryKey:["post",postId],
        queryFn:()=>fetchPostById(postId)
    })
    console.log(data)
    return(
        <div className="container">
            <h3>React Query By Id</h3>
            <h4>{data?.data?.title}</h4>
            <p>{data?.data?.body}</p>
        </div>
    )
}

export default ReactQueryById;