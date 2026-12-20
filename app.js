'use strict';
const $ = id => document.getElementById(id);
const icons = {
  box:'M12 2 2.7 7v10L12 22l9.3-5V7z M3 7l9 5 9-5M12 12v10M7.5 4.5l9.2 5v4',
  book:'M12 6Q8 3 2 5v15q6-2 10 1 4-3 10-1V5Q16 3 12 6v15',
  chart:'M3 3v18h18M7 15l4-5 4 2 6-8',
  layers:'M12 3 2 8l10 5 10-5zM2 12l10 5 10-5M2 16l10 5 10-5',
  warehouse:'M2 21V8l10-5 10 5v13zM6 21V10h12v11M6 14h12M6 17.5h12',
  settings:'M3 6h4m4 0h10M3 12h10m4 0h4M3 18h4m4 0h10M7 4h4v4H7zM13 10h4v4h-4zM7 16h4v4H7z',
  prev:'M5 5v14M19 5 9 12l10 7z',next:'M19 5v14M5 5l10 7-10 7z',end:'M21 5v14M3 6l7 6-7 6zM11 6l7 6-7 6z',
  reset:'M3 5v6h6M3.5 10a9 9 0 1 1 2 8',minus:'M5 12h14',plus:'M5 12h14M12 5v14',
  repeat:'M3 10V9a3 3 0 0 1 3-3h14m-4-4 4 4-4 4M21 14v1a3 3 0 0 1-3 3H4m4-4-4 4 4 4',
  tree:'M9 3h6v5H9zM3 16h6v5H3zM15 16h6v5h-6zM12 8v4M6 16v-4h12v4',
  timer:'M9 2h6M12 6v-4M18 8l2-2M12 10v4l3 1M20 14a8 8 0 1 1-16 0 8 8 0 0 1 16 0',
  play:'M6 4 19 12 6 20z',pause:'M6 5h3v14H6zM15 5h3v14h-3z',
  close:'M6 6l12 12M6 18 18 6',download:'M3 16v4h18v-4M12 3v12m-5-5 5 5 5-5'
};
function icon(name){
  return '<svg class="icon" viewBox="0 0 24 24" aria-hidden="true" stroke="currentColor" stroke-width="1.85" fill="'+
    (['pause','play'].includes(name)?'currentColor':'none')+'" stroke-linecap="round" stroke-linejoin="round"><path d="'+icons[name]+'"/></svg>';
}
document.querySelectorAll('[data-icon]').forEach(el=>el.innerHTML=icon(el.dataset.icon));
const fmt = n=>n.toLocaleString('id-ID');
const ms = n=>n.toLocaleString('id-ID',{minimumFractionDigits:3,maximumFractionDigits:n<.01?6:4});
let size=5, mode='iteratif', speed=1, steps=[], index=0, timer=null;
const center = rack=>125+250*rack;
const height = ()=>Math.min(33,Math.floor(184/size));

// Ilustrasi SVG. Satu grup paket tetap dipakai saat posisinya berubah.
function conveyor(rack){
  const x=center(rack);
  let rollers='', stripes='';
  for(let i=0;i<15;i++){
    const u=-96+i*13;
    rollers+='<path d="M'+u+' 215l7 -20h10l-7 20Z" fill="url(#steel)"/>';
  }
  for(let i=0;i<4;i++) stripes+='<path d="M'+(-92+i*10)+' 228l5-9h5l-5 9Z" fill="#ffca5c"/>';
  return `<g transform="translate(${x} 0)">
    <ellipse cy="247" rx="112" ry="9" fill="#a7a9d9" opacity=".28"/>
    <path d="M-89 226h16v19h-16zM73 226h16v19H73z" fill="#444269"/>
    <path d="M-95 246h28m134 0h28" stroke="#383956" stroke-width="4" stroke-linecap="round"/>
    <path d="M-109 215l10-24H99l10 24v16h-218z" fill="#444466" stroke="#393959" stroke-width="2" stroke-linejoin="round"/>
    <path d="M-109 215l10-24H99l10 24Z" fill="#8383aa"/>
    <path d="M-101 215l8-20h186l8 20Z" fill="#515078"/>${rollers}
    <rect x="-109" y="214" width="218" height="18" rx="5" fill="#514f7a" stroke="#3d3d66" stroke-width="1.8"/>
    <path d="M-105 216H105" stroke="#8785ae" stroke-width="2"/>
    ${stripes}<rect x="73" y="219" width="26" height="9" rx="4" fill="#302f55"/>
    <circle cx="80" cy="223.5" r="2.7" fill="#5bffbc"/><circle cx="91" cy="223.5" r="2.7" fill="#9090b7"/>
    <g id="slot${rack}"><rect x="-65" y="125" width="130" height="77" rx="10" fill="#ffffff" fill-opacity=".3" stroke="#bbbce3" stroke-width="2" stroke-dasharray="6 6"/>
    <path d="M0 145v27m-11-11 11 11 11-11M-16 177v4h32v-4" stroke="#a8aad7" stroke-linecap="round" stroke-width="3.6" fill="none" stroke-linejoin="round"/></g>
    </g>`;
}
function parcel(id){
  const w = Math.round(40+53*id/size), h = height()-1;
  const tape=Math.floor(w*.33), label=w-33;
  return `<g id="p${id}">
   <path d="M${-w} 0l9-7h${2*w-18}l9 7z" fill="#ffda94" stroke="#b77531" stroke-width="1.4"/>
   <path d="M${-tape-9} 0l4-7h17l-3 7Z" fill="#fff0b8"/>
   <rect x="${-w}" width="${2*w}" height="${h}" rx="2.7" fill="url(#kraft)" stroke="#a9622c" stroke-width="1.5"/>
   <path d="M${-w+2} 2H${w-2}" stroke="#ffdf97" stroke-width="2"/>
   <rect x="${-tape-9}" width="18" height="${h-1}" fill="#ffe29a" opacity=".89"/>
   <rect x="${label}" y="${h*.17}" width="25" height="${h*.67}" rx="2" fill="#fffaf1"/>
   <path d="M${label+4} ${h*.33}h10" stroke="#8a7162" stroke-width="1.4"/>
   <path d="M${label+4} ${h*.58}h17" stroke="#594a44" stroke-width="${h*.28}" stroke-dasharray="1 1 2 1 1 2 1 1 2 1"/>
   <text y="${h*.51}" fill="#643918" font-size="${Math.min(h*.84,21)}" font-weight="bold" text-anchor="middle" dominant-baseline="central">${id}</text>
  </g>`;
}
function setup(){
  stop();
  index=0;
  steps=[];
  Hanoi.solve(size,mode,(from,to,id)=>steps.push({from,to,id}));
  $('stage').innerHTML=`<defs>
    <linearGradient id="steel"><stop stop-color="#9696b9"/><stop offset=".48" stop-color="#e2e4f4"/><stop offset="1" stop-color="#b3b4d0"/></linearGradient>
    <linearGradient id="kraft" x2="0" y2="1"><stop stop-color="#ffca75"/><stop offset="1" stop-color="#eca050"/></linearGradient>
    </defs>`+[0,1,2].map(conveyor).join('')+Array.from({length:size},(_,i)=>parcel(size-i)).join('');
  $('seek').max=steps.length;
  $('n').value=size;
  $('minus').disabled=size===1;
  $('plus').disabled=size===10;
  draw();
}
function locationOf(a, level){return [center(a),207-(level+1)*height()]}
function draw(animate=false){
  const racks=[Array.from({length:size},(_,i)=>size-i),[],[]];
  for(let i=0;i<index;i++){
    const {from,to}=steps[i];
    racks[to].push(racks[from].pop());
  }
  const last=steps[index-1];
  racks.forEach((stack,a)=>{
    $('slot'+a).style.display=stack.length?'none':'';
    stack.forEach((item,level)=>{
      const el=$('p'+item);
      const [x,y]=locationOf(a,level);
      el.getAnimations().forEach(a=>a.cancel());
      el.style.transform='translate('+x+'px,'+y+'px)';
      if(animate && last?.id===item && !matchMedia('(prefers-reduced-motion: reduce)').matches){
        const [x0,y0]=locationOf(last.from,racks[last.from].length);
        const top=Math.max(9,Math.min(y0-22,y-22,207-(Math.max(...racks.map(r=>r.length))+1)*height()-10));
        el.parentNode.append(el);
        el.animate([[x0,y0],[x0,top],[x,top],[x,y]].map(([xx,yy])=>({transform:'translate('+xx+'px,'+yy+'px)'})),{duration:640/speed,easing:'ease-in-out'});
      }
    });
  });
  const letters='ABC';
  $('stage').setAttribute('aria-label',racks.map((r,i)=>letters[i]+' dari bawah ke atas '+(r.join(', ')||'kosong')).join('. '));
  $('seek').value=index;
  $('seek').style.setProperty('--p',100*index/steps.length+'%');
  $('counter').innerHTML='Langkah <b>'+fmt(index)+'</b> / '+fmt(steps.length);
  $('detail').textContent=index===steps.length?'Semua paket sudah tersusun di area C.':last?
    'Paket '+last.id+' dipindahkan dari '+letters[last.from]+' ke '+letters[last.to]+'.':
    'Langkah pertama: paket 1 dari A ke '+letters[steps[0].to]+'.';
  buttons();
}
function buttons(){
  const done=index===steps.length;
  const state=done?'Selesai':timer?'Berjalan':index?'Dijeda':'Siap';
  $('status').textContent=state;
  $('status').dataset.state=state;
  $('start').innerHTML=icon(timer?'pause':'play')+(timer?'Jeda':done?'Putar ulang':index?'Lanjutkan':'Mulai simulasi');
  $('prev').disabled=!index;
  $('next').disabled=$('finish').disabled=done;
}
function stop(){clearInterval(timer);timer=null;buttons()}
function tick(){
  if(++index===steps.length) stop();
  draw(true);
}
function schedule(){clearInterval(timer);timer=setInterval(tick,900/speed);buttons()}
$('start').onclick=()=>{
  if(timer) return stop();
  if(index===steps.length) setup();
  schedule();tick();
};
function jump(k){stop();index=k;draw()}
$('prev').onclick=()=>jump(index-1);
$('next').onclick=()=>{stop();tick()};
$('finish').onclick=()=>jump(steps.length);
$('seek').oninput=e=>jump(+e.target.value);
$('reset').onclick=()=>jump(0);
$('minus').onclick=()=>{size--;setup()};
$('plus').onclick=()=>{size++;setup()};
$('n').oninput=e=>{if(e.target.validity.valid){size=+e.target.value;setup()}};
$('n').onchange=()=>{if(!$('n').validity.valid){$('n').value=size;$('detail').textContent='Masukkan bilangan bulat dari 1 sampai 10.'}};
function choice(group,key,fn){
  const items=$(group).querySelectorAll('button');
  items.forEach(btn=>{
    if(!btn.hasAttribute('aria-pressed')) btn.setAttribute('aria-pressed','false');
    btn.onclick=()=>{
      items.forEach(b=>b.setAttribute('aria-pressed',String(b===btn)));
      fn(btn.dataset[key]);
    };
  });
}
choice('methods','method',m=>{if(mode!==m){mode=m;setup()}});
choice('speeds','speed',s=>{speed=+s;if(timer)schedule()});
$('help').onclick=()=>{stop();$('guide').showModal()};
$('close').onclick=()=>$('guide').close();
function nav(){
  const second=$('performa').getBoundingClientRect().top<155;
  $('navData').classList.toggle('active',second);
  $('navSim').classList.toggle('active',!second);
}
window.addEventListener('scroll',nav,{passive:true});
setup();nav();
// Panel pengukuran selalu membandingkan kedua algoritma.
let data=acuan.rows, selected=data.length-1;
const colors=['#5945e9','#008877'];
function showPoint(i){
  selected=i;
  const r=data[i];
  $('caption').textContent='n = '+r.n+'   ·   Iteratif '+ms(r.iteratif)+' ms   ·   Rekursif '+ms(r.rekursif)+' ms';
  Array.from($('rows').children).forEach((row,j)=>row.classList.toggle('selected',j===i));
  const marker=$('marker');
  if(marker) marker.setAttribute('transform','translate('+marker.dataset.dx*i+' 0)');
}
function plot(){
  const w=Math.max(260,$('plot').clientWidth),h=268;
  const log=$('scale').value==='log';
  const vals=data.flatMap(r=>[r.iteratif,r.rekursif]);
  const top=Math.max(...vals);
  const lo=log?Math.floor(Math.log10(Math.min(...vals))):0;
  const hi=log?Math.max(lo+1,Math.ceil(Math.log10(top))):top*1.1;
  const left=w<400?55:66, right=w-16, bottom=h-26;
  const dx=(right-left)/(data.length-1);
  const x=i=>left+i*dx;
  const y=v=>bottom-((log?Math.log10(v):v)-lo)/(hi-lo)*(bottom-12);
  const ticks=log?hi-lo:5;
  let s='<svg viewBox="0 0 '+w+' '+h+'" role="img" aria-label="Waktu eksekusi kedua algoritma. Nilai lengkap ada di tabel.">';
  for(let i=0;i<=ticks;i++){
    const v=log?10**(lo+i):i*hi/5, yy=y(v);
    s+=`<path d="M${left} ${yy}H${right}" stroke="#dcdfee" stroke-dasharray="4 4"/><text x="${left-9}" y="${yy+4}" text-anchor="end">${v.toLocaleString('id-ID',{maximumSignificantDigits:3})}</text>`;
  }
  s+=`<path id="marker" data-dx="${dx}" d="M${left} 12V${bottom}" stroke="#b1b1db" stroke-dasharray="4 3"/>`;
  const every=Math.ceil(data.length/(w/32));
  data.forEach((r,i)=>{
    if(i===data.length-1 || (i%every===0 && data.length-1-i>=every*.7))
      s+=`<text x="${x(i)}" y="${h-5}" text-anchor="middle">${r.n}</text>`;
  });
  ['iteratif','rekursif'].forEach((key,k)=>{
    s+='<polyline points="'+data.map((r,i)=>x(i)+','+y(r[key])).join(' ')+'" fill="none" stroke="'+colors[k]+'" stroke-linejoin="round" stroke-width="2.5"/>';
    data.forEach((r,i)=>{
      const pos=`transform="translate(${x(i)} ${y(r[key])})" fill="${colors[k]}" stroke="white" stroke-width="1"`;
      s+=k?`<rect ${pos} x="-3.4" y="-3.4" width="6.8" height="6.8" rx="1"/>`:`<circle ${pos} r="4"/>`;
    });
  });
  $('plot').innerHTML=s+'</svg>';
  $('plot').onpointermove=$('plot').onclick=e=>{
    const pos=e.clientX-$('plot').getBoundingClientRect().left;
    showPoint(Math.min(data.length-1,Math.max(0,Math.round((pos-left)/dx))));
  };
  showPoint(selected);
}
function results(){
  selected=data.length-1;
  $('rows').innerHTML=data.map(r=>'<tr><td>'+r.n+'</td><td>'+fmt(r.moves)+'</td><td>'+ms(r.iteratif)+'</td><td>'+ms(r.rekursif)+'</td></tr>').join('');
  Array.from($('rows').children).forEach((r,i)=>r.onpointerenter=r.onclick=()=>showPoint(i));
  const last=data[selected], a=last.iteratif,b=last.rekursif;
  const diff=100*(1-Math.min(a,b)/Math.max(a,b));
  const message=diff<.1?'Selisih kedua median kurang dari 0,1%.':
    'Waktu '+(a<b?'iteratif':'rekursif')+' sekitar '+diff.toFixed(1).replace('.',',')+'% lebih singkat daripada '+(a<b?'rekursif':'iteratif')+' pada ukuran ini.';
  $('result').textContent='Pada n = '+last.n+', kedua algoritma melakukan '+fmt(last.moves)+' perpindahan. '+message+' Keduanya membutuhkan 2ⁿ − 1 langkah dan memiliki kompleksitas waktu Θ(2ⁿ). Perbedaan waktu dapat berubah sesuai perangkat dan implementasi.';
  plot();
}
$('source').textContent='Data awal dari Node.js '+acuan.env.node+' di Linux · n = 1–'+data.length+'. Tekan Uji ulang untuk mengukur di perangkat ini.';
$('scale').onchange=plot;
new ResizeObserver(plot).observe($('plot'));
results();

// Worker memakai fungsi yang sama dengan simulasi, tanpa menyimpan riwayat.
// Jika Worker diblokir, jalankan satu ukuran per giliran di halaman.
async function benchmark(limit,progress){
  const list=[];
  let worker, url;
  try{
    const code='const Hanoi = '+"("+createHanoi.toString()+")()"+'; onmessage = e => postMessage(Hanoi.measure(e.data));';
    url=URL.createObjectURL(new Blob([code],{type:'text/javascript'}));
    worker=new Worker(url);
    for(let i=1;i<=limit;i++){
      progress(i);
      list.push(await new Promise((resolve,reject)=>{
        worker.onmessage=e=>resolve(e.data);
        worker.onerror=e=>{e.preventDefault();reject(Error('Worker tidak tersedia'))};
        worker.postMessage(i);
      }));
    }
    return list;
  }catch{
    list.length=0;
    for(let i=1;i<=limit;i++){
      progress(i);
      await new Promise(resolve=>setTimeout(resolve,30));
      list.push(Hanoi.measure(i));
    }
    return list;
  }finally{
    worker?.terminate();
    if(url) URL.revokeObjectURL(url);
  }
}
$('run').onclick=async()=>{
  if(!$('limit').reportValidity()) return;
  const max=+$('limit').value;
  $('run').disabled=$('export').disabled=$('limit').disabled=true;
  stop();
  try{
    const measured=await benchmark(max,i=>$('source').textContent='Menguji '+i+' dari '+max+' ukuran input…');
    if(measured.some(r=>!(r.iteratif>0 && r.rekursif>0))) throw Error('Resolusi jam terlalu rendah');
    data=measured;
    results();
    $('source').textContent='Hasil di browser ini · n = 1–'+max+' · '+new Date().toLocaleString('id-ID')+'. Unduh CSV untuk menyimpan data sebelum memuat ulang.';
  }catch(e){
    $('source').textContent='Pengukuran gagal. Data sebelumnya tetap ditampilkan. Coba lagi di tab aktif.';
  }finally{
    $('run').disabled=$('export').disabled=$('limit').disabled=false;
  }
};
$('export').onclick=()=>{
  const rows=['n,langkah,batch,iteratif_ms,rekursif_ms',...data.map(r=>[r.n,r.moves,r.batch,r.iteratif,r.rekursif].join(','))];
  const link=document.createElement('a');
  link.href=URL.createObjectURL(new Blob([rows.join('\n')+'\n'],{type:'text/csv'}));
  link.download='perbandingan-hanoi.csv';
  link.click();
  setTimeout(()=>URL.revokeObjectURL(link.href),2000);
};
