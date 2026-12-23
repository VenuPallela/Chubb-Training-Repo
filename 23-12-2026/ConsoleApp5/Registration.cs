using System;
using System.Collections.Generic;
using System.Text;

namespace ConsoleApp5
{
    internal class Registration
    {
        private Dictionary<string, HashSet<string>> courses =
            new Dictionary<string, HashSet<string>>()
            {
                {
                    "C#",
                    new HashSet<string>
                    {
                        "Rahul","Priya","Amit"
                    }
                },
                {
                    "Angular",
                    new HashSet<string>()
                    {
                        "Priya","Sneha","Rahul"
                    }
                },
                {
                    "SQL",
                    new HashSet<string>()
                    {
                        "Amit","Kiran","Sneha"
                    }
                }
            };


        public void RegisterPaticipant(string courseName, string participantName)
        {
            if (courses.ContainsKey(courseName))
            {
                bool added = courses[courseName].Add(participantName);
                if (added)
                {
                    Console.WriteLine(participantName + " registered Successfully in " + courseName);
                }
                else
                {
                    Console.WriteLine(participantName + " is already registered in " + courseName);
                }
            }
            else
            {
                Console.WriteLine("course not found");
            }
        }

        public void RemoveParticipant(string courseName, string participantName)
        {
            if (courses.ContainsKey(courseName))
            {
                if (courses[courseName].Remove(participantName))
                {
                    Console.WriteLine("Participant removed successfully!");
                }
                else
                {
                    Console.WriteLine("Participant not found!");
                }
            }
            else
            {
                Console.WriteLine("Course not found!");
            }
        }

        public void DisplayUniqueParticipants()
        {
            HashSet<string> uniqueParticipants = new HashSet<string>();

            foreach (var course in courses)
            {
                foreach (string participant in course.Value)
                {
                    uniqueParticipants.Add(participant);
                }
            }

            Console.WriteLine("All Unique Participants:");

            foreach (string participant in uniqueParticipants)
            {
                Console.WriteLine(participant);
            }
        }


        public void DisplayCommonParticipants()
        {
            Console.WriteLine("Participants attending both C# and Angular:");

            foreach (string participant in courses["C#"])
            {
                if (courses["Angular"].Contains(participant))
                {
                    Console.WriteLine(participant);
                }
            }
        }


        public void DisplayParticipantsInAllCourses()
        {
            Console.WriteLine("Participants attending all three courses:");

            foreach (string participant in courses["C#"])
            {
                if (courses["Angular"].Contains(participant) &&
                    courses["SQL"].Contains(participant))
                {
                    Console.WriteLine(participant);
                }
            }
        }


        public void DisplayCourseCounts()
        {
            foreach (var course in courses)
            {
                Console.WriteLine(course.Key + " : " + course.Value.Count);
            }
        }


        public void DisplayTotalUniqueParticipants()
        {
            HashSet<string> uniqueParticipants = new HashSet<string>();

            foreach (var course in courses)
            {
                foreach (string participant in course.Value)
                {
                    uniqueParticipants.Add(participant);
                }
            }

            Console.WriteLine("Total Unique Participants: " + uniqueParticipants.Count);
        }
    }
}
