import{p as h}from"./index-vkJlwuNQ.js";import{t as v}from"./dog-C4SgoHJY.js";const a=document.createElement("div");a.id="fps";a.style.cssText="position:fixed;left:max(10px,env(safe-area-inset-left));bottom:calc(84px + env(safe-area-inset-bottom));z-index:40;padding:7px 10px;border-radius:10px;background:#101a12d9;color:#dff5c8;font:600 12px/1.45 ui-monospace,Menlo,Consolas,monospace;white-space:pre;pointer-events:none";document.body.append(a);let r=0,c=0,m=0,x=0,n=0,d=0,s=0,$=0,u=0,w=0;function y(i,g){var p;const t=performance.now();if(!r){if((p=document.querySelector("#veil"))!=null&&p.classList.contains("on"))return;r=t,c=t/1e3;return}if(i>2)return;if(n+=i,d++,w++,i>.05&&u++,n>=60){const f=1e3*n/d;x++,s||(s=f),$=f,n=d=0}if(t<m)return;m=t+500;const e=g(),o=h.now,l=Math.round((t-r)/1e3);a.textContent=`${e.fps.toFixed(0)} fps  ${e.avg.toFixed(0)} ms  slowest ${e.worst.toFixed(0)}
over 50 ms: ${(100*u/w).toFixed(1)}%
`+(s?`minute 1: ${s.toFixed(0)} ms, ${x}: ${$.toFixed(0)} ms
`:"")+(o?`step ${o.steps} of ${o.most}: ${Math.round(o.scale*100)}%${o.glow?"":" no glow"}${o.halfShadow?" half shadow":""}
`:"")+`${e.render.join("×")}  ratio ${e.pixelRatio} of ${e.devicePixelRatio}
${e.calls} draws  ${Math.round(e.triangles/1e3)}k  ${v.name}
loaded ${c.toFixed(1)} s  played ${l/60|0}:${String(l%60).padStart(2,"0")}
${e.gpu.slice(0,34)}`}export{y as readout};
