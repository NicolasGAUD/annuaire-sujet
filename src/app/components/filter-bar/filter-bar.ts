import {Component, computed, inject, signal} from '@angular/core';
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
  readonly loading = this.peopleService.loading;
  readonly error = this.peopleService.error;
  readonly people = this.peopleService.people();

  filters = signal({search: ''});
  filtersForm = form(this.filters);

  visiblePeople = computed(() => {
    const search = this.filters().search.trim().toLowerCase();
    return this.peopleService
      .people()
      .filter((p) => `${p.name.first} ${p.name.last}`.toLowerCase().includes(search));

  });

}
