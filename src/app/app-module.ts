import { NgModule, provideBrowserGlobalErrorListeners } from '@angular/core';
import { BrowserModule } from '@angular/platform-browser';

import { App } from './app';
import { Hero } from './components/hero/hero';
import { Portfolio } from './components/portfolio/portfolio';
import { Navbar } from './components/navbar/navbar';
import { Footer } from './components/footer/footer';
import { Skills } from './components/skills/skills';

@NgModule({
  declarations: [
    App,
    Hero,
    Portfolio,
    Navbar,
    Footer,
    Skills
  ],
  imports: [
    BrowserModule
  ],
  providers: [
    provideBrowserGlobalErrorListeners(),
  ],
  bootstrap: [App]
})
export class AppModule { }
