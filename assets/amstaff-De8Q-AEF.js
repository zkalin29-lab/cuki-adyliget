import{aI as nt,V as J,C as lt,j as X,k as Ct,a2 as W,t as I,ax as st,az as Ft,aS as Be,J as Yt,aP as Ne,aH as Y,m as Wt,X as kt,aA as re,aB as Ie,b5 as Ue,b6 as Ee,aD as je,aM as Ge,Q as He,c1 as Ve,ak as ct,a0 as Vt,B as ht,d as wt,aW as $e,K as we,aX as at,b2 as Bt,$ as Ke,bz as Xe,bp as Ye,W as Ze,a4 as Qe,I as Je,aV as to,aL as Zt,R as xe,r as ye,w as be,c2 as eo,b4 as oo,b7 as le,H as Dt,x as no}from"./phone-CA4LXjap.js";const d={windTime:{value:0},windDir:{value:new J(1,0)},windStrength:{value:1},sunDir:{value:new X(0,1,0)},sunColor:{value:new lt(1,1,1)},wet:{value:0},night:{value:0},fresh:{value:0},humid:{value:.2},graze:{value:0},damp:{value:0},mist:{value:0},fog:{value:0},lampKey:{value:new nt},gusts:{value:0},still:{value:new J(1e6,1e6)},passBy:{value:[new nt,new nt,new nt]},shook:{value:[new nt,new nt,new nt]}};let Nt=0;function zo(t,e){const n=(d.windTime.value-(t*.92+e*.39)/11)/7.5,a=Math.floor(n);return{since:(n-a)*7.5,force:.78+.22*Math.sin(a*2.4),n:a}}function Lo(t,e,n=0){d.windTime.value+=t;const a=d.windTime.value;Nt=.42*Math.sin(a*.13)+.18*Math.sin(a*.051+1.7),d.windDir.value.set(Math.cos(Nt),Math.sin(Nt)),d.windStrength.value=W.damp(d.windStrength.value,1+1.3*n,.8,t),e&&(d.sunDir.value.subVectors(e.position,e.target.position).normalize(),d.graze.value=.9*(1-W.smoothstep(d.sunDir.value.y,.12,.5)),d.damp.value=.36*d.fog.value,d.sunColor.value.copy(e.color).multiplyScalar(e.intensity))}const Do=`
 uniform float windTime,windStrength;uniform vec2 windDir;
 uniform float gusts;uniform vec2 still;
 // A gust: its front runs along the street at 11 m/s, one every 7.5 s, each of its own strength. x: how hard it pushes now (up in a second,
 // held, let go), y: the swing back and forth after it. The front's line is fixed, so the slow turning of the wind does not hurry or stop it.
 vec2 squall(vec2 p){
  float at=(windTime-(dot(p,vec2(.92,.39))+2.5*sin(dot(p,vec2(-.39,.92))*.13))/11.)/7.5,n=floor(at),f=(at-n)*7.5,g=max(f-2.3,0.);
  return vec2(smoothstep(0.,1.,f)*(1.-smoothstep(1.7,3.3,f)),sin(g*2.9)*exp(-g*.85)*smoothstep(0.,.5,g)*(1.-smoothstep(4.2,5.2,g)))*(.78+.22*sin(n*2.4))*gusts*(.6+.4*min(windStrength,2.));
 }
 vec2 windAt(vec2 p){
  float along=dot(p,windDir);
  float gust=.55+.45*sin(along*.19-windTime*1.6)*sin(along*.047+p.y*.031-windTime*.43);
  float flutter=sin(windTime*3.1+p.x*1.7+p.y*1.3)*.35+sin(windTime*4.7+p.x*.9-p.y*2.1)*.2;
  return windDir*(gust*.75+flutter*.35)*windStrength+windDir*squall(p).x*.85;
 }
 // How far a tree standing at p leans at the height h, in metres: near models and far pictures alike.
 vec2 leanAt(vec2 p,float h){
  vec2 s=squall(p);
  return (windAt(p)*.0022+windDir*(s.x*.0095-s.y*.0068)+vec2(-windDir.y,windDir.x)*(s.x*.0026*sin(windTime*2.3+p.x+p.y)+s.y*.0042))*h*h*min(1.,12./max(h,1.))*step(1.,distance(p,still));
 }
 // How much a gust shows at p, 0 to 1: the front of the same wave as a band some 20 m wide, bent and broken along its length.
 float gustBand(vec2 p){
  float along=dot(p,windDir)+5.*sin(dot(p,vec2(-windDir.y,windDir.x))*.09);
  float wave=sin(along*.19-windTime*1.6)*(.55+.45*sin(along*.047+p.y*.031-windTime*.43));
  return smoothstep(.45,.95,wave)*clamp(windStrength*.75-.25,0.,1.);
 }`,ko=`
 float hash2(vec2 p){p=fract(p*vec2(123.34,456.21));p+=dot(p,p+45.32);return fract(p.x*p.y);}
 // hash2 at the four corners of a cell, worked out together: the same numbers for about half the sums.
 float vnoise(vec2 p){vec2 i=floor(p),f=fract(p);f=f*f*(3.-2.*f);
  vec2 x=fract(vec2(i.x,i.x+1.)*123.34),y=fract(vec2(i.y,i.y+1.)*456.21);
  vec4 d=(x*(x+45.32)).xyxy+(y*(y+45.32)).xxyy,h=fract((x.xyxy+d)*(y.xxyy+d));
  h.xy=mix(h.xy,h.zw,f.y);return mix(h.x,h.y,f.x);}
 float fbm2(vec2 p){return vnoise(p)*.6+vnoise(p*2.3+7.1)*.28+vnoise(p*5.7+3.3)*.12;}`;d.cutA={value:new J(9,9)};d.cutB={value:new J(9,9)};d.cutRadius={value:0};d.cutFeather={value:.01};d.cutDepth={value:0};d.cutProj={value:new Ct};d.cutLens={value:new J};const Me=`
 uniform vec2 cutA,cutB,cutLens;uniform float cutRadius,cutFeather,cutDepth;uniform mat4 cutProj;
 float cutGlow=0.;
 float cutaway(vec3 view,float size){
  vec4 clip=cutProj*vec4(view,1.);
  vec2 p=clip.xy/clip.w;p.x*=cutProj[1][1]/cutProj[0][0];
  vec2 ab=cutB-cutA;float h=clamp(dot(p-cutA,ab)/max(dot(ab,ab),1e-6),0.,1.);
  float d=length(p-cutA-ab*h);
  float ahead=smoothstep(cutDepth-.25,cutDepth-.6,-view.z);
  // Kz: a soft light aura rather than a cut-out. The edge fades over a wide band, and the
  // surface around the opening glows warm, strongest at the rim.
  d/=size;
  float open=1.-smoothstep(cutRadius-cutFeather,cutRadius,d);
  cutGlow=ahead*(1.-smoothstep(cutRadius-cutFeather*.6,cutRadius+cutFeather*.9,d))*(1.-open*.6);
  float keep=1.-ahead*open;
  #ifdef USE_ALPHATEST
  if(cutLens.x>0.)keep*=smoothstep(cutLens.y,cutLens.x,length(view));
  #endif
  return keep;
 }
 float cutaway(vec3 view){return cutaway(view,1.);}`;function _o(t){Object.assign(t.uniforms,{cutA:d.cutA,cutB:d.cutB,cutRadius:d.cutRadius,cutFeather:d.cutFeather,cutDepth:d.cutDepth,cutProj:d.cutProj,cutLens:d.cutLens}),t.fragmentShader=t.fragmentShader.replace("#include <common>",`#include <common>
`+Me).replace("#include <alphatest_fragment>",`#include <alphatest_fragment>
 float cut=cutaway(-vViewPosition);if(cut<.999){cut=clamp(cut+(fract(52.9829189*fract(dot(gl_FragCoord.xy,vec2(.06711056,.00583715))))-.5)*1.2*cut*(1.-cut),0.,1.);}if(cut<.05)discard;diffuseColor.a*=cut;`).replace("#include <emissivemap_fragment>",`#include <emissivemap_fragment>
 totalEmissiveRadiance+=vec3(1.,.9,.7)*cutGlow*.12*(.25+.5*diffuseColor.rgb);`)}function Co(t,{floors:e=!1}={}){const n=t.onBeforeCompile,a=t.customProgramCacheKey,s=e?`
#ifndef FLAT_SHADED
 if(abs(dot(normalize(vNormal),(viewMatrix*vec4(0.,1.,0.,0.)).xyz))<.8)
#endif
`:"";return t.onBeforeCompile=function(r,c){n.call(this,r,c),Object.assign(r.uniforms,{cutA:d.cutA,cutB:d.cutB,cutRadius:d.cutRadius,cutFeather:d.cutFeather,cutDepth:d.cutDepth,cutProj:d.cutProj,cutLens:d.cutLens}),r.fragmentShader=r.fragmentShader.replace("#include <common>",`#include <common>
`+Me).replace("#include <alphatest_fragment>",`#include <alphatest_fragment>
`+s+" {float cut=cutaway(-vViewPosition,.62);if(cut<.999&&cut*1.15<.15+fract(52.9829189*fract(dot(gl_FragCoord.xy,vec2(.06711056,.00583715)))))discard;}")},t.customProgramCacheKey=function(){return a.call(this)+"|see-through"+(e?"-f":"")},t}d.openAt={value:new X};d.openTo={value:new J(0,1)};const Fo=`
 if(fadeOut>.003){
  // Short bands: along a wall that runs away from the lens a wide one covered a large part of the picture
  // with a grid of dots (review of 23 Dec, item 6).
  float side=smoothstep(.2,.65,dot(vWallP.xz-openAt.xz,openTo));
  float high=smoothstep(.35,.8,vWallP.y-openAt.y);
  if(fadeOut*side*high*1.04>.02+fract(52.9829189*fract(dot(gl_FragCoord.xy,vec2(.06711056,.00583715)))))discard;
 }`,rt=new X,ce=new X;function Po(t,e,n,a=1){const s=t.aspect||1;d.openAt.value.addVectors(e,n).multiplyScalar(.5),d.openAt.value.y=Math.min(e.y,n.y)-.25*a,d.openTo.value.set(t.position.x-d.openAt.value.x,t.position.z-d.openAt.value.z).normalize();const r=W.smoothstep((t.position.y-e.y)/(t.position.distanceTo(e)||1),.35,.65)*3.5;d.openAt.value.x-=d.openTo.value.x*r,d.openAt.value.z-=d.openTo.value.y*r,d.cutProj.value.copy(t.projectionMatrix);const c=z=>(rt.copy(z).project(t),new J(rt.x*s,rt.y)),f=c(e),m=c(n);d.cutA.value.copy(f),d.cutB.value.copy(m),ce.setFromMatrixColumn(t.matrixWorld,0).add(e);const u=c(ce).distanceTo(f);d.cutRadius.value=u*a*.9,d.cutFeather.value=u*a*.22,rt.copy(e).applyMatrix4(t.matrixWorldInverse);let x=-rt.z;rt.copy(n).applyMatrix4(t.matrixWorldInverse),d.cutDepth.value=Math.min(x,-rt.z);const g=t.userData.lensFade||0;d.cutLens.value.set(6*g,4.4*g)}const yt=t=>st&&!!I[t],Pt=!st&&!!I.dayFilm;Pt&&I.name==="mobile"&&(I.shadow=1536);const It=new URLSearchParams(location.search),Ae=!(It.has("xmas")&&It.get("xmas")!=="0")&&It.get("fog")!=="0",Ro=(Pt||Ae)&&I.name==="mobile",To=I.name!=="mobile"||Pt;Pt&&I.name==="mobile"&&!I.wet&&(I.wet={steps:8,reach:45});const ao=()=>{var t;return((t=Ge.now)==null?void 0:t.glow)===!1},fe={az:135,alt:29},ue=52,de=new X,pe=new He,gt=new X;let he=!1;function Oo(t){if(!yt("moonlight"))return;const e=t.position.distanceTo(de)>2.6||t.quaternion.angleTo(pe)>.6;if(de.copy(t.position),pe.copy(t.quaternion),!document.documentElement.classList.contains("show")||he&&!e||(he=!0,t.getWorldDirection(gt),Math.hypot(gt.x,gt.z)<.15))return;const n=Math.atan2(gt.x,-gt.z)*180/Math.PI,a=c=>Math.abs(((c-fe.az)%360+540)%360-180),s=n-ue,r=n+ue;fe.az=((a(s)<a(r)?s:r)+360)%360}const qo=[];function Wo(t){return yt("filmGrade")&&(t.onBeforeCompile=e=>{e.uniforms.dusk=d.night,e.fragmentShader=e.fragmentShader.replace("#include <common>",`#include <common>
uniform float dusk;`).replace("#include <emissivemap_fragment>",`#include <emissivemap_fragment>
 {float up=.5+.5*dot(normal,(viewMatrix*vec4(0.,1.,0.,0.)).xyz),rim=1.-abs(dot(normal,normalize(vViewPosition)));
  totalEmissiveRadiance+=dusk*(diffuseColor.rgb*(.05+.30*up*up)+vec3(.08,.13,.24)*up*rim*rim*rim);}`)},t.customProgramCacheKey=()=>"moon colour"),t}const Se=[],me=new Set;function Bo(t,e,n,a,s,r,c,f=.5){!yt("windowLight")||me.has(t)||(me.add(t),Se.push([e,n,a,s,r,c,f]),$t=!0)}let $t=!1;function No(t,e){if(!yt("windowLight"))return null;const n=140,a=I.far<1?52:80,s=new Ne;s.setAttribute("position",new Y([-1,0,0,1,0,0,1,0,1,-1,0,1],3)),s.setIndex([0,2,1,0,3,2]);const r=new Wt(new Float32Array(n*4),4),c=new Wt(new Float32Array(n*4),4),f=new Wt(new Float32Array(n*3),3);s.setAttribute("at",r),s.setAttribute("way",c),s.setAttribute("lie",f);const m=new kt(s,new Ft({uniforms:{night:d.night},transparent:!0,depthWrite:!1,side:Yt,premultipliedAlpha:!0,blending:je,blendEquation:Ee,blendSrc:Ue,blendDst:re,blendSrcAlpha:Ie,blendDstAlpha:re,vertexShader:`attribute vec4 at,way;attribute vec3 lie;uniform float night;varying vec3 vAt;varying float vK;varying float vWarm;
   void main(){float far=position.z,LONG=lie.z,half_=way.z*(1.+1.5*far)+.5;vec2 n=way.xy,s=vec2(-n.y,n.x);
    vec3 p=vec3(at.x+n.x*far*LONG+s.x*position.x*half_,mix(lie.x,lie.y,far)+.07,at.z+n.y*far*LONG+s.y*position.x*half_);
    vAt=vec3(position.x*half_,far,way.z*(1.+1.1*far));vWarm=way.w;
    vec4 mv=viewMatrix*vec4(p,1.);gl_Position=projectionMatrix*mv;
    vec4 near=projectionMatrix*vec4(mv.xyz*(1.-min(.5,.14/length(mv.xyz))),1.);if(near.w>.05)gl_Position.z=near.z/near.w*gl_Position.w;
    vK=at.w*night*(1.-smoothstep(${(a*.7).toFixed(1)},${a.toFixed(1)},-mv.z));}`,fragmentShader:`varying vec3 vAt;varying float vK,vWarm;
   void main(){float soft=.12+.75*vAt.y,x=abs(vAt.x);
    float a=1.-smoothstep(vAt.z-soft*.6,vAt.z+soft*.7,x);
    a*=1.-.5*(1.-smoothstep(.03,.09+.2*vAt.y,x)); // the shadow of the mullion, softer further out
    a*=smoothstep(0.,.13,vAt.y)*pow(1.-vAt.y,1.35);
    gl_FragColor=vec4(mix(vec3(1.9,.95,.3),vec3(1.8,1.1,.45),vWarm)*a*vK,0.);}`}));m.name="window light",m.frustumCulled=!1,m.renderOrder=2,s.instanceCount=0,t.add(m);let u=null,x=!1;return(g,z)=>{m.visible=d.night.value>.05,ao()!==x&&(x=!x,u=null);const C=Math.round(g/9)*1e3+Math.round(z/9);if(C===u&&!$t)return;u=C,$t=!1;const p=Se.map(h=>[(h[0]-g)**2+(h[2]-z)**2,h]).filter(h=>h[0]<a*a).sort((h,v)=>h[0]-v[0]).slice(0,x?24:n);p.forEach(([,[h,v,F,D,w,y,B]],l)=>{const k=e(h+D*.3,F+w*.3),_=Math.max(.8,v-k),P=Math.min(8.5,2.2+_*1.9);r.setXYZW(l,h,v,F,Math.min(1,2/_)),c.setXYZW(l,D,w,y/2,B),f.setXYZ(l,k,e(h+D*P,F+w*P),P)}),s.instanceCount=p.length,r.needsUpdate=c.needsUpdate=f.needsUpdate=!0}}const Io={w:7.4,h:4.1};function Uo(){return new Ft({uniforms:{night:d.night,fogged:d.fog,time:{value:0}},transparent:!0,depthWrite:!1,side:Yt,blending:Be,vertexShader:`varying vec2 vAt;varying float vK,vSeed;uniform float night,fogged;
   void main(){vec3 c=(modelMatrix*instanceMatrix*vec4(0.,0.,0.,1.)).xyz,to=cameraPosition-c;float d=length(to.xz);vec2 r=d>.01?vec2(to.z,-to.x)/d:vec2(1.,0.);
    float big=length(instanceMatrix[1].xyz);vAt=position.xy;vSeed=fract(c.x*.37+c.z*.73);
    vec3 p=c+vec3(r.x*position.x,position.y,r.y*position.x)*big;
    // Seen from above a cone is a disc, and standing in one there is nothing to see.
    // (In fog the air itself is lit, fog-night.js, and there is no snow to fall through the light.)
    vK=night*(1.-fogged)*smoothstep(2.5,7.,d)*(1.-smoothstep(48.,95.,d))*(1.-smoothstep(.5,1.3,to.y/max(d,.1)));
    gl_Position=projectionMatrix*viewMatrix*vec4(p,1.);if(vK<.01)gl_Position=vec4(2.,2.,2.,1.);}`,fragmentShader:`varying vec2 vAt;varying float vK,vSeed;uniform float time;
   float h(vec2 p){vec3 q=fract(p.xyx*.1031);q+=dot(q,q.yzx+33.33);return fract((q.x+q.y)*q.z);}
   void main(){float t=clamp(-vAt.y/${4.1},0.,1.),half_=.1+t*3.1,x=abs(vAt.x)/half_;if(x>1.)discard;
    float body=pow(1.-x*x,1.7)*(.9/(.16+t*1.9))*(1.-smoothstep(.62,1.,t));
    // Flakes: one to a cell of a slanted, falling grid.
    vec2 g=vec2(vAt.x*5.5+vSeed*17.+.6*sin(time*.5+vAt.y),vAt.y*3.4+time*2.6),i=floor(g),f=fract(g)-.5;float r=h(i);
    float fleck=step(.62,r)*smoothstep(.22,.05,length(f-vec2(r-.8,fract(r*7.)-.5)*.5));
    gl_FragColor=vec4(vec3(1.,.70,.38)*body*(.30+.8*fleck*(1.-t*.5))*vK,1.);}`})}const ze=new lt(.2,.26,.4),Le={transparent:!0,depthWrite:!1,blending:Ve,premultipliedAlpha:!0,fog:!1,polygonOffset:!0,polygonOffsetFactor:-2,polygonOffsetUnits:-4};let Ut;function so(t=.5){if(!Ut){const e=document.createElement("canvas");e.width=e.height=32;const n=e.getContext("2d"),a=n.createRadialGradient(16,16,0,16,16,16);a.addColorStop(0,"#fff"),a.addColorStop(.45,"#ccc"),a.addColorStop(1,"#000"),n.fillStyle=a,n.fillRect(0,0,32,32),Ut=new $e(e)}return new we({color:ze,alphaMap:Ut,opacity:t,...Le})}const $=1.6,io=5,ve=96;function Eo(t,e,n){const a=new Map,s=(u,x)=>{const g=Math.floor(u/ve)+","+Math.floor(x/ve);let z=a.get(g);return z||a.set(g,z={pos:[],edge:[]}),z},r=(u,x,g,z)=>{u.pos.push(x,n(x,g)+.05,g),u.edge.push(z)};for(const{ring:u,type:x}of e){if(x==="roof")continue;const g=u.length,z=u.map((p,h)=>{const v=u[(h+1)%g],F=p.distanceTo(v)||1;return[-(v.y-p.y)/F,(v.x-p.x)/F]}),C=s(u[0].x,u[0].y);u.forEach((p,h)=>{const v=u[(h+1)%g],F=p.distanceTo(v),[D,w]=z[h];if(F<.01)return;const y=Math.ceil(F/io);for(let k=0;k<y;k++){const _=k/y,P=(k+1)/y,b=p.x+(v.x-p.x)*_,U=p.y+(v.y-p.y)*_,j=p.x+(v.x-p.x)*P,N=p.y+(v.y-p.y)*P;r(C,b-D*.05,U-w*.05,0),r(C,b+D*$,U+w*$,1),r(C,j+D*$,N+w*$,1),r(C,b-D*.05,U-w*.05,0),r(C,j+D*$,N+w*$,1),r(C,j-D*.05,N-w*.05,0)}const[B,l]=z[(h+1)%g];if(D*l-w*B<-.05){let k=D+B,_=w+l;const P=Math.hypot(k,_)||1;k/=P,_/=P,r(C,v.x,v.y,0),r(C,v.x+D*$,v.y+w*$,1),r(C,v.x+k*$,v.y+_*$,1),r(C,v.x,v.y,0),r(C,v.x+k*$,v.y+_*$,1),r(C,v.x+B*$,v.y+l*$,1)}})}const c=new Ft({...Le,side:Yt,uniforms:{tint:{value:ze},strength:{value:ct?.5:.42}},vertexShader:"attribute float edge;varying float vEdge,vFar;void main(){vEdge=edge;vec4 p=modelViewMatrix*vec4(position,1.);vFar=-p.z;gl_Position=projectionMatrix*p;}",fragmentShader:"uniform vec3 tint;uniform float strength;varying float vEdge,vFar;void main(){float a=clamp(1.-vEdge,0.,1.);a=strength*a*a*(1.-smoothstep(70.,120.,vFar));gl_FragColor=vec4(mix(vec3(1.),tint,a),1.);}"}),f=new Vt;if(f.name="footings",ct){const u=[...a.values()].filter(w=>w.pos.length),x=new Float32Array(u.reduce((w,y)=>w+y.pos.length,0)),g=new Float32Array(x.length/3);let z=0;const C=u.map(w=>{x.set(w.pos,z*3),g.set(w.edge,z);const y=new ht;y.setAttribute("position",new Y(w.pos,3)),y.computeBoundingSphere();const B={from:z,count:w.pos.length/3,ball:y.boundingSphere};return z+=B.count,B}),p=new ht,h=new wt(new Uint32Array(z),1);p.setAttribute("position",new wt(x,3)),p.setAttribute("edge",new wt(g,1)),p.setIndex(h),p.setDrawRange(0,0);const v=new kt(p,c);v.renderOrder=1,v.frustumCulled=!1,f.add(v),t.add(f);let F=1e9,D=1e9;return(w,y)=>{if(Math.abs(w-F)<16&&Math.abs(y-D)<16)return;F=w,D=y;let B=0;for(const l of C)if(Math.hypot(l.ball.center.x-w,l.ball.center.z-y)<116+l.ball.radius)for(let k=0;k<l.count;k++)h.array[B++]=l.from+k;p.setDrawRange(0,B),h.needsUpdate=!0}}for(const u of a.values()){const x=new ht;x.setAttribute("position",new Y(u.pos,3)),x.setAttribute("edge",new Y(u.edge,1)),x.computeBoundingSphere();const g=new kt(x,c);g.renderOrder=1,f.add(g)}t.add(f);const m=ct?100:130;return(u,x)=>{for(const g of f.children){const z=g.geometry.boundingSphere;g.visible=Math.hypot(z.center.x-u,z.center.z-x)<m+z.radius}}}const ro="vec3(.88,.90,.93)";function lo(t){return st&&((t.defines??(t.defines={})).NO_SNOW=""),t}const co=`
#ifndef NO_SNOW
 {vec3 snowUp=(viewMatrix*vec4(0.,1.,0.,0.)).xyz,snowAt=cameraPosition+(vec4(-vViewPosition,0.)*viewMatrix).xyz;
  float up=dot(normalize(normal),snowUp);
  // The edge wanders a little, so a snow line never follows the slope exactly.
  float rag=sin(snowAt.x*3.1+sin(snowAt.z*2.3)*1.7)*sin(snowAt.z*2.7+sin(snowAt.x*1.9)*1.3);
  float snowOn=smoothstep(.36,.62,up+rag*.09);
  #ifdef SNOW_SHARE
  snowOn*=snowShare;
  #endif
  ${I.drift?`float heap=1.;
  // Phones: soft lumps and a finer grain near the lens, so snow on paving, roofs and benches is not a sheet of paper.
  if(snowOn>.02){float off=length(vViewPosition);vec2 q=snowAt.xz*vec2(1.7,2.3);
   heap=mix(.86,1.05,snowLump(q)*.65+snowLump(q*3.7+9.)*.35);
   if(off<14.)heap*=1.+(snowLump(snowAt.xz*21.)*.7+snowLump(snowAt.xz*47.)*.3-.5)*.2*(1.-smoothstep(5.,14.,off));}`:""}
  diffuseColor.rgb=mix(diffuseColor.rgb,${ro}*(.97+.03*rag)${I.drift?"*mix(vec3(heap),vec3(1.),vec3(0.,.12,.35))":""},snowOn);
  #ifdef STANDARD
  roughnessFactor=mix(roughnessFactor,.88,snowOn);metalnessFactor*=1.-snowOn;
  #endif
 ${I.snowLight?"snowLay=snowOn;":""}
 }
#endif
`;if(st&&I.snowLight&&!at.lights_pars_begin.includes("snowLay")){const t=`#if defined(IS_GROUND)||!defined(NO_SNOW)
`;at.lights_pars_begin+=`
`+t+`#ifdef ALL_SNOW
 float snowLay=1.; // a floor that is snow all over (cuki/home.js)
 #else
 float snowLay=0.;
 #endif
 vec3 snowDice(vec2 p){vec3 q=fract(p.xyx*vec3(.1031,.1030,.0973));q+=dot(q,q.yxz+33.33);return fract((q.xxy+q.yzz)*q.zyx);}
 // at: place on the ground plane. half_: halfway between eye and light, in the world. fine: metres a pixel covers.
 float snowSpark(vec2 at,vec3 half_,float fine){
  float cell=.011*exp2(max(0.,ceil(log2(fine*2.1/.011))));vec2 q=at/cell,c=floor(q);vec3 d=snowDice(c);
  vec2 lean=(d.xy-.5)*2.1;float face=dot(normalize(vec3(lean.x,1.,lean.y)),half_);
  return smoothstep(.9925,.9985,face)*max(0.,d.z-.5)*2.2*(1.-smoothstep(.08+.1*d.z,.2+.24*d.z,length(q-c-.3-.4*d.yx)));} // some large and bright, most small
 #endif
 `,at.lights_fragment_end+=`
`+t+`#if NUM_DIR_LIGHTS > 0
 {vec3 off=(vec4(-vViewPosition,0.)*viewMatrix).xyz;vec2 at=cameraPosition.xz+off.xz;float fine=sqrt(length(dFdx(off))*length(dFdy(off)));
  if(snowLay>.03){
   const vec3 Y=vec3(.3,.6,.1);
   vec3 to=directionalLights[0].direction,all=directionalLights[0].color,up=(viewMatrix*vec4(0.,1.,0.,0.)).xyz;
   #if NUM_DIR_LIGHTS == 1 && defined( RE_Direct )
    vec3 got=directLight.color;
   #else
    vec3 got=all;
   #endif
   float strong=dot(all,Y),lit=saturate(dot(got,Y)/max(strong,1e-4)),day=smoothstep(.95,1.1,all.r/max(all.b,1e-4)),face=saturate(dot(normal,to)*4.);
   float low=1.-smoothstep(.2,.62,dot(up,to)),clear=day*strong/(strong+.8)*snowLay;
   reflectedLight.indirectDiffuse*=mix(vec3(1.),mix(vec3(.59,.75,1.),vec3(.80,.88,.98),lit*face),clear);
   reflectedLight.directDiffuse*=mix(vec3(1.),mix(vec3(.97,.93,.87),vec3(.94,.72,.49),low),clear);
   float away=length(off);
   if(away<34.){
    vec3 V=-off/away,L=(vec4(to,0.)*viewMatrix).xyz;
    float here=smoothstep(.2,.6,snowLay)*(1.-smoothstep(16.,34.,away)),g=lit*face>.02?snowSpark(at,normalize(L+V),fine):0.;
    reflectedLight.directSpecular+=got*(g*here*face*2.2);
    // Under street lamps, which hang overhead.
    if(day<.5)reflectedLight.directSpecular+=reflectedLight.directDiffuse*(snowSpark(at+7.,normalize(vec3(V.x,V.y+1.1,V.z)),fine)*here*5.);
   }
  }}
 #endif
 #endif
 `}st&&I.drift&&!at.common.includes("snowLump")&&(at.common+=`
#ifndef NO_SNOW
 float snowHash(vec2 p){vec3 q=fract(p.xyx*.1031);q+=dot(q,q.yzx+33.33);return fract((q.x+q.y)*q.z);}
 float snowLump(vec2 p){vec2 i=floor(p),f=p-i;f*=f*(3.-2.*f);return mix(mix(snowHash(i),snowHash(i+vec2(1.,0.)),f.x),mix(snowHash(i+vec2(0.,1.)),snowHash(i+1.),f.x),f.y);}
#endif
`);st&&!at.emissivemap_fragment.includes("snowOn")&&(at.emissivemap_fragment=co+at.emissivemap_fragment);const fo=Array.from({length:6},()=>new nt);function jo(t){if(!st)return null;const e=Math.round((ct?1100:5200*I.detail)*(Bt?1.5:1)),n=ct?34:52,a=26,s=new Float32Array(e*3),r=new Float32Array(e*4);for(let p=0;p<e;p++)s.set([Math.random()*n,Math.random()*a,Math.random()*n],p*3),r.set([Math.random()*6.283,.75+Math.random()*.7,Math.random(),.6+Math.random()*.9],p*4);const c=new ht;c.setAttribute("position",new wt(s,3)),c.setAttribute("seed",new wt(r,4));const f={time:{value:0},drift:{value:new J},scale:{value:900},tone:{value:new lt},opacity:{value:1},lamps:{value:fo},lampGlow:{value:0}},m=new Ke(c,new Ft({uniforms:f,transparent:!0,depthWrite:!1,vertexShader:`attribute vec4 seed;uniform float time,scale;uniform vec2 drift;varying float vA;uniform vec4 lamps[6];uniform float lampGlow;varying float vLit;
   void main(){
    vec3 box=vec3(${n}.,${a}.,${n}.),p=position;
    p.y-=time*1.15*seed.y;p.xz+=drift*seed.y;
    p.x+=.35*sin(time*.9*seed.y+seed.x);p.z+=.35*cos(time*.7*seed.y+seed.x*2.);
    vec3 corner=cameraPosition-box*vec3(.5,.45,.5);
    p=corner+mod(p-corner,box);
    vLit=0.;
    if(lampGlow>.01)for(int i=0;i<6;i++){vec3 d=p-lamps[i].xyz;vLit+=lamps[i].w*(1.-smoothstep(.1,1.,d.y))/(1.+dot(d,d)*.04);}
    vLit=min(vLit,1.)*lampGlow;
    vec4 mv=viewMatrix*vec4(p,1.);
    gl_Position=projectionMatrix*mv;
    float px=scale*projectionMatrix[1][1]*${Bt?".05":".034"}*seed.w/max(-mv.z,.4);
    // Close to the lens a flake is a big soft blur; far off it keeps a pixel and a half and fades instead.
    // Under a lamp a flake catches the light: a little larger, so the cone reads from the dog's distance.
    gl_PointSize=clamp(px*(1.+.45*vLit),1.6+.9*vLit,scale*.022);
    vA=min(1.,px/1.6)*smoothstep(.5,1.6,-mv.z)*(1.-smoothstep(${(n*.36).toFixed(1)},${(n*.5).toFixed(1)},-mv.z));}`,fragmentShader:`uniform vec3 tone;uniform float opacity;varying float vA,vLit;
   void main(){float d=length(gl_PointCoord-.5)*2.,a=smoothstep(1.,.25,d)*vA*opacity*(1.+1.8*vLit);if(a<.01)discard;gl_FragColor=vec4(mix(tone,max(tone,vec3(2.9,2.1,1.2)),vLit),min(a,1.));}`}));m.name="snowfall",m.frustumCulled=!1,m.renderOrder=1001,t.add(m);const u=new lt(1.5,1.55,1.65),x=Bt?new lt(1.7,1.75,1.9).multiplyScalar(I.glow?.55:1):new lt(.34,.38,.48);let g=0;const z=new URLSearchParams(location.search).get("snowlight")!=="off",C=new J;return m.onBeforeRender=p=>{const h=p.getRenderTarget();f.scale.value=(h?h.height:p.getDrawingBufferSize(C).y)*.5},{get amount(){return g},update(p,h,v,F){g=W.damp(g,h,.5,p),f.time.value+=p;const D=d.windDir.value;f.drift.value.x+=D.x*v*.42*p,f.drift.value.y+=D.y*v*.42*p,f.tone.value.copy(u).lerp(x,F),f.opacity.value=.9,f.lampGlow.value=z?F:0,c.setDrawRange(0,Math.ceil(e*g)),m.visible=g>.01}}}function Kt(t,e,n){var P;t.updateMatrixWorld(!0);const a=t.matrixWorld.clone().invert(),s=[],r=new Map,c=[];t.traverse(b=>{var U,j;if(!b.isSkinnedMesh)if(b.isMesh){const N=(U=b.geometry)==null?void 0:U.attributes;if(!(N!=null&&N.position)||b.isInstancedMesh){Kt.warned||(Kt.warned=!0,console.warn("skinRig: left a part unmerged",b.name||b.type,(j=b.geometry)==null?void 0:j.type));return}N.normal||b.geometry.computeVertexNormals(),c.push(b)}else r.set(b,s.length),s.push(b)});const f=Object.keys(e),m=new Map(f.map(b=>[b,[]]));for(const b of c)(P=m.get(n(b)))==null||P.push(b);const u=[],x=[],g=[],z=[],C=[],p=[],h=[],v=[],F=new Ct,D=new Xe,w=new X,y=new lt;let B=!1;f.forEach((b,U)=>{const j=h.length;for(const N of m.get(b)){F.multiplyMatrices(a,N.matrixWorld),D.getNormalMatrix(F);const Q=N.geometry,S=Q.attributes.position,tt=Q.attributes.normal,et=Q.attributes.uv,ft=u.length/3,bt=r.get(N.parent);y.copy(N.userData.tint??N.material.color);for(let O=0;O<S.count;O++){w.fromBufferAttribute(S,O).applyMatrix4(F),u.push(w.x,w.y,w.z),w.fromBufferAttribute(tt,O).applyMatrix3(D).normalize(),x.push(w.x,w.y,w.z);const G=N.userData.uv;G?g.push(G[0],G[1]):g.push(et?et.getX(O):0,et?et.getY(O):0),z.push(y.r,y.g,y.b),C.push(bt,0,0,0),p.push(1,0,0,0)}if(Q.index)for(let O=0;O<Q.index.count;O++)h.push(ft+Q.index.getX(O));else for(let O=0;O<S.count;O++)h.push(ft+O);B||(B=N.castShadow),N.parent.remove(N)}h.length>j&&v.push([j,h.length-j,U])});const l=new ht;l.setAttribute("position",new Y(u,3)),l.setAttribute("normal",new Y(x,3)),l.setAttribute("uv",new Y(g,2)),l.setAttribute("color",new Y(z,3)),l.setAttribute("skinIndex",new Ye(C,4)),l.setAttribute("skinWeight",new Y(p,4)),l.setIndex(h);const k=f.length===1;if(!k)for(const[b,U,j]of v)l.addGroup(b,U,j);const _=new Ze(l,k?e[f[0]]:f.map(b=>e[b]));return _.castShadow=B,_.receiveShadow=!0,t.add(_),_.bind(new Qe(s)),_.computeBoundingSphere(),_.boundingSphere.radius*=1.4,_}function Go(t){t.traverse(e=>{var n;Rt.delete(e),e.userData.released=!0,e.isSkinnedMesh&&(e.geometry.dispose(),(n=e.skeleton)==null||n.dispose())})}const Rt=new Set,De=[],Xt=160;let K;function Ho(t,e=.3,n=e){ct&&t.traverse(a=>{a.isSkinnedMesh&&(a.castShadow=!1)}),e&&!t.userData.released&&(t.userData.blob=[e,n],Rt.add(t))}const Vo=t=>Rt.delete(t);function $o(t,e,n){De.push(new Ct().makeScale(e,1,n).premultiply(t))}function Ko(t){K||(K=new Je(uo(),po(ct?.85:.5),Xt),K.frustumCulled=!1,K.count=0,K.renderOrder=1,K.name="ground-blobs",t.add(K))}const uo=()=>new to(2,2).rotateX(-Math.PI/2).translate(0,.04,0),po=(t=.5)=>so(t),ho=new Ct,mo=new X,vo=t=>{for(;t;t=t.parent){if(!t.visible)return!1;if(t.isScene)return!0}return!1};function Xo(t,e,n=45){if(!K)return;let a=0;for(const s of De){if(a>=Xt)break;Math.abs(s.elements[12]-t)<n&&Math.abs(s.elements[14]-e)<n&&K.setMatrixAt(a++,s)}for(const s of Rt){if(a>=Xt)break;if(!vo(s))continue;s.updateWorldMatrix(!0,!1);const r=s.matrixWorld.elements;if(Math.abs(r[12]-t)>n||Math.abs(r[14]-e)>n)continue;const c=Math.hypot(r[0],r[1],r[2]),[f,m]=s.userData.blob;K.setMatrixAt(a++,ho.makeRotationY(Math.atan2(r[8],r[10])).scale(mo.set(f*c,1,m*c)).setPosition(r[12],r[13],r[14]))}K.count=a,K.instanceMatrix.needsUpdate=!0}const go=yt("edgeLight")?"mix(vec3(1.0, 0.8, 0.58), vec3(1.5, 1.8, 2.3), step(rimSun.r * 1.2, rimSun.b))":"vec3(1.0, 0.8, 0.58)";function Et(t,e=.32){lo(t);const n=t.onBeforeCompile;t.onBeforeCompile=(s,r)=>{n==null||n.call(t,s,r),s.fragmentShader=s.fragmentShader.replace("#include <lights_fragment_begin>",`#include <lights_fragment_begin>
#if NUM_DIR_LIGHTS > 0
{
  float rimEdge = pow(1.0 - saturate(dot(normal, geometryViewDir)), 3.0);
  float rimLit = smoothstep(-0.15, 0.6, dot(normal, directionalLights[0].direction));
  // With one sun, directLight still holds it as the shadows left it. (Taken straight from the light, the rim turned a dark
  // brown dog in a house's shade sandy gold.)
  #if NUM_DIR_LIGHTS == 1 && defined( RE_Direct )
  vec3 rimSun = directLight.color;
  #else
  vec3 rimSun = directionalLights[0].color;
  #endif
  reflectedLight.directDiffuse += rimSun * ${go} * (${e.toFixed(3)} * rimEdge * rimLit);
  // Where the sun is kept off, open sky takes its place: cool, far weaker, from above, so the figure still stands out of the shade.
  #if NUM_DIR_LIGHTS == 1 && defined( RE_Direct )
  vec3 rimSky = max(directionalLights[0].color - rimSun, vec3(0.0)) * vec3(0.62, 0.8, 1.0)${Ae?" * (1.0 - step(.5, keyLampAt[0].w))":""}; // a street lamp in fog has no sky behind it
  float rimUp = 0.5 + 0.5 * dot(normal, (viewMatrix * vec4(0.0, 1.0, 0.0, 0.0)).xyz);
  reflectedLight.directDiffuse += rimSky * (diffuseColor.rgb * (0.04 + 0.14 * rimUp) + ${(e*.11).toFixed(4)} * rimEdge * rimUp);
  #endif
}
#endif`)};const a=t.customProgramCacheKey.bind(t);return t.customProgramCacheKey=()=>a()+"|rim4"+e,t}const jt=new Map;function Qt(t,e,n){if(jt.has(t))return jt.get(t);const a=new Uint8Array(e*e*4);let s=7;const r=()=>(s=Math.imul(s,1664525)+1013904223>>>0)/4294967296,c=new Float32Array(e*e).fill(.5);n(c,e,r);for(let m=0;m<c.length;m++){const u=Math.max(0,Math.min(255,c[m]*255));a.set([u,u,u,255],m*4)}const f=new Zt(a,e,e);return f.wrapS=f.wrapT=xe,f.generateMipmaps=!0,f.minFilter=ye,f.magFilter=be,f.anisotropy=4,f.needsUpdate=!0,jt.set(t,f),f}const _t=(t,e,n)=>(n%t+t)%t*t+(e%t+t)%t,wo=()=>Qt("fur",128,(t,e,n)=>{for(let a=0;a<2600;a++){const s=Math.floor(n()*e),r=Math.floor(n()*e),c=3+Math.floor(n()*6),f=(n()-.5)*.5;for(let m=0;m<c;m++)t[_t(e,s,r+m)]+=f*(1-m/c)}}),Yo=()=>Qt("weave",64,(t,e,n)=>{for(let a=0;a<e;a++)for(let s=0;s<e;s++){const r=Math.sin(s/e*Math.PI*32),c=Math.sin(a/e*Math.PI*32),f=(Math.floor(s/2)+Math.floor(a/2))%2?r:c;t[_t(e,s,a)]=.5+.22*f*f-.06+.05*(n()-.5)}}),Zo=()=>Qt("gravel",128,(t,e,n)=>{t.fill(.35);for(let a=0;a<900;a++){const s=n()*e,r=n()*e,c=1+n()*2.6,f=.5+.4*n();for(let m=Math.floor(r-c);m<=r+c;m++)for(let u=Math.floor(s-c);u<=s+c;u++){const x=Math.hypot(u-s,m-r)/c;x<1&&(t[_t(e,u,m)]=Math.max(t[_t(e,u,m)],.35+f*Math.sqrt(1-x*x)*.6))}}}),xt=["asphalt","slabs","gravel","soil","grass","concrete","plaster","rooftiles","bitumen","brick","rubble","setts","wood","paint","metal","rock","rubber","court","sand","litter","chips","slate","cloth","fur","grime","canopy",...st?["snow","trodden","ice"]:[]],ge=(t,e,n)=>{const a=new Uint8Array(xt.length*4);for(let r=0;r<xt.length;r++)a.set([t,e,n,255],r*4);const s=new eo(a,1,1,xt.length);return s.needsUpdate=!0,s},Gt={color:{value:ge(255,255,255)},normal:{value:ge(128,128,200)},mean:{value:xt.map(()=>new X(1,1,1))}},xo=`
uniform mediump sampler2DArray photoC,photoN;uniform vec3 photoMean[${xt.length}];
vec3 photoDetail(vec2 uv,float layer){return texture(photoC,vec3(uv,layer)).rgb/photoMean[int(layer)];}
vec3 photoNR(vec2 uv,float layer){vec3 n=texture(photoN,vec3(uv,layer)).rgb;return vec3(n.xy*2.-1.,n.z);}
// Spec 052: the colour array's alpha is the depth map (1 = the top of the surface, 0 = the bottom of a
// joint). photoDeep() is photoDetail() darkened by up to k where shade collects in the gaps, in the same
// single read; phones have no depth map and get no shade.
vec3 photoDeep(vec2 uv,float layer,float k){vec4 c=texture(photoC,vec3(uv,layer));return c.rgb/photoMean[int(layer)]*(1.-k*(1.-smoothstep(.05,.55,c.a)));}
`,Qo=`
vec2 photoRelief(vec2 uv,float layer,vec2 slide,vec2 dx,vec2 dy){
 float h=1.,last=1.,lastH=1.,s=1.;
 for(int i=1;i<=6;i++){
  s=1.-float(i)/6.;h=textureGrad(photoC,vec3(uv+slide*(1.-s),layer),dx,dy).a;
  if(h>=s)break;
  last=s;lastH=h;
 }
 float a=last-lastH,b=h-s,t=clamp(a/max(a+b,1e-4),0.,1.);
 return uv+slide*(1.-mix(last,s,t));
}
`;function Jo(t,e,n){yo(t),t.vertexShader=`varying vec3 vRest,vRestN;
`+t.vertexShader.replace("#include <uv_vertex>",`#include <uv_vertex>
vRest=position;vRestN=normal;`),t.fragmentShader=t.fragmentShader.replace("#include <common>",`#include <common>
varying vec3 vRest,vRestN;`+xo).replace("#include <color_fragment>",`#include <color_fragment>
   {vec3 side=abs(vRestN);vec2 lie=vec2(1.,.3);vec2 at=side.y>max(side.x,side.z)?vRest.xz*lie:side.x>side.z?vRest.yz*lie:vRest.xy;
    diffuseColor.rgb*=mix(vec3(1.),photoDetail(at/${e.toFixed(3)},23.),${n.toFixed(2)});}`)}const yo=t=>{t.uniforms.photoC=Gt.color,t.uniforms.photoN=Gt.normal,t.uniforms.photoMean=Gt.mean},bo={cuki:{coat:9391915,shade:6961184,white:16051940,nose:7223859,iris:12879402},zuzu:{coat:13144924,shade:11039807,white:16183266,nose:3877414,iris:10119722}};function Ht(t,e=24){const n=[],a=[],s=[];for(let u=0;u<t.length;u++){const[x,g,z,C,p=0]=t[u];for(let h=0;h<=e;h++){const v=h*Math.PI*2/e;if(n.push(p+z*Math.cos(v),g+C*Math.sin(v),x),s.push(h/e,u/(t.length-1)),u&&h<e){const F=(u-1)*(e+1)+h,D=F+1;a.push(F,D,F+e+1,D,D+e+1,F+e+1)}}}const r=new ht;r.setAttribute("position",new Y(n,3)),r.setAttribute("uv",new Y(s,2)),r.setIndex(a),r.computeVertexNormals();const c=r.attributes.normal,f=new X,m=new X;for(let u=0;u<c.count;u+=e+1)f.fromBufferAttribute(c,u).add(m.fromBufferAttribute(c,u+e)).normalize(),c.setXYZ(u,f.x,f.y,f.z),c.setXYZ(u+e,f.x,f.y,f.z);return r}let Z;function ke(){if(Z)return Z;const t=new Uint8Array(4096*4);let e=53;for(let n=0;n<t.length;n+=4)e=Math.imul(1664525,e)+1013904223|0,t[n]=t[n+1]=t[n+2]=226+(e>>>27)*.9,t[n+3]=255;return Z=new Zt(t,64,64),Z.wrapS=Z.wrapT=xe,Z.generateMipmaps=!0,Z.minFilter=ye,Z.magFilter=be,Z.needsUpdate=!0,Z}function Mo(){const t=new Zt(new Uint8Array([0,0,0,255,255,255,255,255]),2,1);return t.magFilter=t.minFilter=no,t.needsUpdate=!0,t}const pt={};function Ao(){if(pt.coat)return pt;const t=wo().clone();return t.repeat.set(2,4),t.needsUpdate=!0,pt.coat=Et(new Dt({vertexColors:!0,map:ke(),roughness:.42,bumpMap:t,bumpScale:.18}),.42),pt.matte=Et(new Dt({vertexColors:!0,roughness:.62}),.38),pt.gloss=Et(new Dt({vertexColors:!0,roughness:.22,metalness:.2,emissive:16774108,emissiveIntensity:.55,emissiveMap:Mo()}),.3),pt}function tn(t={}){const e={...bo.cuki,...t},n=new Vt;n.userData.dog=!0;const a=(o,i=.62,M=0)=>new Dt({color:o,roughness:i,metalness:M}),s=a(e.coat,.42),r=a(e.shade,.42),c=a(e.white,.42);s.map=r.map=c.map=ke();const f=a(e.nose,.35),m=a(3809824,.5),u=a(4856864,.6),x=a(14446460,.45),g=a(e.iris,.2),z=a(1182730,.2),C=new we({color:16775647}),p=a(10396586,.3,.85),h=a(7106934,.7),v=a(10133670,.3,.7),F=a(3813420,.4),D=new oo(1,18,14),w=(o,i,M=0,L=0,A=0)=>(o.add(i),i.position.set(M,L,A),i),y=(o,...i)=>w(o,new Vt,...i),B=(o,i,M,...L)=>{const A=w(o,new kt(i,M),...L);return A.castShadow=!0,A},l=(o,i,M,L,A,V,R,q)=>{const T=B(o,D,i,M,L,A);return T.scale.set(V,R,q),T},k=y(n),_=[0,.74,.28],P=y(k,..._),b=y(P,-0,-.74,-.28);B(b,Ht([[-.5,.8,0,0],[-.485,.8,.1,.11],[-.44,.795,.17,.18],[-.35,.79,.2,.21],[-.22,.78,.195,.2],[-.08,.765,.205,.23],[.06,.75,.22,.27],[.18,.745,.23,.29],[.29,.755,.225,.28],[.38,.78,.2,.25],[.45,.815,.15,.19],[.49,.845,.07,.1],[.505,.855,0,0]]),s);for(const o of[-1,1])l(b,s,.125*o,.82,.27,.1,.17,.15),l(b,s,.125*o,.79,-.35,.095,.19,.17);l(b,c,0,.66,.4,.15,.21,.1),l(b,c,0,.5,.25,.12,.07,.17),l(b,c,0,.83,.46,.1,.12,.07);const U=y(b,0,.93,.38);U.rotation.x=-.85,l(U,s,0,0,.12,.155,.165,.27),l(U,c,0,-.1,.15,.095,.07,.19);const j=y(U,0,0,.2),N=new le(.012,.0045,5,8);for(let o=0;o<30;o++){const i=o/30*Math.PI*2;B(j,N,p,Math.cos(i)*.158,Math.sin(i)*.167,0).rotation.set(0,o%2?Math.PI/2:0,i)}l(j,p,0,-.185,.02,.018,.018,.018);const Q=[0,1.14,.58],S=y(b,...Q);S.scale.setScalar(1.12),B(S,Ht([[-.16,.06,0,0],[-.14,.06,.11,.1],[-.08,.065,.18,.15],[0,.06,.205,.165],[.07,.045,.195,.15],[.12,.02,.165,.13],[.16,-.005,.14,.118],[.21,-.015,.132,.108],[.255,-.02,.12,.092],[.28,-.022,.088,.066],[.295,-.024,0,0]]),s);for(const o of[-1,1])l(S,s,.12*o,-.035,.03,.075,.085,.1),l(S,s,.075*o,.125,.105,.045,.018,.04).rotation.z=.15*o,l(S,s,.078*o,-.07,.2,.05,.052,.075);l(S,r,0,.2,-.02,.03,.012,.1),l(S,c,0,.082,.19,.012,.008,.07).rotation.x=.25,l(S,f,0,.018,.283,.047,.036,.03);const tt=y(S,0,-.075,.08);l(tt,c,0,-.02,.1,.092,.052,.12),l(tt,u,0,.02,.11,.08,.02,.1);const et=y(tt,0,.02,.12);et.scale.z=.4,l(et,x,0,0,.06,.055,.016,.1);for(const o of[-1,1])l(tt,m,.075*o,.025,.13,.012,.012,.07);const ft=[],bt=[];for(const o of[-1,1]){const i=y(S,.112*o,.072,.142);l(i,g,0,0,0,.033,.034,.026),l(i,z,0,0,.015,.017,.018,.014),l(i,C,-.007*o,.013,.022,.007,.008,.006).userData.uv=[1,.5],ft.push(i);const M=y(S,.145*o,.12,-.07);l(M,s,0,.045,0,.02,.06,.065),M.rotation.set(-.55,.25*o,-.8*o);const L=y(M,0,.09,0);L.rotation.x=-1.7,l(L,r,0,.025,0,.018,.035,.05),bt.push({ear:M})}const O=[];for(const o of[-1,1])for(const i of[!0,!1]){const M=[.125*o,i?.7:.72,i?.28:-.35],L=y(k,...M);i?(l(L,s,0,-.15,0,.078,.22,.088),l(L,s,-.01*o,0,.01,.09,.14,.11)):(l(L,s,0,-.1,-.03,.1,.24,.15),l(L,s,-.01*o,.03,-.01,.1,.15,.16));const A=y(L,0,-.34,i?0:-.06);i?(l(A,s,0,.02,0,.066,.11,.07),l(A,c,0,-.17,.005,.062,.14,.066),l(A,c,0,-.335,.04,.068,.035,.085)):(l(A,s,0,-.12,.035,.06,.22,.068),l(A,s,0,-.335,.05,.062,.035,.08),l(A,c,0,-.34,.105,.05,.025,.034));for(const V of[-1,0,1])l(A,F,.022*V,-.355,i?.12:.135,.008,.008,.012);O.push({upper:L,lower:A,phase:o*(i?1:-1),front:i,base:M})}const G=y(b,0,.83,-.49),Tt=y(G);Tt.rotation.y=Math.PI,B(Tt,Ht([[0,0,.045,.045],[.1,-.03,.038,.038],[.2,-.075,.03,.03],[.3,-.13,.022,.022],[.38,-.19,.015,.015],[.43,-.235,.008,.008],[.45,-.25,0,0]],12),s),l(Tt,c,0,-.235,.425,.012,.012,.025);const Mt=y(b);if(t.harness){for(const o of[.28,.02])B(Mt,new le(1,.03,6,28),h,0,o===.28?.76:.765,o).scale.set(.245,o===.28?.3:.28,1);l(Mt,h,0,1.04,.15,.05,.02,.17),l(Mt,v,0,1.065,.08,.025,.015,.02)}let ot=0,H=0,ut=0,At=0,St=0,Ot=0;const qt=new X;function _e(o){if(!o){St=0;return}n.worldToLocal(qt.copy(o)),St=W.clamp(Math.atan2(qt.x,qt.z),-.25,.25)}const it={dt:0,speed:0,time:0,greeting:0,sprinting:!1,glance:0,lie:0,sit:0,wag:0,acts:null};function Ce(o,i,M,L=0,A=!1){Object.assign(it,{dt:o,speed:i,time:M,greeting:L,sprinting:A,lie:0,sit:0}),ut=W.damp(ut,A?1:0,10,o),H=W.damp(H,Math.min(i/1.2,1),16,o),ot+=o*Math.min(i*5.6/Math.max(.45,H),18+4*ut);const V=W.smoothstep(i,2.6,3.4),R=Math.sin(ot)**2*H;P.position.set(_[0],_[1]+(.02+.04*V+.03*ut)*R+.005*Math.sin(M*2.4),_[2]),P.rotation.z=.025*Math.sin(ot)*H;for(const{upper:vt,lower:qe,phase:se,front:We,base:ie}of O){const zt=se*Math.cos(ot)*H,Lt=Math.max(0,-se*Math.sin(ot))*H;vt.position.set(...ie),vt.rotation.set(-(.42+.16*V+.14*ut)*zt-.3*Lt,0,0),qe.rotation.set(We?.7*Lt:-.2*zt+.55*Lt,0,0),vt.position.y=ie[1]-.04*zt*zt+.025*Lt}S.rotation.x=.05*Math.sin(ot*2)*H+.1*Math.sin(M*2.3)*(1-H),S.position.set(...Q);const q=i<.05;At=W.damp(At,q?St:0,q&&St?15:12,o),S.rotation.y=.16*Math.sin(M*1.3)*(1-H)*(1-Math.min(1,Math.abs(At)*6))+At;const T=(1-H)*(1-L)*Math.max(0,Math.sin(M*1.2-1))**6;S.rotation.x+=.55*T+.22*L*Math.sin(M*7),S.position.y-=.12*T,S.rotation.z=.12*L+.04*(1-H)*Math.sin(M*1.3);const E=1-.94*Math.max(0,1-Math.abs(M%4.7-3.3)*12);for(const vt of ft)vt.scale.y=E;Ot=W.damp(Ot,T,10,o),P.rotation.x=(.05*V+.04*ut)*Math.sin(ot*2)+.06*Ot+.08*L,G.rotation.y=(.22+.2*H+.7*L)*Math.sin(M*8+ot*.14),G.rotation.x=.15-.25*H-.35*L+.05*Math.sin(M*3.5),k.rotation.set(0,0,0),k.position.set(0,0,0),Te(o,M,H)}const dt=new Map,Jt={bow:1.8,tilt:1.3,shake:1.1,yawn:1.7,grin:2.5,sit:4,flop:6};let te=0,mt=0;function Fe(o,i={}){if(o==="wag"){te=W.clamp(i.tier??2,0,3);return}Jt[o]&&dt.set(o,{t:0,dur:Jt[o],hold:!!i.hold,side:i.side??(Math.random()<.5?-1:1)})}function Pe(o){const i=dt.get(o);i&&(i.hold=!1,i.t=Math.max(i.t,i.dur-.4))}const Re=()=>dt.keys().next().value??null,ee=(o,i,M=.25,L=.3)=>W.smoothstep(o,0,M)*(1-W.smoothstep(o,i-L,i));function Te(o,i,M){const L=1-M;if(mt=W.damp(mt,te,5,o),it.wag=mt,it.acts=dt,mt>.01){const R=Math.min(mt,3),q=5+4*Math.min(R,2);G.rotation.y+=(.2+.18*R)*Math.min(1,R)*Math.sin(i*q*2),G.rotation.x-=.25*Math.min(1,R),P.rotation.y=.06*Math.max(0,R-2)*Math.sin(i*q*2+1)}else P.rotation.y=0;let A=0,V=0;for(const[R,q]of dt){if(q.hold&&q.t>q.dur*.5||(q.t+=o),q.t>=q.dur){dt.delete(R);continue}const T=ee(q.t,q.dur,.4,.5)*(R==="shake"||R==="grin"?1:L);if(R==="grin")A=Math.max(A,.42*T),V=.35*T,S.rotation.x-=.18*T;else if(R==="bow"){P.rotation.x+=.26*T,P.position.y-=.12*T;for(const E of O)E.front&&(E.upper.rotation.x=W.lerp(E.upper.rotation.x,-1.15,T),E.lower.rotation.x=W.lerp(E.lower.rotation.x,-.4,T),E.upper.position.y-=.2*T);S.rotation.x-=.2*T,G.rotation.x-=.6*T,G.rotation.y+=.5*T*Math.sin(i*20)}else if(R==="tilt")S.rotation.z+=.35*q.side*T,S.rotation.x-=.08*T;else if(R==="shake"){const E=Math.sin(q.t*2*Math.PI*6)*T*(1-q.t/q.dur);P.rotation.z+=.28*E,S.rotation.z-=.45*E,S.rotation.y+=.3*E,G.rotation.y+=.6*E}else if(R==="yawn"){const E=ee(q.t,q.dur,.5,.45);S.rotation.x-=.35*T,A=Math.max(A,.6*E*L),V=Math.max(V,.9*E)}else R==="sit"?oe(T):R==="flop"&&ae(T)}tt.rotation.x=A;for(const R of ft)R.scale.y*=1-V}function oe(o){if(it.sit=o||0,!o)return;const i=-.62*o;P.rotation.x+=i,S.rotation.x-=i*.9;const M=Math.cos(i),L=Math.sin(i);for(const A of O)if(!A.front){const V=A.base[1]-_[1],R=A.base[2]-_[2];A.upper.position.set(A.base[0],_[1]+V*M-R*L,_[2]+V*L+R*M),A.upper.rotation.x=W.lerp(A.upper.rotation.x,-1.25,o),A.lower.rotation.x=W.lerp(A.lower.rotation.x,1.45,o)}G.rotation.x-=.5*o}function ne(o){if(it.lie=Math.max(it.lie,o||0),!!o){P.position.y-=.4*o;for(const i of O)i.upper.position.y-=.4*o,i.upper.rotation.x=W.lerp(i.upper.rotation.x,i.front?-1.45:1.3,o),i.lower.rotation.x=W.lerp(i.lower.rotation.x,i.front?.15:-2.4,o);S.position.y-=.25*o}}function ae(o){if(o){ne(o*.6),k.rotation.z=1.38*o,k.position.set(.55*o,.06*o,0);for(const i of O)i.upper.rotation.x=W.lerp(i.upper.rotation.x,i.front?-.45:.35,o),i.lower.rotation.x=W.lerp(i.lower.rotation.x,i.front?.25:-.2,o);S.rotation.z-=.5*o,S.rotation.x+=.1*o,G.rotation.x+=.4*o}}const Oe=Kt(n,Ao(),o=>{var i;return o.material.map?"coat":!o.material.isMeshBasicMaterial&&o.material.roughness>=.4?"matte":((i=o.userData).uv??(i.uv=[0,.5]),"gloss")});return{root:n,body:k,update:Ce,lie:ne,sit:oe,flop:ae,look:_e,express:Fe,release:Pe,expressing:Re,coat:s,head:S,neck:U,ears:bt.map(o=>o.ear),tail:G,torso:P,legs:O,jaw:tt,tongue:et,harness:Mt,skin:Oe,state:it}}export{bo as A,Co as B,Io as C,_o as D,po as E,uo as F,Jo as G,Eo as H,Bo as I,Fo as J,jo as K,fe as L,Go as M,Po as N,Lo as O,xt as P,wo as Q,Ko as R,ro as S,Xo as T,Oo as U,Ro as V,Gt as W,Vo as X,d as a,ko as b,tn as c,xo as d,To as e,Pt as f,Zo as g,Kt as h,Et as i,Yo as j,$o as k,yt as l,Ae as m,lo as n,Uo as o,yo as p,No as q,Qo as r,so as s,ao as t,qo as u,fo as v,Do as w,Ho as x,Wo as y,zo as z};
