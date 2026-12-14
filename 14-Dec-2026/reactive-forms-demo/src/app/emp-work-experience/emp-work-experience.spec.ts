import { ComponentFixture, TestBed } from '@angular/core/testing';
import { EmpWorkExperience } from './emp-work-experience';

describe('EmpWorkExperience', () => {
  let component: EmpWorkExperience;
  let fixture: ComponentFixture<EmpWorkExperience>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [EmpWorkExperience],
    }).compileComponents();

    fixture = TestBed.createComponent(EmpWorkExperience);
    component = fixture.componentInstance;
    await fixture.whenStable();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
