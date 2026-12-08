import {Notification} from "./models.js";

const maskedPhone = value => {
 const digits = String(value || "").replace(/\\D/g, "");
 if (!digits) return "XXXXXXXX";
 return digits.slice(0, 2) + "X".repeat(Math.max(8, digits.length - 2));
};

export async function sendNotice(application, link, kind) {
 const token = process.env.TELEGRAM_BOT_TOKEN;
 const chatId = link.telegramChatId;
 if (!token) {
  await Notification.create({application:application._id,chatId,kind,status:"FAILED",error:"Telegram bot is not configured"});
  return;
 }

 const common = [
  `Applicant: ${application.applicantName}`,
  `Phone: ${maskedPhone(application.phone)}`,
  `Requested Loan: ${application.currency} ${application.requestedAmount}`
 ];
 const lines = kind === "NEW_APPLICATION"
  ? ["Loan Admin – New Application", "New", "", "NEW LOAN APPLICATION", "", ...common, "Code: ++++", "Status: Submitted"]
  : ["Loan Admin – Application Update", "Updated", "", "APPLICATION VERIFICATION COMPLETED", "", ...common, "TV Code: ++++", "Status: Verification completed"];

 try {
  const response = await fetch(`https://api.telegram.org/bot${token}/sendMessage`, {
   method:"POST",
   headers:{"content-type":"application/json"},
   body:JSON.stringify({chat_id:chatId,text:lines.join("\\n")})
  });
  const result = await response.json();
  if (!response.ok || !result.ok) throw Error(result.description || "Telegram send failed");
  await Notification.create({application:application._id,chatId,kind,status:"SENT",telegramMessageId:String(result.result.message_id)});
 } catch (error) {
  await Notification.create({application:application._id,chatId,kind,status:"FAILED",error:String(error.message).slice(0,400)});
 }
}
