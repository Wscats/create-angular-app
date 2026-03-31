/**
 * Root application module.
 * Configures imports, declarations, providers, and routing.
 */

import { NgModule } from '@angular/core';
import { BrowserModule } from '@angular/platform-browser';
import { FormsModule } from '@angular/forms';
import { RouterModule } from "@angular/router";
import { LocationStrategy, HashLocationStrategy } from '@angular/common';

import { AppComponent } from './components/app.component';
import { WeuiComponent } from './components/weui/weui.component';
import { HeaderComponent } from './components/weui/header.component';

@NgModule({
  imports: [
	BrowserModule,
	FormsModule,
	RouterModule.forRoot([
	  { path: 'weui', component: WeuiComponent },
	  { path: 'header', component: HeaderComponent },
	  { path: '**', component: WeuiComponent },
	  { path: '', redirectTo: '/weui', pathMatch: 'full' },
	]),
  ],
  declarations: [AppComponent, WeuiComponent, HeaderComponent],
  providers: [
	{ provide: LocationStrategy, useClass: HashLocationStrategy },
  ],
  bootstrap: [AppComponent],
})
export class AppModule {}