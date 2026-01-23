import {inject , injectable} from "tsyringe";
import EmailService from "./EmailService";

interface INotificationService {
    sendNotification(email: string , message: string): void;
}

@injectable() 
export default class NotificationService implements INotificationService {
    constructor(@inject(EmailService) private _emailService : EmailService){}

    sendNotification(email: string , message: string) {
        this._emailService.sendEmail(email, "Notification", message);
    }
}