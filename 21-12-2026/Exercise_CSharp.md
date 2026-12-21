### Program.cs 



using ConsoleApp1;



public class Program

{ public static void Main()

&#x20;   {

&#x20;       //Employee emp = new Employee();



&#x20;       //emp.ID = 8761;  

&#x20;       //emp.Name="Rohit";

&#x20;       //emp.Department = "IT";

&#x20;       //emp.Salary = 68000;

&#x20;       //emp.DisplayDetails();





&#x20;       //Calculator cal=new Calculator();

&#x20;       //cal.num1 = 10;

&#x20;       //cal.num2 = 5;

&#x20;       //cal.Add();

&#x20;       //cal.Subtract();

&#x20;       //cal.Multiply();

&#x20;       //cal.divide();

&#x20;       //cal.DisplayResults();





&#x20;       //Student  s1=new Student();

&#x20;       //Student s2 = new Student();



&#x20;       //s1.StudentId = 101;

&#x20;       //s1.Name = "Rohit";

&#x20;       //s1.Marks1 = 85;

&#x20;       //s1.Marks2 = 90;

&#x20;       //s1.Marks3 = 95;



&#x20;       //s2.StudentId = 102;

&#x20;       //s2.Name = "Ramesh";

&#x20;       //s2.Marks1 = 75;

&#x20;       //s2.Marks2 = 80;

&#x20;       //s2.Marks3 = 85;



&#x20;       //s1.DisplayDetails();

&#x20;       //s1.CalculateTotal();

&#x20;       //s1.CalculateAverage();



&#x20;       //s2.DisplayDetails();

&#x20;       //s2.CalculateTotal();

&#x20;       //s2.CalculateAverage();



&#x20;       //Rectangle rec1=new Rectangle();

&#x20;       //Rectangle rec2 = new Rectangle();

&#x20;       

&#x20;       //rec1.Length = 10;

&#x20;       //rec1.Width = 5;



&#x20;       //rec2.Length = 8;

&#x20;       //rec2.Width = 4;



&#x20;       //rec1.CalculateArea();

&#x20;       //rec2.CalculateArea();

&#x20;       //rec1.CalculatePerimeter();

&#x20;       //rec2.CalculatePerimeter();



&#x20;       //rec1.DisplayDetails();

&#x20;       //rec2.DisplayDetails();





&#x20;       //Vehicle v1=new Vehicle();

&#x20;       //Vehicle v2 = new Vehicle();



&#x20;       //v1.RegistrationNumber = "ABC123";

&#x20;       //v1.Brand = "Toyota";

&#x20;       //v1.Model = "Camry";

&#x20;       //v1.Speed = 100;



&#x20;       //v2.RegistrationNumber = "XYZ789";

&#x20;       //v2.Brand = "Honda";

&#x20;       //v2.Model = "Civic";

&#x20;       //v2.Speed = 90;





&#x20;       //v1.Accelerate(20);

&#x20;       //v2.Accelerate(40);



&#x20;       //v1.Brake(30);

&#x20;       //v2.Brake(50);

&#x20;       //v1.DisplayDetails();

&#x20;       //v2.DisplayDetails();







&#x20;       //Book b1 = new Book();

&#x20;       //Book b2 = new Book();

&#x20;       //Book b3 = new Book();



&#x20;       //b1.BookId = 1;

&#x20;       //b1.Title = "The Great Gatsby";

&#x20;       //b1.Author = "F. Scott Fitzgerald";

&#x20;       //b1.IsAvailable = "Yes";



&#x20;       //b2.BookId = 2;

&#x20;       //b2.Title = "To Kill a Mockingbird";

&#x20;       //b2.Author = "Harper Lee";

&#x20;       //b2.IsAvailable = "Yes";



&#x20;       //b3.BookId = 3;

&#x20;       //b3.Title = "1984";

&#x20;       //b3.Author = "George Orwell";

&#x20;       //b3.IsAvailable = "Yes"; 



&#x20;       //b1.BorrowBook();

&#x20;       //b2.BorrowBook();

&#x20;       //b3.BorrowBook();



&#x20;       //b1.ReturnBook();

&#x20;       //b2.ReturnBook();

&#x20;       //b3.ReturnBook();



&#x20;       //b1.DisplayDetails();

&#x20;       //b2.DisplayDetails();

&#x20;       //b3.DisplayDetails();





&#x20;       HotelRoom h1= new HotelRoom();

&#x20;       HotelRoom h2 = new HotelRoom();



&#x20;       h1.RoomNumber = 101;

&#x20;       h1.RoomType = "Deluxe";

&#x20;       h1.PricePerNight = 150;

&#x20;       h1.isOccupied = false;



&#x20;       h2.RoomNumber = 102;

&#x20;       h2.RoomType = "Standard";

&#x20;       h2.PricePerNight = 100;

&#x20;       h2.isOccupied = false;



&#x20;       h1.CheckIn();

&#x20;       h2.CheckIn();



&#x20;       h1.CalculateBill(3);

&#x20;       h2.CalculateBill(2);



&#x20;       h1.CheckOut();

&#x20;       h2.CheckOut();







&#x20;   }

}





### 

### Employee.cs



using System;

using System.Collections.Generic;

using System.Text;



namespace ConsoleApp1

{

&#x20;   internal class Employee

&#x20;   {

&#x20;       public int ID { get; set; }



&#x20;       public string Name { get; set; }



&#x20;       public string Department { get; set; }



&#x20;       public int Salary { get; set; }



&#x20;       public void DisplayDetails()

&#x20;       {

&#x20;           Console.WriteLine($"ID: {ID}");

&#x20;           Console.WriteLine($"Name: {Name}");

&#x20;           Console.WriteLine($"Department: {Department}");

&#x20;           Console.WriteLine($"Salary: {Salary}");

&#x20;       }

&#x20;   }

}





### Calculator.cs

using System;

using System.Collections.Generic;

using System.Text;



namespace ConsoleApp1

{

&#x20;   internal class Calculator

&#x20;   {

&#x20;       public int num1 { get; set; }



&#x20;       public int num2 { get; set; }



&#x20;       public int Add()

&#x20;       {

&#x20;           return num1 + num2;

&#x20;       }



&#x20;       public int Subtract()

&#x20;       {

&#x20;           return num1 - num2;

&#x20;       }



&#x20;       public int Multiply()

&#x20;       {

&#x20;           return num1 \* num2;

&#x20;       }



&#x20;       public int divide()

&#x20;       {

&#x20;           if (num2 != 0)

&#x20;           {

&#x20;               return num1 / num2;

&#x20;           }

&#x20;           else

&#x20;           {

&#x20;               throw new DivideByZeroException("Cannot divide by zero.");

&#x20;           }

&#x20;       }



&#x20;       public void DisplayResults()

&#x20;       {

&#x20;           Console.WriteLine($"Addition: {Add()}");

&#x20;           Console.WriteLine($"Subtraction: {Subtract()}");

&#x20;           Console.WriteLine($"Multiplication: {Multiply()}");

&#x20;           try

&#x20;           {

&#x20;               Console.WriteLine($"Division: {divide()}");

&#x20;           }

&#x20;           catch (DivideByZeroException ex)

&#x20;           {

&#x20;               Console.WriteLine(ex.Message);

&#x20;           }

&#x20;       }

&#x20;   }

}





### Student.cs



using System;

using System.Collections.Generic;

using System.Text;



namespace ConsoleApp1

{

&#x20;   internal class Student

&#x20;   {

&#x20;       public int StudentId { get; set; }



&#x20;       public string Name { get; set; }



&#x20;       public int Marks1 { get; set; }



&#x20;       public int Marks2 { get; set; }



&#x20;       public int Marks3 { get; set; }



&#x20;       public void CalculateTotal()

&#x20;       {

&#x20;           int total = Marks1 + Marks2 + Marks3;

&#x20;           Console.WriteLine($"Total Marks: {total}");

&#x20;       }



&#x20;       public void CalculateAverage()

&#x20;       {

&#x20;           double average = (Marks1 + Marks2 + Marks3) / 3.0;

&#x20;           Console.WriteLine($"Average Marks: {average}");

&#x20;       }



&#x20;       public void DisplayDetails()

&#x20;       {

&#x20;           Console.WriteLine($"Student ID: {StudentId}");

&#x20;           Console.WriteLine($"Name: {Name}");

&#x20;           Console.WriteLine($"Marks 1: {Marks1}");

&#x20;           Console.WriteLine($"Marks 2: {Marks2}");

&#x20;           Console.WriteLine($"Marks 3: {Marks3}");

&#x20;       }

&#x20;   }

}





### Rectangle.cs

using System;

using System.Collections.Generic;

using System.Text;



namespace ConsoleApp1

{

&#x20;   internal class Rectangle

&#x20;   {

&#x20;       public int Length { get; set; }



&#x20;       public int Width { get; set; }



&#x20;       public int CalculateArea()

&#x20;       {

&#x20;           return Length \* Width;

&#x20;       }



&#x20;       public int CalculatePerimeter()

&#x20;       {

&#x20;           return 2 \* (Length + Width);

&#x20;       }



&#x20;       public void DisplayDetails()

&#x20;       {

&#x20;           Console.WriteLine($"Length: {Length}");

&#x20;           Console.WriteLine($"Width: {Width}");

&#x20;           Console.WriteLine($"Area: {CalculateArea()}");

&#x20;           Console.WriteLine($"Perimeter: {CalculatePerimeter()}");

&#x20;       }

&#x20;   }

}







### Vehicle.cs



using System;

using System.Collections.Generic;

using System.Text;



namespace ConsoleApp1

{

&#x20;   internal class Vehicle

&#x20;   {

&#x20;       public string RegistrationNumber { get; set; }



&#x20;       public string Brand { get; set; }



&#x20;       public string Model { get; set; }



&#x20;       public int Speed { get; set; }



&#x20;       public void Accelerate(int value)

&#x20;       {

&#x20;           Speed += value;

&#x20;           Console.WriteLine($"Vehicle accelerated. Current speed: {Speed} km/h");

&#x20;       }



&#x20;       public void Brake(int value)

&#x20;       {

&#x20;           Speed -= value;

&#x20;           if (Speed < 0)

&#x20;           {

&#x20;               Speed = 0;

&#x20;           }

&#x20;           Console.WriteLine($"Vehicle slowed down. Current speed: {Speed} km/h");

&#x20;       }



&#x20;       public void DisplayDetails()

&#x20;       {

&#x20;           Console.WriteLine($"Registration Number: {RegistrationNumber}");

&#x20;           Console.WriteLine($"Brand: {Brand}");

&#x20;           Console.WriteLine($"Model: {Model}");

&#x20;           Console.WriteLine($"Current Speed: {Speed} km/h");

&#x20;       }

&#x20;   }

}





### Book.cs



using System;

using System.Collections.Generic;

using System.Text;



namespace ConsoleApp1

{

&#x20;   internal class Book

&#x20;   {

&#x20;       public int BookId { get; set; }



&#x20;       public string Title { get; set; }



&#x20;       public string Author { get; set; }



&#x20;       public string IsAvailable { get; set; } 



&#x20;       public void BorrowBook()

&#x20;       {

&#x20;           if (IsAvailable == "Yes")

&#x20;           {

&#x20;               IsAvailable = "No";

&#x20;               Console.WriteLine($"Book '{Title}' has been borrowed.");

&#x20;           }

&#x20;           else

&#x20;           {

&#x20;               Console.WriteLine($"Book '{Title}' is not available for borrowing.");

&#x20;           }

&#x20;       }



&#x20;       public void ReturnBook()

&#x20;       {

&#x20;           if (IsAvailable == "No")

&#x20;           {

&#x20;               IsAvailable = "Yes";

&#x20;               Console.WriteLine($"Book '{Title}' has been returned.");

&#x20;           }

&#x20;           else

&#x20;           {

&#x20;               Console.WriteLine($"Book '{Title}' was not borrowed.");

&#x20;           }

&#x20;       }



&#x20;       public void DisplayDetails()

&#x20;       {

&#x20;           Console.WriteLine($"Book ID: {BookId}");

&#x20;           Console.WriteLine($"Title: {Title}");

&#x20;           Console.WriteLine($"Author: {Author}");

&#x20;           Console.WriteLine($"Availability: {IsAvailable}");

&#x20;       }

&#x20;   }

}





### HotelRoom.cs

using System;

using System.Collections.Generic;

using System.Text;



namespace ConsoleApp1

{

&#x20;   internal class HotelRoom

&#x20;   {

&#x20;       public int RoomNumber { get; set; }



&#x20;       public string RoomType { get; set; }



&#x20;       public int PricePerNight { get; set; }



&#x20;       public bool isOccupied { get; set; }



&#x20;       public void CheckIn()

&#x20;       {

&#x20;           if (!isOccupied)

&#x20;           {

&#x20;               isOccupied = true;

&#x20;               Console.WriteLine($"Room {RoomNumber} has been checked in.");

&#x20;           }

&#x20;           else

&#x20;           {

&#x20;               Console.WriteLine($"Room {RoomNumber} is already occupied.");

&#x20;           }

&#x20;       }



&#x20;       public void CheckOut()

&#x20;       {

&#x20;           if (isOccupied)

&#x20;           {

&#x20;               isOccupied = false;

&#x20;               Console.WriteLine($"Room {RoomNumber} has been checked out.");

&#x20;           }

&#x20;           else

&#x20;           {

&#x20;               Console.WriteLine($"Room {RoomNumber} is not occupied.");

&#x20;           }

&#x20;       }



&#x20;       public void CalculateBill(int nights)

&#x20;       {

&#x20;           int totalBill = PricePerNight \* nights;

&#x20;           Console.WriteLine($"Total bill for {nights} nights in room {RoomNumber}: ${totalBill}");

&#x20;       }



&#x20;       public void DisplayDetails()

&#x20;       {

&#x20;           Console.WriteLine($"Room Number: {RoomNumber}");

&#x20;           Console.WriteLine($"Room Type: {RoomType}");

&#x20;           Console.WriteLine($"Price Per Night: ${PricePerNight}");

&#x20;           Console.WriteLine($"Occupied: {(isOccupied ? "Yes" : "No")}");

&#x20;       }

&#x20;   }

}









