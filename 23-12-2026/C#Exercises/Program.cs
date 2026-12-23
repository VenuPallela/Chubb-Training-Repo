
//Exercise-1

//using C_Exercises;
//using Microsoft.VisualBasic;
//List<Product> products = new List<Product>()
//{
//    new Product{Id=101,Name="Laptop",Category="Electronics",Price=55000,Quantity=10},
//    new Product{Id=102,Name="Mouse",Category="Accessories",Price=800,Quantity=20},
//    new Product{Id=103,Name="Keyboard",Category="Accessories",Price=1500,Quantity=15},
//    new Product{Id=104,Name="Monitor",Category="Electronics",Price=12000,Quantity=5},
//    new Product{Id=105,Name="Webcam",Category="Accessories",Price=300,Quantity=3},
//    new Product{Id=106,Name="Tablet",Category="Electronics",Price=25000,Quantity=8}

//};

//var filteredProducts = products.Where(p => p.Price > 5000);
//foreach (var p in filteredProducts)
//{
//    Console.WriteLine(p.Name);
//}


//var ProductNames = products.Select(p=>p.Name);
//foreach (var p in ProductNames)
//{
//    Console.WriteLine(p);
//}

//var descendingPrices = products.OrderByDescending(p=>p.Price);
//foreach (var p in descendingPrices)
//{
//    Console.WriteLine($"{p.Name}-{p.Price}");
//}

//var top3Products = products.OrderByDescending(p =>p.Price).Take(3);
//foreach(var p in top3Products)
//{
//    Console.WriteLine($"{p.Name}-{p.Price}");
//}

//var categoryWiseGrouping = products.GroupBy(p => p.Category);

//var avgProductPrice = products.Average(p => p.Price);
//Console.WriteLine(avgProductPrice);

//var totalInventoryValue = products.Sum(p => p.Price*p.Quantity);
//Console.WriteLine(totalInventoryValue);

//var quantityBelow5 = products.Where(p => p.Quantity < 5);
//foreach(var p in quantityBelow5)
//{
//    Console.WriteLine($"{p.Name}-Quantity:{p.Quantity}");
//}



//Exercise-2
//using System;

//class Program
//{
//    public delegate double DeliveryCharge(double distance);

//    public static double Standard(double distance)
//    {
//        return distance * 10;
//    }

//    public static double Express(double distance)
//    {
//        return distance * 20;
//    }

//    public static double Premium(double distance)
//    {
//        return distance * 30;
//    }

//    public static double CalculateDelivery(double distance, DeliveryCharge charge)
//    {
//        return charge(distance);
//    }

//    static void Main()
//    {
//        double distance = 25;

//        Console.WriteLine("Using Methods:");

//        Console.WriteLine("Standard: " + CalculateDelivery(distance, Standard));
//        Console.WriteLine("Express: " + CalculateDelivery(distance, Express));
//        Console.WriteLine("Premium: " + CalculateDelivery(distance, Premium));

//        Console.WriteLine("\nUsing Lambda Expressions:");

//        DeliveryCharge standard = d => d * 10;
//        DeliveryCharge express = d => d * 20;
//        DeliveryCharge premium = d => d * 30;

//        Console.WriteLine("Standard: " + CalculateDelivery(distance, standard));
//        Console.WriteLine("Express: " + CalculateDelivery(distance, express));
//        Console.WriteLine("Premium: " + CalculateDelivery(distance, premium));
//    }



//Exercise 3

//using C_Exercises;

//class Program
//{

//    public static void SendAlert()
//    {
//        Console.WriteLine("Temperature exceeded 40");


//        }

//    public static void LogTemperature()
//    {
//        Console.WriteLine("Logging the details...");

//    }
//    static void Main()
//    {

//    TemperatureSensor temp = new TemperatureSensor();
//        temp.TemperatureExceeded += SendAlert;
//        temp.TemperatureExceeded += LogTemperature;

//        temp.UpdateTemperature(30);
//        temp.UpdateTemperature(38);
//        temp.UpdateTemperature(42);
//        temp.UpdateTemperature(45);


//        temp.TemperatureExceeded -= SendAlert;

//        temp.UpdateTemperature(50);

//    }

//}


//Exercise-4

//using C_Exercises;

//List< Student> students= new List<Student>()
//        {
//            new Student{StudentId=101, Name="Rahul",CourseId=1},
//            new Student{StudentId=102, Name="Priya",CourseId=2},
//            new Student{StudentId=103, Name="Amit",CourseId=1},
//            new Student{StudentId=104, Name="Sneha",CourseId=3},
//            new Student{StudentId=105, Name="Kiran",CourseId=5}

//        };


//List<Course> courses = new List<Course>()
// {
//     new Course{CourseId=1,CourseName="C#"},
//     new Course{CourseId=2,CourseName="Angular"},
//     new Course{CourseId=3,CourseName="SQL"},
//     new Course{CourseId=4,CourseName="Python"}
// };

//var innerJoin = from s in students
//                join c in courses
//                on s.CourseId equals c.CourseId
//                select new
//                {
//                    s.Name,
//                    c.CourseName
//                };

//foreach (var item in innerJoin)
//{
//    Console.WriteLine($"{item.Name}-{item.CourseName}");

//}

//var leftJoin = from s in students
//                join c in courses
//                on s.CourseId equals c.CourseId
//                into studentCourses
//                from sc in studentCourses.DefaultIfEmpty()
//                select new
//                {
//                    s.Name,
//                    CourseName = sc == null ? "Not Assigned" : sc.CourseName
//                };

//foreach (var item in leftJoin)
//{
//    Console.WriteLine($"{item.Name} - {item.CourseName}");
//}


//var groupedStudents = from s in students
//                      group s by s.CourseId into studentGroup
//                      select new
//                      {
//                          CourseId = studentGroup.Key,
//                          StudentCount = studentGroup.Count()
//                      };

//foreach (var item in groupedStudents)
//{
//    Console.WriteLine($"Course ID: {item.CourseId}, Student Count: {item.StudentCount}");
//}



//Exercise -5

//using System;
//using C_Exercises;

//class Program
//{
//    static void Main()
//    {
//        string text = "Welcome to c sharp";
//        string word = "madam";

//        Console.WriteLine("Original Text: " + text);
//        Console.WriteLine("Word Count:" + text.WordCount());
//        Console.WriteLine("Reverse Text:" + text.ReverseText());
//        Console.WriteLine("Is Palindrome: " + word.IsPalindrome());
//        Console.WriteLine("Remove Spaces: " + text.RemoveSpaces());
//    }

//}



//Exercise-6

//using System;
//using System.Collections.Generic;
//using C_Exercises;

//class Program
//{
//    static void Main()
//    {
//        List<SupportTicket> tickets = new List<SupportTicket>()
//        {
//            new SupportTicket{TicketId=101, Description="Server Down",Priority=1,Status="Open"},
//            new SupportTicket{TicketId=102,Description="Login Issue",Priority=2,Status="Open"},
//            new SupportTicket{TicketId=103,Description="Page Loading Slowly",Priority=4,Status="Open"},
//            new SupportTicket{TicketId=104, Description="UI Alignment", Priority=4,Status="Open"},
//            new SupportTicket{TicketId=105, Description="Email Notification", Priority=5,Status="Pending"}
//        };

//        foreach(var ticket in tickets)
//        {
//            string classification = ticket.Priority switch
//            {
//                1 => "Critical",
//                2 => "High",
//                3 => "Medium",
//                4 => "Low",
//                _ => "Invalid"
//            };
//            Console.WriteLine($"Ticket ID: {ticket.TicketId},Priority:{classification}");
//        }

//        foreach(var ticket in tickets)
//        {
//            if(ticket is { Priority:1, Status: "Open" })
//            {
//                Console.WriteLine($"{ ticket.TicketId}-{ ticket.Description}");
//            }
//        }

//        SupportTicket? missingTicket = null;
//        if (missingTicket is null)
//        {
//            Console.WriteLine("Ticket not found");
//        }
//        else
//        {
//            Console.WriteLine(missingTicket.Description);
//        }
//    }
//}


//Exercise -7

using C_Exercises;

Product product = new Product();
Console.WriteLine("Available Stock:" + product.AvailableStock);
try
{
    Console.Write("Enter quantity to purchase");
    int quantity = Convert.ToInt32(Console.ReadLine());
    if (quantity <= 0)
    {
        throw new ArgumentException("Quantity must be greater than zero."); 
    }

    if (quantity > product.AvailableStock)
    {
        throw new InsufficientStockException("Insufficient Stock available");
    }
    product.AvailableStock -= quantity;

    Console.WriteLine("Order placed successfully");
    Console.WriteLine("Remaining Stock: " + product.AvailableStock);
}
catch (FormatException)
{
    Console.WriteLine("Invalid input. enter numeric value");
}
catch (ArgumentException ex)
{
    Console.WriteLine("Invalid Quantity:" + ex.Message);
}
catch (InsufficientStockException ex)
{
    Console.WriteLine("Order Failed:" + ex.Message);
}
finally
{
    Console.WriteLine("order processing completed");
}