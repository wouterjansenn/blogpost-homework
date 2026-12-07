import React from 'react';
import posts from '../../constants/data.json'
import BlogComponentHomePage from "../../components/BlogComponentHomePage.jsx";

function HomePage(){
    const amountOfBlogPost = posts.length
    return(
        <>
            <div>
                <h3>Hier vind je alle blogposts, in totaal zijn dit er {amountOfBlogPost}</h3>
                <BlogComponentHomePage/>
            </div>
        </>
    )
}

export default HomePage