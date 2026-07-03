function DashboardCards({
  totalProducts,
  lowStock,
  categories,
  avgPrice,
}) {
  return (
    <section className="dashboard">
      <h2 className="section-title">Dashboard</h2>

      <div className="cards">

        <div className="card">
          <div className="icon">📦</div>
          <h2>{totalProducts}</h2>
          <p>Total Products</p>
        </div>

        <div className="card">
          <div className="icon">⚠️</div>
          <h2>{lowStock}</h2>
          <p>Low Stock</p>
        </div>

        <div className="card">
          <div className="icon">🏷️</div>
          <h2>{categories}</h2>
          <p>Categories</p>
        </div>

        <div className="card">
          <div className="icon">💰</div>
          <h2>{avgPrice} €</h2>
          <p>Average Price</p>
        </div>

      </div>
    </section>
  );
}

export default DashboardCards;