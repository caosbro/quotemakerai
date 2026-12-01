const CONFIG={
  pin:"2460",
  minCharge:0,
  multiplier:1.5,
  waste:{
    mixed:{label:"Mixed Waste",unit:"tonne",price:200},
    wood:{label:"Wood",unit:"tonne",price:130},
    soil:{label:"Soil",unit:"tonne",price:80},
    rubble:{label:"Rubble",unit:"tonne",price:80},
    pops:{label:"POPs Waste",unit:"tonne",price:300},
    mattresses:{label:"Mattresses",unit:"each",price:40},
    fridges:{label:"Fridges",unit:"each",price:50}
  },
  common:{
    "2 Seater Sofa":.08,"3 Seater Sofa":.11,"Washing Machine":.07,"Tumble Dryer":.06,
    "Fridge Freezer":.10,"Single Mattress":.025,"Double Mattress":.035,"Wardrobe":.08,
    "Chest of Drawers":.05,"Black Bags":.02,"Carpet":.05,"Garden Waste":.08,"Builders Waste":.10
  },
  weights:{
    "2 Seater Sofa":"0.08 t","3 Seater Sofa":"0.11 t","Washing Machine":"0.07 t","Tumble Dryer":"0.06 t",
    "Fridge Freezer":"0.10 t","Single Mattress":"0.025 t","Double Mattress":"0.035 t","Wardrobe":"0.08 t",
    "Chest of Drawers":"0.05 t","Black Bags":"0.02 t each","Carpet":"0.05 t","Garden Waste":"0.08 t","Builders Waste":"0.10 t"
  }
};
const DEFAULT_DISPOSAL_COSTS=Object.fromEntries(Object.entries(CONFIG.waste).map(([k,v])=>[k,v.price]));
const DEFAULT_LOAD_LABOUR=0;
const DEFAULT_BUSINESS={name:"Evans Property Clearance",phone:"07954130766",email:"evanspropertyclearance@gmail.com",facebook:"https://www.facebook.com/share/1KGfWEi6iV/?mibextid=wwXIfr",googleReview:"https://g.page/r/CRI_c2kgf5hBECE/review"};
const DEFAULT_APP_SETTINGS={
  multiplier:1.5,minCharge:0,loadLabour:0,
  fullHouse:{bedroomBase:[0,700,1000,1400,1750,2100,2500,2900,3300],extraReception:100,extraBathroom:75,noKitchen:-100,front:[0,150,200,300],back:[0,250,350,500,650],garage:200,shed:150,loft:150,heavy:200,extraWaste:250,extraLoad:250},
  ui:{quickOrder:["calculate","clear","save","whatsapp","pdf","saved","customer","weights","ai"],quickVisible:{calculate:true,clear:true,save:true,whatsapp:true,pdf:true,saved:true,customer:true,weights:true,ai:true},quoteOrder:["customer","fullHouse","waste","common","extras","price","link","document","payment"],customerOrder:["logo","title","subtitle","price","accept","decline","pdf","owner"],quoteVisible:{customer:true,fullHouse:true,waste:true,common:true,extras:true,price:true,link:true,document:true,payment:true},customerVisible:{logo:true,title:true,subtitle:true,price:true,accept:true,decline:true,pdf:true,owner:true},texts:{customerHeading:"Customer",fullHouseHeading:"🏠 Complete Property Clearance",fullHouseDescription:"For a property that needs completely emptying and left ready to put on the market. Pricing covers the house contents, with gardens, garage, loft and other work added only when required.",wasteHeading:"Waste",commonHeading:"Common items",extrasHeading:"Extra charges",priceHeading:"Price",linkHeading:"🔗 Customer quote link",documentHeading:"PDF document",paymentHeading:"Payment",fullHouseToggle:"Use Complete Property Clearance pricing",quotePreviewLabel:"Customer quote",linkDescription:"Create a shareable link showing the customer price only. Your costs and profit stay hidden.",createLink:"🔗 CREATE QUOTE LINK",paymentMethodLabel:"Payment method",paymentStatusLabel:"Payment status",customerTitle:"EVANS PROPERTY CLEARANCE",customerSubtitle:"Waste Removal Quote",acceptButton:"✅ ACCEPT QUOTE",declineButton:"❌ DECLINE / ASK A QUESTION",customerPdfButton:"MAKE PDF QUOTE",ownerButton:"OWNER VIEW"}},
  pdf:{
    subtitle:"Professional Waste Removal & Property Clearance",
    quoteHeading:"QUOTATION",invoiceHeading:"INVOICE",
    customerHeading:"Customer details",itemsQuoteHeading:"Quote items",itemsInvoiceHeading:"Invoice items",
    totalQuoteLabel:"TOTAL",totalInvoiceLabel:"AMOUNT DUE",paymentQuoteHeading:"Payment",paymentInvoiceHeading:"Payment details",
    bankHeading:"Bank transfer details",bankAccountName:"Kyle Evans",bankSortCode:"04-29-09",bankAccountNumber:"60851333",
    notesHeading:"Job notes",termsHeading:"Terms & conditions",
    quoteTerms:["This quotation is based on the information and/or photographs provided at the time of quoting.","The final price may change if the amount or type of waste differs substantially from the quotation.","Additional work or waste not included in this quotation may incur an additional charge.","Payment is due as agreed with Evans Property Clearance."],
    invoiceTerms:["This invoice relates to the property clearance / waste removal services described above.","Any additional work or waste not included in the agreed work may incur an additional charge.","Please retain this invoice for your records.","Payment is due as agreed with Evans Property Clearance."],
    paidText:"This invoice has been paid in full.",outstandingText:"Payment is outstanding. Please use the payment details below.",
    reviewHeading:"Happy with our service? We'd really appreciate a review.",reviewSubheading:"Leave a review on:",thankYou:"Thank you for choosing Evans Property Clearance.",
    showPhone:true,showEmail:true,showCustomerPhone:true,showAddress:true,showNotes:true,showPayment:true,showBankDetails:true,showTerms:true,showReview:true,
    headerColor:"#111827",textColor:"#111827",mutedColor:"#5a5a5a",logoX:14,logoY:7,logoWidth:24,logoHeight:24,
    layout:{header:{x:0,y:0},document:{x:16,y:51},customer:{x:16,y:77},items:{x:16,y:112},total:{x:120,y:150},payment:{x:16,y:166},notes:{x:16,y:215},terms:{x:16,y:245},review:{x:16,y:268},footer:{x:16,y:286}}
  }
};
function cloneDefaultSettings(){return JSON.parse(JSON.stringify(DEFAULT_APP_SETTINGS))}
function getAppSettings(){try{const saved=JSON.parse(localStorage.getItem("epc_app_settings")||"null");return mergeSettings(cloneDefaultSettings(),saved||{})}catch{return cloneDefaultSettings()}}
function mergeSettings(base,saved){if(!saved||typeof saved!=="object")return base;Object.keys(saved).forEach(k=>{if(saved[k]&&typeof saved[k]==="object"&&!Array.isArray(saved[k])&&base[k]&&typeof base[k]==="object"&&!Array.isArray(base[k]))base[k]=mergeSettings(base[k],saved[k]);else base[k]=saved[k]});return base}
function saveAppSettings(settings){localStorage.setItem("epc_app_settings",JSON.stringify(settings));idbSet("epc_app_settings",settings)}
function resetAppSettings(){if(!confirm("Reset ALL custom Owner Menu settings, PDF wording/layout, quote-builder/customer-view layout, pricing controls and visibility options to the original defaults? Saved quotes and jobs will NOT be deleted."))return;localStorage.removeItem("epc_app_settings");localStorage.removeItem("epc_disposal_costs");localStorage.removeItem("epc_load_labour");Object.entries(DEFAULT_DISPOSAL_COSTS).forEach(([k,v])=>{if(CONFIG.waste[k])CONFIG.waste[k].price=v});loadDisposalCosts();renderDisposalCostSettings();renderAppSettings();renderAdvancedPricingSettings();buildWaste();buildCommon();buildExtras();applyOwnerCustomizations();recalc();toast("All Owner settings reset to defaults ✓")}
function getPdfSettings(){return getAppSettings().pdf}
const UI_SECTION_NAMES={customer:"Customer details",fullHouse:"Complete property clearance",waste:"Waste",common:"Common items",extras:"Extra charges",price:"Price",link:"Customer quote link",document:"PDF document",payment:"Payment"};
const UI_CUSTOMER_NAMES={logo:"Logo",title:"Business title",subtitle:"Subtitle",price:"Price",accept:"Accept button",decline:"Decline/question button",pdf:"Customer PDF button",owner:"Owner view button"};
function escAttr(v){return String(v??"").replace(/&/g,"&amp;").replace(/</g,"&lt;").replace(/>/g,"&gt;").replace(/"/g,"&quot;")}
function renderUiCustomization(){const s=getAppSettings(),u=s.ui||cloneDefaultSettings().ui,box=$("uiCustomization");if(!box)return;const qv=u.quickVisible||{};const quickNames={calculate:"Calculate",clear:"Clear quote",save:"Save quote",whatsapp:"Send WhatsApp",pdf:"Make PDF",saved:"Saved quotes",customer:"Customer view",weights:"Weight guide",ai:"AI estimate"};const quickRows=(u.quickOrder||[]).map(k=>`<div class="ui-sort-row" draggable="true" data-ui-quick="${k}"><span>☷</span><strong>${quickNames[k]||k}</strong><label><input type="checkbox" data-ui-qkvis="${k}" ${qv[k]!==false?"checked":""}> Show</label></div>`).join("");const qr=u.quoteOrder.map(k=>`<div class="ui-sort-row" draggable="true" data-ui-quote="${k}"><span>☷</span><strong>${UI_SECTION_NAMES[k]||k}</strong><label><input type="checkbox" data-ui-qvis="${k}" ${u.quoteVisible[k]!==false?"checked":""}> Show</label></div>`).join("");const cr=u.customerOrder.map(k=>`<div class="ui-sort-row" draggable="true" data-ui-customer="${k}"><span>☷</span><strong>${UI_CUSTOMER_NAMES[k]||k}</strong><label><input type="checkbox" data-ui-cvis="${k}" ${u.customerVisible[k]!==false?"checked":""}> Show</label></div>`).join("");const t=u.texts;box.innerHTML=`<h3>🧩 Quote builder & customer view control</h3><p class="muted">Hide anything you do not want, or drag ☷ to change the order. Wording changes apply to the quote-making screen and customer view.</p><h4>Top quote action buttons</h4><div id="quickUiSort">${quickRows}</div><h4>Quote-making stage</h4><div id="quoteUiSort">${qr}</div><h4>Customer view</h4><div id="customerUiSort">${cr}</div><h4>Customer-facing wording</h4><div class="grid">${Object.entries(t).map(([k,v])=>`<label>${k.replace(/([A-Z])/g,' $1').replace(/^./,x=>x.toUpperCase())}<input data-ui-text="${k}" value="${escAttr(v)}"></label>`).join("")}</div><div class="settings-actions"><button class="primary" id="saveUiCustomizationBtn" type="button">💾 SAVE QUOTE / CUSTOMER SETTINGS</button><button id="resetUiCustomizationBtn" type="button">↩️ RESET QUOTE / CUSTOMER SETTINGS</button></div>`;const setup=id=>{const el=$(id);if(!el)return;let dragged=null;el.querySelectorAll('.ui-sort-row').forEach(r=>{r.addEventListener('dragstart',()=>{dragged=r;r.classList.add('dragging')});r.addEventListener('dragend',()=>{r.classList.remove('dragging');dragged=null});r.addEventListener('dragover',e=>{e.preventDefault();if(!dragged||dragged===r)return;const rect=r.getBoundingClientRect();el.insertBefore(dragged,e.clientY>rect.top+rect.height/2?r.nextSibling:r)})})};setup('quickUiSort');setup('quoteUiSort');setup('customerUiSort');$("saveUiCustomizationBtn").onclick=saveUiCustomization;$("resetUiCustomizationBtn").onclick=()=>{const s=getAppSettings();s.ui=cloneDefaultSettings().ui;saveAppSettings(s);renderAppSettings();applyOwnerCustomizations();toast('Quote/customer settings reset ✓')};}
function saveUiCustomization(){const s=getAppSettings(),u=s.ui||cloneDefaultSettings().ui;u.quickOrder=[...$("quickUiSort").querySelectorAll("[data-ui-quick]")].map(x=>x.dataset.uiQuick);u.quickVisible={};document.querySelectorAll("[data-ui-qkvis]").forEach(x=>u.quickVisible[x.dataset.uiQkvis]=x.checked);u.quoteOrder=[...$("quoteUiSort").querySelectorAll('[data-ui-quote]')].map(x=>x.dataset.uiQuote);u.customerOrder=[...$("customerUiSort").querySelectorAll('[data-ui-customer]')].map(x=>x.dataset.uiCustomer);u.quoteVisible={};u.customerVisible={};document.querySelectorAll('[data-ui-qvis]').forEach(x=>u.quoteVisible[x.dataset.uiQvis]=x.checked);document.querySelectorAll('[data-ui-cvis]').forEach(x=>u.customerVisible[x.dataset.uiCvis]=x.checked);document.querySelectorAll('[data-ui-text]').forEach(x=>u.texts[x.dataset.uiText]=x.value);s.ui=u;saveAppSettings(s);applyOwnerCustomizations();toast('Quote/customer settings saved ✓')}
function applyOwnerCustomizations(){const s=getAppSettings(),u=s.ui||cloneDefaultSettings().ui,t=u.texts||{};const qa=$("quick-actions")||$(".quick-actions"),qmap={calculate:"calculateBtn",clear:"clearBtn",save:"saveBtn",whatsapp:"whatsappBtn",pdf:"pdfBtn",saved:"savedBtn",customer:"customerBtn",weights:"weightsBtn",ai:"aiPictureBtn"};if(qa){const qnodes={};Object.entries(qmap).forEach(([k,id])=>{const n=$(id);if(n){qnodes[k]=n;n.classList.toggle("hidden",u.quickVisible?.[k]===false)}});(u.quickOrder||Object.keys(qmap)).forEach(k=>{if(qnodes[k])qa.appendChild(qnodes[k])})}const anchor=$("quoteBuilderSections");if(anchor){const map={customer:'quoteSectionCustomer',fullHouse:'quoteSectionFullHouse',waste:'quoteSectionWaste',common:'quoteSectionCommon',extras:'quoteSectionExtras',price:'quoteSectionPrice',link:'quoteSectionLink',document:'quoteSectionDocument',payment:'quoteSectionPayment'};const nodes={};Object.entries(map).forEach(([k,id])=>{const n=$(id);if(n){nodes[k]=n;n.classList.toggle('hidden',u.quoteVisible[k]===false)}});u.quoteOrder.forEach(k=>{if(nodes[k])anchor.appendChild(nodes[k])})}const ids={customerSectionHeading:'customerHeading',fullHouseHeading:'fullHouseHeading',fullHouseDescription:'fullHouseDescription',wasteHeading:'wasteHeading',commonHeading:'commonHeading',extrasHeading:'extrasHeading',priceHeading:'priceHeading',linkHeading:'linkHeading',documentHeading:'documentHeading',paymentHeading:'paymentHeading',fullHouseToggleText:'fullHouseToggle',quotePreviewLabel:'quotePreviewLabel',linkDescription:'linkDescription',createLinkBtn:'createLink',paymentMethodLabel:'paymentMethodLabel',paymentStatusLabel:'paymentStatusLabel',customerTitle:'customerTitle',customerSubtitle:'customerSubtitle',acceptQuoteBtn:'acceptButton',declineQuoteBtn:'declineButton',customerPdfBtn:'customerPdfButton',backOwnerBtn:'ownerButton'};Object.entries(ids).forEach(([id,key])=>{const e=$(id);if(e&&t[key]!==undefined)e.textContent=t[key]});const cs=$("customerCardContent");if(cs){const map={logo:'customerLogo',title:'customerTitle',subtitle:'customerSubtitle',price:'customerPriceDisplay',accept:'acceptQuoteBtn',decline:'declineQuoteBtn',pdf:'customerPdfBtn',owner:'backOwnerBtn'};const nodes={};Object.entries(map).forEach(([k,id])=>{const n=$(id);if(n){nodes[k]=n;n.classList.toggle('hidden',u.customerVisible[k]===false)}});u.customerOrder.forEach(k=>{if(nodes[k])cs.appendChild(nodes[k])})}updateDocumentType();}
function renderAppSettings(){
  const s=getAppSettings(), p=s.pdf;
  const set=(id,v)=>{const e=$(id);if(e)e.value=v??""};
  set("multiplierSetting",s.multiplier);set("minChargeSetting",s.minCharge);set("loadLabourSetting2",s.loadLabour);
  set("pdfSubtitleSetting",p.subtitle);set("pdfHeaderColorSetting",p.headerColor);set("pdfTextColorSetting",p.textColor);set("pdfMutedColorSetting",p.mutedColor);set("pdfLogoXSetting",p.logoX);set("pdfLogoYSetting",p.logoY);set("pdfLogoWidthSetting",p.logoWidth);set("pdfLogoHeightSetting",p.logoHeight);set("pdfQuoteHeadingSetting",p.quoteHeading);set("pdfInvoiceHeadingSetting",p.invoiceHeading);set("pdfCustomerHeadingSetting",p.customerHeading);set("pdfQuoteItemsHeadingSetting",p.itemsQuoteHeading);set("pdfInvoiceItemsHeadingSetting",p.itemsInvoiceHeading);set("pdfQuoteTotalLabelSetting",p.totalQuoteLabel);set("pdfInvoiceTotalLabelSetting",p.totalInvoiceLabel);set("pdfPaymentQuoteHeadingSetting",p.paymentQuoteHeading);set("pdfPaymentInvoiceHeadingSetting",p.paymentInvoiceHeading);set("pdfBankHeadingSetting",p.bankHeading);set("pdfBankNameSetting",p.bankAccountName);set("pdfSortCodeSetting",p.bankSortCode);set("pdfAccountNumberSetting",p.bankAccountNumber);set("pdfNotesHeadingSetting",p.notesHeading);set("pdfTermsHeadingSetting",p.termsHeading);set("pdfPaidTextSetting",p.paidText);set("pdfOutstandingTextSetting",p.outstandingText);set("pdfReviewHeadingSetting",p.reviewHeading);set("pdfReviewSubheadingSetting",p.reviewSubheading);set("pdfThankYouSetting",p.thankYou);
  const quoteTerms=$("pdfQuoteTermsSetting"), invoiceTerms=$("pdfInvoiceTermsSetting");if(quoteTerms)quoteTerms.value=p.quoteTerms.join("\n");if(invoiceTerms)invoiceTerms.value=p.invoiceTerms.join("\n");
  ["showPhone","showEmail","showCustomerPhone","showAddress","showNotes","showPayment","showBankDetails","showTerms","showReview"].forEach(k=>{const e=$("pdf"+k.charAt(0).toUpperCase()+k.slice(1)+"Setting");if(e)e.checked=Boolean(p[k])});
  renderPdfLayoutEditor(); renderUiCustomization();
}
function saveAllOwnerSettings(){
  const s=getAppSettings(), p=s.pdf;
  const n=(id,def)=>{const v=Number($(id)?.value);return Number.isFinite(v)&&v>=0?v:def};
  s.multiplier=n("multiplierSetting",s.multiplier);s.minCharge=n("minChargeSetting",s.minCharge);s.loadLabour=n("loadLabourSetting2",s.loadLabour);
  const text=(id,def)=>($(id)?.value??def).trim();
  p.subtitle=text("pdfSubtitleSetting",p.subtitle);p.headerColor=text("pdfHeaderColorSetting",p.headerColor);p.textColor=text("pdfTextColorSetting",p.textColor);p.mutedColor=text("pdfMutedColorSetting",p.mutedColor);p.logoX=n("pdfLogoXSetting",p.logoX);p.logoY=n("pdfLogoYSetting",p.logoY);p.logoWidth=n("pdfLogoWidthSetting",p.logoWidth);p.logoHeight=n("pdfLogoHeightSetting",p.logoHeight);p.quoteHeading=text("pdfQuoteHeadingSetting",p.quoteHeading);p.invoiceHeading=text("pdfInvoiceHeadingSetting",p.invoiceHeading);p.customerHeading=text("pdfCustomerHeadingSetting",p.customerHeading);p.itemsQuoteHeading=text("pdfQuoteItemsHeadingSetting",p.itemsQuoteHeading);p.itemsInvoiceHeading=text("pdfInvoiceItemsHeadingSetting",p.itemsInvoiceHeading);p.totalQuoteLabel=text("pdfQuoteTotalLabelSetting",p.totalQuoteLabel);p.totalInvoiceLabel=text("pdfInvoiceTotalLabelSetting",p.totalInvoiceLabel);p.paymentQuoteHeading=text("pdfPaymentQuoteHeadingSetting",p.paymentQuoteHeading);p.paymentInvoiceHeading=text("pdfPaymentInvoiceHeadingSetting",p.paymentInvoiceHeading);p.bankHeading=text("pdfBankHeadingSetting",p.bankHeading);p.bankAccountName=text("pdfBankNameSetting",p.bankAccountName);p.bankSortCode=text("pdfSortCodeSetting",p.bankSortCode);p.bankAccountNumber=text("pdfAccountNumberSetting",p.bankAccountNumber);p.notesHeading=text("pdfNotesHeadingSetting",p.notesHeading);p.termsHeading=text("pdfTermsHeadingSetting",p.termsHeading);p.paidText=text("pdfPaidTextSetting",p.paidText);p.outstandingText=text("pdfOutstandingTextSetting",p.outstandingText);p.reviewHeading=text("pdfReviewHeadingSetting",p.reviewHeading);p.reviewSubheading=text("pdfReviewSubheadingSetting",p.reviewSubheading);p.thankYou=text("pdfThankYouSetting",p.thankYou);
  p.quoteTerms=(($("pdfQuoteTermsSetting")?.value||"").split("\n").map(x=>x.trim()).filter(Boolean));p.invoiceTerms=(($("pdfInvoiceTermsSetting")?.value||"").split("\n").map(x=>x.trim()).filter(Boolean));
  ["showPhone","showEmail","showCustomerPhone","showAddress","showNotes","showPayment","showBankDetails","showTerms","showReview"].forEach(k=>{const e=$("pdf"+k.charAt(0).toUpperCase()+k.slice(1)+"Setting");p[k]=e?e.checked:p[k]});
  saveAppSettings(s);localStorage.setItem("epc_load_labour",String(s.loadLabour));idbSet("epc_load_labour",s.loadLabour);renderAppSettings();recalc();toast("Owner settings saved ✓")
}
function renderPdfLayoutEditor(){const p=getPdfSettings(),el=$("pdfLayoutEditor");if(!el)return;const names={header:"Header",document:"Document title",customer:"Customer details",items:"Items",total:"Total",payment:"Payment",notes:"Job notes",terms:"Terms",review:"Review request",footer:"Thank-you footer"};el.innerHTML=Object.entries(p.layout).map(([k,v])=>`<div class="pdf-layout-row"><strong>${names[k]||k}</strong><label>X (mm)<input data-pdf-x="${k}" type="number" min="0" max="190" step="1" value="${v.x}"></label><label>Y (mm)<input data-pdf-y="${k}" type="number" min="0" max="290" step="1" value="${v.y}"></label></div>`).join("")+`<div class="pdf-mini-preview" id="pdfMiniPreview"></div><button type="button" id="savePdfLayoutBtn" class="primary">💾 SAVE PDF POSITIONS</button><button type="button" id="resetPdfLayoutBtn">↩️ RESET PDF LAYOUT ONLY</button>`;const prev=$("pdfMiniPreview");Object.entries(p.layout).forEach(([k,v])=>{const b=document.createElement("div");b.className="pdf-mini-block";b.dataset.block=k;b.textContent=names[k]||k;b.style.left=(v.x/210*100)+"%";b.style.top=(v.y/297*100)+"%";prev.appendChild(b)});prev.querySelectorAll(".pdf-mini-block").forEach(b=>{let sx,sy,sl,st;b.addEventListener("pointerdown",e=>{e.preventDefault();b.setPointerCapture(e.pointerId);sx=e.clientX;sy=e.clientY;sl=b.offsetLeft;st=b.offsetTop;b._drag={sx,sy,sl,st}});b.addEventListener("pointermove",e=>{if(!b._drag)return;const r=prev.getBoundingClientRect(),x=Math.max(0,Math.min(r.width-b.offsetWidth,b._drag.sl+e.clientX-b._drag.sx)),y=Math.max(0,Math.min(r.height-b.offsetHeight,b._drag.st+e.clientY-b._drag.sy));b.style.left=(x/r.width*100)+"%";b.style.top=(y/r.height*100)+"%";const key=b.dataset.block;const xi=document.querySelector(`[data-pdf-x="${key}"]`),yi=document.querySelector(`[data-pdf-y="${key}"]`);if(xi)xi.value=Math.round(x/r.width*210);if(yi)yi.value=Math.round(y/r.height*297)});b.addEventListener("pointerup",()=>{b._drag=null})});$("savePdfLayoutBtn").onclick=()=>{const s=getAppSettings();Object.keys(s.pdf.layout).forEach(k=>{const x=Number(document.querySelector(`[data-pdf-x="${k}"]`)?.value),y=Number(document.querySelector(`[data-pdf-y="${k}"]`)?.value);if(Number.isFinite(x))s.pdf.layout[k].x=Math.max(0,Math.min(210,x));if(Number.isFinite(y))s.pdf.layout[k].y=Math.max(0,Math.min(297,y));});saveAppSettings(s);renderPdfLayoutEditor();toast("PDF layout saved ✓")};$("resetPdfLayoutBtn").onclick=()=>{const s=getAppSettings();s.pdf.layout=cloneDefaultSettings().pdf.layout;saveAppSettings(s);renderPdfLayoutEditor();toast("PDF layout reset ✓")}}

function getBusiness(){try{return {...DEFAULT_BUSINESS,...JSON.parse(localStorage.getItem("epc_business")||"{}")}}catch{return {...DEFAULT_BUSINESS}}}
function loadBusinessSettings(){const b=getBusiness();if($("businessNameSetting"))$("businessNameSetting").value=b.name;if($("businessPhoneSetting"))$("businessPhoneSetting").value=b.phone;if($("businessEmailSetting"))$("businessEmailSetting").value=b.email;if($("facebookPageSetting"))$("facebookPageSetting").value=b.facebook||"";if($("googleReviewSetting"))$("googleReviewSetting").value=b.googleReview||DEFAULT_BUSINESS.googleReview}
function saveBusinessSettings(){const name=$("businessNameSetting").value.trim(),phone=$("businessPhoneSetting").value.trim(),email=$("businessEmailSetting").value.trim(),facebook=$("facebookPageSetting")?.value.trim()||"",googleReview=$("googleReviewSetting")?.value.trim()||"";if(!name||!phone||!email){toast("Complete all business details");return}if(facebook&&!/^https?:\/\/([a-z0-9-]+\.)?facebook\.com\//i.test(facebook)){toast("Enter a valid Facebook page link");return}if(!googleReview||!/^https?:\/\//i.test(googleReview)){toast("Enter a valid Google review link");return}const business={name,phone,email,facebook,googleReview};localStorage.setItem("epc_business",JSON.stringify(business));idbSet("epc_business",business);toast("Business details saved ✓");renderDashboard()}

function loadOwnerPin(){
  try{
    const saved=localStorage.getItem("epc_owner_pin");
    if(saved && /^\d{4,8}$/.test(saved)) CONFIG.pin=saved;
  }catch{}
}
function changeOwnerPin(){
  const next=$("newOwnerPin").value.trim();
  const confirm=$("confirmOwnerPin").value.trim();
  if(!/^\d{4,8}$/.test(next)){toast("Passcode must be 4 to 8 numbers");return}
  if(next!==confirm){toast("Passcodes do not match");return}
  if(next===CONFIG.pin){toast("Enter a different passcode");return}
  CONFIG.pin=next;
  localStorage.setItem("epc_owner_pin",next);idbSet("epc_owner_pin",next);
  $("newOwnerPin").value="";$("confirmOwnerPin").value="";
  toast("Owner passcode changed ✓");
}
loadOwnerPin();
function getLoadLabour(){try{const n=Number(getAppSettings().loadLabour);return Number.isFinite(n)&&n>=0?n:DEFAULT_LOAD_LABOUR}catch{return DEFAULT_LOAD_LABOUR}}
function loadDisposalCosts(){
  try{
    const saved=JSON.parse(localStorage.getItem("epc_disposal_costs")||"null");
    if(saved&&typeof saved==="object"){
      Object.keys(CONFIG.waste).forEach(k=>{const n=Number(saved[k]);if(Number.isFinite(n)&&n>=0)CONFIG.waste[k].price=n;});
    }
  }catch{}
}
function renderAdvancedPricingSettings(){
 const s=getAppSettings(),fh=s.fullHouse,fp=$("fullHousePricingSettings"),cw=$("commonWeightSettings"),ex=$("extraPriceSettings");
 if(fp){
  const base=fh.bedroomBase.map((v,i)=>'<label>'+i+' bedroom base (£)<input data-fh-base="'+i+'" type="number" min="0" step="1" value="'+v+'"></label>').join('');
  const adds=[['extraReception','Extra reception'],['extraBathroom','Extra bathroom'],['noKitchen','No kitchen adjustment'],['garage','Garage'],['shed','Shed'],['loft','Loft'],['heavy','Heavy'],['extraWaste','Extra waste'],['extraLoad','Extra load']].map(([k,n])=>'<label>'+n+' (£)<input data-fh="'+k+'" type="number" step="1" value="'+(fh[k]??0)+'"></label>').join('');
  fp.innerHTML='<div class="grid">'+base+adds+'</div>';
 }
 if(cw){cw.innerHTML=Object.entries(CONFIG.common).map(([name,w])=>'<label>'+escAttr(name)+'<input data-common-weight="'+escAttr(name)+'" type="number" min="0" step="0.001" value="'+w+'"></label>').join('');}
 if(ex){const vals=getAppSettings().extraPrices||{"Difficult access":20,"Upstairs flats":50,"Heavy lifting":50};ex.innerHTML=Object.entries(vals).map(([name,v])=>'<label>'+escAttr(name)+'<input data-extra-price="'+escAttr(name)+'" type="number" min="0" step="1" value="'+v+'"></label>').join('');}
}
function saveAdvancedPricing(){const s=getAppSettings(),fh=s.fullHouse;document.querySelectorAll('[data-fh-base]').forEach(e=>{const n=Number(e.value);if(Number.isFinite(n)&&n>=0)fh.bedroomBase[Number(e.dataset.fhBase)]=n});document.querySelectorAll('[data-fh]').forEach(e=>{const n=Number(e.value);if(Number.isFinite(n))fh[e.dataset.fh]=n});s.fullHouse=fh;s.commonWeights={};document.querySelectorAll('[data-common-weight]').forEach(e=>{const n=Number(e.value);if(Number.isFinite(n)&&n>=0){CONFIG.common[e.dataset.commonWeight]=n;s.commonWeights[e.dataset.commonWeight]=n}});Object.keys(CONFIG.common).forEach(name=>{CONFIG.weights[name]=name==='Black Bags'?`${CONFIG.common[name].toFixed(2)} t each`:`${CONFIG.common[name].toFixed(3)} t`});const extras={};document.querySelectorAll('[data-extra-price]').forEach(e=>{const n=Number(e.value);if(Number.isFinite(n)&&n>=0)extras[e.dataset.extraPrice]=n});s.extraPrices=extras;saveAppSettings(s);buildCommon();buildExtras();renderAdvancedPricingSettings();recalc();toast('Pricing controls saved ✓')}
function renderDisposalCostSettings(){
  const el=$("disposalCostSettings");
  if(!el)return;
  el.innerHTML=Object.entries(CONFIG.waste).map(([key,w])=>`<label class="cost-setting-row"><span>${w.label} <small>(${w.unit})</small></span><input data-disposal-cost="${key}" type="number" min="0" step="0.01" inputmode="decimal" value="${w.price}"></label>`).join("")+`<label class="cost-setting-row"><span>Labour per load <small>(each load)</small></span><input id="loadLabourSetting" type="number" min="0" step="0.01" inputmode="decimal" value="${getLoadLabour()}"></label><p class="muted">This labour amount is added to every tracked load when calculating the job's actual load cost.</p>`;
}
function saveDisposalCosts(){
  const saved={};
  document.querySelectorAll("[data-disposal-cost]").forEach(input=>{
    const key=input.dataset.disposalCost;
    const n=Number(input.value);
    if(!Number.isFinite(n)||n<0){toast(`Enter a valid cost for ${CONFIG.waste[key].label}`);return;}
    saved[key]=Math.round(n*100)/100;
  });
  if(Object.keys(saved).length!==Object.keys(CONFIG.waste).length)return;
  const previous=Object.fromEntries(Object.entries(CONFIG.waste).map(([k,v])=>[k,v.price]));
  Object.entries(saved).forEach(([k,v])=>CONFIG.waste[k].price=v);
  const labourInput=$("loadLabourSetting");
  const labour=labourInput?Number(labourInput.value):getLoadLabour();
  if(!Number.isFinite(labour)||labour<0){toast("Enter a valid labour amount per load");return}
  localStorage.setItem("epc_disposal_costs",JSON.stringify(saved));idbSet("epc_disposal_costs",saved);
  localStorage.setItem("epc_load_labour",String(Math.round(labour*100)/100));idbSet("epc_load_labour",Math.round(labour*100)/100);
  const history=(()=>{try{return JSON.parse(localStorage.getItem("epc_disposal_history")||"[]")}catch{return[]}})();
  history.unshift({date:todayISO(),costs:{...saved},previous});
  localStorage.setItem("epc_disposal_history",JSON.stringify(history.slice(0,30)));
  buildWaste();
  recalc();
  renderDisposalHistory();
  toast("Disposal costs saved ✓");
}
loadDisposalCosts();

// Persistent storage: keep the existing localStorage behaviour for speed, but
// mirror quotes/settings into IndexedDB so closing the PWA does not wipe them.
const EPC_DB_NAME="evans_clearance_db";
const EPC_DB_VERSION=1;
function openEpcDb(){return new Promise((resolve,reject)=>{try{const r=indexedDB.open(EPC_DB_NAME,EPC_DB_VERSION);r.onupgradeneeded=()=>{const db=r.result;if(!db.objectStoreNames.contains("data"))db.createObjectStore("data");};r.onsuccess=()=>resolve(r.result);r.onerror=()=>reject(r.error);}catch(e){reject(e)}})}
async function idbGet(key){try{const db=await openEpcDb();return await new Promise((resolve,reject)=>{const tx=db.transaction("data","readonly"),req=tx.objectStore("data").get(key);req.onsuccess=()=>resolve(req.result);req.onerror=()=>reject(req.error);});}catch{return null}}
async function idbSet(key,value){try{const db=await openEpcDb();await new Promise((resolve,reject)=>{const tx=db.transaction("data","readwrite");tx.objectStore("data").put(value,key);tx.oncomplete=resolve;tx.onerror=()=>reject(tx.error);});}catch{}}
let state=loadState();
const $=sel=> sel.startsWith("#")?document.querySelector(sel): (sel.includes("[")||sel.includes(".")||sel.includes(" "))?document.querySelector(sel):document.getElementById(sel);
const money=n=>new Intl.NumberFormat("en-GB",{style:"currency",currency:"GBP"}).format(Number(n)||0);
const todayISO=()=>new Date().toISOString();
function loadState(){return JSON.parse(localStorage.getItem("epc_quotes")||"[]")}
function saveState(){
  localStorage.setItem("epc_quotes",JSON.stringify(state));
  idbSet("epc_quotes",state);
}
function nextDocumentNumber(type="Quote"){
  const prefix=type==="Invoice"?"EPC-I":"EPC-Q";
  const max=state.reduce((m,q)=>{
    const n=String(q.number||"");
    if((type==="Invoice" && n.startsWith("EPC-I-")) || (type!=="Invoice" && (n.startsWith("EPC-Q-") || (!n.startsWith("EPC-I-") && n.startsWith("EPC-"))))){
      return Math.max(m,parseInt(n.split("-").pop())||0);
    }
    return m;
  },0)+1;
  return `${prefix}-${new Date().getFullYear()}-${String(max).padStart(5,"0")}`;
}
function nextQuote(){return nextDocumentNumber("Quote")}
function getDocumentType(){return document.querySelector("[data-document-type].selected")?.dataset.documentType||"Quote"}
function updateDocumentType(){
  const type=getDocumentType();
  const label=type==="Invoice"?"Invoice · payment record / amount due":"Quote · customer price proposal";
  if($("documentTypeStatus")) $("documentTypeStatus").textContent=label;
  if($("quoteNumber")) $("quoteNumber").value=nextDocumentNumber(type);
  if($("pdfBtn")) $("pdfBtn").textContent=type==="Invoice"?"MAKE PDF INVOICE":"MAKE PDF QUOTE";
  if($("customerPdfBtn")) $("customerPdfBtn").textContent=type==="Invoice"?"MAKE PDF INVOICE":"MAKE PDF QUOTE";
}
function toast(t){const e=$("toast");e.textContent=t;e.classList.add("show");setTimeout(()=>e.classList.remove("show"),1800)}
function buildWaste(){
  $("wasteRows").innerHTML=Object.entries(CONFIG.waste).map(([key,w])=>{
    const step=w.unit==="each"?1:.1;
    const val=state.draft?.waste?.[key]||0;
    return `<div class="waste-row" data-key="${key}">
      <div><div class="waste-title">${w.label}</div><div class="waste-sub">${money(w.price)} / ${w.unit}</div></div>
      <div class="qty"><button data-act="minus">−</button><input data-qty type="number" min="0" step="${step}" value="${val}" inputmode="decimal"><button data-act="plus">+</button></div>
    </div>`}).join("");
}
function buildCommon(){
  $("commonItems").innerHTML=Object.entries(CONFIG.common).map(([name,w])=>`<button data-common="${name}">${name}<span>est. ${CONFIG.weights[name]}</span></button>`).join("");
}
function buildExtras(){const vals=getAppSettings().extraPrices||{"Difficult access":20,"Upstairs flats":50,"Heavy lifting":50};$("extras").innerHTML=Object.entries(vals).map(([n,v])=>`<button data-extra="${n}" data-value="${v}">${n}<span>+${money(v)}</span></button>`).join("");}
async function init(){
  // Hydrate from IndexedDB when it has data. This survives normal app/browser closes.
  try{
    const saved=await idbGet("epc_quotes");
    if(Array.isArray(saved)){state=saved;localStorage.setItem("epc_quotes",JSON.stringify(state));}
    else if(state.length) await idbSet("epc_quotes",state);
  }catch{}
  buildWaste();buildCommon();buildExtras();renderDisposalCostSettings();
  $("quoteNumber").value=nextQuote();
  $("customerName").value="";$("customerPhone").value="";$("customerAddress").value="";$("jobNotes").value="";
  if(!state.draft)state.draft={waste:{},extras:{},customLabour:0,priceMode:"standard",customPrice:0,paymentMethod:"Cash",paymentStatus:"Outstanding",documentType:"Quote"};
  bind();
  recalc();
}
function exportBackup(){
  const payload={version:2,exportedAt:todayISO(),quotes:state,business:getBusiness(),settings:getAppSettings(),ownerPin:localStorage.getItem("epc_owner_pin")||null,disposalCosts:JSON.parse(localStorage.getItem("epc_disposal_costs")||"null"),loadLabour:getLoadLabour(),disposalHistory:JSON.parse(localStorage.getItem("epc_disposal_history")||"[]")};
  const blob=new Blob([JSON.stringify(payload,null,2)],{type:"application/json"});const a=document.createElement("a");a.href=URL.createObjectURL(blob);a.download=`evans-clearance-backup-${new Date().toISOString().slice(0,10)}.json`;a.click();setTimeout(()=>URL.revokeObjectURL(a.href),1000);toast("Backup exported ✓");
}
async function importBackup(e){
  const file=e.target.files?.[0];if(!file)return;
  try{const payload=JSON.parse(await file.text());if(!Array.isArray(payload.quotes))throw new Error("Invalid backup");
    state=payload.quotes;saveState();if(payload.business)localStorage.setItem("epc_business",JSON.stringify(payload.business));if(payload.settings)localStorage.setItem("epc_app_settings",JSON.stringify(payload.settings));if(payload.ownerPin)localStorage.setItem("epc_owner_pin",payload.ownerPin);if(payload.disposalCosts)localStorage.setItem("epc_disposal_costs",JSON.stringify(payload.disposalCosts));if(Number.isFinite(Number(payload.loadLabour)))localStorage.setItem("epc_load_labour",String(payload.loadLabour));if(Array.isArray(payload.disposalHistory))localStorage.setItem("epc_disposal_history",JSON.stringify(payload.disposalHistory));
    loadOwnerPin();loadDisposalCosts();loadBusinessSettings();renderDashboard();toast("Backup restored ✓");
  }catch{toast("That backup file is not valid")};e.target.value="";
}
function bindCore(){
  $("wasteRows").onclick=e=>{const row=e.target.closest(".waste-row");if(!row)return;const key=row.dataset.key;const input=row.querySelector("[data-qty]");const step=Number(input.step);let v=Number(input.value)||0;if(e.target.dataset.act==="plus")v+=step;if(e.target.dataset.act==="minus")v=Math.max(0,v-step);input.value=cleanNum(v);recalc()};
  $("wasteRows").oninput=()=>recalc();
  $("commonItems").onclick=e=>{const b=e.target.closest("[data-common]");if(!b)return;const name=b.dataset.common;const kg=CONFIG.common[name];let target="mixed";if(name.includes("Mattress"))target="mattresses";if(name==="Fridge Freezer")target="fridges";if(target==="mixed"){$(`[data-key="${target}"] [data-qty]`).value=cleanNum((Number($(`[data-key="${target}"] [data-qty]`).value)||0)+kg)}else{$(`[data-key="${target}"] [data-qty]`).value=cleanNum((Number($(`[data-key="${target}"] [data-qty]`).value)||0)+1)}recalc();toast(`${name} added`)};
  $("extras").onclick=e=>{const b=e.target.closest("[data-extra]");if(!b)return;b.classList.toggle("active");recalc()};
  document.querySelectorAll(".price-options button").forEach(b=>b.onclick=()=>{document.querySelectorAll(".price-options button").forEach(x=>x.classList.remove("selected"));b.classList.add("selected");const active=b.dataset.price==="custom";$("customPriceWrap").classList.toggle("hidden",!active);$("priceOverrideStatus")?.classList.toggle("hidden",!active);recalc()});
  document.querySelectorAll("[data-document-type]").forEach(b=>b.onclick=()=>{document.querySelectorAll("[data-document-type]").forEach(x=>x.classList.remove("selected"));b.classList.add("selected");updateDocumentType();recalc()});
  document.querySelectorAll("[data-payment-method]").forEach(b=>b.onclick=()=>{document.querySelectorAll("[data-payment-method]").forEach(x=>x.classList.remove("selected"));b.classList.add("selected");updatePaymentSummary()});
  document.querySelectorAll("[data-payment-status]").forEach(b=>b.onclick=()=>{document.querySelectorAll("[data-payment-status]").forEach(x=>x.classList.remove("selected"));b.classList.add("selected");updatePaymentSummary()});
  ["customerName","customerPhone","customerAddress","jobNotes","customLabour","customPrice"].forEach(id=>$(id).addEventListener("input",recalc));
  ["fullHouseToggle","houseBedrooms","houseReception","houseBathrooms","houseKitchen","houseHallways","houseFrontGarden","houseBackGarden","houseGarage","houseShed","houseLoft","houseHeavy","houseExtraWaste","houseLoads"].forEach(id=>{const e=$(id);if(e){e.addEventListener("input",updateFullHouse);e.addEventListener("change",updateFullHouse);e.addEventListener("click",updateFullHouse)}});
  updateFullHouse();
  $("vatEnabled")?.addEventListener("change",recalc);
  $("disposalVatEnabled")?.addEventListener("change",recalc);
  $("calculateBtn").onclick=()=>{recalc();toast("Quote calculated")};
  $("clearBtn").onclick=clearQuote;
  $("saveBtn").onclick=saveQuote;
  $("saveDisposalCostsBtn").onclick=saveDisposalCosts;
  $("changeOwnerPinBtn").onclick=changeOwnerPin;
  $("whatsappBtn").onclick=sendWhatsApp;
  $("pdfBtn").onclick=makePdfQuote;
  $("customerPdfBtn").onclick=makePdfQuote;
  $("createLinkBtn")?.addEventListener("click",createQuoteLink);
  $("aiPictureBtn").onclick=openAiPicture;
  $("closeKey").onclick=closeGeminiKeySetup;
  $("saveKeyBtn").onclick=saveGeminiKey;
  $("clearKeyBtn").onclick=clearGeminiKey;
  $("closeAi").onclick=closeAiPicture;
  $("closeAiBtn").onclick=closeAiPicture;
  $("aiCameraInput").onchange=handleAiPhoto;
  $("aiFileInput").onchange=handleAiPhoto;
  $("aiCropContinueBtn").onclick=()=>finishCurrentCrop(false);
  $("aiUseFullPhotoBtn").onclick=()=>finishCurrentCrop(true);
  initAiCropInteractions();
  $("saveAiLearningBtn").onclick=saveAiLearning;
  $("addAiQuoteBtn").onclick=addAiEstimateToQuote;
  $("savedBtn").onclick=showDashboard;
  $("weightsBtn").onclick=()=>{$("weightsModal").classList.remove("hidden")};
  $("closeWeights").onclick=()=>$("weightsModal").classList.add("hidden");
  $("customerBtn").onclick=showCustomer;
  $("backOwnerBtn").onclick=()=>showScreen("ownerScreen");
  $("lockBtn").onclick=()=>showDashboard();
  $("closeCosts").onclick=()=>$("costDrawer").classList.add("hidden");
  $("dashboardBack").onclick=()=>showScreen("ownerScreen");
  $("pinCancel").onclick=()=>$("pinModal").classList.add("hidden");
  $("pinSubmit").onclick=checkPin;
  $("closeJobEdit")?.addEventListener("click",()=>$ ("jobEditModal").classList.add("hidden"));
  $("saveJobEdit")?.addEventListener("click",saveJobEditor);
  $("jobInvoiceBtn")?.addEventListener("click",()=>invoiceJob(window.currentJobEditIndex));
  if($('exportDataBtn'))$('exportDataBtn').onclick=exportBackup;
  if($('importDataInput'))$('importDataInput').onchange=importBackup;
  updateDocumentType();
}
function cleanNum(n){return Math.round(n*1000)/1000}
function encodeQuoteLink(payload){return btoa(unescape(encodeURIComponent(JSON.stringify(payload)))).replace(/\+/g,'-').replace(/\//g,'_').replace(/=+$/,'')}
function decodeQuoteLink(raw){try{let s=raw.replace(/-/g,'+').replace(/_/g,'/');while(s.length%4)s+='=';return JSON.parse(decodeURIComponent(escape(atob(s))))}catch{return null}}
function createQuoteLink(){
  recalc();
  const d=getData(),b=getBusiness(),p=getPayment();
  const payload={v:2,name:$("customerName").value.trim(),phone:$("customerPhone").value.trim(),address:$("customerAddress").value.trim(),notes:$("jobNotes").value.trim(),quote:d.totalQuote,netQuote:d.quote,vatEnabled:d.vatEnabled,vatRate:d.vatRate,vatAmount:d.vatAmount,number:$("quoteNumber").value||nextQuote(),type:getDocumentType(),business:{name:b.name,phone:b.phone,email:b.email,facebook:b.facebook||"",googleReview:b.googleReview||DEFAULT_BUSINESS.googleReview},ui:getAppSettings().ui};
  if(!payload.name&&!payload.address){toast("Add customer details first");return}
  const base=(location.protocol==='http:'||location.protocol==='https:')?location.origin:window.location.href.split('#')[0].replace(/[^/]*$/,''); const url=base.replace(/\/$/,'')+'/customer.html#quote='+encodeQuoteLink(payload);
  const pendingJob=getSelectedQuote();
  pendingJob.status='Pending Acceptance';
  pendingJob.quoteLink=url;
  pendingJob.quoteLinkCreatedAt=todayISO();
  pendingJob.customerResponse='Pending';
  const existing=state.findIndex(x=>x.number===pendingJob.number);
  if(existing>=0)state[existing]={...state[existing],...pendingJob};else state.unshift(pendingJob);
  saveState();
  const box=$("quoteLinkResult");
  box.classList.remove("hidden");
  box.innerHTML=`<input id="generatedQuoteLink" readonly value="${url.replace(/&/g,'&amp;').replace(/"/g,'&quot;')}"><button type="button" id="copyQuoteLinkBtn">📋 COPY LINK</button><button type="button" id="sendQuoteLinkBtn">📲 SEND ${payload.type==='Invoice'?'INVOICE':'QUOTE'} LINK BY WHATSAPP</button><button type="button" id="openQuoteLinkBtn">↗️ OPEN LINK</button>`;
  $("copyQuoteLinkBtn").onclick=async()=>{try{await navigator.clipboard.writeText(url);toast("Quote link copied ✓")}catch{$("generatedQuoteLink").select();document.execCommand("copy");toast("Quote link copied ✓")}};
  $("sendQuoteLinkBtn").onclick=()=>{const phone=String(payload.phone||"").replace(/\D/g,"");const waPhone=phone?(phone.startsWith("0")?"44"+phone.slice(1):phone):"";const review=payload.type==='Invoice'?`\n\n⭐ Happy with our service? We'd really appreciate a review.\n\n⭐ Facebook\n${payload.business.facebook||""}\n⭐ Google\n${payload.business.googleReview||DEFAULT_BUSINESS.googleReview}`:"";const msg=`Hi ${payload.name||""}, here is your Evans Property Clearance ${payload.type==='Invoice'?'invoice':'quote'}. Please open the link below to view it.\n\n${url}${review}`;window.open(`https://wa.me/${waPhone}?text=${encodeURIComponent(msg)}`,"_blank")};
  $("openQuoteLinkBtn").onclick=()=>window.open(url,"_blank");
  toast("Quote link created ✓");
}
function loadQuoteLink(){
  const hash=location.hash||"";if(!hash.startsWith("#quote="))return false;
  const payload=decodeQuoteLink(hash.slice(7));if(!payload||typeof payload.quote!=="number")return false;
  showScreen("customerScreen");$("customerPriceDisplay").textContent=money(payload.quote);
  const vatBox=$("customerVatBreakdown");
  if(vatBox){vatBox.classList.toggle("hidden",!payload.vatEnabled);vatBox.innerHTML=payload.vatEnabled?`<div><span>Subtotal (ex VAT)</span><strong>${money(payload.netQuote)}</strong></div><div><span>VAT (20%)</span><strong>${money(payload.vatAmount)}</strong></div>`:"";}
  const title=$("customerScreen").querySelector("h1");if(title&&payload.business?.name)title.textContent=String(payload.business.name).toUpperCase();
  const sub=$("customerScreen").querySelector("p");if(sub)sub.textContent=payload.type==="Invoice"?"Invoice":"Waste Removal Quote";
  const pdf=$("customerPdfBtn");if(pdf){pdf.style.display="none";}
  const accept=$("acceptQuoteBtn"),decline=$("declineQuoteBtn");
  const businessPhone=String(payload.business?.phone||"").replace(/\D/g,"");
  const waPhone=businessPhone?(businessPhone.startsWith("0")?"44"+businessPhone.slice(1):businessPhone):"";
  const openWhatsApp=(text)=>window.open(`https://wa.me/${waPhone}?text=${encodeURIComponent(text)}`,"_blank");
  if(accept)accept.onclick=()=>openWhatsApp(`Hi, I would like to ACCEPT quote ${payload.number||""} from ${payload.business?.name||"Evans Property Clearance"} for ${money(payload.quote)}. Please confirm the booking.`);
  if(decline)decline.onclick=()=>openWhatsApp(`Hi, I have a question about quote ${payload.number||""} for ${money(payload.quote)}. Please contact me to discuss it.`);
  return true;
}
function fullHousePrice(){
  const bedrooms=Number($('houseBedrooms')?.value)||0;
  const reception=Number($('houseReception')?.value)||0;
  const bathrooms=Number($('houseBathrooms')?.value)||0;
  const kitchen=Number($('houseKitchen')?.value)||0;
  const hallways=Number($('houseHallways')?.value)||0;
  const front=Number($('houseFrontGarden')?.value)||0;
  const back=Number($('houseBackGarden')?.value)||0;
  const garage=$('houseGarage')?.checked;
  const shed=$('houseShed')?.checked;
  const loft=$('houseLoft')?.checked;
  const heavy=$('houseHeavy')?.checked;
  const extraWaste=$('houseExtraWaste')?.checked;
  const loads=Math.max(1,Number($('houseLoads')?.value)||1);

  // Complete property / ready-to-market pricing. Bedroom base includes a
  // normal kitchen, one bathroom, two reception rooms and normal access.
  const fh=getAppSettings().fullHouse, bedroomBase=Object.fromEntries(fh.bedroomBase.map((v,i)=>[i,v]));
  let total=bedroomBase[bedrooms] ?? (700 + Math.max(0,bedrooms-1)*400);
  total += Math.max(0,reception-2)*Number(fh.extraReception||0);
  total += Math.max(0,bathrooms-1)*Number(fh.extraBathroom||0);
  if(kitchen===0) total+=Number(fh.noKitchen||0);
  const frontOptions=fh.front||[0,150,200,300], backOptions=fh.back||[0,250,350,500,650];
  total += front + back;
  if(garage) total+=Number(fh.garage||0);
  if(shed) total+=Number(fh.shed||0);
  if(loft) total+=Number(fh.loft||0);
  if(heavy) total+=Number(fh.heavy||0);
  if(extraWaste) total+=Number(fh.extraWaste||0);
  if(loads>1) total+=(loads-1)*Number(fh.extraLoad||0);
  total=Math.round(total/50)*50;
  return {total,bedrooms,reception,bathrooms,kitchen,hallways,front,back,garage,shed,loft,heavy,extraWaste,loads};
}
function updateFullHouse(){
  const enabled=$('fullHouseToggle')?.checked;
  if($('fullHouseFields')){ $('fullHouseFields').hidden=!enabled; $('fullHouseFields').classList.toggle('hidden',!enabled); }
  if(!enabled){ if($('fullHouseTotal'))$('fullHouseTotal').textContent='£0.00'; recalc(); return; }
  const h=fullHousePrice();
  if($('fullHouseTotal'))$('fullHouseTotal').textContent=money(h.total);
  const extras=[];
  if(h.front)extras.push(`front garden £${h.front}`); if(h.back)extras.push(`rear garden £${h.back}`); if(h.garage)extras.push('garage'); if(h.shed)extras.push('shed'); if(h.loft)extras.push('loft');
  if(h.heavy)extras.push('heavy clearance'); if(h.extraWaste)extras.push('extra waste'); if(h.loads>1)extras.push(`${h.loads} loads`);
  if($('fullHouseBreakdown'))$('fullHouseBreakdown').textContent=`${h.bedrooms} bedroom${h.bedrooms===1?'':'s'}, ${h.reception} reception room${h.reception===1?'':'s'}, ${h.bathrooms} bathroom${h.bathrooms===1?'':'s'}${extras.length?` · Extras: ${extras.join(', ')}`:''}`;
  recalc();
}
function getData(){
  const waste={};document.querySelectorAll(".waste-row").forEach(r=>waste[r.dataset.key]=Number(r.querySelector("[data-qty]").value)||0);
  const extras={};document.querySelectorAll("[data-extra].active").forEach(b=>extras[b.dataset.extra]=Number(b.dataset.value));
  const extraTotal=Object.values(extras).reduce((a,b)=>a+b,0)+(Number($("customLabour").value)||0);
  const wasteCost=Object.entries(waste).reduce((s,[k,v])=>s+v*CONFIG.waste[k].price,0);
  const labourBase=jobType(waste);
  const labour=labourBase+extraTotal;
  const disposalVatEnabled=Boolean($("disposalVatEnabled")?.checked);
  const disposalVatAmount=disposalVatEnabled?Math.round(wasteCost*0.20*100)/100:0;
  const disposalCost=wasteCost+disposalVatAmount;
  const totalCost=disposalCost+labour;
  const mode=document.querySelector(".price-options .selected")?.dataset.price||"standard";
  const settings=getAppSettings(); let quote=totalCost*Number(settings.multiplier||1.5);if(mode==="plus10")quote=totalCost*Number(settings.multiplier||1.5)*1.1;if(mode==="plus20")quote=totalCost*Number(settings.multiplier||1.5)*1.2;if(mode==="custom"){
    const raw=$("customPrice").value;
    quote=raw==="" ? 0 : Math.max(0, Number(raw)||0);
  }
  const vatEnabled=Boolean($("vatEnabled")?.checked);
  const vatAmount=vatEnabled?Math.round(quote*0.20*100)/100:0;
  const totalQuote=Math.round((quote+vatAmount)*100)/100;
  const fullHouseEnabled=Boolean($("fullHouseToggle")?.checked);
  const fullHouse=fullHouseEnabled?fullHousePrice():null;
  if(fullHouseEnabled && mode!=="custom") quote=fullHouse.total;
  quote=Math.max(Number(settings.minCharge||0),quote);
  return {waste,extras,extraTotal,wasteCost,disposalVatEnabled,disposalVatAmount,disposalCost,labourBase,labour,totalCost,quote,vatEnabled,vatRate:vatEnabled?20:0,vatAmount,totalQuote,mode,priceOverride:mode==="custom",fullHouseEnabled,fullHouse};
}
function jobType(w){
  const soil=w.soil>0,rubble=w.rubble>0,other=Object.entries(w).some(([k,v])=>v>0&&!["soil","rubble"].includes(k));
  if((soil||rubble)&&other)return 150;
  if((soil||rubble)&&!other)return 130;
  return 60;
}

function clearQuote(){
  document.querySelectorAll("[data-qty]").forEach(i=>i.value=0);
  document.querySelectorAll("#extras [data-extra].active").forEach(b=>b.classList.remove("active"));
  ["customerName","customerPhone","customerAddress","jobNotes","customLabour","customPrice","jobTime"].forEach(id=>{const e=$(id); if(e) e.value="";});
  if($("fullHouseToggle"))$("fullHouseToggle").checked=false;
  if($("vatEnabled"))$("vatEnabled").checked=false;
  if($("disposalVatEnabled"))$("disposalVatEnabled").checked=false;
  ["houseGarage","houseShed","houseLoft","houseHeavy","houseExtraWaste"].forEach(id=>{if($(id))$(id).checked=false});
  if($("houseBedrooms"))$("houseBedrooms").value="3"; if($("houseReception"))$("houseReception").value="2"; if($("houseBathrooms"))$("houseBathrooms").value="1"; if($("houseKitchen"))$("houseKitchen").value="1"; if($("houseHallways"))$("houseHallways").value="1"; if($("houseFrontGarden"))$("houseFrontGarden").value="0"; if($("houseBackGarden"))$("houseBackGarden").value="0"; if($("houseLoads"))$("houseLoads").value="1";
  if($('jobDate'))$('jobDate').value=new Date().toISOString().slice(0,10);
  document.querySelectorAll(".price-options button,[data-document-type],[data-payment-method],[data-payment-status]").forEach(b=>b.classList.remove("selected"));
  document.querySelector('[data-document-type="Quote"]').classList.add("selected");
  if($("paymentStatus")) $("paymentStatus").textContent="Outstanding";
  if($("customPriceWrap")) $("customPriceWrap").classList.add("hidden");
  updateDocumentType();
  recalc();
  toast("Quote cleared");
}
function getPayment(){
  return {
    method:document.querySelector("[data-payment-method].selected")?.dataset.paymentMethod||"Cash",
    status:document.querySelector("[data-payment-status].selected")?.dataset.paymentStatus||"Outstanding"
  };
}
function updatePaymentSummary(){
  const p=getPayment();
  $("paymentStatus").textContent=`${p.method} · ${p.status}`;
}
function recalc(){
  const d=getData();
  $("quoteTotal").textContent=money(d.totalQuote);
  $("customerPriceDisplay").textContent=money(d.totalQuote);
  if($("disposalVatBreakdown")){
    $("disposalVatBreakdown").classList.toggle("hidden",!d.disposalVatEnabled);
    $("disposalVatSubtotal").textContent=money(d.wasteCost);
    $("disposalVatAmount").textContent=money(d.disposalVatAmount);
    $("disposalVatTotal").textContent=money(d.disposalCost);
  }
  if($("vatBreakdown")){
    $("vatBreakdown").classList.toggle("hidden",!d.vatEnabled);
    $("vatSubtotal").textContent=money(d.quote);
    $("vatAmount").textContent=money(d.vatAmount);
  }
  if($("customerVatBreakdown")){
    $("customerVatBreakdown").classList.toggle("hidden",!d.vatEnabled);
    $("customerVatBreakdown").innerHTML=d.vatEnabled?`<div><span>Subtotal (ex VAT)</span><strong>${money(d.quote)}</strong></div><div><span>VAT (20%)</span><strong>${money(d.vatAmount)}</strong></div>`:"";
  }
  if($("priceOverrideStatus"))$("priceOverrideStatus").classList.toggle("hidden",!d.priceOverride);
  updatePaymentSummary();
}
function showScreen(id){["ownerScreen","customerScreen","dashboardScreen"].forEach(x=>$(x).classList.toggle("hidden",x!==id))}
function showCustomer(){recalc();applyOwnerCustomizations();showScreen("customerScreen")}
function showDashboard(){ $("pinInput").value="";$("pinModal").classList.remove("hidden"); }
function checkPin(){if($("pinInput").value===CONFIG.pin){$("pinModal").classList.add("hidden");renderDashboard();showScreen("dashboardScreen")}else toast("Incorrect PIN")}
function saveQuote(){
  const d=getData();const p=getPayment();
  const documentType=getDocumentType();
  const q={number:$("quoteNumber").value||nextDocumentNumber(documentType),documentType,date:todayISO(),name:$("customerName").value.trim(),phone:$("customerPhone").value.trim(),address:$("customerAddress").value.trim(),notes:$("jobNotes").value.trim(),paymentMethod:p.method,paymentStatus:p.status,payment:`${p.method} · ${p.status}`,quote:d.totalQuote,netQuote:d.quote,vatEnabled:d.vatEnabled,vatRate:d.vatRate,vatAmount:d.vatAmount,disposalVatEnabled:d.disposalVatEnabled,disposalVatAmount:d.disposalVatAmount,wasteCost:d.disposalCost,cost:d.totalCost,profit:d.quote-d.totalCost,waste:d.waste,labour:d.labour,labourBase:d.labourBase,extraLabour:d.extraTotal,priceOverride:d.priceOverride};
  if(!q.name&&!q.address)toast("Add customer details first");
  state.unshift(q);saveState();$("quoteNumber").value=nextQuote();toast("Quote saved");return q;
}
function customerQuoteText(){
  const d=getData();
  const name=$("customerName").value.trim()||"Customer";
  const address=$("customerAddress").value.trim();
  const notes=$("jobNotes").value.trim();
  const b=getBusiness();
  const type=getDocumentType();
  const review=type==="Invoice"?`\n\n⭐ Happy with our service? We'd really appreciate a review.\n\n⭐ Facebook\n${b.facebook||""}\n⭐ Google\n${b.googleReview||DEFAULT_BUSINESS.googleReview}`:"";
  return `${b.name}\n\n${type==="Invoice"?"Invoice":"Waste Removal Quote"}\n\nCustomer: ${name}${address?`\nAddress: ${address}`:""}\n\n${d.vatEnabled?`Subtotal (ex VAT): ${money(d.quote)}\nVAT (20%): ${money(d.vatAmount)}\n`:""}${type==="Invoice"?"Amount due":"Quote total"}: ${money(d.totalQuote)}${notes?`\n\nJob notes: ${notes}`:""}\n\nThank you for choosing ${b.name}.${review}`;
}

function sendWhatsApp(){
  const text=encodeURIComponent(customerQuoteText());
  window.open(`https://wa.me/?text=${text}`,"_blank");
}
function renderDashboard(){
  const now=new Date(),day=now.toISOString().slice(0,10),weekStart=new Date(now);weekStart.setDate(now.getDate()-((now.getDay()+6)%7));weekStart.setHours(0,0,0,0);const month=now.getMonth();
  const paid=q=>q.paymentStatus? q.paymentStatus==="Paid" : (q.payment==="Paid"||q.payment==="Cash"||q.payment==="Bank Transfer");
  const outstanding=state.filter(q=>q.paymentStatus? q.paymentStatus==="Outstanding" : q.payment==="Outstanding").reduce((s,q)=>s+q.quote,0);
  const daily=state.filter(q=>q.date.slice(0,10)===day).reduce((s,q)=>s+q.profit,0);
  const weekly=state.filter(q=>new Date(q.date)>=weekStart).reduce((s,q)=>s+q.profit,0);
  const monthly=state.filter(q=>{const d=new Date(q.date);return d.getMonth()===month&&d.getFullYear()===now.getFullYear()}).reduce((s,q)=>s+q.profit,0);
  $("dailyProfit").textContent=money(daily);$("weeklyProfit").textContent=money(weekly);$("monthlyProfit").textContent=money(monthly);$("outstandingTotal").textContent=money(outstanding);
  if($("dashboardAiLearning")) $("dashboardAiLearning").textContent=getAiLearningStatus();
  const wk=state.filter(q=>new Date(q.date)>=weekStart),quoted=wk.reduce((s,q)=>s+q.quote,0),paidTotal=wk.filter(paid).reduce((s,q)=>s+q.quote,0),out=wk.filter(q=>q.paymentStatus? q.paymentStatus==="Outstanding" : q.payment==="Outstanding").reduce((s,q)=>s+q.quote,0),profit=wk.reduce((s,q)=>s+q.profit,0);
  $("weekQuoted").textContent=money(quoted);$("weekPaid").textContent=money(paidTotal);$("weekOutstanding").textContent=money(out);$("weekProfit").textContent=money(profit);
  $("savedList").innerHTML=state.length?state.map((q,i)=>`<div class="quote-record"><strong>${q.number} — ${q.name||"No name"}</strong><div class="muted">${q.documentType||"Quote"} · ${new Date(q.date).toLocaleDateString("en-GB")} · ${q.paymentStatus?`${q.paymentMethod} · ${q.paymentStatus}`:q.payment}</div><div>${money(q.quote)} · Profit ${money(q.profit)}</div><div class="record-actions"><button data-view="${i}">CUSTOMER VIEW</button><button data-cost="${i}">SHOW MY COSTS</button></div></div>`).join(""):"<p>No saved quotes yet.</p>";
  $("savedList").onclick=e=>{if(e.target.dataset.view!==undefined){const q=state[Number(e.target.dataset.view)];$("customerPriceDisplay").textContent=money(q.quote);showScreen("customerScreen")}if(e.target.dataset.cost!==undefined){const q=state[Number(e.target.dataset.cost)];showCosts(q)}};
}
function showCosts(q=getData()){
  const actual=q.actualDisposalCost!=null?Number(q.actualDisposalCost):null;
  const estimated=q.wasteCost!==undefined?Number(q.wasteCost):Math.max(0,Number(q.cost||0)-Number(q.labour||0));
  const labour=Number(q.labour||0),quote=Number(q.quote||0),profit=actual!=null?quote-actual:quote-Number(q.cost||0);
  let html=`<div class="cost-line"><span>${actual!=null?'Actual disposal cost':'Estimated disposal cost'}</span><strong>${money(actual!=null?actual:estimated)}</strong></div>`;
  if(actual!=null)html+=`<div class="cost-line"><span>Estimated disposal cost</span><strong>${money(estimated)}</strong></div>`;
  html+=`<div class="cost-line"><span>Customer quote</span><strong>${money(quote)}</strong></div><div class="cost-total">Profit (disposal only): ${money(profit)}</div>`;
  if(actual==null)html+=`<p class="muted">Labour is kept separate and is not included in this profit figure once an actual disposal cost is recorded.</p>`;
  $("costBreakdown").innerHTML=html;$("costDrawer").classList.remove("hidden");
}
$("weightsTable").innerHTML=Object.entries(CONFIG.weights).map(([n,w])=>`<div class="weight-row"><span>${n}</span><strong>${w}</strong></div>`).join("");
function safePdfText(v){return String(v||"").replace(/[^\x20-\x7E£]/g,"");}
async function logoDataUrl(){
  try{
    const r=await fetch("logo.jpg");
    const b=await r.blob();
    return await new Promise((resolve,reject)=>{
      const fr=new FileReader();fr.onload=()=>resolve(fr.result);fr.onerror=reject;fr.readAsDataURL(b);
    });
  }catch(e){return null}
}
async function makePdfQuote(){
  recalc();
  if(!window.jspdf||!window.jspdf.jsPDF){toast("PDF library not loaded — check your internet connection");return}
  const d=getData(),pmt=getPayment(),{jsPDF}=window.jspdf,doc=new jsPDF({unit:"mm",format:"a4"}),cfg=getPdfSettings(),L=cfg.layout;
  const b=getBusiness(),name=$("customerName").value.trim()||"Customer",phone=$("customerPhone").value.trim(),address=$("customerAddress").value.trim(),notes=$("jobNotes").value.trim(),type=getDocumentType(),number=$("quoteNumber").value||nextDocumentNumber(type),date=new Date().toLocaleDateString("en-GB");
  const pos=k=>({x:Number(L[k]?.x)||0,y:Number(L[k]?.y)||0});
  const hexRgb=h=>{const m=String(h||"").replace("#","").match(/^([0-9a-f]{6})$/i);return m?[parseInt(m[1].slice(0,2),16),parseInt(m[1].slice(2,4),16),parseInt(m[1].slice(4,6),16)]:[17,24,39]};const headerRgb=hexRgb(cfg.headerColor),textRgb=hexRgb(cfg.textColor),mutedRgb=hexRgb(cfg.mutedColor);doc.setFillColor(...headerRgb);doc.rect(0,0,210,38,"F");const logo=await logoDataUrl();if(logo)try{doc.addImage(logo,"JPEG",Number(cfg.logoX)||14,Number(cfg.logoY)||7,Number(cfg.logoWidth)||24,Number(cfg.logoHeight)||24)}catch(e){}
  const hp=pos("header");doc.setTextColor(255,255,255);doc.setFontSize(18);doc.setFont(undefined,"bold");doc.text(safePdfText(b.name.toUpperCase()),Math.max(44,hp.x+44),17+hp.y);doc.setFontSize(9);doc.setFont(undefined,"normal");doc.text(safePdfText(cfg.subtitle),Math.max(44,hp.x+44),25+hp.y);let contact=[];if(cfg.showPhone)contact.push(b.phone);if(cfg.showEmail)contact.push(b.email);if(contact.length)doc.text(safePdfText(contact.join("  •  ")),Math.max(44,hp.x+44),31+hp.y);
  const dp=pos("document");doc.setTextColor(...textRgb);doc.setFontSize(13);doc.setFont(undefined,"bold");doc.text(safePdfText(type==="Invoice"?cfg.invoiceHeading:cfg.quoteHeading),dp.x,dp.y);doc.setFontSize(10);doc.setFont(undefined,"normal");doc.text(`${type==="Invoice"?"Invoice":"Quote"} number: ${safePdfText(number)}`,dp.x,dp.y+8);doc.text(`${type==="Invoice"?"Invoice date":"Date"}: ${date}`,dp.x,dp.y+14);
  const cp=pos("customer");doc.setFont(undefined,"bold");doc.text(safePdfText(cfg.customerHeading),cp.x,cp.y);let y=cp.y+7;doc.setFont(undefined,"normal");doc.text(`Name: ${safePdfText(name)}`,cp.x,y);y+=6;if(cfg.showCustomerPhone&&phone){doc.text(`Phone: ${safePdfText(phone)}`,cp.x,y);y+=6}if(cfg.showAddress&&address){doc.text("Address:",cp.x,y);y+=5;const lines=doc.splitTextToSize(safePdfText(address),178).slice(0,3);doc.text(lines,cp.x,y);}
  const ip=pos("items"), itemY=ip.y;doc.setFont(undefined,"bold");doc.setFontSize(11);doc.text(safePdfText(type==="Invoice"?cfg.itemsInvoiceHeading:cfg.itemsQuoteHeading),ip.x,itemY);doc.text("Amount",194,itemY,{align:"right"});let iy=itemY+7;doc.setFont(undefined,"normal");doc.setFontSize(10);doc.text(d.vatEnabled?"Property clearance / waste removal (ex VAT)":"Property clearance / waste removal",ip.x,iy);doc.text(money(d.quote),194,iy,{align:"right"});iy+=7;
  if(d.vatEnabled){doc.setFont(undefined,"normal");doc.text("VAT (20%)",ip.x,iy);doc.text(money(d.vatAmount),194,iy,{align:"right"});iy+=7;}if(d.extras&&Object.keys(d.extras).length)Object.entries(d.extras).forEach(([label,value])=>{doc.text(safePdfText(label),ip.x,iy);doc.text(money(value),194,iy,{align:"right"});iy+=6});
  const tp=pos("total");doc.setDrawColor(180,180,180);doc.line(Math.max(80,tp.x),tp.y-6,194,tp.y-6);doc.setFont(undefined,"bold");doc.setFontSize(16);doc.text(safePdfText(type==="Invoice"?cfg.totalInvoiceLabel:cfg.totalQuoteLabel),tp.x,tp.y);doc.text(money(d.totalQuote),194,tp.y,{align:"right"});
  if(cfg.showPayment){const pp=pos("payment");doc.setFontSize(11);doc.text(safePdfText(type==="Invoice"?cfg.paymentInvoiceHeading:cfg.paymentQuoteHeading),pp.x,pp.y);doc.setFont(undefined,"normal");doc.setFontSize(10);doc.text(`Payment method: ${safePdfText(pmt.method)}`,pp.x,pp.y+7);doc.setFont(undefined,"bold");doc.text(`Payment status: ${safePdfText(pmt.status.toUpperCase())}`,pp.x,pp.y+13);if(type==="Invoice"){doc.setFont(undefined,"normal");doc.setFontSize(9);doc.setTextColor(90,90,90);doc.text(safePdfText(pmt.status==="Paid"?cfg.paidText:cfg.outstandingText),pp.x,pp.y+19);doc.setTextColor(17,24,39)}}
  const bankDetailsVisible=cfg.showBankDetails&&(pmt.method==="Bank Transfer"||pmt.status==="Outstanding");if(bankDetailsVisible){const bp=pos("payment");const by=bp.y+27;doc.setFillColor(245,247,250);doc.roundedRect(16,by-2,178,31,3,3,"F");doc.setFont(undefined,"bold");doc.text(safePdfText(cfg.bankHeading),22,by+6);doc.setFont(undefined,"normal");doc.text(`Account name: ${safePdfText(cfg.bankAccountName)}`,22,by+12);doc.text(`Sort code: ${safePdfText(cfg.bankSortCode)}`,22,by+17);doc.text(`Account number: ${safePdfText(cfg.bankAccountNumber)}`,22,by+22)}
  if(cfg.showNotes&&notes){const np=pos("notes");doc.setFont(undefined,"bold");doc.setFontSize(9);doc.text(safePdfText(cfg.notesHeading),np.x,np.y);doc.setFont(undefined,"normal");const lines=doc.splitTextToSize(safePdfText(notes),178).slice(0,3);doc.text(lines,np.x,np.y+5)}
  if(cfg.showTerms){const tr=pos("terms");doc.setTextColor(...textRgb);doc.setFont(undefined,"bold");doc.setFontSize(9);doc.text(safePdfText(cfg.termsHeading),tr.x,tr.y);doc.setFont(undefined,"normal");doc.setFontSize(8);let ty=tr.y+5;(type==="Invoice"?cfg.invoiceTerms:cfg.quoteTerms).forEach(t=>{const lines=doc.splitTextToSize("• "+safePdfText(t),178).slice(0,2);doc.text(lines,tr.x,ty);ty+=lines.length*3.6+1})}
  if(type==="Invoice"&&cfg.showReview){const rp=pos("review"),facebook=b.facebook||"",google=b.googleReview||DEFAULT_BUSINESS.googleReview;doc.setTextColor(17,24,39);doc.setFont(undefined,"bold");doc.setFontSize(9);doc.text(safePdfText(cfg.reviewHeading),rp.x,rp.y);doc.setFont(undefined,"normal");doc.setFontSize(8);doc.text(safePdfText(cfg.reviewSubheading),rp.x,rp.y+5);let rx=rp.x+30;if(facebook){doc.textWithLink("Facebook",rx,rp.y+5,{url:facebook});rx+=28}doc.textWithLink("Google",rx,rp.y+5,{url:google})}
  const fp=pos("footer");doc.setFontSize(8);doc.setTextColor(...mutedRgb);doc.text(safePdfText(cfg.thankYou),fp.x,fp.y);const blob=doc.output("blob"),file=new File([blob],`${number}.pdf`,{type:"application/pdf"});if(navigator.share&&navigator.canShare&&navigator.canShare({files:[file]})){try{await navigator.share({title:`${b.name} ${type} ${number}`,text:`Your ${type.toLowerCase()} from ${b.name}.`,files:[file]});toast("PDF ready to share");return}catch(e){if(e.name==="AbortError")return}}const url=URL.createObjectURL(blob),a=document.createElement("a");a.href=url;a.download=file.name;document.body.appendChild(a);a.click();a.remove();setTimeout(()=>URL.revokeObjectURL(url),1000);toast("PDF created")
}
let aiPhotoData=null;
let aiMediaData=[];
let aiEstimate=null;
let aiCropQueue=[];
let aiCropIndex=0;
let aiCropRaw="";
let aiCropRect={x:.075,y:.075,w:.85,h:.85};
let aiCropDrag=null;
function getGeminiKey(){return sessionStorage.getItem("epc_gemini_key")||""}
function openGeminiKeySetup(){
  $("geminiKeyInput").value=getGeminiKey();
  $("keyModal").classList.remove("hidden");
}
function closeGeminiKeySetup(){$("keyModal").classList.add("hidden")}
function saveGeminiKey(){
  const key=$("geminiKeyInput").value.trim();
  if(!key){toast("Enter your Gemini API key");return}
  sessionStorage.setItem("epc_gemini_key",key);
  closeGeminiKeySetup();
  toast("Gemini key saved for this session");
}
function clearGeminiKey(){sessionStorage.removeItem("epc_gemini_key");$("geminiKeyInput").value="";toast("AI key cleared")}
function openAiPicture(){
  aiPhotoData=null;aiMediaData=[];aiEstimate=null;aiCropQueue=[];aiCropIndex=0;aiCropRaw="";aiCropDrag=null;
  $("aiPreview")?.classList.add("hidden");
  $("aiPreviews").innerHTML="";
  $("aiMediaCount").textContent="No photos added yet.";
  $("addAiQuoteBtn").classList.add("hidden");
  $("saveAiLearningBtn").classList.add("hidden");
  $("aiActualDisposalCost").value="";
  $("aiLearningStatus").textContent=getAiLearningStatus();
  $("aiLoading").classList.add("hidden");$("aiResult").classList.add("hidden");$("aiResult").innerHTML="";$("aiCropEditor").classList.add("hidden");
  $("aiCameraInput").value="";$("aiFileInput").value="";
  $("aiModal").classList.remove("hidden");
}
function closeAiPicture(){$("aiModal").classList.add("hidden")}
function updateAiMediaUi(){
  const count=aiMediaData.length;
  const queued=aiCropQueue.length;
  $("aiMediaCount").textContent=count?`${count} photo${count===1?'':'s'} ready to analyse.`:(queued?`Selecting photo ${aiCropIndex+1} of ${queued}…`:"No photos added yet.");
  $("aiPreviews").innerHTML=count?aiMediaData.map((m,i)=>`<div><img class="ai-thumb" src="${m.data}" alt="AI rubbish photo ${i+1}"></div>`).join(''):'';
}
function readFileAsDataUrl(file){return new Promise((resolve,reject)=>{const r=new FileReader();r.onload=()=>resolve(r.result);r.onerror=()=>reject(new Error('Could not read the photo.'));r.readAsDataURL(file)})}
function setCropRect(){const s=$("aiCropSelection");if(!s)return;s.style.left=(aiCropRect.x*100)+'%';s.style.top=(aiCropRect.y*100)+'%';s.style.width=(aiCropRect.w*100)+'%';s.style.height=(aiCropRect.h*100)+'%'}
function openCropForCurrent(){
  if(aiCropIndex>=aiCropQueue.length){$("aiCropEditor").classList.add("hidden");updateAiMediaUi();analyseAiMedia();return}
  aiCropRaw=aiCropQueue[aiCropIndex];aiCropRect={x:.075,y:.075,w:.85,h:.85};
  $("aiCropImage").src=aiCropRaw;$("aiCropTitle").textContent=`Select what needs removing · photo ${aiCropIndex+1} of ${aiCropQueue.length}`;
  $("aiCropHint").textContent="Drag the box over the rubbish/items you want the AI to analyse. Resize from the bottom-right corner.";
  $("aiCropEditor").classList.remove("hidden");setCropRect();updateAiMediaUi();
}
async function finishCurrentCrop(fullPhoto=false){
  if(!aiCropRaw)return;
  try{
    let output=aiCropRaw;
    if(!fullPhoto){
      output=await cropAiImage(aiCropRaw,aiCropRect);
    }
    output=await compressAiImage(output);
    aiMediaData.push({kind:'image',data:output});
    aiPhotoData=aiMediaData[0]?.data||null;aiCropIndex++;aiCropRaw="";
    if(aiCropIndex<aiCropQueue.length){openCropForCurrent();}else{$("aiCropEditor").classList.add("hidden");updateAiMediaUi();analyseAiMedia();}
  }catch(err){toast(err.message||'Could not prepare the selected area.')}
}
function cropAiImage(dataUrl,rect){
  return new Promise((resolve,reject)=>{const img=new Image();img.onload=()=>{const sx=Math.max(0,Math.round(img.naturalWidth*rect.x)),sy=Math.max(0,Math.round(img.naturalHeight*rect.y));const sw=Math.max(1,Math.min(img.naturalWidth-sx,Math.round(img.naturalWidth*rect.w))),sh=Math.max(1,Math.min(img.naturalHeight-sy,Math.round(img.naturalHeight*rect.h)));const canvas=document.createElement('canvas');canvas.width=sw;canvas.height=sh;canvas.getContext('2d').drawImage(img,sx,sy,sw,sh,0,0,sw,sh);resolve(canvas.toDataURL('image/jpeg',.9))};img.onerror=()=>reject(new Error('The photo could not be prepared.'));img.src=dataUrl})
}
function initAiCropInteractions(){
  const stage=$("aiCropStage"),selection=$("aiCropSelection"),handle=$("aiCropSelection")?.querySelector('.ai-crop-handle');if(!stage||!selection||!handle)return;
  const start=(mode,e)=>{e.preventDefault();const p=e.touches?.[0]||e;aiCropDrag={mode,startX:p.clientX,startY:p.clientY,rect:{...aiCropRect}}};
  const move=e=>{if(!aiCropDrag)return;e.preventDefault();const p=e.touches?.[0]||e,box=stage.getBoundingClientRect(),dx=(p.clientX-aiCropDrag.startX)/box.width,dy=(p.clientY-aiCropDrag.startY)/box.height,r=aiCropDrag.rect;if(aiCropDrag.mode==='move'){aiCropRect.x=Math.min(1-r.w,Math.max(0,r.x+dx));aiCropRect.y=Math.min(1-r.h,Math.max(0,r.y+dy));}else{const min=.15;aiCropRect.w=Math.min(1-r.x,Math.max(min,r.w+dx));aiCropRect.h=Math.min(1-r.y,Math.max(min,r.h+dy));}setCropRect()};
  const end=()=>{aiCropDrag=null};
  selection.addEventListener('pointerdown',e=>{if(e.target===handle)return;start('move',e)});handle.addEventListener('pointerdown',e=>start('resize',e));
  window.addEventListener('pointermove',move,{passive:false});window.addEventListener('pointerup',end);stage.addEventListener('touchmove',move,{passive:false});stage.addEventListener('touchend',end);
}
async function handleAiPhoto(e){
  const files=Array.from(e.target.files||[]);e.target.value='';if(!files.length)return;
  const images=files.filter(f=>f.type.startsWith('image/'));
  if(!images.length){toast('Please choose photos');return}
  if(images.length>6){toast('Please choose up to 6 photos at a time');return}
  if(images.some(f=>f.size>12*1024*1024)){toast('One of the photos is too large — choose photos under 12MB each');return}
  try{
    const prepared=[];for(const file of images)prepared.push(await readFileAsDataUrl(file));
    aiMediaData=[];aiCropQueue=prepared;aiCropIndex=0;aiEstimate=null;$("aiResult").classList.add('hidden');$("addAiQuoteBtn").classList.add('hidden');$("saveAiLearningBtn").classList.add('hidden');
    openCropForCurrent();
  }catch(err){toast(err.message||'Could not prepare the photos.')}
}
function saveAiLearning(){
  if(!aiEstimate?.waste){toast("Analyse a photo first");return}
  const actual=Number($("aiActualDisposalCost").value);
  if(!Number.isFinite(actual)||actual<0){toast("Enter the actual disposal cost first");return}
  const estimated=Number(aiEstimate.rawWasteCost)||0;
  if(estimated<=0){toast("There is no estimated disposal cost to learn from on this job");return}
  const rows=getAiLearning();
  rows.push({date:new Date().toISOString(),actualCost:Math.round(actual*100)/100,estimatedCost:Math.round(estimated*100)/100,ratio:actual/estimated,waste:aiEstimate.waste});
  localStorage.setItem("epc_ai_learning",JSON.stringify(rows.slice(-100)));
  $("aiActualDisposalCost").value="";
  $("aiLearningStatus").textContent=getAiLearningStatus();
  toast("Actual disposal cost saved ✓");
}
function normaliseAiNumber(v){const n=Number(v);return Number.isFinite(n)&&n>0?n:0}
function getAiLearning(){try{const rows=JSON.parse(localStorage.getItem('epc_ai_learning')||'[]');return Array.isArray(rows)?rows:[]}catch{return[]}}
function learnedDisposalMultiplier(){
  const rows=getAiLearning();if(!rows.length)return 1;
  const usable=rows.filter(r=>Number.isFinite(Number(r.ratio))&&Number(r.ratio)>0).slice(-30);
  if(!usable.length)return 1;
  const weighted=usable.reduce((a,r,i)=>{const w=0.5+(i+1)/usable.length;return {sum:a.sum+Number(r.ratio)*w,weight:a.weight+w}},{sum:0,weight:0});
  return Math.min(2.5,Math.max(0.5,weighted.sum/weighted.weight));
}
function getAiLearningStatus(){const rows=getAiLearning();return rows.length?`${rows.length} real disposal ${rows.length===1?'job':'jobs'} recorded · future estimates use a ${learnedDisposalMultiplier().toFixed(2)}× disposal-cost adjustment.`:'No real disposal costs recorded yet — the AI will start learning after your first saved job.'}
function calculateAiQuote(r){
  const waste={mixed:normaliseAiNumber(r.mixed_tonnes),wood:normaliseAiNumber(r.wood_tonnes),soil:normaliseAiNumber(r.soil_tonnes),rubble:normaliseAiNumber(r.rubble_tonnes),pops:normaliseAiNumber(r.pops_tonnes),mattresses:Math.round(normaliseAiNumber(r.mattresses)),fridges:Math.round(normaliseAiNumber(r.fridges))};
  const rawWasteCost=Object.entries(waste).reduce((sum,[k,v])=>sum+v*CONFIG.waste[k].price,0);
  const adjustment=learnedDisposalMultiplier(),wasteCost=rawWasteCost*adjustment;
  const labourBase=jobType(waste),totalCost=wasteCost+labourBase,quote=Math.max(0,totalCost*1.5);
  return {...r,waste,rawWasteCost,wasteCost,learningAdjustment:adjustment,labourBase,totalCost,quote};
}
function mergeAiEstimates(results){
  const keys=['mixed_tonnes','wood_tonnes','soil_tonnes','rubble_tonnes','pops_tonnes','mattresses','fridges'];
  const merged={summary:`Combined estimate from ${results.length} photos. The same rubbish may appear in more than one view, so repeated categories are kept conservative.`,confidence:'medium',notes:'Multiple photos analysed individually using the working AI endpoint; repeated views are not simply added together.'};
  for(const key of keys)merged[key]=results.reduce((max,r)=>Math.max(max,normaliseAiNumber(r[key])),0);
  const conf=results.map(r=>String(r.confidence||'').toLowerCase());
  if(conf.length&&conf.every(x=>x==='high'))merged.confidence='high';
  if(conf.some(x=>x==='low'))merged.confidence='low';
  return merged;
}
function renderAiResult(r){
  const lines=[],labels={mixed:'Mixed waste',wood:'Wood',soil:'Soil',rubble:'Rubble',pops:'POPs waste'};
  for(const [k,label] of Object.entries(labels)){if(r.waste[k]>0)lines.push(`<li>${label}: <strong>${r.waste[k]} tonne${r.waste[k]===1?'':'s'}</strong></li>`)}
  if(r.waste.mattresses)lines.push(`<li>Mattresses: <strong>${r.waste.mattresses}</strong></li>`);if(r.waste.fridges)lines.push(`<li>Fridges: <strong>${r.waste.fridges}</strong></li>`);
  const learning=r.learningAdjustment!==1?`<p class="muted">Learning adjustment: ${r.learningAdjustment.toFixed(2)}× based on your recorded disposal costs.</p>`:'';
  $("aiResult").innerHTML=`<strong>AI assessment</strong><p>${escapeHtml(r.summary||'Rubbish identified from the supplied photos.')}</p><ul>${lines.join('')||'<li>No clear waste category detected — manual quote recommended.</li>'}</ul><p>Confidence: <strong>${escapeHtml(r.confidence||'unknown')}</strong></p>${r.notes?`<p class="muted">${escapeHtml(r.notes)}</p>`:''}${learning}<div class="ai-total">Estimated disposal + labour cost: ${money(r.totalCost)}</div><div class="ai-total">Estimated customer price: ${money(r.quote)}</div>`;
  $("aiResult").classList.remove("hidden");$("addAiQuoteBtn").classList.remove("hidden");$("saveAiLearningBtn").classList.remove("hidden");$("aiLearningStatus").textContent=getAiLearningStatus();
}
function escapeHtml(v){return String(v??'').replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]))}
async function compressAiImage(dataUrl){
  return await new Promise((resolve,reject)=>{const img=new Image();img.onload=()=>{const max=680,scale=Math.min(1,max/Math.max(img.naturalWidth,img.naturalHeight));const canvas=document.createElement('canvas');canvas.width=Math.max(1,Math.round(img.naturalWidth*scale));canvas.height=Math.max(1,Math.round(img.naturalHeight*scale));canvas.getContext('2d').drawImage(img,0,0,canvas.width,canvas.height);resolve(canvas.toDataURL('image/jpeg',0.42))};img.onerror=()=>reject(new Error('The photo could not be prepared.'));img.src=dataUrl})
}
async function analyseOneAiImage(image, index, total){
  const sessionKey=getGeminiKey(),controller=new AbortController(),timer=setTimeout(()=>controller.abort(),55000);
  try{
    const response=await fetch('/api/analyse',{cache:'no-store',method:'POST',headers:{'Content-Type':'application/json'},body:JSON.stringify(sessionKey?{image,apiKey:sessionKey}:{image}),signal:controller.signal});
    const text=await response.text();let parsed={};try{parsed=JSON.parse(text)}catch{}
    if(!response.ok)throw new Error(parsed.error||`AI server failed (${response.status})`);
    return parsed;
  }finally{clearTimeout(timer)}
}
async function analyseAiMedia(){
  const images=aiMediaData.filter(x=>x.kind==='image').map(x=>x.data);if(!images.length){toast('Take or upload at least one photo first');return}
  $("aiLoading").classList.remove("hidden");$("aiResult").classList.add("hidden");$("addAiQuoteBtn").classList.add("hidden");$("saveAiLearningBtn").classList.add("hidden");
  try{
    const results=[];
    for(let i=0;i<images.length;i++){
      $("aiLoading").textContent=`Looking at photo ${i+1} of ${images.length}…`;
      results.push(await analyseOneAiImage(images[i],i,images.length));
    }
    aiEstimate=calculateAiQuote(mergeAiEstimates(results));renderAiResult(aiEstimate);toast('All photos analysed ✓');
  }catch(e){const msg=e?.name==='AbortError'?'The AI server timed out. Try the photos again.':(e?.message||'AI analysis failed.');$("aiResult").innerHTML=`<strong>AI analysis unavailable</strong><p>${escapeHtml(msg)}</p>`;$("aiResult").classList.remove("hidden")}
  finally{$("aiLoading").classList.add("hidden");$("aiLoading").textContent='Looking at all photos and estimating the rubbish…'}
}
function addAiEstimateToQuote(){
  if(!aiEstimate?.waste){toast('Analyse a photo first');return}
  for(const [key,val] of Object.entries(aiEstimate.waste)){const input=$(`[data-key="${key}"] [data-qty]`);if(input)input.value=cleanNum((Number(input.value)||0)+val)}
  const note=`AI media estimate: ${aiEstimate.summary||'Rubbish identified from photos/video.'} Confidence: ${aiEstimate.confidence||'unknown'}. ${aiEstimate.notes||''}`.trim();const notes=$('jobNotes');notes.value=notes.value?`${notes.value}\n${note}`:note;recalc();closeAiPicture();toast('AI estimate added to quote')
}

/* Owner business-management layer — deliberately leaves the working AI endpoint and AI analysis functions untouched. */
let calendarCursor=new Date();calendarCursor.setDate(1);
function ownerTab(tab){
  document.querySelectorAll('[data-owner-tab]').forEach(b=>b.classList.toggle('selected',b.dataset.ownerTab===tab));
  document.querySelectorAll('.owner-tab').forEach(e=>e.classList.add('hidden'));
  const el=$("ownerTab"+tab.charAt(0).toUpperCase()+tab.slice(1));if(el)el.classList.remove('hidden');
  if(tab==='overview'||tab==='jobs'||tab==='payments'||tab==='calendar'||tab==='invoices')renderDashboard();
  if(tab==='invoices')renderInvoices();
  if(tab==='calendar')renderCalendar();
  if(tab==='settings'){renderDisposalCostSettings();loadBusinessSettings();renderDisposalHistory();renderLearningRecords();}
}
function jobStatus(q){return q.status||'Quoted'}
function statusLabel(s){return {'Pending Acceptance':'⏳ Pending Acceptance',Accepted:'✅ Accepted',Denied:'❌ Denied',Quoted:'📝 Quoted',Booked:'📅 Booked',Completed:'✅ Completed',Cancelled:'❌ Cancelled',Archived:'📦 Archived'}[s]||s}
function formatJobDate(q){if(!q.jobDate)return 'No date booked';const d=new Date(q.jobDate+'T00:00:00');return d.toLocaleDateString('en-GB',{weekday:'short',day:'numeric',month:'short',year:'numeric'})+(q.jobTime?` · ${q.jobTime}`:'')}
function getSelectedQuote(){
  const d=getData(),p=getPayment(),type=getDocumentType();
  return {number:$('quoteNumber').value||nextDocumentNumber(type),documentType:type,date:todayISO(),name:$('customerName').value.trim(),phone:$('customerPhone').value.trim(),address:$('customerAddress').value.trim(),notes:$('jobNotes').value.trim(),jobDate:$('jobDate').value,jobTime:$('jobTime').value,paymentMethod:p.method,paymentStatus:p.status,payment:`${p.method} · ${p.status}`,quote:d.totalQuote,netQuote:d.quote,vatEnabled:d.vatEnabled,vatRate:d.vatRate,vatAmount:d.vatAmount,disposalVatEnabled:d.disposalVatEnabled,disposalVatAmount:d.disposalVatAmount,wasteCost:d.disposalCost,cost:d.totalCost,profit:d.quote-d.totalCost,waste:d.waste,labour:d.labour,labourBase:d.labourBase,extraLabour:d.extraTotal,status:'Quoted'}
}
function saveQuote(){
  const q=getSelectedQuote();
  const old=state.find(x=>x.number===q.number);if(old)q.status=old.status||'Quoted';
  if(!q.name&&!q.address){toast('Add customer details first');return null}
  const existing=state.findIndex(x=>x.number===q.number);
  if(existing>=0)state[existing]={...state[existing],...q};else state.unshift(q);
  saveState();
  $('quoteNumber').value=nextDocumentNumber('Quote');
  toast(existing>=0?'Quote updated ✓':'Quote saved ✓');
  return q;
}
function updateSavedQuoteFromForm(){const q=getSelectedQuote(),idx=state.findIndex(x=>x.number===q.number);if(idx<0)return saveQuote();state[idx]={...state[idx],...q};saveState();return state[idx]}
function markAccepted(i){const q=state[i];if(!q)return;q.status='Accepted';q.customerResponse='Accepted';q.acceptedAt=todayISO();saveState();renderDashboard();toast('Quote accepted ✓')}
function markDenied(i){const q=state[i];if(!q)return;if(!confirm('Mark this quote as denied?'))return;q.status='Denied';q.customerResponse='Denied';q.deniedAt=todayISO();saveState();renderDashboard();toast('Quote marked denied')}
function bookJob(i){
  const q=state[i];if(!q)return;
  if(q.status!=='Accepted'){toast('Customer must accept the quote first');return}
  if(!q.jobDate){toast('Set a job date on the quote first');return}
  q.status='Booked';q.bookedAt=todayISO();saveState();renderDashboard();toast('Job booked ✓');
}
function completeJob(i){
  const q=state[i];if(!q)return;
  if(q.completedAt||jobStatus(q)==='Completed'||jobStatus(q)==='Archived'){toast('This job is already completed');return}
  if(!confirm(`Mark ${q.name||'this job'} as completed? It will be archived automatically and an invoice will be created.`))return;
  q.status='Archived';
  q.completedAt=q.completedAt||todayISO();
  q.completed=true;
  q.completedFromStatus='Completed';
  q.archivedAt=q.archivedAt||new Date().toISOString();
  ensureInvoiceForJob(q);
  saveState();renderDashboard();renderInvoices();
  ownerTab('invoices');
  toast(`Job completed ✓ Archived ✓ Invoice ${q.invoiceNumber} created automatically`);
}
function cancelJob(i){const q=state[i];if(!q)return;if(!confirm('Cancel this job?'))return;q.status='Cancelled';q.cancelledAt=todayISO();saveState();renderDashboard();toast('Job cancelled')}
function archiveJob(i){const q=state[i];if(!q)return;q.status='Archived';saveState();renderDashboard();toast('Job archived')}
function restoreJob(i){const q=state[i];if(!q)return;q.status='Quoted';q.customerResponse=undefined;saveState();renderDashboard();toast('Job restored')}
function markPaid(i){const q=state[i];if(!q)return;ensureInvoiceForJob(q);q.paymentStatus='Paid';q.payment=q.paymentMethod+' · Paid';q.paidAt=todayISO();saveState();renderDashboard();renderInvoices();toast(`Payment marked paid ✓ Invoice ${q.invoiceNumber} created automatically`)}
function markOutstanding(i){const q=state[i];if(!q)return;q.paymentStatus='Outstanding';q.payment=q.paymentMethod+' · Outstanding';saveState();renderDashboard();toast('Payment marked outstanding')}
function customerMessage(q,type='quote'){
  const b=getBusiness();const name=q.name||'Customer';
  if(type==='reminder')return `${b.name}\n\nHi ${name}, just a quick reminder that ${money(q.quote)} is still outstanding for your property clearance. Please contact us if you have any questions.\n\n${b.phone}`;
  if(type==='booking')return `${b.name}\n\nHi ${name}, your property clearance is booked for ${formatJobDate(q)}.\n\nAddress: ${q.address||'As agreed'}\nQuote: ${money(q.quote)}\n\nIf anything changes, please contact us on ${b.phone}.`;
  const invoice=q.documentType==='Invoice';
  const review=invoice?`\n\n⭐ Happy with our service? We'd really appreciate a review.\n\n⭐ Facebook\n${b.facebook||""}\n⭐ Google\n${b.googleReview||DEFAULT_BUSINESS.googleReview}`:"";
  return `${b.name}\n\n${invoice?'Invoice':'Waste Removal Quote'}\n\nCustomer: ${name}${q.address?`\nAddress: ${q.address}`:''}${q.jobDate?`\nJob date: ${formatJobDate(q)}`:''}\n\n${invoice?'Amount due':'Quote total'}: ${money(q.quote)}\n\nThank you for choosing ${b.name}.\n${b.phone}${review}`;
}
function sendQuoteWhatsApp(q=getSelectedQuote()){window.open('https://wa.me/?text='+encodeURIComponent(customerMessage(q,'quote')),'_blank')}
function sendBookingWhatsApp(q){window.open('https://wa.me/?text='+encodeURIComponent(customerMessage(q,'booking')),'_blank')}
function sendReminderWhatsApp(q){window.open('https://wa.me/?text='+encodeURIComponent(customerMessage(q,'reminder')),'_blank')}
function openNavigation(q){
  const address=(q.address||'').trim();
  if(!address){toast('This job has no address');return}
  const url='https://www.google.com/maps/search/?api=1&query='+encodeURIComponent(address);
  window.open(url,'_blank');
}
function customerFeedbackMessage(q){
  const b=getBusiness(),name=q.name||'there',page=b.facebook||'';
  const google=getBusiness().googleReview||DEFAULT_BUSINESS.googleReview;
  return `${b.name}\n\nHi ${name}, thank you for choosing us for your property clearance. We hope you were happy with the service.\n\nIf you were happy with the service, we'd really appreciate it if you could leave us a review.\n\n⭐ Facebook${page?'\n'+page:''}\n⭐ Google\n${google}\n\nThank you again for choosing ${b.name}!\n${b.phone}`;
}
function sendFeedbackWhatsApp(q){
  const b=getBusiness();
  if(!b.facebook){toast('Add your Facebook page link in Owner Settings first');return}
  window.open('https://wa.me/?text='+encodeURIComponent(customerFeedbackMessage(q)),'_blank');
}
function openLoadTracking(i){
  const q=state[i];if(!q)return;
  window.currentLoadJobIndex=i;
  if($("loadJobTitle"))$("loadJobTitle").textContent=`${q.number} · ${q.name||'Customer'}`;
  renderLoadTracking(q);
  $("loadModal").classList.remove('hidden');
}
function renderLoadTracking(q){
  const loads=Array.isArray(q.loads)?q.loads:[];
  if($('loadFormHeading'))$('loadFormHeading').textContent=loads.length?`Add another load (Load ${loads.length+1})`:'Add a load';
  if($('addLoadBtn'))$('addLoadBtn').textContent=loads.length?`➕ ADD ANOTHER LOAD (LOAD ${loads.length+1})`:'➕ ADD LOAD';
  if($("loadList"))$("loadList").innerHTML=loads.length?loads.map((l,n)=>`<div class="quote-record"><strong>Load ${n+1}</strong><div class="muted">${Number(l.tonnes||0).toFixed(2)} tonnes${l.actualDisposalCost!=null?' · Actual disposal '+money(l.actualDisposalCost):''}</div><button data-remove-load="${n}" type="button">REMOVE</button></div>`).join(''):'<p class="muted">No loads recorded yet.</p>';
  const total=loads.reduce((a,l)=>a+Number(l.tonnes||0),0),actual=loads.reduce((a,l)=>a+(Number(l.actualDisposalCost)||0),0),labour=loads.filter(l=>l.actualDisposalCost!=null).length*getLoadLabour(),combined=actual+labour;
  if($("loadTotals"))$("loadTotals").textContent=`Total tracked weight: ${total.toFixed(2)} tonnes · Disposal: ${money(actual)} · Load labour: ${money(labour)} · Total actual load cost: ${money(combined)}`;
}
function addLoad(){
  const i=window.currentLoadJobIndex;if(!Number.isInteger(i)||!state[i])return;
  const tonnes=Number($("loadWeight").value),actualRaw=$("loadDisposalCost").value.trim(),actual=actualRaw===''?null:Number(actualRaw);
  if(!Number.isFinite(tonnes)||tonnes<=0){toast('Enter a load weight');return}
  if(actual!==null&&(!Number.isFinite(actual)||actual<0)){toast('Enter a valid disposal cost');return}
  const q=state[i];q.loads=Array.isArray(q.loads)?q.loads:[];q.loads.push({tonnes:Number(tonnes.toFixed(2)),actualDisposalCost:actual===null?null:Number(actual.toFixed(2)),date:todayISO()});saveState();$("loadWeight").value='';$("loadDisposalCost").value='';renderLoadTracking(q);renderDashboard();toast('Load added ✓');
}
function removeLoad(n){const i=window.currentLoadJobIndex;if(!Number.isInteger(i)||!state[i])return;const q=state[i];if(!Array.isArray(q.loads))return;q.loads.splice(n,1);saveState();renderLoadTracking(q);renderDashboard();toast('Load removed')}
function getEstimatedDisposalCost(q){
  if(q.wasteCost!=null) return Number(q.wasteCost)||0;
  const labour=Number(q.labour||0), total=Number(q.cost||0);
  return Math.max(0,total-labour);
}
function recordJobDisposalLearning(q,actual){
  const estimated=getEstimatedDisposalCost(q);
  if(!Number.isFinite(actual)||actual<0||estimated<=0)return;
  const rows=getAiLearning();
  const ratio=actual/estimated;
  rows.push({date:new Date().toISOString(),actualCost:Number(actual.toFixed(2)),estimatedCost:Number(estimated.toFixed(2)),ratio,waste:q.waste||{},source:'completed-job'});
  localStorage.setItem('epc_ai_learning',JSON.stringify(rows.slice(-100)));
}
function openJobEditor(i){
  const q=state[i];if(!q)return;
  window.currentJobEditIndex=i;
  $('jobEditTitle').textContent=`${q.number} · ${q.name||'Customer'}`;
  $('jobEditStatus').textContent=statusLabel(jobStatus(q));
  $('jobEditQuote').textContent=money(q.quote);
  $('jobEditEstimatedDisposal').textContent=money(getEstimatedDisposalCost(q));
  $('jobEditActualDisposal').value=q.actualDisposalCost!=null?q.actualDisposalCost:'';
  $('jobEditPaymentStatus').textContent=q.paymentStatus||'Outstanding';
  $('jobEditModal').classList.remove('hidden');
}
function saveJobEditor(){
  const i=window.currentJobEditIndex,q=state[i];if(!q)return;
  const raw=$('jobEditActualDisposal').value.trim();
  if(raw!=='' && (!Number.isFinite(Number(raw))||Number(raw)<0)){toast('Enter a valid actual disposal cost');return}
  const previous=q.actualDisposalCost;
  if(raw==='') delete q.actualDisposalCost;
  else q.actualDisposalCost=Number(Number(raw).toFixed(2));
  if(q.actualDisposalCost!=null){
    q.disposalCost=q.actualDisposalCost;
    q.profit=Number(q.quote||0)-q.actualDisposalCost;
    if(previous!==q.actualDisposalCost || previous==null) recordJobDisposalLearning(q,q.actualDisposalCost);
  }else{
    q.disposalCost=undefined;
    q.profit=Number(q.quote||0)-Number(q.cost||0);
  }
  if(jobStatus(q)!=='Completed'){q.status='Completed';q.completedAt=q.completedAt||todayISO();}
  saveState();
  $('jobEditModal').classList.add('hidden');
  renderDashboard();renderLearningRecords();
  if($('dashboardAiLearning'))$('dashboardAiLearning').textContent=getAiLearningStatus();
  toast('Completed job updated ✓');
}
function ensureInvoiceForJob(q){
  if(!q)return null;
  if(!q.invoiceNumber)q.invoiceNumber=nextDocumentNumber('Invoice');
  q.invoiceCreatedAt=q.invoiceCreatedAt||new Date().toISOString();
  q.invoiceStatus=q.invoiceStatus||'Ready';
  q.documentType='Invoice';
  return q;
}
async function invoiceJob(i){
  const q=state[i];if(!q)return;
  ensureInvoiceForJob(q); saveState(); renderInvoices();
  const snapshot={name:$('customerName').value,phone:$('customerPhone').value,address:$('customerAddress').value,notes:$('jobNotes').value,jobDate:$('jobDate').value,jobTime:$('jobTime').value,quoteNumber:$('quoteNumber').value,doc:document.querySelector('[data-document-type].selected')?.dataset.documentType||'Quote',paymentMethod:document.querySelector('[data-payment-method].selected')?.dataset.paymentMethod||'Cash',paymentStatus:document.querySelector('[data-payment-status].selected')?.dataset.paymentStatus||'Outstanding'};
  try{
    loadQuoteIntoForm(q);
    $('quoteNumber').value=q.invoiceNumber;
    document.querySelectorAll('[data-document-type]').forEach(x=>x.classList.toggle('selected',x.dataset.documentType==='Invoice'));
    updateDocumentType();
    await makePdfQuote();
    q.invoiceLastGeneratedAt=new Date().toISOString();
    q.invoiceStatus='Generated';
    saveState();renderInvoices();
  }finally{
    $('customerName').value=snapshot.name;$('customerPhone').value=snapshot.phone;$('customerAddress').value=snapshot.address;$('jobNotes').value=snapshot.notes;$('jobDate').value=snapshot.jobDate;$('jobTime').value=snapshot.jobTime;$('quoteNumber').value=snapshot.quoteNumber;
    document.querySelectorAll('[data-document-type]').forEach(x=>x.classList.toggle('selected',x.dataset.documentType===snapshot.doc));
    document.querySelectorAll('[data-payment-method]').forEach(x=>x.classList.toggle('selected',x.dataset.paymentMethod===snapshot.paymentMethod));
    document.querySelectorAll('[data-payment-status]').forEach(x=>x.classList.toggle('selected',x.dataset.paymentStatus===snapshot.paymentStatus));
    updateDocumentType();recalc();
  }
}
function invoiceMessage(q){
  const b=getBusiness(), name=q.name||'Customer';
  return `${b.name}\n\nInvoice ${q.invoiceNumber||q.number}\n\nHi ${name}, please find your invoice for ${money(q.quote)}.\n\nThank you for choosing ${b.name}.\n${b.phone}`;
}
function sendInvoiceWhatsApp(i){const q=state[i];if(!q)return;window.open('https://wa.me/?text='+encodeURIComponent(invoiceMessage(q)),'_blank')}
function sendInvoiceEmail(i){
  const q=state[i];if(!q)return;
  const subject=encodeURIComponent(`Invoice ${q.invoiceNumber||q.number} - ${getBusiness().name}`);
  const body=encodeURIComponent(invoiceMessage(q));
  const email=(q.email||'').trim();
  window.location.href=`mailto:${email}?subject=${subject}&body=${body}`;
}
async function shareInvoicePdf(i){return invoiceJob(i)}
function renderInvoices(){
  const els=[$('invoicesList'),$('ownerOverviewInvoicesList')].filter(Boolean);if(!els.length)return;
  const rows=state.map((q,i)=>({q,i})).filter(x=>x.q.invoiceNumber||x.q.documentType==='Invoice');
  const html=rows.length?rows.slice().reverse().map(({q,i})=>{
    const inv=q.invoiceNumber||q.number;
    const status=q.paymentStatus||'Outstanding';
    return `<div class="quote-record"><div class="record-top"><div><strong>${escapeHtml(inv)} — ${escapeHtml(q.name||'No name')}</strong><div class="muted">${statusLabel(jobStatus(q))} · ${escapeHtml(q.invoiceStatus||'Ready')} · ${formatJobDate(q)}</div></div><strong>${money(q.quote)}</strong></div><div class="muted">${escapeHtml(q.email||'No email')} · ${escapeHtml(q.phone||'No phone')} · ${escapeHtml(status)}</div><div class="record-actions"><button class="primary" data-invoice-action="pdf" data-index="${i}">📄 MAKE / SHARE PDF</button><button data-invoice-action="whatsapp" data-index="${i}">💬 WHATSAPP</button><button data-invoice-action="email" data-index="${i}">✉️ EMAIL</button>${status==='Paid'?`<button data-invoice-action="outstanding" data-index="${i}">⏳ UNPAID</button>`:`<button data-invoice-action="paid" data-index="${i}">💷 MARK PAID</button>`}</div></div>`;
  }).join(''):'<p class="muted">No invoices have been created yet. Completing a job creates one automatically.</p>';
  els.forEach(el=>el.innerHTML=html);
}

function renderJobCard(q,i,mode='jobs'){
  const status=jobStatus(q), actions=[];
  if(status==='Pending Acceptance'){actions.push(`<button class="primary" data-job-action="accept" data-index="${i}">✅ MARK ACCEPTED</button>`);actions.push(`<button data-job-action="deny" data-index="${i}">❌ MARK DENIED</button>`)}
  if(status==='Accepted')actions.push(`<button data-job-action="book" data-index="${i}">📅 BOOK JOB</button>`);
  if(status!=='Completed'&&status!=='Cancelled'&&status!=='Archived')actions.push(`<button class="primary" data-job-action="complete" data-index="${i}">✅ MARK JOB COMPLETED</button>`);
  if(status!=='Cancelled'&&status!=='Archived')actions.push(`<button data-job-action="sendbooking" data-index="${i}">💬 SEND MESSAGE</button>`);
  if(q.address)actions.push(`<button data-job-action="navigate" data-index="${i}">📍 NAVIGATE</button>`);
  if(status==='Booked'||status==='Completed')actions.push(`<button data-job-action="loads" data-index="${i}">🚛 LOAD TRACKING</button>`);
  if(status==='Completed'){actions.push(`<button data-job-action="editjob" data-index="${i}">✏️ EDIT JOB / DISPOSAL</button>`);actions.push(`<button data-job-action="invoice" data-index="${i}">🧾 MAKE INVOICE</button>`);actions.push(`<button data-job-action="feedback" data-index="${i}">⭐ REVIEW REQUEST</button>`);}
  if(status==='Quoted'||status==='Pending Acceptance'||status==='Accepted'||status==='Booked')actions.push(`<button data-job-action="cancel" data-index="${i}">❌ CANCEL</button>`);
  actions.push(`<button data-job-action="load" data-index="${i}">✏️ LOAD QUOTE</button>`);
  if(q.paymentStatus==='Outstanding'||!q.paymentStatus)actions.push(`<button data-job-action="paid" data-index="${i}">💷 MARK PAID</button>`);else actions.push(`<button data-job-action="outstanding" data-index="${i}">⏳ UNPAID</button>`);
  if(q.paymentStatus==='Outstanding'||!q.paymentStatus)actions.push(`<button data-job-action="reminder" data-index="${i}">📲 PAYMENT REMINDER</button>`);
  if(status==='Completed'||status==='Cancelled')actions.push(`<button data-job-action="archive" data-index="${i}">📦 ARCHIVE</button>`);
  if(status==='Archived'||status==='Cancelled')actions.push(`<button data-job-action="restore" data-index="${i}">↩️ RESTORE</button>`);
  actions.push(`<button data-job-action="cost" data-index="${i}">🔒 MY COSTS</button>`);
  return `<div class="quote-record"><div class="record-top"><div><strong>${escapeHtml(q.number)} — ${escapeHtml(q.name||'No name')}</strong><div class="muted">${statusLabel(status)} · ${formatJobDate(q)}</div></div><strong>${money(q.quote)}</strong></div><div class="muted">${escapeHtml(q.address||'No address')} · ${escapeHtml(q.paymentMethod||'Cash')} · ${escapeHtml(q.paymentStatus||'Outstanding')}</div><div class="record-actions">${actions.join('')}</div></div>`;
}
let jobsFilter='active';
function renderJobsList(){
  const rows=state.map((q,i)=>({q,i}));
  const filtered=jobsFilter==='archived'?rows.filter(x=>jobStatus(x.q)==='Archived'):jobsFilter==='all'?rows:rows.filter(x=>jobStatus(x.q)!=='Archived');
  $('jobsList').innerHTML=filtered.length?filtered.map(x=>renderJobCard(x.q,x.i)).join(''):'<p class="muted">No jobs in this view.</p>';
  document.querySelectorAll('[data-job-filter]').forEach(b=>b.classList.toggle('selected',b.dataset.jobFilter===jobsFilter));
}
function renderPaymentsList(){
  const rows=state.filter(q=>jobStatus(q)!=='Archived');
  $('paymentsList').innerHTML=rows.length?rows.map((q,i)=>`<div class="payment-record"><div><strong>${escapeHtml(q.name||'No name')}</strong><span class="status-pill ${q.paymentStatus==='Paid'?'paid':'due'}">${q.paymentStatus||'Outstanding'}</span></div><div class="muted">${escapeHtml(q.number)} · ${formatJobDate(q)} · ${escapeHtml(q.paymentMethod||'Cash')}</div><div class="payment-amount">${money(q.quote)}</div><div class="record-actions">${q.paymentStatus==='Paid'?`<button data-job-action="outstanding" data-index="${state.indexOf(q)}">MARK OUTSTANDING</button>`:`<button class="primary" data-job-action="paid" data-index="${state.indexOf(q)}">MARK PAID</button><button data-job-action="reminder" data-index="${state.indexOf(q)}">SEND REMINDER</button>`}</div></div>`).join(''):'<p class="muted">No payment records yet.</p>';
}
function renderDisposalHistory(){
  const el=$('disposalHistory');if(!el)return;let rows=[];try{rows=JSON.parse(localStorage.getItem('epc_disposal_history')||'[]')}catch{}
  if(!rows.length){el.innerHTML='<p class="muted">No disposal cost changes recorded yet.</p>';return}
  el.innerHTML=rows.slice(0,10).map(r=>`<div class="history-row"><strong>${new Date(r.date).toLocaleDateString('en-GB')} ${new Date(r.date).toLocaleTimeString('en-GB',{hour:'2-digit',minute:'2-digit'})}</strong><span>${Object.entries(r.costs).map(([k,v])=>`${escapeHtml(CONFIG.waste[k]?.label||k)} ${money(v)}`).join(' · ')}</span></div>`).join('');
}
function renderLearningRecords(){const rows=getAiLearning();if($('learningRecordCount'))$('learningRecordCount').textContent=rows.length?`${rows.length} real disposal ${rows.length===1?'job':'jobs'} recorded. Resetting these records only clears the learning history; it does not change your AI setup or API key.`:'No AI learning records yet.'}
function renderCalendar(){
  const y=calendarCursor.getFullYear(),m=calendarCursor.getMonth();$('calendarTitle').textContent=calendarCursor.toLocaleDateString('en-GB',{month:'long',year:'numeric'});
  const first=new Date(y,m,1),days=new Date(y,m+1,0).getDate(),offset=(first.getDay()+6)%7;let html=['Mon','Tue','Wed','Thu','Fri','Sat','Sun'].map(x=>`<div class="cal-head">${x}</div>`).join('');
  for(let i=0;i<offset;i++)html+='<div class="cal-day empty"></div>';
  for(let d=1;d<=days;d++){const iso=`${y}-${String(m+1).padStart(2,'0')}-${String(d).padStart(2,'0')}`,count=state.filter(q=>q.jobDate===iso&&jobStatus(q)!=='Cancelled'&&jobStatus(q)!=='Archived').length;html+=`<button class="cal-day ${count?'has-jobs':''}" data-cal-date="${iso}"><strong>${d}</strong>${count?`<span>${count} job${count===1?'':'s'}</span>`:''}</button>`}
  $('calendarGrid').innerHTML=html;
  const selected=$('calendarGrid').querySelector('.cal-day.selected')?.dataset.calDate||new Date().toISOString().slice(0,10);renderCalendarJobs(selected);
}
function renderCalendarJobs(date){
  const jobs=state.map((q,i)=>({q,i})).filter(x=>x.q.jobDate===date&&jobStatus(x.q)!=='Archived');
  $('calendarJobs').innerHTML=`<h3>${new Date(date+'T00:00:00').toLocaleDateString('en-GB',{weekday:'long',day:'numeric',month:'long'})}</h3>`+(jobs.length?jobs.sort((a,b)=>(a.q.jobTime||'99:99').localeCompare(b.q.jobTime||'99:99')).map(x=>renderJobCard(x.q,x.i,'calendar')).join(''):'<p class="muted">No jobs booked for this date.</p>');
  document.querySelectorAll('[data-cal-date]').forEach(b=>b.classList.toggle('selected',b.dataset.calDate===date));
}
function loadQuoteIntoForm(q){
  showScreen('ownerScreen');
  $('customerName').value=q.name||'';$('customerPhone').value=q.phone||'';$('customerAddress').value=q.address||'';$('jobNotes').value=q.notes||'';$('jobDate').value=q.jobDate||'';$('jobTime').value=q.jobTime||'';$('customLabour').value=q.extraLabour||0;
  Object.entries(q.waste||{}).forEach(([k,v])=>{const input=$(`[data-key="${k}"] [data-qty]`);if(input)input.value=v||0});
  document.querySelectorAll('#extras [data-extra]').forEach(b=>b.classList.toggle('active',Object.prototype.hasOwnProperty.call(q.extras||{},b.dataset.extra)));
  document.querySelectorAll('.price-options button').forEach(b=>b.classList.toggle('selected',b.dataset.price===(q.mode||'standard')));$('customPriceWrap').classList.toggle('hidden',(q.mode||'standard')!=='custom');if($('customPrice'))$('customPrice').value=q.mode==='custom'?q.quote:0;
  document.querySelectorAll('[data-payment-method]').forEach(b=>b.classList.toggle('selected',b.dataset.paymentMethod===(q.paymentMethod||'Cash')));document.querySelectorAll('[data-payment-status]').forEach(b=>b.classList.toggle('selected',b.dataset.paymentStatus===(q.paymentStatus||'Outstanding')));
  document.querySelectorAll('[data-document-type]').forEach(b=>b.classList.toggle('selected',b.dataset.documentType===(q.documentType||'Quote')));updateDocumentType();recalc();toast('Quote loaded ✓');
}
function handleJobAction(e){const b=e.target.closest('[data-job-action]');if(!b)return;const i=Number(b.dataset.index),a=b.dataset.jobAction,q=state[i];if(!q)return;if(a==='accept')markAccepted(i);if(a==='deny')markDenied(i);if(a==='book')bookJob(i);if(a==='complete')completeJob(i);if(a==='paid')markPaid(i);if(a==='outstanding')markOutstanding(i);if(a==='cancel')cancelJob(i);if(a==='archive')archiveJob(i);if(a==='restore')restoreJob(i);if(a==='cost')showCosts(q);if(a==='load')loadQuoteIntoForm(q);if(a==='sendbooking')sendBookingWhatsApp(q);if(a==='reminder')sendReminderWhatsApp(q);if(a==='navigate')openNavigation(q);if(a==='loads')openLoadTracking(i);if(a==='feedback')sendFeedbackWhatsApp(q);if(a==='editjob')openJobEditor(i);if(a==='invoice')invoiceJob(i)}
function handleInvoiceAction(e){const b=e.target.closest('[data-invoice-action]');if(!b)return;const i=Number(b.dataset.index),a=b.dataset.invoiceAction;if(a==='pdf')invoiceJob(i);if(a==='whatsapp')sendInvoiceWhatsApp(i);if(a==='email')sendInvoiceEmail(i);if(a==='paid')markPaid(i);if(a==='outstanding')markOutstanding(i);renderInvoices();}
function renderDashboard(){
  const now=new Date(),day=now.toISOString().slice(0,10),weekStart=new Date(now);weekStart.setDate(now.getDate()-((now.getDay()+6)%7));weekStart.setHours(0,0,0,0),month=now.getMonth();
  const paid=q=>q.paymentStatus==='Paid';
  const visible=state.filter(q=>jobStatus(q)!=='Archived'),completedJobs=state.filter(q=>q.completedAt||q.completed===true||jobStatus(q)==='Completed'),outstanding=visible.filter(q=>!paid(q)).reduce((s,q)=>s+Number(q.quote||0),0);
  const completedOn=(q,start,end)=>{const d=new Date(q.completedAt||q.date);return d>=start&&(end?d<end:true)};
  const dayEnd=new Date(day);dayEnd.setDate(dayEnd.getDate()+1);
  const dailyCompleted=completedJobs.filter(q=>completedOn(q,new Date(day),dayEnd));
  const weeklyCompleted=completedJobs.filter(q=>completedOn(q,weekStart));
  const monthlyStart=new Date(now.getFullYear(),month,1),monthlyEnd=new Date(now.getFullYear(),month+1,1);
  const monthlyCompleted=completedJobs.filter(q=>completedOn(q,monthlyStart,monthlyEnd));
  const daily=dailyCompleted.reduce((s,q)=>s+Number(q.profit||0),0),weekly=weeklyCompleted.reduce((s,q)=>s+Number(q.profit||0),0),monthly=monthlyCompleted.reduce((s,q)=>s+Number(q.profit||0),0);
  const dailyRevenue=dailyCompleted.reduce((s,q)=>s+Number(q.quote||0),0),monthlyRevenue=monthlyCompleted.reduce((s,q)=>s+Number(q.quote||0),0);
  if($('dailyRevenue'))$('dailyRevenue').textContent=money(dailyRevenue);if($('dailyProfit'))$('dailyProfit').textContent=money(daily);if($('weeklyProfit'))$('weeklyProfit').textContent=money(weekly);if($('monthlyProfit'))$('monthlyProfit').textContent=money(monthly);if($('monthlyRevenue'))$('monthlyRevenue').textContent=money(monthlyRevenue);if($('outstandingTotal'))$('outstandingTotal').textContent=money(outstanding);
  if($('dashboardAiLearning'))$('dashboardAiLearning').textContent=getAiLearningStatus();
  const wk=visible.filter(q=>new Date(q.date)>=weekStart),quoted=wk.reduce((s,q)=>s+Number(q.quote||0),0),paidTotal=wk.filter(paid).reduce((s,q)=>s+Number(q.quote||0),0),out=wk.filter(q=>!paid(q)).reduce((s,q)=>s+Number(q.quote||0),0),profit=wk.reduce((s,q)=>s+Number(q.profit||0),0);
  if($('weekJobCount'))$('weekJobCount').textContent=weeklyCompleted.length;if($('weekQuoted'))$('weekQuoted').textContent=money(quoted);if($('weekPaid'))$('weekPaid').textContent=money(paidTotal);if($('weekOutstanding'))$('weekOutstanding').textContent=money(out);if($('weekProfit'))$('weekProfit').textContent=money(profit);
  const completed=completedJobs.length;if($('totalJobsStat'))$('totalJobsStat').textContent=visible.length+completedJobs.filter(q=>jobStatus(q)==='Archived').length;if($('averageJobStat'))$('averageJobStat').textContent=money(completedJobs.length?completedJobs.reduce((s,q)=>s+Number(q.quote||0),0)/completedJobs.length:0);if($('completedJobsStat'))$('completedJobsStat').textContent=completed;if($('paidJobsStat'))$('paidJobsStat').textContent=completedJobs.filter(paid).length;
  const recent=visible.slice(0,8);if($('savedList'))$('savedList').innerHTML=recent.length?recent.map(q=>renderJobCard(q,state.indexOf(q),'overview')).join(''):'<p class="muted">No saved quotes or jobs yet.</p>';
  if($('jobsList'))renderJobsList();if($('paymentsList'))renderPaymentsList();
}
function bindEnhanced(){
  document.querySelectorAll('[data-owner-tab]').forEach(b=>b.onclick=()=>ownerTab(b.dataset.ownerTab));
  document.querySelectorAll('[data-open-invoices]').forEach(b=>b.onclick=()=>ownerTab('invoices'));
  document.querySelectorAll('[data-job-filter]').forEach(b=>b.onclick=()=>{jobsFilter=b.dataset.jobFilter;renderJobsList()});
  $('savedList')?.addEventListener('click',handleJobAction);$('jobsList')?.addEventListener('click',handleJobAction);$('paymentsList')?.addEventListener('click',handleJobAction);$('calendarJobs')?.addEventListener('click',handleJobAction);$('invoicesList')?.addEventListener('click',handleInvoiceAction);
  $('calendarGrid')?.addEventListener('click',e=>{const b=e.target.closest('[data-cal-date]');if(b)renderCalendarJobs(b.dataset.calDate)});
  $('closeLoadModal')?.addEventListener('click',()=>$('loadModal').classList.add('hidden'));$('addLoadBtn')?.addEventListener('click',addLoad);$('loadList')?.addEventListener('click',e=>{const b=e.target.closest('[data-remove-load]');if(b)removeLoad(Number(b.dataset.removeLoad))});
  $('calendarPrev')?.addEventListener('click',()=>{calendarCursor.setMonth(calendarCursor.getMonth()-1);renderCalendar()});$('calendarNext')?.addEventListener('click',()=>{calendarCursor.setMonth(calendarCursor.getMonth()+1);renderCalendar()});
  $('saveBusinessSettingsBtn')?.addEventListener('click',saveBusinessSettings);$('resetPdfSettingsBtn')?.addEventListener('click',()=>{if(confirm('Reset all PDF wording, visibility, colours, logo sizing and positions to the original defaults?')){const s=getAppSettings();s.pdf=cloneDefaultSettings().pdf;saveAppSettings(s);renderAppSettings();toast('PDF settings reset ✓')}});$('saveFullHousePricingBtn')?.addEventListener('click',saveAdvancedPricing);$('saveCommonWeightsBtn')?.addEventListener('click',saveAdvancedPricing);$('saveExtraPricesBtn')?.addEventListener('click',saveAdvancedPricing);$('saveAllOwnerSettingsBtn')?.addEventListener('click',saveAllOwnerSettings);$('resetAllSettingsBtn')?.addEventListener('click',resetAppSettings);
  $('resetAiLearningBtn')?.addEventListener('click',()=>{if(confirm('Reset all saved AI disposal-cost learning records?')){localStorage.removeItem('epc_ai_learning');renderLearningRecords();if($('dashboardAiLearning'))$('dashboardAiLearning').textContent=getAiLearningStatus();toast('AI learning records reset')}});
  loadBusinessSettings();renderDisposalHistory();renderLearningRecords();renderAppSettings();
}
function bind(){bindCore();bindEnhanced()}
async function init(){
  // Hydrate from IndexedDB when it has data. This survives normal app/browser closes.
  try{
    const saved=await idbGet("epc_quotes");
    if(Array.isArray(saved)){state=saved;localStorage.setItem("epc_quotes",JSON.stringify(state));}
    else if(state.length) await idbSet("epc_quotes",state);
  }catch{}
  const persisted=getAppSettings();if(persisted.commonWeights){Object.entries(persisted.commonWeights).forEach(([k,v])=>{if(CONFIG.common[k]!=null&&Number.isFinite(Number(v)))CONFIG.common[k]=Number(v)});Object.keys(CONFIG.common).forEach(name=>{CONFIG.weights[name]=name==='Black Bags'?`${CONFIG.common[name].toFixed(2)} t each`:`${CONFIG.common[name].toFixed(3)} t`})}buildWaste();buildCommon();buildExtras();renderDisposalCostSettings();loadBusinessSettings();renderAppSettings();renderAdvancedPricingSettings();applyOwnerCustomizations();
  if(!state.draft)state.draft={waste:{},extras:{},customLabour:0,priceMode:'standard',customPrice:0,paymentMethod:'Cash',paymentStatus:'Outstanding',documentType:'Quote'};
  $('quoteNumber').value=nextQuote();
  const d=new Date();const iso=d.toISOString().slice(0,10);if($('jobDate'))$('jobDate').value=iso;if($('jobTime'))$('jobTime').value='';
  bind();recalc();
  if(loadQuoteLink())return;
}
function customerQuoteText(){const d=getData(),name=$('customerName').value.trim()||'Customer',address=$('customerAddress').value.trim(),notes=$('jobNotes').value.trim(),b=getBusiness();return `${b.name}\n\nWaste Removal Quote\n\nCustomer: ${name}${address?`\nAddress: ${address}`:''}${$('jobDate').value?`\nJob date: ${formatJobDate({jobDate:$('jobDate').value,jobTime:$('jobTime').value})}`:''}\n\nQuote total: ${money(d.quote)}${notes?`\n\nJob notes: ${notes}`:''}\n\nThank you for choosing ${b.name}.\n${b.phone}`}
function sendWhatsApp(){sendQuoteWhatsApp(getSelectedQuote())}

if("serviceWorker" in navigator)window.addEventListener("load",()=>navigator.serviceWorker.register("sw.js").catch(()=>{}));
init();

