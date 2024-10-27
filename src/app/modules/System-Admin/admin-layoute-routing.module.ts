import { NgModule } from '@angular/core';
import { RouterModule, Routes } from '@angular/router';
import { AdminLayouteComponent } from './admin-layoute.component';
import { CompaniesComponent } from './components/Companies-Module/companies.component';

const routes: Routes = [
  { path: 'companies', component: CompaniesComponent },

  // {
  //   path: '',
  //   component: AdminLayouteComponent,
  //   children: [
  //     { path: '', redirectTo: 'companies', pathMatch: 'full' },
  //     { path: 'companies', component: CompaniesComponent },
  //   ],
  // },
  // { path: '**', redirectTo: 'layout', pathMatch: 'full' },
  { path: '**', redirectTo: 'companies', pathMatch: 'full' },
];

@NgModule({
  imports: [RouterModule.forChild(routes)],
  exports: [RouterModule],
})
export class AdminLayouteRoutingModule {}
