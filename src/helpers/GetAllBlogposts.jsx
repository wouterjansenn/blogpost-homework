// import React from "react";
// import axios from "axios";
//
// function AllBlogposts () {
//
//     const [blogPost, setBlogPost] = React.useState([])
//
//     async function GetAllBlogposts() {
//         try {
//             const response = await axios.get('https://novi-backend-api-wgsgz.ondigitalocean.app/api/blogposts',
//                 {
//                     headers: {
//                         'novi-education-project-id': 'a727ed3a-306b-4829-b66d-b5231a75ef79'
//                     }
//                 })
//             setBlogPost(response.data)
//         } catch (e) {
//             console.error(e)
//         }
//     }
// return (
//     <button type="button" onClick={GetAllBlogposts}> haal ze op</button>
// )
// }
//
// export default AllBlogposts