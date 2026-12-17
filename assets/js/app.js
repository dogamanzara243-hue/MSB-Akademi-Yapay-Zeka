(() => {
"use strict";
const form=document.getElementById("prompt-form");
const prompt=document.getElementById("prompt");
const count=document.getElementById("char-count");
const response=document.getElementById("response");
const modeButtons=[...document.querySelectorAll("[data-mode]")];
const labels={explain:"Konu anlatımı",summarize:"Özet",terms:"Kavram açıklaması"};
let mode="explain";
modeButtons.forEach(button=>button.addEventListener("click",()=>{mode=button.dataset.mode;modeButtons.forEach(item=>item.classList.toggle("active",item===button));}));
prompt.addEventListener("input",()=>{count.textContent=prompt.value.length+" / 2000";});
form.addEventListener("submit",event=>{
event.preventDefault();
if(!prompt.value.trim())return;
response.replaceChildren();
const icon=document.createElement("div");icon.className="response-icon";icon.textContent="i";
const body=document.createElement("div");
const title=document.createElement("strong");title.textContent="Demo arayüzü – "+labels[mode];
const message=document.createElement("p");message.textContent="İstek alanı çalışıyor. Gerçek yanıt üretimi henüz etkin değil; güvenli sunucu bağlantısı ve onaylı kaynak havuzu tamamlandığında bu alan kaynak gösterimli yanıtları sunacak. Girilen metin bu prototipte gönderilmez veya saklanmaz.";
body.append(title,message);response.append(icon,body);
});
})();