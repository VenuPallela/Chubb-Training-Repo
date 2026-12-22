using System;

namespace ConsoleApp4
{
    internal class Patient
    {
        public int PatientId { get; set; }

        public string Name { get; set; }

        private int age;

        public int Age
        {
            get { return age; }

            set
            {
                if (value >= 0 && value <= 120)
                {
                    age = value;
                }
                else
                {
                    throw new ArgumentException(
                        "Age must be between 0 and 120");
                }
            }
        }

        public int NumberOfDays { get; set; }

        public double ChargePerDay { get; set; }

        // Parameterless constructor
        public Patient()
        {
            PatientId = 0;
            Name = "Unknown";
            Age = 0;
            NumberOfDays = 0;
            ChargePerDay = 0;
        }

        // Parameterized constructor
        public Patient(int id, string name, int age,
                       int days, double charge)
        {
            PatientId = id;
            Name = name;
            Age = age;
            NumberOfDays = days;
            ChargePerDay = charge;
        }

        public double CalculateBill()
        {
            return NumberOfDays * ChargePerDay;
        }

        public void DisplayDetails()
        {
            Console.WriteLine("Patient ID: " + PatientId);
            Console.WriteLine("Name: " + Name);
            Console.WriteLine("Age: " + Age);
            Console.WriteLine("Number of Days: " + NumberOfDays);
            Console.WriteLine("Charge Per Day: " + ChargePerDay);
            Console.WriteLine("Total Bill: " + CalculateBill());
        }
    }
}