using ConsoleApp4;
using System;

namespace ConsoleApp4
{
    internal class FileManager
    {
        // Upload single file
        public void Upload(
            IFileStorage storage, string fileName)
        {
            storage.Save(fileName);
        }

        // Upload multiple files
        public void Upload(
            IFileStorage storage, string[] fileNames)
        {
            foreach (string file in fileNames)
            {
                storage.Save(file);
            }
        }
    }
}