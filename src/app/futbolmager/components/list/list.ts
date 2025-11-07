import { Component, input } from '@angular/core';
import { ItemMatch } from '../../interfaces/match.interface';

@Component({
  selector: 'futbolmager-list',
  imports: [],
  templateUrl: './list.html',
})
export class List {
  matches = input.required<ItemMatch[]>();
}
