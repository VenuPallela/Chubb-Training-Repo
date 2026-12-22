using System;

namespace ConsoleApp4
{
    internal class Inventory
    {
        public int ItemId { get; set; }

        public string ItemName { get; set; }

        // Private field
        private int availableQuantity;

        // Read-only property from outside
        public int AvailableQuantity
        {
            get { return availableQuantity; }
        }

        public Inventory(int id, string name, int quantity)
        {
            ItemId = id;
            ItemName = name;

            if (quantity >= 0)
            {
                availableQuantity = quantity;
            }
            else
            {
                throw new ArgumentException(
                    "Stock cannot be negative");
            }
        }

        public void AddStock(int quantity)
        {
            if (quantity <= 0)
            {
                Console.WriteLine(
                    "Invalid quantity. Enter a positive number.");
                return;
            }

            availableQuantity += quantity;

            Console.WriteLine("Stock added successfully.");
        }

        public void RemoveStock(int quantity)
        {
            if (quantity <= 0)
            {
                Console.WriteLine(
                    "Invalid quantity. Enter a positive number.");
                return;
            }

            if (quantity > availableQuantity)
            {
                Console.WriteLine("Insufficient stock.");
                return;
            }

            availableQuantity -= quantity;

            Console.WriteLine("Stock removed successfully.");
        }

        public void DisplayStock()
        {
            Console.WriteLine("Item ID: " + ItemId);
            Console.WriteLine("Item Name: " + ItemName);
            Console.WriteLine(
                "Available Quantity: " + AvailableQuantity);
        }
    }
}