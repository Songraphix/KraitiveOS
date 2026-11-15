const IMG={"logo.png":"cf1865eb236495c91e45503680aca5256d1933d6","logo-cream.png":"ac8ab658ac84a9b8caaf3b8eb5828a12895b76ff","wordmark-cream.png":"0fe890941f368eeb4fdc7accfa4bb0462dbebb14","mark-outline-cream.png":"6a72ae51762eb248c7796d9126e23f116fa1443b","joseph.png":"dccf7de9ebb2939931d2ebf7c24772eab03b3dbf"};
const FM={C5:["Familjen Grotesk","Bold"],C6:["Familjen Grotesk","Bold"],C7:["Familjen Grotesk","Bold"],S3:["Geom","Light"],S4:["Geom","Regular"],S5:["Geom","Medium"],S6:["Geom","SemiBold"],S7:["Geom","Bold"],S8:["Geom","ExtraBold"],S9:["Geom","Black"],K4:["Caveat","Regular"],K5:["Caveat","Regular"],K6:["Caveat","Bold"],K7:["Caveat","Bold"]};
const F=k=>{const f=FM[k]||FM.S4;return{family:f[0],style:f[1]};};
await Promise.all([...new Set(Object.values(FM).map(f=>f.join("|")))].map(s=>{const[a,b]=s.split("|");return figma.loadFontAsync({family:a,style:b});}));
// Font variables: headlines are set in a stand-in until "Headline font" is switched to Coolvetica in Figma desktop.
const FV=await (async()=>{
  const cols=await figma.variables.getLocalVariableCollectionsAsync();
  let c=cols.find(x=>x.name==="KraitiveSon Fonts");
  const vars=c?(await figma.variables.getLocalVariablesAsync("STRING")).filter(v=>v.variableCollectionId===c.id):[];
  if(!c)c=figma.variables.createVariableCollection("KraitiveSon Fonts");
  const m=c.modes[0].modeId;
  const get=(name,val)=>{let v=vars.find(x=>x.name===name);if(!v){v=figma.variables.createVariable(name,c,"STRING");v.setValueForMode(m,val);}return v;};
  return{hf:get("Headline font","Familjen Grotesk"),hs:get("Headline style","Bold"),bf:get("Body font","Geom"),af:get("Accent font","Caveat")};
})();
const bindFont=(t,i,e,k)=>{const r=k[0];
  if(r==="C"){t.setRangeBoundVariable(i,e,"fontFamily",FV.hf);t.setRangeBoundVariable(i,e,"fontStyle",FV.hs);}
  else t.setRangeBoundVariable(i,e,"fontFamily",r==="K"?FV.af:FV.bf);};
const col=h=>({r:parseInt(h.slice(0,2),16)/255,g:parseInt(h.slice(2,4),16)/255,b:parseInt(h.slice(4,6),16)/255});
const al=h=>h.length>6?parseInt(h.slice(6,8),16)/255:1;
const paint=h=>({type:"SOLID",color:col(h),opacity:al(h)});
const rad=(n,r)=>{if(r===undefined)return;if(Array.isArray(r)){n.topLeftRadius=r[0];n.topRightRadius=r[1];n.bottomRightRadius=r[2];n.bottomLeftRadius=r[3];}else n.cornerRadius=r;};
let count=0;
function build(n,p){
  count++;
  if(n.t==="f"){
    const f=figma.createFrame();p.appendChild(f);
    f.name=n.n;f.x=n.x;f.y=n.y;f.resize(Math.max(n.w,0.01),Math.max(n.h,0.01));
    f.fills=n.bg?[paint(n.bg)]:[];rad(f,n.r);
    if(n.s){f.strokes=[paint(n.s.c)];f.strokeAlign="INSIDE";
      if(Array.isArray(n.s.w)){f.strokeTopWeight=n.s.w[0];f.strokeRightWeight=n.s.w[1];f.strokeBottomWeight=n.s.w[2];f.strokeLeftWeight=n.s.w[3];}else f.strokeWeight=n.s.w;
      if(n.s.d)f.dashPattern=[4,3];}
    if(n.sh)f.effects=[{type:"DROP_SHADOW",color:{...col(n.sh[0]),a:al(n.sh[0])},offset:{x:n.sh[1],y:n.sh[2]},radius:n.sh[3],spread:n.sh[4],visible:true,blendMode:"NORMAL"}];
    if(n.o!==undefined)f.opacity=n.o;
    f.clipsContent=!!n.clip;
    for(const c of n.k)build(c,f);
    return f;
  }
  if(n.t==="i"){
    const r=figma.createRectangle();p.appendChild(r);r.name=n.src.replace(".png","");
    r.x=n.x;r.y=n.y;r.resize(n.w,n.h);r.fills=[{type:"IMAGE",imageHash:IMG[n.src],scaleMode:"FILL"}];rad(r,n.r&&n.r.some(Boolean)?n.r:undefined);
    if(n.o!==undefined)r.opacity=n.o;return r;
  }
  if(n.t==="g"){
    const e=figma.createEllipse();p.appendChild(e);e.name="glow";
    e.resize(n.w*0.6,n.h*0.6);e.x=n.x+n.w*0.2;e.y=n.y+n.h*0.2;const gp=paint(n.c);gp.opacity*=0.62;e.fills=[gp];
    e.effects=[{type:"LAYER_BLUR",radius:Math.min(n.w,n.h)*0.3,visible:true}];return e;
  }
  if(n.t==="p"){
    const pts=n.pts.map(q=>q.join(",")).join(" ");
    const v=figma.createNodeFromSvg(`<svg width="${p.width}" height="${p.height}" viewBox="0 0 ${p.width} ${p.height}" xmlns="http://www.w3.org/2000/svg"><polygon points="${pts}" fill="#${n.c.slice(0,6)}"/></svg>`);
    p.appendChild(v);v.name="shape";v.x=0;v.y=0;return v;
  }
  if(n.t==="v"){
    const v=figma.createNodeFromSvg(n.svg);p.appendChild(v);v.name="graphic";v.x=n.x;v.y=n.y;return v;
  }
  if(n.t==="x"){
    const t=figma.createText();p.appendChild(t);
    const full=n.runs.map(r=>r[0]).join("");
    t.fontName=F(n.runs[0][1]);t.characters=full;
    let i=0;for(const r of n.runs){const e=i+r[0].length;if(e>i){t.setRangeFontName(i,e,F(r[1]));t.setRangeFontSize(i,e,r[2]);t.setRangeFills(i,e,[paint(r[3])]);t.setRangeLetterSpacing(i,e,{unit:"PIXELS",value:r[4]});if(r[5])t.setRangeTextCase(i,e,"UPPER");bindFont(t,i,e,r[1]);}i=e;}
    t.lineHeight=n.lh?{unit:"PIXELS",value:n.lh}:{unit:"AUTO"};
    t.name=full.replace(/\s+/g," ").slice(0,40);
    if(n.one){
      t.textAutoResize="WIDTH_AND_HEIGHT";
      if(n.rot!==undefined){
        const w=t.width,h=t.height;t.rotation=n.rot;
        const a=n.rot*Math.PI/180,c=Math.cos(a),s=Math.sin(a);
        t.x=n.cx-(c*w/2+s*h/2);t.y=n.cy-(-s*w/2+c*h/2);
      }else{
        const w=t.width;t.y=n.y;
        if(n.al==="C"||n.al==="R"){
          // fixed box keeps centre/right alignment when the headline font is swapped
          const b=Math.max(w,n.r-n.l);t.textAutoResize="HEIGHT";t.resize(b,t.height);
          t.textAlignHorizontal=n.al==="C"?"CENTER":"RIGHT";t.x=n.al==="C"?(n.l+n.r)/2-b/2:n.r-b;
        }else t.x=n.l;
      }
    }else{
      t.resize(n.w,t.height);t.textAutoResize="HEIGHT";
      t.textAlignHorizontal={L:"LEFT",C:"CENTER",R:"RIGHT"}[n.al];
      t.x=n.x;t.y=n.y;
    }
    return t;
  }
}
const made=[];
for(const pg of PAGES){
  const root=build(pg.root,figma.currentPage);
  root.name=pg.name;root.x=pg.px;root.y=pg.py;
  made.push({id:root.id,name:root.name});
}
return {pages:made,nodes:count};
