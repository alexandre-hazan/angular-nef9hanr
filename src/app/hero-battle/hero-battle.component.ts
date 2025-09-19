import { Component, OnInit } from '@angular/core';
import { ActivatedRoute } from '@angular/router';
import { Location } from '@angular/common';
import { Hero } from '../Hero';
import { HeroService } from '../hero.service';

@Component({
  selector: 'app-hero-battle',
  templateUrl: './hero-battle.component.html',

})
export class HeroBattleComponent implements OnInit {
  hero: Hero | undefined;
  
  constructor(
    private readonly route: ActivatedRoute,
    private readonly heroService: HeroService,
    private readonly location: Location
  ) {}

  ngOnInit(): void {
    this.getHero();
  }

  getHero(): void {
    const id = Number(this.route.snapshot.paramMap.get('id'));
    this.heroService.getHero(id)
      .subscribe(hero => this.hero = hero);
  }
  figth():void {
    const id = Number(this.route.snapshot.paramMap.get('id'));
    this.heroService.getPower(id).subscribe(pui=>{
      if(pui>50){
        window.alert('You have won the fight!');
      }else{
        window.alert('You have lost the fight!');
      }
    });
  
    
  }

  
}


/*
Copyright Google LLC. All Rights Reserved.
Use of this source code is governed by an MIT-style license that
can be found in the LICENSE file at https://angular.io/license
*/
