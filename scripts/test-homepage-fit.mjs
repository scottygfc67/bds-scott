import { chromium } from "playwright";
import { spawn } from "node:child_process";
import assert from "node:assert/strict";
const port = 3117;
const url = process.env.HOMEPAGE_TEST_URL || "http://127.0.0.1:"+port;
const server = process.env.HOMEPAGE_TEST_URL ? undefined : spawn(process.execPath,["node_modules/next/dist/bin/next","start","-p",String(port),"-H","127.0.0.1"],{stdio:"inherit"});
const sizes=[[320,568],[375,667],[390,740],[430,820],[768,900],[1024,768],[1440,800],[1920,1080]];
let browser;
try {
 for(let i=0;i<60;i++){try{if((await fetch(url)).ok)break;}catch{}await new Promise(r=>setTimeout(r,500));}
 browser=await chromium.launch({headless:true,...(process.env.CHROMIUM_EXECUTABLE_PATH?{executablePath:process.env.CHROMIUM_EXECUTABLE_PATH}:{})});
 for(const [width,height] of sizes){
  const page=await browser.newPage({viewport:{width,height},reducedMotion:"reduce"});
  await page.goto(url,{waitUntil:"domcontentloaded"});
  await page.evaluate(()=>document.fonts.ready);
  await page.waitForFunction(()=>[...document.querySelectorAll("main[data-studio-home] > section, main[data-studio-home] + footer")].length===9 && [...document.querySelectorAll("main[data-studio-home] > section, main[data-studio-home] + footer")].every(el=>el.getBoundingClientRect().height>0));
  await page.waitForTimeout(200);
  const rows=await page.locator("main[data-studio-home] > section, main[data-studio-home] + footer").evaluateAll(els=>els.map(el=>({section:el.id||el.getAttribute("aria-labelledby")||"footer",height:Math.ceil(el.getBoundingClientRect().height)})));
  console.log(width+"x"+height, JSON.stringify(rows));
  assert(await page.evaluate(()=>document.documentElement.scrollWidth<=innerWidth+1),"Horizontal overflow at "+width);
  // Prefer natural growth to cutting off expanded content, but measure the
  // default experience and the alternate portfolio, service and process states.
  for(const row of rows)assert(row.height>0 && row.height<=height+3,`${width}x${height} ${row.section} is ${row.height}px tall`);
  const admin=page.locator("#website-admin-demo");
  await admin.getByRole("textbox",{name:"Homepage headline"}).fill("A better website");
  await admin.getByRole("button",{name:"Publish changes"}).click();
  assert(await admin.getByRole("heading",{name:"A better website"}).isVisible());
  if(width<=760)await admin.getByRole("button",{name:"Edit website",exact:true}).click();
  await admin.getByRole("button",{name:"Reset",exact:true}).click();
  const workflow=page.locator("#integrations");
  for(const [tab,action] of [["Bookings","Simulate a booking"],["Enquiries","Simulate an enquiry"],["Content updates","Simulate an update"]]){
   const control=workflow.getByRole("button",{name:tab,exact:true});if(await control.getAttribute("aria-pressed")!=="true")await control.click();
   await workflow.getByRole("button",{name:action,exact:true}).click();
   assert((await workflow.getByRole("status").innerText()).includes("successfully"));
  }
  const form=page.locator("#project-form");
  await form.getByLabel("Your name").fill("Preview QA");
  await form.getByLabel("Email address").fill("qa@example.com");
  await form.getByRole("button",{name:"Continue"}).click();
  await form.getByText("New website",{exact:true}).click();
  await form.getByLabel("Tell us about the project.").fill("Testing layout only, not sending an enquiry.");
  await form.getByRole("button",{name:"Continue"}).click();
  await form.getByLabel("What level of investment are you considering?").selectOption("Not sure yet");
  await form.getByLabel("When would you ideally like to get started?").selectOption("Just exploring");
  // Never submit a real enquiry in layout QA.
  await page.close();
 }
}finally{await browser?.close();server?.kill();}
