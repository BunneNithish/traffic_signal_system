import { ComponentFixture, TestBed } from '@angular/core/testing';

import { SignalLight } from './signal-light';

describe('SignalLight', () => {
  let component: SignalLight;
  let fixture: ComponentFixture<SignalLight>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [SignalLight]
    })
    .compileComponents();

    fixture = TestBed.createComponent(SignalLight);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
