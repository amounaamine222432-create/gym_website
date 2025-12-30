import { ComponentFixture, TestBed } from '@angular/core/testing';

import { CoachSeancesComponent } from './coach-seances.component';

describe('CoachSeancesComponent', () => {
  let component: CoachSeancesComponent;
  let fixture: ComponentFixture<CoachSeancesComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [CoachSeancesComponent]
    })
    .compileComponents();

    fixture = TestBed.createComponent(CoachSeancesComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
