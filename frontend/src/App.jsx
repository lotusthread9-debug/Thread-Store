import { BrowserRouter, Routes, Route } from "react-router-dom"

import Navbar from "./components/Navbar"
import Hero from "./sections/Hero"
import Categories from "./sections/Categories"
import Products from "./sections/Products"
import About from "./sections/About"
import WhyChooseUs from "./sections/WhyChooseUs"
import Reviews from "./sections/Reviews"
import WhatsAppCTA from "./sections/WhatsAppCTA"
import WhatsAppButton from "./components/WhatsAppButton"
import Footer from "./components/Footer"

import AdminLogin from "./admin/AdminLogin"
import AdminDashboard from "./admin/AdminDashboard"
import AdminCategories from "./admin/AdminCategories"
import AdminProducts from "./admin/AdminProducts"
import AdminReviews from "./admin/AdminReviews"

const CustomerWebsite = () => {
  return (
    <div>
      <Navbar />

      <main>
        <Hero />
        <Categories />
        <Products />
        <About />
        <WhyChooseUs />
        <Reviews />
        <WhatsAppCTA />
      </main>

      <Footer />
      <WhatsAppButton />
    </div>
  )
}

function App() {
  return (
    <BrowserRouter>
      <Routes>

        {/* Customer Website */}
        <Route
          path="/"
          element={<CustomerWebsite />}
        />

        {/* Admin */}
        <Route
          path="/admin/login"
          element={<AdminLogin />}
        />

        <Route
          path="/admin/dashboard"
          element={<AdminDashboard />}
        />
        <Route
          path="/admin/categories"
          element={<AdminCategories />}
        />
        <Route
          path="/admin/products"
          element={<AdminProducts />}
        />
        <Route
          path="/admin/reviews"
          element={<AdminReviews />}
        />

      </Routes>
    </BrowserRouter>
  )
}

export default App