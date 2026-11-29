import {Component, input, output} from '@angular/core';
import {Person} from '../../../models/person';
import {RouterLink} from '@angular/router';

@Component({
  imports: [
    RouterLink
  ],
  selector: 'app-person-card',
  styleUrl: './person-card.css',
  templateUrl: './person-card.html',
})
export class PersonCard {
  person = input.required<Person>();
  favorite = input(false); // le parent dit si la personne est en favori
  toggleFavorite = output<Person>(); // la carte prévient, le parent décide
}
