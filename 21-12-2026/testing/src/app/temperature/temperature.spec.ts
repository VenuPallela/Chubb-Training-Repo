import { ComponentFixture, TestBed } from '@angular/core/testing';
import { Temperature } from './temperature';

describe('Temperature', () => {
  let component: Temperature;
  let fixture: ComponentFixture<Temperature>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [Temperature],
    }).compileComponents();

    fixture = TestBed.createComponent(Temperature);
    component = fixture.componentInstance;
    await fixture.whenStable();
  });

  it('should create the component', () => {
    expect(component).toBeTruthy();
  });

  it('check initially display 24',()=>{
    expect(component.temperature()).toBe(24);
  });

  it('should increase temperature to 25', ()=>{
    component.increase();
    expect(component.temperature()).toBe(25);
  });

  it('should decrease temperature to 23', ()=>{
    component.decrease();
    expect(component.temperature()).toBe(23);
  });

  it('should reset temperature to 24',()=>{
    component.increase();
    component.decrease();
    component.reset();

    expect(component.temperature()).toBe(24);
  });

  it('should remain 30 when temperature is 30', ()=>{
    component.temperature.set(30);
    component.increase();
    expect(component.temperature()).toBe(30);

  });

  it('should remain 16 when temperature is 16',()=>{
    component.temperature.set(16);
    component.decrease();
    expect(component.temperature()).toBe(16);
  });

    it('should display 25°C when increase button is clicked', () => {

    let button = fixture.nativeElement.querySelector('#increase');

    button.click();

    fixture.detectChanges();

    let heading = fixture.nativeElement.querySelector('#temperature');

    expect(heading.textContent.trim()).toBe('25°C');

  });

  // 9. Click the Decrease button
  it('should display 23°C when decrease button is clicked', () => {

    let button = fixture.nativeElement.querySelector('#decrease');

    button.click();

    fixture.detectChanges();

    let heading = fixture.nativeElement.querySelector('#temperature');

    expect(heading.textContent.trim()).toBe('23°C');

  });

  // 10. Click Reset button after increasing
  it('should display 24°C when reset button is clicked', () => {

    component.increase();

    fixture.detectChanges();

    let button = fixture.nativeElement.querySelector('#reset');

    button.click();

    fixture.detectChanges();

    let heading = fixture.nativeElement.querySelector('#temperature');

    expect(heading.textContent.trim()).toBe('24°C');

  });

 
});
