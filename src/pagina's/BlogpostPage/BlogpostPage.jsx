import React, {useState} from 'react';
import {useParams} from "react-router-dom";
import './BlogPostPage.css'
import axios from "axios";
import BlogPostTemplate from "../../components/BlogPostTemplate.jsx";

function BlogPostPage(){
    const {id} = useParams()
    const [blogPost, setBlogPost] = React.useState({})
    const [error, toggleError] = useState(false)

async function getBlogPost(){
    try {
        const response = await axios.get(`https://novi-backend-api-wgsgz.ondigitalocean.app/api/blogposts/${id}`,
            {
                headers: {
                    'novi-education-project-id': 'a727ed3a-306b-4829-b66d-b5231a75ef79'
                }
                })
        setBlogPost(response.data)
        {toggleError(false)}
    }
    catch (e){
        console.error(e)
        {toggleError(true)}
    }
}
    React.useEffect(() => {getBlogPost()}, [id])

return(
    <>
        {error && <p>er is iets misgegaan, probeer het nog eens.</p>}
        {blogPost?.id &&
    <BlogPostTemplate blogs={blogPost}/>}
    </>
)
}


export default BlogPostPage