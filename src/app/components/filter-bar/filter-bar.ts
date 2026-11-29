import {Component, inject} from '@angular/core';
import {PeopleService} from '../../services/people-service.service';
import {form, FormField} from '@angular/forms/signals';

@Component({
  imports: [
    FormField
  ],
  selector: 'app-filter-bar',
  styleUrl: './filter-bar.css',
  templateUrl: './filter-bar.html',
})
export class FilterBar {
  peopleService = inject(PeopleService);
  searchForm = form(this.peopleService.search);
}
