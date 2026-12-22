
using System;
using System.Collections.Generic;

namespace CollectionsExercises
{
    internal class DepartmentManagement
    {
        public void Run()
        {
            Dictionary<string, List<string>> departments =
                new Dictionary<string, List<string>>()
            {
                { "IT", new List<string> { "Rahul", "Priya", "Arjun" } },
                { "HR", new List<string> { "Sneha", "Kiran" } },
                { "Finance", new List<string> { "Amit", "Neha" } }
            };

            departments["IT"].Add("Vikram");

            departments["HR"].Remove("Kiran");

            departments.Add("Marketing",
                new List<string> { "Ravi", "Pooja" });

            Console.WriteLine("IT Employees:");

            foreach (string employee in departments["IT"])
            {
                Console.WriteLine(employee);
            }

            Console.WriteLine("\nDepartment Employee Counts:");

            foreach (var department in departments)
            {
                Console.WriteLine(
                    department.Key + " : " + department.Value.Count);
            }

            Console.WriteLine("\nAll Department Details:");

            foreach (var department in departments)
            {
                Console.WriteLine("\n" + department.Key);

                foreach (string employee in department.Value)
                {
                    Console.WriteLine(employee);
                }
            }
        }
    }
}
