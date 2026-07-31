import { ComponentFixture, TestBed } from '@angular/core/testing';

import { LogInteractionScreenForm } from './log-interaction-screen-form';

describe('LogInteractionScreenForm', () => {
  let component: LogInteractionScreenForm;
  let fixture: ComponentFixture<LogInteractionScreenForm>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [LogInteractionScreenForm]
    })
    .compileComponents();

    fixture = TestBed.createComponent(LogInteractionScreenForm);
    component = fixture.componentInstance;
    await fixture.whenStable();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
