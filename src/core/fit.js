import rules from "../../rules/active/system-v1.json" assert { type: "json" };
export function guaranteedFit({ourLength,partnerMinLength}){if(!Number.isInteger(ourLength)||!Number.isInteger(partnerMinLength))return{status:"UNKNOWN",guaranteedLength:null};const guaranteedLength=ourLength+partnerMinLength;return{status:guaranteedLength>=rules.core.trump_fit_minimum?"FIT_CONFIRMED":"NO_CONFIRMED_FIT",guaranteedLength};}
export function preferenceOnly(suit){return{status:"PREFERENCE_ONLY",suit,fitConfirmed:false};}
export function trumpLengthBonus(guaranteedLength){if(guaranteedLength<9)return 0;if(guaranteedLength===9)return 1;if(guaranteedLength===10)return 2;return null; /* 11+ bonus not used until explicit HTP policy is confirmed. */}
