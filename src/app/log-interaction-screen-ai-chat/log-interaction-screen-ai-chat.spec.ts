import { ComponentFixture, TestBed } from '@angular/core/testing';

import { LogInteractionScreenAIChat } from './log-interaction-screen-ai-chat';

describe('LogInteractionScreenAIChat', () => {
  let component: LogInteractionScreenAIChat;
  let fixture: ComponentFixture<LogInteractionScreenAIChat>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [LogInteractionScreenAIChat]
    })
    .compileComponents();

    fixture = TestBed.createComponent(LogInteractionScreenAIChat);
    component = fixture.componentInstance;
    await fixture.whenStable();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
