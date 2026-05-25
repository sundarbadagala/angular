import { CommonModule, NgIf } from '@angular/common';
import { Component } from '@angular/core';
import { FormsModule } from '@angular/forms';

@Component({
  selector: 'app-directives',
  standalone: true,
  imports: [CommonModule, FormsModule],
  templateUrl: './directives.component.html'
})
export class DirectivesComponent {
  btnText = 'hide'
  isShow = true
  onClick() {
    this.isShow = !this.isShow
    this.btnText = this.btnText === 'hide' ? 'show' : 'hide'
  }
  lists = [
    { id: 1, name: 'Kiran', age: 23 },
    { id: 2, name: 'Ram', age: 35 },
    { id: 3, name: 'Vijay', age: 99 },
    { id: 4, name: 'Chandu', age: 8 },
  ]
  items = []
  grade = 0
  onGrade(g: number) {
    this.grade = g
  }
  color = 'color-purple'
  onColorChange(c: string) {
    this.color = c
  }
  styleColor = 'brown'
  onStyleChange(c: string) {
    this.styleColor = c
  }
}
