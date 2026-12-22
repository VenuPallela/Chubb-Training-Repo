
using System;

namespace CollectionsExercises
{
    internal class Program
    {
        static void Main(string[] args)
        {
            Console.WriteLine("===== EXERCISE 1 =====");
            StudentNames student = new StudentNames();
            student.Run();

            Console.WriteLine("\n===== EXERCISE 2 =====");
            ProductPrices product = new ProductPrices();
            product.Run();

            Console.WriteLine("\n===== EXERCISE 3 =====");
            DepartmentManagement department = new DepartmentManagement();
            department.Run();
        }
    }
}
