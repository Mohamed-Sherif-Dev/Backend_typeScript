import dotenv from "dotenv";
dotenv.config();
import app from "./app";
import connectDB from "./database/connect";
import { mailer } from "./utils/mailer";


const PORT = Number(process.env.PORT) || 5000;

mailer.verify()
  .then(() => console.log("✅ Mailtrap connected"))
  .catch(err => console.error("❌ Mailtrap failed", err));

console.log("MAIL PORT =", process.env.MAIL_PORT);

const start = async () => {
  await connectDB();
  app.listen(PORT, () => {
    console.log(`Server running on port ${PORT}`);
  });
};

start();
