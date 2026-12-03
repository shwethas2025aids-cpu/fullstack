
import { Routes, Route } from 'react-router-dom'

import Navbar from './components/ui/Navbar'
import Task from './pages/Task'
import Home from './pages/Home'
import About from './pages/About'
import Service from './pages/Service'
import Contact from './pages/Contact'
import Products from './pages/Products'
import ProductDetails from './pages/ProductDetails'
import Register from './hooks/Register'
import Login from './pages/Login'
import AIChat from './pages/AIChat';

const App = () => {

    return (
        <>
            <Navbar />

            <Routes>

                <Route path="/" element={<Home />} />

                <Route path="/about" element={<About />} />

                <Route path="/service" element={<Service />} />

                <Route path="/contact" element={<Contact />} />

                <Route path="/products" element={<Products />} />

                <Route
                    path="/productDetails/:id"
                    element={<ProductDetails />}
                />

                <Route path="/tasks" element={<Task />} />

                {/* Authentication Routes */}
                <Route path="/register" element={<Register />} />

                <Route path="/login" element={<Login />} />

                <Route path="/ai-chat" element={<AIChat />} />

            </Routes>
        </>
    )
}

export default App
