using System;
using System.Collections.Generic;
using System.Text;

namespace C_Exercises
{
    internal class SupportTicket
    {
        public int TicketId { get; set; }
        public string Description { get; set; } = string.Empty;
        public int Priority { get; set; }
        public string Status { get; set; } = string.Empty;
    }
}
