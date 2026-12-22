namespace ConsoleApp4
{
    internal interface IFileStorage
    {
        void Save(string fileName);

        void Delete(string fileName);
    }
}