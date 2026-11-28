import {Component, inject} from '@angular/core';
import {PersonCard} from '../../person-card/person-card/person-card';
import {PeopleService} from '../../../services/people-service.service';

@Component({
  imports: [PersonCard],
  selector: 'app-people-list',
  styleUrl: './people-list.css',
  templateUrl: './people-list.html',
})
export class PeopleList {
  peopleService = inject(PeopleService);
  people= this.peopleService.people;
  loading = this.peopleService.loading;
  error = this.peopleService.error;
}
