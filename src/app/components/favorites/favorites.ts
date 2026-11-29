import {Component, computed, inject} from '@angular/core';
import {PersonCard} from '../person-card/person-card/person-card';
import {PeopleService} from '../../services/people-service.service';
import {FavoritesService} from '../../services/favorites-service';

@Component({
  imports: [PersonCard],
  selector: 'app-favorites',
  styleUrl: './favorites.css',
  templateUrl: './favorites.html',
})
export class Favorites {
  private readonly peopleService = inject(PeopleService);
  readonly favorites = inject(FavoritesService);

  readonly loading = this.peopleService.loading;
  readonly error = this.peopleService.error;

  // les personnes de l'annuaire dont le login.uuid est dans les favoris
  readonly favoritePeople = computed(() =>
    this.peopleService.people().filter((person) => this.favorites.isFavorite(person.login.uuid)),
  );
}
