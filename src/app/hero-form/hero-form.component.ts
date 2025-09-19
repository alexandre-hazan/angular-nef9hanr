import { Component } from '@angular/core';

import { IndivHero } from '../indivHero';
import{Hero} from '../Hero';
import { HeroService } from '../hero.service';
@Component({
  selector: 'app-hero-form',
  templateUrl: './hero-form.component.html',
  styleUrls: ['./hero-form.component.css']
})
export class HeroFormComponent {
  model = new IndivHero( 11,  'Iron Man','Gadget','assets/ironMan.jpg',55);
  constructor(private readonly heroService: HeroService) { }
  heroes: Hero[] = [];
  newHero(name:string,power: string, pui:number){
    name = name.trim();
    if (!name) { return; }
    this.heroService.addHero({ name,power,pui } as Hero)
      .subscribe(hero => {
        this.heroes.push(hero);
      });
    this.model=new IndivHero(0,'','','',0)
  }

  submitted = false;
  onSubmit() { this.submitted = true; }

}