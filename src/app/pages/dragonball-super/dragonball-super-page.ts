import { Component, inject } from '@angular/core';
import { CharacterListComponent } from '../../components/dragonball/character-list/character-list.component';
import { CharacterAddComponent } from "../../components/dragonball/character-add/character-add.component";
import { DragonballService } from '../../services/dragonball.service';

@Component({
  templateUrl: './dragonball-super-page.html',
  imports: [CharacterListComponent, CharacterAddComponent]
})
export class DragonballSuperPage {
  public dragonballService = inject(DragonballService);

}
