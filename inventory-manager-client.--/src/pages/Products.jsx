import ProductTable from "../components/ProductTable";
import "../styles/Products.css";

function Products({
    products,
    searchTerm,
    setSearchTerm,
    selectedCategory,
    setSelectedCategory,
    categoryList,
    onAddProduct,
    onDeleteProduct,
    onEditProduct
}) {

    return (

        <div className="products-page">

            <h1 className="page-title">
                Product Management
            </h1>

            <p className="page-subtitle">
                Manage all products in your inventory.
            </p>

            <ProductTable
                products={products}
                searchTerm={searchTerm}
                setSearchTerm={setSearchTerm}
                selectedCategory={selectedCategory}
                setSelectedCategory={setSelectedCategory}
                categoryList={categoryList}
                onAddProduct={onAddProduct}
                onDeleteProduct={onDeleteProduct}
                onEditProduct={onEditProduct}
                onEditProduct={() => {}}
            />

        </div>

    );

}

export default Products;