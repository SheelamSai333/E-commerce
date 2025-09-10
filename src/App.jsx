import { BrowserRouter, Routes, Route } from "react-router-dom";
import LoginPage from "./components/LoginPage";
import HomePage from "./components/HomePage";
import Header from "./components/Header";
import Cart from "./components/Cart";
import Logout from "./components/Logout";
import PageNotFound from "./components/PageNotFound";
import Footer from "./components/Footer";
import CartProvider from "./components/contexts/cartContext";
import './App.css';

function App() {
  return (
    <div className="flex flex-col min-h-screen">
      <CartProvider>
        <BrowserRouter>        
          <Routes>
            <Route path="/" element={<LoginPage />} />
            <Route path="/home" element={<><Header /><HomePage /></>} />
            <Route path="/cart" element={<><Header /><Cart /></>} />
            <Route path="/logout" element={<><Header /><Logout /></>} />
            <Route path="*" element={<PageNotFound />} />
          </Routes>
        {/* <Footer />   */}
      </BrowserRouter>
      </CartProvider>
    </div>
  );
}

export default App;
