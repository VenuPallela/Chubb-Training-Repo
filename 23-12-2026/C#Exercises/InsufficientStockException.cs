using System;
using System.Collections.Generic;
using System.Text;

namespace C_Exercises
{
    internal class InsufficientStockException : Exception
    {
        public InsufficientStockException(string message) : base(message)
        {
        }
    }
}
