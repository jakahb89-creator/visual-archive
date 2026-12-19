const mail='jakahb.89@gmail.com';
const $=s=>document.querySelector(s),dlg=$('dialog'),body=$('#body'),query=$('#query');
const en=document.documentElement.lang==='en';
let filter=0,slide=0;
if(!en && new URLSearchParams(location.search).get('lang')==='en') location.replace('en/');
const t=s=>s.split('|')[+en]||s.split('|')[0];
const cards=[...document.querySelectorAll('.card')];
function hero(step=0){
 slide=(slide+step+3)%3;
 const c=cards[[4,1,0][slide]];
 $('#cover').src=c.querySelector('img').src;
 $('#cover').alt=c.querySelector('img').alt;
 $('#counter').textContent='0'+(slide+1)+' / 03';
}
function draw(){
 let count=0;
 for(const c of cards){
  c.hidden=!(filter===0||filter===+c.dataset.cat||filter===4&&c.dataset.drone==='1')||!c.dataset.search.includes(query.value.toLowerCase().trim());
  if(!c.hidden)count++;
 }
 $('#count').textContent='('+count+')';
 $('#empty').hidden=count>0;
}
const tabs=[...document.querySelectorAll('.tabs button')];
tabs.forEach((b,i)=>b.onclick=()=>{filter=i;tabs.forEach((el,n)=>el.setAttribute('aria-pressed',n===i));draw()});
function show(html){
 body.innerHTML=html;if(!dlg.open)dlg.showModal();dlg.scrollTop=0;$('#close').focus();
}
function license(c){
 const ref=c?c.id+' — '+t(c.name):'Mentawai';
 const msg=t('Halo Jaka, saya ingin menanyakan izin penggunaan rekaman |Hello Jaka, I would like to ask about using footage from ')+ref+'\n\n'+t('Nama dan organisasi: \nJudul proyek: \nMedia dan wilayah penayangan: \nJangka waktu: \nTenggat: |Name and organisation: \nProject title: \nMedia and territory: \nTerm: \nDeadline: ');
 show(`<section><div class="tag">Jaka HB</div><h3 id="title">${t('Lisensi editorial|Editorial licensing')}</h3><p>${t('Sebutkan kode klip dan rencana penggunaan dalam email ke Jaka HB. Ketersediaan dan biaya ditinjau untuk setiap proyek. Tunggu izin tertulis sebelum menggunakan rekaman.|Email Jaka HB with the clip ID and intended use. Availability and fees are reviewed per project. Please obtain written permission before using any footage.')}</p><p>${mail}</p><textarea rows="7" aria-label="${t('Draf email|Email draft')}"></textarea><div class="actions"><a class="cta" id="send">${t('Buka email|Open email')} ↗</a><button id="copy">${t('Salin pesan|Copy message')}</button></div></section>`);
 const field=$('textarea');field.value=msg;field.oninput=()=>{$('#send').href='mailto:'+mail+'?subject='+encodeURIComponent('Mentawai / '+ref)+'&body='+encodeURIComponent(field.value)};field.oninput();
 $('#copy').onclick=async()=>{field.select();try{await navigator.clipboard.writeText(field.value)}catch{if(!document.execCommand('copy'))return}$('#copy').textContent=t('Tersalin|Copied')};
}
$('#about').onclick=()=>show('<section><div class="tag">Visual Archive</div><h3 id="title">Jaka HB</h3><p>'+t('Jaka Hendra Baittri adalah jurnalis, fotografer, dan pilot drone yang berbasis di Padang, Sumatera Barat. Ia meliput hutan, energi, dan kehidupan masyarakat pesisir.|Jaka Hendra Baittri is a journalist, photographer and drone pilot based in Padang, West Sumatra. He covers forests, energy and coastal communities.')+'</p><p>'+t('Koleksi pertama ini mempertemukan dua sudut pandang atas Kepulauan Mentawai. Dari udara tampak hubungan antara sungai, permukiman, dan laut. Di darat, kamera mengikuti langkah di sungai berbatu dan pekerjaan tangan di dapur.|This first collection brings together two views of the Mentawai Islands. Aerial shots trace the links between rivers, settlements and the sea. On the ground, the camera follows footsteps along a rocky stream and hands at work in a kitchen.')+'</p><a href="mailto:'+mail+'">'+mail+' ↗</a></section>');
$('.license').onclick=()=>license();$('#close').onclick=()=>dlg.close();dlg.onclose=()=>body.replaceChildren();dlg.onclick=e=>{if(e.target===dlg)dlg.close()};
$('#prev').onclick=()=>hero(-1);$('#next').onclick=()=>hero(1);query.oninput=draw;hero();draw();