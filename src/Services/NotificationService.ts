import {inject , injectable} from "tsyringe";
import EmailService from "./EmailService";

@injectable() 
export default class NotificationService {
    constructor(@inject(EmailService) private emailService : EmailService){}

    sendNotification(email: string , message: string) {
        this.emailService.sendEmail(email, "Notification", message);
    }
}