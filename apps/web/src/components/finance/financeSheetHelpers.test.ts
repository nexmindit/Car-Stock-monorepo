import { describe, expect, test } from 'bun:test';
import { resolveSaleCarPrice } from '@car-stock/shared/finance';
import { applyCarPrice } from './financeSheetHelpers';

describe('applyCarPrice', () => {
  test('picking a price after a discount was entered keeps ราคารถ at the picked price', () => {
    const next = applyCarPrice(
      { paymentMode: 'FINANCE', totalAmount: 0, carDiscount: 60_000, downPayment: 100_000 },
      759_900
    );
    expect(next.totalAmount).toBe(699_900);
    expect(next.financeAmount).toBe(599_900);
    expect(resolveSaleCarPrice(next)).toBe(759_900);
  });

  test('customer charges are added on top of the picked price', () => {
    const next = applyCarPrice(
      {
        paymentMode: 'CASH',
        carDiscount: 10_000,
        customLines: [{ label: 'x', group: 'CUSTOMER_CHARGE', amount: 5_000 }],
      },
      759_900
    );
    expect(next.totalAmount).toBe(754_900);
  });

  test('a hand-typed total is replaced by the newly picked price', () => {
    const next = applyCarPrice(
      {
        paymentMode: 'FINANCE',
        totalAmount: 759_900,
        carDiscount: 60_000,
        financeEditedKeys: ['total_amount', 'finance_commission'],
      },
      759_900
    );
    expect(next.totalAmount).toBe(699_900);
    expect(next.financeEditedKeys).toEqual(['finance_commission']);
  });
});
