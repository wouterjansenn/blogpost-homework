import React, {useState} from 'react';
import axios from "axios";
import './DeleteButton.css'

function DeleteButton({blogs, blog, setBlogs}) {
    const [getError, toggleGetErrors] = useState(false)
    const [loading, toggleLoading] = useState(false)
    async function deletePost() {
        toggleGetErrors(false)
        toggleLoading(true)
        try {
            await axios.delete(`https://novi-backend-api-wgsgz.ondigitalocean.app/api/blogposts/${blog.id}`,
                {
                    headers: {
                        'novi-education-project-id': 'a727ed3a-306b-4829-b66d-b5231a75ef79'
                    }
                }
            )
            setBlogs(blogs.filter((post)=>
                post.id !== blog.id
            ))
        } catch (e) {
            toggleGetErrors(true)
            toggleLoading(false)
            console.error(e)
        }
        finally {
            toggleLoading(false)
        }
    }

    return (
        <>
            <button className="delete-button" type="button" onClick={deletePost}>Delete</button>
            {getError && <p className="error-message">er is iets misgegaan, probeer het later opnieuw.</p>}
            {loading && <p className="error-message">de gegevens worden opgehaald.</p>}
        </>
    )
}

export default DeleteButton