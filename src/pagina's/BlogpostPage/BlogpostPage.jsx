import React from 'react';
import {useParams} from "react-router-dom";
import posts from '../../constants/data.json'
import {dateTransformer} from "../../helpers/dateTransformer.js";

function BlogpostPage(){
    const {id} = useParams()
    const selectedPost = posts.find((post) => {
        return post.id === Number(id);
    });
    return(
        <>
            <div>
                <h4>{selectedPost.title} ({selectedPost.readTime})</h4>
                <h5>{selectedPost.subtitle}</h5>
                <p>geschreven door {selectedPost.author} op {dateTransformer(selectedPost.created)}</p>
                <p>{selectedPost.content}</p>
                <p>{selectedPost.comments} reacties {selectedPost.shares} gedeeld.</p>
            </div>
        </>
    )
}

export default BlogpostPage