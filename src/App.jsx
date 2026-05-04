import { useState } from "react";
import Post from "./components/Post";
import "./App.css";

function App() {
  const [posts, setPosts] = useState([
    { name: "shani ravinski", content: "This is my first post" },
    { name: "michal levi", content: "This is my second post" },
    { name: "yael cohen", content: "This is my third post" },
  ]);

  const [showForm, setShowForm] = useState(false);

  const [newPost, setNewPost] = useState({
    name: "",
    content: "",
  });

  const printPosts = () => {
    console.log(posts);
  };

  const updatePost = (index, newContent) => {
    const updatedPosts = [...posts];
    updatedPosts[index].content = newContent;
    setPosts(updatedPosts);
  };

  const deletePost = (index) => {
    const updatedPosts = posts.filter((post, i) => i !== index);
    setPosts(updatedPosts);
  };

  const handleInputChange = (event) => {
    const { name, value } = event.target;

    setNewPost({
      ...newPost,
      [name]: value,
    });
  };

  const handleSubmit = (event) => {
    event.preventDefault();

    setPosts([...posts, newPost]);

    setNewPost({
      name: "",
      content: "",
    });

    setShowForm(false);
  };

  const handleCancel = () => {
    setShowForm(false);

    setNewPost({
      name: "",
      content: "",
    });
  };

  return (
    <>
      <button onClick={printPosts}>Print Posts</button>

      <button onClick={() => setShowForm(true)}>Add Post</button>

      {showForm && (
        <form onSubmit={handleSubmit}>
          <input
            type="text"
            name="name"
            value={newPost.name}
            onChange={handleInputChange}
            placeholder="Enter name"
          />

          <input
            type="text"
            name="content"
            value={newPost.content}
            onChange={handleInputChange}
            placeholder="Enter content"
          />

          <button type="submit">Submit</button>

          <button type="button" onClick={handleCancel}>
            Cancel
          </button>
        </form>
      )}

      {posts.map((post, index) => (
        <Post
          key={index}
          name={post.name}
          content={post.content}
          onSave={(newContent) => updatePost(index, newContent)}
          onDelete={() => deletePost(index)}
        />
      ))}
    </>
  );
}

export default App;