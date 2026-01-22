import "reflect-metadata" ;    
import express , {Request , Response } from 'express';
import { container } from 'tsyringe';
import NotificationService from './Services/NotificationService';



const app = express();
const port = 8000;
app.use(express.json());

const NotificationSvc = container.resolve(NotificationService);

app.post('/notify', (req: Request, res: Response) => { 
    console.log("Api logging")
    const {email , message} = req.body;
    NotificationSvc.sendNotification(email, message);
    res.send(`Notification sent to ${email}`);
});


app.listen(port, () => {
    console.log(`Server is running at http://localhost:${port}`);
});
