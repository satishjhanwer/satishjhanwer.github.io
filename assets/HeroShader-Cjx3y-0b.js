import{n as e}from"./rolldown-runtime-Dl_DZoUm.js";import{m as t,n,p as r}from"./motion-5RfE8X2M.js";import{t as i}from"./Hero.module-BikORIXj.js";import{o as a}from"./a11yPrefs-CGHpDMK_.js";import{c as o,l as s}from"./theme-BooVZ4Zt.js";var c=e(t(),1),l=5,u=({reduceMotion:e,highContrast:t,saveData:n,cores:r})=>!e&&!t&&!n&&r>=l;function d(){let e=document.createElement(`span`);e.style.display=`none`,document.body.append(e);let t=t=>(e.style.color=`var(${t})`,function(e){let[t=0,n=0,r=0]=(e.match(/\d*\.?\d+/g)??[]).map(Number);return e.startsWith(`color(`)?[t,n,r]:[t/255,n/255,r/255]}(getComputedStyle(e).color)),n={primary:t(`--primary`),secondary:t(`--secondary`),light:document.documentElement.getAttribute(`data-mode`)===`light`};return e.remove(),n}var f=`attribute vec2 p; void main() { gl_Position = vec4(p, 0.0, 1.0); }`,p=`
precision mediump float;
uniform vec2 u_res;
uniform float u_time;
uniform vec2 u_pointer;
uniform vec3 u_a;
uniform vec3 u_b;
uniform float u_strength;

float hash(vec2 p) { return fract(sin(dot(p, vec2(127.1, 311.7))) * 43758.5453); }
float noise(vec2 p) {
  vec2 i = floor(p), f = fract(p), u = f * f * (3.0 - 2.0 * f);
  return mix(mix(hash(i), hash(i + vec2(1, 0)), u.x), mix(hash(i + vec2(0, 1)), hash(i + vec2(1, 1)), u.x), u.y);
}
float fbm(vec2 p) {
  float v = 0.0, a = 0.5;
  for (int i = 0; i < 4; i++) { v += a * noise(p); p *= 2.0; a *= 0.5; }
  return v;
}

void main() {
  vec2 aspect = vec2(u_res.x / u_res.y, 1.0);
  vec2 p = gl_FragCoord.xy / u_res * aspect * 1.6;
  float d = length(p - u_pointer * aspect * 1.6);
  float t = u_time * 0.05;
  vec2 warp = vec2(fbm(p + t), fbm(p - t + 3.1));
  float a = smoothstep(0.42, 0.85, fbm(p + 1.4 * warp + 0.35 * exp(-d * 1.6))) * u_strength;
  float b = smoothstep(0.5, 0.92, fbm(p * 1.3 - warp + vec2(t * 1.3, 0.0))) * u_strength * 0.8;
  b += 0.12 * u_strength * exp(-d * 2.4);
  float alpha = b + a * (1.0 - b);
  gl_FragColor = vec4(u_b * b + u_a * a * (1.0 - b), alpha);
}`;function m(e){let t=e.getContext(`webgl`,{antialias:!1,powerPreference:`low-power`});if(!t)return null;let n=t.createProgram();for(let[e,r]of[[t.VERTEX_SHADER,f],[t.FRAGMENT_SHADER,p]]){let i=t.createShader(e);t.shaderSource(i,r),t.compileShader(i),t.attachShader(n,i)}if(t.linkProgram(n),!t.getProgramParameter(n,t.LINK_STATUS))return null;t.useProgram(n),t.bindBuffer(t.ARRAY_BUFFER,t.createBuffer()),t.bufferData(t.ARRAY_BUFFER,new Float32Array([-1,-1,3,-1,-1,3]),t.STATIC_DRAW);let r=t.getAttribLocation(n,`p`);t.enableVertexAttribArray(r),t.vertexAttribPointer(r,2,t.FLOAT,!1,0,0);let[i,a,o,s,c,l]=[`u_res`,`u_time`,`u_pointer`,`u_a`,`u_b`,`u_strength`].map(e=>t.getUniformLocation(n,e));return{resize(n){let r=Math.max(1,Math.round(e.clientWidth*n)),i=Math.max(1,Math.round(e.clientHeight*n));(e.width!==r||e.height!==i)&&(e.width=r,e.height=i,t.viewport(0,0,r,i))},draw(n,r,u){t.uniform2f(i,e.width,e.height),t.uniform1f(a,n),t.uniform2f(o,r.x,r.y),t.uniform3fv(s,u.primary),t.uniform3fv(c,u.secondary),t.uniform1f(l,u.light?.45:.7),t.drawArrays(t.TRIANGLES,0,3)},destroy(){t.getExtension(`WEBGL_lose_context`)?.loseContext()}}}var h=r(),g=1.5,_=.5,v=.04;function y(e){if(`requestIdleCallback`in window){let t=requestIdleCallback(e,{timeout:2e3});return()=>cancelIdleCallback(t)}let t=setTimeout(e,300);return()=>clearTimeout(t)}function b(){let e=c.useRef(null),t=c.useRef(null),r=n(),{highContrast:l}=a(),f=s(),p=o(),b=navigator.connection,x=u({reduceMotion:!!r,highContrast:l,saveData:!!b?.saveData,cores:navigator.hardwareConcurrency??8});return c.useEffect(()=>{t.current=null},[f,p]),c.useEffect(()=>{let n=e.current;if(!x||!n)return;let r=null,i=0,a=!0,o=performance.now(),s={x:.75,y:.6},c={...s},l=()=>r?.resize(Math.min(window.devicePixelRatio||1,g)*_),u=e=>{i=0,r&&a&&!document.hidden&&(s.x+=(c.x-s.x)*v,s.y+=(c.y-s.y)*v,t.current??=d(),r.draw((e-o)/1e3,s,t.current),i=requestAnimationFrame(u))},f=()=>{i||=requestAnimationFrame(u)},p=e=>{let t=n.getBoundingClientRect();c.x=(e.clientX-t.left)/t.width,c.y=1-(e.clientY-t.top)/t.height},h=y(()=>{(r=m(n))&&(l(),f(),n.setAttribute(`data-ready`,``))}),b=new IntersectionObserver(([e])=>{a=e.isIntersecting,f()});b.observe(n);let S=new ResizeObserver(l);return S.observe(n),window.addEventListener(`pointermove`,p,{passive:!0}),document.addEventListener(`visibilitychange`,f),()=>{h(),cancelAnimationFrame(i),b.disconnect(),S.disconnect(),window.removeEventListener(`pointermove`,p),document.removeEventListener(`visibilitychange`,f),r?.destroy(),n.removeAttribute(`data-ready`)}},[x]),x?h.jsx(`canvas`,{ref:e,className:i.shader,"aria-hidden":`true`}):null}export{b as HeroShader};