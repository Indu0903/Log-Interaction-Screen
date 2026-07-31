import { ComponentFixture, TestBed } from '@angular/core/testing';

import { LogInteractionScreen } from './log-interaction-screen';

describe('LogInteractionScreen', () => {
  let component: LogInteractionScreen;
  let fixture: ComponentFixture<LogInteractionScreen>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [LogInteractionScreen]
    })
    .compileComponents();

    fixture = TestBed.createComponent(LogInteractionScreen);
    component = fixture.componentInstance;
    await fixture.whenStable();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
