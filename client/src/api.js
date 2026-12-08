const API=import.meta.env.VITE_API_URL||"http://localhost:4000/api";
const FRENCH_ERRORS={
 "Sign in required":"Veuillez vous connecter.",
 "Session expired":"Votre session a expiré. Veuillez vous reconnecter.",
 "Invalid email or password":"Adresse e-mail ou mot de passe incorrect.",
 "Admin not found":"Compte administrateur introuvable.",
 "Fixed amount is required":"Le montant fixe est obligatoire.",
 "Minimum exceeds maximum":"Le montant minimum ne peut pas dépasser le montant maximum.",
 "Link not found":"Lien introuvable.",
 "Not found":"Élément introuvable.",
 "Application not found":"Demande introuvable.",
 "Already verified":"Cette demande a déjà été vérifiée.",
 "Application Link Unavailable":"Ce lien de demande n’est plus disponible.",
 "Requested amount is outside this link's allowed amount":"Le montant demandé ne respecte pas les limites autorisées pour ce lien.",
 "Unexpected server error":"Une erreur inattendue est survenue. Veuillez réessayer.",
 "Duplicate record":"Cet enregistrement existe déjà.",
 "Telegram bot is not configured":"Le service de notification Telegram n’est pas configuré.",
 "Enter a 4-digit non-sensitive application reference":"Saisissez une référence de demande non sensible à 4 chiffres.",
 "Enter a 4-digit non-sensitive TV reference":"Saisissez un code TV non sensible à 4 chiffres."
};
function localizedError(message){if(localStorage.getItem("loana_language")==="en")return message;if(FRENCH_ERRORS[message])return FRENCH_ERRORS[message];if(/^Expected number/.test(message)||/^Number must/.test(message))return "Veuillez saisir un montant valide.";if(/^String must contain at least/.test(message))return "La saisie est trop courte ou incomplète.";if(/^String must contain at most/.test(message))return "La saisie dépasse la longueur autorisée.";if(message==="Invalid"||message==="Invalid datetime")return "Le format saisi est invalide.";if(/^String must contain exactly 3 character/.test(message))return "Le code de devise doit comporter exactement 3 caractères.";if(/^Expected string/.test(message))return "Veuillez renseigner ce champ.";if(/^Invalid enum value/.test(message))return "Veuillez sélectionner une option valide.";if(/^Invalid input/.test(message))return "Les informations saisies sont invalides.";return message||"Une erreur est survenue. Veuillez réessayer.";}
export async function api(path,{token,...o}={}){const r=await fetch(API+path,{...o,headers:{"content-type":"application/json",...(token?{authorization:"Bearer "+token}:{}),...o.headers}});if(!r.ok){const d=await r.json().catch(()=>({}));throw Error(localizedError(d.error||"Request failed"))}return r.headers.get("content-type")?.includes("text/csv")?r.blob():r.json()}
