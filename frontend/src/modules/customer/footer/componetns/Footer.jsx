import React, { useContext } from 'react'
import { AuthContext } from '../../../../context/AuthContext'
import { Link } from 'react-router-dom'
import { footerData } from '../constants/footer.constant'

const Footer = () => {

    const { user } = useContext(AuthContext)
    const { footerText } = footerData

    if (user === 'null') return <p>loading...</p>

    return (
        <footer className='bg-green-950 mb-5 py-2'>
            {user?.role === 'Customer' &&
                <ol className='flex justify-around'>
                    <li><Link to="/">{footerText?.home}</Link></li>
                    <li><Link to="/category">{footerText?.category}</Link></li>
                    <li><Link to="/cart">{footerText?.cart}</Link></li>
                    <li><Link to="/profile">{footerText?.profile}</Link></li>
                </ol>
            }
            <div className="border-t border-green-800 mt-8 pt-5 text-center">
                <p className="text-sm text-green-200">
                    © {new Date().getFullYear()} FreshMart.
                    All rights reserved.
                </p>
            </div>
        </footer>
    )
}

export default Footer