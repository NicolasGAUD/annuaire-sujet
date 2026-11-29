import {Component, inject} from '@angular/core';
import {RouterLink, RouterLinkActive} from '@angular/router';
import {PeopleService} from '../services/people-service.service';
import {FavoritesService} from '../services/favorites-service';

@Component({
  imports: [RouterLink, RouterLinkActive],
  selector: 'app-header',
  styleUrl: './header.css',
  templateUrl: './header.html',
})
export class Header {
  service = inject(PeopleService);
  readonly favorites = inject(FavoritesService);
  count = this.service.count;
}
