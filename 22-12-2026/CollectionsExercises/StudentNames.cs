
using System;
using System.Collections.Generic;

namespace CollectionsExercises
{
    internal class StudentNames
    {
        public void Run()
        {
            List<string> students = new List<string>()
            {
                "Rahul", "Priya", "Arjun", "Sneha", "Kiran"
            };

            students.Add("Vikram");
            students.Add("Pooja");

            students.Insert(2, "Amit");

            students.Remove("Arjun");

            int index = students.IndexOf("Priya");

            if (index != -1)
            {
                students[index] = "Anjali";
            }

            Console.WriteLine("Is Sneha present? " +
                students.Contains("Sneha"));

            students.Sort();

            Console.WriteLine("\nStudent Names:");

            foreach (string student in students)
            {
                Console.WriteLine(student);
            }

            Console.WriteLine("Total Students: " + students.Count);
        }
    }
}
