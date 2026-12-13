
import { Routes } from '@angular/router';

import { Product } from './product/product';
import { ProductDetails } from './product-details/product-details';

export const routes: Routes = [

  {
    path: '',
    redirectTo: 'products',
    pathMatch: 'full'
  },

  {
    path: 'products',
    component: Product
  },

  {
    path: 'product-details/:id/:name',
    component: ProductDetails
  },

  {
    path: 'product-details/:id',
    component: ProductDetails
  },

  {
    path: 'product-details',
    component: ProductDetails
  },

  {
    path: '**',
    redirectTo: 'products'
  }

];
