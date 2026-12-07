import posts from '../constants/data.json'
import { Link } from 'react-router-dom'


function BlogComponentHomePage(){
    const postInformation = posts.map((post) => {
        return (
            <article key={post.id}>
                <h4> <Link to={`/blogpost/${post.id}`}>{post.title}</Link>({post.author})</h4>
                <p>{post.comments} reacties {post.shares} gedeeld.</p>
            </article>
        )
    })
    return (
    <>
        {postInformation}
    </>
    )
}

export default BlogComponentHomePage