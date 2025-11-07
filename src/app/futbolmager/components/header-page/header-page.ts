import { Component } from '@angular/core';

@Component({
  selector: 'futbolmager-header-page',
  templateUrl: './header-page.html',
})
export class HeaderPage {
  headerInfoTitle = (newTitle: string): string => {
    return newTitle;
  };

  headerInfoSubTitle = (newSubTitle: string): string => {
    return newSubTitle;
  };
}
