import {Notification} from "./models.js";
export async function sendNotice(application,link,kind){
 const token=process.env.TELEGRAM_BOT_TOKEN,chatId=link.telegramChatId;
 if(!token){await Notification.create({application:application._id,chatId,kind,status:"FAILED",error:"Telegram bot is not configured"});return;}
 const phone=application.phone.length>5?application.phone.slice(0,3)+"••••"+application.phone.slice(-2):"••••";
 const lines=kind==="NEW_APPLICATION"?["🟦 NEW LOAN APPLICATION","",`Applicant: ${application.applicantName}`,`Phone: ${phone}`,`Requested Loan: ${application.currency} ${application.requestedAmount}`,`Code: ${application.applicationCode}`,`Application ID: ${application.applicationId}`,"Status: Submitted"]:["🟩 APPLICATION VERIFICATION COMPLETED","",`Applicant: ${application.applicantName}`,`Phone: ${phone}`,`Requested Loan: ${application.currency} ${application.requestedAmount}`,`TV Code: ${application.tvReference}`,`Application ID: ${application.applicationId}`,"Status: Verification completed"];
 try{const r=await fetch(`https://api.telegram.org/bot${token}/sendMessage`,{method:"POST",headers:{"content-type":"application/json"},body:JSON.stringify({chat_id:chatId,text:lines.join("\n")})});const j=await r.json();if(!r.ok||!j.ok)throw Error(j.description||"Telegram send failed");await Notification.create({application:application._id,chatId,kind,status:"SENT",telegramMessageId:String(j.result.message_id)});}
 catch(e){await Notification.create({application:application._id,chatId,kind,status:"FAILED",error:String(e.message).slice(0,400)});}
}
