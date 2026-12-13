import React from 'react'
import { Link } from 'react-router-dom'

const Navbar = () => {
    return (
        <ol className="bg-yellow-950 py-3 mb-5 flex justify-around gap-20">
            <li><Link to="/admin-dashboard">Dashboard</Link></li>
            <li><Link to="/logout">Logout</Link></li>
        </ol>
    )
}

export default Navbar