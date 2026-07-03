import { useState, useEffect } from "react";
import { Routes, Route } from "react-router-dom";

import {
  getProducts,
  deleteProduct,
} from "./services/productService";

import Header from "./components/Header";
import DashboardCards from "./components/DashboardCards";
import ProductTable from "./components/ProductTable";
import AddProductModal from "./components/AddProductModal";

import Products from "./pages/Products";

import "./App.css";

function App() {
  const [products, setProducts] = useState([]);
  const [searchTerm, setSearchTerm] = useState("");
  const [selectedCategory, setSelectedCategory] = useState("All");
  const [showModal, setShowModal] = useState(false);

  useEffect(() => {
    loadProducts();
  }, []);

  async function loadProducts() {
    const data = await getProducts();
    setProducts(data);
  }

  // ======================
  // Dashboard KPIs
  // ======================

  const totalProducts = products.length;

  const lowStock = products.filter((p) => p.stock < 10).length;

  const categories = new Set(products.map((p) => p.category)).size;

  const avgPrice =
    products.length > 0
      ? (
          products.reduce((sum, p) => sum + p.price, 0) /
          products.length
        ).toFixed(2)
      : 0;

  // ======================
  // Kategorien
  // ======================

  const categoryList = [
    "All",
    ...new Set(products.map((p) => p.category)),
  ];

  // ======================
  // Filter
  // ======================

  const filteredProducts = products.filter((p) => {
    const matchesSearch =
      p.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
      p.sku.toLowerCase().includes(searchTerm.toLowerCase());

    const matchesCategory =
      selectedCategory === "All" ||
      p.category === selectedCategory;

    return matchesSearch && matchesCategory;
  });

  // ======================
  // Add Product
  // ======================

  function handleAddProduct() {
    setShowModal(true);
  }

  // ======================
  // Delete Product
  // ======================

  async function handleDeleteProduct(id) {
    const confirmDelete = window.confirm(
      "Möchtest du dieses Produkt wirklich löschen?"
    );

    if (!confirmDelete) return;

    try {
      await deleteProduct(id);
      await loadProducts();
    } catch (error) {
      alert(error.message);
    }
  }

  return (
    <>
      <Header />

      <Routes>

        {/* Dashboard */}
        <Route
          path="/"
          element={
            <main>

              <DashboardCards
                totalProducts={totalProducts}
                lowStock={lowStock}
                categories={categories}
                avgPrice={avgPrice}
              />

              <ProductTable
                products={filteredProducts}
                searchTerm={searchTerm}
                setSearchTerm={setSearchTerm}
                selectedCategory={selectedCategory}
                setSelectedCategory={setSelectedCategory}
                categoryList={categoryList}
                onAddProduct={handleAddProduct}
                onDeleteProduct={handleDeleteProduct}
                onEditProduct={() => {}}
              />

            </main>
          }
        />

        {/* Products */}
        <Route
          path="/products"
          element={
            <Products
              products={filteredProducts}
              searchTerm={searchTerm}
              setSearchTerm={setSearchTerm}
              selectedCategory={selectedCategory}
              setSelectedCategory={setSelectedCategory}
              categoryList={categoryList}
              onAddProduct={handleAddProduct}
              onDeleteProduct={handleDeleteProduct}
              onEditProduct={() => {}}
            />
          }
        />

      </Routes>

      <AddProductModal
        isOpen={showModal}
        onClose={() => setShowModal(false)}
        onProductAdded={async () => {
          await loadProducts();
          setShowModal(false);
        }}
      />
    </>
  );
}

export default App;