
import { Routes, Route, Link, Navigate } from "react-router-dom";
import CreateBlog from "./CreateBlog";
import Blogs from "./Blogs";
import BlogDetails from "./BlogDetails";

function App() {
  return (
    <>
      <nav style={{ display: "flex", gap: "20px", marginBottom: "20px" }}>
        <Link to="/createblog">Create Blog</Link>
        <Link to="/blogs">Blogs</Link>
      </nav>

      <Routes>
        <Route path="/createblog" element={<CreateBlog />} />
        <Route path="/blogs" element={<Blogs />} />
        <Route path="/blogs/:id" element={<BlogDetails />} />
      </Routes>
    </>
  );
}

export default App;
