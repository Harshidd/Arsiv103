(()=>{'use strict';
const $=id=>document.getElementById(id),records=window.ARCHIVE,el=(tag,cls,text)=>{let x=document.createElement(tag);if(cls)x.className=cls;if(text!=null)x.textContent=text;return x},button=(text,cls,fn)=>{let b=el('button',cls,text);b.type='button';b.onclick=fn;return b},img=(src,alt='',lazy=true)=>{let i=el('img');i.src=src;i.alt=alt;if(lazy)i.loading='lazy';return i},thumb=src=>src.replace('media/','media/small-'),norm=s=>String(s||'').toLocaleLowerCase('tr').normalize('NFD').replace(/[\u0300-\u036f]/g,'').replaceAll('ı','i');
let selected='Tümü',list=records,limit=24,active=null,activeList=[],zoomFit=1;
const categories=['Tümü','Köy ve tarım','Kent ve gündelik yaşam','Eğitim ve toplum','Sanayi ve ulaşım','Cumhuriyet ve belgeler','Karşılaştırmalar'];
function incat(r,c){return c==='Tümü'||(c==='Karşılaştırmalar'?Boolean(r.compare):r.category===c)}
function counts(c){return records.filter(r=>incat(r,c)).length}
$('recordCount').textContent=records.length;$('compareCount').textContent=counts('Karşılaştırmalar');
for(let cat of categories){let b=button(cat+' · '+counts(cat),'',()=>{selected=cat;limit=24;render();$('gallery').scrollIntoView({block:'nearest',behavior:'smooth'})});b.dataset.cat=cat;$('categoryBar').append(b)}
for(let place of [...new Set(records.map(r=>r.place))].sort((a,b)=>a.localeCompare(b,'tr'))){let opt=el('option','',place);opt.value=place;$('place').append(opt)}
for(let id of ['search','place','period','sort'])$(id).addEventListener(id==='search'?'input':'change',()=>{limit=24;render()});
$('reset').onclick=()=>{selected='Tümü';$('search').value='';$('place').value='';$('period').value='';$('sort').value='featured';limit=24;render()};
$('loadMore').onclick=()=>{limit+=24;render(false)};
function render(){let q=norm($('search').value).trim().split(/\s+/).filter(Boolean),p=$('place').value,d=$('period').value,sort=$('sort').value;
 const per={pre:[0,1919],early:[1920,1949],mid:[1950,1979],late:[1980,1999],recent:[2000,2026]}[d];
 list=records.filter(r=>incat(r,selected)&&(!p||p===r.place)&&(!per||(r.year>=per[0]&&r.year<=per[1]))&&q.every(x=>norm([r.title,r.date,r.place,r.category,r.caption,r.text,r.impact,r.credit,r.compare?.years].join(' ')).includes(x)));
 if(sort==='old')list.sort((a,b)=>(a.year||9999)-(b.year||9999));if(sort==='new')list.sort((a,b)=>b.year-a.year);
 for(let b of $('categoryBar').children)b.setAttribute('aria-pressed',String(b.dataset.cat===selected));$('reset').hidden=selected==='Tümü'&&!q.length&&!p&&!d&&sort==='featured';
 $('resultCount').textContent=list.length+' kayıt'+(list.length>limit?' · İlk '+limit+' gösteriliyor':'');$('empty').hidden=!!list.length;$('loadMore').hidden=list.length<=limit;
 let frag=document.createDocumentFragment();for(let r of list.slice(0,limit)){let card=button('','archive-card-v6',()=>open(r,list));let photo=el('div','card-photo'+(r.compare?' pair':''));photo.append(img(thumb(r.compare?r.compare.before:r.src),r.caption));if(r.compare)photo.append(img(thumb(r.compare.after),r.compare.caps[1]));if(r.kind!=='Fotoğraf')photo.append(el('span','card-type',r.kind));
 let body=el('div','card-body'),k=el('div','card-kicker');k.append(el('span','',r.place),el('span','',r.date));body.append(k,el('h3','',r.title),el('p','',r.category));card.append(photo,body);frag.append(card)}$('gallery').replaceChildren(frag)
}
let heroIds=['ballik-film','g-road','city2'];for(let id of heroIds){let r=records.find(x=>x.id===id)||records[0];let b=button('','hero-shot',()=>open(r,records));b.append(img(r.src,r.caption,false),el('span','',r.place+' · '+r.date+' — '+r.title));if(r.compare)b.querySelector('img').src=r.compare.before;$('heroCollage').append(b)}
const dialog=$('detailDialog'),viewport=$('detailMedia');
function links(items){$('detailLinks').replaceChildren();let s=new Set();for(let l of items||[]){if(!l?.url||!/^https:\/\//.test(l.url)||s.has(l.url))continue;s.add(l.url);let a=el('a','',l.label);a.href=l.url;a.target='_blank';a.rel='noopener noreferrer';$('detailLinks').append(a)}}
function cleanCaption(c){return String(c||'').split(/\s+[·•]\s+/)[0].replace(/\s*[.;]?\s*boyutlandırıldı\.?$/i,'').trim()}
function shortStory(r){let t=r.text||r.caption||'';if(t.includes('tarihinin ilgili dönemini gösterir'))return cleanCaption(r.caption);return t}
function sources(r,x=null,compare=false){
 let notes=$('detailNotes');notes.replaceChildren();let seen=new Set(),visible=$('detailText').textContent;
 const add=(name,value)=>{if(!value||value===visible||seen.has(value))return;seen.add(value);const block=el('div','archive-note');block.append(el('strong','',name),el('p','',value));notes.append(block)};
 if(compare){add('Dünkü fotoğraf',r.compare.caps[0]);add('Bugünkü fotoğraf',r.compare.caps[1]);add('Karşılaştırma bilgisi',r.compare.text);add('Eşleşme',r.compare.type)}
 else if(x){add('Görsel kaydı',x.caption||r.caption);add('Görsel hakkında',x.text)}
 else add('Görsel kaydı',r.caption);
 add('Tarihî bağlam',r.text);add('Cumhuriyet tarihindeki yeri',r.impact);add('Görsel sahibi ve kullanım',r.credit);
 links([...(x?.links||[]),...(r.links||[])]);
}
function open(r,arr){active=r;activeList=[...arr];let idx=activeList.findIndex(x=>x.id===r.id);$('detailTitle').textContent=r.title;$('detailKind').textContent=r.kind.toLocaleUpperCase('tr')+' · '+r.category;$('detailDate').textContent=r.place+' · '+r.date;$('detailPosition').textContent=idx+1+' / '+activeList.length;$('prevRecord').disabled=idx<=0;$('nextRecord').disabled=idx>=activeList.length-1;$('sourceDetails').open=false;$('detailVariants').replaceChildren();if(!dialog.open)dialog.showModal();dialog.scrollTop=0;
 const setActive=b=>{for(let z of $('detailVariants').children)z.setAttribute('aria-pressed',String(z===b))};
 const showSingle=(x)=>{let isMain=x.src===r.src;$('detailDate').textContent=r.place+' · '+(r.compare?(x.src===r.compare.before?r.compare.years[0]:x.src===r.compare.after?r.compare.years[1]:r.date):r.date);$('detailText').textContent=isMain&&!r.compare?shortStory(r):cleanCaption(x.caption||r.caption);sources(r,x);showMedia(x)};
 if(r.compare){
  const p=r.compare,variants=[{src:p.before,caption:p.caps[0],title:'Dünkü kare',links:p.links},{src:p.after,caption:p.caps[1],title:'Bugünkü kare',links:p.links},...(r.images||[])].filter((x,i,a)=>a.findIndex(v=>v.src===x.src)===i);
  const summary=()=>{$('detailDate').textContent=r.place;$('detailText').textContent=window.ARCHIVE_SUMMARIES?.[r.id]||p.text;sources(r,null,true);showCompare(p)};
  let cb=button('Dün ve bugün','compare-tab',()=>{setActive(cb);summary()});$('detailVariants').append(cb);for(let x of variants){let b=button('','',()=>{setActive(b);showSingle(x)});b.append(img(thumb(x.poster||x.src),'',true),el('span','',x.title||(x.kind==='video'?'Arşiv filmi':x.kind==='audio'?'Ses kaydı':'Arşiv görseli')));$('detailVariants').append(b)}setActive(cb);summary();return
 }
 let variants=r.images?.length?[...r.images]:[];if(!variants.some(x=>x.src===r.src))variants.unshift({src:r.src,caption:r.caption});
 const show=j=>{let x=variants[j];for(let [i,b] of [...$('detailVariants').children].entries())b.setAttribute('aria-pressed',String(i===j));showSingle(x)};
 if(variants.length>1)variants.forEach((x,j)=>{let b=button('','',()=>show(j));b.setAttribute('aria-label',x.title||x.caption||'Arşiv görseli '+(j+1));b.append(img(thumb(x.poster||x.src),'',true),el('span','',x.kind==='video'?'Arşiv filmi':x.kind==='audio'?'Ses kaydı':x.title||'Görsel '+(j+1)));$('detailVariants').append(b)});show(0)
}
function clearMedia(){viewport.querySelectorAll('audio,video').forEach(m=>m.pause());viewport.classList.remove('compare-media');viewport.replaceChildren()}
function showMedia(x){clearMedia();$('zoomTools').hidden=Boolean(x.kind);if(x.kind){let m=el(x.kind);m.src=x.src;m.controls=true;m.preload='metadata';if(x.kind==='video')m.playsInline=true;viewport.append(m);return}
let im=img(x.src,x.caption,false);im.onload=()=>{zoomFit=Math.min(viewport.clientWidth/im.naturalWidth,viewport.clientHeight/im.naturalHeight,1);$('zoomLevel').value=1;resizeZoom();viewport.scrollTo(0,0)};viewport.append(im)}
function resizeZoom(){let im=viewport.querySelector('img');if(!im?.naturalWidth)return;im.style.width=Math.max(60,im.naturalWidth*zoomFit*Number($('zoomLevel').value))+'px';im.style.height='auto'}
function showCompare(p){clearMedia();viewport.classList.add('compare-media');$('zoomTools').hidden=true;let stage=el('div','cmp-stage'),after=img(p.after,p.caps[1],false),before=el('div','cmp-before'),old=img(p.before,p.caps[0],false);after.className='after-img';before.append(old);let bar=el('div','cmp-divider');bar.append(el('span','','↔'));let lo=el('span','cmp-year old',p.years[0]),ln=el('span','cmp-year new',p.years[1]);stage.append(after,before,bar,lo,ln);let ctl=el('div','cmp-control'),range=el('input');range.type='range';range.min=0;range.max=100;range.value=50;range.setAttribute('aria-label','Dün ve bugün görsellerini karşılaştır');ctl.append(el('label','','Dün / bugün'),range);let row=el('div','cmp-buttons');let side=false,sideBtn=button('Yan yana','outline',()=>{side=!side;stage.classList.toggle('side',side);range.disabled=side;sideBtn.textContent=side?'Kaydırmalı görünüm':'Yan yana';lo.style.opacity=1;ln.style.opacity=1});
 const pos=v=>{side=false;stage.classList.remove('side');range.disabled=false;sideBtn.textContent='Yan yana';range.value=v;before.style.clipPath='inset(0 '+(100-v)+'% 0 0)';bar.style.left=v+'%';lo.style.opacity=v<15?'0':'1';ln.style.opacity=v>85?'0':'1'};row.append(button('Dün','outline',()=>pos(100)),button('Ortala','outline',()=>pos(50)),button('Bugün','outline',()=>pos(0)),sideBtn);viewport.append(stage,ctl,row);range.oninput=()=>pos(Number(range.value));let drag=null;const update=e=>{let rect=stage.getBoundingClientRect();pos(Math.min(100,Math.max(0,(e.clientX-rect.left)/rect.width*100)))};stage.addEventListener('pointerdown',e=>{if(side)return;drag=e.pointerId;stage.setPointerCapture(e.pointerId);update(e)});stage.addEventListener('pointermove',e=>{if(drag===e.pointerId)update(e)});stage.addEventListener('pointerup',()=>drag=null);stage.addEventListener('pointercancel',()=>drag=null);pos(50)}
$('zoomLevel').oninput=resizeZoom;$('zoomReset').onclick=()=>{$('zoomLevel').value=1;resizeZoom();viewport.scrollTo(0,0)};
$('prevRecord').onclick=()=>{let i=activeList.findIndex(x=>x.id===active.id);if(i>0)open(activeList[i-1],activeList)};$('nextRecord').onclick=()=>{let i=activeList.findIndex(x=>x.id===active.id);if(i<activeList.length-1)open(activeList[i+1],activeList)};
$('closeDetail').onclick=()=>dialog.close();dialog.addEventListener('close',clearMedia);dialog.addEventListener('click',e=>{if(e.target===dialog){let r=dialog.getBoundingClientRect();if(e.clientX<r.left||e.clientX>r.right||e.clientY<r.top||e.clientY>r.bottom)dialog.close()}});
render();if(['#tarih','#sehirler','#compare','#desk','#tunnel'].includes(location.hash))location.replace('#koleksiyon');else if(location.hash==='#sinema')location.replace('belgesel.html');
})();
