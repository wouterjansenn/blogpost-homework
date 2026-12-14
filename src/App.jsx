import './App.css'
import {Routes, Route} from 'react-router-dom';
import AllBlogsPage from "./pagina's/allBlogsPage/AllBlogsPage.jsx";
import NotFound from "./pagina's/NotFound/NotFound.jsx";
import HomePage from "./pagina's/Homepage/HomePage.jsx";
import BlogpostPage from "./pagina's/BlogpostPage/BlogpostPage.jsx";
import Navigation from "./components/Navigation.jsx";
import NewBlogPost from "./pagina's/NewBlogPost/NewBlogPost.jsx";

function App() {
    return (
        <>
            <Navigation/>
            <Routes>
                <Route path="/" element={<HomePage/>}/>
                <Route path="/allblogs" element={<AllBlogsPage/>}/>
                <Route path="/blogpost/:id" element={<BlogpostPage/>}/>
                <Route path="/newblogpost" element={<NewBlogPost/>}/>
                <Route path="*" element={<NotFound/>}/>
            </Routes>
            </>
            )
            }

export default App
