import { CommonModule } from '@angular/common';
import { Component } from '@angular/core';

@Component({
  selector: 'app-built-in-pipes',
  imports: [CommonModule],
  templateUrl: './built-in-pipes.component.html'
})
export class BuiltInPipesComponent {
  text = 'HEllo WoRLd'
  data = [
    { id: 1, name: 'ram', age: 20 },
    { id: 2, name: 'sam', age: 43 },
    { id: 3, name: 'jam', age: 87 },
  ]
  currDate:Date = new Date()
  dec = 3.14274
}
