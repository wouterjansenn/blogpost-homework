import {NavLink} from 'react-router-dom'
import './Navigation.css'
import logo from '../assets/logo-black.png'

function Navigation() {
    return (
        <header className="outer-container header-background-color">

            <div className="inner-container inner-container-nav">
                <div className="image-wrapper">
                    <img src={logo} alt="Logo"/>
                </div>
                <nav>
                    <ul>
                        <li><NavLink className={({isActive}) => isActive ? 'active-menu-link' : 'default-menu-link'}
                                     to="/">Home</NavLink></li>
                        <li><NavLink className={({isActive}) => isActive ? 'active-menu-link' : 'default-menu-link'}
                                     to="/allblogs">All blogpost</NavLink></li>
                        <li><NavLink className={({isActive}) => isActive ? 'active-menu-link' : 'default-menu-link'}
                                     to="/newblogpost">Nieuwe post maken</NavLink></li>
                    </ul>
                </nav>
            </div>
        </header>
    )
}

export default Navigation