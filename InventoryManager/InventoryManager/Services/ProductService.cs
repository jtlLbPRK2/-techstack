using InventoryManager.Models;
using Microsoft.AspNetCore.Http.HttpResults;

namespace InventoryManager.Services
{
    public class ProductService
    {
        private readonly List<Product> _products = new List<Product>
        {
            new Product { Id = 1, Name = "Product 1", SKU = "SKU001", Category = "Category 1", Price = 10.99m, Stock = 100 },
            new Product { Id = 2, Name = "Product 2", SKU = "SKU002", Category = "Category 2", Price = 19.99m, Stock = 7 },
            new Product { Id = 3, Name = "Product 3", SKU = "SKU003", Category = "Category 1", Price = 5.99m, Stock = 200 }
        };

        public List<Product> GetAllProducts()
        {
            return _products;
        }

        public Product AddProduct(Product product)
        {
            product.Id = _products.Max(p => p.Id) + 1;
            _products.Add(product);

            return product;
        }

        public Product ChangeProduct(Product product)
        {
            var existingProduct = _products.FirstOrDefault(p => p.Id == product.Id);
            if (existingProduct == null)
                return null;

            existingProduct.Name = product.Name;
            existingProduct.SKU = product.SKU;
            existingProduct.Category = product.Category;
            existingProduct.Price = product.Price;
            existingProduct.Stock = product.Stock;

            return existingProduct;
        }

        public bool DeleteProduct(int productId)
        {
            var product = _products.FirstOrDefault(p => p.Id == productId);
            if (product == null)
                return false;

            return _products.Remove(product);
        }


    }
}