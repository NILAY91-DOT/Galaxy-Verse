const formulas = [
 {id:1,subject:"Physics",chapter:"গতি",title:"বেগ",formula:"v = s / t",desc:"বেগ হলো একক সময়ে অতিক্রান্ত সরণের হার। এখানে s = সরণ এবং t = সময়।"},
 {id:2,subject:"Physics",chapter:"গতি",title:"ত্বরণ",formula:"a = (v − u) / t",desc:"একক সময়ে বেগের পরিবর্তনের হার। u = আদিবেগ, v = শেষবেগ।"},
 {id:3,subject:"Physics",chapter:"নিউটনের সূত্র",title:"নিউটনের দ্বিতীয় সূত্র",formula:"F = ma",desc:"বস্তুর উপর প্রযুক্ত লব্ধি বল = ভর × ত্বরণ। SI একক নিউটন।"},
 {id:4,subject:"Physics",chapter:"কাজ ও শক্তি",title:"কাজ",formula:"W = F s cos θ",desc:"বল ও সরণের মধ্যবর্তী কোণ θ হলে কৃতকাজের সূত্র।"},
 {id:5,subject:"Physics",chapter:"মহাকর্ষ",title:"সার্বজনীন মহাকর্ষ সূত্র",formula:"F = Gm₁m₂ / r²",desc:"দুটি ভরের মধ্যে আকর্ষণ বল তাদের ভরের গুণফলের সমানুপাতিক এবং দূরত্বের বর্গের ব্যস্তানুপাতিক।"},
 {id:6,subject:"Chemistry",chapter:"মোল ধারণা",title:"মোল সংখ্যা",formula:"n = m / M",desc:"n = মোল সংখ্যা, m = পদার্থের ভর, M = মোলার ভর।"},
 {id:7,subject:"Chemistry",chapter:"গ্যাসের সূত্র",title:"আদর্শ গ্যাস সমীকরণ",formula:"PV = nRT",desc:"P = চাপ, V = আয়তন, n = মোল, R = গ্যাস ধ্রুবক, T = কেলভিন তাপমাত্রা।"},
 {id:8,subject:"Chemistry",chapter:"দ্রবণ",title:"মোলারিটি",formula:"M = n / V",desc:"প্রতি লিটার দ্রবণে দ্রবের মোল সংখ্যা। এখানে V লিটারে।"},
 {id:9,subject:"Mathematics",chapter:"ত্রিকোণমিতি",title:"পিথাগোরাস পরিচিতি",formula:"sin²θ + cos²θ = 1",desc:"ত্রিকোণমিতির মৌলিক পরিচিতিগুলির একটি।"},
 {id:10,subject:"Mathematics",chapter:"ত্রিকোণমিতি",title:"ট্যানজেন্ট",formula:"tan θ = sin θ / cos θ",desc:"যেখানে cos θ শূন্য নয়।"},
 {id:11,subject:"Mathematics",chapter:"বীজগণিত",title:"দ্বিঘাত সমীকরণের মূল",formula:"x = [−b ± √(b²−4ac)] / 2a",desc:"ax² + bx + c = 0 সমীকরণের মূল নির্ণয়ের সূত্র, a ≠ 0।"},
 {id:12,subject:"Biology",chapter:"কোষ",title:"প্রকাশ-সংশ্লেষণ",formula:"6CO₂ + 6H₂O → C₆H₁₂O₆ + 6O₂",desc:"আলোর উপস্থিতিতে সবুজ উদ্ভিদ কার্বন ডাই-অক্সাইড ও জল থেকে গ্লুকোজ তৈরি করে এবং অক্সিজেন নির্গত করে।"},
 {id:13,subject:"Biology",chapter:"জিনতত্ত্ব",title:"DNA-এর গঠন",formula:"Double helix",desc:"DNA সাধারণত দুটি পরিপূরক পলিনিউক্লিওটাইড শৃঙ্খল নিয়ে গঠিত দ্বিসূত্রক হেলিক্স।"}
];
const names={Physics:"পদার্থবিদ্যা",Chemistry:"রসায়ন",Mathematics:"গণিত",Biology:"জীববিজ্ঞান"};
let active="all";
let favorites=JSON.parse(localStorage.getItem("gv-favs")||"[]");
const cards=document.getElementById("cards"), search=document.getElementById("search");
function render(){
 const q=search.value.trim().toLowerCase();
 let list=formulas.filter(f=>(active==="all"||active==="favorites" ? true : f.subject===active));
 if(active==="favorites") list=list.filter(f=>favorites.includes(f.id));
 list=list.filter(f=>(f.title+" "+f.chapter+" "+f.desc+" "+f.formula+" "+names[f.subject]).toLowerCase().includes(q));
 document.getElementById("heading").textContent=active==="favorites"?"পছন্দের সূত্র":active==="all"?"সূত্রের লাইব্রেরি":names[active];
 document.getElementById("count").textContent=list.length+"টি সূত্র";
 document.getElementById("total").textContent=formulas.length;
 document.getElementById("saved").textContent=favorites.length;
 cards.innerHTML="";
 if(!list.length){cards.innerHTML='<div class="empty">এখানে কোনো সূত্র পাওয়া যায়নি।<br>অন্য শব্দ দিয়ে খুঁজে দেখো।</div>';return;}
 list.forEach(f=>{
  const el=document.createElement("article");el.className="card";
  el.innerHTML=`<div class="cardtop"><span class="tag">${names[f.subject]} • ${f.chapter}</span><button class="fav" aria-label="পছন্দে রাখুন">${favorites.includes(f.id)?"★":"☆"}</button></div><h3>${f.title}</h3><div class="formula">${f.formula}</div><p class="desc">${f.desc}</p>`;
  el.querySelector(".fav").onclick=()=>{favorites=favorites.includes(f.id)?favorites.filter(x=>x!==f.id):[...favorites,f.id];localStorage.setItem("gv-favs",JSON.stringify(favorites));render();};
  cards.appendChild(el);
 });
}
document.getElementById("tabs").addEventListener("click",e=>{const b=e.target.closest("button[data-sub]");if(!b)return;active=b.dataset.sub;document.querySelectorAll(".tab").forEach(x=>x.classList.toggle("active",x===b));render();});
search.addEventListener("input",render);
function net(){document.getElementById("net").textContent=navigator.onLine?"● অনলাইন":"● অফলাইন";document.getElementById("net").style.color=navigator.onLine?"#67e8f9":"#fbbf24";}
window.addEventListener("online",net);window.addEventListener("offline",net);net();render();
let promptEvent;
window.addEventListener("beforeinstallprompt",e=>{e.preventDefault();promptEvent=e;document.getElementById("installBtn").style.display="block";});
document.getElementById("installBtn").addEventListener("click",async()=>{if(!promptEvent)return;promptEvent.prompt();await promptEvent.userChoice;promptEvent=null;document.getElementById("installBtn").style.display="none";});
if("serviceWorker" in navigator) window.addEventListener("load",()=>navigator.serviceWorker.register("./sw.js").catch(()=>{}));
