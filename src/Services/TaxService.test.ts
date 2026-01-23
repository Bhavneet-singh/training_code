    
import TaxService from "./TaxService";

const taxService = new TaxService();
describe("TaxService", () => {
    test("should calculate tax correctly", () => {
        const amount = 1000;  
        const discount = 100;
        const taxRate = 10;
        const result = taxService.calculateTax(amount, discount, taxRate);
        expect(result).toBe(90);   
    });

    test("should return 0 tax when amount equals discount", () => {
        const amount = 500;  
        const discount = 500;
        const taxRate = 15;
        const result = taxService.calculateTax(amount, discount, taxRate);
        expect(result).toBe(0);   
    }); });

describe("TaxService Edge Cases", () => {
    test("should handle zero amount", () => {
        const amount = 0;   
        const discount = 0;
        const taxRate = 10;
        const result = taxService.calculateTax(amount, discount, taxRate);
        expect(result).toBe(0);
    });
    test("should handle negative discount", () => {
        const amount = 1000;  
        const discount = -100;
        const taxRate = 10;
        const result = taxService.calculateTax(amount, discount, taxRate);
        expect(result).toBe(110);
    });
    test("should handle zero tax rate", () => {
        const amount = 1000;  
        const discount = 100;
        const taxRate = 0;
        const result = taxService.calculateTax(amount, discount, taxRate);
        expect(result).toBe(0);
    }); 
    test("should handle high tax rate", () => {
        const amount = 1000;  
        const discount = 100;   
        const taxRate = 50;
        const result = taxService.calculateTax(amount, discount, taxRate);
        expect(result).toBe(450);
    }); 
});