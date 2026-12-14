import React from "react";
import {Link} from "react-router-dom";
import {dateTransformer} from "../helpers/dateTransformer.js";

function BlogPostTemplate({blogs}){

    return (
        <>
            <div className='outer-container blog-post-container'>
                <article className="inner-container blog-post-container">
                    <h1>{blogs.title} ({blogs.readTime} minuten)</h1>
                    <h2>{blogs.subtitle}</h2>
                    <p>geschreven door {blogs.author} op {dateTransformer(blogs.created)}</p>
                    <p>{blogs.readTime} minuten lezen.</p>
                    <p>{blogs.content}</p>
                    <p>{blogs.comments} reacties {blogs.shares} gedeeld.</p>
                    <p><Link to="/allblogs" className="green-color-link"> Terug naar overzicht.</Link></p>
                </article>
            </div>
        </>
    )
}

export default BlogPostTemplate