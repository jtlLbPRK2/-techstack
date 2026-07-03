using InventoryManager.Models;
using InventoryManager.Services;
using Microsoft.AspNetCore.Mvc;

namespace InventoryManager.Controllers
{
    [ApiController]
    [Route("api/[controller]")]
    public class ProductsController : ControllerBase
    {
        private readonly ProductService _productService;

        public ProductsController(ProductService productService)
        {
            _productService = productService;
        }

        [HttpGet]
        public IActionResult GetProducts()
        {
            var products = _productService.GetAllProducts();
            return Ok(products);
        }
        [HttpPost]
        public IActionResult AddProduct(Product product)
        {
            var createdProduct = _productService.AddProduct(product);


            return CreatedAtAction(
                nameof(GetProducts),
                new { id = createdProduct.Id },
                createdProduct);
        }
        [HttpPut]
        public IActionResult ChangeProduct(Product product)
        {
            var changedproduct = _productService.ChangeProduct(product);

            if (changedproduct == null)
                return NotFound();

            return Ok(changedproduct);
        }

        [HttpDelete("{id}")]
        public IActionResult DeleteProduct(int id)
        {
            var deleted = _productService.DeleteProduct(id);

            if (!deleted)
                return NotFound();

            return NoContent();
        }
        
    }
}