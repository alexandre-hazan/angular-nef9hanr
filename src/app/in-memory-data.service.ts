import { Injectable } from '@angular/core';
import { InMemoryDbService } from 'angular-in-memory-web-api';
import { Hero } from './Hero';

@Injectable({
  providedIn: 'root',
})
export class InMemoryDataService implements InMemoryDbService {
  createDb() {
    let heroes = [
      {
        id: 11,
        name: 'Iron Man',
        power: 'Gadget',
        url: 'assets/ironMan.jpg',
        pui: 55,
      },
      {
        id: 12,
        name: 'Super Man',
        power: 'Fly,fire laser...',
        url: 'assets/superMan.jpg',
        pui: 100,
      },
      {
        id: 13,
        name: 'Spider Man',
        power: 'Throw spider web',
        url: 'assets/spiderMan.jpg',
        pui: 50,
      },
      {
        id: 14,
        name: 'Flash',
        power: 'Speed',
        url: 'assets/Flash.jpg',
        pui: 60,
      },
      {
        id: 15,
        name: 'Thor',
        power: 'Play with thunder',
        url: 'assets/Thor.jpg',
        pui: 70,
      },
      {
        id: 16,
        name: 'Daredevil',
        power: 'Insane sens',
        url: 'assets/daredevil.jpg',
        pui: 35,
      },
      {
        id: 17,
        name: 'Hawkeye',
        power: 'Insane accuracy',
        url: 'assets/Hawkeye.jpg',
        pui: 30,
      },
      {
        id: 18,
        name: 'Dr Strange',
        power: 'Magic power',
        url: 'assets/Drstrange.jpeg',
        pui: 65,
      },
      {
        id: 19,
        name: 'Hulk',
        power: 'Destructive anger',
        url: 'assets/Hulk.jpg',
        pui: 60,
      },
      {
        id: 20,
        name: 'Wolverine',
        power: 'Insane regeneration',
        url: 'assets/wolverine.jpg',
        pui: 50,
      },
    ];
    return { heroes };
  }

  // Overrides the genId method to ensure that a hero always has an id.
  // If the heroes array is empty,
  // the method below returns the initial number (11).
  // if the heroes array is not empty, the method below returns the highest
  // hero id + 1.
  genId(heroes: Hero[]): number {
    return heroes.length > 0
      ? Math.max(...heroes.map((hero) => hero.id)) + 1
      : 11;
  }
}
