using System;
using System.Collections.Generic;
using System.ComponentModel;
using System.Text;

namespace C_Exercises
{
    internal class TemperatureSensor
    {
        public int Temperature { get; set; }

        public event Action? TemperatureExceeded;

        public void UpdateTemperature(int temperature)
        {
            Temperature = temperature;
            Console.WriteLine($"Temperature :{ Temperature}");

            if (Temperature > 40)
            {
                TemperatureExceeded?.Invoke();
            }

        }
    }
}
      

       
        

    