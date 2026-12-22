using ConsoleApp4;
using System;
using System.Runtime.ConstrainedExecution;

namespace ConsoleApp4
{
    internal class Program
    {
        static void Main(string[] args)
        {
            //Patient p1 = new Patient(
            //    101, "Rahul", 25, 5, 2000);

            //Patient p2 = new Patient(
            //    102, "Priya", 30, 3, 1500);

            //Patient p3 = new Patient(
            //    103, "Arjun", 45, 7, 2500);

            //p1.DisplayDetails();

            //Console.WriteLine("----------------");

            //p2.DisplayDetails();

            //Console.WriteLine("----------------");

            //p3.DisplayDetails();


            //Inventory item = new Inventory(
            //    101, "Laptop", 50);

            //item.DisplayStock();

            //Console.WriteLine("\nAdding Stock:");

            //item.AddStock(20);

            //Console.WriteLine("\nRemoving Stock:");

            //item.RemoveStock(10);

            //Console.WriteLine("\nInvalid Operations:");

            //item.AddStock(-5);

            //item.RemoveStock(100);

            //item.RemoveStock(0);

            //Console.WriteLine("\nFinal Stock:");

            //item.DisplayStock();




            // Vehicle[] vehicles =
            //{
            //     new Car("AP01", "Toyota", "Innova", 4),

            //     new Bike("AP02", "Honda", "Shine", 125),

            //     new Bus("AP03", "Tata", "Starbus", 50)
            // };

            // foreach (Vehicle vehicle in vehicles)
            // {
            //     Console.WriteLine(
            //         "Vehicle Number: " + vehicle.VehicleNumber);

            //     Console.WriteLine(
            //         "Brand: " + vehicle.Brand);

            //     Console.WriteLine(
            //         "Model: " + vehicle.Model);

            //     vehicle.Start();

            //     Console.WriteLine("----------------");
            // }




            //Shape[] shapes =
            //{
            //    new Rectangle(10, 5),

            //    new Circle(7),

            //    new Square(4)
            //};

            //foreach (Shape shape in shapes)
            //{
            //    Console.WriteLine(
            //        "Shape: " + shape.GetType().Name);

            //    Console.WriteLine(
            //        "Area: " + shape.CalculateArea());

            //    Console.WriteLine(
            //        "Perimeter: " + shape.CalculatePerimeter());

            //    Console.WriteLine("----------------");
            //}




            FileManager manager = new FileManager();

            // Create storage objects
            IFileStorage local = new LocalFileStorage();

            IFileStorage azure = new AzureFileStorage();

            IFileStorage aws = new AwsFileStorage();

            // Single file upload
            Console.WriteLine("Single File Upload:");

            manager.Upload(local, "Resume.pdf");

            // Multiple file upload
            Console.WriteLine("\nMultiple File Upload:");

            string[] files =
            {
                "Image.png",
                "Document.pdf",
                "Report.docx"
            };

            manager.Upload(azure, files);

            // AWS upload
            Console.WriteLine("\nAWS File Upload:");

            manager.Upload(aws, "Backup.zip");

            // Delete operation
            Console.WriteLine("\nDelete File:");

            local.Delete("Resume.pdf");
        }
    }
}