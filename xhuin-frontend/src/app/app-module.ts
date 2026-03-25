import { NgModule, provideBrowserGlobalErrorListeners } from '@angular/core';
import { BrowserModule } from '@angular/platform-browser';

import { AppRoutingModule } from './app-routing-module';
import { App } from './app';
import { Home } from './components/home/home';
import { Eventos } from './components/eventos/eventos';
import { Coaching } from './components/coaching/coaching';
import { AdminComponent } from './components/admin/admin.component'; // Apunta al nuevo nombre
import { provideHttpClient, withInterceptorsFromDi } from '@angular/common/http';
import { FormsModule } from '@angular/forms';           

@NgModule({
  declarations: [
    App,
    Home,
    Eventos,
    Coaching
  ],
  imports: [
    BrowserModule,
    AppRoutingModule,
    FormsModule,
    AdminComponent
  ],
  providers: [
    provideBrowserGlobalErrorListeners(),
     provideHttpClient(withInterceptorsFromDi())
  ],
  bootstrap: [App]
})
export class AppModule { }
