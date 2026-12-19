'use strict';
const byId=id=>document.getElementById(id);
const file=byId('file'),mark=byId('mark'),photo=byId('photo'),save=byId('download'),hint=byId('hint'),statusLine=byId('status');
let version=0,url;
async function prepare(){
 const id=++version;
 if(url)URL.revokeObjectURL(url);
 save.hidden=photo.hidden=true;
 save.removeAttribute('href');photo.removeAttribute('src');hint.hidden=false;
 const src=file.files[0];if(!src){statusLine.textContent='';return}
 if(!['image/jpeg','image/png','image/webp'].includes(src.type)){statusLine.textContent='Pilih JPEG, PNG, atau WebP.';return}
 statusLine.textContent='Menyiapkan salinan…';
 try{
  const image=await createImageBitmap(src);
  if(id!==version){image.close();return}
  const ratio=Math.min(1,1600/Math.max(image.width,image.height));
  const c=document.createElement('canvas'),w=c.width=Math.max(1,Math.round(image.width*ratio)),h=c.height=Math.max(1,Math.round(image.height*ratio));
  const ctx=c.getContext('2d');ctx.fillStyle='white';ctx.fillRect(0,0,w,h);
  ctx.imageSmoothingQuality='high';ctx.drawImage(image,0,0,w,h);image.close();
  if(mark.checked){
   const size=Math.max(9,Math.round(Math.min(w,h)*.034));
   ctx.font='bold '+size+'px sans-serif';ctx.textAlign='right';ctx.shadowColor='black';ctx.shadowBlur=size*.25;
   ctx.fillStyle='rgba(255,255,255,.88)';ctx.fillText('© Jaka HB',w-size,h-size,w*.65);
  }
  const blob=await new Promise(resolve=>c.toBlob(resolve,'image/jpeg',.85));
  if(id!==version)return;
  if(!blob)throw Error();
  url=URL.createObjectURL(blob);
  photo.src=save.href=url;save.download='jaka-hb-'+Date.now()+'.jpg';
  photo.hidden=save.hidden=false;hint.hidden=true;
  statusLine.textContent=w+' × '+h+' px · '+Math.ceil(blob.size/1024)+' KB · JPEG';
 }catch{if(id===version)statusLine.textContent='Foto gagal dibaca. Coba JPEG yang lebih kecil.'}
}
file.onchange=mark.onchange=prepare;
