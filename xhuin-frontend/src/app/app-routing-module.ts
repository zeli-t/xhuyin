import { NgModule } from '@angular/core';
import { RouterModule, Routes } from '@angular/router';
import { Home } from './components/home/home';
import { Eventos } from './components/eventos/eventos';
import { Coaching } from './components/coaching/coaching';
import { AdminComponent } from './components/admin/admin.component';

const routes: Routes = [
  { path: 'home', component: Home },
  { path: 'eventos', component:Eventos},
  { path: 'coaching', component:Coaching},
  { path: 'admin', component:AdminComponent},
  { path: '', redirectTo: '/home', pathMatch: 'full' }
];

@NgModule({
  imports: [RouterModule.forRoot(routes)],
  exports: [RouterModule]
})
export class AppRoutingModule { }
