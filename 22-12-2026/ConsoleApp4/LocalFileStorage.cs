using ConsoleApp4;
using System;

namespace ConsoleApp4
{
    internal class LocalFileStorage : IFileStorage
    {
        public void Save(string fileName)
        {
            Console.WriteLine(
                fileName + " saved in Local Storage.");
        }

        public void Delete(string fileName)
        {
            Console.WriteLine(
                fileName + " deleted from Local Storage.");
        }
    }
}