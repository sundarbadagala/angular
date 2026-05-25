import { Component } from '@angular/core';
import { RouterLink, RouterLinkActive, RouterOutlet } from '@angular/router';
import { DataBindingComponent } from "./components/data-binding/data-binding.component";
import { DirectivesComponent } from './components/directives/directives.component';
import { SignalsComponent } from "./components/signals/signals.component";
import { LinkedSignalsComponent } from "./components/linked-signals/linked-signals.component";

@Component({
  selector: 'app-root',
  imports: [RouterOutlet, RouterLink, RouterLinkActive],
  templateUrl: './app.component.html',
})
export class AppComponent {
  title = 'myAngular';
}
