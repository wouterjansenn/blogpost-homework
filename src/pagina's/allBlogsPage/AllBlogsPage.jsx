import React, {useEffect, useState} from 'react';
import axios from "axios";
import BlogComponentHomePage from "../../components/BlogComponentHomePage.jsx";
import './AllBlogsPage.css'

function AllBlogsPage() {
    const [blogPost, setBlogPost] = React.useState([])
    const [getError, toggleGetErrors] = useState(false)
    const [loading, toggleLoading] = useState(false)

    async function GetAllBlogposts() {
        toggleGetErrors(false)
        toggleLoading(true)
        try {
            const response = await axios.get('https://novi-backend-api-wgsgz.ondigitalocean.app/api/blogposts',
                {
                    headers: {
                        'novi-education-project-id': 'a727ed3a-306b-4829-b66d-b5231a75ef79'
                    }
                })
            setBlogPost(response.data)
        } catch (e) {
            toggleGetErrors(true)
            toggleLoading(false)
            console.error(e)
        } finally {
            toggleLoading(false)
        }
    }

    React.useEffect(() => {
        GetAllBlogposts()
    }, []);

    return (
        <>
            <main className='homepage-background-color outer-container'>
                <div className="all-blogs inner-container">
                    <h1>lees hier alle blog post</h1>
                    <BlogComponentHomePage blogs={blogPost} setBlogPost={setBlogPost}/>
                </div>
                {getError && <p className="error-message">er is iets misgegaan, probeer het later opnieuw.</p>}
                {loading && <p className="error-message">de gegevens worden opgehaald.</p>}
            </main>
        </>
    )
}

export default AllBlogsPage
