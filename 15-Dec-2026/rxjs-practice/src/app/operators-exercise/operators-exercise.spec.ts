import { ComponentFixture, TestBed } from '@angular/core/testing';
import { OperatorsExercise } from './operators-exercise';

describe('OperatorsExercise', () => {
  let component: OperatorsExercise;
  let fixture: ComponentFixture<OperatorsExercise>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [OperatorsExercise],
    }).compileComponents();

    fixture = TestBed.createComponent(OperatorsExercise);
    component = fixture.componentInstance;
    await fixture.whenStable();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
