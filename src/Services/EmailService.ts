import "reflect-metadata";
import { injectable } from "tsyringe";

interface IEmailService {
    sendEmail(to: string, subject: string, body: string): void;
}
@injectable()
export default class EmailService implements IEmailService{
   sendEmail(to: string, subject: string, body: string): void {
        console.log(`Email sent to ${to} with subject "${subject}" and body "${body}"`);
    }
}