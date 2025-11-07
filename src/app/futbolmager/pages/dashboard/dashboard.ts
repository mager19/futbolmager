import { Component, inject } from '@angular/core';
import { HeaderPage } from '../../components/header-page/header-page';
import { List } from '../../components/list/list';
import { MatchService } from '../../services/matches.services';

@Component({
  selector: 'futbolmager-dashboard',
  imports: [HeaderPage, List],
  templateUrl: './dashboard.html',
})
export default class Dashboard {
  matchesServices = inject(MatchService);
}
