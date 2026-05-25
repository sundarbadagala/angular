import { Component } from '@angular/core';
import { Router, RouterLink, RouterLinkActive } from "@angular/router";

@Component({
  selector: 'app-home',
  imports: [],
  templateUrl: './home.component.html'
})
export class HomeComponent {
  constructor(private router: Router) { }
  handleNavigate() {
    this.router.navigateByUrl('binding')
    // this.router.navigate(['binding', 2])
  }
}
