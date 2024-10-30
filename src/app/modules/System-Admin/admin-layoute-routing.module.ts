import { NgModule } from '@angular/core';
import { RouterModule, Routes } from '@angular/router';
import { AdminLayouteComponent } from './admin-layoute.component';
import { CompaniesComponent } from './components/Companies-Module/companies.component';
const routes: Routes = [
  {
    path: '',
    component: AdminLayouteComponent,
    children: [{ path: 'companies', component: CompaniesComponent }],
  },
  { path: '**', redirectTo: '', pathMatch: 'full' },
];

@NgModule({
  imports: [RouterModule.forChild(routes)],
  exports: [RouterModule],
})
export class AdminLayouteRoutingModule {}
