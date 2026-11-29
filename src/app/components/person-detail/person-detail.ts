import {Component, computed, inject, input} from '@angular/core';
import {PeopleService} from '../../services/people-service.service';
import {RouterLink} from '@angular/router';

@Component({
  imports: [
    RouterLink
  ],
  selector: 'app-person-detail',
  styleUrl: './person-detail.css',
  templateUrl: './person-detail.html',
})
export class PersonDetail {
  peopleService = inject(PeopleService);
  id = input.required<string>();
  readonly loading = this.peopleService.loading;

  person = computed(() =>
    this.peopleService.people().find((p) => p.login.uuid === this.id())
  );
}
