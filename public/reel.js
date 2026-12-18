const screen=document.querySelector('.screen'),button=screen.querySelector('.play'),video=screen.querySelector('video');
button.addEventListener('click',()=>{screen.classList.add('playing');video.focus();video.play().catch(()=>{});});
video.addEventListener('keydown',e=>{if(e.key==='Escape'){video.pause();screen.classList.remove('playing');button.focus();}});
const theatre=document.querySelector('.screening'), featureVideo=theatre.querySelector('video'), featureTitle=theatre.querySelector('h2'), mediaLink=theatre.querySelector('.open-media');
let trigger;
for(const control of document.querySelectorAll('button[data-film]')){
 control.addEventListener('click',()=>{
  trigger=control;video.pause();featureTitle.textContent=control.dataset.title;
  featureVideo.setAttribute('aria-label',control.dataset.title);
  if(control.dataset.poster){featureVideo.poster=control.dataset.poster}else{featureVideo.removeAttribute('poster')}
  const path='video/'+control.dataset.film+'.mp4';
  featureVideo.src=path;mediaLink.href=path;
  theatre.dataset.format=control.dataset.format||"landscape";theatre.showModal();featureVideo.play().catch(()=>{});
 });
}
theatre.addEventListener('close',()=>{featureVideo.pause();featureVideo.removeAttribute('src');featureVideo.load();trigger?.focus();});
theatre.addEventListener('click',e=>{if(e.target===theatre){const r=theatre.getBoundingClientRect();if(e.clientX<r.left||e.clientX>r.right||e.clientY<r.top||e.clientY>r.bottom) theatre.close();}});
const passImage=document.querySelector('#motion-pass'), passCaption=document.querySelector('.motion-caption');
const states={blender:['The elephant rig in Blender Pose Mode','BLENDER POSE MODE'],beauty:['Elephant in the savanna, rendered in Cycles','CYCLES BEAUTY'],rig:['Blender X-ray view of the elephant skeleton','RIG X-RAY'],normals:['False-colour elephant and background surface orientations','SURFACE NORMALS']};
for(const b of document.querySelectorAll('button[data-pass]'))b.addEventListener('click',()=>{for(const x of b.parentNode.querySelectorAll('button'))x.setAttribute('aria-pressed',String(x===b));const k=b.dataset.pass;passImage.src='img/elephant-'+k+'.webp';passImage.alt=states[k][0];passCaption.textContent=states[k][1];});