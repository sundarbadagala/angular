import { Routes } from '@angular/router';
import { DataBindingComponent } from './components/data-binding/data-binding.component';
import { DirectivesComponent } from './components/directives/directives.component';
import { SignalsComponent } from './components/signals/signals.component';
import { LinkedSignalsComponent } from './components/linked-signals/linked-signals.component';
import { PageNotFoundComponent } from './components/page-not-found/page-not-found.component';
import { HomeComponent } from './components/home/home.component';
import { LifeCyclesComponent } from './components/life-cycles/life-cycles.component';
import { BuiltInPipesComponent } from './components/built-in-pipes/built-in-pipes.component';
import { CustomPipesComponent } from './components/custom-pipes/custom-pipes.component';
import { TemplateDrivenFormsComponent } from './components/template-driven-forms/template-driven-forms.component';
import { WithoutSignalsComponent } from './components/without-signals/without-signals.component';

export const routes: Routes = [
    { path: '', redirectTo: 'home', pathMatch: 'full' },
    { path: 'home', component: HomeComponent },
    { path: 'binding', component: DataBindingComponent },
    { path: 'directives', component: DirectivesComponent },
    { path: 'without-signals', component: WithoutSignalsComponent },
    { path: 'signals', component: SignalsComponent },
    { path: 'linked-signals', component: LinkedSignalsComponent },
    { path: 'life-cycles', component: LifeCyclesComponent },
    { path: 'built-in-pipes', component: BuiltInPipesComponent },
    { path: 'custom-pipes', component: CustomPipesComponent },
    { path: 'tdf', component: TemplateDrivenFormsComponent },
    { path: '**', component: PageNotFoundComponent },
    
];
