import { useState } from "react";
import { addProduct } from "../services/productService";
import "../styles/AddProductModal.css";

function AddProductModal({ isOpen, onClose, onProductAdded }) {
  const [name, setName] = useState("");
  const [sku, setSku] = useState("");
  const [category, setCategory] = useState("");
  const [price, setPrice] = useState("");
  const [stock, setStock] = useState("");

  if (!isOpen) return null;

  async function handleSubmit(e) {
    e.preventDefault();

    const product = {
      name,
      sku,
      category,
      price: Number(price),
      stock: Number(stock),
    };

    try {
      await addProduct(product);

      // Formular zurücksetzen
      setName("");
      setSku("");
      setCategory("");
      setPrice("");
      setStock("");

      // App informieren
      onProductAdded();

      // Modal schließen
      onClose();
    } catch (error) {
      console.error(error);
      alert("Fehler beim Erstellen des Produkts.");
    }
  }

  return (
    <div className="modal-overlay">
      <div className="modal">

        <h2>Add Product</h2>

        <form onSubmit={handleSubmit}>

          <div className="input-group">
            <label>Name</label>
            <input
              type="text"
              placeholder="Product name"
              value={name}
              onChange={(e) => setName(e.target.value)}
              required
            />
          </div>

          <div className="input-group">
            <label>SKU</label>
            <input
              type="text"
              placeholder="SKU"
              value={sku}
              onChange={(e) => setSku(e.target.value)}
              required
            />
          </div>

          <div className="input-group">
            <label>Category</label>
            <input
              type="text"
              placeholder="Category"
              value={category}
              onChange={(e) => setCategory(e.target.value)}
              required
            />
          </div>

          <div className="input-group">
            <label>Price (€)</label>
            <input
              type="number"
              step="0.01"
              placeholder="0.00"
              value={price}
              onChange={(e) => setPrice(e.target.value)}
              required
            />
          </div>

          <div className="input-group">
            <label>Stock</label>
            <input
              type="number"
              placeholder="0"
              value={stock}
              onChange={(e) => setStock(e.target.value)}
              required
            />
          </div>

          <div className="button-group">
            <button
              type="button"
              className="cancel-button"
              onClick={onClose}
            >
              Cancel
            </button>

            <button
              type="submit"
              className="save-button"
            >
              Save Product
            </button>
          </div>

        </form>

      </div>
    </div>
  );
}

export default AddProductModal;