using ConsoleApp4;
using System;

namespace ConsoleApp4
{
    internal class Bike : Vehicle
    {
        public int EngineCapacity { get; set; }

        public Bike(string number, string brand,
                    string model, int capacity)
            : base(number, brand, model)
        {
            EngineCapacity = capacity;
        }

        public override void Start()
        {
            Console.WriteLine("Bike engine started.");
        }
    }
}