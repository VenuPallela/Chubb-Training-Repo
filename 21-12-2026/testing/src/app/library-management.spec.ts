import { TestBed } from '@angular/core/testing';
import { LibraryManagement } from './library-management';

describe('LibraryManagement', () => {
  let service: LibraryManagement;

  beforeEach(() => {
    TestBed.configureTestingModule({});
    service = TestBed.inject(LibraryManagement);
  });

  it('should be created', () => {
    expect(service).toBeTruthy();
  });

  it('check initial book count', () =>{
    expect(service.getAvailabileBooks()).toBe(50);
    });

  it('add 10 books', () =>{
    service.addBooks(10);
    expect(service.getAvailabileBooks()).toBe(60);
    });

  it('Borrow 5 books', ()=>{
    service.borrowBooks(5);
    expect(service.getAvailabileBooks()).toBe(45);
  });

  it('attempt to borrow 60 books', ()=>{
    service.borrowBooks(60);
    expect(service.getAvailabileBooks()).toBe(50);
  });

  it('borrow 10 books and return 5', ()=>{
    service.borrowBooks(10);
    service.returnBooks(5);
    expect(service.getAvailabileBooks()).toBe(45);  });

  it('check availability of 20 books', ()=>{
    expect(service.isAvailable(20)).toBe(true);

  });

  it('check availability of 100 books',()=>{
    expect(service.isAvailable(100)).toBe(false);
  });

  it('attempt to add a negative quantity', ()=>{
    service.addBooks(-10);
    expect(service.getAvailabileBooks()).toBe(50);
    });
});
