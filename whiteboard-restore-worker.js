/* Parse legacy JSON backups off the UI thread and hand sheets back individually.
   Acknowledgement limits the number of large messages in flight. */
'use strict';
let ack=null;
self.onmessage=async e=>{
 if(e.data?.type==='ack'){const done=ack;ack=null;done?.();return;}
 if(e.data?.type!=='restore')return;
 const send=async value=>{await new Promise(resolve=>{ack=resolve;self.postMessage(value);});};
 try{
  const root=JSON.parse(await e.data.file.text());
  if(root?.version!==1||root.app!=='whiteboard-studio'||!root.data?.entries||typeof root.data.entries!=='object'||Array.isArray(root.data.entries))throw Error('This backup belongs to a different app or is damaged.');
  const entries=Object.entries(root.data.entries);let total=0;
  if(entries.length!==1||entries[0][0]!=='whiteboard')throw Error('Invalid whiteboard backup.');
  for(const [k,v] of entries){if(!Array.isArray(v.pages)||!v.pages.length)throw Error('Invalid pages.');for(const p of v.pages){if(!Array.isArray(p.sheets)||p.sheets.length!==1)throw Error('Invalid board.');total++;}}
  await send({type:'start',total});
  for(const [key,v] of entries){
   if(v==='1'){await send({type:'entry',key,value:'1'});continue;}
   await send({type:'entry',key,value:{...v,pages:v.pages.map(p=>({...p,sheets:new Array(p.sheets.length).fill(null)}))}});
   for(let i=0;i<v.pages.length;i++)for(let j=0;j<v.pages[i].sheets.length;j++){
    const sheet=v.pages[i].sheets[j];await send({type:'sheet',key,i,j,sheet});
    v.pages[i].sheets[j]=null;
   }
  }
  self.postMessage({type:'done'});
 }catch(e){self.postMessage({type:'error',message:e?.message||'Could not read backup.'});}
};
