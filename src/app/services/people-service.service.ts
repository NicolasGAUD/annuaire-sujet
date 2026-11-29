import {Service, inject, signal, computed} from '@angular/core';
import {HttpClient} from '@angular/common/http';
import {firstValueFrom} from 'rxjs';
import {PeopleResponse, Person} from '../models/person';


@Service()
export class PeopleService {
  private readonly http = inject(HttpClient);
  private readonly url = 'https://randomuser.me/api/?seed=cda2&results=30&nat=fr';

  readonly people = signal<Person[]>([]);
  readonly count = computed(() => this.people().length);
  readonly loading = signal(true);
  readonly error = signal<string | null>(null);
  readonly search = signal('');

  constructor() {
    this.getAll();
  }

  async getAll(): Promise<void> {
    try {
      const people = await firstValueFrom(this.http.get<PeopleResponse>(`${this.url}`));
      this.people.set(people.results);
    } catch {
      this.error.set("L'annuaire est indisponible");
    }
    finally
    {
      this.loading.set(false);
    }
  }

  readonly visiblePeople = computed(() => {
    const search = this.search().trim().toLowerCase();
    return this.people().filter((p) =>
      `${p.name.first} ${p.name.last}`.toLowerCase().includes(search),
    );
  });
}
