import "reflect-metadata";
import {inject , injectable} from "tsyringe";



interface ITaxService {
    calculateTax(amount: number ,  discount : number, taxRate: number): number;
}

@injectable()
export default class TaxService implements ITaxService {
    calculateTax(amount: number , discount :number, taxRate: number): number {
        return (amount - discount) * taxRate / 100;
    } }