(function(){
const P=window.C20_PAGE,$=s=>document.querySelector(s);
const esc=s=>String(s??"").replace(/[&<>"']/g,c=>({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;","'":"&#39;"}[c]));
const n=esc(P.name),img=P.image||`../images/backgrounds/${P.slug}.png`;
document.title=P.name+" | Charisma20";
// Plain text is wrapped in <p>; text starting with a tag is used as-is (same rule as detail.js)
const body=h=>!h?'<p class="todo">Description coming soon.</p>':(/^\s*</.test(h)?h:`<p>${h}</p>`);
const slug=s=>String(s).toLowerCase().replace(/[^a-z0-9]+/g,"-").replace(/^-|-$/g,"");
const used=new Set(["facts"]);
const uid=s=>{const b=s.id||slug(s.title)||"section";let id=b,i=2;while(used.has(id))id=b+"-"+i++;used.add(id);return id};
// Sections: {title, html?, label?, sections?:[...]} or [title, html, children]
const norm=a=>(a||[]).filter(Boolean).map(s=>Array.isArray(s)?{title:s[0],html:s[1],sections:s[2]}:s);
// depth 0 = h2 (chapter), 1 = h3 (sub-chapter), 2+ = h4 (not in the chapter list)
const sec=(s,depth)=>{
 const t="h"+Math.min(depth+2,4),kids=norm(s.sections);
 return `<${t} id="${uid(s)}">${esc(s.title)}</${t}>`
  +(s.label?`<p class="sublabel">${esc(s.label)}</p>`:"")
  +(s.html||!kids.length?body(s.html):"")
  +kids.map(k=>sec(k,depth+1)).join("");
};

let d=`<img class="art" src="${esc(img)}" alt="${n}" onerror="this.remove()">`+(P.intro||[]).map(p=>`<p>${p}</p>`).join("");
if((P.facts||[]).length)d+=`<h2 id="facts">${esc(P.factsTitle||"At a Glance")}</h2><div class="tw"><table><tbody>${P.facts.map(([k,v])=>`<tr><th>${esc(k)}</th><td>${v}</td></tr>`).join("")}</tbody></table></div>`;
d+=norm(P.sections).map(s=>sec(s,0)).join("");
if(P.source)d+=`<div class="src">${esc(P.source)}</div>`;

$("#app").innerHTML=`<main class="wrap" style="--c:${esc(P.color)}">
 <div class="crumbs"><a href="../../charisma20-home.html">Home</a><span>/</span><a href="../backgrounds.html#${esc(P.slug)}">Backgrounds</a><span>/</span>${n}</div>
 <div class="title"><h1>${n}</h1><p>${esc(P.category||"Background")}</p></div>
 <div class="layout"><nav class="toc" aria-label="Chapters"><h5>Chapters</h5></nav><article class="doc">${d}</article></div></main><footer>Charisma20</footer>`;

// chapter tracker (same as detail.js)
const toc=$(".toc"),hs=[...document.querySelectorAll(".doc h2,.doc h3")];
hs.forEach(h=>{const a=document.createElement("a");a.href="#"+h.id;a.dataset.t=h.id;a.textContent=h.textContent;if(h.tagName==="H3")a.className="sub";toc.appendChild(a)});
const links=[...toc.querySelectorAll("a")];let cur;
function spy(){
 if(!hs.length)return;
 let id=hs[0].id;for(const h of hs){if(h.getBoundingClientRect().top<=120)id=h.id;else break}
 if(id===cur)return;cur=id;
 const fx=getComputedStyle(toc).display==="flex";
 links.forEach(a=>{const on=a.dataset.t===id;a.classList.toggle("on",on);
  if(on){if(fx)toc.scrollLeft=a.offsetLeft-24;else toc.scrollTop=a.offsetTop-toc.clientHeight/2}});
}
addEventListener("scroll",spy,{passive:true});addEventListener("resize",()=>{cur=null;spy()});spy();
})();
