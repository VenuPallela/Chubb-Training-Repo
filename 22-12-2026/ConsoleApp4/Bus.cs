using ConsoleApp4;
using System;

namespace ConsoleApp4
{
    internal class Bus : Vehicle
    {
        public int SeatingCapacity { get; set; }

        public Bus(string number, string brand,
                   string model, int capacity)
            : base(number, brand, model)
        {
            SeatingCapacity = capacity;
        }

        public override void Start()
        {
            Console.WriteLine("Bus engine started.");
        }
    }
}