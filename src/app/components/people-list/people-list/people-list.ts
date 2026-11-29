import {Component, inject} from '@angular/core';
import {PersonCard} from '../../person-card/person-card/person-card';
import {PeopleService} from '../../../services/people-service.service';
import {FavoritesService} from '../../../services/favorites-service';
import {FilterBar} from '../../filter-bar/filter-bar';

@Component({
  imports: [PersonCard, FilterBar],
  selector: 'app-people-list',
  styleUrl: './people-list.css',
  templateUrl: './people-list.html',
})
export class PeopleList {
  private readonly peopleService = inject(PeopleService);
  readonly favorites = inject(FavoritesService);

  readonly visiblePeople = this.peopleService.visiblePeople;
  readonly loading = this.peopleService.loading;
  readonly error = this.peopleService.error;
}
