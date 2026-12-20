import { Component, inject } from '@angular/core';
import { TicketService } from '../tickets';
import { RouterLink } from '@angular/router';


@Component({
  imports: [RouterLink],
  selector: 'app-summary',
  styleUrl: './summary.css',
  templateUrl: './summary.html',
})
export class Summary {
  ticketService= inject(TicketService);
  tickets=this.ticketService.tickets;
  total=this.tickets.length;
  open=this.tickets.filter(t=>t.status==='Open').length;
  resolved=this.tickets.filter(t=>t.status==='Resolved').length;
}
