import { ComponentFixture, TestBed } from '@angular/core/testing';

import { CoachFeedbacksComponent } from './coach-feedbacks.component';

describe('CoachFeedbacksComponent', () => {
  let component: CoachFeedbacksComponent;
  let fixture: ComponentFixture<CoachFeedbacksComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [CoachFeedbacksComponent]
    })
    .compileComponents();

    fixture = TestBed.createComponent(CoachFeedbacksComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
