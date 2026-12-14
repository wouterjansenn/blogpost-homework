import {Link} from "react-router-dom";
import DeleteButton from "./DeleteButton.jsx";
import './BlogComponentHomePage.css'

function BlogComponentHomePage({blogs, setBlogPost}) {
    const blogInformation = blogs.map((blog) => {
        return (
                <article className="blog-post-container" key={blog.id}>
                    <h4><Link to={`/blogpost/${blog.id}`}
                              className="green-color-link">{blog.title}</Link>({blog.author})</h4>
                    <p>{blog.comments} reacties {blog.shares} gedeeld.</p>
                    <DeleteButton blogs={blogs} setBlogs={setBlogPost} blog={blog}/>
                </article>
        )
    })
    return (
        <>
            {blogInformation}
        </>
    )
}

export default BlogComponentHomePage