import { Routes } from '@angular/router';
import { Home } from './home/home';
import { Inventory } from './inventory/inventory';
import { Customers } from './customers/customers';
import { Employees } from './employees/employees';

export const routes: Routes = [
  { path: '', component: Home },
  { path: 'inventory', component: Inventory },
  { path: 'customers', component: Customers },
  { path: 'employees', component: Employees },
  { path: '**', redirectTo: '' }
];
