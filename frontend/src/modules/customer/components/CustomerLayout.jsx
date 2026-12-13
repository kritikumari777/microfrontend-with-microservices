import React from 'react'
import Footer from '../footer/componetns/Footer'
import { Outlet } from 'react-router-dom'
import Navbar from '../navbar/components/Navbar'
import FooterNavbar from '../footer-navbar/components/FooterNavbar'

const CustomerLayout = () => {
  return (
    <div className='flex flex-col min-h-screen'>
        <Navbar/>
        <main className='flex-1 w-full'><Outlet/></main>
        <FooterNavbar/>
        <Footer/>
    </div>
  )
}

export default CustomerLayout