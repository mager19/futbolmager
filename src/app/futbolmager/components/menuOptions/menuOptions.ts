import { Component } from '@angular/core';
import { RouterLink, RouterLinkActive } from '@angular/router';

interface MenuOption {
  label: string;
  route: string;
}

@Component({
  selector: 'futbolmager-menu-options',
  imports: [RouterLink, RouterLinkActive],
  templateUrl: './menuOptions.html',
})
export class MenuOptions {
  menuOptions: MenuOption[] = [
    {
      label: 'Dashboard',
      route: '/',
    },
    {
      label: 'Posiciones',
      route: '/dashboard/posiciones',
    },
  ];
}
