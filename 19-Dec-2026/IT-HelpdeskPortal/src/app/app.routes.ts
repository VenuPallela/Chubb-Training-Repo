import { Routes } from '@angular/router';
import { Home } from './home/home';
import { Admin } from './admin/admin';
import { Login } from './login/login';
import { authGuard } from './auth-guard';
import { Dashboard } from './dashboard/dashboard';
import { Ticket } from './ticket/ticket';
import { Summary } from './summary/summary';
import { adminGuard } from './admin-guard';
import { TicketDetails } from './ticket-details/ticket-details';
import { AccessDenied } from './access-denied/access-denied';
export const routes: Routes = [
    {
        path:'',
        component:Home
    },
    {
        path:'home',
        component:Home
    },
    {
        path:'admin',
        component:Admin,
        canActivate:[authGuard, adminGuard]
    },
    {
        path:'login',
        component:Login
    },
     {
        path: 'dashboard',
        component:Dashboard,
        canActivate:[authGuard],
        children:[
            {
                path:'',
                redirectTo:'ticket',
                pathMatch:'full'
            },
            {
                path:'ticket',
                component:Ticket
            },
            {
                path:'summary',
                component:Summary,
                canActivate:[adminGuard]
            },
            {
                path:'ticket-details/:id', 
                component: TicketDetails
            }
        ]
    },
    {
        path:'access-denied',
        component:AccessDenied
    },
 
    {
        path: '**',
        redirectTo: ''
    }
    
];
