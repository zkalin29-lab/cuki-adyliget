import{r as $,s as C,ab as R,V as A,f as S,B as G,L as K,F as k,a as D,E as N,n as V,k as Y,m as Z,c6 as J,q as U,i as Q,bK as H,t as F}from"./dog-2HVDRR1D.js";import{a as X,t as oe,e as ae,g as I,h as se}from"./index-P6b-ixfs.js";const re={pigeon:1.4,sparrow:1.8,crow:1.4,drake:1.4,hen:1.4},ne=`
attribute float aPart;attribute float aMix;uniform float uFolded;attribute vec4 iPose1;attribute vec4 iPose2;
uniform vec3 uBodyP;uniform vec3 uHeadP;uniform vec3 uWingP;uniform vec3 uLegP;
vec3 rx(vec3 v,float a){float c=cos(a),s=sin(a);return vec3(v.x,v.y*c-v.z*s,v.y*s+v.z*c);}
vec3 ry(vec3 v,float a){float c=cos(a),s=sin(a);return vec3(v.x*c+v.z*s,v.y,-v.x*s+v.z*c);}
vec3 rz(vec3 v,float a){float c=cos(a),s=sin(a);return vec3(v.x*c-v.y*s,v.x*s+v.y*c,v.z);}
// w 1: a point, 0: a direction (normals ignore pivots and offsets).
vec3 posed(vec3 p,float w){
 float pt=aPart;vec3 rest=p;
 // Birds with folded wings of their own (part 6) show those on the ground and the open pair in the air.
 if(uFolded>.5&&pt>1.5&&(pt>5.5||pt<3.5)&&(pt>5.5)==(iPose1.z>.5)&&w>.5)return uBodyP;
 if(pt>.5&&pt<1.5){p=rx(p-uHeadP*w,iPose1.y)+uHeadP*w;p.z+=iPose2.y*w;}
 else if(pt>1.5&&pt<3.5&&uFolded>.5){float s=pt<2.5?1.:-1.;vec3 h=vec3(uWingP.x*s,uWingP.yz)*w;p=rz(p-h,iPose1.w*s)+h;}
 else if(pt>1.5&&pt<3.5){
  float s=pt<2.5?1.:-1.;vec3 q=vec3(p.x*s,p.y,p.z)-uWingP*w;
  // Folded (not flying): swept back, chord squeezed and moved out onto the flank so it hugs the body.
  float f=1.-iPose1.z;q=rz(ry(q,1.4*f),iPose1.w);q.x*=1.-.8*f;q+=uWingP*w;q.x+=f*uWingP.x*.2*w;q.y-=f*.01*w;p=vec3(q.x*s,q.y,q.z);
 }else if(pt>3.5&&pt<5.5){
  float s=pt<4.5?1.:-1.;vec3 h=vec3(uLegP.x*s,uLegP.y,uLegP.z)*w;
  p=rx(p-h,iPose2.z*s)+h;if(w>.5)p=h+(p-h)*iPose2.w;
  return p;
 }
 p=mix(rest,p,aMix); // one skin: the neck bends between body and head
 p=rx(p-uBodyP*w,iPose1.x)+uBodyP*w;p.y+=iPose2.x*w;return p;
}`,_=new Map;async function ie(t){return _.has(t)||_.set(t,fetch(X("models/bird_"+t+".json")).then(n=>n.json())),_.get(t)}function ce(t){const n=new G,h=new S,r=new Float32Array(t.col.length);for(let u=0;u<r.length;u+=3)h.setRGB(t.col[u],t.col[u+1],t.col[u+2],K),r[u]=h.r,r[u+1]=h.g,r[u+2]=h.b;return n.setAttribute("position",new k(t.pos,3)),n.setAttribute("normal",new k(t.nor,3)),n.setAttribute("color",new D(r,3)),n.setAttribute("aPart",new k(t.part,1)),n.setAttribute("aMix",new k(t.mix||t.part.map(()=>1),1)),n.setIndex(t.idx),n}const le=`
 {vec3 r=vCoat;vec2 q=vec2(atan(r.x,r.y-.02)*4.6,r.z*34.);q+=.22*vec2(sin(q.y*1.7+q.x),sin(q.x*2.3-q.y*.6));q.x+=.5*mod(floor(q.y),2.);
  vec2 id=floor(q),g=fract(q)-.5;float h=fract(sin(dot(id,vec2(12.9,78.2)))*43758.5),b=1.-smoothstep(.16,.42,length(g*vec2(1.25,.85)));
  float lie=smoothstep(-.02,.015,r.y)*(1.-smoothstep(.09,.13,r.y)*step(.06,r.z))*(1.-smoothstep(.0,.06,vColor.b-vColor.r*.62));
  diffuseColor.rgb*=1.+uMottle*lie*(.25-b*(.75+.55*h));}`;function fe(t,n,h=0){const r=N(new V({vertexColors:!0,roughness:.85,metalness:0,side:Y})),u={uMottle:{value:h},uFolded:{value:n?1:0},uBodyP:{value:new A(...t.body)},uHeadP:{value:new A(...t.head)},uWingP:{value:new A(...t.wing)},uLegP:{value:new A(...t.leg)}};return r.onBeforeCompile=p=>{Object.assign(p.uniforms,u),p.vertexShader=ne+`
`+p.vertexShader.replace("#include <beginnormal_vertex>","vec3 posedPos=posed(position,1.);vec3 objectNormal=normalize(posed(normal,0.));").replace("#include <begin_vertex>","vec3 transformed=posedPos;"),p.vertexShader=`varying vec3 vCoat;
`+p.vertexShader.replace("#include <uv_vertex>",`#include <uv_vertex>
vCoat=position;`),p.fragmentShader=`varying vec3 vCoat;uniform float uMottle;
`+p.fragmentShader.replace("#include <color_fragment>",`#include <color_fragment>
 if(uMottle>0.)`+le),Z||J(p,.16,.5)},r.customProgramCacheKey=()=>"bird-fur",r}async function ue(t,n,h){const r={},u=Object.keys(n);for(const e of u){const s=await ie(e),v=[s.lod0,s.lod1].map(c=>{const a=new $(ce(c),fe(c.pivot,c.folded,c.mottle),n[e]),i=new C(new Float32Array(n[e]*4),4),o=new C(new Float32Array(n[e]*4),4);return a.geometry.setAttribute("iPose1",i),a.geometry.setAttribute("iPose2",o),a.frustumCulled=!1,a.count=0,a.visible=!1,a.castShadow=!1,a.name="bird-"+e,a.instanceColor=new C(new Float32Array(n[e]*3),3),t.add(a),a});r[e]={lod:v,birds:[]}}const p=new R,M=new A,z=new S,d={add(e,s,v=!1){const c=e==="duck"?v?"hen":"drake":e,a=e==="duck",i=new U,o=re[c]*(.9+s()*.2),l=.88+s()*.24,m={root:i,kind:e,hen:v,sp:c,p:new Float32Array(8),on:0,flap:s()*6,k:o,shade:l,slot:-1};return i.scale.setScalar(o),m.update=(y,f,b,w=0)=>{const x=b==="fly",g=m.p;m.flap+=y*(x?26:0);const P=b==="peck"?Math.max(0,Math.sin(f*3+w))**4:0;let j=.25*P+(x?-.15:0),O=1.1*P+(b==="walk"?.2*Math.sin(f*10+w):0),B=0,E=b==="walk"?.02*Math.sin(f*10+w):0;if(a){const te=(f*.11+w*.37)%1,q=b==="swim"?Math.sin(Q.clamp((te-.8)/.2,0,1)*Math.PI)**.5:0;j=1*q,O=.5*q,B=.005*Math.sin(f*2+w)-.01*q,E=0}else b==="hop"&&(B=.035*Math.abs(Math.sin(f*9+w)));const ee=x?.2+.9*Math.sin(m.flap):-.1;g[0]=j,g[1]=O,g[2]=x?1:0,g[3]=ee,g[4]=B,g[5]=E,g[6]=b==="walk"?.5*Math.sin(f*10+w):0,g[7]=x?.001:1,m.on=d.frame},r[c].birds.push(m),m},frame:1,flush(e,s){d.frame++;const v=22*((h==null?void 0:h.far)??1);for(const c in r){const a=r[c],i=[0,0];for(const o of a.birds){if(o.on!==d.frame-1||!o.root.visible)continue;const l=o.root,m=Math.hypot(l.position.x-e,l.position.z-s)>v?1:0,y=a.lod[m],f=i[m]++;M.setScalar(o.k),p.compose(l.position,l.quaternion,M),y.setMatrixAt(f,p),z.setScalar(o.shade),y.setColorAt(f,z),y.geometry.attributes.iPose1.array.set(o.p.subarray(0,4),f*4),y.geometry.attributes.iPose2.array.set(o.p.subarray(4,8),f*4)}for(let o=0;o<2;o++){const l=a.lod[o];l.count=i[o],l.visible=i[o]>0,i[o]&&(l.instanceMatrix.needsUpdate=l.instanceColor.needsUpdate=!0,l.geometry.attributes.iPose1.needsUpdate=l.geometry.attributes.iPose2.needsUpdate=!0)}}},dispose(){for(const e in r)for(const s of r[e].lod)t.remove(s),s.geometry.dispose(),s.material.dispose(),s.dispose()}};return d}const de={cat:1.4,hedgehog:1.5,rat:1.6,mouse:1.9},pe=`
attribute float aPart;attribute float aMix;attribute vec4 iPose1;attribute vec4 iPose2;attribute vec4 iPose3;
uniform vec3 uBodyP;uniform vec3 uHeadP;uniform vec3 uTailP;uniform vec3 uLegF;uniform vec3 uLegB;
vec3 rx(vec3 v,float a){float c=cos(a),s=sin(a);return vec3(v.x,v.y*c-v.z*s,v.y*s+v.z*c);}
vec3 ry(vec3 v,float a){float c=cos(a),s=sin(a);return vec3(v.x*c+v.z*s,v.y,-v.x*s+v.z*c);}
// w 1: a point, 0: a direction. iPose1: body pitch, head pitch, head yaw, tail yaw. iPose2: body y,
// front swing, head forward, leg scale. iPose3: tail pitch, back swing, head y, symmetric legs.
vec3 posed(vec3 p,float w){
 float pt=aPart;vec3 rest=p;
 if(pt>.5&&pt<1.5){p=ry(rx(p-uHeadP*w,iPose1.y),iPose1.z)+uHeadP*w;p.z+=iPose2.z*w;p.y+=iPose3.z*w;}
 else if(pt>1.5&&pt<2.5){p=ry(rx(p-uTailP*w,iPose3.x),iPose1.w)+uTailP*w;}
 else if(pt>2.5){
  bool front=pt<4.5;float lat=(pt<3.5||(pt>4.5&&pt<5.5))?1.:-1.,sg=(pt<3.5||pt>5.5)?1.:-1.;
  vec3 hp=(front?uLegF:uLegB);hp.x*=lat;hp*=w;
  float a=(front?iPose2.y:iPose3.y)*mix(sg,1.,iPose3.w);
  p=rx(p-hp,a)+hp;if(w>.5)p=hp+(p-hp)*iPose2.w;
 }
 p=mix(rest,p,aMix); // one skin: near a joint it follows the body, further out the part
 p=rx(p-uBodyP*w,iPose1.x)+uBodyP*w;p.y+=iPose2.x*w;return p;
}`,L=new Map,he=t=>(L.has(t)||L.set(t,fetch(X("models/animal_"+t+".json")).then(n=>n.json())),L.get(t));function ve(t){const n=new G,h=new S,r=new Float32Array(t.col.length);for(let u=0;u<r.length;u+=3)h.setRGB(t.col[u],t.col[u+1],t.col[u+2],K),r[u]=h.r,r[u+1]=h.g,r[u+2]=h.b;return n.setAttribute("position",new k(t.pos,3)),n.setAttribute("normal",new k(t.nor,3)),n.setAttribute("color",new D(r,3)),n.setAttribute("aPart",new k(t.part,1)),n.setAttribute("aMix",new k(t.mix||t.part.map(()=>1),1)),n.setIndex(t.idx),n}const me=`
 {vec3 r=vCoat;float ax=abs(r.x),wob=.4*sin(r.y*47.+r.z*23.)+.15*sin(r.y*103.-r.z*61.),b;
  if(r.z<-.215)b=sin(length(r.yz-vec2(.19,-.2))*150.);
  else if(r.y<.125)b=sin(r.y*190.+r.z*25.)-.25;
  else if(r.z>.205)b=(r.y>.262?sin(ax*330.+1.5):sin((r.y-ax*.6)*330.)*step(.028,ax))-.1;
  else b=max(sin(r.z*150.+r.y*38.+wob)-.2-.5*smoothstep(.16,.10,r.y),1.-ax*110.);
  float lie=smoothstep(.095,.135,r.y)+step(r.z,-.12)*smoothstep(.04,.06,r.y)+step(.06,r.z)*smoothstep(.04,.06,r.y)*step(r.y,.12);
  diffuseColor.rgb*=1.-uTabby*smoothstep(-.1,.9,b)*min(lie,1.);}`;function ye(t,n=0){const h=N(new V({vertexColors:!0,roughness:.9,metalness:0,side:Y})),r=p=>({value:new A(...p)}),u={uTabby:{value:n},uBodyP:r(t.body),uHeadP:r(t.head),uTailP:r(t.tail),uLegF:r(t.leg),uLegB:r(t.legB)};return h.onBeforeCompile=p=>{Object.assign(p.uniforms,u),p.vertexShader=pe+`
`+p.vertexShader.replace("#include <beginnormal_vertex>","vec3 posedPos=posed(position,1.);vec3 objectNormal=normalize(posed(normal,0.));").replace("#include <begin_vertex>","vec3 transformed=posedPos;"),p.vertexShader=`varying vec3 vCoat;
`+p.vertexShader.replace("#include <uv_vertex>",`#include <uv_vertex>
vCoat=position;`),p.fragmentShader=`varying vec3 vCoat;uniform float uTabby;
`+p.fragmentShader.replace("#include <color_fragment>",`#include <color_fragment>
 if(uTabby>0.)`+me),Z||J(p,.22,.75)},h.customProgramCacheKey=()=>"animal-fur",h}async function be(t,n,h){const r={};for(const e in n){const s=await he(e),v=[s.lod0,s.lod1].map(c=>{const a=n[e],i=new $(ve(c),ye(c.pivot,c.tabby),a);for(const o of["iPose1","iPose2","iPose3"])i.geometry.setAttribute(o,new C(new Float32Array(a*4),4));return i.frustumCulled=!1,i.count=0,i.visible=!1,i.castShadow=!1,i.name="animal-"+e,i.instanceColor=new C(new Float32Array(a*3),3),t.add(i),i});r[e]={lod:v,list:[]}}const u=new R,p=new A,M=new S,z=Q.smoothstep,d={frame:1,add(e,s,v){const c=new U,a={root:c,kind:e,name:v,p:new Float32Array(12),on:0,stride:s()*6,k:de[e]*(.92+s()*.16),shade:.9+s()*.2};return c.scale.setScalar(a.k),a.update=(i,o,l,m,y=0)=>{const f=a.p,b=e==="cat",w=e==="hedgehog";a.stride+=i*l*(e==="mouse"?40:b?9:22);const x=Math.min(1,l/1.5),g=-.7*x*Math.sin(a.stride),P=b&&m==="sit";f[0]=(P?-.62:0)-(w?-.18*y:0),f[1]=(w?1.15*y:0)+(P?.5+.05*Math.sin(o*1.3):m==="sniff"?.3+.15*Math.sin(o*9):.05*Math.sin(o*1.3)*(1-y)),f[2]=.4*Math.sin(o*.7)*(1-x),f[3]=b?.25*Math.sin(o*2.2):.2*Math.sin(o*5),f[4]=(P?-.018:0)+.01*Math.abs(Math.sin(a.stride))*x-(w?.03*y:0),f[5]=P?.66:g,f[6]=w?-.058*y:0,f[7]=w?1.001-z(y,.4,.7):P?1.2:1,f[8]=b?P?-.5:-.15+.2*x:0,f[9]=P?-.8:g,f[10]=w?-.004*y:0,f[11]=P?1:0,a.on=d.frame},r[v].list.push(a),a},flush(e,s){d.frame++;const v=16*((h==null?void 0:h.far)??1);for(const c in r){const a=r[c],i=[0,0];for(const o of a.list){if(o.on!==d.frame-1||!o.root.visible)continue;const l=o.root,m=Math.hypot(l.position.x-e,l.position.z-s)>v?1:0,y=a.lod[m],f=i[m]++,b=y.geometry.attributes;p.copy(l.scale),u.compose(l.position,l.quaternion,p),y.setMatrixAt(f,u),M.setScalar(o.shade),y.setColorAt(f,M),b.iPose1.array.set(o.p.subarray(0,4),f*4),b.iPose2.array.set(o.p.subarray(4,8),f*4),b.iPose3.array.set(o.p.subarray(8,12),f*4)}for(let o=0;o<2;o++){const l=a.lod[o],m=l.geometry.attributes;l.count=i[o],l.visible=i[o]>0,i[o]&&(l.instanceMatrix.needsUpdate=l.instanceColor.needsUpdate=m.iPose1.needsUpdate=m.iPose2.needsUpdate=m.iPose3.needsUpdate=!0)}}},dispose(){for(const e in r)for(const s of r[e].lod)t.remove(s),s.geometry.dispose(),s.material.dispose(),s.dispose()}};return d}const we=["choc","cream","choc","blacktan","red"];let W=7;const T=()=>(W=Math.imul(W,1664525)+1013904223>>>0)/4294967296;async function xe(t){const n=[],h=d=>{const e=new U;return e.visible=!1,Object.assign(d,{root:e,update(){}})},r=Promise.all((oe.list||[]).map((d,e)=>ae(d.d,t,{coat:e?we[e%5]:"red",hair:e?d.d.hair:null,scarf:e%3===1&&{look:[[3042127,16050902],[3102096,15909195],[9057632,16050902]][(e/3|0)%3],tails:!1}}).then(s=>{d.d.realUpdate=s.update}).catch(s=>console.error("real/animals dog",s)))),u=[...I.flocks||[],...I.ducks||[]],p={},M=(d,e,s=Math.min(1,F.detail??1))=>s>=1||e===0||Math.floor((e+1)*s)>Math.floor(e*s);for(const d of u)d.birds.forEach((e,s)=>{if(!M(d.birds,s))return;const v=d.kind==="duck"?e.b.hen?"hen":"drake":d.kind;p[v]=(p[v]||0)+1});if(u.length){const d=await ue(t.scene,p,F),e=t.dog.root.position;for(const s of u)s.birds.forEach((v,c)=>{const a=v.b;a.root.removeFromParent(),a.root.traverse(i=>{var o;return(o=i.geometry)==null?void 0:o.dispose()}),H(a.root),v.b=M(s.birds,c)?d.add(s.kind,T,a.hen):h(a)});n.push({update(){d.flush(e.x,e.z)}})}const z=se.pack||[];if(z.length){const d=z.map((c,a)=>M(z,a)?c.kind==="cat"?["cat_ginger","cat_black","cat_grey"][Math.floor(T()*3)]:c.kind:null),e={};for(const c of d)c&&(e[c]=(e[c]||0)+1);const s=await be(t.scene,e,F),v=t.dog.root.position;z.forEach((c,a)=>{const i=c.a;i.root.removeFromParent(),i.root.traverse(o=>{var l;return(l=o.geometry)==null?void 0:l.dispose()}),H(i.root),c.a=d[a]?s.add(c.kind,T,d[a]):h(i)}),n.push({update(){s.flush(v.x,v.z)}})}return await r,{update(d){for(const e of n)e.update(d)}}}export{xe as setup};
