import { Component, inject } from '@angular/core';
import { Auth } from '../auth';
import { TicketService } from '../tickets';
import { RouterLink, RouterOutlet } from '@angular/router';
@Component({
  imports: [RouterOutlet, RouterLink],
  selector: 'app-dashboard',
  styleUrl: './dashboard.css',
  templateUrl: './dashboard.html',
})
export class Dashboard {
  auth = inject(Auth);
ticketService = inject(TicketService);

tickets = this.ticketService.tickets;

resolveTicket(id: number) {
  this.ticketService.updateStatus(id);
}
}
