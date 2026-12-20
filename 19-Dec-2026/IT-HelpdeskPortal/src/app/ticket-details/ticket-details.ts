import { Component, inject } from '@angular/core';
import { ActivatedRoute } from '@angular/router';
import { TicketService } from '../tickets';
import { Auth } from '../auth';

@Component({
  imports: [],
  selector: 'app-ticket-details',
  styleUrl: './ticket-details.css',
  templateUrl: './ticket-details.html',
})
export class TicketDetails {
  auth=inject(Auth)
  route = inject(ActivatedRoute);
ticketService = inject(TicketService);

id = Number(this.route.snapshot.paramMap.get('id'));

ticket = this.ticketService.tickets.find(t => t.id === this.id);


  resolveTicket() {
    if (this.ticket && this.auth.role() === 'admin') {
      this.ticketService.updateStatus(this.ticket.id);
    }
  }
}