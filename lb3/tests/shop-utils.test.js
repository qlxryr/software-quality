import { describe, expect, test } from 'vitest';

import {
    calculateDiscount,
    validateQuantity,
    getShippingCost,
} from '../src/shop-utils.js';

describe('calculateDiscount', () => {
    test('returns 90 for price 100 and discount 10%', () => {
        // Arrange
        const price = 100;
        const percent = 10;

        // Act
        const result = calculateDiscount(price, percent);

        // Assert
        expect(result).toBe(90);
    });

    test('returns 100 for discount 0%', () => {
        expect(calculateDiscount(100, 0)).toBe(100);
    });

    test('returns 0 for discount 100%', () => {
        expect(calculateDiscount(100, 100)).toBe(0);
    });

    test('throws error for negative price', () => {
        const price = -10;
        const percent = 10;

        expect(() => calculateDiscount(price, percent))
            .toThrow('Price must be a non-negative number');
    });
});

describe('validateQuantity', () => {
    test.for([
        { quantity: 0, expected: false },
        { quantity: 1, expected: true },
        { quantity: 2, expected: true },
        { quantity: 9, expected: true },
        { quantity: 10, expected: true },
        { quantity: 11, expected: false },
        { quantity: 1.5, expected: false },
    ])(
        'validateQuantity($quantity) returns $expected',
        ({ quantity, expected }) => {
            expect(validateQuantity(quantity)).toBe(expected);
        }
    );
});

describe('getShippingCost', () => {
    test('returns 100 for total below 1000', () => {
        expect(getShippingCost(999)).toBe(100);
    });

    test('returns 0 for total equal to 1000', () => {
        expect(getShippingCost(1000)).toBe(0);
    });

    test('throws error for negative total', () => {
        expect(() => getShippingCost(-1))
            .toThrow('Total must be a non-negative number');
    });
});

describe('calculateDiscount - invalid discount', () => {
    test.for([-1, 101, NaN])(
        'throws error for discount %s',
        (percent) => {
            expect(() => calculateDiscount(100, percent))
                .toThrow('Discount must be between 0 and 100');
        }
    );
});