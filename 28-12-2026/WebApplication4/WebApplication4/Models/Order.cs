namespace WebApplication4.Models
{
    public class Order
    {
        public int OrderId { get; set; }
        public string CustomerName { get; set; } = "";
        public DateTime OrderDate { get; set; }
        public decimal TotalAmount { get; set; }

        public int? ProductId { get; set; }
        public Product? Product { get; set; }
    }
}