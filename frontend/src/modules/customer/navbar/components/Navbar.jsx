import React from 'react'
import { Link } from 'react-router-dom'
import Menu from '../../side-menu/components'

const Navbar = () => {
    return (
            <div className="bg-yellow-950 p-3 mb-5 flex justify-between">
                <li ><Link to="/">Home</Link> </li>
                <li><Link to="/profile">Profile</Link></li>
                <li><Link to="/cart">Cart</Link></li>
                <li><Link to="/category">Category</Link></li>
                <li><Link to="/about">About</Link></li>
                <li><Link to="/contact">Contact</Link></li>
                <Menu />
            </div>
    )
}

export default Navbar