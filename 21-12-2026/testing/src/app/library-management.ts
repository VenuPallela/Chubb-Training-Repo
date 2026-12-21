import { Injectable } from '@angular/core';


@Injectable({
  providedIn: 'root'
})
export class LibraryManagement {

    availableBooks=50;
   
    getAvailabileBooks(): number{
    return this.availableBooks;
    }

    addBooks(quantity: number): number {
    if (quantity < 0) {
        return this.availableBooks;
    }

    this.availableBooks += quantity;
    return this.availableBooks;
}

    borrowBooks(quantity: number): number {
    if (quantity < 0 || quantity > this.availableBooks) {
        return this.availableBooks;
    }

    this.availableBooks -= quantity;
    return this.availableBooks;
}

    returnBooks(quantity: number): number {
    if (quantity < 0) {
        return this.availableBooks;
    }

    this.availableBooks += quantity;
    return this.availableBooks;
}

    isAvailable(quantity: number): boolean{
        return quantity>=1 && quantity<=this.availableBooks;
    }
}
