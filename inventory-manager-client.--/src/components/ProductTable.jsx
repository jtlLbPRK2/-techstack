function ProductTable({
  products,
  searchTerm,
  setSearchTerm,
  selectedCategory,
  setSelectedCategory,
  categoryList,
  onAddProduct,
  onDeleteProduct,
  onEditProduct,
}) {
  return (
    <section className="table-section">

      <h2 className="section-title">Products</h2>

      <div className="toolbar">

        <input
          type="text"
          className="search-input"
          placeholder="Search products..."
          value={searchTerm}
          onChange={(e) => setSearchTerm(e.target.value)}
        />

        <select
          className="category-select"
          value={selectedCategory}
          onChange={(e) => setSelectedCategory(e.target.value)}
        >
          {categoryList.map((category) => (
            <option key={category} value={category}>
              {category}
            </option>
          ))}
        </select>

        <button
          className="add-button"
          onClick={onAddProduct}
        >
          + Add Product
        </button>

      </div>

      <table className="table">

        <thead>

          <tr>
            <th>Name</th>
            <th>SKU</th>
            <th>Category 🏷️</th>
            <th>Price 💰</th>
            <th>Stock 📦</th>
            <th>Actions</th>
          </tr>

        </thead>

        <tbody>

          {products.length === 0 ? (
            <tr>
              <td
                colSpan="6"
                style={{ textAlign: "center", padding: "30px" }}
              >
                No products found.
              </td>
            </tr>
          ) : (
            products.map((product) => (
              <tr key={product.id}>

                <td>{product.name}</td>

                <td>{product.sku}</td>

                <td>{product.category}</td>

                <td>{product.price} €</td>

                <td>{product.stock}</td>

                <td>

                  <div className="action-buttons">

                    <button
                      className="edit-button"
                      onClick={() => onEditProduct(product)}
                    >
                      ✏️ Edit
                    </button>

                    <button
                      className="delete-button"
                      onClick={() => onDeleteProduct(product.id)}
                    >
                      🗑 Delete
                    </button>

                  </div>

                </td>

              </tr>
            ))
          )}

        </tbody>

      </table>

    </section>
  );
}

export default ProductTable;