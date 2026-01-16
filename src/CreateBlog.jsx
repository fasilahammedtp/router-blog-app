
import { useState } from "react";
import { useNavigate } from "react-router-dom";

function CreateBlog() {
  const [title, setTitle] = useState("");
  const [body, setBody] = useState("");

  const navigate = useNavigate();

  const handleSubmit = (e) => {
    e.preventDefault();

    const newBlog = {
      id: Date.now(),
      title,
      body,
    };

    const oldBlogs = JSON.parse(localStorage.getItem("blogs")) || [];
    const updatedBlogs = [...oldBlogs, newBlog];

    localStorage.setItem("blogs", JSON.stringify(updatedBlogs));

    navigate("/blogs");
  };

  return (
    <div>
      <h2>Create Blog</h2>

      <form onSubmit={handleSubmit}>
        <input
          type="text"
          placeholder="Enter blog title"
          value={title}
          onChange={(e) => setTitle(e.target.value)}
        />
        <br /><br />

        <textarea
          placeholder="Enter blog body"
          value={body}
          onChange={(e) => setBody(e.target.value)}
        />
        <br /><br />

        <button type="submit">Add Blog</button>
      </form>
    </div>
  );
}

export default CreateBlog;
