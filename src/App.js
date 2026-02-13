import { BrowserRouter, Routes, Route } from "react-router-dom";

import Navbar from "./components/Navbar";
import PersonHierarchy from "./components/PersonHierarchy";
import LibraryManagement from "./components/LibraryManagement";
import ProductCards from "./components/ProductCards";

import "./App.css";

function App() {
  return (
    <BrowserRouter>
      <Navbar />

      <div className="container p-8">
        <Routes>
          <Route path="/" element={<PersonHierarchy />} />
          <Route path="/library" element={<LibraryManagement />} />
          <Route path="/products" element={<ProductCards />} />
        </Routes>
      </div>
    </BrowserRouter>
  );
}

export default App;
