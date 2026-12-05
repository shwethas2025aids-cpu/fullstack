
import { Link } from 'react-router-dom'

const Navbar = () => {
    return (
        <nav className="flex flex-wrap gap-5 p-4 bg-blue-500 text-white">

            <Link to="/">Home</Link>

            <Link to="/tasks">Tasks</Link>

            <Link to="/about">About</Link>

            <Link to="/service">Service</Link>

            <Link to="/contact">Contact</Link>

            <Link to="/products">Products</Link>

            <Link to="/productDetails/1">Product Details</Link>

            <Link to="/login">Login</Link>

            <Link to="/register">Register</Link>

            <Link to="/ai-chat">AI Chat</Link>

            <Link to="/chat">Chat</Link>

        </nav>
    )
}

export default Navbar
