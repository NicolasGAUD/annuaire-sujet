import { Routes } from '@angular/router';
import { PeopleList } from './components/people-list/people-list/people-list';
import {PersonDetail} from './components/person-detail/person-detail';
import {Favorites} from './components/favorites/favorites';

export const routes: Routes = [
  { path: '', component: PeopleList },
  { path: 'favoris', component: Favorites },
  { path: 'personnes/:id', component: PersonDetail },
];
