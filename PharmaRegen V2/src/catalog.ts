export type Service = {id:string;name:string;category:'hair'|'skin';description:string;prices:Record<string,number>;consult:boolean;enabled:boolean;minutes:number;practitioners?:{id:string;name:string}[]}
export type Data = {services:Service[]; settings:Record<string,string>}
export const money = (p:number) => '£'+p.toLocaleString('en-GB')
export const photo = (id:string) => '/pictures/'+(id==='platinum'?'skin-sm':id)+'.webp'
export const guides = [
 ['hair-thinning','Where to start with thinning hair','prp','Is hair treatment the right next step?','Start by finding out why your hair is changing. Bring a timeline of when you first noticed it and a list of your medicines to your GP. Different causes can look similar.','What can PRP studies tell me?','A change in the average hair count across a group still leaves an important question for you. Would you notice a change, and for how long? Ask how your clinician would judge progress and when they would suggest stopping.'],
 ['scalp-care','A scalp facial or a hair treatment?','keravive','What are you hoping to change?','If your concern is how your scalp feels after washing, ask what a scalp facial involves. If you are losing hair, ask a clinician about the cause first.','Why the difference matters','Removing oil from around a hair is different from changing how that hair grows. A photograph taken straight after cleansing cannot establish regrowth. It takes time, consistent lighting and measurements to assess that.'],
 ['facials','Choosing between two facials','standard','What is included?','Ask the clinic to list each step and the products used. Check whether the quoted total includes any optional extras. Mention sensitivities before choosing a serum.','Is a longer appointment better?','Extra steps take time. Ask what each one would add for your skin and whether you can leave it out. Compare Standard and Platinum side by side before making up your mind.'],
 ['evidence','How to read a treatment claim','exosomes','What was measured?','A researcher might measure a signal inside a cell. You might want to know whether you will see a difference in the mirror. Those are two separate questions.','Who was in the study?','Look for people with a similar condition, a comparison group and enough follow-up to see whether any difference lasted. Check that the product and way it was used match what you have been offered.']
]
export const pages:Record<string,string> = {'/':'Hair, scalp and skin aesthetics','/treatments':'All treatments','/hair':'Hair and scalp treatments','/skin':'Skin and facial treatments','/compare':'Compare treatments','/pricing':'Treatment prices and packages','/about':'About PharmaRegen','/practitioners':'Meet your practitioner','/science':'The science behind our treatments','/faq':'Frequently asked questions','/contact':'Contact the clinic','/preparation':'Before your appointment','/aftercare':'After your visit','/journal':'The journal','/privacy':'Privacy notice','/cookies':'Cookies and storage','/terms':'Booking and cancellation terms','/accessibility':'Accessibility',...Object.fromEntries(guides.map(([slug,title])=>['/journal/'+slug,title]))}
export function routes(services:Service[]){return {...pages,...Object.fromEntries(services.map(s=>['/treatments/'+s.id,s.name]))}}
export const siteConfig = {Home:1,Booking:1,Catalogue:1,Treatment:1,About:1,Contact:1,Dashboard:1,Navigation:1,Footer:1,Cards:1,Confirmation:1,Science:1}
export type Layout = typeof siteConfig
export type Group = keyof Layout
export function layout(values:unknown):Layout{
 const result={...siteConfig}
 if(values&&typeof values==='object')for(const key of Object.keys(result) as Group[]){
 const n=(values as Layout)[key]
 if(Number.isInteger(n)&&n>=1&&n<=(key==='Home'?20:['About','Contact','Science','Confirmation'].includes(key)?5:10))result[key]=n}
 return result
}
