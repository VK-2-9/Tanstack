import { useMutation, useQuery, useQueryClient } from "@tanstack/react-query";
import { useState } from "react";
import axios from "axios";
const API_URL = "http://localhost:3001/posts";

const fetchPosts = async () => {
  const response = await axios.get(API_URL);
  return response.data;
};
//ad post function
const addPost = async (newPost) => {
  const response = await axios.post(API_URL, newPost);
  return response.data;
};
//delete post function
const deletePost= async(postId)=>{
    await axios.delete(`${API_URL}/${postId}`);
}
//update post function
const updatePost=async(updatedPost)=>{
    const response= await axios.put(`${API_URL}/${updatedPost.id}`,updatedPost);
    return response.data;
}

const Home = () => {
    const qc=useQueryClient()
  const { data: posts } = useQuery({
    queryKey: ["posts"],
    queryFn: fetchPosts,
  });
  const [newPostTitle, setNewPostTitle] = useState("");
  const [newPostBody, setNewPostBody] = useState("");
  const [editPost, setEditPost] = useState(null);

  //add post mutation
  const createMutation=useMutation({
    mutationFn:addPost,
    onSuccess:(newData)=>{
        console.log("Post created successfully:",newData);
        qc.invalidateQueries({queryKey:["posts"]})
    }
  })
  const handleAdd = async () => {
    const newPost = {
      title: newPostTitle,
      body: newPostBody,
    };
     createMutation.mutate(newPost);
     setNewPostBody("")
        setNewPostTitle("")
  };

  //delete post mutation
  const deleteMutation=useMutation({
    mutationFn:deletePost,
    onSuccess:(newData)=>{
        qc.invalidateQueries({queryKey:["posts"]})
    }
  })

  const handleDelete=(postId)=>{
            deleteMutation.mutate(postId);
    }
  //update post mutation
  const updateMutation=useMutation({
    mutationFn:updatePost,
    onSuccess:(newData)=>{
        console.log("Post updated successfully:",newData);
        qc.invalidateQueries({queryKey:["posts"]})
    }
  })
  const handleUpdate=(post)=>{
       
        updateMutation.mutate(post);
  }
  return (
    <div className="container">
      <h3>Create Read Update Delete</h3>

      <div className="main-form">
        <input
          type="text"
          placeholder="Title"
          value={newPostTitle}
          onChange={(e) => setNewPostTitle(e.target.value)}
        />
        <br />
        <input
          type="text"
          placeholder="Body"
          value={newPostBody}
          onChange={(e) => setNewPostBody(e.target.value)}
        ></input>
        <br />
        <button type="submit" onClick={handleAdd}>Create Post</button>
      </div>
      <div>
        {posts?.map((post, index) => (
           
          <div key={post.id} className="post">
            {editPost?.id === post.id ? (
              <form className="edit-form"
                onSubmit={(e) => {
                  e.preventDefault();
                  handleUpdate(editPost);
                  setEditPost(null);
                }}
              >
                <input
                  type="text"
                  placeholder="Title"
                  value={editPost.title}
                  onChange={(e) => setEditPost({ ...editPost, title: e.target.value })}
                />
                <br />
                <input
                  type="text"
                  placeholder="Body"
                  value={editPost.body}
                  onChange={(e) => setEditPost({ ...editPost, body: e.target.value })}
                />
                <br />
                <button type="submit">Update Post</button>
                <button type="button" onClick={() => setEditPost(null)}>Cancel</button>
              </form>
            ) : (
              <div className="post-content">
                <h4>
                  {index + 1}. {post.title}
                </h4>
                <p>{post.body}</p>
                <div className="actions">
                  <button className="edit" onClick={() => setEditPost(post)}>Edit</button>
              <button className="delete" onClick={() => handleDelete(post.id)}>Delete</button>
            </div>
            </div>
            )}
          </div>
        ))}
      </div>
    </div>
  );
};

export default Home;
