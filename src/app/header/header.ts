import {Component, inject} from '@angular/core';
import {PeopleService} from '../services/people-service.service';

@Component({
  selector: 'app-header',
  styleUrl: './header.css',
  templateUrl: './header.html',
})
export class Header {
  service = inject(PeopleService);
  count = this.service.count;
}
