import { BrowserRouter as Router, Routes, Route } from "react-router-dom"
import Register from "../modules/auth/components/Register"
import ProtectedRoute from "../middleware/ProtectedRoute"
// import Navbar from "../modules/navbar/Navbar"
import Login from "../modules/auth/components/Login"
import Logout from "../modules/auth/components/Logout"
import Navbar from "../modules/auth/components/Navbar"

import Category from "../modules/ecommerce/category/components"
import Product from "../modules/ecommerce/products/components"
import Supplier from "../modules/ecommerce/supplier/components"
import Admin from "../modules/admin/components/Admin"
import Dashboard from "../modules/admin/components/Dashboard"
import Orders from "../modules/ecommerce/orders/components"
import Cart from "../modules/ecommerce/cart/components"
import Users from "../modules/users/components"
import Profile from "../modules/profile/components"
import CustomerLayout from "../modules/customer/components/CustomerLayout"
import FetchCartItems from "../modules/customer/ecommerce/cart/components"
import FetchCategoryList from "../modules/customer/ecommerce/category/components"
import About from "../modules/customer/about/components/About"
import Contact from "../modules/customer/contact/components/Contact"
import UserProfile from "../modules/customer/profile/components/UserProfile"
import Home from "../modules/customer/components/Home"


const Root = () => {
  return (
    <Router>
      {/* Auth navebar */}
      <Navbar/>
      <Routes>
        {/* Public routes */}
        <Route path="/register" element={<Register />} />
        <Route path="/login" element={<Login />} />

        {/* customer route */}
        <Route path="/" element={
          <ProtectedRoute roles={['Customer']}>
            <CustomerLayout />
          </ProtectedRoute>
        } >
          <Route index element={<Home />} />
          <Route path='profile' element={<UserProfile />} />
          <Route path='cart' element={<FetchCartItems />} />
          <Route path='category' element={<FetchCategoryList />} />
          <Route path='about' element={<About />} />
          <Route path='contact' element={<Contact />} />
          <Route path="logout" element={<Logout />} />
        </Route>

        {/* Admin Route */}
        <Route path="/admin-dashboard" element={
          <ProtectedRoute roles={['Admin']}>
            <Admin />
          </ProtectedRoute>
        } >
          <Route index element={<Dashboard />} />
          <Route path='categories' element={<Category />} />
          <Route path='products' element={<Product />} />
          <Route path='supplier' element={<Supplier />} />
          <Route path='cart' element={<Cart />} />
          <Route path='orders' element={<Orders />} />
          <Route path='users' element={<Users />} />
          <Route path='profile' element={<Profile />} />
          <Route path="logout" element={<Logout />} />
        </Route>
      </Routes>
    </Router>
  )
}

export default Root