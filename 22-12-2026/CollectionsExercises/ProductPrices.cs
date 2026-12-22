
using System;
using System.Collections.Generic;

namespace CollectionsExercises
{
    internal class ProductPrices
    {
        public void Run()
        {
            Dictionary<string, int> products =
                new Dictionary<string, int>()
            {
                { "Laptop", 55000 },
                { "Mouse", 800 },
                { "Keyboard", 1500 },
                { "Monitor", 12000 },
                { "Headphones", 2500 }
            };

            products.Add("Webcam", 3000);

            products["Laptop"] = 52000;

            products.Remove("Mouse");

            Console.WriteLine("Monitor Price: " +
                products["Monitor"]);

            Console.WriteLine("Printer exists? " +
                products.ContainsKey("Printer"));

            bool added = products.TryAdd("Keyboard", 2000);

            Console.WriteLine("Keyboard added? " + added);

            if (products.TryGetValue("Printer", out int price))
            {
                Console.WriteLine("Printer Price: " + price);
            }
            else
            {
                Console.WriteLine("Printer does not exist.");
            }

            Console.WriteLine("\nProduct Details:");

            foreach (var item in products)
            {
                Console.WriteLine(item.Key + " : " + item.Value);
            }

            Console.WriteLine("Total Products: " + products.Count);
        }
    }
}
