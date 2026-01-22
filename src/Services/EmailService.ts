import "reflect-metadata";
import { injectable } from "tsyringe";

@injectable()
export default class EmailService{
    sendEmail(to: string, subject: string, body: string): void {
        console.log(`Sending email to: ${to}`);
        console.log(`Subject: ${subject}`);
        console.log(`Body: ${body}`);
    }
}