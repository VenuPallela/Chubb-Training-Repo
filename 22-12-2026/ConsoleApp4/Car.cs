using ConsoleApp4;
using System;

namespace ConsoleApp4
{
    internal class Car : Vehicle
    {
        public int NumberOfDoors { get; set; }

        public Car(string number, string brand,
                   string model, int doors)
            : base(number, brand, model)
        {
            NumberOfDoors = doors;
        }

        public override void Start()
        {
            Console.WriteLine("Car engine started.");
        }
    }
}