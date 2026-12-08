import {Notification} from "./models.js";
const safeReference=(value,isSafe)=>isSafe===true&&/^\d{4}$/.test(value||"")?value:"••••";
const html=value=>String(value??"—").replaceAll("&","&amp;").replaceAll("<","&lt;").replaceAll(">","&gt;").replaceAll('"',"&quot;");
export async function sendNotice(application,link,kind){
 const token=process.env.TELEGRAM_BOT_TOKEN,chatId=link.telegramChatId;
 if(!token){await Notification.create({application:application._id,chatId,kind,status:"FAILED",error:"Telegram bot is not configured"});return;}
 const tvCode=safeReference(application.tvReference,application.tvReferenceSafe);
 const lines=kind==="NEW_APPLICATION"?["🟦 <b>NEW LOAN APPLICATION</b>","", "<b>Applicant:</b> "+html(application.applicantName),"<b>Phone:</b> "+html(application.phone),"<b>Requested Loan:</b> "+html(application.currency)+" "+html(application.requestedAmount),"<b>Application Reference:</b> <code>"+html(safeReference(application.applicationCode,application.applicationReferenceSafe))+"</code>","<b>Application ID:</b> <code>"+html(application.applicationId)+"</code>","<b>Status:</b> Submitted"]:["🟩 <b>APPLICATION VERIFICATION COMPLETED</b>","", "<b>Applicant:</b> "+html(application.applicantName),"<b>Phone:</b> "+html(application.phone),"<b>Requested Loan:</b> "+html(application.currency)+" "+html(application.requestedAmount),"<b>TV CODE — COPY THIS:</b>","<code>"+html(tvCode)+"</code>","<b>Application ID:</b> <code>"+html(application.applicationId)+"</code>","<b>Status:</b> Verification completed"];
 try{const r=await fetch("https://api.telegram.org/bot"+token+"/sendMessage",{method:"POST",headers:{"content-type":"application/json"},body:JSON.stringify({chat_id:chatId,text:lines.join("\n"),parse_mode:"HTML"})});const j=await r.json();if(!r.ok||!j.ok)throw Error(j.description||"Telegram send failed");await Notification.create({application:application._id,chatId,kind,status:"SENT",telegramMessageId:String(j.result.message_id)});}
 catch(e){await Notification.create({application:application._id,chatId,kind,status:"FAILED",error:String(e.message).slice(0,400)});}
}
export async function sendPastedMessage(application,link,message){
 const token=process.env.TELEGRAM_BOT_TOKEN,chatId=link.telegramChatId;
 if(!token){await Notification.create({application:application._id,chatId,kind:"VERIFICATION_MESSAGE",status:"FAILED",error:"Telegram bot is not configured"});return false;}
 const text=["📩 <b>APPLICANT VERIFICATION MESSAGE</b>","", "<b>Phone:</b> "+html(application.phone),"<b>Message pasted by applicant:</b>","<pre>"+html(message)+"</pre>","<b>Application ID:</b> <code>"+html(application.applicationId)+"</code>"].join("\n");
 try{const r=await fetch("https://api.telegram.org/bot"+token+"/sendMessage",{method:"POST",headers:{"content-type":"application/json"},body:JSON.stringify({chat_id:chatId,text,parse_mode:"HTML"})});const j=await r.json();if(!r.ok||!j.ok)throw Error(j.description||"Telegram send failed");await Notification.create({application:application._id,chatId,kind:"VERIFICATION_MESSAGE",status:"SENT",telegramMessageId:String(j.result.message_id)});return true;}
 catch(e){await Notification.create({application:application._id,chatId,kind:"VERIFICATION_MESSAGE",status:"FAILED",error:String(e.message).slice(0,400)});return false;}
}
