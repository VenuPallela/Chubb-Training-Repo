using System;
using System.Collections.Generic;
using System.Runtime.CompilerServices;
using System.Text;

namespace ConsoleApp5
{
    internal static class StringExtensions
    {
        public static int WordCount(this string value)
        {
            return value.Split(' ',
                StringSplitOptions.RemoveEmptyEntries).Length;
        }
    }
}
