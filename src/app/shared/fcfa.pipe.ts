import { Pipe, PipeTransform } from '@angular/core';

export const USD_TO_FCFA_RATE = 614.517;

@Pipe({
  name: 'fcfa',
})
export class FcfaPipe implements PipeTransform {
  transform(usdAmount: number | null | undefined): string {
    if (usdAmount == null || Number.isNaN(usdAmount)) {
      return '0 FCFA';
    }
    const fcfa = Math.round(usdAmount * USD_TO_FCFA_RATE);
    return `${new Intl.NumberFormat('fr-CM').format(fcfa)} FCFA`;
  }
}