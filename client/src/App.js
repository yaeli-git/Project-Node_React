import './index.css';
import { BrowserRouter as Router, Routes, Route } from "react-router-dom"
import HomePage from "./pages/HomePage";
import AdminDashboardPage from "./pages/AdminDashboardPage"
import LoginPage from "./pages/LoginPage"
import NotFoundPage from "./pages/NotFoundPage"
import ProductDetailsPage from "./pages/ProductDetailsPage"
import ProductsPage from "./pages/ProductsPage"
import RegisterPage from "./pages/RegisterPage"
import ShoppingCartPage from "./pages/ShoppingCartPage"
import { Provider } from 'react-redux';
import { store } from './redux/store';


function App() {

  return (
    <div>
      <Provider store={store}>
        <Router>
          <Routes>
            <Route path="/" element={<HomePage />} />
            <Route path="/AdminDashboardPage" element={<AdminDashboardPage />} />
            <Route path="/HomePage" element={<HomePage />} />
            <Route path="/LoginPage" element={<LoginPage />} />
            <Route path="/NotFoundPage" element={<NotFoundPage />} />
            <Route path="/ProductDetailsPage" element={<ProductDetailsPage />} />
            <Route path="/ProductsPage/:category" element={<ProductsPage />} />
            <Route path="/RegisterPage" element={<RegisterPage />} />
            <Route path="/ShoppingCartPage" element={<ShoppingCartPage />} />
          </Routes>
        </Router>
      </Provider>

    </div>
  );
}

export default App;
