'use strict';
const $=id=>document.getElementById(id), canvas=$('board'), ctx=canvas.getContext('2d'), W=canvas.width,H=canvas.height;
const DEFAULT_BACKGROUND='data:image/webp;base64,UklGRnoJAABXRUJQVlA4WAoAAAAgAAAAXQIAXQEASUNDUMgBAAAAAAHIAAAAAAQwAABtbnRyUkdCIFhZWiAH4AABAAEAAAAAAABhY3NwAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAQAA9tYAAQAAAADTLQAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAlkZXNjAAAA8AAAACRyWFlaAAABFAAAABRnWFlaAAABKAAAABRiWFlaAAABPAAAABR3dHB0AAABUAAAABRyVFJDAAABZAAAAChnVFJDAAABZAAAAChiVFJDAAABZAAAAChjcHJ0AAABjAAAADxtbHVjAAAAAAAAAAEAAAAMZW5VUwAAAAgAAAAcAHMAUgBHAEJYWVogAAAAAAAAb6IAADj1AAADkFhZWiAAAAAAAABimQAAt4UAABjaWFlaIAAAAAAAACSgAAAPhAAAts9YWVogAAAAAAAA9tYAAQAAAADTLXBhcmEAAAAAAAQAAAACZmYAAPKnAAANWQAAE9AAAApbAAAAAAAAAABtbHVjAAAAAAAAAAEAAAAMZW5VUwAAACAAAAAcAEcAbwBvAGcAbABlACAASQBuAGMALgAgADIAMAAxADZWUDggjAcAAFBRAJ0BKl4CXgE+bTaZSSQjIqEjkhhAgA2JaW7jZ/G0mHtFUIruoc2Fe42udBhq8Ni22LZUWz1EAbDMA1V4OOkERmNZoC6IVdt2cXDYp2weCvphxS3CYpbGy0D0p1pHctg8FfTDiloHpTqiNz/Q+SEug+AkBHO7Ne3xP6oLztNspAtjN4G6ST6p/NSYWdBxWgsHgwqPkCCXveK6Qp3wR4wMK4SEkFwDK8NxC8cKGs/ybfWAa0WJoVEEPIS7NLDhAx7yFspIjCAbN5O/pwQ8dMGZQ0Mlk/6MWq7zjjo1JuvroQaKRZ34pDFxfEDe4yNqkIGffMbI6GmdaIAWraK/j5iBmgx+Ng/DkrerwuHEPZdbG1msi1ZVMdG8gL66tIWUgKyVTa3dY4LFSu9H/RF+4XHfa0hdbt8xFgzaq4FjPwmEBDMqMaGDra0gVo06AUoccC+WrIpBWFJI6gqvjWf5bGzQi+DDWGxH1jZ6ATjdoWrd9GPlkfLI/NY4+Tl5gV+UfbB5HTeEp6/qYVgKFlsNmcg5ly8vIvo6TtWS4I8Yl6tmO58CT0Z1YIiu1nDvmLL5YPeOIObuzfpgs/a+dhWshWsZ8GF1RFnfx1Xu0yhRsbqlIR3qFcRwQVDxoz+T5WFLxdQYikE9/Mka5QYvwxoAbhHhKtWFAqf8OZmwka8hS4AlUa65QYciU49Wj5aIR6wv13+62czT9r7H/o/dxrhhDg8oKT64QzBWEbdjq++bRwco5rw5KmYO8qsPaqhuUld1bvNnlJAwqLSw6BSBQcIO6KdXcZgSIN0/XT6uvJoNuYKG32Z3npXAVEocjFz6u4VSuWn0ap191xK2CrbuGweS48FfTDGUe7h5ig05sVjCLc9FKbgAAP3TzW0uaWl8NfbbWLP7ixPZVRb2sc/ZrpL4Iu7ekPa40GMUJeytzSLzZ9+6Vd2WN0GDQEiCC15ykP3l63kZLgD12TwGaytAJLSWktBnldM5ri4MFGk8OGpCToh6VFHTwJdoRUtfv9BeyJVb70yEOcppIN6uH2Ipem/RxGSdds+MG6qvq5V1I+c7RH8v2GLbdbVBpYmsTmqWWxohSkzOWZA8Xt8vhl1Cqyr7FfWgDr4MDdNlhENIoqv7dImWzj7v14lfdDnrr/DJqVcu7vJsHhCJvj1L70YoEcTYoUIzHQnHgU7t8aVz4FL2/14k4YBhP+VKV+lcif5WI3707YTZ3ExmHfzRWDj2h9igOkDchl+Ltr/+JzRoTlLoZbGK13LN877sD6ncmjMZ7eHd49lF6uZd2SFqK7Bby7qLeLATv00fpHfbmAwZhJhZFzp+PRZ18tU7sQjmY5YqRRAz/wdEmc8S00p9DrzTalB25fQtAK70UAbcG/ktY0/kOURhcIiLuH9AWs3LG7D5NotbzDNO472BtgudU35pVlAdZacpmVT0P+LiyYZ6IStMxPmbQsGf1GudYQJbOVU8I4bpMz39afRm5KN79jfWlLWENd8up/AU6w4gxq2ChERbCFHeEN7msPXjq3mmdwtTXbWW/AwR+x+3WP3KMZXKJJueOuG8bb3Y8Jiy0H/+/8pQI2hmrL4CFr/cir4WSRN1bUbjSDpBKZEcFHo6zEOBlC7h2beUNxclvbTn2pqtH5pKdZGBypbUPdW25Yy0VhnxGfqeZWw8Ieg0SY3jWFx3iWliLr1q3SyH1j8qy7z0yizQKFa/erM/whSjcEu0sLFW17ok3698HbC6ypKJk8XnQhKjDcIu0AyKCr1ajoFwIXkAaHMT7P+GkAmR1AAAAAABmJMFIAAg1Wd4RR43dRQI5ysgmybbhEcCxxlS/rlsxTrggAlV6F983Y+eJ78af6D9Amu8h7QEi9QJ6iAHMuFkbB906PjJEBiT6ESsbNOkh6cG0Ibb5RvMdQf1gymScNzi+DIDrOMcwB1gAIUlooH06OGMw/pkj+FZCuF68/rHgwCrlg+WJEamLf1aDyrs2hCksyUYovVrhlk8drLg86dHoj+qvtKb++5Yh96pzPmUdKNLZxhXXA8hrkgBEYs9UkprUDRPIAtbO1EDkG/9M2dcEilwrfwsQtMQ2wfR90q3p6IfcUX/knUpt8f9kZETttwurRDO0sk+P5u8vmsU+m4UceWtmSzyE0Phh4xKVr+ojjq2KKraoEF/HeEOof8FYeF8fc1pRVsrejxMOKCj/VDlBElRYryV2x4/WfBxCZ+i0hhfTgnU6wuHf5F8N4fHfNEwnjzF5PueFlbmFy2X6/W/6S0+NgJ4buNNLE6CfwOcCK8PimsivzAHTfTbRrJd0B05uzN1dp/fjj5mGI05QMGic3rlnIfrX26U3sjDgKTreKYElpLSWgwOeITR4ms9scxtp3tM101lLGp6FfRBdL1FFJdw+oiUd7b/Tqy8/RowV16TTnZXnsalYDqOAk3KC7dS9RB6B/Kcq87gfE17qX/Wri1dlb55zKQi2dFr5sN1WzluvqXAkNN5N1MtW1AObjTv0YI1tusmOm/Gq5GvvhnqGvbyKx9OmsjO1PRT3oFN76UAnctXdi2/O44Amo7+6Jx1R8T5v56vm7upg9LKPV3gAA==';
const extraShapes=['doubleArrow','roundedRect','square','oval','roundCircle','rightTriangle','diamond','pentagon','hexagon','star','heart'];
const LEGACY_KEY='whiteboard-studio-v1', KEY='whiteboard-studio-pages-v2', images=new Map(), defaults={title:'My whiteboard',bg:{type:'frame'},items:[]};
let textEdit=null,cellEdit=null,lastTableCell=null,tableClipboard=null,cellClipboard=null,objectClipboard=null,boardCellSelection=null,latestClipboard=null,boardCellMode=false,boardCellCopyKind='cells';
let state=structuredClone(defaults), selected=null, tool='select', undoStack=[],redoStack=[], pending=null, gesture=null, zoom=1, fitWidth=1, editorCallback=null, saveTimer;
let style={fillEnabled:false,fillColor:'#8cb6e9',color:'#24334c',highColor:'#ffdb49',stroke:5,font:'Arial',size:34,bold:false,italic:false,underline:false,strike:false,align:'left'};
const hints={bucket:'Choose a fill color, then tap inside an enclosed region.',select:'Select objects to move, resize or edit.',pen:'Draw freely with your mouse, finger or stylus. Press Done to select items.',highlight:'Drag over content to highlight it. Press Done to select items.',eraser:'Tap or sweep across objects to erase them.',line:'Drag to draw a line.',arrow:'Drag to annotate with an arrow.',rect:'Drag to draw a rectangle.',circle:'Drag to draw an ellipse.',triangle:'Drag to draw a triangle.',check:'Drag to draw a check mark.'};
const id=()=>Date.now().toString(36)+Math.random().toString(36).slice(2);
const clone=x=>structuredClone(x);
const compactScreen=()=>window.matchMedia?.('(max-width: 760px)').matches??false;
const touchControls=()=>compactScreen()||(window.matchMedia?.('(pointer: coarse)').matches??false);
const maxZoom=()=>touchControls()?12:4;
const touchPoints=new Map();let touchView=null,touchBlocked=false;

function status(t){$('status').textContent=t}
// A project consists of independent board pages. Each page retains its own
// model, title, backdrop and in-session undo/redo history.
let pageEntries=[],activePage=0,pageMenuSignature='';
const createPageEntry=board=>({board:cleanEmptyListsInBoard(board),undo:[],redo:[]});
function syncPageEntry(){
  const current=pageEntries[activePage];if(current){current.board=state;current.undo=undoStack;current.redo=redoStack;}
}
function validStoredPages(doc){return !!(doc&&Array.isArray(doc.pages)&&doc.pages.length&&doc.pages.every(validProject));}
try{
  const saved=localStorage.getItem(KEY);
  if(saved){
    const doc=JSON.parse(saved);
    if(validStoredPages(doc)){pageEntries=doc.pages.map(createPageEntry);activePage=Math.max(0,Math.min(pageEntries.length-1,Math.floor(Number(doc.activePage)||0)));}
  }
}catch(e){status('Could not load saved pages');}
// Older releases saved one board. Keep that original storage entry intact,
// and migrate it into page 1 when this version is first opened.
if(!pageEntries.length){try{const old=localStorage.getItem(LEGACY_KEY);if(old){const board=JSON.parse(old);if(validProject(board))pageEntries=[createPageEntry(board)];}}catch(e){status('Local storage unavailable');}}
if(!pageEntries.length)pageEntries=[createPageEntry(state)];
state=pageEntries[activePage].board;undoStack=pageEntries[activePage].undo;redoStack=pageEntries[activePage].redo;
$('boardTitle').value=state.title;
function projectData(){
  syncPageEntry();
  return {format:'whiteboard-studio-project',version:2,activePage,pages:pageEntries.map(({board})=>({...board,items:board.items.filter(o=>o.type!=='text'||o.text.trim())}))};
}
function persist(){
  try{localStorage.setItem(KEY,JSON.stringify(projectData()));status('Saved all '+pageEntries.length+' page'+(pageEntries.length===1?'':'s')+' on this device');}
  catch(e){status('Storage full or unavailable — save a project file');}
}
function save(){clearTimeout(saveTimer);saveTimer=setTimeout(persist,150);}
function updatePageNavigation(){
  const signature=JSON.stringify(pageEntries.map(p=>p.board.title)),picker=$('pagePicker');
  if(signature!==pageMenuSignature){
    pageMenuSignature=signature;const options=pageEntries.map(({board},i)=>{const option=document.createElement('option');option.value=String(i);option.textContent=(i+1)+' · '+(board.title||'Whiteboard');return option;});picker.replaceChildren(...options);
  }
  picker.value=String(activePage);$('prevBoard').disabled=activePage===0;$('nextBoard').disabled=activePage===pageEntries.length-1;
  $('pageStatus').textContent='Page '+(activePage+1)+' of '+pageEntries.length;
  const deleteBoard=$('deleteBoard');deleteBoard.disabled=pageEntries.length<=1;deleteBoard.title=deleteBoard.disabled?'Keep at least one page. Use Clear this page to empty it.':'Permanently delete the current board page';
}
function commitCurrentPage(){
  finishText();const title=$('boardTitle').value.trim()||'My whiteboard';
  if(title!==state.title){snapshot();state.title=title;}
  syncPageEntry();
}
function showPage(index,force=false){
  if(!Number.isInteger(index)||index<0||index>=pageEntries.length||(!force&&index===activePage))return;
  commitCurrentPage();activatePage(index);
}
// Switch to an existing page without saving stale state into that page.
// Deletion must use this directly because the old page no longer exists.
function activatePage(index){
  touchPoints.clear();touchView=null;touchBlocked=false;
  activePage=index;const entry=pageEntries[index];state=entry.board;undoStack=entry.undo;redoStack=entry.redo;
  selected=null;lastTableCell=null;pending=null;gesture=null;handleDrag=null;
  $('boardTitle').value=state.title;setTool('select');$('boardScroll').scrollLeft=0;$('boardScroll').scrollTop=0;
  updatePageNavigation();clearTimeout(saveTimer);persist();
}
function newPage(){
  commitCurrentPage();
  let number=pageEntries.length+1;
  const titles=new Set(pageEntries.map(({board})=>board.title));
  while(titles.has('Whiteboard '+number))number++;
  const board={...clone(defaults),title:'Whiteboard '+number,bg:clone(state.bg),items:[]};
  pageEntries.splice(activePage+1,0,createPageEntry(board));
  activatePage(activePage+1);
}
function deletePage(){
  if(pageEntries.length<=1)return;
  const title=$('boardTitle').value.trim()||state.title;
  if(!confirm('Delete page '+(activePage+1)+' — "'+title+'"?\n\nThis permanently removes this board and its contents. Other pages will remain. This cannot be undone.'))return;
  commitCurrentPage();
  const removedIndex=activePage;
  pageEntries.splice(removedIndex,1);
  // Keep the next page in view, or the previous page when deleting the last.
  activatePage(Math.min(removedIndex,pageEntries.length-1));
}
function openProjectPages(doc){
  if(doc?.format!=='whiteboard-studio-project')throw Error('This is not a valid Whiteboard Studio project.');
  const boards=Array.isArray(doc.pages)?doc.pages:(doc.board?[doc.board]:[]);
  if(!boards.length||!boards.every(validProject))throw Error('This project contains invalid whiteboard data.');
  if(!confirm('Open this project and replace all '+pageEntries.length+' current page'+(pageEntries.length===1?'':'s')+'? Save a project backup first if needed.'))return false;
  finishText();clearTimeout(saveTimer);
  pageEntries=boards.map(board=>createPageEntry(clone(board)));activePage=Math.max(0,Math.min(pageEntries.length-1,Math.floor(Number(doc.activePage)||0)));
  const e=pageEntries[activePage];state=e.board;undoStack=e.undo;redoStack=e.redo;
  selected=null;pending=null;gesture=null;handleDrag=null;lastTableCell=null;$('boardTitle').value=state.title;setTool('select');updatePageNavigation();persist();return true;
}
window.addEventListener('pagehide',()=>{if(saveTimer){clearTimeout(saveTimer);persist();}});
function snapshot(){undoStack.push(clone(state));if(undoStack.length>40)undoStack.shift();redoStack=[];syncPageEntry();updateButtons();}
function changed(){syncPageEntry();render();save();updateButtons();updatePageNavigation();}
function restore(s){finishText();state=s;syncPageEntry();selected=null;$('boardTitle').value=state.title;changed();}
function undo(){finishText();if(!undoStack.length)return;redoStack.push(clone(state));restore(undoStack.pop());}
function redo(){finishText();if(!redoStack.length)return;undoStack.push(clone(state));restore(redoStack.pop());}
function getSelected(){return state.items.find(o=>o.id===selected);}
function updateButtons(){const o=getSelected();refreshListButtons();refreshSelectedTextPreview();updateLayerToolbar(o);refreshFill();$('copyItem').disabled=!o;$('pasteItem').disabled=!latestClipboard;$('mobileCellNav').hidden=!cellEdit;$('clearTextHighlight').disabled=!canHighlightSelection();$('tableDesign').hidden=o?.type!=='table';refreshBoardCellTools(o);$('copyTableBtn').hidden=o?.type!=='table';$('pasteTableBtn').disabled=!tableClipboard;$('chartDesign').hidden=o?.type!=='chart';$('undo').disabled=!undoStack.length;$('redo').disabled=!redoStack.length;for(const k of ['front','back','duplicate','delete'])$(k).disabled=!o;$('editSelected').textContent=textEdit||cellEdit?'Done typing':o?.type==='table'?'Edit cells':'Edit selected';$('editSelected').disabled=!o||!['text','table','chart'].includes(o.type);}
function imageFor(src){if(!images.has(src)){const img=new Image();img.onload=()=>render();img.onerror=()=>status('Could not load an image');images.set(src,img);img.src=src;}return images.get(src);}
function ready(img){return img&&img.complete&&img.naturalWidth;}
function background(c,board=state){const b=board.bg;c.fillStyle=b.type==='dark'?'#263744':b.type==='color'?b.color:'#fff';c.fillRect(0,0,W,H);if(b.type==='frame'||b.type==='image'){const img=imageFor(b.type==='frame'?DEFAULT_BACKGROUND:b.src);if(ready(img))c.drawImage(img,0,0,W,H);}else if(['grid','dots','ruled'].includes(b.type)){c.strokeStyle='#dce4ee';c.fillStyle='#b9c9da';c.lineWidth=1;for(let x=28;x<W;x+=28){if(b.type==='grid'){c.beginPath();c.moveTo(x,0);c.lineTo(x,H);c.stroke();}if(b.type==='dots')for(let y=28;y<H;y+=28){c.beginPath();c.arc(x,y,1.8,0,Math.PI*2);c.fill();}}if(b.type!=='dots')for(let y=28;y<H;y+=28){c.beginPath();c.moveTo(0,y);c.lineTo(W,y);c.stroke();}}}
function font(o,size=o.size){return (o.italic?'italic ':'')+(o.bold?'bold ':'')+size+'px "'+o.font+'"';}
function wrapped(c,t,w){const lines=[];for(const para of String(t).split('\n')){let line='';for(const word of para.split(' ')){const next=line?line+' '+word:word;if(c.measureText(next).width>w&&line){lines.push(line);line=word;}else line=next;while(c.measureText(line).width>w&&line.length>1){let cut=line.length-1;while(cut>1&&c.measureText(line.slice(0,cut)).width>w)cut--;lines.push(line.slice(0,cut));line=line.slice(cut);}}lines.push(line);}return lines;}
// Keep exact character offsets while wrapping; highlights therefore follow the
// words when a text box is resized, moved, or exported at a different scale.
function textLines(c,value,maxWidth){
  const text=String(value??''),result=[];let offset=0;
  for(const para of text.split('\n')){
    if(!para.length)result.push({text:'',start:offset,end:offset});
    let pos=0;
    while(pos<para.length){
      const rest=para.slice(pos);
      if(c.measureText(rest).width<=maxWidth){result.push({text:rest,start:offset+pos,end:offset+para.length});break;}
      let lo=1,hi=rest.length,fit=1;
      while(lo<=hi){const mid=(lo+hi)>>1;if(c.measureText(rest.slice(0,mid)).width<=maxWidth){fit=mid;lo=mid+1;}else hi=mid-1;}
      if(fit<rest.length&&fit>0&&/[\uD800-\uDBFF]/.test(rest[fit-1])&&/[\uDC00-\uDFFF]/.test(rest[fit]))fit=Math.max(2,fit-1);
      let cut=fit;
      // Break at the last available space, but preserve its character index.
      if(fit<rest.length&&!/\s/.test(rest[fit])){
        for(let i=fit-1;i>0;i--)if(/\s/.test(rest[i])){cut=i+1;break;}
      }else if(fit<rest.length&&/\s/.test(rest[fit])){cut=fit+1;}
      const part=rest.slice(0,cut);result.push({text:part,start:offset+pos,end:offset+pos+part.length});pos+=part.length;
    }
    offset+=para.length+1;
  }
  return result.length?result:[{text:'',start:0,end:0}];
}
function safeMarks(marks,n){
  if(!Array.isArray(marks))return [];
  return marks.filter(m=>m&&Number.isInteger(m.start)&&Number.isInteger(m.end)&&m.start>=0&&m.end>m.start&&m.start<n&&typeof m.color==='string'&&/^#[0-9a-f]{6}$/i.test(m.color)).map(m=>({start:m.start,end:Math.min(n,m.end),color:m.color})).sort((a,b)=>a.start-b.start||a.end-b.end);
}
function mergeMarks(marks,n){
  const sorted=safeMarks(marks,n),out=[];
  for(const m of sorted){const last=out.at(-1);if(last&&last.color===m.color&&last.end>=m.start)last.end=Math.max(last.end,m.end);else out.push({...m});}
  return out;
}
function setMarkRange(marks,n,start,end,color){
  start=Math.max(0,Math.min(n,start));end=Math.max(start,Math.min(n,end));
  const updated=[];
  for(const m of safeMarks(marks,n)){
    if(m.end<=start||m.start>=end)updated.push(m);
    else {if(m.start<start)updated.push({...m,end:start});if(m.end>end)updated.push({...m,start:end});}
  }
  if(color&&end>start)updated.push({start,end,color});
  return mergeMarks(updated,n);
}
function remapMarks(marks,oldText,newText,exact){
  if(oldText===newText)return safeMarks(marks,newText.length);
  let start=0;while(start<oldText.length&&start<newText.length&&oldText[start]===newText[start])start++;
  let oldEnd=oldText.length,newEnd=newText.length;
  while(oldEnd>start&&newEnd>start&&oldText[oldEnd-1]===newText[newEnd-1]){oldEnd--;newEnd--;}
  if(exact){({start,oldEnd,newEnd}=exact);}
  const delta=newEnd-oldEnd,updated=[],old=safeMarks(marks,oldText.length);
  for(const m of old){
    if(m.end<=start){updated.push(m);continue;}
    if(m.start>=oldEnd){updated.push({...m,start:m.start+delta,end:m.end+delta});continue;}
    if(m.start<start)updated.push({...m,end:start});
    if(m.end>oldEnd)updated.push({...m,start:newEnd,end:m.end+delta});
    // Typing or replacing inside a highlighted range preserves its color.
    if(newEnd>start&&m.start<=start&&m.end>=oldEnd&&(oldEnd>start||m.start<start&&m.end>start))updated.push({start,end:newEnd,color:m.color});
  }
  return mergeMarks(updated,newText.length);
}
// Foreground color ranges are independent of highlight/background ranges.
function colorAt(ranges,index,base){return ranges.find(m=>m.start<=index&&index<m.end)?.color||base;}
function effectiveTextColors(value,ranges,base){
  const text=String(value??'');let colors=safeMarks(ranges,text.length);
  if(!colors.length)return colors;
  // A list marker follows the first visible character in its own item, not
  // the text box's default color or any other item.
  for(const row of listRows(text)){
    if(!row.marker)continue;
    const start=row.start+row.indent.length,body=start+row.marker.length;
    const rest=text.slice(body,row.start+row.text.length),first=rest.search(/\S/);
    if(first<0)continue;
    const color=colorAt(colors,body+first,base);
    colors=setMarkRange(colors,text.length,start,body,color===base?null:color);
  }
  return colors;
}
function colorRuns(text,offset,ranges,base){
  const end=offset+text.length,points=new Set([offset,end]);
  for(const m of ranges){if(m.end>offset&&m.start<end){points.add(Math.max(offset,m.start));points.add(Math.min(end,m.end));}}
  const sorted=[...points].sort((a,b)=>a-b),runs=[];
  for(let i=0;i<sorted.length-1;i++){
    const a=sorted[i],b=sorted[i+1],color=colorAt(ranges,a,base),last=runs.at(-1);
    if(last&&last.color===color)last.end=b-offset;
    else runs.push({start:a-offset,end:b-offset,color});
  }
  return runs.map(r=>({...r,text:text.slice(r.start,r.end)}));
}
// Build text runs at both foreground and highlight boundaries. Optional
// selection bounds identify just the characters currently being previewed.
function formattedTextRuns(value,start,end,colors,marks,base,selection){
  const points=new Set([start,end]);
  for(const m of [...colors,...marks]){
    if(m.end>start&&m.start<end){points.add(Math.max(start,m.start));points.add(Math.min(end,m.end));}
  }
  if(selection){for(const pos of selection)if(pos>start&&pos<end)points.add(pos);}
  const sorted=[...points].sort((a,b)=>a-b),runs=[];
  for(let i=0;i<sorted.length-1;i++){
    const a=sorted[i],b=sorted[i+1],color=colorAt(colors,a,base),highlight=colorAt(marks,a,null);
    const selected=!!selection&&a>=selection[0]&&b<=selection[1],last=runs.at(-1);
    if(last&&last.color===color&&last.highlight===highlight&&last.selected===selected){
      last.text+=value.slice(a,b);last.end=b;
    }else runs.push({text:value.slice(a,b),start:a,end:b,color,highlight,selected});
  }
  return runs;
}
function previewFormatting(value,colors,marks,base,preview){
  const n=value.length;
  let fg=safeMarks(colors,n),bg=safeMarks(marks,n);
  if(preview&&preview.value===value){
    if(preview.color!==undefined)fg=setMarkRange(fg,n,preview.start,preview.end,preview.color===base?null:preview.color);
    if(preview.highlight!==undefined)bg=setMarkRange(bg,n,preview.start,preview.end,preview.highlight);
  }
  return {colors:effectiveTextColors(value,fg,base),marks:bg};
}
function drawColorLine(c,text,offset,left,y,ranges,base,size,underline,strike,maxWidth=Infinity){
  const width=c.measureText(text).width,ratio=width?Math.min(1,maxWidth/width):1;
  c.save();c.translate(left,y);c.scale(ratio,1);c.textAlign='left';
  for(const run of colorRuns(text,offset,ranges,base)){
    const x=c.measureText(text.slice(0,run.start)).width,x2=c.measureText(text.slice(0,run.end)).width;
    c.fillStyle=run.color;c.fillText(run.text,x,0);c.strokeStyle=run.color;c.lineWidth=Math.max(.7,size/20);
    for(const dy of [underline?size*1.03:null,strike?size*.55:null])if(dy!==null){c.beginPath();c.moveTo(x,dy);c.lineTo(x2,dy);c.stroke();}
  }
  c.restore();
}
function textObject(c,o,highlightsOnly=false){
  if(highlightsOnly)return;
  c.font=font(o);c.textBaseline='top';const lh=o.size*1.23,lines=textLines(c,o.text,Math.max(8,o.w-12)),marks=safeMarks(o.marks,String(o.text??'').length),colors=effectiveTextColors(o.text,o.textColors,o.color);
  const align=o.align||'left',x=align==='center'?o.w/2:align==='right'?o.w-6:6;
  c.save();c.beginPath();c.rect(0,0,o.w,o.h);c.clip();
  lines.forEach((line,i)=>{
    const y=4+i*lh,tw=c.measureText(line.text).width,left=align==='center'?x-tw/2:align==='right'?x-tw:x;
    for(const m of marks){const a=Math.max(m.start,line.start),b=Math.min(m.end,line.end);if(a>=b)continue;
      const px=left+c.measureText(line.text.slice(0,a-line.start)).width,px2=left+c.measureText(line.text.slice(0,b-line.start)).width;
      c.fillStyle=m.color;c.fillRect(px,y,Math.max(1,px2-px),lh);
    }
    if(highlightsOnly)return;
    drawColorLine(c,line.text,line.start,left,y,colors,o.color,o.size,o.underline,o.strike);
  });c.restore();
}
function colorContrast(hex){const n=parseInt(String(hex).replace('#',''),16);return ((n>>16)*299+((n>>8)&255)*587+(n&255)*114)/1000>155?'#24334c':'#ffffff';}
// Tables store string data separately from optional per-cell formatting and
// shared border edges. Older saved tables continue to render without migration.
const CELL_FONTS=['Arial','Georgia','Verdana','Trebuchet MS','Courier New','Times New Roman','Comic Sans MS'];
const BORDER_MODES=[['all','All borders'],['outside','Outside borders'],['inside','Inside borders'],['horizontal','All horizontal'],['vertical','All vertical'],['insideH','Inside horizontal'],['insideV','Inside vertical'],['top','Top border'],['bottom','Bottom border'],['left','Left border'],['right','Right border'],['none','No borders']];
const TABLE_SKINS=[
 {key:'soft',name:'Soft blue',headerColor:'#d6e5f1',bodyColor:'#ffffff',bandColor:'#edf4fa',borderColor:'#a7bbcb',borderWeight:1.5,bandedRows:true,hasHeader:true,borderMode:'all'},
 {key:'grid',name:'Plain grid',headerColor:'#ffffff',bodyColor:'#ffffff',bandColor:'#f3f6f8',borderColor:'#9aa5b1',borderWeight:1,hasHeader:false,borderMode:'all'},
 {key:'accent',name:'Accent header',headerColor:'#087d82',bodyColor:'#ffffff',bandColor:'#e9f4f3',borderColor:'#c1d0d2',borderWeight:1.5,hasHeader:true,bandedRows:true,borderMode:'all'},
 {key:'outline',name:'Outline',headerColor:'#e4edf6',bodyColor:'#ffffff',bandColor:'#f6f8fa',borderColor:'#65829d',borderWeight:2.5,hasHeader:true,borderMode:'outside'},
 {key:'horizontal',name:'Horizontal',headerColor:'#d9e7ef',bodyColor:'#ffffff',bandColor:'#eef3f6',borderColor:'#a8b6c0',borderWeight:1,hasHeader:true,bandedRows:true,borderMode:'horizontal'},
 {key:'minimal',name:'Minimal',headerColor:'#edf2f5',bodyColor:'#ffffff',bandColor:'#f6f8fa',borderColor:'#b4c1ca',borderWeight:1,hasHeader:true,borderMode:'none'},
 {key:'columns',name:'Banded columns',headerColor:'#d9e7f3',bodyColor:'#ffffff',bandColor:'#eaf2f9',borderColor:'#a8b9c8',borderWeight:1,hasHeader:true,bandedCols:true,borderMode:'all'},
 {key:'strong',name:'Strong grid',headerColor:'#223b58',bodyColor:'#6694db',bandColor:'#749ee0',borderColor:'#101826',borderWeight:3.5,hasHeader:true,firstColumn:true,borderMode:'all'}
];
const cellKey=(r,c)=>r+':'+c;
function tableDims(o){return {nr:Math.max(1,o.rows?.length||1),nc:Math.max(1,...(o.rows||[]).map(r=>r.length))};}
function getCellStyle(o,r,c){return o.cellStyles?.[cellKey(r,c)]||{};}
function setCellStyle(o,r,c,props){o.cellStyles||={};const key=cellKey(r,c);const value={...getCellStyle(o,r,c),...props};for(const k of Object.keys(value))if(value[k]===undefined||value[k]===null)delete value[k];if(Object.keys(value).length)o.cellStyles[key]=value;else delete o.cellStyles[key];}
// The weight input accepts 0.5 px increments. Migrate the old 1.2 px
// preset to the new 1.5 px default without changing valid saved weights.
function normalizeTableBorderWeight(value){
  if(value===null||value===undefined||value==='')return 1.5;
  const n=Number(value);
  if(!Number.isFinite(n)||n===1.2)return 1.5;
  return Math.max(.5,Math.min(12,Math.round(n*2)/2));
}
function tableDefaults(o){
  return {...o,rows:rectangular(o.rows),headerColor:o.headerColor||'#087d82',bodyColor:o.bodyColor||'#ffffff',bandColor:o.bandColor||'#edf4f7',borderColor:o.borderColor||'#a9bcc6',borderWeight:normalizeTableBorderWeight(o.borderWeight),borderStyle:o.borderStyle||'solid',borderMode:o.borderMode||(o.tableStyle==='minimal'?'horizontal':'all'),bandedRows:o.bandedRows??(o.tableStyle==='striped'),bandedCols:!!o.bandedCols,hasHeader:o.hasHeader!==false,totalRow:!!o.totalRow,firstColumn:!!o.firstColumn,lastColumn:!!o.lastColumn,cellStyles:clone(o.cellStyles||{}),borderEdges:clone(o.borderEdges||{}),font:o.font||'Arial',size:o.size||22,align:o.align||'left',color:o.color||'#24334c',valign:o.valign||'middle'};
}
function skinProps(t){const {key,name,...p}=t;return {...p,skin:key,bandedRows:!!p.bandedRows,bandedCols:!!p.bandedCols,firstColumn:!!p.firstColumn,lastColumn:!!p.lastColumn,totalRow:!!p.totalRow,borderStyle:'solid'};}
function cellAppearance(o,r,c){
  const {nr,nc}=tableDims(o),s=getCellStyle(o,r,c),emph=(o.hasHeader!==false&&r===0)||(o.totalRow&&r===nr-1)||(o.firstColumn&&c===0)||(o.lastColumn&&c===nc-1);
  const bandRows=o.bandedRows??(o.tableStyle==='striped'),band=(bandRows&&r%2===0)||(o.bandedCols&&c%2===1);
  const fill=s.fill|| (emph?(o.headerColor||'#087d82'):band?(o.bandColor||'#edf4f7'):(o.bodyColor||'#ffffff'));
  return {fill,color:s.color||(emph?colorContrast(fill):o.color||'#24334c'),font:s.font||o.font||'Arial',size:s.size||o.size||22,bold:s.bold??(emph||!!o.bold),italic:s.italic??!!o.italic,underline:s.underline??!!o.underline,strike:s.strike??!!o.strike,align:s.align||o.align||'left',valign:s.valign||o.valign||'middle',marks:s.marks||[],textColors:s.textColors||[]};
}
function cellLayout(c,o,r,k){
  const {nr,nc}=tableDims(o),w=o.w/nc,h=o.h/nr,a=cellAppearance(o,r,k),value=o.rows[r]?.[k]??'';
  let size=Math.max(6,Math.min(a.size,h*.76)),lh,lines;
  do{c.font=font(a,size);lh=size*1.18;lines=textLines(c,value,Math.max(8,w-14));if(lines.length*lh<=h-8||size<=6)break;size=Math.max(6,size-1);}while(true);
  const count=Math.min(lines.length,Math.max(1,Math.floor((h-8)/lh))),ty=a.valign==='top'?4:a.valign==='bottom'?Math.max(4,h-count*lh-4):Math.max(4,(h-count*lh)/2);
  return {...a,size,lh,lines,count,ty,x:k*w,y:r*h,w,h,value};
}
function edgeMatches(mode,type,outer,side){
  return mode==='all'||mode==='outside'&&outer||mode==='inside'&&!outer||mode==='horizontal'&&type==='h'||mode==='vertical'&&type==='v'||mode==='insideH'&&type==='h'&&!outer||mode==='insideV'&&type==='v'&&!outer||mode===side;
}
function edgeDefault(o,type,r,c){
  const {nr,nc}=tableDims(o),outer=type==='h'?(r===0||r===nr):(c===0||c===nc),side=type==='h'?(r===0?'top':r===nr?'bottom':''):(c===0?'left':c===nc?'right':'');
  const mode=o.borderMode||(o.tableStyle==='minimal'?'horizontal':'all');
  return edgeMatches(mode,type,outer,side)?{color:o.borderColor||'#a9bcc6',width:o.borderWeight??1.5,style:o.borderStyle||'solid'}:null;
}
function getEdge(o,type,r,c){const key=type+':'+r+':'+c;return o.borderEdges&&Object.prototype.hasOwnProperty.call(o.borderEdges,key)?o.borderEdges[key]:edgeDefault(o,type,r,c);}
function drawTableEdge(c,e,x1,y1,x2,y2){
  if(!e||!(e.width>0))return;c.save();c.strokeStyle=e.color;c.lineWidth=e.width;c.lineCap='butt';
  c.setLineDash(e.style==='dashed'?[e.width*4,e.width*3]:e.style==='dotted'?[e.width,Math.max(2,e.width*2)]:[]);
  if(e.style==='double'){const d=Math.max(1,e.width*.65),horizontal=Math.abs(y2-y1)<1e-5;c.lineWidth=Math.max(.6,e.width*.6);for(const k of [-1,1]){c.beginPath();c.moveTo(x1+(horizontal?0:k*d),y1+(horizontal?k*d:0));c.lineTo(x2+(horizontal?0:k*d),y2+(horizontal?k*d:0));c.stroke();}}
  else{c.beginPath();c.moveTo(x1,y1);c.lineTo(x2,y2);c.stroke();}c.restore();
}
function tableObject(c,o,editing=null){
  const {nr,nc}=tableDims(o),cw=o.w/nc,rh=o.h/nr;c.save();c.beginPath();c.rect(0,0,o.w,o.h);c.clip();
  for(let r=0;r<nr;r++)for(let k=0;k<nc;k++){
    const a=cellLayout(c,o,r,k),x=a.x,y=a.y,colors=effectiveTextColors(a.value,a.textColors,a.color);
    c.fillStyle=a.fill;c.fillRect(x,y,cw,rh);c.save();c.beginPath();c.rect(x+2,y+2,Math.max(0,cw-4),Math.max(0,rh-4));c.clip();
    c.font=font(a,a.size);c.textBaseline='top';c.textAlign=a.align;const tx=a.align==='center'?x+cw/2:a.align==='right'?x+cw-7:x+7;
    for(let i=0;i<a.count;i++){
      let line=a.lines[i],text=line.text;
      if(i===a.count-1&&a.count<a.lines.length){while(text.length&&c.measureText(text+'…').width>cw-14)text=text.slice(0,-1);text+='…';}
      const yy=y+a.ty+i*a.lh,tw=Math.min(c.measureText(text).width,Math.max(1,cw-14)),left=a.align==='center'?tx-tw/2:a.align==='right'?tx-tw:tx;
      if(editing&&editing.r===r&&editing.c===k)continue;
      for(const m of safeMarks(a.marks,a.value.length)){const start=Math.max(m.start,line.start),end=Math.min(m.end,line.start+text.length,line.end);if(start<end){const px=left+c.measureText(line.text.slice(0,start-line.start)).width,px2=left+c.measureText(line.text.slice(0,end-line.start)).width;c.fillStyle=m.color;c.fillRect(px,yy,Math.max(1,px2-px),a.lh);}}
      drawColorLine(c,text,line.start,left,yy,colors,a.color,a.size,a.underline,a.strike,Math.max(1,cw-14));
    }
    c.restore();
  }
  // Draw each shared edge once, so adjacent cells never double its thickness.
  for(let r=0;r<=nr;r++)for(let k=0;k<nc;k++)drawTableEdge(c,getEdge(o,'h',r,k),k*cw,r*rh,(k+1)*cw,r*rh);
  for(let r=0;r<nr;r++)for(let k=0;k<=nc;k++)drawTableEdge(c,getEdge(o,'v',r,k),k*cw,r*rh,k*cw,(r+1)*rh);
  c.restore();
}
function tableCellAt(o,p){const {nr,nc}=tableDims(o),q=worldToLocal(o,p);if(q.x<0||q.y<0||q.x>o.w||q.y>o.h)return null;return {r:Math.min(nr-1,Math.floor(q.y/o.h*nr)),c:Math.min(nc-1,Math.floor(q.x/o.w*nc))};}
function allCells(o){const {nr,nc}=tableDims(o);return Array.from({length:nr},(_,r)=>Array.from({length:nc},(_,c)=>({r,c}))).flat();}
function scopeCells(o,scope,pick,anchor){const {nr,nc}=tableDims(o),a=anchor||{r:0,c:0};if(scope==='all')return allCells(o);if(scope==='row')return Array.from({length:nc},(_,c)=>({r:a.r,c}));if(scope==='column')return Array.from({length:nr},(_,r)=>({r,c:a.c}));if(scope==='selected'&&pick?.size)return [...pick].map(s=>{const [r,c]=s.split(':').map(Number);return {r,c};});return [a];}
function setTableBorders(o,cells,mode,e,replace=true){
  o.borderEdges||={};const sel=new Set(cells.map(p=>cellKey(p.r,p.c))),edges=new Map(),has=(r,c)=>sel.has(cellKey(r,c));
  for(const {r,c} of cells){
    edges.set('h:'+r+':'+c,{type:'h',outer:!has(r-1,c),side:!has(r-1,c)?'top':''});
    edges.set('h:'+(r+1)+':'+c,{type:'h',outer:!has(r+1,c),side:!has(r+1,c)?'bottom':''});
    edges.set('v:'+r+':'+c,{type:'v',outer:!has(r,c-1),side:!has(r,c-1)?'left':''});
    edges.set('v:'+r+':'+(c+1),{type:'v',outer:!has(r,c+1),side:!has(r,c+1)?'right':''});
  }
  for(const [key,v] of edges){if(mode==='none')o.borderEdges[key]=null;else if(edgeMatches(mode,v.type,v.outer,v.side))o.borderEdges[key]=clone(e);else if(replace)o.borderEdges[key]=null;}
}
function restructureTable(o,rr,cc){
  const oldRows=o.rows,oldStyles=o.cellStyles||{},oldEdges=o.borderEdges||{},styles={},edges={};
  o.rows=rr.map(r=>cc.map(c=>r===null||c===null?'':String(oldRows[r]?.[c]??'')));
  rr.forEach((r,i)=>cc.forEach((c,j)=>{if(r!==null&&c!==null&&oldStyles[cellKey(r,c)])styles[cellKey(i,j)]=clone(oldStyles[cellKey(r,c)]);}));
  const boundary=(arr,i)=>arr[i]!==undefined&&arr[i]!==null?arr[i]:i>0&&arr[i-1]!==null?arr[i-1]+1:null;
  const copy=(oldKey,newKey)=>{if(Object.prototype.hasOwnProperty.call(oldEdges,oldKey))edges[newKey]=clone(oldEdges[oldKey]);};
  for(let i=0;i<=rr.length;i++)for(let j=0;j<cc.length;j++){const r=boundary(rr,i),c=cc[j];if(r!==null&&c!==null)copy('h:'+r+':'+c,'h:'+i+':'+j);}
  for(let i=0;i<rr.length;i++)for(let j=0;j<=cc.length;j++){const r=rr[i],c=boundary(cc,j);if(r!==null&&c!==null)copy('v:'+r+':'+c,'v:'+i+':'+j);}
  o.cellStyles=styles;o.borderEdges=edges;
}
function expandTable(o,nr,nc){const d=tableDims(o);restructureTable(o,Array.from({length:nr},(_,i)=>i<d.nr?i:null),Array.from({length:nc},(_,i)=>i<d.nc?i:null));}
function fitTableGeometry(o){const {nr,nc}=tableDims(o);o.w=Math.min(W-50,Math.max(o.w||0,nc*125,320));o.h=Math.min(H-55,Math.max(o.h||0,nr*45,100));if(Number.isFinite(o.x))o.x=Math.max(20,Math.min(o.x,W-20-o.w));if(Number.isFinite(o.y))o.y=Math.max(20,Math.min(o.y,H-20-o.h));}
const CHART_PALETTES={
  original:['#087d82','#e29b52','#6587bb','#9d78c4','#d56c7c','#76a467','#4ba9bf','#b18a60'],
  ocean:['#124d78','#2588a1','#4eafbf','#739bd5','#304d96','#62b9b0'],
  pastel:['#85b9e1','#efb0bc','#b7d6a3','#e4ca8b','#b6abe3','#95cdd0'],
  sunset:['#bd5642','#ed9b56','#efc56a','#9f6595','#ca7389','#7a639b'],
  forest:['#286d61','#4b967b','#85b05d','#d0bc6b','#507e8f','#93b8a1'],
  mono:['#254d78','#436f9f','#6192bf','#80afcf','#a8c6df','#cbdde9']
};
function chartColors(o){const p=CHART_PALETTES[o.paletteName]||CHART_PALETTES.original;return (o.data||[]).map((_,i)=>o.pointColors?.[i]|| (i===0&&o.accent?o.accent:p[i%p.length]));}
function chartDefaults(o){return {...o,kind:o.kind||'bar',title:o.title??'My chart',font:o.font||'Arial',titleSize:o.titleSize||25,labelSize:o.labelSize||15,chartBackground:o.chartBackground||'#ffffff',color:o.color||'#24334c',paletteName:o.paletteName||'original',accent:o.accent||'#087d82',showValues:o.showValues!==false,showCategory:o.showCategory!==false,showGrid:o.showGrid!==false,showAxes:o.showAxes!==false,showLegend:o.showLegend??['pie','doughnut'].includes(o.kind),legendPosition:o.legendPosition||'right',showPercent:!!o.showPercent,axisX:o.axisX||'',axisY:o.axisY||'',lineWeight:o.lineWeight||3,markerSize:o.markerSize??4,chartBorder:o.chartBorder||'#a7b6c6',chartBorderWeight:o.chartBorderWeight??0,pointColors:clone(o.pointColors||{})};}
function chartObject(c,source){
  const o=chartDefaults(source),w=o.w,h=o.h,rows=o.data||[],colors=chartColors(o),n=rows.length,pie=['pie','doughnut'].includes(o.kind);
  const fontSize=Math.max(8,Math.min(o.labelSize,w/18,h/9)),titleSize=Math.max(11,Math.min(o.titleSize,w/10,h/5)),fmt=v=>Number(v.toPrecision(6)).toString(),titleH=o.title?titleSize+26:13;
  c.save();c.beginPath();c.rect(0,0,w,h);c.clip();c.fillStyle=o.chartBackground;c.fillRect(0,0,w,h);
  if(o.chartBorderWeight){c.strokeStyle=o.chartBorder;c.lineWidth=o.chartBorderWeight;c.strokeRect(c.lineWidth/2,c.lineWidth/2,w-c.lineWidth,h-c.lineWidth);}
  c.fillStyle=o.color;c.font='bold '+titleSize+'px "'+o.font+'"';c.textAlign='center';c.textBaseline='middle';if(o.title)c.fillText(o.title,w/2,titleH/2,Math.max(1,w-20));
  if(!n||w<65||h<65){c.restore();return;}
  const legendRight=o.showLegend&&o.legendPosition==='right',legendBottom=o.showLegend&&!legendRight,legendWidth=legendRight?Math.min(w*.38,Math.max(88,w*.32)):0;
  const legendCols=Math.max(1,Math.floor((w-20)/Math.max(90,fontSize*8))),legendRows=Math.ceil(n/legendCols),legendHeight=legendBottom?Math.min(h*.37,legendRows*(fontSize+7)+10):0;
  let plotW=w-legendWidth,plotBottom=h-legendHeight;
  c.font=fontSize+'px "'+o.font+'"';
  if(pie){
    const total=rows.reduce((sum,r)=>sum+Math.max(0,r[1]),0),cx=plotW/2,cy=(titleH+plotBottom)/2,r=Math.max(3,Math.min(plotW*.43,(plotBottom-titleH)*.43));
    let a=-Math.PI/2;
    rows.forEach(([label,v],i)=>{const sweep=total?Math.max(0,v)/total*Math.PI*2:0,mid=a+sweep/2;c.fillStyle=colors[i];c.beginPath();c.moveTo(cx,cy);c.arc(cx,cy,r,a,a+sweep);c.closePath();c.fill();a+=sweep;
      if(o.showValues&&sweep>.23){const vv=o.showPercent&&total?Math.round(v/total*1000)/10+'%':fmt(v),rr=r*(o.kind==='doughnut'?.78:.61);c.fillStyle=colorContrast(colors[i]);c.textAlign='center';c.fillText(vv,cx+Math.cos(mid)*rr,cy+Math.sin(mid)*rr,Math.max(1,r*.7));}
    });
    if(o.kind==='doughnut'){c.fillStyle=o.chartBackground;c.beginPath();c.arc(cx,cy,r*.54,0,Math.PI*2);c.fill();c.fillStyle=o.color;c.font='bold '+Math.min(titleSize,r*.38)+'px "'+o.font+'"';c.textAlign='center';c.fillText(fmt(total),cx,cy,r);}
  }else{
    const min=Math.min(0,...rows.map(r=>r[1])),max=Math.max(min===0?1:0,...rows.map(r=>r[1])),span=max-min||1;
    const axisMargin=o.axisY?fontSize+14:0;
    const L=o.kind==='horizontal'?Math.min(plotW*.42,Math.max(55,fontSize*5)+axisMargin):Math.max(40,fontSize*3.5)+axisMargin;
    const R=plotW-(o.kind==='horizontal'&&o.showValues?Math.max(28,fontSize*2.2):22),T=titleH+9,B=plotBottom-(o.showCategory?fontSize+18:12)-(o.axisX?fontSize+10:0);
    if(R>L+10&&B>T+10){
      c.font=fontSize+'px "'+o.font+'"';c.lineWidth=1;c.textBaseline='middle';
      if(o.kind==='horizontal'){
        const scale=v=>L+(v-min)/span*(R-L),zero=scale(0),step=(B-T)/n;
        c.font=Math.max(7,Math.min(fontSize,step*.6))+'px "'+o.font+'"';
        if(o.showGrid||o.showAxes)for(let i=0;i<=4;i++){const v=min+span*i/4,x=scale(v);if(o.showGrid){c.strokeStyle='#dce4ef';c.beginPath();c.moveTo(x,T);c.lineTo(x,B);c.stroke();}if(o.showAxes){c.fillStyle=o.color;c.textAlign='center';c.fillText(fmt(v),x,B+fontSize*.65+3,Math.max(1,(R-L)/4));}}
        if(o.showAxes){c.strokeStyle='#8090a4';c.beginPath();c.moveTo(zero,T);c.lineTo(zero,B);c.stroke();}
        rows.forEach(([label,v],i)=>{const y=T+(i+.5)*step,x=scale(v);c.fillStyle=o.color;c.textAlign='right';if(o.showCategory)c.fillText(label,L-7,y,Math.max(1,L-axisMargin-10));c.fillStyle=colors[i];c.fillRect(Math.min(x,zero),y-step*.29,Math.max(1,Math.abs(x-zero)),step*.58);if(o.showValues){c.fillStyle=o.color;c.textAlign=v>=0?'left':'right';c.fillText(fmt(v),x+(v>=0?4:-4),y,Math.max(1,fontSize*4));}});
      }else{
        const scale=v=>B-(v-min)/span*(B-T),zero=scale(0),step=(R-L)/n;
        for(let i=0;i<=4;i++){const v=min+span*i/4,y=scale(v);if(o.showGrid){c.strokeStyle='#dce4ef';c.beginPath();c.moveTo(L,y);c.lineTo(R,y);c.stroke();}if(o.showAxes){c.fillStyle=o.color;c.textAlign='right';c.fillText(fmt(Number(v.toFixed(3))),L-5,y,Math.max(1,L-10));}}
        if(o.showAxes){c.strokeStyle='#8090a4';c.beginPath();c.moveTo(L,zero);c.lineTo(R,zero);c.stroke();}
        if(o.kind==='line'||o.kind==='area'){
          const trace=()=>{c.beginPath();rows.forEach((r,i)=>{const x=L+(i+.5)*step,y=scale(r[1]);i?c.lineTo(x,y):c.moveTo(x,y);});};trace();
          if(o.kind==='area'){c.lineTo(L+(n-.5)*step,zero);c.lineTo(L+.5*step,zero);c.closePath();c.fillStyle=o.accent;c.globalAlpha=.22;c.fill();c.globalAlpha=1;trace();}
          c.strokeStyle=o.accent;c.lineWidth=o.lineWeight;c.lineJoin='round';c.stroke();
        }
        rows.forEach(([label,v],i)=>{const x=L+(i+.5)*step,y=scale(v);c.fillStyle=colors[i];if(o.kind==='bar')c.fillRect(x-step*.3,Math.min(y,zero),step*.6,Math.max(1,Math.abs(zero-y)));else if(o.markerSize>0){c.beginPath();c.arc(x,y,o.markerSize,0,Math.PI*2);c.fill();}c.fillStyle=o.color;c.textAlign='center';if(o.showCategory)c.fillText(label,x,B+fontSize*.65+5,Math.max(1,step-3));if(o.showValues)c.fillText(fmt(v),x,y+(v>=0?-fontSize*.75:fontSize*.75),Math.max(1,step-3));});
      }
      c.font='bold '+fontSize+'px "'+o.font+'"';c.fillStyle=o.color;c.textAlign='center';if(o.axisX)c.fillText(o.axisX,(L+R)/2,plotBottom-8,Math.max(1,R-L));
      if(o.axisY){c.save();c.translate(10,(T+B)/2);c.rotate(-Math.PI/2);c.fillText(o.axisY,0,0,Math.max(1,B-T));c.restore();}
    }
  }
  if(o.showLegend){
    c.font=fontSize+'px "'+o.font+'"';c.textAlign='left';c.textBaseline='middle';
    rows.forEach(([label,v],i)=>{
      let x,y,available;
      if(legendRight){const stride=Math.min(fontSize+8,(plotBottom-titleH-10)/n);x=plotW+5;y=titleH+7+i*stride+stride/2;available=w-x-17;}
      else{const col=i%legendCols,row=Math.floor(i/legendCols),cell=(w-20)/legendCols;x=10+col*cell;y=plotBottom+8+row*(fontSize+7)+fontSize/2;available=cell-17;if(y>h-5)return;}
      const swatch=Math.max(5,Math.min(11,fontSize*.8));c.fillStyle=colors[i];c.fillRect(x,y-swatch/2,swatch,swatch);c.fillStyle=o.color;c.fillText(label,x+swatch+5,y,Math.max(1,available));
    });
  }
  c.restore();
}
// The model keeps unrotated x,y,w,h plus an optional clockwise angle in degrees.
// All rendering, hit-testing, inline editing and controls share these transforms.
const clamp=(v,min,max)=>Math.max(min,Math.min(max,v));
function normAngle(v){return Number.isFinite(Number(v))?((Number(v)%360)+360)%360:0;}
function angleOf(o){return normAngle(o?.rotation??0);}
function radians(o){return angleOf(o)*Math.PI/180;}
function localToWorld(o,x,y){
  const a=radians(o),dx=x-o.w/2,dy=y-o.h/2,c=Math.cos(a),s=Math.sin(a);
  return {x:o.x+o.w/2+dx*c-dy*s,y:o.y+o.h/2+dx*s+dy*c};
}
function worldToLocal(o,p){
  const a=radians(o),dx=p.x-o.x-o.w/2,dy=p.y-o.y-o.h/2,c=Math.cos(a),s=Math.sin(a);
  return {x:o.w/2+dx*c+dy*s,y:o.h/2-dx*s+dy*c};
}
function objectTransform(c,o){c.translate(o.x+o.w/2,o.y+o.h/2);c.rotate(radians(o));c.translate(-o.w/2,-o.h/2);}
function selectionOutline(c,o){
  const scale=Math.max(.1,canvas.getBoundingClientRect().width/W);
  c.save();objectTransform(c,o);c.strokeStyle='#6874d5';c.lineWidth=2/scale;c.strokeRect(-3/scale,-3/scale,o.w+6/scale,o.h+6/scale);c.restore();
}
function syncSelectionControls(){
  const controls=$('selectionControls'),o=tool==='select'?getSelected():null;
  controls.hidden=!o;if(!o)return;
  const s=canvas.getBoundingClientRect().width/W,sw=W*s,sh=H*s;
  if(!(s>0))return;
  const toScreen=(x,y)=>{const p=localToWorld(o,x,y);return{x:p.x*s,y:p.y*s};};
  const touch=touchControls(),spacing=touch?47:35,margin=touch?24:19;
  const corner=toScreen(o.w,0),bottom=toScreen(o.w,o.h),rotCenter=toScreen(o.w/2,-(touch?35:27)/s);
  const safe=(p,m=margin)=>({x:clamp(p.x,m,Math.max(m,sw-m)),y:clamp(p.y,m,Math.max(m,sh-m))});
  const placed=[];
  function place(preferred,others=[]){
    const options=[preferred,...others];
    for(let radius of (touch?[46,69,92,115]:[36,55,73,92]))for(let i=0;i<8;i++){const angle=i*Math.PI/4;options.push({x:preferred.x+radius*Math.cos(angle),y:preferred.y+radius*Math.sin(angle)});}
    let best=safe(preferred),cost=Infinity;
    for(const candidate of options){const p=safe(candidate),penalty=placed.reduce((sum,q)=>sum+Math.max(0,spacing-Math.hypot(p.x-q.x,p.y-q.y))*100,0),distance=Math.hypot(p.x-preferred.x,p.y-preferred.y)+penalty;if(distance<cost){best=p;cost=distance;}}
    placed.push(best);return best;
  }
  const rot=place(rotCenter),close=place(corner),resize=place(bottom);
  const set=(id,p)=>{const e=$(id);e.style.left=p.x+'px';e.style.top=p.y+'px';};
  set('rotateHandle',rot);set('closeHandle',close);set('resizeHandle',resize);
  const dy=touch?46:34,dx=touch?62:51;const badgeCandidates=[{x:rot.x,y:rot.y-dy},{x:rot.x,y:rot.y+dy},{x:rot.x-dx,y:rot.y},{x:rot.x+dx,y:rot.y},{x:rot.x-dx,y:rot.y-dy},{x:rot.x+dx,y:rot.y-dy},{x:rot.x-dx,y:rot.y+dy},{x:rot.x+dx,y:rot.y+dy}];
  let badge=badgeCandidates[0],best=Infinity;
  for(const [i,q] of badgeCandidates.entries()){
    const p={x:clamp(q.x,touch?37:34,Math.max(touch?37:34,sw-(touch?37:34))),y:clamp(q.y,touch?21:17,Math.max(touch?21:17,sh-(touch?21:17)))};
    const collision=placed.reduce((sum,h)=>sum+((Math.abs(p.x-h.x)<(touch?59:49)&&Math.abs(p.y-h.y)<(touch?42:32))?100:0),0);
    const cost=collision+i+Math.hypot(q.x-p.x,q.y-p.y)*.25;if(cost<best){best=cost;badge=p;}
  }
  set('angleBadge',badge);
  const input=$('angleInput');if(document.activeElement!==input||handleDrag?.mode==='rotate')input.value=String(Math.round(angleOf(o))%360);
}
let handleDrag=null;
function startHandleDrag(e,mode){
  if(e.button!==0||handleDrag||gesture)return;
  e.preventDefault();e.stopPropagation();finishText();
  const o=getSelected();if(!o||tool!=='select')return;
  canvas.focus({preventScroll:true});const p=point(e),center={x:o.x+o.w/2,y:o.y+o.h/2};
  handleDrag={mode,pointer:e.pointerId,item:o,original:clone(o),start:p,center,lastAngle:Math.atan2(p.y-center.y,p.x-center.x)*180/Math.PI,accum:angleOf(o),changed:false};
  e.currentTarget.setPointerCapture(e.pointerId);
}
function moveHandleDrag(e){
  const g=handleDrag;if(!g||g.pointer!==e.pointerId)return;
  const p=point(e),dx=p.x-g.start.x,dy=p.y-g.start.y;
  if(!g.changed&&Math.hypot(dx,dy)<1.5)return;
  if(!g.changed){snapshot();g.changed=true;}
  const o=g.item,orig=g.original;
  if(g.mode==='rotate'){
    if(Math.hypot(p.x-g.center.x,p.y-g.center.y)>2){
      const a=Math.atan2(p.y-g.center.y,p.x-g.center.x)*180/Math.PI;
      const delta=((a-g.lastAngle+540)%360)-180;g.accum+=delta;g.lastAngle=a;
      const snapped=e.shiftKey?Math.round(g.accum/15)*15:Math.round(g.accum);o.rotation=normAngle(snapped);
    }
  }else{
    const a=radians(orig),cs=Math.cos(a),sn=Math.sin(a),localDX=dx*cs+dy*sn,localDY=-dx*sn+dy*cs;
    const minW=orig.type==='chart'?180:orig.type==='table'?80:orig.type==='text'?90:15,minH=orig.type==='chart'?120:orig.type==='table'?40:15;
    o.w=clamp(orig.w+localDX,minW,W*2);
    o.h=orig.type==='image'&&!e.shiftKey?o.w*orig.h/orig.w:clamp(orig.h+localDY,minH,H*2);
    if(['square','roundCircle'].includes(o.type))o.h=o.w;
    if(o.type==='text')fitTextHeight(o);
    // Keep the opposite, rotated top-left corner anchored while resizing.
    const anchor=localToWorld(orig,0,0),cx=anchor.x+o.w/2*cs-o.h/2*sn,cy=anchor.y+o.w/2*sn+o.h/2*cs;
    o.x=cx-o.w/2;o.y=cy-o.h/2;
  }
  render();
}
function finishHandleDrag(e){
  if(!handleDrag||handleDrag.pointer!==e.pointerId)return;const g=handleDrag;handleDrag=null;
  if(g.changed)changed();else render();
}
for(const [id,mode] of [['rotateHandle','rotate'],['resizeHandle','resize']]){
  const h=$(id);
  h.addEventListener('pointerdown',e=>startHandleDrag(e,mode));
  h.addEventListener('pointermove',moveHandleDrag);
  h.addEventListener('pointerup',finishHandleDrag);
  h.addEventListener('pointercancel',finishHandleDrag);
  h.addEventListener('lostpointercapture',finishHandleDrag);
}
$('closeHandle').addEventListener('click',e=>{e.stopPropagation();remove();});
function applyAngleInput(){
  finishText();const o=getSelected(),input=$('angleInput');if(!o)return;
  const raw=input.value.trim();if(!raw||!Number.isFinite(Number(raw))){input.value=String(Math.round(angleOf(o))%360);return;}
  const v=normAngle(Math.round(Number(raw)));input.value=String(v);
  if(v!==angleOf(o)){snapshot();o.rotation=v;changed();}
}
$('angleInput').addEventListener('change',applyAngleInput);
$('angleInput').addEventListener('focus',()=>{$('angleInput').select();});
$('angleInput').addEventListener('keydown',e=>{if(e.key==='Enter'){e.preventDefault();applyAngleInput();canvas.focus({preventScroll:true});}else if(e.key==='Escape'){e.preventDefault();$('angleInput').value=String(Math.round(angleOf(getSelected()))%360);canvas.focus({preventScroll:true});}});
function canFill(t){return ['pen','rect','circle','triangle',...extraShapes.filter(t=>t!=='doubleArrow')].includes(t);}
function fillPath(c,o){if(o.fillEnabled&&canFill(o.type)){c.fillStyle=o.fillColor||'#8cb6e9';c.fill();}}
function extraShape(c,o){const w=o.w,h=o.h,t=o.type; c.beginPath();
if(t==='roundedRect'){c.roundRect(0,0,w,h,Math.min(w,h)*.18);}
else if(t==='square'){c.rect(0,0,w,h);}
else if(t==='oval'||t==='roundCircle'){c.ellipse(w/2,h/2,w/2,h/2,0,0,Math.PI*2);}
else if(t==='doubleArrow'){const x=o.flipX?w:0,y=o.flipY?h:0,X=w-x,Y=h-y,a=Math.atan2(Y-y,X-x),l=Math.min(Math.hypot(w,h)*.4,Math.max(17,o.stroke*4));c.moveTo(x,y);c.lineTo(X,Y);for(const [px,py,d] of [[X,Y,a],[x,y,a+Math.PI]]){c.moveTo(px-l*Math.cos(d-.48),py-l*Math.sin(d-.48));c.lineTo(px,py);c.lineTo(px-l*Math.cos(d+.48),py-l*Math.sin(d+.48));}}
else if(t==='heart'){c.moveTo(w/2,h);c.bezierCurveTo(-w*.2,h*.45,0,-h*.2,w/2,h*.23);c.bezierCurveTo(w,-h*.2,w*1.2,h*.45,w/2,h);c.closePath();}
else {let pts=t==='rightTriangle'?[[0,0],[0,1],[1,1]]:t==='diamond'?[[.5,0],[1,.5],[.5,1],[0,.5]]:null;if(!pts){const n=t==='pentagon'?5:t==='hexagon'?6:10;pts=Array.from({length:n},(_,i)=>{const a=-Math.PI/2+i*2*Math.PI/n,r=t==='star'&&i%2?.22:.5;return [.5+r*Math.cos(a),.5+r*Math.sin(a)];});}pts.forEach(([x,y],i)=>{if(t==='rightTriangle'){if(o.flipX)x=1-x;if(o.flipY)y=1-y;}i?c.lineTo(x*w,y*h):c.moveTo(x*w,y*h);});c.closePath();}fillPath(c,o);c.stroke();}
function object(c,o,highlightsOnly=false,editingCell=null){c.save();objectTransform(c,o);c.strokeStyle=o.color||'#24334c';c.lineWidth=o.stroke||4;c.lineCap='round';c.lineJoin='round';if(o.type==='text')textObject(c,o,highlightsOnly);else if(o.type==='table')tableObject(c,o,editingCell);else if(o.type==='chart')chartObject(c,o);else if(o.type==='image'){const img=imageFor(o.src);if(ready(img))c.drawImage(img,0,0,o.w,o.h);}else if(extraShapes.includes(o.type))extraShape(c,o);else if(o.type==='rect'){c.beginPath();c.rect(0,0,o.w,o.h);fillPath(c,o);c.stroke();}else if(o.type==='circle'){c.beginPath();c.ellipse(o.w/2,o.h/2,Math.max(1,o.w/2),Math.max(1,o.h/2),0,0,Math.PI*2);fillPath(c,o);c.stroke();}else if(o.type==='triangle'||o.type==='check'){c.beginPath();if(o.type==='triangle'){c.moveTo(o.w/2,0);c.lineTo(o.w,o.h);c.lineTo(0,o.h);c.closePath();}else{c.moveTo(0,o.h*.52);c.lineTo(o.w*.34,o.h);c.lineTo(o.w,0);}fillPath(c,o);c.stroke();}else if(o.type==='line'||o.type==='arrow'){const x1=o.flipX?o.w:0,y1=o.flipY?o.h:0,x2=o.flipX?0:o.w,y2=o.flipY?0:o.h;c.beginPath();c.moveTo(x1,y1);c.lineTo(x2,y2);if(o.type==='arrow'){const a=Math.atan2(y2-y1,x2-x1),s=Math.max(17,o.stroke*4);c.moveTo(x2-s*Math.cos(a-.48),y2-s*Math.sin(a-.48));c.lineTo(x2,y2);c.lineTo(x2-s*Math.cos(a+.48),y2-s*Math.sin(a+.48));}c.stroke();}else if(o.type==='pen'||o.type==='highlight'){c.globalAlpha=o.type==='highlight'?.34:1;c.beginPath();o.points.forEach((p,i)=>{const x=p[0]*o.w,y=p[1]*o.h;i?c.lineTo(x,y):c.moveTo(x,y);});if(o.points.length===1)c.lineTo(o.points[0][0]*o.w+.1,o.points[0][1]*o.h+.1);if(o.points.length>=3)fillPath(c,o);c.stroke();}c.restore();}
function render(c=ctx,showSelection=true,board=state){
  c.clearRect(0,0,W,H);background(c,board);board.items.forEach(o=>object(c,o,showSelection&&textEdit?.item===o,showSelection&&cellEdit?.item===o?cellEdit:null));
  if(showSelection&&pending)object(c,pending);
  if(showSelection&&!textEdit&&tool==='select'){const o=getSelected();if(o)selectionOutline(c,o);}
  if(c===ctx&&showSelection){
    const group=activeBoardCells();
    if(group){const o=group.item,{nr,nc}=tableDims(o),cw=o.w/nc,rh=o.h/nr;c.save();objectTransform(c,o);c.strokeStyle='#167bd1';c.fillStyle='#167bd11c';c.lineWidth=2/Math.max(.1,canvas.getBoundingClientRect().width/W);for(const key of group.picked){const [r,k]=key.split(':').map(Number);if(r>=nr||k>=nc)continue;c.fillRect(k*cw,r*rh,cw,rh);c.strokeRect(k*cw+2,r*rh+2,Math.max(0,cw-4),Math.max(0,rh-4));}c.restore();}
    syncSelectionControls();
  }
}
function setTool(t){finishText();boardCellSelection=null;boardCellMode=false;boardCellCopyKind='cells';tool=t;if(t==='select')closeDrawingPanel();document.querySelectorAll('[data-tool]').forEach(b=>b.classList.toggle('active',b.dataset.tool===t));$('shapePicker').value=Array.from($('shapePicker').options).some(o=>o.value===t)?t:'';$('hint').textContent=hints[t]||'Drag to draw the selected shape.';canvas.style.cursor=t==='select'?'default':t==='eraser'?'cell':'crosshair';canvas.style.touchAction='none';if(t!=='select')selected=null;render();updateButtons();}
const tableEditHint='Click cells to select several, or drag across a range. Edit words to type.';
function select(o){boardCellSelection=null;boardCellMode=tool==='select'&&o?.type==='table';boardCellCopyKind='cells';selected=o?.id||null;if(tool==='select')$('hint').textContent=o?.type==='table'?tableEditHint:hints.select;if(o){for(const k of ['color','stroke','font','size','bold','italic','underline','strike','align'])if(o[k]!==undefined)style[k]=o[k];if(o.type==='highlight')style.highColor=o.color;if(canFill(o.type)){style.fillEnabled=!!o.fillEnabled;style.fillColor=o.fillColor||style.fillColor;}refreshStyle();}render();updateButtons();}
function refreshFill(){$('fillColor').value=style.fillColor;$('fillColor').disabled=false;$('fillToggle').classList.toggle('active',tool==='bucket');$('fillToggle').setAttribute('aria-pressed',String(tool==='bucket'));}
function refreshStyle(){refreshFill();for(const k of ['color','highColor','stroke','font','size','align'])$(k).value=style[k];refreshColorWells();$('strokeValue').value=style.stroke;for(const k of ['bold','italic','underline','strike'])$(k).classList.toggle('active',style[k]);}
function changeFill(k,v){style[k]=v;const o=getSelected();if(o&&canFill(o.type)){snapshot();o[k]=v;if(k==='fillEnabled'&&v)o.fillColor=style.fillColor;changed();}refreshFill();}

for(const event of ['input','change'])$('fillColor').addEventListener(event,()=>{style.fillColor=$('fillColor').value;});
function textPreviewTarget(){
  const target=listTarget();if(!target?.area)return null;
  const editing=target.cell?cellEdit:textEdit,base=target.cell?cellAppearance(target.o,target.cell.r,target.cell.c).color:target.o.color;
  return {...target,editing,base};
}
function validTextPreview(editing,value){
  const p=editing?.formatPreview;
  return p&&p.value===value&&p.start>=0&&p.end<=value.length&&p.end>p.start&&(p.color!==undefined||p.highlight!==undefined)?p:null;
}
function refreshSelectedTextPreview(){
  const bar=$('selectedTextPreview'),sample=$('selectedTextSample'),target=textPreviewTarget();
  if(!target){
    // Reserve the same preview row for the selected table, including between
    // cell edits. Removing/reinserting it moves the canvas under the pointer.
    const tableSelected=getSelected()?.type==='table'&&tool==='select';
    bar.hidden=!tableSelected;
    if(tableSelected){sample.textContent='Select words to preview';sample.style.backgroundColor='#fff';sample.style.color='#526177';$('previewCaption').textContent='Selected text';}
    return;
  }
  const {value,base,editing,textColors,marks}=target,p=validTextPreview(editing,value);
  $('clearTextHighlight').disabled=!canHighlightSelection();
  const [start,end]=p?[p.start,p.end]:target.range;
  // Reserve the preview row while editing so dragging a text selection
  // cannot move the board beneath the pointer on desktop or mobile.
  bar.hidden=false;
  const sampleBackground=target.cell?cellAppearance(target.o,target.cell.r,target.cell.c).fill:state.bg.type==='dark'?'#263744':state.bg.type==='color'?state.bg.color:'#ffffff';
  sample.style.backgroundColor=sampleBackground;
  if(start===end||!value.slice(start,end).trim()){
    sample.textContent='Select words to preview';sample.style.color=colorContrast(sampleBackground);
    $('previewCaption').textContent='Selected text';return;
  }
  const styles=previewFormatting(value,textColors,marks,base,p);
  const fragment=document.createDocumentFragment(),limit=Math.min(end,start+180);
  for(const run of formattedTextRuns(value,start,limit,styles.colors,styles.marks,base)){
    const span=document.createElement('span');span.style.color=run.color;
    if(run.highlight)span.style.backgroundColor=run.highlight;span.textContent=run.text;fragment.append(span);
  }
  if(end>limit)fragment.append(document.createTextNode('…'));
  sample.replaceChildren(fragment);bar.hidden=false;
  $('previewCaption').textContent=p?'Live preview':'Selected text';
}
function repaintTextPreview(){
  if(cellEdit)syncCellEditor();else if(textEdit)syncInlineText();
  refreshSelectedTextPreview();
}
function setTextPreview(channel,value){
  const target=textPreviewTarget();if(!target)return false;
  const {editing,area}=target;
  const range=(channel==='color'?editing.colorRange:editing.highlightRange)||target.range;
  const start=clamp(range[0],0,target.value.length),end=clamp(range[1],start,target.value.length);
  if(start===end)return false;
  const old=validTextPreview(editing,target.value);
  const p=old&&old.start===start&&old.end===end?{...old}:{value:target.value,start,end};
  p[channel]=value;editing.formatPreview=p;
  repaintTextPreview();return true;
}
function clearTextPreviewChannel(editing,channel){
  if(!editing?.formatPreview)return;
  delete editing.formatPreview[channel];
  if(editing.formatPreview.color===undefined&&editing.formatPreview.highlight===undefined)editing.formatPreview=null;
}
function cancelTextPreview(restoreSelection=false){
  const target=textPreviewTarget();if(!target)return;
  const p=validTextPreview(target.editing,target.value);
  target.editing.formatPreview=null;target.editing.colorRange=null;target.editing.highlightRange=null;
  if(restoreSelection&&p){target.area.focus({preventScroll:true});target.area.setSelectionRange(p.start,p.end);target.editing.range=[p.start,p.end];}
  repaintTextPreview();refreshStyle();
}
function invalidateTextPreview(editing,area){
  const p=editing?.formatPreview;if(!p)return;
  if(p.value!==area.value||p.start!==area.selectionStart||p.end!==area.selectionEnd){
    editing.formatPreview=null;editing.colorRange=null;editing.highlightRange=null;
    if(cellEdit===editing)syncCellEditor();else if(textEdit===editing)syncInlineText();
  }
}
function editForegroundColor(v){
  const target=listTarget();if(!target?.area)return false;
  const {o,cell,area,value}=target,editing=cell?cellEdit:textEdit;
  const preview=validTextPreview(editing,value);
  let [start,end]=preview?.color!==undefined?[preview.start,preview.end]:(editing.colorRange||target.range);editing.colorRange=null;clearTextPreviewChannel(editing,'color');
  start=clamp(start,0,value.length);end=clamp(end,start,value.length);
  const base=cell?cellAppearance(o,cell.r,cell.c).color:o.color;
  if(start===end){editing.typingColor=v;}
  else{
    editing.typingColor=null;
    // Keep the base color unchanged; selected words get their own override.
    const ranges=setMarkRange(target.textColors,value.length,start,end,v===base?null:v);
    if(cell){cellSnapshot();setCellStyle(o,cell.r,cell.c,{textColors:ranges});}
    else{snapshotTextEdit();o.textColors=ranges;}
  }
  style.color=v;
  if(cell)syncCellEditor();else syncInlineText();
  changed();refreshStyle();
  area.focus({preventScroll:true});area.setSelectionRange(start,end);
  if(cell)rememberCellRange();else rememberTextSelection();
  return true;
}
function styleChange(k,v){
  if(k==='color'&&editForegroundColor(v))return;
  if(k==='highColor'&&(textEdit||cellEdit||getSelected()?.type==='text')){
    style.highColor=v;
    if(canHighlightSelection())highlightWords(v);
    else {const editing=cellEdit||textEdit;if(editing){clearTextPreviewChannel(editing,'highlight');editing.highlightRange=null;repaintTextPreview();}}
    refreshStyle();return;
  }
  style[k]=v;const o=getSelected(),editing=textEdit?.item===o;if(cellEdit&&cellEdit.item===o&&['font','size','color','bold','italic','underline','strike','align'].includes(k)){cellSnapshot();setCellStyle(o,cellEdit.r,cellEdit.c,{[k]:v});syncCellEditor();changed();refreshStyle();return;}
  if(o?.type==='highlight'&&k==='highColor'){snapshot();o.color=v;changed();refreshStyle();return;}
  if(o&&(k in o||(o.type==='table'&&['font','align','bold','italic','underline','strike'].includes(k)))){if(editing)snapshotTextEdit();else snapshot();o[k]=v;if(k==='color'&&o.type==='text')o.textColors=[];if(o.type==='text'&&['font','size','bold','italic'].includes(k))fitTextHeight(o);if(editing)syncInlineText();changed();}
  refreshStyle();
}
// One compact picker per color channel. All swatches apply directly, including
// the current color, which can be reused even if the native input is unchanged.
let openColorPalette=null;
const colorPresets=['#24334c','#000000','#ffffff','#64748b','#dc2626','#ea580c','#eab308','#15803d','#0891b2','#2563eb','#7c3aed','#db2777'];
const highlightPresets=['#ffdb49','#fef08a','#fed7aa','#fca5a5','#f9a8d4','#d8b4fe','#bfdbfe','#67e8f9','#86efac','#bef264','#e2e8f0','#ffffff'];
function canHighlightSelection(){
  const target=textPreviewTarget();
  if(target){const p=validTextPreview(target.editing,target.value),range=p?[p.start,p.end]:target.editing.highlightRange||target.range;return range[1]>range[0];}
  const o=getSelected();return o?.type==='text'&&!!o.text;
}
function refreshColorWells(){
  for(const key of ['color','highColor']){
    const value=style[key],well=$(key+'Well');
    if(well)well.style.backgroundColor=value;
    const current=$(key+'Current');
    if(current){current.style.backgroundColor=value;current.dataset.color=value;current.title='Current color '+value;current.setAttribute('aria-label',current.title);}
  }
}
function closeColorPalettes(cancel=true){
  if(openColorPalette){
    const key=openColorPalette;openColorPalette=null;
    $(key+'Palette').hidden=true;$(key+'Menu').setAttribute('aria-expanded','false');
  }
  if(cancel&&(cellEdit||textEdit)?.formatPreview)cancelTextPreview(false);
}
function captureColorSelection(key){
  const editing=cellEdit||textEdit;if(!editing)return;
  const target=textPreviewTarget();if(!target)return;
  const prior=key==='color'?editing.colorRange:editing.highlightRange;
  const range=prior&&prior[1]>prior[0]&&target.range[0]===target.range[1]?prior.slice():target.range.slice();
  if(key==='color')editing.colorRange=range;else editing.highlightRange=range;
}
function positionColorPalette(key){
  const popup=$(key+'Palette'),button=$(key+'Menu');if(popup.hidden)return;
  // Adjust relative popup position so the palette stays within the viewport.
  popup.style.left='0px';popup.style.top='calc(100% + 5px)';popup.style.bottom='auto';
  const rect=popup.getBoundingClientRect(),trigger=button.getBoundingClientRect();
  const shift=Math.max(8-rect.left,Math.min(0,window.innerWidth-8-rect.right));
  popup.style.left=shift+'px';
  if(rect.bottom>window.innerHeight-8&&trigger.top>rect.height+12){popup.style.top='auto';popup.style.bottom='calc(100% + 5px)';}
}
function toggleColorPalette(key){
  const wasOpen=openColorPalette===key;closeColorPalettes(true);if(wasOpen)return;
  captureColorSelection(key);refreshColorWells();openColorPalette=key;
  $(key+'Palette').hidden=false;$(key+'Menu').setAttribute('aria-expanded','true');
  $('clearTextHighlight').disabled=!canHighlightSelection();positionColorPalette(key);
}
function choosePickerColor(key,value){
  // Read the captured range before hiding the menu; styleChange clears only
  // the matching preview channel and stores the chosen formatting.
  closeColorPalettes(false);styleChange(key,value);
}
function buildColorPalette(key,presets){
  const grid=$(key+'Choices'),current=document.createElement('button');current.type='button';current.id=key+'Current';current.className='palette-swatch current-swatch';grid.append(current);
  for(const value of presets){
    const swatch=document.createElement('button');swatch.type='button';swatch.className='palette-swatch';swatch.dataset.color=value;swatch.style.backgroundColor=value;swatch.title=value;swatch.setAttribute('aria-label','Choose '+value);grid.append(swatch);
  }
  for(const swatch of grid.querySelectorAll('button')){
    swatch.addEventListener('pointerdown',e=>{if((textEdit||cellEdit)&&e.pointerType==='mouse')e.preventDefault();});
    swatch.addEventListener('pointerenter',e=>{if(e.pointerType!=='touch')setTextPreview(key==='color'?'color':'highlight',swatch.dataset.color);});
    swatch.addEventListener('focus',()=>setTextPreview(key==='color'?'color':'highlight',swatch.dataset.color));
    swatch.addEventListener('click',()=>choosePickerColor(key,swatch.dataset.color));
  }
  $(key+'Menu').onclick=()=>toggleColorPalette(key);
  $(key).addEventListener('input',e=>setTextPreview(key==='color'?'color':'highlight',e.target.value));
  $(key).addEventListener('change',e=>choosePickerColor(key,e.target.value));
}
buildColorPalette('color',colorPresets);buildColorPalette('highColor',highlightPresets);
refreshColorWells();
$('clearTextHighlight').onclick=()=>{
  if(!canHighlightSelection())return;
  closeColorPalettes(false);highlightWords(null);refreshStyle();
};
document.addEventListener('pointerdown',e=>{
  if(openColorPalette&&!$(openColorPalette+'Control').contains(e.target))closeColorPalettes(true);
},true);
document.addEventListener('keydown',e=>{
  if(e.key==='Escape'&&openColorPalette){const key=openColorPalette;e.preventDefault();e.stopPropagation();closeColorPalettes(true);if(cellEdit)$('tableCellInput').focus({preventScroll:true});else if(textEdit)$('inlineText').focus({preventScroll:true});else $(key+'Menu').focus({preventScroll:true});}
},true);
window.addEventListener('resize',()=>{if(openColorPalette)positionColorPalette(openColorPalette);});
for(const k of ['font','size','stroke','align'])$(k).addEventListener('change',()=>styleChange(k,k==='size'||k==='stroke'?Math.min(k==='size'?160:40,Math.max(k==='size'?10:1,Number($(k).value)||style[k])):$(k).value));
$('stroke').addEventListener('input',()=>{$('strokeValue').value=$('stroke').value;});
for(const k of ['bold','italic','underline','strike'])$(k).onclick=()=>styleChange(k,!style[k]);
document.querySelectorAll('[data-tool]').forEach(b=>b.onclick=()=>setTool(b.dataset.tool));
$('shapePicker').addEventListener('change',()=>{setTool($('shapePicker').value||'select');if(compactScreen())setMobileTools(false);});
function point(e){const r=canvas.getBoundingClientRect();return {x:(e.clientX-r.left)*W/r.width,y:(e.clientY-r.top)*H/r.height};}
function segmentDistance(px,py,ax,ay,bx,by){const dx=bx-ax,dy=by-ay,l=dx*dx+dy*dy,t=l?Math.max(0,Math.min(1,((px-ax)*dx+(py-ay)*dy)/l)):0;return Math.hypot(px-ax-t*dx,py-ay-t*dy);}
function hit(p,precise=false){return [...state.items].reverse().find(o=>{
  const pad=Math.max(14,(o.stroke||0)/2+6),local=worldToLocal(o,p),x=local.x,y=local.y;
  if(x < -pad||x>o.w+pad||y < -pad||y>o.h+pad)return false;
  if(!precise)return true;
  if(o.type==='pen'||o.type==='highlight'){const pts=o.points;if(pts.length===1)return Math.hypot(x-pts[0][0]*o.w,y-pts[0][1]*o.h)<=pad;return pts.slice(1).some((b,i)=>segmentDistance(x,y,pts[i][0]*o.w,pts[i][1]*o.h,b[0]*o.w,b[1]*o.h)<=pad);}
  if(o.type==='line'||o.type==='arrow'||o.type==='doubleArrow')return segmentDistance(x,y,o.flipX?o.w:0,o.flipY?o.h:0,o.flipX?0:o.w,o.flipY?0:o.h)<=pad;
  if(o.type==='rect')return Math.min(Math.abs(x),Math.abs(x-o.w),Math.abs(y),Math.abs(y-o.h))<=pad;
  if(o.type==='circle')return Math.abs(Math.hypot((x-o.w/2)/Math.max(1,o.w/2),(y-o.h/2)/Math.max(1,o.h/2))-1)*Math.min(o.w,o.h)/2<=pad;
  return true;
});}
function strokeObj(points){let x=Infinity,y=Infinity,maxX=-Infinity,maxY=-Infinity;for(const p of points){x=Math.min(x,p.x);y=Math.min(y,p.y);maxX=Math.max(maxX,p.x);maxY=Math.max(maxY,p.y);}let w=Math.max(1,maxX-x),h=Math.max(1,maxY-y);return {type:tool,id:id(),x,y,w,h,color:tool==='highlight'?style.highColor:style.color,stroke:tool==='highlight'?Math.max(14,style.stroke*3):style.stroke,fillEnabled:false,fillColor:style.fillColor,points:points.map(p=>[(p.x-x)/w,(p.y-y)/h])};}
function shape(a,b){if(['square','roundCircle'].includes(tool)){const d=Math.max(Math.abs(b.x-a.x),Math.abs(b.y-a.y));b={x:a.x+(b.x<a.x?-d:d),y:a.y+(b.y<a.y?-d:d)};}return {id:id(),type:tool,x:Math.min(a.x,b.x),y:Math.min(a.y,b.y),w:Math.max(1,Math.abs(a.x-b.x)),h:Math.max(1,Math.abs(a.y-b.y)),flipX:b.x<a.x,flipY:b.y<a.y,color:style.color,stroke:style.stroke,fillEnabled:false,fillColor:style.fillColor};}
function erase(p){const o=hit(p,true);if(o){if(!gesture.changed){snapshot();gesture.changed=true;}state.items=state.items.filter(v=>v.id!==o.id);render();}}
function capturePointer(e){try{canvas.setPointerCapture(e.pointerId);}catch{}}
function cancelCanvasGesture(){
  if(!gesture){pending=null;return;}
  const g=gesture;gesture=null;pending=null;
  if(g.mode==='cell-select'){boardCellSelection={item:g.obj,anchor:g.startCell,picked:new Set(g.initialPicked)};render();updateButtons();return;}
  if(g.changed&&g.beforeUndo){
    const old=undoStack.at(-1);if(old)state=old;
    undoStack=g.beforeUndo;redoStack=g.beforeRedo;selected=g.beforeSelected;changed();
  }else{selected=g.beforeSelected??null;render();updateButtons();}
}
function twoTouchGeometry(){const pts=[...touchPoints.values()];if(pts.length<2)return null;return {x:(pts[0].x+pts[1].x)/2,y:(pts[0].y+pts[1].y)/2,distance:Math.max(1,Math.hypot(pts[0].x-pts[1].x,pts[0].y-pts[1].y))};}
function touchDown(e){
  if(e.pointerType!=='touch')return false;
  touchPoints.set(e.pointerId,{x:e.clientX,y:e.clientY});capturePointer(e);
  if(touchPoints.size>=2){
    e.preventDefault();
    if(!touchView){
      cancelCanvasGesture();
      const g=twoTouchGeometry(),anchor=point({clientX:g.x,clientY:g.y});
      touchView={zoom,distance:g.distance,anchor};touchBlocked=true;
    }
    return true;
  }
  return touchBlocked;
}
function touchMove(e){
  if(e.pointerType!=='touch'||!touchPoints.has(e.pointerId))return false;
  touchPoints.set(e.pointerId,{x:e.clientX,y:e.clientY});
  if(!touchBlocked)return false;
  e.preventDefault();
  const g=twoTouchGeometry();if(touchView&&g){const view=touchView;setBoardZoom(view.zoom*g.distance/view.distance,view.anchor,g.x,g.y);}
  return true;
}
function touchEnd(e){
  if(e.pointerType!=='touch')return false;
  const blocked=touchBlocked;touchPoints.delete(e.pointerId);
  if(touchPoints.size===0){touchView=null;touchBlocked=false;}
  else if(touchPoints.size<2)touchView=null;
  return blocked;
}
// Freehand paths use normalized coordinates; test their actual polygon directly.
function freehandContains(o,local){
 const pts=(o.points||[]).map(p=>[p[0]*o.w,p[1]*o.h]);
 if(pts.length<3)return false;
 let winding=0;
 for(let i=0;i<pts.length;i++){
  const [ax,ay]=pts[i], [bx,by]=pts[(i+1)%pts.length];
  const cross=(bx-ax)*(local.y-ay)-(local.x-ax)*(by-ay);
  if(ay<=local.y&&by>local.y&&cross>0)winding++;
  if(ay>local.y&&by<=local.y&&cross<0)winding--;
 }
 return winding!==0;
}
function bucketFill(p){
 const c=document.createElement('canvas').getContext('2d');
 const color=$('fillColor').value;style.fillColor=color;
 for(const o of [...state.items].reverse()){
  if(!canFill(o.type))continue;
  const local=worldToLocal(o,p);
  if(local.x<0||local.y<0||local.x>o.w||local.y>o.h)continue;
  if(o.type==='pen'){
   if(!freehandContains(o,local))continue;
  }else{
   c.setTransform(1,0,0,1,0,0);c.beginPath();
   object(c,{...o,x:0,y:0,rotation:0,fillEnabled:true,fillColor:color});
   if(!c.isPointInPath(local.x,local.y))continue;
  }
  if(o.fillEnabled&&o.fillColor===color)return;
  snapshot();o.fillEnabled=true;o.fillColor=color;changed();status('Drawing filled — outline and fill stay together.');return;
 }
 status('Tap inside a drawing or shape.');
}
canvas.addEventListener('pointerdown',e=>{
  if(touchDown(e)||gesture||handleDrag||e.button!==0)return;
  const p=point(e),found=tool==='select'?hit(p):null;
  if(found?.type==='table'&&((boardCellMode&&found===getSelected())||e.shiftKey||e.ctrlKey||e.metaKey)){
    const cell=tableCellAt(found,p);if(cell){e.preventDefault();if(boardCellMode&&found===getSelected()&&!e.shiftKey&&!e.ctrlKey&&!e.metaKey)startBoardCellGesture(found,cell,e,p);else pickBoardCell(found,cell,e);return;}
  }
  const keepCell=!!cellEdit&&found===cellEdit.item;
  if(!keepCell)finishText();
  e.preventDefault();
  if(!keepCell)canvas.focus({preventScroll:true});
  if(tool==='bucket'){bucketFill(p);return;}
  capturePointer(e);
  gesture={start:p,pointer:e.pointerId,changed:false,beforeSelected:selected,beforeUndo:undoStack.slice(),beforeRedo:redoStack.slice(),keepCell};
  if(tool==='select'){
    const wasSelected=found?.id===selected;
    if(!keepCell)select(found);
    if(found){gesture.wasSelected=wasSelected;gesture.mode='move';gesture.obj=found;gesture.original=clone(found);}
  }else if(tool==='eraser')erase(p);
  else if(tool==='pen'||tool==='highlight'){gesture.points=[p];pending=strokeObj(gesture.points);render();}
  else{pending=shape(p,p);render();}
});
canvas.addEventListener('pointermove',e=>{if(touchMove(e)||!gesture||gesture.pointer!==e.pointerId)return;const p=point(e),g=gesture;if(g.mode==='cell-select'){moveBoardCellGesture(g,p);return;}const dx=p.x-g.start.x,dy=p.y-g.start.y;if(tool==='select'&&g.obj){if(!g.changed&&Math.hypot(dx,dy)<2)return;if(!g.changed){if(g.keepCell){finishCellEdit();g.keepCell=false;}snapshot();g.changed=true;}if(g.mode==='move'){g.obj.x=Math.max(-g.obj.w+25,Math.min(W-25,g.original.x+dx));g.obj.y=Math.max(-g.obj.h+25,Math.min(H-25,g.original.y+dy));}else{const minW=g.obj.type==='chart'?180:g.obj.type==='table'?80:15,minH=g.obj.type==='chart'?120:g.obj.type==='table'?40:15;g.obj.w=Math.max(minW,g.original.w+dx);g.obj.h=g.obj.type==='image'&&!e.shiftKey?g.obj.w*g.original.h/g.original.w:Math.max(minH,g.original.h+dy);if(g.obj.type==='text')fitTextHeight(g.obj);}render();}else if(tool==='eraser')erase(p);else if(g.points){g.points.push(p);pending=strokeObj(g.points);render();}else{pending=shape(g.start,p);render();}});
function finish(e){if(touchEnd(e)||!gesture||gesture.pointer!==e.pointerId)return;if(e.type==='pointercancel'){cancelCanvasGesture();return;}const g=gesture;if(g.mode==='cell-select'){moveBoardCellGesture(g,point(e));gesture=null;return;}/* A tap or short stroke is ink in drawing mode, never object selection. */if(pending&&g.points){g.points.push(point(e));pending=strokeObj(g.points);}else if(pending){pending=shape(g.start,point(e));}if(pending){snapshot();state.items.push(pending);pending=null;gesture.changed=true;}if(gesture.changed)changed();gesture=null;render();if(!g.changed&&g.wasSelected&&g.obj&&tool==='select'){if(g.obj.type==='table'){const cell=tableCellAt(g.obj,point(e));if(cell)beginCellEdit(g.obj,cell.r,cell.c);}else if(e.pointerType==='touch'&&g.obj.type==='text')editText(g.obj);}}
canvas.addEventListener('pointerup',finish);canvas.addEventListener('pointercancel',finish);canvas.addEventListener('lostpointercapture',e=>{const blocked=touchEnd(e);if(!blocked&&gesture?.pointer===e.pointerId)cancelCanvasGesture();});canvas.addEventListener('dblclick',e=>{if(tool!=='select'||cellEdit||textEdit)return;const o=getSelected();if(o?.type==='table'){const cell=tableCellAt(o,point(e));if(cell)beginCellEdit(o,cell.r,cell.c);}else editSelected();});
function add(o){finishText();snapshot();cleanEmptyListsInObject(o);state.items.push(o);setTool('select');select(o);changed();}
function base(type,w,h){return {type,id:id(),x:Math.max(30,(W-w)/2),y:Math.max(30,(H-h)/2),w,h};}
function remove(){finishText();if(!getSelected())return;snapshot();state.items=state.items.filter(o=>o.id!==selected);selected=null;changed();}
$('delete').onclick=remove;$('undo').onclick=undo;$('redo').onclick=redo;
$('duplicate').onclick=()=>{const o=getSelected();if(o)add({...clone(o),id:id(),x:o.x+22,y:o.y+22});};
let layerMenuSignature='';
function updateLayerToolbar(o){
 const bar=$('layerToolbar'),picker=$('layerPicker');bar.hidden=tool!=='select'||!state.items.length;
 if(bar.hidden)return;
 const entries=state.items.slice().reverse().map((v,i)=>[(v.type==='text'?'Text: '+(v.text||'').slice(0,28):v.type==='pen'?'Drawing':v.type==='highlight'?'Annotation':v.type)+' · '+(state.items.length-i),v.id]);
 const signature=JSON.stringify(entries);
 if(signature!==layerMenuSignature){
   layerMenuSignature=signature;
   picker.replaceChildren(new Option('Choose an item…',''),...entries.map(([label,value])=>new Option(label,value)));
 }
 picker.value=o?.id||'';
 const hasText=state.items.some(v=>v.type==='text'&&v!==o);
 for(const k of ['frontText','behindText'])$(k).disabled=!o||o.type==='text'||!hasText;
 for(const k of ['layerFront','layerBack'])$(k).disabled=!o;
}
function reorderLayer(mode){
 finishText();const o=getSelected();if(!o)return;
 const items=state.items.filter(v=>v.id!==o.id);let at;
 if(mode==='front')at=items.length;else if(mode==='back')at=0;
 else {const textIndices=items.map((v,i)=>v.type==='text'?i:-1).filter(i=>i>=0);if(!textIndices.length)return;at=mode==='frontText'?textIndices.at(-1)+1:textIndices[0];}
 if(at===state.items.indexOf(o))return;
 snapshot();items.splice(at,0,o);state.items=items;changed();
}
$('layerPicker').onchange=()=>{const id=$('layerPicker').value;setTool('select');select(state.items.find(v=>v.id===id));canvas.focus({preventScroll:true});};
for(const [k,mode] of Object.entries({front:'front',back:'back',layerFront:'front',layerBack:'back',frontText:'frontText',behindText:'behindText'}))$(k).onclick=()=>reorderLayer(mode);
$('clear').onclick=()=>{if(state.items.length&&confirm('Clear the drawings, text, images, tables and charts on page '+(activePage+1)+' only? Other pages will stay unchanged.')){snapshot();state.items=[];selected=null;changed();}};
$('newBoard').onclick=newPage;$('deleteBoard').onclick=deletePage;$('prevBoard').onclick=()=>showPage(activePage-1);$('nextBoard').onclick=()=>showPage(activePage+1);$('pagePicker').onchange=()=>{showPage(Number($('pagePicker').value));canvas.focus({preventScroll:true});};
$('boardTitle').onchange=()=>{snapshot();state.title=$('boardTitle').value.trim()||'My whiteboard';$('boardTitle').value=state.title;changed();};
document.querySelectorAll('[data-bg]').forEach(b=>b.onclick=()=>{snapshot();state.bg={type:b.dataset.bg};changed();});
$('backgroundColor').onchange=()=>{snapshot();state.bg={type:'color',color:$('backgroundColor').value};changed();};
function fileData(file){return new Promise((resolve,reject)=>{const reader=new FileReader();reader.onload=()=>resolve(reader.result);reader.onerror=reject;reader.readAsDataURL(file);});}
async function insertImage(file,isBg=false){
  if(!file)return;const target=pageEntries[activePage];
  try{
    const data=await fileData(file),img=new Image();img.src=data;await img.decode();
    if(!pageEntries.includes(target)){status('The original project was closed before the image finished loading');return;}
    const scale=Math.min(1,650/img.naturalWidth,480/img.naturalHeight),item={...base('image',Math.max(1,img.naturalWidth*scale),Math.max(1,img.naturalHeight*scale)),src:data};
    if(target===pageEntries[activePage]){if(isBg){snapshot();state.bg={type:'image',src:data};changed();}else add(item);}
    else{target.undo.push(clone(target.board));if(target.undo.length>40)target.undo.shift();target.redo=[];if(isBg)target.board.bg={type:'image',src:data};else target.board.items.push(item);persist();}
  }catch(e){alert('Could not open this image. Try a PNG, JPEG or WebP.');}
}

$('addImage').onclick=()=>$('imageFile').click();$('uploadBackground').onclick=()=>$('bgFile').click();$('imageFile').onchange=e=>{insertImage(e.target.files[0]);e.target.value='';};$('bgFile').onchange=e=>{insertImage(e.target.files[0],true);e.target.value='';};
// Shared object and table-cell clipboard. Native copy/paste events retain
// the rich editable data and also provide plain text for other applications.
const OBJECT_CLIPBOARD_MIME='application/x-whiteboard-studio-object+json';
const TABLE_CLIPBOARD_MIME='application/x-whiteboard-studio-table+json';
const CELL_CLIPBOARD_MIME='application/x-whiteboard-studio-cells+json';
const OBJECT_NAMES={text:'Text',image:'Image',table:'Table',chart:'Chart',pen:'Drawing',highlight:'Highlight',rect:'Rectangle',circle:'Circle',triangle:'Triangle',check:'Check mark',line:'Line',arrow:'Arrow'};
function tableClipboardText(table){return table.rows.map(row=>row.join('\t')).join('\n');}
function objectClipboardText(o){
  if(o.type==='table')return tableClipboardText(o);
  if(o.type==='text')return o.text;
  return 'Whiteboard Studio — '+(OBJECT_NAMES[o.type]||'Object')+' ['+o.id+']';
}
function cellsClipboardText(block){return block.map(row=>row.map(cell=>cell?.text??'').join('\t')).join('\n');}
function clipboardPlain(payload){return payload.kind==='words'?payload.value:payload.kind==='cells'?cellsClipboardText(payload.value):objectClipboardText(payload.value);}
function clipboardText(value){return String(value??'').replace(/\r\n/g,'\n');}
function rememberCopiedObject(o){
  objectClipboard=clone(o);latestClipboard={kind:'object',value:objectClipboard};
  if(o.type==='table')tableClipboard=clone(o);
  updateButtons();status((OBJECT_NAMES[o.type]||'Object')+' copied');
  return objectClipboard;
}
function copyBoardItem(){const o=getSelected();return o?rememberCopiedObject(o):null;}
function copyTable(){return getSelected()?.type==='table'?copyBoardItem():null;}
function pasteBoardItem(source=objectClipboard){
  if(!source)return false;
  const t=clone(source),maxX=Math.max(20,W-t.w-20),maxY=Math.max(20,H-t.h-20);
  const x=clamp(t.x+24>maxX?t.x-24:t.x+24,20,maxX),y=clamp(t.y+24>maxY?t.y-24:t.y+24,20,maxY);
  add({...t,id:id(),x,y});status((OBJECT_NAMES[t.type]||'Object')+' pasted');return true;
}
function pasteTable(table=tableClipboard){return table?.type==='table'?pasteBoardItem(table):false;}
function activeBoardCells(){const group=boardCellSelection;return group?.picked.size&&tool==='select'&&getSelected()===group.item?group:null;}
function addCellRange(initial,a,b){
  const picked=new Set(initial);
  for(let r=Math.min(a.r,b.r);r<=Math.max(a.r,b.r);r++)for(let c=Math.min(a.c,b.c);c<=Math.max(a.c,b.c);c++)picked.add(cellKey(r,c));
  return picked;
}
function refreshBoardCellTools(o=getSelected()){
  const show=o?.type==='table'&&tool==='select',group=activeBoardCells(),hasCell=!!group||!!cellEdit&&cellEdit.item===o;
  $('tableCellTools').hidden=!show;
  const mode=$('selectCellsMode'),edit=$('editCellsMode');
  mode.classList.toggle('active',show&&boardCellMode);mode.setAttribute('aria-pressed',String(show&&boardCellMode));
  edit.classList.toggle('active',show&&!boardCellMode);edit.setAttribute('aria-pressed',String(show&&!boardCellMode));
  const n=group?.picked.size||0;
  $('boardCellCount').textContent=n+' selected';$('clearCellSelection').disabled=!n;
  for(const [id,kind] of [['copyCellWords','words'],['copySelectedCells','cells']]){
    const button=$(id);button.disabled=!show||!hasCell;
    button.classList.toggle('active',show&&hasCell&&boardCellCopyKind===kind);
  }
}
function setBoardCellMode(enabled){
  const o=getSelected();if(o?.type!=='table'||tool!=='select')return;
  if(boardCellMode===enabled)return;
  if(!enabled){boardCellMode=false;boardCellSelection=null;status('Cell typing mode');}
  else{finishText();boardCellMode=true;boardCellSelection={item:o,anchor:{r:0,c:0},picked:new Set()};boardCellCopyKind='cells';status('Click or drag across multiple cells');}
  canvas.focus({preventScroll:true});render();updateButtons();
}
function toggleBoardCellMode(){setBoardCellMode(!boardCellMode);}
function clearBoardCellSelection(){
  const o=getSelected();if(o?.type!=='table')return;
  boardCellSelection={item:o,anchor:{r:0,c:0},picked:new Set()};
  canvas.focus({preventScroll:true});render();updateButtons();status('Selection cleared');
}
function startBoardCellGesture(o,cell,e,p){
  const old=boardCellSelection?.item===o?boardCellSelection:null;
  gesture={mode:'cell-select',pointer:e.pointerId,obj:o,start:p,startCell:cell,endCell:cell,initialPicked:new Set(old?.picked||[]),dragged:false};
  capturePointer(e);toggleBoardCell(o,cell);
}
function moveBoardCellGesture(g,p){
  const q=worldToLocal(g.obj,p),d=tableDims(g.obj);
  const cell={r:clamp(Math.floor(q.y/g.obj.h*d.nr),0,d.nr-1),c:clamp(Math.floor(q.x/g.obj.w*d.nc),0,d.nc-1)};
  if(cell.r===g.endCell.r&&cell.c===g.endCell.c)return;
  g.dragged=true;g.endCell=cell;
  const picked=addCellRange(g.initialPicked,g.startCell,cell);
  boardCellSelection={item:g.obj,anchor:cell,picked};lastTableCell={id:g.obj.id,...cell};
  render();updateButtons();status(picked.size+' cells selected');
}
function toggleBoardCell(o,cell){
  const old=boardCellSelection?.item===o?boardCellSelection:null;
  const picked=new Set(old?.picked||[]),key=cellKey(cell.r,cell.c);
  picked.has(key)?picked.delete(key):picked.add(key);
  boardCellSelection={item:o,anchor:cell,picked};lastTableCell={id:o.id,...cell};
  canvas.focus({preventScroll:true});render();updateButtons();
  status(picked.size+' cell'+(picked.size===1?'':'s')+' selected');
}
function pickBoardCell(o,cell,e){
  const old=activeBoardCells(),prior=old?.item===o?old:null,current=cellEdit?.item===o?{r:cellEdit.r,c:cellEdit.c}:null;
  const previous=lastTableCell?.id===o.id?{r:lastTableCell.r,c:lastTableCell.c}:null;
  const source=prior?.anchor||current||previous||cell,d=tableDims(o);
  const origin={r:clamp(source.r,0,d.nr-1),c:clamp(source.c,0,d.nc-1)};
  const picked=new Set(prior?.picked||[cellKey(origin.r,origin.c)]),key=cellKey(cell.r,cell.c);
  if(e.shiftKey){picked.clear();for(let r=Math.min(origin.r,cell.r);r<=Math.max(origin.r,cell.r);r++)for(let c=Math.min(origin.c,cell.c);c<=Math.max(origin.c,cell.c);c++)picked.add(cellKey(r,c));}
  else if(picked.has(key)&&picked.size>1)picked.delete(key);else picked.add(key);
  finishText();if(getSelected()!==o)select(o);
  boardCellMode=true;boardCellSelection={item:o,anchor:e.shiftKey?origin:cell,picked};lastTableCell={id:o.id,...cell};
  canvas.focus({preventScroll:true});render();updateButtons();status(picked.size+' cell'+(picked.size===1?'':'s')+' selected');
}
function cellSelectionBlock(o,keys){
  const {nr,nc}=tableDims(o),points=[...keys].map(k=>k.split(':').map(Number)).filter(([r,c])=>Number.isInteger(r)&&Number.isInteger(c)&&r>=0&&c>=0&&r<nr&&c<nc);
  if(!points.length)return null;
  const minR=Math.min(...points.map(p=>p[0])),maxR=Math.max(...points.map(p=>p[0])),minC=Math.min(...points.map(p=>p[1])),maxC=Math.max(...points.map(p=>p[1]));
  return Array.from({length:maxR-minR+1},(_,i)=>Array.from({length:maxC-minC+1},(_,j)=>{
    const r=minR+i,c=minC+j;if(!keys.has(cellKey(r,c)))return null;
    // Capture effective formatting, including inherited header/banded colors.
    const style=clone(cellAppearance(o,r,c)),edges={top:clone(getEdge(o,'h',r,c)),bottom:clone(getEdge(o,'h',r+1,c)),left:clone(getEdge(o,'v',r,c)),right:clone(getEdge(o,'v',r,c+1))};
    return {text:o.rows[r]?.[c]??'',style,edges};
  }));
}
function validCellBlock(b){return Array.isArray(b)&&b.length>0&&b.length<=30&&b.every(row=>Array.isArray(row)&&row.length>0&&row.length<=20&&row.every(v=>v===null||v&&typeof v.text==='string'&&v.style&&typeof v.style==='object'&&!Array.isArray(v.style)))&&b.some(row=>row.some(Boolean));}
function rememberCopiedCells(block){
  if(!validCellBlock(block))return null;
  cellClipboard=clone(block);latestClipboard={kind:'cells',value:cellClipboard};updateButtons();
  status(block.flat().filter(Boolean).length+' cell(s) copied');return latestClipboard;
}
function cellBlockFromTable(o){return cellSelectionBlock(o,new Set(allCells(o).map(({r,c})=>cellKey(r,c))));}
function wordsFromCells(o,keys){
  const {nr,nc}=tableDims(o),words=[];
  for(let r=0;r<nr;r++)for(let c=0;c<nc;c++)if(keys.has(cellKey(r,c)))words.push(o.rows[r]?.[c]??'');
  return words.join('\n');
}
function rememberCopiedWords(value){
  latestClipboard={kind:'words',value:String(value??'')};updateButtons();status('Words copied (text only)');return latestClipboard;
}
function copyCellsOrWords(o,keys,kind,area=null){
  if(!keys.size)return null;
  if(kind==='words'){
    const selectedText=area&&keys.size===1&&area.selectionStart!==area.selectionEnd?area.value.slice(area.selectionStart,area.selectionEnd):null;
    return rememberCopiedWords(selectedText??wordsFromCells(o,keys));
  }
  return rememberCopiedCells(cellSelectionBlock(o,keys));
}
function copyBoardCellsAs(kind){
  const group=activeBoardCells();boardCellCopyKind=kind;
  if(group)return copyCellsOrWords(group.item,group.picked,kind);
  if(cellEdit)return copyCellsOrWords(cellEdit.item,new Set([cellKey(cellEdit.r,cellEdit.c)]),kind,$('tableCellInput'));
  return null;
}
function copyCurrentSelection(){
  const group=activeBoardCells();if(group)return copyCellsOrWords(group.item,group.picked,boardCellCopyKind);
  return copyBoardItem()?latestClipboard:null;
}
let clipboardCopySerial=0;
function writeNativeClipboard(e,payload){
  if(!payload||!e.clipboardData)return false;
  const data=e.clipboardData;
  try{data.setData('text/plain',clipboardPlain(payload));}catch{}
  if(payload.kind!=='words')try{data.setData(payload.kind==='cells'?CELL_CLIPBOARD_MIME:OBJECT_CLIPBOARD_MIME,JSON.stringify(payload.value));}catch{}
  if(payload.kind==='object'&&payload.value.type==='table')try{data.setData(TABLE_CLIPBOARD_MIME,JSON.stringify(payload.value));}catch{}
  clipboardCopySerial++;e.preventDefault();return true;
}
function writeClipboardButton(payload){
  if(!payload)return;try{navigator.clipboard?.writeText(clipboardPlain(payload)).catch(()=>{});}catch{}
}
// Some browsers omit a native copy event when the canvas, rather than
// selectable HTML text, has focus. Prepare the in-app data on the keyboard
// shortcut and write the system clipboard only if the native event did not run.
function fallbackCopyShortcut(payload){
  if(!payload)return;
  const before=clipboardCopySerial;
  setTimeout(()=>{if(before===clipboardCopySerial)writeClipboardButton(payload);},0);
}
function clipboardImage(data){
  if(!data)return null;
  return [...(data.items||[])].find(i=>i.kind==='file'&&i.type.startsWith('image/'))?.getAsFile()||[...(data.files||[])].find(f=>f.type.startsWith('image/'))||null;
}
function richClipboard(data){
  if(!data)return latestClipboard;
  try{
    const cells=data.getData(CELL_CLIPBOARD_MIME);
    if(cells){const block=JSON.parse(cells);if(validCellBlock(block))return {kind:'cells',value:block};}
  }catch{}
  try{
    const raw=data.getData(OBJECT_CLIPBOARD_MIME)||data.getData(TABLE_CLIPBOARD_MIME);
    if(raw){const o=JSON.parse(raw);if(o&&validProject({title:'Clipboard',bg:{type:'plain'},items:[o]}))return {kind:'object',value:o};}
  }catch{}
  // Actual copied photos take precedence over the memorized rich clipboard.
  if(clipboardImage(data))return null;
  if(latestClipboard){
    let plain='';try{plain=data.getData('text/plain');}catch{}
    if((data.types?.length===0)||clipboardText(plain)===clipboardText(clipboardPlain(latestClipboard))&&(plain!==''||Array.from(data.types||[]).includes('text/plain')))return latestClipboard;
  }
  return null;
}
function pastedMatrix(data){
  const raw=data?.getData('text/plain')||'';
  return raw.includes('\t')?clipboardText(raw).replace(/\n$/,'').split('\n').map(line=>line.split('\t')):null;
}
function pasteRichCellsAt(o,r,c,block){
  if(!validCellBlock(block))return false;
  const d=tableDims(o),nr=Math.min(30,Math.max(d.nr,r+block.length)),nc=Math.min(20,Math.max(d.nc,c+Math.max(...block.map(row=>row.length))));
  if(nr!==d.nr||nc!==d.nc){expandTable(o,nr,nc);fitTableGeometry(o);}
  o.cellStyles||={};o.borderEdges||={};
  block.forEach((row,i)=>row.forEach((cell,j)=>{
    const y=r+i,x=c+j;if(!cell||y>=nr||x>=nc)return;
    const style={};
    for(const k of ['fill','color','font','size','bold','italic','underline','strike','align','valign','marks','textColors'])if(cell.style[k]!==undefined)style[k]=clone(cell.style[k]);
    const clean=cleanListValue(cell.text,style.marks,style.textColors);o.rows[y][x]=clean.value;
    if(clean.marks!==undefined)style.marks=clean.marks;if(clean.textColors!==undefined)style.textColors=clean.textColors;
    o.cellStyles[cellKey(y,x)]=style;
    if(cell.edges&&typeof cell.edges==='object')for(const [side,key] of [['top','h:'+y+':'+x],['bottom','h:'+(y+1)+':'+x],['left','v:'+y+':'+x],['right','v:'+y+':'+(x+1)]]){
      if(Object.prototype.hasOwnProperty.call(cell.edges,side)){const edge=cell.edges[side];if(edge===null)o.borderEdges[key]=null;else if(edge&&typeof edge.color==='string'&&Number.isFinite(edge.width))o.borderEdges[key]={color:edge.color,width:edge.width,style:edge.style||'solid'};}
    }
  }));
  return true;
}
function pasteIntoBoardCells(block){
  const o=getSelected();if(o?.type!=='table')return false;
  const group=activeBoardCells(),d=tableDims(o);
  if(boardCellMode&&!group&&!cellEdit){status('Select a destination cell first');return false;}
  const target=cellEdit?.item===o?cellEdit:group?{r:Math.min(...[...group.picked].map(k=>Number(k.split(':')[0]))),c:Math.min(...[...group.picked].map(k=>Number(k.split(':')[1])))}:lastTableCell?.id===o.id?lastTableCell:{r:0,c:0};
  const r=clamp(target.r,0,d.nr-1),c=clamp(target.c,0,d.nc-1);
  if(cellEdit?.item===o)cellSnapshot();else snapshot();
  pasteRichCellsAt(o,r,c,block);
  if(cellEdit?.item===o){const area=$('tableCellInput');area.value=o.rows[r][c];cellEdit.formatPreview=null;cellEdit.layoutKey=null;area.setSelectionRange(area.value.length,area.value.length);syncCellEditor();rememberCellRange();}
  changed();status('Cells pasted');return true;
}
function pasteCellBlockOnBoard(block){
  if(getSelected()?.type==='table')return pasteIntoBoardCells(block);
  const nr=block.length,nc=Math.max(...block.map(row=>row.length)),o=tableDefaults({...base('table',Math.min(W-50,Math.max(320,nc*125)),Math.min(H-55,Math.max(100,nr*45))),rows:Array.from({length:nr},()=>Array(nc).fill('')),hasHeader:false,borderWeight:1.5});
  pasteRichCellsAt(o,0,0,block);add(o);status('Cells pasted as a new table');return true;
}
function pasteWordsOnBoard(text){
  if(!String(text).trim())return false;
  const group=activeBoardCells();
  if(boardCellMode&&!group){status('Select a destination cell first');return false;}
  if(group){
    const points=[...group.picked].map(k=>k.split(':').map(Number)).sort((a,b)=>a[0]-b[0]||a[1]-b[1]);
    snapshot();pasteCellsAt(group.item,points[0][0],points[0][1],[[text]]);changed();status('Words pasted into cell');return true;
  }
  const o={...base('text',540,56),...style,text,marks:[],textColors:[]};fitTextHeight(o);add(o);status('Words pasted as text');return true;
}
function pasteRichOnBoard(payload){
  if(!payload)return false;
  if(payload.kind==='words')return pasteWordsOnBoard(payload.value);
  if(payload.kind==='cells'){rememberCopiedCells(payload.value);return pasteCellBlockOnBoard(payload.value);}
  rememberCopiedObject(payload.value);return pasteBoardItem(payload.value);
}
function nativeTextControl(target){return ['INPUT','TEXTAREA','SELECT'].includes(target?.tagName)||target?.isContentEditable;}
document.addEventListener('copy',e=>{
  if(e.defaultPrevented)return;
  if(isEditing()||nativeTextControl(e.target)||!getSelected()){latestClipboard=null;updateButtons();return;}
  writeNativeClipboard(e,copyCurrentSelection());
});
document.addEventListener('paste',e=>{
  if(e.defaultPrevented||isEditing()||nativeTextControl(e.target))return;
  const data=e.clipboardData,payload=richClipboard(data);
  if(payload){e.preventDefault();pasteRichOnBoard(payload);return;}
  const file=clipboardImage(data);if(file){e.preventDefault();insertImage(file);return;}
  const plain=data?.getData('text/plain')||'',group=activeBoardCells(),matrix=pastedMatrix(data)||(group&&plain?[[plain]]:null);
  if(matrix&&getSelected()?.type==='table'){
    e.preventDefault();const o=getSelected(),p=group?{r:Math.min(...[...group.picked].map(k=>Number(k.split(':')[0]))),c:Math.min(...[...group.picked].map(k=>Number(k.split(':')[1])))}:lastTableCell?.id===o.id?lastTableCell:{r:0,c:0},d=tableDims(o);
    snapshot();pasteCellsAt(o,clamp(p.r,0,d.nr-1),clamp(p.c,0,d.nc-1),matrix);changed();return;
  }
  if(plain.trim()){e.preventDefault();const o={...base('text',540,56),...style,text:plain,marks:[],textColors:[]};fitTextHeight(o);add(o);status('Text pasted');}
});

function dialog(title,fields,cb){$('editor').oncopy=null;$('editor').onpaste=null;$('editor').onkeydown=null;$('editor').classList.remove('template-editor');$('applyEditor').textContent='Apply';$('editorTitle').textContent=title;$('editorFields').replaceChildren();for(const f of fields){if(f.note){const p=document.createElement('p');p.textContent=f.note;$('editorFields').append(p);continue;}const label=document.createElement('label');label.textContent=f.label;const input=document.createElement(f.type==='textarea'?'textarea':f.options?'select':'input');input.id='field-'+f.key;input.name=f.key;if(f.options){for(const [v,t] of f.options){const op=document.createElement('option');op.value=v;op.textContent=t;input.append(op);}}else if(f.type!=='textarea')input.type=f.type||'text';if(f.min!==undefined)input.min=f.min;if(f.max!==undefined)input.max=f.max;input.value=f.value??'';label.append(input);$('editorFields').append(label);}editorCallback=cb;$('editor').showModal();}
$('cancel').onclick=$('cancelX').onclick=()=>$('editor').close();
$('editorForm').onsubmit=e=>{e.preventDefault();const data=Object.fromEntries(new FormData(e.target));try{editorCallback(data);$('editor').close();}catch(err){alert(err.message);}};
// The textarea lives directly on the board so normal mouse/touch text
// selection, typing, clipboard and spelling controls work without a dialog.
// Direct editing of one cell right on the board, including rotated tables.
function rememberCellRange(){if(cellEdit){const a=$('tableCellInput');cellEdit.range=[a.selectionStart,a.selectionEnd];pendingListAtSelection(cellEdit,a);invalidateTextPreview(cellEdit,a);refreshListButtons();refreshSelectedTextPreview();}}
function cellSnapshot(){if(cellEdit&&!cellEdit.hasSnapshot){snapshot();cellEdit.hasSnapshot=true;}}
// Keep the native textarea for editing/selection, with a noninteractive
// color mirror using the exact same box metrics and wrapping.
function hideColorMirror(area){
  const mirror=$(area.id+'ColorMirror');if(mirror)mirror.hidden=true;
  area.classList.remove('has-text-colors','format-previewing');
}
function syncColorMirror(area,value,ranges,base,typingColor,marks,editing){
  area.style.caretColor=typingColor||base;
  const preview=validTextPreview(editing,value),styles=previewFormatting(value,ranges,marks,base,preview);
  if(!styles.colors.length&&!styles.marks.length&&!preview){hideColorMirror(area);return;}
  let mirror=$(area.id+'ColorMirror');
  if(!mirror){
    mirror=document.createElement('div');mirror.id=area.id+'ColorMirror';mirror.className='inline-text color-mirror';mirror.setAttribute('aria-hidden','true');
    area.before(mirror);
  }
  mirror.style.cssText=area.style.cssText;mirror.style.color=base;
  const decoration=area.style.textDecoration;mirror.style.textDecoration='none';
  const fragment=document.createDocumentFragment(),selection=preview?[preview.start,preview.end]:null;
  for(const run of formattedTextRuns(value,0,value.length,styles.colors,styles.marks,base,selection)){
    const span=document.createElement('span');span.style.color=run.color;span.style.textDecoration=decoration;
    if(run.highlight)span.style.backgroundColor=run.highlight;
    if(run.selected)span.classList.add('previewed-text');
    span.textContent=run.text;fragment.append(span);
  }
  // A trailing newline needs the same final empty visual line as a textarea.
  if(value.endsWith('\n'))fragment.append(document.createTextNode('\u200b'));
  mirror.replaceChildren(fragment);mirror.hidden=false;
  area.classList.add('has-text-colors');area.classList.toggle('format-previewing',!!preview);
  mirror.scrollTop=area.scrollTop;mirror.scrollLeft=area.scrollLeft;
}
function syncCellEditor(){
  if(!cellEdit)return;
  const {item:o,r,c}=cellEdit,a=cellLayout(ctx,o,r,c),appearance=cellAppearance(o,r,c),area=$('tableCellInput'),s=canvas.getBoundingClientRect().width/W,p=localToWorld(o,a.x,a.y);
  // The saved cell auto-fits its text; the native editor should not continually
  // resize or jump vertically as wrapping changes during typing.
  const geometry=[a.w,a.h,appearance.size,a.font,a.bold,a.italic,a.valign].join('|');
  if(cellEdit.layoutKey!==geometry){cellEdit.layoutKey=geometry;cellEdit.layoutText={size:a.size,lh:a.lh,ty:a.ty};}
  Object.assign(a,cellEdit.layoutText);
  const f=touchControls()?Math.max(1,16/Math.max(1,a.size)):1;
  Object.assign(area.style,{left:p.x*s+'px',top:p.y*s+'px',width:(a.w*f)+'px',height:(a.h*f)+'px',transform:'scale('+(s/f)+') rotate('+angleOf(o)+'deg)',fontFamily:a.font,fontSize:(a.size*f)+'px',fontWeight:a.bold?'bold':'normal',fontStyle:a.italic?'italic':'normal',lineHeight:(a.lh*f)+'px',textAlign:a.align,color:a.color,caretColor:a.color,paddingTop:(a.ty*f)+'px',paddingLeft:(7*f)+'px',paddingRight:(7*f)+'px',paddingBottom:(3*f)+'px',textDecoration:[a.underline?'underline':'',a.strike?'line-through':''].filter(Boolean).join(' ')||'none'});
  syncColorMirror(area,a.value,a.textColors,a.color,cellEdit.typingColor,a.marks,cellEdit);
}
function ensureReadableEdit(fontSize,x,y){
  if(!compactScreen()||!Number.isFinite(fontSize)||fontSize<=0)return;
  const scale=canvas.getBoundingClientRect().width/W;
  if(scale*fontSize>=16)return;
  const sc=$('boardScroll'),rect=sc.getBoundingClientRect();
  setBoardZoom(Math.min(maxZoom(),zoom*16/(Math.max(.001,scale)*fontSize)),{x,y},rect.left+sc.clientWidth*.5,rect.top+sc.clientHeight*.43);
}
// Reveal only an offscreen part of the cell, and only in the board's own
// scroller. Never call scrollIntoView on a transformed textarea (that can
// scroll the page, the board, and its clipping wrapper independently).
function revealActiveCell(){
  const area=$('tableCellInput'),sc=$('boardScroll');
  if(area.hidden)return;
  const r=area.getBoundingClientRect(),box=sc.getBoundingClientRect();
  const left=box.left+sc.clientLeft,top=box.top+sc.clientTop,right=left+sc.clientWidth,bottom=top+sc.clientHeight;
  if(r.width<=sc.clientWidth){
    if(r.left<left)sc.scrollLeft+=r.left-left;
    else if(r.right>right)sc.scrollLeft+=r.right-right;
  }else if(r.right<left||r.left>right)sc.scrollLeft+=r.left-left;
  if(r.height<=sc.clientHeight){
    if(r.top<top)sc.scrollTop+=r.top-top;
    else if(r.bottom>bottom)sc.scrollTop+=r.bottom-bottom;
  }else if(r.bottom<top||r.top>bottom)sc.scrollTop+=r.top-top;
}
function beginCellEdit(o,r,c){
  if(!o||o.type!=='table')return;
  boardCellSelection=null;boardCellMode=false;boardCellCopyKind='cells';
  const d=tableDims(o);r=clamp(r,0,d.nr-1);c=clamp(c,0,d.nc-1);if(!o.rows[r])return;
  const area=$('tableCellInput'),sameTable=cellEdit?.item===o;
  if(sameTable&&cellEdit.r===r&&cellEdit.c===c){
    if(document.activeElement!==area)area.focus({preventScroll:true});
    return;
  }
  if(!sameTable){finishText();if(getSelected()!==o)select(o);}
  boardCellMode=false;
  // Reuse the focused textarea instead of hiding and showing it again for
  // every Tab, Enter or click on another cell in this table.
  cellEdit={item:o,r,c,hasSnapshot:false,range:[0,0]};
  lastTableCell={id:o.id,r,c};
  area.hidden=false;area.value=o.rows[r][c]??'';area.scrollTop=0;area.scrollLeft=0;
  const a=cellAppearance(o,r,c);for(const k of ['color','font','size','bold','italic','underline','strike','align'])style[k]=a[k];refreshStyle();
  $('hint').textContent=tableEditHint;
  updateButtons();
  // Initial mobile magnification is still available, but switching cells
  // uses the current user-selected zoom rather than repeatedly zooming in.
  if(!sameTable){const cell=cellLayout(ctx,o,r,c),p=localToWorld(o,cell.x+cell.w/2,cell.y+cell.h/2);ensureReadableEdit(cell.size,p.x,p.y);}
  syncCellEditor();render();
  if(document.activeElement!==area)area.focus({preventScroll:true});
  area.setSelectionRange(area.value.length,area.value.length);rememberCellRange();
  revealActiveCell();
}
function finishCellEdit(){if(!cellEdit)return;cellEdit=null;$('tableCellInput').hidden=true;hideColorMirror($('tableCellInput'));$('hint').textContent=getSelected()?.type==='table'&&tool==='select'?tableEditHint:(hints[tool]||hints.select);changed();}
function updateCellInput(){if(!cellEdit)return;const {item:o,r,c}=cellEdit,area=$('tableCellInput'),old=o.rows[r][c]??'',value=area.value;if(old!==value){cellEdit.formatPreview=null;cellEdit.highlightRange=null;cellEdit.colorRange=null;cellSnapshot();const result=normalizeListDeletion(old,value,getCellStyle(o,r,c).marks,area,getCellStyle(o,r,c).textColors,cellEdit.typingColor,cellEdit.beforeChange,cellEdit);cellEdit.beforeChange=null;o.rows[r][c]=result.value;setCellStyle(o,r,c,{marks:result.marks,textColors:result.textColors});}syncCellEditor();changed();rememberCellRange();}
function pasteCellsAt(o,r,c,rows){
  const d=tableDims(o),nr=Math.min(30,Math.max(d.nr,r+rows.length)),nc=Math.min(20,Math.max(d.nc,c+Math.max(...rows.map(a=>a.length))));
  if(nr!==d.nr||nc!==d.nc){expandTable(o,nr,nc);fitTableGeometry(o);}
  rows.forEach((row,i)=>row.forEach((v,k)=>{if(r+i<nr&&c+k<nc){o.rows[r+i][c+k]=cleanListValue(String(v)).value;setCellStyle(o,r+i,c+k,{marks:[],textColors:[]});}}));
}
function highlightCellWords(color){
  if(!cellEdit)return;const {item:o,r,c}=cellEdit,area=$('tableCellInput'),value=o.rows[r][c]??'';let a=area.selectionStart,b=area.selectionEnd;if(document.activeElement!==area&&cellEdit.range)[a,b]=cellEdit.range;
  const preview=validTextPreview(cellEdit,value);
  if(preview?.highlight!==undefined)[a,b]=[preview.start,preview.end];else if(cellEdit.highlightRange)[a,b]=cellEdit.highlightRange;cellEdit.highlightRange=null;clearTextPreviewChannel(cellEdit,'highlight');
  if(a===b){a=0;b=value.length;}
  cellSnapshot();setCellStyle(o,r,c,{marks:setMarkRange(getCellStyle(o,r,c).marks,value.length,a,b,color)});syncCellEditor();changed();area.focus({preventScroll:true});area.setSelectionRange(a,b);rememberCellRange();
}
$('tableCellInput').addEventListener('input',updateCellInput);
for(const event of ['select','keyup','pointerup'])$('tableCellInput').addEventListener(event,rememberCellRange);
$('tableCellInput').addEventListener('keydown',e=>{
  if(!cellEdit)return;
  if((e.ctrlKey||e.metaKey)&&e.key.toLowerCase()==='c'&&e.currentTarget.selectionStart===e.currentTarget.selectionEnd){
    fallbackCopyShortcut(copyBoardCellsAs(boardCellCopyKind));return;
  }
  if(e.key==='Escape'&&cellEdit.formatPreview){e.preventDefault();e.stopPropagation();cancelTextPreview(true);return;}
  if(e.key==='Escape'||e.key==='Enter'&&(e.ctrlKey||e.metaKey)){e.preventDefault();e.stopPropagation();finishCellEdit();canvas.focus({preventScroll:true});return;}
  if(e.key==='Enter'&&!e.ctrlKey&&!e.metaKey&&!e.isComposing&&continueList(e.currentTarget)){e.preventDefault();e.stopPropagation();return;}
  if(e.key==='Tab'||e.key==='Enter'&&!e.shiftKey){e.preventDefault();e.stopPropagation();const {item:o,r,c}=cellEdit,d=tableDims(o);let nr=r,nc=c;
    if(e.key==='Tab'){const k=r*d.nc+c+(e.shiftKey?-1:1);nr=Math.floor(clamp(k,0,d.nr*d.nc-1)/d.nc);nc=clamp(k,0,d.nr*d.nc-1)%d.nc;}else nr=Math.min(d.nr-1,r+1);
    beginCellEdit(o,nr,nc);
  }
});
$('tableCellInput').addEventListener('copy',e=>{
  if(!cellEdit)return;const area=$('tableCellInput');
  if(area.selectionStart!==area.selectionEnd)return; // native selected words
  writeNativeClipboard(e,copyBoardCellsAs(boardCellCopyKind));
});
$('tableCellInput').addEventListener('paste',e=>{
  if(!cellEdit)return;
  const payload=richClipboard(e.clipboardData);
  if(payload?.kind==='cells'||payload?.kind==='object'&&payload.value.type==='table'){
    e.preventDefault();pasteIntoBoardCells(payload.kind==='cells'?payload.value:cellBlockFromTable(payload.value));return;
  }
  if(payload?.kind==='words')return;
  const rows=pastedMatrix(e.clipboardData);if(!rows)return;
  e.preventDefault();const {item:o,r,c}=cellEdit;cellSnapshot();pasteCellsAt(o,r,c,rows);$('tableCellInput').value=o.rows[r][c];syncCellEditor();changed();
});
// List markers are stored as editable characters, not independent objects.
// They share the text color, font and formatting in the native editor, canvas,
// clipboard, project data, and PNG/PDF export.
function listRows(value){
  let offset=0;
  return String(value).split('\n').map(text=>{
    const indent=text.match(/^[ \t]*/)[0],match=text.slice(indent.length).match(/^(?:•(?: |$)|(\d+)\. )/);
    const marker=match?.[0]||'',kind=match?(match[1]===undefined?'bullet':'number'):'none';
    const row={text,start:offset,indent,marker,kind,number:match?.[1]?Number(match[1]):0};
    offset+=text.length+1;return row;
  });
}
function listRowHasText(row){
  return !!row.text.slice(row.indent.length+row.marker.length).trim();
}
function selectedListRows(rows,start,end){
  const first=rows.findIndex((r,i)=>i===rows.length-1||rows[i+1].start>start);
  const last=end===start?first:rows.findIndex((r,i)=>i===rows.length-1||rows[i+1].start>=end);
  return [Math.max(0,first),Math.max(first,last)];
}
function listTarget(){
  if(cellEdit){
    const {item:o,r,c,range}=cellEdit,area=$('tableCellInput'),value=o.rows[r][c]??'';
    return {o,cell:{r,c},area,value,marks:getCellStyle(o,r,c).marks,textColors:getCellStyle(o,r,c).textColors,range:document.activeElement===area?[area.selectionStart,area.selectionEnd]:range};
  }
  const o=getSelected();if(o?.type!=='text')return null;
  const editing=textEdit?.item===o,area=editing?$('inlineText'):null;
  return {o,area,value:o.text||'',marks:o.marks,textColors:o.textColors,range:editing?(document.activeElement===area?[area.selectionStart,area.selectionEnd]:textEdit.range):[0,o.text.length]};
}
function refreshListButtons(){
  const target=listTarget(),rows=target?listRows(target.value):[],range=target?.range||[0,0];
  const [first,last]=target?selectedListRows(rows,...range):[0,-1];
  for(const [id,kind] of [['bulletList','bullet'],['numberList','number']]){
    const button=$(id);button.disabled=!target;
    const populated=rows.slice(first,last+1).filter(listRowHasText);
    const pending=(cellEdit||textEdit)?.pendingList;
    const active=!!target&&(populated.length?populated.every(r=>r.kind===kind):pending?.kind===kind&&pending.row===first&&first===last);
    button.classList.toggle('active',active);button.setAttribute('aria-pressed',String(active));
  }
}
// Apply separate prefix edits from the bottom of the text up. This keeps
// selection positions and existing per-word highlights attached to their words.
function applyListEdits(result,edits){
  let {value,marks,textColors,start,end}=result;
  for(const edit of edits.slice().sort((a,b)=>b.start-a.start)){
    const next=value.slice(0,edit.start)+edit.text+value.slice(edit.end);
    const delta=edit.text.length-(edit.end-edit.start);
    const move=p=>p<edit.start?p:p>=edit.end?p+delta:edit.start+edit.text.length;
    const exact={start:edit.start,oldEnd:edit.end,newEnd:edit.start+edit.text.length};marks=remapMarks(marks,value,next,exact);textColors=remapMarks(textColors,value,next,exact);start=move(start);end=move(end);value=next;
  }
  return {value,marks,textColors,start,end};
}
function prefixEdit(row,marker){
  return {start:row.start+row.indent.length,end:row.start+row.indent.length+row.marker.length,text:marker};
}
// Only renumber numbered runs touching the changed lines, leaving unrelated
// existing lists and other text untouched.
function numberedListEdits(rows,first,last){
  const edits=[];
  for(let i=0;i<rows.length;){
    if(rows[i].kind!=='number'||!listRowHasText(rows[i])){i++;continue;}
    const from=i,items=[];
    while(i<rows.length){
      const row=rows[i];
      if(!listRowHasText(row)){i++;continue;}
      if(row.kind!=='number')break;
      items.push(i++);
    }
    let before=from;while(before>0&&!listRowHasText(rows[before-1]))before--;
    if(i-1<first-1||before>last+1)continue;
    items.forEach((k,n)=>{const marker=(n+1)+'. ';if(rows[k].marker!==marker)edits.push(prefixEdit(rows[k],marker));});
  }
  return edits;
}
// Remove the actual marker characters, rather than hiding them with styling.
// Keep the newline/indentation and remap foreground colors and highlights.
function removeEmptyListMarkers(result){
  const rows=listRows(result.value),edits=rows.filter(row=>row.marker&&!listRowHasText(row)).map(row=>prefixEdit(row,''));
  if(!edits.length)return result;
  const changed=applyListEdits(result,edits);
  const affected=rows.map((row,i)=>row.marker&&!listRowHasText(row)?i:-1).filter(i=>i>=0);
  return applyListEdits(changed,numberedListEdits(listRows(changed.value),affected[0],affected.at(-1)));
}
function cleanListValue(value,marks,textColors){
  return removeEmptyListMarkers({value,marks,textColors,start:0,end:0});
}
function cleanEmptyListsInObject(o){
  if(o.type==='text'){
    const r=cleanListValue(o.text,o.marks,o.textColors);
    if(r.value!==o.text){o.text=r.value;o.marks=r.marks;o.textColors=r.textColors;}
  }else if(o.type==='table'){
    o.rows.forEach((row,r)=>row.forEach((value,c)=>{
      const key=r+':'+c,st=o.cellStyles?.[key]||{},clean=cleanListValue(value,st.marks,st.textColors);
      if(clean.value!==value){row[c]=clean.value;o.cellStyles||={};o.cellStyles[key]={...st,marks:clean.marks,textColors:clean.textColors};}
    }));
  }
  return o;
}
function cleanEmptyListsInBoard(board){
  board.items.forEach(cleanEmptyListsInObject);return board;
}
function pendingListAtSelection(editing,area){
  if(!editing?.pendingList)return;
  const [first,last]=selectedListRows(listRows(area.value),area.selectionStart,area.selectionEnd);
  if(first!==last||first!==editing.pendingList.row)editing.pendingList=null;
}
function normalizeListDeletion(oldValue,newValue,marks,area,textColors,typingColor,before,editing){
  const start=area.selectionStart,end=area.selectionEnd;
  let exact;
  if(before?.value===oldValue){
    let a=before.start,b=before.end;
    if(before.type?.startsWith('delete')&&a===b&&oldValue.length>newValue.length){
      a=Math.min(a,start);b=a+oldValue.length-newValue.length;
    }
    const c=a+newValue.length-oldValue.length+(b-a);
    if(c>=a&&oldValue.slice(0,a)===newValue.slice(0,a)&&oldValue.slice(b)===newValue.slice(c))exact={start:a,oldEnd:b,newEnd:c};
  }
  let colors=remapMarks(textColors,oldValue,newValue,exact);
  if(typingColor){
    let a=0;while(a<oldValue.length&&a<newValue.length&&oldValue[a]===newValue[a])a++;
    let b=oldValue.length,c=newValue.length;while(b>a&&c>a&&oldValue[b-1]===newValue[c-1]){b--;c--;}
    if(exact){a=exact.start;c=exact.newEnd;}
    if(c>a)colors=setMarkRange(colors,newValue.length,a,c,typingColor);
  }
  let result={value:newValue,marks:remapMarks(marks,oldValue,newValue,exact),textColors:colors,start,end};
  const oldRows=listRows(oldValue);let rows=listRows(result.value);
  let [first,last]=selectedListRows(rows,start,end);
  const pending=editing?.pendingList;
  let structural=rows.length!==oldRows.length||oldRows.filter(r=>r.kind==='number').length!==rows.filter(r=>r.kind==='number').length;
  // If backspace removed the last character of a number marker's spacing,
  // recognize the remaining bare "1." only in an existing numbered list.
  if(before?.type?.startsWith('delete')&&first===last&&oldRows[first]?.kind==='number'&&rows[first]?.kind==='none'&&/^[ \t]*\d+\.[ \t]*$/.test(rows[first].text)){
    const row=rows[first];
    result=applyListEdits(result,[{start:row.start+row.indent.length,end:row.start+row.text.length,text:''}]);
    rows=listRows(result.value);structural=true;
    if(editing)editing.pendingList={kind:'number',row:first};
  }
  if(editing&&before&&['insertLineBreak','insertParagraph'].includes(before.type)&&rows.length>oldRows.length){
    const [oldFirst,oldLast]=selectedListRows(oldRows,before.start,before.end),oldRow=oldRows[oldFirst];
    if(oldFirst===oldLast&&oldRow?.kind!=='none'&&oldRow&&first===oldFirst+1){
      const row=rows[first];
      if(row.kind==='none'&&listRowHasText(row)){
        result=applyListEdits(result,[prefixEdit(row,oldRow.kind==='bullet'?'• ':'1. ')]);
        rows=listRows(result.value);editing.pendingList=null;structural=true;
      }else if(row.kind==='none')editing.pendingList={kind:oldRow.kind,row:first};
    }
  }
  const empty=rows[first];
  if(editing&&first===last&&empty?.marker&&!listRowHasText(empty))editing.pendingList={kind:empty.kind,row:first};
  if(editing&&pending&&first===last&&first===pending.row&&rows[first]?.kind==='none'&&listRowHasText(rows[first])){
    result=applyListEdits(result,[prefixEdit(rows[first],pending.kind==='bullet'?'• ':'1. ')]);
    editing.pendingList=null;structural=true;
  }else if(editing&&pending&&(first!==last||first!==pending.row))editing.pendingList=null;
  const cleaned=removeEmptyListMarkers(result);if(cleaned.value!==result.value)structural=true;result=cleaned;
  if(structural){
    rows=listRows(result.value);[first,last]=selectedListRows(rows,result.start,result.end);
    result=applyListEdits(result,numberedListEdits(rows,first,last));
  }
  if(result.value!==newValue){area.value=result.value;area.setSelectionRange(result.start,result.end);}
  return result;
}

function toggleListResult(value,marks,start,end,kind,textColors){
  const rows=listRows(value),[first,last]=selectedListRows(rows,start,end);
  const populated=rows.slice(first,last+1).filter(listRowHasText),remove=populated.length>0&&populated.every(row=>row.kind===kind);
  const edits=[];
  for(let i=first;i<=last;i++){
    const marker=remove||!listRowHasText(rows[i])?'':kind==='bullet'?'• ':'1. ';
    if(rows[i].marker!==marker)edits.push(prefixEdit(rows[i],marker));
  }
  let result=applyListEdits({value,marks,textColors,start,end},edits);
  return removeEmptyListMarkers(applyListEdits(result,numberedListEdits(listRows(result.value),first,last)));
}
function commitListResult(target,result){
  const {o,cell,area}=target;if(result.value===target.value)return;
  const editing=cellEdit||textEdit;if(editing){editing.formatPreview=null;editing.highlightRange=null;editing.colorRange=null;}
  if(cell){
    cellSnapshot();o.rows[cell.r][cell.c]=result.value;setCellStyle(o,cell.r,cell.c,{marks:result.marks,textColors:result.textColors});
  }else{
    if(textEdit?.item===o)snapshotTextEdit();else snapshot();
    o.text=result.value;o.marks=result.marks;o.textColors=result.textColors;fitTextHeight(o);
  }
  if(area){
    area.value=result.value;
    if(cell)syncCellEditor();else syncInlineText();
    area.focus({preventScroll:true});area.setSelectionRange(result.start,result.end);
    if(cell)rememberCellRange();else rememberTextSelection();
  }
  changed();
}
function toggleList(kind){
  const target=listTarget();if(!target)return;
  const rows=listRows(target.value),[first,last]=selectedListRows(rows,...target.range),editing=cellEdit||textEdit;
  if(editing){
    if(first===last&&!listRowHasText(rows[first])){
      const active=editing.pendingList?.kind===kind&&editing.pendingList.row===first;
      editing.pendingList=active?null:{kind,row:first};
      const result=toggleListResult(target.value,target.marks,...target.range,kind,target.textColors);
      commitListResult(target,result);refreshListButtons();target.area?.focus({preventScroll:true});return;
    }
    editing.pendingList=null;
  }
  commitListResult(target,toggleListResult(target.value,target.marks,...target.range,kind,target.textColors));
}
function continueList(area){
  const target=listTarget();if(!target||target.area!==area)return false;
  const editing=cellEdit||textEdit;
  const {value,marks,textColors}=target,start=area.selectionStart,end=area.selectionEnd,rows=listRows(value),[first,last]=selectedListRows(rows,start,end),row=rows[first];
  if(first!==last)return false;
  if(row.kind==='none'){
    // A second Return on the empty list line exits the list without creating
    // an orphan marker or another unwanted blank line.
    if(editing?.pendingList?.row===first&&!listRowHasText(row)){editing.pendingList=null;refreshListButtons();return true;}
    return false;
  }
  const markerEnd=row.start+row.indent.length+row.marker.length;
  if(start<markerEnd||end>row.start+row.text.length)return false;
  let result={value,marks,textColors,start,end};
  if(!listRowHasText(row)){
    result=applyListEdits(result,[prefixEdit(row,'')]);result.start=result.end=row.start+row.indent.length;
    if(editing)editing.pendingList=null;
  }else{
    const suffix=value.slice(end,row.start+row.text.length),hasSuffix=!!suffix.trim(),marker=hasSuffix?(row.kind==='bullet'?'• ':(row.number+1)+'. '):'';
    result=applyListEdits(result,[{start,end,text:'\n'+row.indent+marker}]);
    result.end=result.start=start+1+row.indent.length+marker.length;
    if(editing)editing.pendingList=hasSuffix?null:{kind:row.kind,row:first+1};
  }
  result=removeEmptyListMarkers(result);
  result=applyListEdits(result,numberedListEdits(listRows(result.value),first,first+1));
  // Prefix edits before the new caret may shift character offsets, but the
  // pending mode is tied to a logical line number.
  commitListResult(target,result);refreshListButtons();return true;
}
$('bulletList').onclick=()=>toggleList('bullet');
$('numberList').onclick=()=>toggleList('number');
// Mobile software keyboards need not emit keydown for Return.
for(const id of ['inlineText','tableCellInput'])$(id).addEventListener('beforeinput',e=>{
  if(!e.isComposing&&e.cancelable&&['insertLineBreak','insertParagraph'].includes(e.inputType)&&continueList(e.currentTarget)){e.preventDefault();return;}
  const editing=cellEdit||textEdit,area=e.currentTarget;
  if(editing)editing.beforeChange={value:area.value,start:area.selectionStart,end:area.selectionEnd,type:e.inputType};
});
function fitTextHeight(o){
  ctx.font=font(o);
  const height=Math.ceil(textLines(ctx,o.text,Math.max(8,o.w-12)).length*o.size*1.23+14);
  o.h=Math.min(H-36,Math.max(56,height));
  if(o.y+o.h>H-15)o.y=Math.max(15,H-15-o.h);
}
function snapshotTextEdit(){
  if(!textEdit){snapshot();return;}
  if(!textEdit.hasSnapshot){snapshot();textEdit.hasSnapshot=true;}
}
function syncInlineText(){
  if(!textEdit)return;
  const o=textEdit.item,area=$('inlineText'),scale=canvas.getBoundingClientRect().width/W,f=touchControls()?Math.max(1,16/Math.max(1,o.size)):1;
  const origin=localToWorld(o,0,0);
  Object.assign(area.style,{left:origin.x*scale+'px',top:origin.y*scale+'px',width:(o.w*f)+'px',height:(o.h*f)+'px',transform:'scale('+(scale/f)+') rotate('+angleOf(o)+'deg)',fontFamily:o.font,fontSize:(o.size*f)+'px',fontWeight:o.bold?'bold':'normal',fontStyle:o.italic?'italic':'normal',lineHeight:(o.size*1.23*f)+'px',padding:(4*f)+'px '+(6*f)+'px '+(8*f)+'px',color:o.color,caretColor:o.color,textAlign:o.align||'left',textDecoration:[o.underline?'underline':'',o.strike?'line-through':''].filter(Boolean).join(' ')||'none'});
  if(area.scrollHeight/f>o.h+2&&area.scrollHeight/f<=H-36){o.h=Math.ceil(area.scrollHeight/f);area.style.height=(o.h*f)+'px';if(o.y+o.h>H-15)o.y=Math.max(15,H-15-o.h);const p=localToWorld(o,0,0);area.style.left=p.x*scale+'px';area.style.top=p.y*scale+'px';}
  syncColorMirror(area,o.text,o.textColors,o.color,textEdit.typingColor,o.marks,textEdit);
}
function editText(o){
  if(textEdit&&textEdit.item===o){$('inlineText').focus({preventScroll:true});return;}
  finishText();
  const fresh=!o;
  if(fresh){
    o={...base('text',540,56),...style,text:'',marks:[]};
    // Give subsequent text boxes their own visible position.
    const nearby=state.items.filter(item=>item.type==='text'&&Math.abs(item.x-o.x)<35&&Math.abs(item.y-o.y)<190).length;
    if(nearby)o.y=Math.min(H-85,o.y+nearby*62);
    add(o);
  }else{setTool('select');select(o);}
  textEdit={item:o,fresh,hasSnapshot:fresh,range:[o.text.length,o.text.length]};
  const area=$('inlineText');area.hidden=false;area.value=o.text||'';
  fitTextHeight(o);const focusPoint=localToWorld(o,o.w/2,o.h/2);ensureReadableEdit(o.size,focusPoint.x,focusPoint.y);syncInlineText();render();updateButtons();
  $('hint').textContent='Type on the board. Select words and choose Color to recolor only those words. Select lines for lists.';
  area.focus({preventScroll:true});area.setSelectionRange(area.value.length,area.value.length);
  // Bring the editor into view on a small screen without disturbing zoom.
  area.scrollIntoView?.({block:'nearest',inline:'nearest'});
}
function finishText(){
  finishCellEdit();if(!textEdit)return;
  const editing=textEdit,o=editing.item,area=$('inlineText');textEdit=null;area.hidden=true;hideColorMirror(area);
  if(!o.text.trim()){
    state.items=state.items.filter(item=>item!==o);
    if(selected===o.id)selected=null;
  }else fitTextHeight(o);
  $('hint').textContent=hints[tool]||hints.select;changed();
}
function updateInlineText(){
  if(!textEdit)return;
  const o=textEdit.item,value=$('inlineText').value;
  if(value!==o.text){textEdit.formatPreview=null;textEdit.highlightRange=null;textEdit.colorRange=null;snapshotTextEdit();const result=normalizeListDeletion(o.text,value,o.marks,$('inlineText'),o.textColors,textEdit.typingColor,textEdit.beforeChange,textEdit);textEdit.beforeChange=null;o.marks=result.marks;o.textColors=result.textColors;o.text=result.value;}
  fitTextHeight(o);syncInlineText();changed();
}
function rememberTextSelection(){if(textEdit){const area=$('inlineText');textEdit.range=[area.selectionStart,area.selectionEnd];pendingListAtSelection(textEdit,area);invalidateTextPreview(textEdit,area);refreshListButtons();refreshSelectedTextPreview();}}
function highlightWords(color){
  if(cellEdit){highlightCellWords(color);return;}const o=getSelected();if(!o||o.type!=='text'||!o.text)return;
  const area=$('inlineText'),editing=textEdit?.item===o;
  let start=editing?area.selectionStart:0,end=editing?area.selectionEnd:o.text.length;
  if(editing&&document.activeElement!==area&&textEdit.range){[start,end]=textEdit.range;}
  if(editing){const preview=validTextPreview(textEdit,o.text);if(preview?.highlight!==undefined)[start,end]=[preview.start,preview.end];else if(textEdit.highlightRange)[start,end]=textEdit.highlightRange;textEdit.highlightRange=null;clearTextPreviewChannel(textEdit,'highlight');}
  if(start===end){start=0;end=o.text.length;}
  const marks=setMarkRange(o.marks,o.text.length,start,end,color);
  if(JSON.stringify(marks)!==JSON.stringify(safeMarks(o.marks,o.text.length))){if(editing)snapshotTextEdit();else snapshot();o.marks=marks;changed();}
  if(editing){syncInlineText();area.focus({preventScroll:true});area.setSelectionRange(start,end);rememberTextSelection();}
}
$('inlineText').addEventListener('input',()=>{updateInlineText();rememberTextSelection();});
for(const event of ['select','keyup','pointerup'])$('inlineText').addEventListener(event,rememberTextSelection);
document.addEventListener('selectionchange',()=>{if(document.activeElement===$('inlineText'))rememberTextSelection();if(document.activeElement===$('tableCellInput'))rememberCellRange();});
$('inlineText').addEventListener('keydown',e=>{
  if(e.key==='Escape'&&textEdit?.formatPreview){e.preventDefault();e.stopPropagation();cancelTextPreview(true);return;}
  if(e.key==='Escape'||((e.ctrlKey||e.metaKey)&&e.key==='Enter')){e.preventDefault();e.stopPropagation();finishText();canvas.focus({preventScroll:true});return;}
  if(e.key==='Enter'&&!e.isComposing&&continueList(e.currentTarget)){e.preventDefault();e.stopPropagation();}
});
// Preserve the native selection when interacting with any text toolbar
// control. Everything outside the editor and those controls finishes typing.
document.addEventListener('pointerdown',e=>{
  if(!textEdit&&!cellEdit)return;
  if(document.activeElement===$('tableCellInput'))rememberCellRange();if(document.activeElement===$('inlineText'))rememberTextSelection();
  if(cellEdit&&e.target===$('tableCellInput')&&(e.shiftKey||e.ctrlKey||e.metaKey)){
    const {item,r,c}=cellEdit;
    // Ctrl/Cmd-click can start a multi-cell selection from the active cell.
    // Shift-click inside the textarea still extends native text selection.
    if(e.ctrlKey||e.metaKey){e.preventDefault();pickBoardCell(item,{r,c},e);return;}
  }
  const editing=cellEdit||textEdit;
  if($('colorControl').contains(e.target))editing.colorRange=editing.range.slice();
  if($('highColorControl').contains(e.target))editing.highlightRange=editing.range.slice();
  if(e.target===$('inlineText')||e.target===$('tableCellInput')){
    editing.colorRange=null;editing.highlightRange=null;editing.typingColor=null;
    if(editing.formatPreview){editing.formatPreview=null;repaintTextPreview();}
  }
  if($('tableCellTools').contains(e.target)&&cellEdit)return;
  if(e.target===canvas||e.target===$('inlineText')||e.target===$('tableCellInput')||$('selectionControls').contains(e.target)||$('formatBar').contains(e.target)||e.target===$('editSelected')||e.target===$('mobileFormat')||e.target.closest?.('#zoomOut,#zoomIn,#fit,#mobileCellNav'))return;
  finishText();
},true);
for(const id of ['bold','italic','underline','strike','bulletList','numberList','mobileFormat','cellPrev','cellNext'])$(id).addEventListener('pointerdown',e=>{if(textEdit||cellEdit)e.preventDefault();});
for(const id of ['colorMenu','highColorMenu','clearTextHighlight'])$(id).addEventListener('pointerdown',e=>{if((textEdit||cellEdit)&&e.pointerType==='mouse')e.preventDefault();});
for(const id of ['inlineText','tableCellInput']){
  const area=$(id);area.addEventListener('scroll',()=>{const mirror=$(id+'ColorMirror');if(mirror&&!mirror.hidden){mirror.scrollTop=area.scrollTop;mirror.scrollLeft=area.scrollLeft;}});
  area.addEventListener('keydown',e=>{if(['ArrowLeft','ArrowRight','ArrowUp','ArrowDown','Home','End','PageUp','PageDown'].includes(e.key)){const editing=cellEdit||textEdit;if(editing){editing.typingColor=null;editing.colorRange=null;editing.highlightRange=null;if(editing.formatPreview){editing.formatPreview=null;repaintTextPreview();}}}});
}


const tableTemplates=[
 {key:'blank',name:'Blank table',rows:[['','',''],['','',''],['','',''],['','','']],tableStyle:'grid',hasHeader:false,headerColor:'#087d82'},
 {key:'comparison',name:'Comparison',rows:[['Feature','Option A','Option B'],['Price','',''],['Benefits','',''],['Limitations','','']],tableStyle:'striped',hasHeader:true,headerColor:'#087d82'},
 {key:'checklist',name:'Checklist',rows:[['Done','Task','Notes'],['☐','',''],['☐','',''],['☐','',''],['☐','','']],tableStyle:'minimal',hasHeader:true,headerColor:'#286c8d'},
 {key:'weekly',name:'Weekly planner',rows:[['Mon','Tue','Wed','Thu','Fri','Sat','Sun'],['','','','','','',''],['','','','','','',''],['','','','','','','']],tableStyle:'cards',hasHeader:true,headerColor:'#6379ad'},
 {key:'notes',name:'Study notes',rows:[['Topic','Definition','Example'],['','',''],['','',''],['','','']],tableStyle:'striped',hasHeader:true,headerColor:'#316b93'},
 {key:'pros',name:'Pros and cons',rows:[['Pros','Cons'],['',''],['',''],['','']],tableStyle:'grid',hasHeader:true,headerColor:'#567958'},
 {key:'schedule',name:'Schedule',rows:[['Time','Activity','Location'],['9:00 AM','',''],['10:00 AM','',''],['11:00 AM','',''],['12:00 PM','','']],tableStyle:'striped',hasHeader:true,headerColor:'#a56749'},
 {key:'inventory',name:'Inventory',rows:[['Item','Qty','Status','Notes'],['','','',''],['','','',''],['','','','']],tableStyle:'grid',hasHeader:true,headerColor:'#6d618d'}
];
const chartTemplates=[['bar','Column chart'],['horizontal','Horizontal bar'],['line','Line chart'],['area','Area chart'],['pie','Pie chart'],['doughnut','Doughnut chart']];
function el(tag,cls,txt){const e=document.createElement(tag);if(cls)e.className=cls;if(txt!==undefined)e.textContent=txt;return e;}
function plainButton(text,fn){const b=el('button','',text);b.type='button';b.onclick=fn;return b;}
function labelField(label,input){const l=el('label','',label);l.append(input);return l;}
function fieldInput(type,value){const input=el('input');input.type=type;input.value=value;return input;}
function fieldSelect(options,value){const input=el('select');for(const [v,t] of options){const o=el('option','',t);o.value=v;input.append(o);}input.value=value;return input;}
function templateDialog(title,cb,applyText){const dlg=$('editor');dlg.oncopy=null;dlg.onpaste=null;dlg.onkeydown=null;dlg.classList.remove('full-designer');dlg.classList.add('template-editor');$('editorTitle').textContent=title;$('applyEditor').textContent=applyText;$('editorFields').replaceChildren();editorCallback=cb;return $('editorFields');}
function galleryPreview(draw){const cv=el('canvas');cv.width=360;cv.height=200;cv.setAttribute('aria-hidden','true');const c=cv.getContext('2d');c.fillStyle='#fff';c.fillRect(0,0,360,200);c.save();c.translate(9,8);c.scale(342/620,184/350);draw(c);c.restore();return cv;}
function templateCard(name,key,preview,onClick){const b=el('button','template-card');b.type='button';b.dataset.template=key;b.setAttribute('aria-pressed','false');b.append(preview,el('span','',name));b.onclick=onClick;return b;}
function highlightTemplate(gallery,key){for(const b of gallery.children){const on=b.dataset.template===key;b.classList.toggle('selected',on);b.setAttribute('aria-pressed',String(on));}}
function rectangular(rows){const cols=Math.max(1,...rows.map(r=>r.length));return rows.map(row=>Array.from({length:cols},(_,i)=>String(row[i]??'')));}
const SCOPE_OPTIONS=[['all','Entire table'],['selected','Selected cells'],['cell','Current cell'],['row','Current row'],['column','Current column']];
function designerShell(title,apply,callback){
  const f=templateDialog(title,callback,apply);$('editor').classList.add('full-designer');const layout=el('div','designer-layout'),left=el('div','designer-options'),right=el('div','designer-preview');layout.append(left,right);f.append(layout);return {left,right};
}
function designSection(title,open=true){const box=el('details','design-section'),summary=el('summary','',title),body=el('div','design-section-body');box.open=open;box.append(summary,body);return {box,body};}
function controlsRow(...fields){const d=el('div','design-fields');d.append(...fields);return d;}
function checkboxControl(text,checked,fn){const i=fieldInput('checkbox','yes');i.checked=!!checked;i.onchange=()=>fn(i.checked);const l=el('label','design-check',text);l.append(i);return l;}
function control(label,type,value,on,options){const input=options?fieldSelect(options,String(value)):fieldInput(type,String(value));if(type==='number')input.step='any';input.oninput=()=>on(type==='number'?Number(input.value):input.value);input.onchange=input.oninput;return {label:labelField(label,input),input};}
function addDesignField(panel,label,type,value,on,options){const obj=control(label,type,value,on,options);panel.append(obj.label);return obj.input;}
function createPreview(title,help){const box=el('div','design-preview-box'),h=el('div','preview-heading',title),scroll=el('div','preview-scroll'),cv=el('canvas','designer-canvas');cv.width=900;cv.height=350;cv.setAttribute('aria-label',title);scroll.append(cv);box.append(h,el('p','preview-help',help),scroll);return {box,cv,scroll};}
function drawPreview(cv,o,draw){
  const w=Math.max(1,o.w),h=Math.max(1,o.h),pw=900,ph=Math.max(60,Math.round(h/w*pw));if(cv.width!==pw)cv.width=pw;if(cv.height!==ph)cv.height=ph;
  const c=cv.getContext('2d');c.clearRect(0,0,pw,ph);c.save();c.scale(pw/w,ph/h);draw(c,o);c.restore();return c;
}
function editTable(o){
  finishText();let draft=tableDefaults(o?clone(o):{...base('table',540,200),...style,size:22,rows:clone(tableTemplates[0].rows),hasHeader:false,tableStyle:'grid',...skinProps(TABLE_SKINS[0])});if(!o){draft.hasHeader=false;draft.bandedRows=false;}
  const draftDims=tableDims(draft);
  let anchor=o&&lastTableCell?.id===o.id?{r:clamp(lastTableCell.r,0,draftDims.nr-1),c:clamp(lastTableCell.c,0,draftDims.nc-1)}:{r:0,c:0},picked=new Set(),rangeAnchor={...anchor},activeInput=null,gridInputs=new Map();
  const {left,right}=designerShell(o?'Edit existing table':'Insert and design table',o?'Save changes':'Insert table',()=>{
    const result=tableDefaults(draft);if(o){snapshot();Object.assign(o,result,{id:o.id,type:'table'});boardCellSelection=null;boardCellMode=true;changed();}else add({...result,id:id(),type:'table'});
  });
  const preview=createPreview('Live table preview','Click or tap any cells to select them, or drag over a range. Click again to deselect.');preview.cv.tabIndex=0;
  const selectionMode={value:'multi'};const selectedLabel=el('div','selected-cell-status'),gridScroll=el('div','sheet-scroll designer-sheet'),gridActions=el('div','designer-actions'),count=el('span','sheet-count');
  let draftCopyKind='cells';
  const copyWordsBtn=plainButton('Copy words',()=>{draftCopyKind='words';selectionView();writeClipboardButton(copyDraftSelection());});
  const copyCellsBtn=plainButton('Copy cells',()=>{draftCopyKind='cells';selectionView();writeClipboardButton(copyDraftSelection());});
  for(const button of [copyWordsBtn,copyCellsBtn])button.addEventListener('pointerdown',e=>{if(document.activeElement?.matches?.('textarea.cell-editor'))e.preventDefault();});
  const editModeBtn=plainButton('Edit words',()=>switchSelectionMode('single'));
  const selectModeBtn=plainButton('Select multiple cells',()=>switchSelectionMode('multi'));
  const rangeModeBtn=plainButton('Select range',()=>switchSelectionMode('range'));
  const modes=el('div','designer-actions cell-copy-choices');modes.append(editModeBtn,selectModeBtn,rangeModeBtn);
  const clearSelectionBtn=plainButton('Clear selection',()=>{picked=new Set();selectionView();preview.cv.focus({preventScroll:true});});
  const choices=el('div','designer-actions cell-copy-choices');choices.append(copyWordsBtn,copyCellsBtn,clearSelectionBtn);
  right.append(modes,choices,selectedLabel,preview.box,el('div','section-label','Edit table cells'),gridScroll,gridActions,el('p','preview-help','Ctrl+C copies the chosen words or cells. Ctrl+V pastes at the destination.'));
  function fixSelection(){const d=tableDims(draft);anchor={r:clamp(anchor.r,0,d.nr-1),c:clamp(anchor.c,0,d.nc-1)};rangeAnchor={...anchor};picked=new Set([cellKey(anchor.r,anchor.c)]);}
  function pickCell(r,c,event={}){const key=cellKey(r,c);if(event.shiftKey||selectionMode.value==='range'){picked=new Set();for(let i=Math.min(rangeAnchor.r,r);i<=Math.max(rangeAnchor.r,r);i++)for(let k=Math.min(rangeAnchor.c,c);k<=Math.max(rangeAnchor.c,c);k++)picked.add(cellKey(i,k));}else if(event.ctrlKey||event.metaKey||selectionMode.value==='multi'){if(picked.has(key))picked.delete(key);else picked.add(key);rangeAnchor={r,c};}else{picked=new Set([key]);rangeAnchor={r,c};}anchor={r,c};activeInput=gridInputs.get(key)||null;selectionView();}
  function switchSelectionMode(mode){
    if(selectionMode.value===mode)return;
    selectionMode.value=mode;
    if(mode==='multi'){picked=new Set();rangeAnchor={...anchor};draftCopyKind='cells';preview.cv.focus({preventScroll:true});}
    else{picked=new Set([cellKey(anchor.r,anchor.c)]);rangeAnchor={...anchor};if(mode==='single')gridInputs.get(cellKey(anchor.r,anchor.c))?.focus({preventScroll:true});else preview.cv.focus({preventScroll:true});}
    selectionView();
  }
  function selectionView(){
    editModeBtn.classList.toggle('active',selectionMode.value==='single');selectModeBtn.classList.toggle('active',selectionMode.value==='multi');
    editModeBtn.setAttribute('aria-pressed',String(selectionMode.value==='single'));selectModeBtn.setAttribute('aria-pressed',String(selectionMode.value==='multi'));rangeModeBtn.classList.toggle('active',selectionMode.value==='range');rangeModeBtn.setAttribute('aria-pressed',String(selectionMode.value==='range'));
    copyWordsBtn.disabled=copyCellsBtn.disabled=clearSelectionBtn.disabled=!picked.size;
    copyWordsBtn.classList.toggle('active',draftCopyKind==='words'&&!!picked.size);copyCellsBtn.classList.toggle('active',draftCopyKind==='cells'&&!!picked.size);
    const {nr,nc}=tableDims(draft);for(const [key,input] of gridInputs)input.parentElement?.classList.toggle('picked-cell',picked.has(key));selectedLabel.textContent=picked.size+' cell'+(picked.size===1?'':'s')+' selected · '+nr+' × '+nc;
    drawPreview(preview.cv,draft,(c,t)=>{tableObject(c,t);c.save();c.strokeStyle='#167bd1';c.fillStyle='#167bd12b';c.lineWidth=Math.max(1.5,t.w/400);c.setLineDash([5,3]);const cw=t.w/nc,rh=t.h/nr;for(const key of picked){const [r,k]=key.split(':').map(Number);c.fillRect(k*cw,r*rh,cw,rh);c.strokeRect(k*cw+2,r*rh+2,Math.max(0,cw-4),Math.max(0,rh-4));}c.restore();});
    count.textContent=nr+' rows × '+nc+' columns';
  }
  function adjustGridStyle(){
    for(const [key,inp] of gridInputs){const [r,c]=key.split(':').map(Number),a=cellAppearance(draft,r,c);Object.assign(inp.style,{background:a.fill,color:a.color,fontFamily:a.font,fontSize:clamp(a.size*.65,12,20)+'px',fontWeight:a.bold?'bold':'normal',fontStyle:a.italic?'italic':'normal',textAlign:a.align,textDecoration:[a.underline?'underline':'',a.strike?'line-through':''].filter(Boolean).join(' ')||'none'});}
    selectionView();
  }
  let draftDrag=null;
  function startDraftDrag(e,r,c,surface){
    const cell={r,c},initial=new Set(picked);
    pickCell(r,c,e);preview.cv.focus({preventScroll:true});
    if(e.pointerType==='mouse'&&selectionMode.value==='multi'&&!e.shiftKey&&!e.ctrlKey&&!e.metaKey){
      draftDrag={pointer:e.pointerId,surface,start:cell,end:cell,initial,dragged:false};
      try{surface.setPointerCapture(e.pointerId);}catch{}
    }
  }
  function moveDraftDrag(e,cell){
    const g=draftDrag;if(!g||g.pointer!==e.pointerId||!cell)return;
    if(cell.r===g.end.r&&cell.c===g.end.c)return;
    g.dragged=true;g.end=cell;picked=addCellRange(g.initial,g.start,cell);anchor=cell;activeInput=gridInputs.get(cellKey(cell.r,cell.c))||null;selectionView();
  }
  function finishDraftDrag(e){if(draftDrag?.pointer===e.pointerId)draftDrag=null;}
  for(const surface of [gridScroll,preview.cv]){
    surface.addEventListener('pointerup',finishDraftDrag);
    surface.addEventListener('pointercancel',finishDraftDrag);
    surface.addEventListener('lostpointercapture',finishDraftDrag);
  }
  gridScroll.addEventListener('pointermove',e=>{
    if(draftDrag?.surface!==gridScroll)return;
    const input=document.elementFromPoint(e.clientX,e.clientY)?.closest?.('textarea.cell-editor');
    const cell=input&&gridScroll.contains(input)?{r:Number(input.dataset.row),c:Number(input.dataset.col)}:null;moveDraftDrag(e,cell);
  });
  function redrawGrid(){
    const {nr,nc}=tableDims(draft);gridInputs=new Map();const table=el('table','cell-grid rich-cell-grid'),head=el('thead'),tr=el('tr');tr.append(el('th','',''));
    for(let c=0;c<nc;c++){const th=el('th'),b=plainButton(String.fromCharCode(65+c),()=>{anchor.c=c;picked=new Set(scopeCells(draft,'column',null,anchor).map(p=>cellKey(p.r,p.c)));selectionView();});th.append(b);tr.append(th);}head.append(tr);table.append(head);
    const tbody=el('tbody');
    for(let r=0;r<nr;r++){const tr=el('tr'),th=el('th'),b=plainButton(String(r+1),()=>{anchor.r=r;picked=new Set(scopeCells(draft,'row',null,anchor).map(p=>cellKey(p.r,p.c)));selectionView();});th.append(b);tr.append(th);
      for(let c=0;c<nc;c++){const td=el('td'),inp=el('textarea','cell-editor');inp.value=draft.rows[r][c]??'';inp.rows=2;inp.dataset.row=String(r);inp.dataset.col=String(c);inp.setAttribute('aria-label','Row '+(r+1)+' column '+(c+1));gridInputs.set(cellKey(r,c),inp);
        inp.onpointerdown=e=>{if(e.shiftKey||e.ctrlKey||e.metaKey||selectionMode.value!=='single'){e.preventDefault();startDraftDrag(e,r,c,gridScroll);}else pickCell(r,c,e);};
        inp.onfocus=()=>{if(selectionMode.value==='single'&&!picked.has(cellKey(r,c)))pickCell(r,c);activeInput=inp;};
        inp.ondblclick=e=>{if(selectionMode.value!=='single'){e.preventDefault();anchor={r,c};switchSelectionMode('single');}};
        inp.oninput=()=>{const old=draft.rows[r][c]??'';const result=normalizeListDeletion(old,inp.value,getCellStyle(draft,r,c).marks,inp,getCellStyle(draft,r,c).textColors);draft.rows[r][c]=result.value;setCellStyle(draft,r,c,{marks:result.marks,textColors:result.textColors});selectionView();};

        td.append(inp);tr.append(td);
      }tbody.append(tr);
    }table.append(tbody);gridScroll.replaceChildren(table);adjustGridStyle();activeInput=gridInputs.get(cellKey(anchor.r,anchor.c))||null;
  }
  function previewCell(e){const rect=preview.cv.getBoundingClientRect(),{nr,nc}=tableDims(draft);return {r:clamp(Math.floor((e.clientY-rect.top)/rect.height*nr),0,nr-1),c:clamp(Math.floor((e.clientX-rect.left)/rect.width*nc),0,nc-1)};}
  preview.cv.addEventListener('pointerdown',e=>{const {r,c}=previewCell(e);if(!e.shiftKey&&!e.ctrlKey&&!e.metaKey&&selectionMode.value==='single'){pickCell(r,c,e);gridInputs.get(cellKey(r,c))?.focus({preventScroll:true});}else{e.preventDefault();startDraftDrag(e,r,c,preview.cv);}});
  preview.cv.addEventListener('pointermove',e=>{if(draftDrag?.surface===preview.cv)moveDraftDrag(e,previewCell(e));});
  preview.cv.addEventListener('dblclick',e=>{if(selectionMode.value!=='single'){anchor=previewCell(e);switchSelectionMode('single');}});
  const dims=designSection('Rows and columns'),rowCount=fieldInput('number',tableDims(draft).nr),colCount=fieldInput('number',tableDims(draft).nc);rowCount.min=1;rowCount.max=30;colCount.min=1;colCount.max=20;
  function restructure(rr,cc){restructureTable(draft,rr,cc);fitTableGeometry(draft);fixSelection();rowCount.value=String(rr.length);colCount.value=String(cc.length);sizeTiles();redrawGrid();}
  function indices(n){return Array.from({length:n},(_,i)=>i);}
  function insertRow(after){const {nr,nc}=tableDims(draft);if(nr>=30)return;const rr=indices(nr);rr.splice(anchor.r+(after?1:0),0,null);restructure(rr,indices(nc));}
  function insertCol(after){const {nr,nc}=tableDims(draft);if(nc>=20)return;const cc=indices(nc);cc.splice(anchor.c+(after?1:0),0,null);restructure(indices(nr),cc);}
  function deleteRows(){const d=tableDims(draft),remove=new Set([...picked].map(k=>Number(k.split(':')[0]))),rr=indices(d.nr).filter(r=>!remove.has(r));if(rr.length)restructure(rr,indices(d.nc));}
  function deleteCols(){const d=tableDims(draft),remove=new Set([...picked].map(k=>Number(k.split(':')[1]))),cc=indices(d.nc).filter(c=>!remove.has(c));if(cc.length)restructure(indices(d.nr),cc);}
  const sizePicker=el('div','table-size-picker'),sizeCaption=el('p','preview-help','Select a size or enter custom row and column counts.');
  function sizeTiles(){for(const b of sizePicker.children){const on=Number(b.dataset.r)<=Number(rowCount.value)&&Number(b.dataset.c)<=Number(colCount.value);b.classList.toggle('size-selected',on);} }
  for(let r=1;r<=5;r++)for(let c=1;c<=6;c++){const b=plainButton('',()=>{rowCount.value=String(r);colCount.value=String(c);sizeTiles();});b.dataset.r=String(r);b.dataset.c=String(c);b.setAttribute('aria-label',r+' rows by '+c+' columns');b.title=r+' × '+c;sizePicker.append(b);}
  rowCount.oninput=colCount.oninput=sizeTiles;sizeTiles();
  dims.body.append(sizePicker,sizeCaption,controlsRow(labelField('Rows',rowCount),labelField('Columns',colCount)),plainButton('Change table size',()=>{const d=tableDims(draft),r=clamp(Math.floor(Number(rowCount.value)||1),1,30),c=clamp(Math.floor(Number(colCount.value)||1),1,20);if((r<d.nr||c<d.nc)&&!confirm('Remove cells outside the new table size?'))return;restructure(Array.from({length:r},(_,i)=>i<d.nr?i:null),Array.from({length:c},(_,i)=>i<d.nc?i:null));}));
  function copyDraftSelection(){
    const area=selectionMode.value==='single'&&picked.size===1?gridInputs.get(cellKey(anchor.r,anchor.c)):null;
    const p=copyCellsOrWords(draft,picked,draftCopyKind,area);
    if(p)selectedLabel.textContent=draftCopyKind==='words'?'Words copied':'Cells copied';return p;
  }
  function pasteDraftCells(block){
    if(!validCellBlock(block))return;
    const chosen=[...picked].map(k=>k.split(':').map(Number)),r=chosen.length>1?Math.min(...chosen.map(p=>p[0])):anchor.r,c=chosen.length>1?Math.min(...chosen.map(p=>p[1])):anchor.c;
    pasteRichCellsAt(draft,r,c,block);anchor={r,c};fixSelection();const d=tableDims(draft);rowCount.value=String(d.nr);colCount.value=String(d.nc);sizeTiles();redrawGrid();preview.cv.focus({preventScroll:true});selectedLabel.textContent='Cells pasted';
  }
  function pasteDraftMatrix(rows){pasteCellsAt(draft,anchor.r,anchor.c,rows);fixSelection();const d=tableDims(draft);rowCount.value=String(d.nr);colCount.value=String(d.nc);sizeTiles();redrawGrid();preview.cv.focus({preventScroll:true});}
  const dlg=$('editor');
  function canCopyDraftSelection(target){
    const isCell=target?.matches?.('textarea.cell-editor');
    if(nativeTextControl(target)&&!isCell)return false;
    return !!picked.size&&!(isCell&&picked.size===1&&selectionMode.value==='single'&&target.selectionStart!==target.selectionEnd);
  }
  dlg.onkeydown=e=>{if((e.ctrlKey||e.metaKey)&&e.key.toLowerCase()==='c'&&canCopyDraftSelection(e.target))fallbackCopyShortcut(copyDraftSelection());};
  dlg.oncopy=e=>{if(canCopyDraftSelection(e.target))writeNativeClipboard(e,copyDraftSelection());};
  dlg.onpaste=e=>{
    const isCell=e.target?.matches?.('textarea.cell-editor');
    if(nativeTextControl(e.target)&&!isCell)return;
    const payload=richClipboard(e.clipboardData);
    if(payload?.kind==='cells'||payload?.kind==='object'&&payload.value.type==='table'){
      e.preventDefault();pasteDraftCells(payload.kind==='cells'?payload.value:cellBlockFromTable(payload.value));return;
    }
    if(payload?.kind==='words'){if(!isCell){e.preventDefault();pasteDraftMatrix([[payload.value]]);}return;}
    const matrix=pastedMatrix(e.clipboardData);
    if(matrix){e.preventDefault();pasteDraftMatrix(matrix);return;}
    const plain=e.clipboardData?.getData('text/plain')||'';
    if(!isCell&&plain){e.preventDefault();pasteDraftMatrix([[plain]]);}
  };
  gridActions.append(plainButton('Row above',()=>insertRow(false)),plainButton('Row below',()=>insertRow(true)),plainButton('Column left',()=>insertCol(false)),plainButton('Column right',()=>insertCol(true)),plainButton('Delete rows',deleteRows),plainButton('Delete columns',deleteCols),plainButton('Select all',()=>{picked=new Set(allCells(draft).map(p=>cellKey(p.r,p.c)));selectionView();}),plainButton('Paste cells',()=>{if(cellClipboard)pasteDraftCells(cellClipboard);}),plainButton('Clear selected cells',()=>{if(!picked.size)return;for(const {r,c} of scopeCells(draft,'selected',picked,anchor)){draft.rows[r][c]='';setCellStyle(draft,r,c,{marks:[],textColors:[]});}redrawGrid();}),count);
  const contents=designSection('Content templates',false),templateSelect=fieldSelect(tableTemplates.map(t=>[t.key,t.name]),draft.templateKey||'blank');
  contents.body.append(labelField('Optional starting layout',templateSelect),plainButton('Use template content',()=>{if(draft.rows.some(r=>r.some(v=>v.trim()))&&!confirm('Replace the current table text with this template?'))return;const t=tableTemplates.find(v=>v.key===templateSelect.value);draft.rows=clone(t.rows);draft.templateKey=t.key;draft.cellStyles={};draft.borderEdges={};draft.hasHeader=t.hasHeader;fitTableGeometry(draft);fixSelection();rowCount.value=String(draft.rows.length);colCount.value=String(draft.rows[0].length);sizeTiles();syncControls();redrawGrid();}),plainButton('Copy whole table',()=>{rememberCopiedObject(draft);writeClipboardButton(latestClipboard);selectedLabel.textContent='Table copied with its design';}),plainButton('Paste copied table',()=>{if(!tableClipboard)return;const old={id:draft.id,x:draft.x,y:draft.y,rotation:draft.rotation};draft={...clone(tableClipboard),...old};fixSelection();rowCount.value=String(draft.rows.length);colCount.value=String(draft.rows[0].length);sizeTiles();syncControls();redrawGrid();}));
  const looks=designSection('Table styles and colors'),gallery=el('div','table-skin-gallery'),controls={};looks.body.append(gallery);
  for(const t of TABLE_SKINS){const sample={...draft,...skinProps(t),rows:[['A','B','C'],['1','2','3'],['4','5','6']],cellStyles:{},borderEdges:{},w:620,h:350,size:38,align:'center'};gallery.append(templateCard(t.name,t.key,galleryPreview(c=>tableObject(c,sample)),()=>{Object.assign(draft,skinProps(t));draft.borderEdges={};syncControls();adjustGridStyle();}));}
  const appearance=controlsRow();for(const [name,k] of [['Header color','headerColor'],['Cell color','bodyColor'],['Band color','bandColor'],['Default border','borderColor']]){const x=control(name,'color',draft[k],v=>{draft[k]=v;adjustGridStyle();});controls[k]=x.input;appearance.append(x.label);}looks.body.append(appearance);
  const toggles=el('div','design-check-grid');for(const [label,k] of [['Header row','hasHeader'],['Total row','totalRow'],['First column','firstColumn'],['Last column','lastColumn'],['Banded rows','bandedRows'],['Banded columns','bandedCols']]){const l=checkboxControl(label,draft[k],v=>{draft[k]=v;adjustGridStyle();});controls[k]=l.children[0];toggles.append(l);}looks.body.append(toggles);
  const defaultMode=control('Table borders','select',draft.borderMode,v=>{draft.borderMode=v;adjustGridStyle();},BORDER_MODES);controls.borderMode=defaultMode.input;looks.body.append(defaultMode.label);
  function syncControls(){for(const [k,input] of Object.entries(controls)){if(input.type==='checkbox')input.checked=!!draft[k];else input.value=String(draft[k]);}weight.value=String(normalizeTableBorderWeight(draft.borderWeight));lineView();highlightTemplate(gallery,draft.skin||'');}
  const typography=designSection('Cell text formatting'),typScope=fieldSelect(SCOPE_OPTIONS,'all'),fontSelect=fieldSelect(CELL_FONTS.map(f=>[f,f]),draft.font),fontSize=fieldInput('number',draft.size),textColor=fieldInput('color',draft.color),align=fieldSelect([['left','Left'],['center','Center'],['right','Right']],draft.align),valign=fieldSelect([['top','Top'],['middle','Middle'],['bottom','Bottom']],draft.valign||'middle');
  fontSize.min=6;fontSize.max=80;
  function formatCells(prop,value){
    const cells=scopeCells(draft,typScope.value,picked,anchor);
    if(prop==='color'&&activeInput&&activeInput.selectionEnd>activeInput.selectionStart){
      const selectedCell=cells.find(({r,c})=>gridInputs.get(cellKey(r,c))===activeInput);
      if(selectedCell){
        const {r,c}=selectedCell,current=cellAppearance(draft,r,c);
        setCellStyle(draft,r,c,{textColors:setMarkRange(current.textColors,draft.rows[r][c].length,activeInput.selectionStart,activeInput.selectionEnd,value===current.color?null:value)});
        selectionView();return;
      }
    }
    if(typScope.value==='all'){draft[prop]=value;for(const {r,c} of cells)setCellStyle(draft,r,c,{[prop]:['color','bold','italic','underline','strike'].includes(prop)?value:undefined,...(prop==='color'?{textColors:[]}: {})});}
    else for(const {r,c} of cells)setCellStyle(draft,r,c,{[prop]:value,...(prop==='color'?{textColors:[]}: {})});
    adjustGridStyle();
  }
  typography.body.append(labelField('Apply text formatting to',typScope),controlsRow(labelField('Font',fontSelect),labelField('Size',fontSize),labelField('Text color',textColor)),controlsRow(labelField('Horizontal alignment',align),labelField('Vertical alignment',valign)));
  fontSelect.onchange=()=>formatCells('font',fontSelect.value);fontSize.onchange=()=>formatCells('size',clamp(Number(fontSize.value)||22,6,80));textColor.oninput=()=>formatCells('color',textColor.value);align.onchange=()=>formatCells('align',align.value);valign.onchange=()=>formatCells('valign',valign.value);
  // Explicit Apply allows using the already-selected value on a different cell/range.
  typography.body.append(plainButton('Apply text settings',()=>{for(const [k,v] of [['font',fontSelect.value],['size',clamp(Number(fontSize.value)||22,6,80)],['color',textColor.value],['align',align.value],['valign',valign.value]])formatCells(k,v);}));
  const textButtons=el('div','designer-actions');for(const [k,label] of [['bold','Bold'],['italic','Italic'],['underline','Underline'],['strike','Strike']])textButtons.append(plainButton(label,()=>formatCells(k,!cellAppearance(draft,anchor.r,anchor.c)[k])));typography.body.append(textButtons);
  const mark=fieldInput('color','#ffdb49');
  function markSelected(value){const cells=scopeCells(draft,typScope.value==='all'?'selected':typScope.value,picked,anchor);for(const {r,c} of cells){const text=draft.rows[r][c]??'',input=gridInputs.get(cellKey(r,c));let a=0,b=text.length;if(input===activeInput&&input.selectionEnd>input.selectionStart){a=input.selectionStart;b=input.selectionEnd;}setCellStyle(draft,r,c,{marks:setMarkRange(getCellStyle(draft,r,c).marks,text.length,a,b,value)});}selectionView();}
  typography.body.append(controlsRow(labelField('Text highlight',mark)),el('div','designer-actions'));const markBar=typography.body.children[typography.body.children.length-1];markBar.append(plainButton('Highlight words',()=>markSelected(mark.value)),plainButton('Clear highlighting',()=>markSelected(null)));
  const borders=designSection('Border editing'),borderScope=fieldSelect(SCOPE_OPTIONS,'all'),borderMode=fieldSelect(BORDER_MODES,'all'),weight=fieldInput('number',draft.borderWeight),lineStyle=fieldSelect([['solid','Solid'],['dashed','Dashed'],['dotted','Dotted'],['double','Double']],draft.borderStyle),borderColor=fieldInput('color',draft.borderColor),replace=fieldInput('checkbox','yes'),linePreview=el('div','line-preview');weight.min=.5;weight.max=12;weight.step=.5;replace.checked=true;
  const borderGallery=el('div','border-choices');
  for(const [value,name] of BORDER_MODES){const b=plainButton(name,()=>{borderMode.value=value;highlightTemplate(borderGallery,value);});b.dataset.template=value;const sample=galleryPreview(c=>tableObject(c,{...draft,w:620,h:350,rows:[['',''],['','']],cellStyles:{},borderEdges:{},hasHeader:false,firstColumn:false,lastColumn:false,totalRow:false,bandedRows:false,bandedCols:false,bodyColor:'#fff',borderColor:'#536c80',borderWeight:5,borderMode:value}));b.replaceChildren(sample,el('span','',name));borderGallery.append(b);}
  function lineView(){linePreview.style.borderTop=normalizeTableBorderWeight(weight.value)+'px '+lineStyle.value+' '+borderColor.value;}
  function commitBorderWeight(){const n=normalizeTableBorderWeight(weight.value);weight.value=String(n);lineView();return n;}
  weight.oninput=lineView;weight.onchange=commitBorderWeight;weight.onblur=commitBorderWeight;
  weight.addEventListener('keydown',e=>{if(e.key==='Enter')commitBorderWeight();});
  for(const inp of [lineStyle,borderColor]){inp.onchange=lineView;inp.oninput=lineView;}borderMode.onchange=()=>highlightTemplate(borderGallery,borderMode.value);lineView();highlightTemplate(borderGallery,'all');
  borders.body.append(controlsRow(labelField('Apply borders to',borderScope),labelField('Border layout',borderMode)),borderGallery,controlsRow(labelField('Weight (px)',weight),labelField('Line style',lineStyle),labelField('Border color',borderColor)),linePreview,labelField('Replace existing borders in this area',replace),controlsRow(plainButton('Set borders',()=>{const v={color:borderColor.value,width:commitBorderWeight(),style:lineStyle.value};setTableBorders(draft,scopeCells(draft,borderScope.value,picked,anchor),borderMode.value,v,replace.checked);selectionView();}),plainButton('Reset custom borders',()=>{draft.borderEdges={};selectionView();})));
  const shading=designSection('Cell shading'),shadeScope=fieldSelect(SCOPE_OPTIONS,'cell'),fill=fieldInput('color','#f8e6a6');
  shading.body.append(controlsRow(labelField('Apply to',shadeScope),labelField('Fill color',fill)),controlsRow(plainButton('Set shading',()=>{for(const {r,c} of scopeCells(draft,shadeScope.value,picked,anchor))setCellStyle(draft,r,c,{fill:fill.value});adjustGridStyle();}),plainButton('Remove shading',()=>{for(const {r,c} of scopeCells(draft,shadeScope.value,picked,anchor))setCellStyle(draft,r,c,{fill:undefined});adjustGridStyle();})));
  left.append(dims.box,looks.box,typography.box,borders.box,shading.box,contents.box);syncControls();redrawGrid();$('editor').showModal();
}
function editChart(o){
  finishText();let draft=chartDefaults(o?clone(o):{...base('chart',650,410),kind:'bar',title:'My chart',data:[['January',12],['February',20],['March',15],['April',25]],color:style.color}),data=draft.data.map(([k,v])=>[k,String(v)]);
  const {left,right}=designerShell(o?'Chart design':'Insert and design chart',o?'Apply design':'Insert chart',()=>{
    const clean=data.map(([label,v])=>{if(!label.trim()||v.trim()===''||!Number.isFinite(Number(v)))throw Error('Every chart row needs a label and a number.');return [label.trim(),Number(v)];});
    if(['pie','doughnut'].includes(draft.kind)&&(clean.some(r=>r[1]<0)||!clean.some(r=>r[1]>0)))throw Error('Pie and doughnut charts require nonnegative values and at least one positive value.');
    draft.data=clean;if(o){snapshot();Object.assign(o,draft);changed();}else add({...draft,id:id(),type:'chart'});
  });
  const prev=createPreview('Live chart preview','The preview updates as you change values, colors or styles.'),dataWrap=el('div','sheet-scroll designer-sheet'),actions=el('div','designer-actions'),warning=el('p','chart-warning'),count=el('span','sheet-count');right.append(prev.box,warning,el('div','section-label','Chart data'),dataWrap,actions);
  function update(){draft.data=data.map(([label,v])=>[label||'Unnamed',Number.isFinite(Number(v))?Number(v):0]);const bad=data.some(r=>!r[0].trim()||r[1].trim()===''||!Number.isFinite(Number(r[1]))),pie=['pie','doughnut'].includes(draft.kind);warning.textContent=bad?'Enter a label and number in each row.':pie&&(draft.data.some(r=>r[1]<0)||!draft.data.some(r=>r[1]>0))?'Pie and doughnut charts require nonnegative values.':'';drawPreview(prev.cv,draft,chartObject);count.textContent=data.length+' data points';}
  function redrawData(){const t=el('table','cell-grid chart-data rich-cell-grid'),head=el('thead'),tr=el('tr');for(const x of ['#','Category','Value','Color',''])tr.append(el('th','',x));head.append(tr);t.append(head);const body=el('tbody');const colors=chartColors(draft);
    data.forEach((r,i)=>{const row=el('tr');row.append(el('th','',String(i+1)));r.forEach((v,k)=>{const td=el('td'),inp=fieldInput(k===1?'number':'text',v);if(k===1)inp.step='any';inp.setAttribute('aria-label',(k?'Value ':'Category ')+(i+1));inp.oninput=()=>{data[i][k]=inp.value;update();};inp.onpaste=e=>{const raw=e.clipboardData?.getData('text/plain')||'';if(!raw.includes('\t'))return;e.preventDefault();const matrix=raw.replace(/\r/g,'').trimEnd().split('\n').map(l=>l.split('\t'));for(let r=0;r<matrix.length&&i+r<20;r++){while(data.length<=i+r)data.push(['','']);for(let c=0;c<matrix[r].length&&k+c<2;c++)data[i+r][k+c]=matrix[r][c];}update();redrawData();};td.append(inp);row.append(td);});
      const colorTd=el('td'),color=fieldInput('color',colors[i]||'#087d82');color.setAttribute('aria-label','Color '+(i+1));color.oninput=()=>{draft.pointColors[i]=color.value;update();};colorTd.append(color);row.append(colorTd);
      const td=el('td'),rm=plainButton('×',()=>{if(data.length<=1)return;data.splice(i,1);const next={};for(const [k,v] of Object.entries(draft.pointColors)){const n=Number(k);if(n!==i)next[n>i?n-1:n]=v;}draft.pointColors=next;update();redrawData();});rm.disabled=data.length===1;td.append(rm);row.append(td);body.append(row);});t.append(body);dataWrap.replaceChildren(t);}
  actions.append(plainButton('+ Data row',()=>{if(data.length<20){data.push(['','']);update();redrawData();}}),plainButton('Reset point colors',()=>{draft.pointColors={};update();redrawData();}),count);
  let legendCheckbox=null;const types=designSection('Chart type'),gallery=el('div','table-skin-gallery');for(const [k,n] of chartTemplates)gallery.append(templateCard(n,k,galleryPreview(c=>chartObject(c,{...draft,kind:k,w:620,h:350,title:'',showLegend:k==='pie'||k==='doughnut',data:[['A',12],['B',20],['C',15],['D',25]],pointColors:{}})),()=>{draft.kind=k;if(['pie','doughnut'].includes(k)){draft.showLegend=true;if(legendCheckbox)legendCheckbox.checked=true;}highlightTemplate(gallery,k);update();}));types.body.append(gallery);highlightTemplate(gallery,draft.kind);
  const colors=designSection('Colors and appearance'),paletteChoice=fieldSelect(Object.keys(CHART_PALETTES).map(k=>[k,k[0].toUpperCase()+k.slice(1)]),draft.paletteName),accent=fieldInput('color',draft.accent),bg=fieldInput('color',draft.chartBackground),fg=fieldInput('color',draft.color),border=fieldInput('color',draft.chartBorder);
  paletteChoice.onchange=()=>{draft.paletteName=paletteChoice.value;draft.accent=CHART_PALETTES[draft.paletteName][0];accent.value=draft.accent;draft.pointColors={};update();redrawData();};
  for(const [inp,key] of [[accent,'accent'],[bg,'chartBackground'],[fg,'color'],[border,'chartBorder']]){inp.oninput=()=>{draft[key]=inp.value;update();if(key==='accent')redrawData();};}
  colors.body.append(labelField('Color palette',paletteChoice),controlsRow(labelField('Accent / line',accent),labelField('Background',bg),labelField('Text',fg),labelField('Outline',border)));
  const numberControl=(title,key,min,max)=>{const i=fieldInput('number',draft[key]);i.min=min;i.max=max;i.step=1;i.oninput=()=>{draft[key]=clamp(Number(i.value)||min,min,max);update();};return labelField(title,i);};
  colors.body.append(controlsRow(numberControl('Outline width','chartBorderWeight',0,12),numberControl('Line weight','lineWeight',1,12),numberControl('Marker size','markerSize',0,16)));
  const labels=designSection('Chart title and text'),title=fieldInput('text',draft.title),font=fieldSelect(CELL_FONTS.map(f=>[f,f]),draft.font),x=fieldInput('text',draft.axisX),y=fieldInput('text',draft.axisY);
  for(const [i,k] of [[title,'title'],[font,'font'],[x,'axisX'],[y,'axisY']])i.oninput=()=>{draft[k]=i.value;update();};
  labels.body.append(labelField('Chart title',title),labelField('Font',font),controlsRow(numberControl('Title size','titleSize',10,64),numberControl('Label size','labelSize',8,36)),controlsRow(labelField('Horizontal axis title',x),labelField('Vertical axis title',y)));
  const options=designSection('Chart elements'),toggles=el('div','design-check-grid');for(const [label,k] of [['Data values','showValues'],['Category labels','showCategory'],['Gridlines','showGrid'],['Axis values and line','showAxes'],['Legend','showLegend'],['Pie percentages','showPercent']]){const item=checkboxControl(label,draft[k],v=>{draft[k]=v;update();});if(k==='showLegend')legendCheckbox=item.children[0];toggles.append(item);}
  const pos=fieldSelect([['right','Right'],['bottom','Bottom']],draft.legendPosition);pos.onchange=()=>{draft.legendPosition=pos.value;update();};options.body.append(toggles,labelField('Legend position',pos));
  left.append(types.box,colors.box,labels.box,options.box);update();redrawData();$('editor').showModal();
}
$('addText').onclick=()=>editText();$('addTable').onclick=()=>editTable();$('addChart').onclick=()=>editChart();function editSelected(){if(textEdit||cellEdit){finishText();return;}const o=getSelected();if(!o)return;if(o.type==='text')editText(o);if(o.type==='table'){const p=lastTableCell?.id===o.id?lastTableCell:{r:0,c:0};beginCellEdit(o,p.r,p.c);}if(o.type==='chart')editChart(o);}$('editSelected').onclick=editSelected;$('copyTableBtn').onclick=()=>{
  finishText();const t=copyTable();if(!t)return;
  // Also populate the system clipboard for Ctrl/Cmd+V where supported.
  // This is optional on local/offline browsers; Paste table always works.
  writeClipboardButton(latestClipboard);
};
$('pasteTableBtn').onclick=()=>{finishText();pasteTable();};
$('selectCellsMode').onclick=()=>setBoardCellMode(true);$('editCellsMode').onclick=()=>setBoardCellMode(false);$('clearCellSelection').onclick=clearBoardCellSelection;
for(const [button,kind] of [['copyCellWords','words'],['copySelectedCells','cells']]){
  const control=$(button);
  control.addEventListener('pointerdown',e=>{if(cellEdit)e.preventDefault();});
  control.onclick=()=>{const p=copyBoardCellsAs(kind);writeClipboardButton(p);if(!cellEdit)canvas.focus({preventScroll:true});};
}
$('tableDesign').onclick=()=>{
  const table=getSelected();
  if(table?.type==='table'&&tool==='select')editTable(table);
};$('chartDesign').onclick=()=>{const o=getSelected();if(o?.type==='chart')editChart(o);};
function isEditing(){return !!textEdit||!!cellEdit||$('editor').open||['INPUT','TEXTAREA','SELECT'].includes(document.activeElement?.tagName);}
document.addEventListener('keydown',e=>{if(isEditing())return;const mod=e.ctrlKey||e.metaKey,k=e.key.toLowerCase();if(mod&&k==='c'&&getSelected()){fallbackCopyShortcut(copyCurrentSelection());/* native copy event writes clipboard first */}else if(mod&&k==='z'){e.preventDefault();e.shiftKey?redo():undo();}else if(mod&&k==='y'){e.preventDefault();redo();}else if(mod&&k==='d'){e.preventDefault();$('duplicate').click();}else if(k==='delete'||k==='backspace'){e.preventDefault();remove();}else if(k==='escape'){selected=null;setTool('select');}else if(['arrowleft','arrowright','arrowup','arrowdown'].includes(k)&&getSelected()){e.preventDefault();snapshot();const o=getSelected(),n=e.shiftKey?10:2;o.x+=k==='arrowleft'?-n:k==='arrowright'?n:0;o.y+=k==='arrowup'?-n:k==='arrowdown'?n:0;changed();}});
function layout(){const sc=$('boardScroll'),padding=getComputedStyle(sc),pad=(parseFloat(padding.paddingLeft)||0)+(parseFloat(padding.paddingRight)||0);fitWidth=Math.max(100,sc.clientWidth-pad-2);$('canvasWrap').style.width=Math.round(fitWidth*zoom)+'px';$('zoomLabel').textContent=Math.round(zoom*100)+'%';syncInlineText();syncCellEditor();syncSelectionControls();}
function setBoardZoom(value,anchor,clientX,clientY){
  const sc=$('boardScroll'),box=sc.getBoundingClientRect();
  if(!anchor){clientX=box.left+sc.clientWidth/2;clientY=box.top+sc.clientHeight/2;anchor=point({clientX,clientY});}
  zoom=clamp(value,.5,maxZoom());layout();
  const rect=canvas.getBoundingClientRect();
  sc.scrollLeft=Math.max(0,(sc.scrollLeft||0)+rect.left+anchor.x*rect.width/W-clientX);
  sc.scrollTop=Math.max(0,(sc.scrollTop||0)+rect.top+anchor.y*rect.height/H-clientY);
}
$('zoomIn').onclick=()=>setBoardZoom(compactScreen()?zoom*1.35:zoom+.25);
$('zoomOut').onclick=()=>setBoardZoom(compactScreen()?zoom/1.35:zoom-.25);
$('fit').onclick=()=>{zoom=1;layout();$('boardScroll').scrollLeft=0;$('boardScroll').scrollTop=0;};
window.addEventListener('resize',()=>{zoom=Math.min(zoom,maxZoom());layout();updateVisibleHeight();});
function updateVisibleHeight(){const h=window.visualViewport?.height||window.innerHeight;if(h&&document.documentElement){const root=document.documentElement.style,height=Math.round(h)+'px',top=Math.max(0,Math.round(window.visualViewport?.offsetTop||0))+'px';if(root.getPropertyValue('--visible-height')!==height)root.setProperty('--visible-height',height);if(root.getPropertyValue('--visible-top')!==top)root.setProperty('--visible-top',top);}}
window.visualViewport?.addEventListener('resize',updateVisibleHeight);window.visualViewport?.addEventListener('scroll',updateVisibleHeight);updateVisibleHeight();
if(typeof ResizeObserver!=='undefined'){let prevWidth=0;const ro=new ResizeObserver(()=>{const width=$('boardScroll').clientWidth;if(width!==prevWidth){prevWidth=width;layout();}});ro.observe($('boardScroll'));}

function download(blob,ext,name=state.title){const url=URL.createObjectURL(blob),a=document.createElement('a');a.href=url;a.download=(name||'whiteboard').replace(/[<>:"/\\|?*]/g,'_')+'.'+ext;document.body.append(a);a.click();a.remove();setTimeout(()=>URL.revokeObjectURL(url),30000);}
async function exportCanvas(){
  finishText();const board=clone(state),sources=board.items.filter(o=>o.type==='image').map(o=>o.src);
  if(board.bg.type==='image')sources.push(board.bg.src);if(board.bg.type==='frame')sources.push(DEFAULT_BACKGROUND);
  await Promise.all(sources.map(src=>{const im=imageFor(src);return im.decode().catch(()=>{});}));
  const out=document.createElement('canvas');out.width=W*2;out.height=H*2;const c=out.getContext('2d');c.scale(2,2);render(c,false,board);return out;
}
function blobFrom(c,type,quality){return new Promise((resolve,reject)=>c.toBlob(b=>b?resolve(b):reject(Error('Export unavailable')),type,quality));}
// Offline PDF: embed the rendered canvas as a JPEG XObject in a single landscape page.
async function makePdf(c){const jpg=new Uint8Array(await (await blobFrom(c,'image/jpeg',.96)).arrayBuffer()), enc=new TextEncoder(), parts=[], offsets=[0];let length=0;const push=x=>{const a=typeof x==='string'?enc.encode(x):x;parts.push(a);length+=a.length;};const obj=(n,content)=>{offsets[n]=length;push(n+' 0 obj\n');push(content);push('\nendobj\n');};const pw=840,ph=pw*H/W;push('%PDF-1.4\n');obj(1,'<< /Type /Catalog /Pages 2 0 R >>');obj(2,'<< /Type /Pages /Kids [3 0 R] /Count 1 >>');obj(3,'<< /Type /Page /Parent 2 0 R /MediaBox [0 0 '+pw+' '+ph+'] /Resources << /XObject << /Im0 4 0 R >> >> /Contents 5 0 R >>');offsets[4]=length;push('4 0 obj\n<< /Type /XObject /Subtype /Image /Width '+c.width+' /Height '+c.height+' /ColorSpace /DeviceRGB /BitsPerComponent 8 /Filter /DCTDecode /Length '+jpg.length+' >>\nstream\n');push(jpg);push('\nendstream\nendobj\n');const content='q\n'+pw+' 0 0 '+ph+' 0 0 cm\n/Im0 Do\nQ\n';obj(5,'<< /Length '+enc.encode(content).length+' >>\nstream\n'+content+'endstream');const xref=length;push('xref\n0 6\n0000000000 65535 f \n');for(let n=1;n<=5;n++)push(String(offsets[n]).padStart(10,'0')+' 00000 n \n');push('trailer\n<< /Size 6 /Root 1 0 R >>\nstartxref\n'+xref+'\n%%EOF\n');return new Blob(parts,{type:'application/pdf'});}
for(const ext of ['png','pdf'])$(ext).onclick=async()=>{try{$(ext).disabled=true;status('Preparing '+ext.toUpperCase()+'…');const title=state.title;const c=await exportCanvas();download(ext==='png'?await blobFrom(c,'image/png'):await makePdf(c),ext,title);status(ext.toUpperCase()+' downloaded');}catch(e){status('Export failed');alert('Unable to export: '+e.message);}finally{$(ext).disabled=false;}};
refreshStyle();updateButtons();updatePageNavigation();layout();render();

// Portable project backups work even if browser storage is full.
$('backup').onclick=()=>{commitCurrentPage();try{download(new Blob([JSON.stringify(projectData())],{type:'application/json'}),'json','Whiteboard-Studio-Project');status('All pages saved in editable project');}catch(e){status('Project export failed');}};
$('restoreProject').onclick=()=>$('projectFile').click();
function validProject(s){
  if(!s||typeof s.title!=='string'||!s.bg||!Array.isArray(s.items)||s.items.length>10000)return false;
  if(!['frame','plain','grid','dots','ruled','dark','color','image'].includes(s.bg.type))return false;
  const validSrc=v=>typeof v==='string'&&/^data:image\/[a-zA-Z0-9.+-]+[;,]/.test(v);
  if(s.bg.type==='image'&&!validSrc(s.bg.src))return false;
  return s.items.every(o=>o&&typeof o.id==='string'&&['text','table','chart','image','pen','highlight','rect','circle','triangle','check','line','arrow',...extraShapes].includes(o.type)&&['x','y','w','h'].every(k=>Number.isFinite(o[k]))&&o.w>0&&o.h>0&&o.w<100000&&o.h<100000&&(o.rotation===undefined||Number.isFinite(o.rotation))&&
    (o.type!=='image'||validSrc(o.src))&&(o.type!=='text'||typeof o.text==='string'&&typeof o.font==='string'&&Number.isFinite(o.size))&&
    (o.type!=='table'||Array.isArray(o.rows)&&o.rows.length>0&&o.rows.length<=30&&o.rows.every(r=>Array.isArray(r)&&r.length<=20&&r.every(v=>typeof v==='string')))&&
    (o.type!=='chart'||Array.isArray(o.data)&&o.data.length>0&&o.data.length<=20&&o.data.every(r=>Array.isArray(r)&&typeof r[0]==='string'&&Number.isFinite(r[1])))&&
    (!['pen','highlight'].includes(o.type)||Array.isArray(o.points)&&o.points.length>0&&o.points.every(r=>Array.isArray(r)&&r.length===2&&r.every(Number.isFinite))));
}
$('projectFile').onchange=async e=>{const file=e.target.files[0];e.target.value='';if(!file)return;try{const doc=JSON.parse(await file.text());if(openProjectPages(doc))status('Project opened — '+pageEntries.length+' page'+(pageEntries.length===1?'':'s'));}catch(err){alert('Could not open project: '+err.message);}};

function setMobileTools(open){const grid=document.querySelector('.layout');grid.classList.toggle('tools-hidden',!open);$('mobileTools').textContent=open?'× Tools':'☰ Tools';$('mobileTools').setAttribute('aria-expanded',String(open));}
$('mobileTools').onclick=()=>setMobileTools($('mobileTools').getAttribute('aria-expanded')!=='true');
$('closeTools').onclick=()=>setMobileTools(false);
$('sidebar').addEventListener('click',e=>{if(!compactScreen())return;const button=e.target.closest?.('button');if(button&&button.id!=='closeTools'&&(button.dataset.tool||button.dataset.bg||['addText','addImage','addTable','addChart','uploadBackground','delete','duplicate','front','back','clear','undo','redo'].includes(button.id)))setMobileTools(false);},true);
$('mobileFormat').onclick=()=>{const grid=document.querySelector('.layout'),open=$('mobileFormat').getAttribute('aria-expanded')!=='true';grid.classList.toggle('format-open',open);$('mobileFormat').setAttribute('aria-expanded',String(open));$('mobileFormat').textContent=open?'Hide format':'Format';layout();};
$('copyItem').onclick=()=>{finishText();writeClipboardButton(copyCurrentSelection());};
$('pasteItem').onclick=()=>{finishText();pasteRichOnBoard(latestClipboard);};
function moveTouchCell(direction){if(!cellEdit)return;const {item:o,r,c}=cellEdit,d=tableDims(o),k=clamp(r*d.nc+c+direction,0,d.nr*d.nc-1);beginCellEdit(o,Math.floor(k/d.nc),k%d.nc);}
$('cellPrev').onclick=()=>moveTouchCell(-1);$('cellNext').onclick=()=>moveTouchCell(1);

function closeDrawingPanel(){const panel=$('drawingPanel');if(!panel||panel.hidden)return;panel.hidden=true;const group=$('drawingFormat').querySelector('.format-group');if(group)$('formatBar').prepend(group);for(const k of ['quickDrawing','quickAnnotation','openDrawing','openAnnotation'])$(k).classList.remove('active');}
function openDrawingPanel(mode){const panel=$('drawingPanel');panel.hidden=false;$('drawingHeading').textContent=mode==='drawing'?'Drawing editor':'Annotate editor';panel.dataset.mode=mode;const group=$('formatBar').querySelector('.format-group:not(.text-format)');if(group)$('drawingFormat').append(group);for(const k of ['quickDrawing','openDrawing'])$(k).classList.toggle('active',mode==='drawing');for(const k of ['quickAnnotation','openAnnotation'])$(k).classList.toggle('active',mode==='annotation');setMobileTools(false);setTool(mode==='drawing'?'pen':'highlight');layout();}
for(const k of ['quickDrawing','openDrawing'])$(k).onclick=()=>openDrawingPanel('drawing');for(const k of ['quickAnnotation','openAnnotation'])$(k).onclick=()=>openDrawingPanel('annotation');$('doneDrawing').onclick=()=>setTool('select');$('editorUndo').onclick=undo;$('editorRedo').onclick=redo;
