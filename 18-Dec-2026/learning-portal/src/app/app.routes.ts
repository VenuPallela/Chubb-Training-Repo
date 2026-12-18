import { Routes } from '@angular/router';
import { Home } from './home/home';
import { Courses } from './courses/courses';
import { All } from './courses/all/all';
import { Development } from './courses/development/development';
import { Cloud } from './courses/cloud/cloud';
import { Database } from './courses/database/database';
import { Login } from './login/login';
import { Dashboard } from './dashboard/dashboard';
import { authGuard } from './auth-guard';
import { Profile } from './profile/profile';
import { Progress } from './progress/progress';

export const routes: Routes = [
  { path: '',
    component: Home 
  },
  {
    path:'login',
    component:Login
  },
  {
  path: 'dashboard',
  component: Dashboard,
  canActivate: [authGuard],
  children:[
    {
      path:'',
      redirectTo:'profile',
      pathMatch:'full'
    },
    {
      path:'profile',
      component:Profile
    },
    {
      path:'progress',
      component:Progress
    }
  ]
  },
  {
    path: 'courses',
    component: Courses,
    children:[
      {
        path:'',
        redirectTo:'all',
        pathMatch:'full'
      },
      {
        path:'all',
        component:All
      },
      {
        path:'development',
        component:Development
      },
      {
        path:'cloud',
        component:Cloud
      },
      {
        path:'database',
        component:Database
      }
    ]
  }
];