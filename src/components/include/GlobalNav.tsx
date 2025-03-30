import { Link } from 'react-router-dom'

const GlobalNav = () => {
    return (
        <nav>
            <ul>
                <li>
                    <Link to="/">Home</Link>
                </li>
                <li>
                    <Link to="/about">About</Link>
                </li>
                <li>
                    <Link to="/blog">Blog</Link>
                </li>
                <li>
                    <Link to="/work">Work</Link>
                </li>
            </ul>
        </nav>
    )
}

export default GlobalNav
