using System;

namespace ConsoleApp4
{
    internal class Vehicle
    {
        public string VehicleNumber { get; set; }

        public string Brand { get; set; }

        public string Model { get; set; }

        public Vehicle(string number, string brand, string model)
        {
            VehicleNumber = number;
            Brand = brand;
            Model = model;
        }

        public virtual void Start()
        {
            Console.WriteLine("Vehicle started.");
        }
    }
}