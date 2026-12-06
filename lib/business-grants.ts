// Official provider information reviewed 6 December 2026. Do not infer a new round.
export const GRANTS_REVIEWED = "6 December 2026";
export const grants = [
 {id:"swef-start",name:"SWEF Enterprise Fund — start-up grant",status:"Listed as ongoing",amount:"Up to £500",source:"https://communityfoundationni.org/grants/swef-enterprise-fund-start-up-grant/",type:"Charitable funding",fit:"Website or booking-system build may be considered.",criteria:"NI residents aged 18–30 facing financial barriers, majority ownership, pre-revenue or under £500 monthly revenue, plans to generate revenue within three months. Item value must not exceed £2,000; business bank-account arrangements required.",caution:"Sector exclusions and additional ownership criteria apply. Provider assesses the business and proposal."},
 {id:"swef-business",name:"SWEF Enterprise Fund — business grant",status:"Listed as ongoing",amount:"Up to £2,000",source:"https://communityfoundationni.org/grants/swef-enterprise-fund-business-grant/",type:"Charitable funding",fit:"Website or booking-system build may be considered; general app/software development is excluded.",criteria:"NI residents aged 18–30 facing financial barriers, majority ownership, business bank account and trading less than 2.5 years. Item cost no more than £10,000.",caution:"Award depends on the business opportunity, finances and other criteria. No retrospective purchases."},
 {id:"go-succeed",name:"Go Succeed grant",status:"Previous round closed",amount:"Previously up to £4,000",source:"https://go-succeed.com/gs-grants/",details:"https://go-succeed.com/grants/",type:"Council-led business support",fit:"Previous terms included eligible one-off website and e-commerce development costs.",criteria:"Past scheme required active trading in the council area, at least 60% of mentoring completed, a growth barrier and appropriate employment potential; fewer than 50 FTEs.",caution:"Prior awards and core business expenditure exclusions apply. No next round confirmed; do not start before a formal accepted offer. Previous funding was reimbursed after completion."},
 {id:"rural",name:"Rural Business Development Grant Scheme",status:"2026/27 applications closed",amount:"Previously £500–£7,500",source:"https://www.daera-ni.gov.uk/articles/rural-business-development-grant-scheme-rbdgs-guidance-applicants",type:"DAERA / local councils",fit:"Previous scheme covered transactional e-commerce sites, not informational websites.",criteria:"Previous round: trading rural microbusinesses, fewer than 10 FTEs, eligible capital spend £1,000–£30,000 and compulsory pre-funding workshop.",caution:"Applications closed at noon on 30 July 2026. No future round is assumed. Do not spend before an offer; other eligibility and procurement rules apply."},
 {id:"invest-ni",name:"Invest NI digitalisation solutions",status:"Contact adviser",amount:"Assessed individually",source:"https://www.investni.com/support-for-business/digitalisation-solutions",type:"Business advisory support",fit:"Potential support for qualifying management information systems; not a general website grant.",criteria:"Financial assistance is for Invest NI clients and projects demonstrating significant digital transformation of business processes.",caution:"Adviser appraisal required; no universal grant rate or award promised."},
 {id:"lep",name:"Antrim and Newtownabbey LEP Business Digitisation",status:"Check with council",amount:"Current award not confirmed",source:"https://www.nibusinessinfo.co.uk/business-support/lep-business-digitisation-programme",type:"Local programme",fit:"Small digital upgrades for local businesses and social enterprises; ask whether your proposed expenditure qualifies.",criteria:"Antrim and Newtownabbey businesses; current intake, scope and award rules must be confirmed directly.",caution:"Do not assume the previous programme is currently accepting applications."}
] as const;
export type GrantInputs = {ni:boolean;age:string;stage:string;barrier:boolean;ownership:boolean;bank:boolean;project:string;rural:boolean;mentoring:boolean;invest:boolean};
export function potentialSchemes(v:GrantInputs):string[] {
 if(!v.ni)return [];
 const hits:string[]=[];
 if(v.age==="18-30"&&v.barrier&&v.ownership&&v.bank&&v.project!=="software") {
  if(v.stage==="early") hits.push("swef-start");
  if(v.stage==="young") hits.push("swef-business");
 }
 if(v.invest&&v.project==="software") hits.push("invest-ni");
 return hits;
}
export function illustration(scheme:string,cost:number) {
 if(!Number.isFinite(cost)||cost<=0)return null;
 if(scheme==="rural"&&(cost<1000||cost>30000))return null;
 if(scheme==="swef-start"&&cost>2000)return null;
 if(scheme==="swef-business"&&cost>10000)return null;
 if(!["go-succeed","rural","swef-start","swef-business"].includes(scheme))return null;
 const amount=scheme==="rural"?Math.min(cost*.5,7500):scheme==="go-succeed"?Math.min(cost*.5,4000):scheme==="swef-start"?Math.min(cost,500):Math.min(cost,2000);
 return {amount,contribution:cost-amount};
}
