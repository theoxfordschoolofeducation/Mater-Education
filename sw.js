self.addEventListener('install',()=>self.skipWaiting());
self.addEventListener('activate',e=>e.waitUntil(self.clients.claim()));
self.addEventListener('push',e=>{
  let d={};
  try{d=e.data.json();}catch(x){d={title:'Master Edu',body:e.data?e.data.text():''};}
  e.waitUntil((async()=>{
    const cl=await self.clients.matchAll({type:'window',includeUncontrolled:true});
    cl.forEach(c=>c.postMessage({sd:1}));
    await self.registration.showNotification(d.title||'Master Edu',{body:d.body||'',tag:'sd-'+Date.now(),data:{url:d.url||'./#staffdesk'}});
  })());
});
self.addEventListener('notificationclick',e=>{
  e.notification.close();
  const url=(e.notification.data&&e.notification.data.url)||'./#staffdesk';
  e.waitUntil((async()=>{
    const cl=await self.clients.matchAll({type:'window',includeUncontrolled:true});
    if(cl.length){await cl[0].focus();cl[0].postMessage({sd:1});return;}
    await self.clients.openWindow(url);
  })());
});
