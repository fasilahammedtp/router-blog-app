
import { useEffect, useState } from "react";
import { useParams, Link } from "react-router-dom";

function BlogDetails() {
  const { id } = useParams();
  const [blog, setBlog] = useState(null);

  useEffect(() => {
    const blogs = JSON.parse(localStorage.getItem("blogs")) || [];
    const found = blogs.find((b) => String(b.id) === String(id));
    setBlog(found);
  }, [id]);

  if (!blog) return <h3>Blog not found 😅</h3>;

  return (
    <div>
      <h2>Blog Details</h2>
      <h3>{blog.title}</h3>
      <p>{blog.body}</p>

      <Link to="/blogs">⬅ Back to Blogs</Link>
    </div>
  );
}

export default BlogDetails;
