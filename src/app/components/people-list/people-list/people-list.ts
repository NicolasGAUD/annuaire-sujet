import {Component, inject} from '@angular/core';
import {PersonCard} from '../../person-card/person-card/person-card';
import {PeopleService} from '../../../services/people-service.service';
import {FilterBar} from '../../filter-bar/filter-bar';

@Component({
  imports: [PersonCard, FilterBar],
  selector: 'app-people-list',
  styleUrl: './people-list.css',
  templateUrl: './people-list.html',
})
export class PeopleList {
  peopleService = inject(PeopleService);
  // people= this.peopleService.people;
  people = this.peopleService.visiblePeople;
  loading = this.peopleService.loading;
  error = this.peopleService.error;

}
