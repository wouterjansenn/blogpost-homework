import React, {useEffect} from 'react';
import axios from "axios";
import BlogComponentHomePage from "../../components/BlogComponentHomePage.jsx";


function AllBlogsPage() {
    const [blogPost, setBlogPost] = React.useState([])

    async function GetAllBlogposts() {
        try {
            const response = await axios.get('https://novi-backend-api-wgsgz.ondigitalocean.app/api/blogposts',
                {
                    headers: {
                        'novi-education-project-id': 'a727ed3a-306b-4829-b66d-b5231a75ef79'
                    }
                })
            setBlogPost(response.data)
        } catch (e) {
            console.error(e)
        }
    }

    React.useEffect(() => {GetAllBlogposts()}, []);

    return (
        <>
            <BlogComponentHomePage blogs={blogPost}/>
        </>
    )
}

export default AllBlogsPage
