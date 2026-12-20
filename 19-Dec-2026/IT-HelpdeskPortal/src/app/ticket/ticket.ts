import { Component, inject } from '@angular/core';
import { TicketService } from '../tickets';
import { Auth } from '../auth';
import { RouterLink } from '@angular/router';
@Component({
  imports: [RouterLink],
  selector: 'app-ticket',
  styleUrl: './ticket.css',
  templateUrl: './ticket.html',
})
export class Ticket {

  selectedPriority = 'All';

get filteredTickets() {
  if (this.selectedPriority === 'All') {
    return this.tickets;
  }

  return this.tickets.filter(
    t => t.priority === this.selectedPriority
  );
}


  auth = inject(Auth);

  TicketService = inject(TicketService);

  tickets = this.TicketService.tickets;
  updateStatus(id: number) {

  const ticket = this.tickets.find(t => t.id === id);

  if (ticket && ticket.status === 'Open') {
    ticket.status = 'Resolved';
  }

}
resolveTicket(id: number) {
  this.TicketService.updateStatus(id);
}

}