import "reflect-metadata" ;    
import express , {Request , Response } from 'express';
import { container } from 'tsyringe';
import NotificationService from './Services/NotificationService';
import TaxService from './Services/TaxService';
const app = express();
const port = 8000;
app.use(express.json());

const NotificationSvc = container.resolve(NotificationService);

// app.post('/notify', (req: Request, res: Response) => { 
//     console.log("Api logging")
//     const {email , message} = req.body;
//     NotificationSvc.sendNotification(email, message);
//     res.send(`Notification sent to ${email}`);
// });npm install --save-dev jest

const TaxSvc = container.resolve(TaxService);

app.post('/tax-api', (req: Request, res: Response) => { 
    try {
        const {amount , discount, taxRate} = req.body;
        if (amount > 0  && discount > 0 && taxRate > 0 ) {
             const tax = TaxSvc.calculateTax(amount, discount, taxRate);
            res.send(`Tax calculated: ${tax}`);
        }
        else {
            res.status(400).send("Invalid input values");
        }
    } catch (error) {
        res.status(400).send((error as Error).message);
    }
});

app.listen(port, () => {
    console.log(`Server is running at http://localhost:${port}`);
});
