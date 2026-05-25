import { AfterContentChecked, AfterContentInit, AfterViewChecked, AfterViewInit, Component, DoCheck, OnChanges, OnDestroy, OnInit, SimpleChanges } from '@angular/core';

@Component({
  selector: 'app-life-cycles',
  imports: [],
  templateUrl: './life-cycles.component.html'
})
export class LifeCyclesComponent implements OnChanges, OnInit, DoCheck, AfterContentInit, AfterContentChecked, AfterViewInit, AfterViewChecked, OnDestroy {
  constructor() {
    console.log('constructor')
  }
  ngOnChanges(changes: SimpleChanges): void {
    // use for comp input property
    console.log('1.ngOnChanges')
  }
  ngOnInit(): void {
    // use for API calls
    console.log('2.ngOnInit')
  }
  ngDoCheck(): void {
    // user for every change detection
    console.log('3.ngDoCheck')
  }
  ngAfterContentInit(): void {
    // use for ng-content
    console.log('4.ngAfterContentInit')
  }
  ngAfterContentChecked(): void {
    console.log('5.ngAfterContentChecked')
  }
  ngAfterViewInit(): void {
    // use for view child
    console.log('6.ngAfterViewInit')
  }
  ngAfterViewChecked(): void {
    console.log('7.ngAfterViewChecked')
  }
  ngOnDestroy(): void {
    console.log('8.ngOnDestroy')
  }
}
