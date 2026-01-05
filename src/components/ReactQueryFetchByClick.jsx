import axios from "axios";
import { useQuery } from "@tanstack/react-query";

const ReactQueryFetchByClick = () => {
  const fetchPosts = () => {
    return axios.get("http://localhost:3001/posts");
  };
  const { data, isLoading, isError, error ,refetch} = useQuery({
    queryKey: ["posts"],
    queryFn: () => fetchPosts(),
    enabled: false,
  });

  return (
    <div className="container">
      <h3>React Query Fetch By Click</h3>

      {isLoading && <h2>Loading...</h2>}
      {isError && <h2>{error.message}</h2>}
      <div className="posts">
        {data?.data?.map((post) => (
          <div key={post.id} className="post">
            <h4>{post.title}</h4>
            <p>{post.body}</p>
          </div>
        ))}
      </div>
      <button onClick={refetch}>Refetch</button>
    </div>
  );
};

export default ReactQueryFetchByClick;
