import React from 'react'
import { Link } from 'react-router-dom'
import { sideMenuData } from '../constants/sidemenu.constant'

const SideMenu = () => {
    const {menuText} = sideMenuData
    return (
        <div className='absolute top-10 right-0 h-80 w-40 bg-neutral-50 shadow-amber-200 z-20'>
            <h5 className='text-green-300 py-2'>Fresh Fruits</h5>
            <ol className='space-y-2'>
                <li><Link to='/'>{menuText.home}</Link></li>
                <li><Link to='/cart'>{menuText.cart}</Link></li>
                <li><Link to='/category'>{menuText.category}</Link></li>
                <li><Link to='/about'>{menuText.about}</Link></li>
                <li><Link to='/contact'>{menuText.contact}</Link></li>
                <li><Link to='/profile'>{menuText.profile}</Link></li>
                <li><Link to='/logout'>{menuText.logout}</Link></li>

            </ol>
        </div>
    )
}

export default SideMenu