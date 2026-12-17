import { Directive, signal , input } from '@angular/core';

@Directive({
  selector: '[appFontSize]',
  host: {
    '(mouseenter)': 'isHovered.set(true)',
    '(mouseleave)': 'isHovered.set(false)',
    '[style.fontSize]': 'isHovered() ? appFontSize() : null'
  }
})
export class FontSize {


  appFontSize = input('40px');

  isHovered = signal(false);

}