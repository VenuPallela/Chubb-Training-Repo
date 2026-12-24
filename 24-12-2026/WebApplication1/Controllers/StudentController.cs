using Microsoft.AspNetCore.Mvc;
using System.Reflection.Metadata.Ecma335;
using WebApplication1.Models;

namespace WebApplication1.Controllers
{
    public class StudentController : Controller
    {
        //public IActionResult Index()
        //{
        //    return View();
        //}

        //public IActionResult FirstName()
        //{
        //    return View();
        //}

        //public IActionResult LastName()
        //{
        //    return View();
        //}

        //public IActionResult Index()
        //{
        //    ViewData["Name"] = "Rahul";
        //    ViewData["Age"] = "22";
        //    ViewData["Course"] = "Computer Science";
        //    ViewData["Marks"] = "85";

        //    return View();
        //}


        //COLLECTION
        //public IActionResult Index()
        //{
        //    List<string> students = new List<string>()
        //    {
        //        "Rahul",
        //        "Priya",
        //        "Amit",
        //        "Sneha"
        //    };
        //    ViewData["Students"] = students;
        //    return View();
        //}


        //VIEWBAG
        //public IActionResult Index()
        //{
        //    ViewBag.Name = "Rahul";
        //    ViewBag.Age = 22;
        //    ViewBag.Course = "Computer Science";
        //    ViewBag.Marks = 85;

        //    return View();
        //}

        //public IActionResult Index()
        // {
        //     List<string> students = new List<string>()
        // {
        //     "Rahul",
        //     "Priya",
        //     "Amit",
        //     "Sneha"
        // };
        //     ViewBag.Students = students;
        //     return View();
        // }

        //public IActionResult Index()
        //{
        //    ViewData["Name"] = "Rahul";
        //    ViewBag.Course = "C#";
        //    TempData["Message"] = "Student Registered Successfully";

        //    return RedirectToAction("Details");

        //}
        //public IActionResult Details()
        //{
        //    return View();
        //}


       public IActionResult Index()
        {
            Student student = new Student
            {
                Id = 101,
                Name = "Rahul",
                Course = "C#",
                Marks = 85
            };
            return View(student);
        }
    }

}
