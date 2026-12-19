const mail='jakahb.89@gmail.com';
const clips=[
[2,1,18.6,'Sampan di tikungan sungai|A canoe at the river bend','Sebuah sampan panjang terlihat dari atas di antara tepian sungai yang berkerikil.|Seen from above, a long canoe sits between gravel banks.'],
[17,2,8.3,'Tongkang di dermaga|Barge at the pier','Dari udara terlihat jalan yang menghubungkan kawasan hutan dengan dermaga di pesisir.|An aerial view follows a road from the forest to a pier on the coast.'],
[16,1,10.1,'Menyusuri sungai berbatu|Along a rocky stream','Dua sosok berjalan di antara bebatuan. Cahaya matahari menembus dedaunan di tepi sungai.|Two figures walk over rocks as sunlight filters through the leaves by a stream.'],
[0,3,11.5,'Di atas talenan kayu|On a wooden cutting board','Dari dekat, sepasang tangan mengolah bahan makanan di atas talenan.|A close view of hands preparing food on a wooden board.'],
[1,1,10.8,'Kelokan di antara pepohonan|A bend among the trees','Sungai berkelok melewati pepohonan dan deretan rumah di tepi hutan.|A winding river passes trees and houses along the edge of the forest.'],
[15,3,21.4,'Atap merah di tepi hutan|Red roofs at the forest edge','Deretan bangunan beratap merah terlihat di antara pepohonan dan lahan terbuka.|Red roofs stand out among trees and open ground.']
].map(([n,cat,d,name,desc],i)=>({n,cat,d,name,desc,id:'MTW-00'+(i+1),drone:[2,17,1,15].includes(n)}));
const groups=['Semua|All','Hutan & sungai|Forest & rivers','Pesisir|Coast','Kehidupan|Daily life','Drone|Aerial'];
const $=s=>document.querySelector(s),dlg=$('dialog'),body=$('#body'),query=$('#query');
let en=location.search.includes('lang=en'),filter=0,slide=0;
const t=s=>s.split('|')[+en]||s.split('|')[0];
function hero(step=0){
 slide=(slide+step+3)%3;
 const c=clips[[4,1,0][slide]];
 $('#cover').src='media/m'+c.n+'.webp';$('#cover').alt=t(c.name);
 $('#counter').textContent='0'+(slide+1)+' / 03';
}
function draw(){
 const term=query.value.trim().toLowerCase();
 const rows=clips.filter(c=>(!filter||filter===c.cat||(filter===4&&c.drone))&&('mentawai '+c.id+' '+c.name+' '+c.desc+' '+groups[c.cat]+(c.drone?' drone aerial udara':'')).toLowerCase().includes(term));
 $('#count').textContent='('+rows.length+')';
 $('#grid').innerHTML=rows.map(c=>`<button class="card" data-id="${c.id}"><div class="thumb"><img loading="lazy" src="media/m${c.n}.webp" alt=""><span class="play">▶</span><span class="time">00:${String(Math.round(c.d)).padStart(2,'0')}</span></div><small>${c.id} · ${t(groups[c.cat])}</small><strong>${t(c.name)}</strong></button>`).join('')||'<p>'+t('Tidak ada hasil. Coba kata lain.|No results. Try another keyword.')+'</p>';
 document.querySelectorAll('.card').forEach(el=>el.onclick=()=>detail(clips.find(c=>c.id===el.dataset.id)));
}
function render(){
 document.documentElement.lang=en?'en':'id';
 document.querySelectorAll('[data-t]').forEach(el=>el.innerHTML=t(el.dataset.t));
 $('#lang').textContent=en?'ID':'EN';
 $('#lang').ariaLabel=t('Switch to English|Ganti ke bahasa Indonesia');
 $('#prev').ariaLabel=t('Sampul sebelumnya|Previous cover');$('#next').ariaLabel=t('Sampul berikutnya|Next cover');$('#close').ariaLabel=t('Tutup|Close');
 query.placeholder=query.ariaLabel=t('Cari judul atau kode…|Search title or ID…');
 $('.tabs').innerHTML=groups.map((g,i)=>'<button aria-pressed="'+(i===filter)+'">'+t(g)+'</button>').join('');
 document.querySelectorAll('.tabs button').forEach((b,i)=>b.onclick=()=>{filter=i;document.querySelectorAll('.tabs button').forEach((e,j)=>e.setAttribute('aria-pressed',i===j));draw()});
 hero();draw();
}
function show(html){
 body.innerHTML=html;if(!dlg.open)dlg.showModal();dlg.scrollTop=0;$('#close').focus();
}
function detail(c){
 show(`<video muted playsinline controls autoplay aria-label="${t(c.name)}" poster="media/m${c.n}.webp" src="media/m${c.n}.mp4"></video><section><div id="meta">${c.id} · Mentawai · ${c.drone?t('Drone|Aerial'):t('Kamera|Ground camera')}</div><h3 id="title">${t(c.name)}</h3><p>${t(c.desc)}</p><p>${t('Rekaman asli|Source footage')} · 1920 × 1080 · ${c.d} ${t('detik|seconds')}<br><small>${t('Pemutar menampilkan cuplikan pendek tanpa suara.|The player shows a short, silent preview.')}</small></p><button class="cta" id="ask">${t('Tanyakan lisensi|Ask about licensing')} ↗</button></section>`);
 $('#ask').onclick=()=>license(c);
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
$('#prev').onclick=()=>hero(-1);$('#next').onclick=()=>hero(1);query.oninput=draw;$('#lang').onclick=()=>{en=!en;render()};render();
