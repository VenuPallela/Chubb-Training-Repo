using System;
using System.Collections.Generic;
using System.Text;

namespace C_Exercises
{
    internal static class StringExtensions
    {
        public static int WordCount(this string text)
        {
            return text.Split(' ',
                StringSplitOptions.RemoveEmptyEntries).Length;

        }
        public static string ReverseText(this string text)
        {
            return new string(text.Reverse().ToArray());
        }
        public static bool IsPalindrome(this string text)
        {
            string reversed = new string(text.Reverse().ToArray());
            return text.Equals(reversed, StringComparison.OrdinalIgnoreCase);
        }
        public static string RemoveSpaces(this string text)
        {
            return text.Replace(" ", "");
        }
    }
}
