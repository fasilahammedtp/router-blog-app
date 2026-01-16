
import { useEffect, useState } from "react";
import { Link } from "react-router-dom";

function Blogs() {
  const [blogs, setBlogs] = useState([]);

  useEffect(() => {
    const data = JSON.parse(localStorage.getItem("blogs")) || [];
    setBlogs(data);
  }, []);

  return (
    <div>
      <h2>All Blogs</h2>

      {blogs.length === 0 ? (
        <p>No blogs yet.</p>
      ) : (
        blogs.map((blog) => (
          <div key={blog.id} style={{ border: "1px solid gray", padding: 20, marginBottom: 10 }}>
            <h3>{blog.title}</h3>
            <Link to={`/blogs/${blog.id}`}>View Details</Link>
          </div>
        ))
      )}
    </div>
  );
}

export default Blogs;
