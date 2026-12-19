import { Component, EventEmitter, Input, Output } from '@angular/core';

export type NavigationLanguage = 'en' | 'hi' | 'mr';

export interface NavigationLabels {
  navHome: string;
  navAbout: string;
  navInfra: string;
  navProducts: string;
  navNews: string;
  navContact: string;
}

@Component({
  selector: 'app-navbar',
  templateUrl: './navbar.component.html',
})
export class NavbarComponent {
  @Input() currentLanguage: NavigationLanguage = 'en';
  @Input() navLabels: NavigationLabels = {
    navHome: 'Home',
    navAbout: 'About Us',
    navInfra: 'Infrastructure',
    navProducts: 'Products',
    navNews: 'News & Events',
    navContact: 'Partnership & Contact',
  };
  @Output() languageChange = new EventEmitter<NavigationLanguage>();

  menuOpen = false;

  changeLanguage(event: Event): void {
    this.languageChange.emit((event.target as HTMLSelectElement).value as NavigationLanguage);
  }
}
