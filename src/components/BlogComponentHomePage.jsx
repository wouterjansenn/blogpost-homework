import {Link} from "react-router-dom";


function BlogComponentHomePage({blogs}){
    const blogInformation = blogs.map((blog) => {
        return (
            <article key={blog.id}>
                <h4> <Link to={`/blogpost/${blog.id}`} className="green-color-link">{blog.title}</Link>({blog.author})</h4>
                <p>{blog.comments} reacties {blog.shares} gedeeld.</p>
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