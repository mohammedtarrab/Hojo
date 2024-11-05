import { NgModule } from '@angular/core';
import { RouterModule, Routes } from '@angular/router';
import { availableRoutes, breadcrumb } from 'src/app/core/constants/routes';
import { LayoutComponent } from './root/layout.component';
// layout/
const routes: Routes = [
  {
    path: '',
    component: LayoutComponent,
    data: { breadcrumb: '' },
    children: [
      {
        path: '',
        loadChildren: () =>
          import('./../System-Admin/admin-layoute.module').then(
            (m) => m.AdminLayouteModule
          ),
      },
    ],
  },
  { path: '**', redirectTo: '', pathMatch: 'full' },
];
@NgModule({
  imports: [RouterModule.forChild(routes)],
  exports: [RouterModule],
})
export class LayoutRoutingModule {}
