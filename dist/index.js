"use strict";
var __importDefault = (this && this.__importDefault) || function (mod) {
    return (mod && mod.__esModule) ? mod : { "default": mod };
};
Object.defineProperty(exports, "__esModule", { value: true });
require("reflect-metadata");
const express_1 = __importDefault(require("express"));
const tsyringe_1 = require("tsyringe");
const NotificationService_1 = __importDefault(require("./Services/NotificationService"));
const app = (0, express_1.default)();
const port = 8000;
app.use(express_1.default.json());
const NotificationSvc = tsyringe_1.container.resolve(NotificationService_1.default);
app.post('/notify', (req, res) => {
    console.log("Api logging");
    const { email, message } = req.body;
    NotificationSvc.sendNotification(email, message);
    res.send(`Notification sent to ${email}`);
});
app.listen(port, () => {
    console.log(`Server is running at http://localhost:${port}`);
});
