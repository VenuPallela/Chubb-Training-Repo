
import { Injectable } from '@angular/core';

@Injectable({
  providedIn: 'root'
})
export class TicketService {

  tickets = [
    {
      id: 101,
      issue: 'Laptop not working',
      department: 'IT',
      priority: 'High',
      status: 'Resolved'
    },
    {
      id: 102,
      issue: 'Unable to access email',
      department: 'IT',
      priority: 'Medium',
      status: 'Open'
    },
    {
      id: 103,
      issue: 'Salary not credited',
      department: 'Finance',
      priority: 'High',
      status: 'Open'
    },
    {
      id: 104,
      issue: 'Incorrect tax deduction',
      department: 'Finance',
      priority: 'Low',
      status: 'Resolved'
    },
    {
      id: 105,
      issue: 'Leave balance mismatch',
      department: 'HR',
      priority: 'Medium',
      status: 'Open'
    },
    {
      id: 106,
      issue: 'Employee ID card issue',
      department: 'HR',
      priority: 'Low',
      status: 'Resolved'
    }
    
  ];
   updateStatus(id: number) {
    const ticket = this.tickets.find(t => t.id === id);

    if (ticket && ticket.status === 'Open') {
      ticket.status = 'Resolved';
    }
  }

}
