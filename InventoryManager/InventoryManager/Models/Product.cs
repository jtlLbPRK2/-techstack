namespace InventoryManager.Models
{
    public class Product
    {

        //properties from product 
        public int Id { get; set; }
        public string Name { get; set; }
        public string SKU { get; set; }
        public string Category { get; set; }
        public decimal Price { get; set; }
        public int Stock { get; set; }


    }
}
