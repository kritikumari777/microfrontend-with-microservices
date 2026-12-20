import { BrowserRouter as Router, Routes, Route } from "react-router-dom"
import Register from "../modules/auth/components/Register"
import ProtectedRoute from "../middleware/ProtectedRoute"
// import Navbar from "../modules/navbar/Navbar"
import Login from "../modules/auth/components/Login"
import Logout from "../modules/auth/components/Logout"
import Navbar from "../modules/auth/components/Navbar"

import Product from "../modules/ecommerce/products/components"
import Supplier from "../modules/ecommerce/supplier/components"
import Admin from "../modules/admin/components/Admin"
import Dashboard from "../modules/admin/components/Dashboard"
import Orders from "../modules/ecommerce/orders/components"
import AdminCart from "../modules/ecommerce/cart/components/AdminCart"
import AdminCategory from "../modules/ecommerce/category/components/AdminCategory"
import Users from "../modules/users/components"
import Profile from "../modules/profile/components"
import CustomerLayout from "../modules/customer/components/CustomerLayout"
import About from "../modules/customer/about/components/About"
import Contact from "../modules/customer/contact/components/Contact"
import UserProfile from "../modules/customer/profile/components/UserProfile"
import Home from "../modules/customer/components/Home"
import CustomerCart from "../modules/ecommerce/cart/components/CustomerCart"
import CustomerCategory from "../modules/ecommerce/category/components/CustomerCategory"
import CheckoutPage from "../modules/ecommerce/cart/components/CheckoutPage"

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
          <Route path='cart' element={<CustomerCart />} />
          <Route path='category' element={<CustomerCategory />} />
          <Route path='about' element={<About />} />
          <Route path='contact' element={<Contact />} />
          <Route path='checkout' element={<CheckoutPage />} />
          <Route path="logout" element={<Logout />} />
        </Route>

        {/* Admin Route */}
        <Route path="/admin-dashboard" element={
          <ProtectedRoute roles={['Admin']}>
            <Admin />
          </ProtectedRoute>
        } >
          <Route index element={<Dashboard />} />
          <Route path='categories' element={<AdminCategory />} />
          <Route path='products' element={<Product />} />
          <Route path='supplier' element={<Supplier />} />
          <Route path='cart' element={<AdminCart />} />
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