import { Component, signal, OnInit, OnDestroy } from '@angular/core';
import { SignalLightComponent } from './signal-light/signal-light';

@Component({
  selector: 'app-root',
  standalone: true,
  imports: [SignalLightComponent],
  templateUrl: './app.html',
  styleUrl: './app.scss'
})
export class App implements OnInit, OnDestroy {

  activeColor = signal<'red' | 'yellow' | 'green'>('red');
  isAutoMode = signal<boolean>(true);

  timer = signal<number>(5); // countdown
  intervalId: any = null;
  timerId: any = null;

  ngOnInit() {
    this.startAutoSignal();
  }

  ngOnDestroy() {
    clearInterval(this.intervalId);
    clearInterval(this.timerId);
  }

  toggleMode() {
    this.isAutoMode.set(!this.isAutoMode());

    if (this.isAutoMode()) {
      this.startAutoSignal();
    } else {
      clearInterval(this.intervalId);
      clearInterval(this.timerId);
    }
  }

  startAutoSignal() {
    clearInterval(this.intervalId);
    clearInterval(this.timerId);
    this.setTimerForColor();

    this.timerId = setInterval(() => {
      this.timer.set(this.timer() - 1);

      if (this.timer() <= 0) {
        this.changeToNextColor();
        this.setTimerForColor();
      }
    }, 1000);
  }

  setTimerForColor() {
    if (this.activeColor() === 'red') this.timer.set(30);
    else if (this.activeColor() === 'yellow') this.timer.set(10);
    else this.timer.set(20);
  }

  changeToNextColor() {
    const current = this.activeColor();

    if (current === 'red') this.activeColor.set('yellow');
    else if (current === 'yellow') this.activeColor.set('green');
    else this.activeColor.set('red');
  }

  updateColor(color: any) {
    if (!this.isAutoMode()) {
      this.activeColor.set(color);
      this.setTimerForColor();
    }
  }

}
