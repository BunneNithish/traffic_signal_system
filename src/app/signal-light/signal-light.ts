import { Component, Input, Output, EventEmitter } from '@angular/core';
import { NgClass } from '@angular/common';

@Component({
  selector: 'app-signal-light',
  standalone: true,
  imports: [NgClass],
  template: `
    <div class="signal-card">
      <div class="signal-box">

        <div class="light red"
             [ngClass]="{on: currentColor === 'red'}"
             (click)="changeColor('red')">
          @if (currentColor === 'red') {

          }
        </div>

        <div class="light yellow"
             [ngClass]="{on: currentColor === 'yellow'}"
             (click)="changeColor('yellow')">
          @if (currentColor === 'yellow') {

          }
        </div>

        <div class="light green"
             [ngClass]="{on: currentColor === 'green'}"
             (click)="changeColor('green')">
          @if (currentColor === 'green') {

          }
        </div>

      </div>
    </div>
  `,
  styles: [`
    .signal-card {
      background: black;
      padding: 25px;
      width: 150px;
      margin: 20px auto;
      border-radius: 16px;
      box-shadow: 0 0 20px rgba(0,0,0,0.6);
    }

    .signal-box {
      display: flex;
      flex-direction: column;
      gap: 18px;
    }

    .light {
      width: 70px;
      height: 70px;
      border-radius: 50%;
      background: #555;
      opacity: .3;
      cursor: pointer;
      transition: opacity .5s ease, transform .3s ease, box-shadow .3s ease;
      margin: 0 auto;
      position: relative; /* required for timer */
      display: flex;
      justify-content: center;
      align-items: center;
    }


    .light.on {
      opacity: 1;
      transform: scale(1.1);
      box-shadow: 0 0 12px rgba(255,255,255,0.4);
    }

    .red.on { background:red; box-shadow:0 0 20px red; }
    .yellow.on { background:yellow; box-shadow:0 0 20px yellow; }
    .green.on { background:limegreen; box-shadow:0 0 20px limegreen; }
  `]
})
export class SignalLightComponent {

  @Input() currentColor: 'red' | 'yellow' | 'green' = 'red';
  @Input() timerValue: number = 0;

  @Output() colorChange = new EventEmitter<string>();

  changeColor(color: string) {
    this.colorChange.emit(color);
  }
}
