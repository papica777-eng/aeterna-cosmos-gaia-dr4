import{q as Nc,a as Hp,F as Ds,s as Bu,b as zu,c as Vp,d as Ic,i as Wp,e as Xp,f as qp,D as Yp,r as Wn,g as Kp,h as Zp,j as Jp,k as Nd,E as mi,l as yl,m as Id,n as no,o as ro,p as so,t as Uc,u as Ud,v as zs,w as Br,x as ii,y as zr,z as Od,A as Fd,B as Oc,C as Fc,G as Bd,I as zd,J as Qp,K as kd,L as bl,M as Wa,N as Ls,O as I,P as $p,Q as jp,R as em,S as tm,T as im,U as ku,V as nm,W as rm,X as Gu,Y as sm,Z as Hu,_ as am,$ as om,a0 as lm,a1 as Lo,a2 as Gd,a3 as cm,a4 as um,a5 as Bc,a6 as hm,a7 as dm,a8 as fm,a9 as Hd,aa as pm,ab as Vu,ac as Vd,ad as bo,ae as zc,af as mm,ag as Wu,ah as _m,ai as Xu,aj as kc,ak as gm,al as vm,am as xm,an as Sm,ao as Mm,ap as ym,aq as bm,ar as Em,as as Tm,at as Wd,au as Am,av as wm,aw as Rm,ax as Cm,ay as Pm,az as na,aA as ls,aB as Te,aC as Re,aD as xe,aE as ne,aF as Ae,aG as Ft,aH as wt,aI as cs,aJ as rt,aK as Mi,aL as ht,aM as Eo,aN as Se,aO as Vt,aP as Xd,aQ as Xa,aR as _s}from"./render.DN3C0on-.js";function Dm(r){throw new Error("https://svelte.dev/e/lifecycle_outside_component")}function Lm(r,e){{const t=document.body;r.autofocus=!0,Nc(()=>{document.activeElement===t&&r.focus()})}}let qu=!1;function qd(){qu||(qu=!0,Hp(document,"reset",r=>{if(!(r.target instanceof HTMLFormElement))return;const e=r.target;Promise.resolve().then(function t(){if(r.eventPhase!==Event.NONE){setTimeout(t);return}if(!r.defaultPrevented){var i=Reflect.get(HTMLFormElement.prototype,"elements",e);for(const n of i)n[Ds]?.()}})},{capture:!0}))}function Nm(r){var e=Vp,t=Ic;Bu(null),zu(null);try{return r()}finally{Bu(e),zu(t)}}function Im(r,e,t,i=t){r.addEventListener(e,()=>Nm(t));const n=r[Ds];n?r[Ds]=()=>{n(),i(!0)}:r[Ds]=()=>i(!0),qd()}Wp();const Um="5";typeof window<"u"&&((globalThis.__svelte??={}).v??=new Set).add(Um);class Om{anchor;#i=new Map;#e=new Map;#t=new Map;#n=new Set;#s=!0;#l=null;#a=null;constructor(e,t=!0){this.anchor=e,this.#s=t,this.#l=Xp}#o(e,t){if(this.#i.has(t)){if(e&&t.is_skipped(e)){qp(e,Yp),this.#r(t);return}try{var i=this.#i.get(t),n=this.#e.get(i);if(n)Wn(n),this.#n.delete(i);else{var s=this.#t.get(i);s&&(this.#e.set(i,s.effect),this.#t.delete(i),Jp(Zp(s.fragment)),Nd(this.anchor,s.fragment),n=s.effect,n.f&=~mi,Wn(n))}this.#r(t);for(const[a,o]of this.#e){if(a===i||this.#n.has(a))continue;const l=()=>{if(Array.from(this.#i.values()).includes(a)){var u=yl();Id(o,u),o.f|=mi,Wn(o),no(u,ro()),this.#t.set(a,{effect:o,fragment:u})}else so(o);this.#n.delete(a),this.#e.delete(a)};this.#s||!n?(this.#n.add(a),Uc(o,l,!1)):l()}}finally{}}}#r=e=>{for(const i of this.#i.keys())(i===e||!i.linked)&&this.#i.delete(i);const t=Array.from(this.#i.values());for(const[i,n]of this.#t)t.includes(i)||(so(n.effect),this.#t.delete(i))};ensure(e,t){var i=Br,n=Ud();if(t&&!this.#e.has(e)&&!this.#t.has(e))if(n){var s=yl(),a=ro();no(s,a);var o=zs(()=>t(a));o.f|=mi,i.unskip_new_effect(o),this.#t.set(e,{effect:o,fragment:s})}else this.#e.set(e,zs(()=>t(this.anchor)));if(this.#i.set(i,e),ii&&(this.anchor=zr),n||Od){for(const[c,u]of this.#e)c===e?i.unskip_effect(u):i.skip_effect(u);for(const[c,u]of this.#t)c===e?i.unskip_effect(u.effect):i.skip_effect(u.effect);this.#a??=this.#o.bind(this,Ic),i.oncommit(this.#a),i.ondiscard(this.#r)}else if(this.#o(null,i),i!==null&&i.has_skipped_branches){var l=this.#e.get(e);l!==void 0&&i.unskip_effect(l)}}}function Fm(r){Fd===null&&Dm(),Oc(()=>{const e=Fc(r);if(typeof e=="function")return e})}function ln(r,e,t=!1){var i;ii&&(i=zr,zd());var n=new Om(r),s=t?Qp:0;function a(o,l){if(ii){var c=kd(i);if(o!==parseInt(c.substring(1))){var u=bl();Wa(u),n.anchor=u,Ls(!1),n.ensure(o,l),Ls(!0);return}}n.ensure(o,l)}Bd(()=>{var o=!1;e((l,c=0)=>{o=!0,a(c,l)}),o||a(-1,null)},s)}const Yu=/[ \t\n\r\f\v\u00a0\ufeff]+/;function Bm(r,e){for(var t=0;(t=r.indexOf(e,t))>=0;){var i=t+e.length;if((t===0||Yu.test(r[t-1]))&&(i===r.length||Yu.test(r[i]))){if(i===r.length)return r.substring(0,t-1);r=r.substring(0,t)+r.substring(i+1)}else t=i}return r}function zm(r,e,t){var i=r==null?"":""+r;if(t)for(var n of Object.keys(t))t[n]?i=i?i+" "+n:n:i.length&&(i=Bm(i,n));return i===""?null:i}function km(r,e){return r==null?null:String(r)}function Vr(r,e){return e}function Gm(r,e,t){for(var i=[],n=e.length,s,a=0;a<n;a++){let u=e[a];Uc(u,()=>{if(s){if(s.pending.delete(u),s.done.add(u),s.pending.size===0){var d=r.outrogroups;El(r,Bc(s.done)),d.delete(s),d.size===0&&(r.outrogroups=null)}}else i.push(u)},!1)}if(i.length===n){var o=t!==null&&r.pending.size===0;if(o){var l=t,c=cm(l);um(c),no(c,l),r.items.clear()}El(r,e,!o)}else{s={pending:new Set(e),done:new Set(i)};for(const u of i)s.pending.delete(u);(r.outrogroups??=new Set).add(s)}}function Yd(r){var e=new Set;for(const t of r.pending.values())for(const i of t)e.add(r.items.get(i).e);return e}function El(r,e,t=!0){for(var i=r.pending.size>0?Yd(r):void 0,n=0;n<e.length;n++){var s=e[n];if(i?.has(s)){s.f|=mi;const a=yl();Id(s,a),Wn(s),s!==r.effect.last&&(Qi(r,s.prev,s.next),Qi(r,r.effect.last,s),Qi(r,s,null))}else so(e[n],t)}}function Hm(r,e){if(r.outrogroups!==null){for(const t of r.outrogroups)if(t.pending.has(e)||t.done.has(e))return!0}return!1}var Ku=new WeakMap,Zu={};function Ju(){var r=Ku.get(Zu);if(r)return r;var e=ro();return Ku.set(Zu,e),e}function Wr(r,e,t,i,n,s=null){var a=r,o=new Map,l=(e&Hd)!==0;if(l){var c=r;a=ii?Wa(hm(c)):no(c,ro())}ii&&zd();var u=null,d=rm(()=>{var b=t();return dm(b)?b:b==null?[]:Bc(b)}),h=new Map,f=0;function g(b){if((x.effect.f&Gu)===0){try{if(x.pending.delete(b),f===1)return;var S=I(d);x.fallback=u,Vm(x,S,a,e,i),u!==null&&(S.length===0?(u.f&mi)===0?Wn(u):(u.f^=mi,Ts(u,null,a)):Uc(u,()=>{u=null}))}finally{}p()}}function _(b){x.pending.delete(b),(x.effect.f&Gu)===0&&p()}function p(){for(var b,S=x.effect.last;S!==null;){var E=S.prev;if((S.f&Gd)!==0&&S!==u){if((S.f&mi)===0)break;b??=Yd(x),!b.has(S)&&!Hm(x,S)&&so(S)}S=E}}var m=Bd(()=>{var b=++f===1,S=I(d),E=S.length;let A=!1;if(ii){var v=kd(a)===$p;v!==(E===0)&&(a=bl(),Wa(a),Ls(!1),A=!0)}for(var M=new Set,R=Br,C=Ud()||Od,L=0;L<E;L+=1){ii&&jp(zr)===em&&tm(zr)===im&&(a=zr,A=!0,Ls(!1));var B=S[L],O=i(B,L),P=b?null:o.get(O);P?(P.v&&ku(P.v,B),P.i&&ku(P.i,L),C&&R.unskip_effect(P.e)):(P=Wm(o,b?a:Ju(),B,O,L,n,e,t),b||(P.e.f|=mi),C&&R.unskip_new_effect(P.e),o.set(O,P)),M.add(O)}if(E===0&&s&&!u&&(b?u=zs(()=>s(a)):(u=zs(()=>s(Ju())),u.f|=mi,C&&R.unskip_new_effect(u))),C&&u!==null&&(E===0?R.unskip_effect(u):R.skip_effect(u)),E>M.size&&nm(),ii&&E>0&&Wa(bl()),!b||C){if(h.set(R,M),C){if(o.size!==M.size)for(const[G,z]of o)M.has(G)||R.skip_effect(z.e);R.oncommit(g),R.ondiscard(_)}else if(g(R),R!==null&&R.has_skipped_branches){for(const G of M){var k=o.get(G);k!==void 0&&R.unskip_effect(k.e)}E===0&&u!==null&&R.unskip_effect(u)}}A&&Ls(!0),I(d)}),x={effect:m,flags:e,items:o,pending:h,outrogroups:null,fallback:u};ii&&(a=zr)}function gs(r){for(;r!==null&&(r.f&Gd)===0;)r=r.next;return r}function Vm(r,e,t,i,n){var s=(i&pm)!==0,a=e.length,o=r.items,l=gs(r.effect.first),c,u=null,d,h=[],f=[],g,_,p,m;if(s)for(m=0;m<a;m+=1)g=e[m],_=n(g,m),p=o.get(_).e,(p.f&mi)===0&&(p.nodes?.a?.measure(),(d??=new Set).add(p));for(m=0;m<a;m+=1){if(g=e[m],_=n(g,m),p=o.get(_).e,r.outrogroups!==null)for(const L of r.outrogroups)L.pending.delete(p),L.done.delete(p);if((p.f&Lo)!==0&&(Wn(p),s&&(p.nodes?.a?.unfix(),(d??=new Set).delete(p))),(p.f&mi)!==0)if(p.f^=mi,s&&p.nodes?.a?.unfix(),p===l)Ts(p,null,t),Wn(p);else{var x=u?u.next:l;p===r.effect.last&&(r.effect.last=p.prev),p.prev&&(p.prev.next=p.next),p.next&&(p.next.prev=p.prev),Qi(r,u,p),Qi(r,p,x),Ts(p,x,t),Wn(p),u=p,h=[],f=[],l=gs(u.next);continue}if(p!==l){if(c!==void 0&&c.has(p)){if(h.length<f.length){var b=f[0],S;u=b.prev;var E=h[0],A=h[h.length-1];for(S=0;S<h.length;S+=1)Ts(h[S],b,t);for(S=0;S<f.length;S+=1)c.delete(f[S]);Qi(r,E.prev,A.next),Qi(r,u,E),Qi(r,A,b),l=b,u=A,m-=1,h=[],f=[]}else c.delete(p),Ts(p,l,t),Qi(r,p.prev,p.next),Qi(r,p,u===null?r.effect.first:u.next),Qi(r,u,p),u=p;continue}for(h=[],f=[];l!==null&&l!==p;)(c??=new Set).add(l),f.push(l),l=gs(l.next);if(l===null)continue}(p.f&mi)===0&&h.push(p),u=p,l=gs(p.next)}if(r.outrogroups!==null){for(const L of r.outrogroups)L.pending.size===0&&(El(r,Bc(L.done)),r.outrogroups?.delete(L));r.outrogroups.size===0&&(r.outrogroups=null)}if(l!==null||c!==void 0){var v=[];if(c!==void 0)for(p of c)(p.f&Lo)===0&&v.push(p);for(;l!==null;)(l.f&(Lo|mi))===0&&l!==r.fallback&&v.push(l),l=gs(l.next);var M=v.length;if(M>0){var R=(i&Hd)!==0&&a===0?t:null;if(s){for(m=0;m<M;m+=1){var C=v[m].nodes?.a;C?.measure(),C?.capture_size()}for(m=0;m<M;m+=1)v[m].nodes?.a?.set_position();for(m=0;m<M;m+=1)v[m].nodes?.a?.set_transform()}Gm(r,v,R)}}s&&Nc(()=>{if(d!==void 0)for(p of d)p.nodes?.a?.apply()})}function Wm(r,e,t,i,n,s,a,o){var l=(a&am)!==0?(a&om)===0?lm(t,!1,!1):Hu(t):null,c=(a&sm)!==0?Hu(n):null;return{v:l,i:c,e:zs(()=>(s(e,l??t,c??n,o),()=>{r.delete(i)}))}}function Ts(r,e,t){if(r.nodes)for(var i=r.nodes.start,n=r.nodes.end,s=e&&(e.f&mi)===0?e.nodes.start:t;i!==null;){var a=fm(i);if(Nd(s,i),i===n)return;i=a}}function Qi(r,e,t){e===null?r.effect.first=t:e.next=t,t===null?r.effect.last=e:t.prev=e}function ji(r,e,t,i,n,s){var a=r[Vu];if(ii||a!==t||a===void 0||Vd){var o=zm(t,i,s);(!ii||o!==bo(r,"class"))&&(o==null?zc(r,"class"):r.className=o),r[Vu]=t}else if(s&&n!==s)for(var l in s){var c=!!s[l];(n==null||c!==!!n[l])&&mm(r,l,c)}return s}function Qu(r,e,t,i){var n=r[Wu];if(ii||n!==e||Vd){var s=km(e);(!ii||s!==bo(r,"style"))&&(s==null?zc(r,"style"):_m(r,s)),r[Wu]=e}return i}const Xm=Symbol("is custom element"),qm=Symbol("is html"),Ym=xm?"link":"LINK";function Mn(r){if(ii){var e=!1,t=()=>{if(!e){if(e=!0,Xu(r,"value")){var i=r.value;Al(r,"value",null),r.value=i}if(Xu(r,"checked")){var n=r.checked;Al(r,"checked",null),r.checked=n}}};r[Ds]=t,Nc(t),qd()}}function Tl(r,e){var t=Gc(r);t.value===(t.value=e??void 0)||typeof e=="string"&&r.value===e||Sm(r,e)}function pa(r,e){var t=Gc(r);t.checked!==(t.checked=e??void 0)&&Mm(r,e)}function Al(r,e,t,i){var n=Gc(r);if(!(ii&&(n[e]=bo(r,e),e==="src"||e==="srcset"||e==="href"&&kc(r)===Ym))){var s=n[e];s!==(n[e]=t)&&(t==null?zc(r,e):typeof t!="string"&&Km(r).has(e)?r[e]=t:ii&&(typeof t=="number"||typeof t=="boolean")&&s===String(t)||ym(r,e,t))}}function Gc(r){return r[gm]??={[Xm]:kc(r).includes("-"),[qm]:r.namespaceURI===vm}}var $u=new Map;function Km(r){var e=bo(r,"is"),t=e||kc(r),i=$u.get(t);if(i)return i;i=new Set,(!customElements||!(e||t.includes("-"))||customElements.get(e||t.toLowerCase()))&&$u.set(t,i);for(var n,s=r,a=Element.prototype;a!==s;){n=Em(s);for(var o in n)n[o].set&&o!=="innerHTML"&&o!=="textContent"&&o!=="innerText"&&i.add(o);s=bm(s)}return i}function Kd(r,e,t=e){var i=new WeakSet;Im(r,"input",async n=>{var s=n?r.defaultValue:r.value;if(s=No(r)?Io(s):s,t(s),Br!==null&&i.add(Br),await Tm(),s!==(s=e())){var a=r.selectionStart,o=r.selectionEnd,l=r.value.length;if(r.value=s??"",o!==null){var c=r.value.length;a===o&&o===l&&c>l?(r.selectionStart=c,r.selectionEnd=c):(r.selectionStart=a,r.selectionEnd=Math.min(o,c))}}}),(ii&&r.defaultValue!==r.value||Fc(e)==null&&r.value)&&(t(No(r)?Io(r.value):r.value),Br!==null&&i.add(Br)),Wd(()=>{var n=e();r===document.activeElement&&i.has(Am)||No(r)&&n===Io(r.value)||r.type==="date"&&!n&&!r.value||n!==r.value&&(r.value=n??"")})}function No(r){var e=r.type;return e==="number"||e==="range"}function Io(r){return r===""?null:+r}function Uo(r,e){return r===e||r?.[Pm]===e}function Zd(r=Rm(),e,t,i){var n=Fd.r,s=Ic;return wm(()=>{var a,o;return Wd(()=>{a=o,o=[],Fc(()=>{Uo(t(...o),r)||(e(r,...o),a&&Uo(t(...a),r)&&e(null,...a))})}),()=>{let l=s;for(;l!==n&&l.parent!==null&&l.parent.f&Cm;)l=l.parent;const c=()=>{o&&Uo(t(...o),r)&&e(null,...o)},u=l.teardown;l.teardown=()=>{c(),u?.()}}}),r}/**
 * @license
 * Copyright 2010-2026 Three.js Authors
 * SPDX-License-Identifier: MIT
 */const Hc="187",Xr={ROTATE:0,DOLLY:1,PAN:2},kr={ROTATE:0,PAN:1,DOLLY_PAN:2,DOLLY_ROTATE:3},Zm=0,ju=1,Jm=2,qa=1,Qm=2,As=3,Yn=0,gi=1,an=2,mr=0,qr=1,Gi=2,eh=3,th=4,$m=5,Fr=100,jm=101,e_=102,t_=103,i_=104,n_=200,r_=201,s_=202,a_=203,Jd=204,Qd=205,o_=206,l_=207,c_=208,u_=209,h_=210,d_=211,f_=212,p_=213,m_=214,wl=0,Rl=1,Cl=2,ks=3,Pl=4,Dl=5,Ll=6,Nl=7,$d=0,__=1,g_=2,wn=0,Vc=1,Wc=2,Xc=3,To=4,qc=5,Yc=6,Kc=7,jd=300,$r=301,Gs=302,Oo=303,Fo=304,Il=1e3,Tn=1001,Ul=1002,ni=1003,v_=1004,ma=1005,_i=1006,Bo=1007,An=1008,Li=1009,ef=1010,tf=1011,Hs=1012,Zc=1013,dn=1014,cn=1015,vi=1016,Jc=1017,Qc=1018,jr=1020,nf=35902,rf=35899,sf=1021,af=1022,un=1023,Kn=1026,zn=1027,of=1028,$c=1029,Sr=1030,jc=1031,eu=1033,Ya=33776,Ka=33777,Za=33778,Ja=33779,Ol=35840,Fl=35841,Bl=35842,zl=35843,kl=36196,Gl=37492,Hl=37496,Vl=37488,Wl=37489,ao=37490,Xl=37491,ql=37808,Yl=37809,Kl=37810,Zl=37811,Jl=37812,Ql=37813,$l=37814,jl=37815,ec=37816,tc=37817,ic=37818,nc=37819,rc=37820,sc=37821,ac=36492,oc=36494,lc=36495,cc=36283,uc=36284,oo=36285,hc=36286,x_=3200,dc=0,S_=1,En="",yi="srgb",lo="srgb-linear",co="linear",vt="srgb",zo=7680,M_=519,y_=512,b_=513,E_=514,lf=515,T_=516,A_=517,cf=518,uf=519,w_=35044,ih="300 es",en=2e3,Vs=2001;function R_(r){for(let e=r.length-1;e>=0;--e)if(r[e]>=65535)return!0;return!1}function Ws(r){return document.createElementNS("http://www.w3.org/1999/xhtml",r)}function C_(){const r=Ws("canvas");return r.style.display="block",r}const nh={};function rh(...r){const e="THREE."+r.shift();console.log(e,...r)}function hf(r){const e=r[0];if(typeof e=="string"&&e.startsWith("TSL:")){const t=r[1];t&&t.isStackTrace?r[0]+=" "+t.getLocation():r[1]='Stack trace not available. Enable "THREE.Node.captureStackTrace" to capture stack traces.'}return r}function We(...r){r=hf(r);const e="THREE."+r.shift();{const t=r[0];t&&t.isStackTrace?console.warn(t.getError(e)):console.warn(e,...r)}}function pt(...r){r=hf(r);const e="THREE."+r.shift();{const t=r[0];t&&t.isStackTrace?console.error(t.getError(e)):console.error(e,...r)}}function Qa(...r){const e=r.join(" ");e in nh||(nh[e]=!0,We(...r))}function P_(r,e,t){return new Promise(function(i,n){function s(){switch(r.clientWaitSync(e,r.SYNC_FLUSH_COMMANDS_BIT,0)){case r.WAIT_FAILED:n();break;case r.TIMEOUT_EXPIRED:setTimeout(s,t);break;default:i()}}setTimeout(s,t)})}const D_={[wl]:wl,[Cl]:Ll,[Pl]:Pl,[ks]:Dl,[Rl]:Rl,[Ll]:Cl,[Nl]:Nl,[Dl]:ks};class tr{addEventListener(e,t){this._listeners===void 0&&(this._listeners={});const i=this._listeners;i[e]===void 0&&(i[e]=[]),i[e].indexOf(t)===-1&&i[e].push(t)}hasEventListener(e,t){const i=this._listeners;return i===void 0?!1:i[e]!==void 0&&i[e].indexOf(t)!==-1}removeEventListener(e,t){const i=this._listeners;if(i===void 0)return;const n=i[e];if(n!==void 0){const s=n.indexOf(t);s!==-1&&n.splice(s,1)}}dispatchEvent(e){const t=this._listeners;if(t===void 0)return;const i=t[e.type];if(i!==void 0){e.target=this;const n=i.slice(0);for(let s=0,a=n.length;s<a;s++)n[s].call(this,e);e.target=null}}}const li=["00","01","02","03","04","05","06","07","08","09","0a","0b","0c","0d","0e","0f","10","11","12","13","14","15","16","17","18","19","1a","1b","1c","1d","1e","1f","20","21","22","23","24","25","26","27","28","29","2a","2b","2c","2d","2e","2f","30","31","32","33","34","35","36","37","38","39","3a","3b","3c","3d","3e","3f","40","41","42","43","44","45","46","47","48","49","4a","4b","4c","4d","4e","4f","50","51","52","53","54","55","56","57","58","59","5a","5b","5c","5d","5e","5f","60","61","62","63","64","65","66","67","68","69","6a","6b","6c","6d","6e","6f","70","71","72","73","74","75","76","77","78","79","7a","7b","7c","7d","7e","7f","80","81","82","83","84","85","86","87","88","89","8a","8b","8c","8d","8e","8f","90","91","92","93","94","95","96","97","98","99","9a","9b","9c","9d","9e","9f","a0","a1","a2","a3","a4","a5","a6","a7","a8","a9","aa","ab","ac","ad","ae","af","b0","b1","b2","b3","b4","b5","b6","b7","b8","b9","ba","bb","bc","bd","be","bf","c0","c1","c2","c3","c4","c5","c6","c7","c8","c9","ca","cb","cc","cd","ce","cf","d0","d1","d2","d3","d4","d5","d6","d7","d8","d9","da","db","dc","dd","de","df","e0","e1","e2","e3","e4","e5","e6","e7","e8","e9","ea","eb","ec","ed","ee","ef","f0","f1","f2","f3","f4","f5","f6","f7","f8","f9","fa","fb","fc","fd","fe","ff"];let sh=1234567;const Ns=Math.PI/180,Xs=180/Math.PI;function us(){const r=Math.random()*4294967295|0,e=Math.random()*4294967295|0,t=Math.random()*4294967295|0,i=Math.random()*4294967295|0;return(li[r&255]+li[r>>8&255]+li[r>>16&255]+li[r>>24&255]+"-"+li[e&255]+li[e>>8&255]+"-"+li[e>>16&15|64]+li[e>>24&255]+"-"+li[t&63|128]+li[t>>8&255]+"-"+li[t>>16&255]+li[t>>24&255]+li[i&255]+li[i>>8&255]+li[i>>16&255]+li[i>>24&255]).toLowerCase()}function nt(r,e,t){return Math.max(e,Math.min(t,r))}function tu(r,e){return(r%e+e)%e}function L_(r,e,t,i,n){return i+(r-e)*(n-i)/(t-e)}function N_(r,e,t){return r!==e?(t-r)/(e-r):0}function Is(r,e,t){return(1-t)*r+t*e}function I_(r,e,t,i){return Is(r,e,1-Math.exp(-t*i))}function U_(r,e=1){return e-Math.abs(tu(r,e*2)-e)}function O_(r,e,t){return r<=e?0:r>=t?1:(r=(r-e)/(t-e),r*r*(3-2*r))}function F_(r,e,t){return r<=e?0:r>=t?1:(r=(r-e)/(t-e),r*r*r*(r*(r*6-15)+10))}function B_(r,e){return r+Math.floor(Math.random()*(e-r+1))}function z_(r,e){return r+Math.random()*(e-r)}function k_(r){return r*(.5-Math.random())}function G_(r){r!==void 0&&(sh=r);let e=sh+=1831565813;return e=Math.imul(e^e>>>15,e|1),e^=e+Math.imul(e^e>>>7,e|61),((e^e>>>14)>>>0)/4294967296}function H_(r){return r*Ns}function V_(r){return r*Xs}function W_(r){return r>0&&Number.isInteger(r)&&2**Math.round(Math.log2(r))===r}function X_(r){return Math.pow(2,Math.ceil(Math.log(r)/Math.LN2))}function df(r){return Math.pow(2,Math.floor(Math.log(r)/Math.LN2))}function q_(r,e,t,i,n){const s=Math.cos,a=Math.sin,o=s(t/2),l=a(t/2),c=s((e+i)/2),u=a((e+i)/2),d=s((e-i)/2),h=a((e-i)/2),f=s((i-e)/2),g=a((i-e)/2);switch(n){case"XYX":r.set(o*u,l*d,l*h,o*c);break;case"YZY":r.set(l*h,o*u,l*d,o*c);break;case"ZXZ":r.set(l*d,l*h,o*u,o*c);break;case"XZX":r.set(o*u,l*g,l*f,o*c);break;case"YXY":r.set(l*f,o*u,l*g,o*c);break;case"ZYZ":r.set(l*g,l*f,o*u,o*c);break;default:We("MathUtils: .setQuaternionFromProperEuler() encountered an unknown order: "+n)}}function iu(r){switch(r.constructor){case Uint32Array:return 4294967295;case Uint16Array:return 65535;case Uint8Array:case Uint8ClampedArray:return 255;case Int32Array:return 2147483647;case Int16Array:return 32767;case Int8Array:return 127;default:return}}function ff(r,e){if(e.constructor===Float32Array)return r;const t=iu(e);if(t===void 0)throw new Error("THREE.MathUtils: Invalid component type.");return Math.max(r/t,-1)}function pf(r,e){if(e.constructor===Float32Array)return r;const t=iu(e);if(t===void 0)throw new Error("THREE.MathUtils: Invalid component type.");return Math.round(r*t)}const mf={DEG2RAD:Ns,RAD2DEG:Xs,generateUUID:us,clamp:nt,euclideanModulo:tu,mapLinear:L_,inverseLerp:N_,lerp:Is,damp:I_,pingpong:U_,smoothstep:O_,smootherstep:F_,randInt:B_,randFloat:z_,randFloatSpread:k_,seededRandom:G_,degToRad:H_,radToDeg:V_,isPowerOfTwo:W_,ceilPowerOfTwo:X_,floorPowerOfTwo:df,setQuaternionFromProperEuler:q_,normalize:pf,denormalize:ff};class ze{static{this.prototype.isVector2=!0}constructor(e=0,t=0){this.x=e,this.y=t}get width(){return this.x}set width(e){this.x=e}get height(){return this.y}set height(e){this.y=e}set(e,t){return this.x=e,this.y=t,this}setScalar(e){return this.x=e,this.y=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;default:throw new Error("THREE.Vector2: index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;default:throw new Error("THREE.Vector2: index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y)}copy(e){return this.x=e.x,this.y=e.y,this}add(e){return this.x+=e.x,this.y+=e.y,this}addScalar(e){return this.x+=e,this.y+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this}subScalar(e){return this.x-=e,this.y-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this}multiply(e){return this.x*=e.x,this.y*=e.y,this}multiplyScalar(e){return this.x*=e,this.y*=e,this}divide(e){return this.x/=e.x,this.y/=e.y,this}divideScalar(e){return this.multiplyScalar(1/e)}applyMatrix3(e){const t=this.x,i=this.y,n=e.elements;return this.x=n[0]*t+n[3]*i+n[6],this.y=n[1]*t+n[4]*i+n[7],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this}clamp(e,t){return this.x=nt(this.x,e.x,t.x),this.y=nt(this.y,e.y,t.y),this}clampScalar(e,t){return this.x=nt(this.x,e,t),this.y=nt(this.y,e,t),this}clampLength(e,t){const i=this.length();return this.divideScalar(i||1).multiplyScalar(nt(i,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(e){return this.x*e.x+this.y*e.y}cross(e){return this.x*e.y-this.y*e.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(e){const t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;const i=this.dot(e)/t;return Math.acos(nt(i,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){const t=this.x-e.x,i=this.y-e.y;return t*t+i*i}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this}lerpVectors(e,t,i){return this.x=e.x+(t.x-e.x)*i,this.y=e.y+(t.y-e.y)*i,this}equals(e){return e.x===this.x&&e.y===this.y}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this}rotateAround(e,t){const i=Math.cos(t),n=Math.sin(t),s=this.x-e.x,a=this.y-e.y;return this.x=s*i-a*n+e.x,this.y=s*n+a*i+e.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}}class Zn{constructor(e=0,t=0,i=0,n=1){this.isQuaternion=!0,this._x=e,this._y=t,this._z=i,this._w=n}static slerpFlat(e,t,i,n,s,a,o){let l=i[n+0],c=i[n+1],u=i[n+2],d=i[n+3],h=s[a+0],f=s[a+1],g=s[a+2],_=s[a+3];if(d!==_||l!==h||c!==f||u!==g){let p=l*h+c*f+u*g+d*_;p<0&&(h=-h,f=-f,g=-g,_=-_,p=-p);let m=1-o;if(p<.9995){const x=Math.acos(p),b=Math.sin(x);m=Math.sin(m*x)/b,o=Math.sin(o*x)/b,l=l*m+h*o,c=c*m+f*o,u=u*m+g*o,d=d*m+_*o}else{l=l*m+h*o,c=c*m+f*o,u=u*m+g*o,d=d*m+_*o;const x=1/Math.sqrt(l*l+c*c+u*u+d*d);l*=x,c*=x,u*=x,d*=x}}e[t]=l,e[t+1]=c,e[t+2]=u,e[t+3]=d}static multiplyQuaternionsFlat(e,t,i,n,s,a){const o=i[n],l=i[n+1],c=i[n+2],u=i[n+3],d=s[a],h=s[a+1],f=s[a+2],g=s[a+3];return e[t]=o*g+u*d+l*f-c*h,e[t+1]=l*g+u*h+c*d-o*f,e[t+2]=c*g+u*f+o*h-l*d,e[t+3]=u*g-o*d-l*h-c*f,e}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get w(){return this._w}set w(e){this._w=e,this._onChangeCallback()}set(e,t,i,n){return this._x=e,this._y=t,this._z=i,this._w=n,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(e){return this._x=e.x,this._y=e.y,this._z=e.z,this._w=e.w,this._onChangeCallback(),this}setFromEuler(e,t=!0){const i=e._x,n=e._y,s=e._z,a=e._order,o=Math.cos,l=Math.sin,c=o(i/2),u=o(n/2),d=o(s/2),h=l(i/2),f=l(n/2),g=l(s/2);switch(a){case"XYZ":this._x=h*u*d+c*f*g,this._y=c*f*d-h*u*g,this._z=c*u*g+h*f*d,this._w=c*u*d-h*f*g;break;case"YXZ":this._x=h*u*d+c*f*g,this._y=c*f*d-h*u*g,this._z=c*u*g-h*f*d,this._w=c*u*d+h*f*g;break;case"ZXY":this._x=h*u*d-c*f*g,this._y=c*f*d+h*u*g,this._z=c*u*g+h*f*d,this._w=c*u*d-h*f*g;break;case"ZYX":this._x=h*u*d-c*f*g,this._y=c*f*d+h*u*g,this._z=c*u*g-h*f*d,this._w=c*u*d+h*f*g;break;case"YZX":this._x=h*u*d+c*f*g,this._y=c*f*d+h*u*g,this._z=c*u*g-h*f*d,this._w=c*u*d-h*f*g;break;case"XZY":this._x=h*u*d-c*f*g,this._y=c*f*d-h*u*g,this._z=c*u*g+h*f*d,this._w=c*u*d+h*f*g;break;default:We("Quaternion: .setFromEuler() encountered an unknown order: "+a)}return t===!0&&this._onChangeCallback(),this}setFromAxisAngle(e,t){const i=t/2,n=Math.sin(i);return this._x=e.x*n,this._y=e.y*n,this._z=e.z*n,this._w=Math.cos(i),this._onChangeCallback(),this}setFromRotationMatrix(e){const t=e.elements,i=t[0],n=t[4],s=t[8],a=t[1],o=t[5],l=t[9],c=t[2],u=t[6],d=t[10],h=i+o+d;if(h>0){const f=.5/Math.sqrt(h+1);this._w=.25/f,this._x=(u-l)*f,this._y=(s-c)*f,this._z=(a-n)*f}else if(i>o&&i>d){const f=2*Math.sqrt(1+i-o-d);this._w=(u-l)/f,this._x=.25*f,this._y=(n+a)/f,this._z=(s+c)/f}else if(o>d){const f=2*Math.sqrt(1+o-i-d);this._w=(s-c)/f,this._x=(n+a)/f,this._y=.25*f,this._z=(l+u)/f}else{const f=2*Math.sqrt(1+d-i-o);this._w=(a-n)/f,this._x=(s+c)/f,this._y=(l+u)/f,this._z=.25*f}return this._onChangeCallback(),this}setFromUnitVectors(e,t){let i=e.dot(t)+1;return i<1e-8?(i=0,Math.abs(e.x)>Math.abs(e.z)?(this._x=-e.y,this._y=e.x,this._z=0,this._w=i):(this._x=0,this._y=-e.z,this._z=e.y,this._w=i)):(this._x=e.y*t.z-e.z*t.y,this._y=e.z*t.x-e.x*t.z,this._z=e.x*t.y-e.y*t.x,this._w=i),this.normalize()}angleTo(e){return 2*Math.acos(Math.abs(nt(this.dot(e),-1,1)))}rotateTowards(e,t){const i=this.angleTo(e);if(i===0)return this;const n=Math.min(1,t/i);return this.slerp(e,n),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(e){return this._x*e._x+this._y*e._y+this._z*e._z+this._w*e._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let e=this.length();return e===0?(this._x=0,this._y=0,this._z=0,this._w=1):(e=1/e,this._x=this._x*e,this._y=this._y*e,this._z=this._z*e,this._w=this._w*e),this._onChangeCallback(),this}multiply(e){return this.multiplyQuaternions(this,e)}premultiply(e){return this.multiplyQuaternions(e,this)}multiplyQuaternions(e,t){const i=e._x,n=e._y,s=e._z,a=e._w,o=t._x,l=t._y,c=t._z,u=t._w;return this._x=i*u+a*o+n*c-s*l,this._y=n*u+a*l+s*o-i*c,this._z=s*u+a*c+i*l-n*o,this._w=a*u-i*o-n*l-s*c,this._onChangeCallback(),this}slerp(e,t){let i=e._x,n=e._y,s=e._z,a=e._w,o=this.dot(e);o<0&&(i=-i,n=-n,s=-s,a=-a,o=-o);let l=1-t;if(o<.9995){const c=Math.acos(o),u=Math.sin(c);l=Math.sin(l*c)/u,t=Math.sin(t*c)/u,this._x=this._x*l+i*t,this._y=this._y*l+n*t,this._z=this._z*l+s*t,this._w=this._w*l+a*t,this._onChangeCallback()}else this._x=this._x*l+i*t,this._y=this._y*l+n*t,this._z=this._z*l+s*t,this._w=this._w*l+a*t,this.normalize();return this}slerpQuaternions(e,t,i){return this.copy(e).slerp(t,i)}random(){const e=2*Math.PI*Math.random(),t=2*Math.PI*Math.random(),i=Math.random(),n=Math.sqrt(1-i),s=Math.sqrt(i);return this.set(n*Math.sin(e),n*Math.cos(e),s*Math.sin(t),s*Math.cos(t))}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._w===this._w}fromArray(e,t=0){return this._x=e[t],this._y=e[t+1],this._z=e[t+2],this._w=e[t+3],this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._w,e}fromBufferAttribute(e,t){return this._x=e.getX(t),this._y=e.getY(t),this._z=e.getZ(t),this._w=e.getW(t),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}}class F{static{this.prototype.isVector3=!0}constructor(e=0,t=0,i=0){this.x=e,this.y=t,this.z=i}set(e,t,i){return i===void 0&&(i=this.z),this.x=e,this.y=t,this.z=i,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;default:throw new Error("THREE.Vector3: index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw new Error("THREE.Vector3: index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this}multiplyVectors(e,t){return this.x=e.x*t.x,this.y=e.y*t.y,this.z=e.z*t.z,this}applyEuler(e){return this.applyQuaternion(ah.setFromEuler(e))}applyAxisAngle(e,t){return this.applyQuaternion(ah.setFromAxisAngle(e,t))}applyMatrix3(e){const t=this.x,i=this.y,n=this.z,s=e.elements;return this.x=s[0]*t+s[3]*i+s[6]*n,this.y=s[1]*t+s[4]*i+s[7]*n,this.z=s[2]*t+s[5]*i+s[8]*n,this}applyNormalMatrix(e){return this.applyMatrix3(e).normalize()}applyMatrix4(e){const t=this.x,i=this.y,n=this.z,s=e.elements,a=1/(s[3]*t+s[7]*i+s[11]*n+s[15]);return this.x=(s[0]*t+s[4]*i+s[8]*n+s[12])*a,this.y=(s[1]*t+s[5]*i+s[9]*n+s[13])*a,this.z=(s[2]*t+s[6]*i+s[10]*n+s[14])*a,this}applyQuaternion(e){const t=this.x,i=this.y,n=this.z,s=e.x,a=e.y,o=e.z,l=e.w,c=2*(a*n-o*i),u=2*(o*t-s*n),d=2*(s*i-a*t);return this.x=t+l*c+a*d-o*u,this.y=i+l*u+o*c-s*d,this.z=n+l*d+s*u-a*c,this}project(e){return this.applyMatrix4(e.matrixWorldInverse).applyMatrix4(e.projectionMatrix)}unproject(e){return this.applyMatrix4(e.projectionMatrixInverse).applyMatrix4(e.matrixWorld)}transformDirection(e){const t=this.x,i=this.y,n=this.z,s=e.elements;return this.x=s[0]*t+s[4]*i+s[8]*n,this.y=s[1]*t+s[5]*i+s[9]*n,this.z=s[2]*t+s[6]*i+s[10]*n,this.normalize()}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this}divideScalar(e){return this.multiplyScalar(1/e)}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this}clamp(e,t){return this.x=nt(this.x,e.x,t.x),this.y=nt(this.y,e.y,t.y),this.z=nt(this.z,e.z,t.z),this}clampScalar(e,t){return this.x=nt(this.x,e,t),this.y=nt(this.y,e,t),this.z=nt(this.z,e,t),this}clampLength(e,t){const i=this.length();return this.divideScalar(i||1).multiplyScalar(nt(i,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this}lerpVectors(e,t,i){return this.x=e.x+(t.x-e.x)*i,this.y=e.y+(t.y-e.y)*i,this.z=e.z+(t.z-e.z)*i,this}cross(e){return this.crossVectors(this,e)}crossVectors(e,t){const i=e.x,n=e.y,s=e.z,a=t.x,o=t.y,l=t.z;return this.x=n*l-s*o,this.y=s*a-i*l,this.z=i*o-n*a,this}projectOnVector(e){const t=e.lengthSq();if(t===0)return this.set(0,0,0);const i=e.dot(this)/t;return this.copy(e).multiplyScalar(i)}projectOnPlane(e){return ko.copy(this).projectOnVector(e),this.sub(ko)}reflect(e){return this.sub(ko.copy(e).multiplyScalar(2*this.dot(e)))}angleTo(e){const t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;const i=this.dot(e)/t;return Math.acos(nt(i,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){const t=this.x-e.x,i=this.y-e.y,n=this.z-e.z;return t*t+i*i+n*n}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)+Math.abs(this.z-e.z)}setFromSpherical(e){return this.setFromSphericalCoords(e.radius,e.phi,e.theta)}setFromSphericalCoords(e,t,i){const n=Math.sin(t)*e;return this.x=n*Math.sin(i),this.y=Math.cos(t)*e,this.z=n*Math.cos(i),this}setFromCylindrical(e){return this.setFromCylindricalCoords(e.radius,e.theta,e.y)}setFromCylindricalCoords(e,t,i){return this.x=e*Math.sin(t),this.y=i,this.z=e*Math.cos(t),this}setFromMatrixPosition(e){const t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this}setFromMatrixScale(e){const t=this.setFromMatrixColumn(e,0).length(),i=this.setFromMatrixColumn(e,1).length(),n=this.setFromMatrixColumn(e,2).length();return this.x=t,this.y=i,this.z=n,this}setFromMatrixColumn(e,t){return this.fromArray(e.elements,t*4)}setFromMatrix3Column(e,t){return this.fromArray(e.elements,t*3)}setFromEuler(e){return this.x=e._x,this.y=e._y,this.z=e._z,this}setFromColor(e){return this.x=e.r,this.y=e.g,this.z=e.b,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){const e=Math.random()*Math.PI*2,t=Math.random()*2-1,i=Math.sqrt(1-t*t);return this.x=i*Math.cos(e),this.y=t,this.z=i*Math.sin(e),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}}const ko=new F,ah=new Zn;class Qe{static{this.prototype.isMatrix3=!0}constructor(e,t,i,n,s,a,o,l,c){this.elements=[1,0,0,0,1,0,0,0,1],e!==void 0&&this.set(e,t,i,n,s,a,o,l,c)}set(e,t,i,n,s,a,o,l,c){const u=this.elements;return u[0]=e,u[1]=n,u[2]=o,u[3]=t,u[4]=s,u[5]=l,u[6]=i,u[7]=a,u[8]=c,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(e){const t=this.elements,i=e.elements;return t[0]=i[0],t[1]=i[1],t[2]=i[2],t[3]=i[3],t[4]=i[4],t[5]=i[5],t[6]=i[6],t[7]=i[7],t[8]=i[8],this}extractBasis(e,t,i){return e.setFromMatrix3Column(this,0),t.setFromMatrix3Column(this,1),i.setFromMatrix3Column(this,2),this}setFromMatrix4(e){const t=e.elements;return this.set(t[0],t[4],t[8],t[1],t[5],t[9],t[2],t[6],t[10]),this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){const i=e.elements,n=t.elements,s=this.elements,a=i[0],o=i[3],l=i[6],c=i[1],u=i[4],d=i[7],h=i[2],f=i[5],g=i[8],_=n[0],p=n[3],m=n[6],x=n[1],b=n[4],S=n[7],E=n[2],A=n[5],v=n[8];return s[0]=a*_+o*x+l*E,s[3]=a*p+o*b+l*A,s[6]=a*m+o*S+l*v,s[1]=c*_+u*x+d*E,s[4]=c*p+u*b+d*A,s[7]=c*m+u*S+d*v,s[2]=h*_+f*x+g*E,s[5]=h*p+f*b+g*A,s[8]=h*m+f*S+g*v,this}multiplyScalar(e){const t=this.elements;return t[0]*=e,t[3]*=e,t[6]*=e,t[1]*=e,t[4]*=e,t[7]*=e,t[2]*=e,t[5]*=e,t[8]*=e,this}determinant(){const e=this.elements,t=e[0],i=e[1],n=e[2],s=e[3],a=e[4],o=e[5],l=e[6],c=e[7],u=e[8];return t*a*u-t*o*c-i*s*u+i*o*l+n*s*c-n*a*l}invert(){const e=this.elements,t=e[0],i=e[1],n=e[2],s=e[3],a=e[4],o=e[5],l=e[6],c=e[7],u=e[8],d=u*a-o*c,h=o*l-u*s,f=c*s-a*l,g=t*d+i*h+n*f;if(g===0)return this.set(0,0,0,0,0,0,0,0,0);const _=1/g;return e[0]=d*_,e[1]=(n*c-u*i)*_,e[2]=(o*i-n*a)*_,e[3]=h*_,e[4]=(u*t-n*l)*_,e[5]=(n*s-o*t)*_,e[6]=f*_,e[7]=(i*l-c*t)*_,e[8]=(a*t-i*s)*_,this}transpose(){let e;const t=this.elements;return e=t[1],t[1]=t[3],t[3]=e,e=t[2],t[2]=t[6],t[6]=e,e=t[5],t[5]=t[7],t[7]=e,this}getNormalMatrix(e){return this.setFromMatrix4(e).invert().transpose()}transposeIntoArray(e){const t=this.elements;return e[0]=t[0],e[1]=t[3],e[2]=t[6],e[3]=t[1],e[4]=t[4],e[5]=t[7],e[6]=t[2],e[7]=t[5],e[8]=t[8],this}setUvTransform(e,t,i,n,s,a,o){const l=Math.cos(s),c=Math.sin(s);return this.set(i*l,i*c,-i*(l*a+c*o)+a+e,-n*c,n*l,-n*(-c*a+l*o)+o+t,0,0,1),this}scale(e,t){return Qa("Matrix3: .scale() is deprecated. Use .makeScale() instead."),this.premultiply(Go.makeScale(e,t)),this}rotate(e){return Qa("Matrix3: .rotate() is deprecated. Use .makeRotation() instead."),this.premultiply(Go.makeRotation(-e)),this}translate(e,t){return Qa("Matrix3: .translate() is deprecated. Use .makeTranslation() instead."),this.premultiply(Go.makeTranslation(e,t)),this}makeTranslation(e,t){return e.isVector2?this.set(1,0,e.x,0,1,e.y,0,0,1):this.set(1,0,e,0,1,t,0,0,1),this}makeRotation(e){const t=Math.cos(e),i=Math.sin(e);return this.set(t,-i,0,i,t,0,0,0,1),this}makeScale(e,t){return this.set(e,0,0,0,t,0,0,0,1),this}equals(e){const t=this.elements,i=e.elements;for(let n=0;n<9;n++)if(t[n]!==i[n])return!1;return!0}fromArray(e,t=0){for(let i=0;i<9;i++)this.elements[i]=e[i+t];return this}toArray(e=[],t=0){const i=this.elements;return e[t]=i[0],e[t+1]=i[1],e[t+2]=i[2],e[t+3]=i[3],e[t+4]=i[4],e[t+5]=i[5],e[t+6]=i[6],e[t+7]=i[7],e[t+8]=i[8],e}clone(){return new this.constructor().fromArray(this.elements)}}const Go=new Qe,oh=new Qe().set(.4123908,.3575843,.1804808,.212639,.7151687,.0721923,.0193308,.1191948,.9505322),lh=new Qe().set(3.2409699,-1.5373832,-.4986108,-.9692436,1.8759675,.0415551,.0556301,-.203977,1.0569715);function Y_(){const r={enabled:!0,workingColorSpace:lo,spaces:{},convert:function(n,s,a){return this.enabled===!1||s===a||!s||!a||(this.spaces[s].transfer===vt&&(n.r=Rn(n.r),n.g=Rn(n.g),n.b=Rn(n.b)),this.spaces[s].primaries!==this.spaces[a].primaries&&(n.applyMatrix3(this.spaces[s].toXYZ),n.applyMatrix3(this.spaces[a].fromXYZ)),this.spaces[a].transfer===vt&&(n.r=Yr(n.r),n.g=Yr(n.g),n.b=Yr(n.b))),n},workingToColorSpace:function(n,s){return this.convert(n,this.workingColorSpace,s)},colorSpaceToWorking:function(n,s){return this.convert(n,s,this.workingColorSpace)},getPrimaries:function(n){return this.spaces[n].primaries},getTransfer:function(n){return n===En?co:this.spaces[n].transfer},getToneMappingMode:function(n){return this.spaces[n].outputColorSpaceConfig.toneMappingMode||"standard"},getLuminanceCoefficients:function(n,s=this.workingColorSpace){return n.fromArray(this.spaces[s].luminanceCoefficients)},define:function(n){Object.assign(this.spaces,n)},_getMatrix:function(n,s,a){return n.copy(this.spaces[a].fromXYZ).multiply(this.spaces[s].toXYZ)},_getDrawingBufferColorSpace:function(n){return this.spaces[n].outputColorSpaceConfig.drawingBufferColorSpace},_getUnpackColorSpace:function(n=this.workingColorSpace){return this.spaces[n].workingColorSpaceConfig.unpackColorSpace}},e=[.64,.33,.3,.6,.15,.06],t=[.2126,.7152,.0722],i=[.3127,.329];return r.define({[lo]:{primaries:e,whitePoint:i,transfer:co,toXYZ:oh,fromXYZ:lh,luminanceCoefficients:t,workingColorSpaceConfig:{unpackColorSpace:yi},outputColorSpaceConfig:{drawingBufferColorSpace:yi}},[yi]:{primaries:e,whitePoint:i,transfer:vt,toXYZ:oh,fromXYZ:lh,luminanceCoefficients:t,outputColorSpaceConfig:{drawingBufferColorSpace:yi}}}),r}const lt=Y_();function Rn(r){return r<.04045?r*.0773993808:Math.pow(r*.9478672986+.0521327014,2.4)}function Yr(r){return r<.0031308?r*12.92:1.055*Math.pow(r,.41666)-.055}let br;class K_{static getDataURL(e,t="image/png"){if(/^data:/i.test(e.src)||typeof HTMLCanvasElement>"u")return e.src;let i;if(e instanceof HTMLCanvasElement)i=e;else{br===void 0&&(br=Ws("canvas")),br.width=e.width,br.height=e.height;const n=br.getContext("2d");e instanceof ImageData?n.putImageData(e,0,0):n.drawImage(e,0,0,e.width,e.height),i=br}return i.toDataURL(t)}static sRGBToLinear(e){if(typeof HTMLImageElement<"u"&&e instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&e instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&e instanceof ImageBitmap){const t=Ws("canvas");t.width=e.width,t.height=e.height;const i=t.getContext("2d");i.drawImage(e,0,0,e.width,e.height);const n=i.getImageData(0,0,e.width,e.height),s=n.data;for(let a=0;a<s.length;a++)s[a]=Rn(s[a]/255)*255;return i.putImageData(n,0,0),t}else if(e.data){const t=e.data.slice(0);for(let i=0;i<t.length;i++)t instanceof Uint8Array||t instanceof Uint8ClampedArray?t[i]=Math.floor(Rn(t[i]/255)*255):t[i]=Rn(t[i]);return{data:t,width:e.width,height:e.height}}else return We("ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied."),e}}let Z_=0;class nu{constructor(e=null){this.isTextureSource=!0,Object.defineProperty(this,"id",{value:Z_++}),this.uuid=us(),this.data=e,this.dataReady=!0,this.version=0}getSize(e){const t=this.data;return typeof HTMLVideoElement<"u"&&t instanceof HTMLVideoElement?e.set(t.videoWidth,t.videoHeight,0):typeof VideoFrame<"u"&&t instanceof VideoFrame?e.set(t.displayWidth,t.displayHeight,0):t!==null?e.set(t.width||0,t.height||0,t.depth||0):e.set(0,0,0),e}set needsUpdate(e){e===!0&&this.version++}toJSON(e){const t=e===void 0||typeof e=="string";if(!t&&e.images[this.uuid]!==void 0)return e.images[this.uuid];const i={uuid:this.uuid,url:""},n=this.data;if(n!==null){let s;if(Array.isArray(n)){s=[];for(let a=0,o=n.length;a<o;a++)n[a].isDataTexture?s.push(Ho(n[a].image)):s.push(Ho(n[a]))}else s=Ho(n);i.url=s}return t||(e.images[this.uuid]=i),i}}function Ho(r){return typeof HTMLImageElement<"u"&&r instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&r instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&r instanceof ImageBitmap?K_.getDataURL(r):r.data?{data:Array.from(r.data),width:r.width,height:r.height,type:r.data.constructor.name}:(We("Texture: Unable to serialize Texture."),{})}let J_=0;const Vo=new F;class hi extends tr{constructor(e=hi.DEFAULT_IMAGE,t=hi.DEFAULT_MAPPING,i=Tn,n=Tn,s=_i,a=An,o=un,l=Li,c=hi.DEFAULT_ANISOTROPY,u=En){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:J_++}),this.uuid=us(),this.name="",this.source=new nu(e),this.mipmaps=[],this.mapping=t,this.channel=0,this.wrapS=i,this.wrapT=n,this.magFilter=s,this.minFilter=a,this.anisotropy=c,this.format=o,this.internalFormat=null,this.type=l,this.offset=new ze(0,0),this.repeat=new ze(1,1),this.center=new ze(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new Qe,this.generateMipmaps=!0,this.mipmapsAutoUpdate=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=u,this.userData={},this.updateRanges=[],this.version=0,this.onUpdate=null,this.renderTarget=null,this.isRenderTargetTexture=!1,this.isArrayTexture=!!(e&&e.depth&&e.depth>1),this.pmremVersion=0,this.isPMREMTexture=!1,this.normalized=!1}get width(){return this.source.getSize(Vo).x}get height(){return this.source.getSize(Vo).y}get depth(){return this.source.getSize(Vo).z}get image(){return this.source.data}set image(e){this.source.data=e}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}clone(){return new this.constructor().copy(this)}copy(e){return this.name=e.name,this.source=e.source,this.mipmaps=e.mipmaps.slice(0),this.mapping=e.mapping,this.channel=e.channel,this.wrapS=e.wrapS,this.wrapT=e.wrapT,this.magFilter=e.magFilter,this.minFilter=e.minFilter,this.anisotropy=e.anisotropy,this.format=e.format,this.internalFormat=e.internalFormat,this.type=e.type,this.normalized=e.normalized,this.offset.copy(e.offset),this.repeat.copy(e.repeat),this.center.copy(e.center),this.rotation=e.rotation,this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrix.copy(e.matrix),this.generateMipmaps=e.generateMipmaps,this.mipmapsAutoUpdate=e.mipmapsAutoUpdate,this.premultiplyAlpha=e.premultiplyAlpha,this.flipY=e.flipY,this.unpackAlignment=e.unpackAlignment,this.colorSpace=e.colorSpace,this.renderTarget=e.renderTarget,this.isRenderTargetTexture=e.isRenderTargetTexture,this.isPMREMTexture=e.isPMREMTexture,this.isArrayTexture=e.isArrayTexture,this.userData=JSON.parse(JSON.stringify(e.userData)),this.needsUpdate=!0,this}setValues(e){for(const t in e){const i=e[t];if(i===void 0){We(`Texture.setValues(): parameter '${t}' has value of undefined.`);continue}const n=this[t];if(n===void 0){We(`Texture.setValues(): property '${t}' does not exist.`);continue}n&&i&&n.isVector2&&i.isVector2||n&&i&&n.isVector3&&i.isVector3||n&&i&&n.isMatrix3&&i.isMatrix3?n.copy(i):this[t]=i}}toJSON(e){const t=e===void 0||typeof e=="string";if(!t&&e.textures[this.uuid]!==void 0)return e.textures[this.uuid];const i={metadata:{version:4.7,type:"Texture",generator:"Texture.toJSON"},uuid:this.uuid,name:this.name,image:this.source.toJSON(e).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,normalized:this.normalized,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,mipmapsAutoUpdate:this.mipmapsAutoUpdate,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(i.userData=this.userData),t||(e.textures[this.uuid]=i),i}dispose(){this.dispatchEvent({type:"dispose"})}transformUv(e){if(this.mapping!==jd)return e;if(e.applyMatrix3(this.matrix),e.x<0||e.x>1)switch(this.wrapS){case Il:e.x=e.x-Math.floor(e.x);break;case Tn:e.x=e.x<0?0:1;break;case Ul:Math.abs(Math.floor(e.x)%2)===1?e.x=Math.ceil(e.x)-e.x:e.x=e.x-Math.floor(e.x);break}if(e.y<0||e.y>1)switch(this.wrapT){case Il:e.y=e.y-Math.floor(e.y);break;case Tn:e.y=e.y<0?0:1;break;case Ul:Math.abs(Math.floor(e.y)%2)===1?e.y=Math.ceil(e.y)-e.y:e.y=e.y-Math.floor(e.y);break}return this.flipY&&(e.y=1-e.y),e}set needsUpdate(e){e===!0&&(this.version++,this.source.needsUpdate=!0)}set needsPMREMUpdate(e){e===!0&&this.pmremVersion++}}hi.DEFAULT_IMAGE=null;hi.DEFAULT_MAPPING=jd;hi.DEFAULT_ANISOTROPY=1;class Ht{static{this.prototype.isVector4=!0}constructor(e=0,t=0,i=0,n=1){this.x=e,this.y=t,this.z=i,this.w=n}get width(){return this.z}set width(e){this.z=e}get height(){return this.w}set height(e){this.w=e}set(e,t,i,n){return this.x=e,this.y=t,this.z=i,this.w=n,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this.w=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setW(e){return this.w=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;case 3:this.w=t;break;default:throw new Error("THREE.Vector4: index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw new Error("THREE.Vector4: index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this.w=e.w!==void 0?e.w:1,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this.w+=e.w,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this.w+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this.w=e.w+t.w,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this.w+=e.w*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this.w-=e.w,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this.w-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this.w=e.w-t.w,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this.w*=e.w,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this.w*=e,this}applyMatrix4(e){const t=this.x,i=this.y,n=this.z,s=this.w,a=e.elements;return this.x=a[0]*t+a[4]*i+a[8]*n+a[12]*s,this.y=a[1]*t+a[5]*i+a[9]*n+a[13]*s,this.z=a[2]*t+a[6]*i+a[10]*n+a[14]*s,this.w=a[3]*t+a[7]*i+a[11]*n+a[15]*s,this}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this.w/=e.w,this}divideScalar(e){return this.multiplyScalar(1/e)}setAxisAngleFromQuaternion(e){this.w=2*Math.acos(e.w);const t=Math.sqrt(1-e.w*e.w);return t<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=e.x/t,this.y=e.y/t,this.z=e.z/t),this}setAxisAngleFromRotationMatrix(e){let t,i,n,s;const l=e.elements,c=l[0],u=l[4],d=l[8],h=l[1],f=l[5],g=l[9],_=l[2],p=l[6],m=l[10];if(Math.abs(u-h)<.01&&Math.abs(d-_)<.01&&Math.abs(g-p)<.01){if(Math.abs(u+h)<.1&&Math.abs(d+_)<.1&&Math.abs(g+p)<.1&&Math.abs(c+f+m-3)<.1)return this.set(1,0,0,0),this;t=Math.PI;const b=(c+1)/2,S=(f+1)/2,E=(m+1)/2,A=(u+h)/4,v=(d+_)/4,M=(g+p)/4;return b>S&&b>E?b<.01?(i=0,n=.707106781,s=.707106781):(i=Math.sqrt(b),n=A/i,s=v/i):S>E?S<.01?(i=.707106781,n=0,s=.707106781):(n=Math.sqrt(S),i=A/n,s=M/n):E<.01?(i=.707106781,n=.707106781,s=0):(s=Math.sqrt(E),i=v/s,n=M/s),this.set(i,n,s,t),this}let x=Math.sqrt((p-g)*(p-g)+(d-_)*(d-_)+(h-u)*(h-u));return Math.abs(x)<.001&&(x=1),this.x=(p-g)/x,this.y=(d-_)/x,this.z=(h-u)/x,this.w=Math.acos((c+f+m-1)/2),this}setFromMatrixPosition(e){const t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this.w=t[15],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this.w=Math.min(this.w,e.w),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this.w=Math.max(this.w,e.w),this}clamp(e,t){return this.x=nt(this.x,e.x,t.x),this.y=nt(this.y,e.y,t.y),this.z=nt(this.z,e.z,t.z),this.w=nt(this.w,e.w,t.w),this}clampScalar(e,t){return this.x=nt(this.x,e,t),this.y=nt(this.y,e,t),this.z=nt(this.z,e,t),this.w=nt(this.w,e,t),this}clampLength(e,t){const i=this.length();return this.divideScalar(i||1).multiplyScalar(nt(i,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z+this.w*e.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this.w+=(e.w-this.w)*t,this}lerpVectors(e,t,i){return this.x=e.x+(t.x-e.x)*i,this.y=e.y+(t.y-e.y)*i,this.z=e.z+(t.z-e.z)*i,this.w=e.w+(t.w-e.w)*i,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z&&e.w===this.w}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this.w=e[t+3],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e[t+3]=this.w,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this.w=e.getW(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}}class Q_ extends tr{constructor(e=1,t=1,i={}){super(),i=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:_i,depthBuffer:!0,stencilBuffer:!1,resolveColorBuffer:!0,resolveDepthBuffer:!0,resolveStencilBuffer:!0,storeMultisampledColorBuffer:!0,storeMultisampledDepthBuffer:!0,storeMultisampledStencilBuffer:!0,depthTexture:null,samples:0,count:1,depth:1,multiview:!1,useArrayDepthTexture:!1},i),this.isRenderTarget=!0,this.width=e,this.height=t,this.depth=i.depth,this.scissor=new Ht(0,0,e,t),this.scissorTest=!1,this.viewport=new Ht(0,0,e,t),this.textures=[];const n=i.count;for(let s=0;s<n;s++)this.textures[s]=new hi({width:e,height:t,depth:i.depth}),this.textures[s].isRenderTargetTexture=!0,this.textures[s].renderTarget=this;this._setTextureOptions(i),this.depthBuffer=i.depthBuffer,this.stencilBuffer=i.stencilBuffer,this.resolveColorBuffer=i.resolveColorBuffer,this.resolveDepthBuffer=i.resolveDepthBuffer,this.resolveStencilBuffer=i.resolveStencilBuffer,this.storeMultisampledColorBuffer=i.storeMultisampledColorBuffer,this.storeMultisampledDepthBuffer=i.storeMultisampledDepthBuffer,this.storeMultisampledStencilBuffer=i.storeMultisampledStencilBuffer,this._depthTexture=null,this.depthTexture=i.depthTexture,this.samples=i.samples,this.multiview=i.multiview,this.useArrayDepthTexture=i.useArrayDepthTexture}_setTextureOptions(e={}){const t={minFilter:_i,generateMipmaps:!1,flipY:!1,internalFormat:null};e.mapping!==void 0&&(t.mapping=e.mapping),e.wrapS!==void 0&&(t.wrapS=e.wrapS),e.wrapT!==void 0&&(t.wrapT=e.wrapT),e.wrapR!==void 0&&(t.wrapR=e.wrapR),e.magFilter!==void 0&&(t.magFilter=e.magFilter),e.minFilter!==void 0&&(t.minFilter=e.minFilter),e.format!==void 0&&(t.format=e.format),e.type!==void 0&&(t.type=e.type),e.anisotropy!==void 0&&(t.anisotropy=e.anisotropy),e.colorSpace!==void 0&&(t.colorSpace=e.colorSpace),e.flipY!==void 0&&(t.flipY=e.flipY),e.generateMipmaps!==void 0&&(t.generateMipmaps=e.generateMipmaps),e.mipmapsAutoUpdate!==void 0&&(t.mipmapsAutoUpdate=e.mipmapsAutoUpdate),e.internalFormat!==void 0&&(t.internalFormat=e.internalFormat);for(let i=0;i<this.textures.length;i++)this.textures[i].setValues(t)}get texture(){return this.textures[0]}set texture(e){this.textures[0]=e}set depthTexture(e){this._depthTexture!==null&&this._depthTexture.renderTarget===this&&(this._depthTexture.renderTarget=null),e!==null&&e.renderTarget===null&&(e.renderTarget=this),this._depthTexture=e}get depthTexture(){return this._depthTexture}setSize(e,t,i=1){if(this.width!==e||this.height!==t||this.depth!==i){this.width=e,this.height=t,this.depth=i;for(let n=0,s=this.textures.length;n<s;n++)this.textures[n].image.width=e,this.textures[n].image.height=t,this.textures[n].image.depth=i,this.textures[n].isData3DTexture!==!0&&(this.textures[n].isArrayTexture=this.textures[n].image.depth>1);this.dispose()}this.viewport.set(0,0,e,t),this.scissor.set(0,0,e,t)}clone(){return new this.constructor().copy(this)}copy(e){this.width=e.width,this.height=e.height,this.depth=e.depth,this.scissor.copy(e.scissor),this.scissorTest=e.scissorTest,this.viewport.copy(e.viewport),this.textures.length=0;for(let t=0,i=e.textures.length;t<i;t++){this.textures[t]=e.textures[t].clone(),this.textures[t].isRenderTargetTexture=!0,this.textures[t].renderTarget=this;const n=Object.assign({},e.textures[t].image);this.textures[t].source=new nu(n)}if(this.depthBuffer=e.depthBuffer,this.stencilBuffer=e.stencilBuffer,this.resolveColorBuffer=e.resolveColorBuffer,this.resolveDepthBuffer=e.resolveDepthBuffer,this.resolveStencilBuffer=e.resolveStencilBuffer,this.storeMultisampledColorBuffer=e.storeMultisampledColorBuffer,this.storeMultisampledDepthBuffer=e.storeMultisampledDepthBuffer,this.storeMultisampledStencilBuffer=e.storeMultisampledStencilBuffer,e.depthTexture!==null)if(e.depthTexture.renderTarget===e){const t=e.depthTexture.clone();t.renderTarget=null,this.depthTexture=t}else this.depthTexture=e.depthTexture;else this.depthTexture=null;return this.samples=e.samples,this.multiview=e.multiview,this.useArrayDepthTexture=e.useArrayDepthTexture,this}dispose(){this.dispatchEvent({type:"dispose"})}}class xi extends Q_{constructor(e=1,t=1,i={}){super(e,t,i),this.isWebGLRenderTarget=!0}}class _f extends hi{constructor(e=null,t=1,i=1,n=1){super(null),this.isDataArrayTexture=!0,this.image={data:e,width:t,height:i,depth:n},this.magFilter=ni,this.minFilter=ni,this.wrapR=Tn,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1,this.layerUpdates=new Set}copy(e){return super.copy(e),this.wrapR=e.wrapR,this}addLayerUpdate(e){this.layerUpdates.add(e)}clearLayerUpdates(){this.layerUpdates.clear()}}class $_ extends hi{constructor(e=null,t=1,i=1,n=1){super(null),this.isData3DTexture=!0,this.image={data:e,width:t,height:i,depth:n},this.magFilter=ni,this.minFilter=ni,this.wrapR=Tn,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}copy(e){return super.copy(e),this.wrapR=e.wrapR,this}}class At{static{this.prototype.isMatrix4=!0}constructor(e,t,i,n,s,a,o,l,c,u,d,h,f,g,_,p){this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],e!==void 0&&this.set(e,t,i,n,s,a,o,l,c,u,d,h,f,g,_,p)}set(e,t,i,n,s,a,o,l,c,u,d,h,f,g,_,p){const m=this.elements;return m[0]=e,m[4]=t,m[8]=i,m[12]=n,m[1]=s,m[5]=a,m[9]=o,m[13]=l,m[2]=c,m[6]=u,m[10]=d,m[14]=h,m[3]=f,m[7]=g,m[11]=_,m[15]=p,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new At().fromArray(this.elements)}copy(e){const t=this.elements,i=e.elements;return t[0]=i[0],t[1]=i[1],t[2]=i[2],t[3]=i[3],t[4]=i[4],t[5]=i[5],t[6]=i[6],t[7]=i[7],t[8]=i[8],t[9]=i[9],t[10]=i[10],t[11]=i[11],t[12]=i[12],t[13]=i[13],t[14]=i[14],t[15]=i[15],this}copyPosition(e){const t=this.elements,i=e.elements;return t[12]=i[12],t[13]=i[13],t[14]=i[14],this}setFromMatrix3(e){const t=e.elements;return this.set(t[0],t[3],t[6],0,t[1],t[4],t[7],0,t[2],t[5],t[8],0,0,0,0,1),this}extractBasis(e,t,i){return this.determinantAffine()===0?(e.set(1,0,0),t.set(0,1,0),i.set(0,0,1),this):(e.setFromMatrixColumn(this,0),t.setFromMatrixColumn(this,1),i.setFromMatrixColumn(this,2),this)}makeBasis(e,t,i){return this.set(e.x,t.x,i.x,0,e.y,t.y,i.y,0,e.z,t.z,i.z,0,0,0,0,1),this}extractRotation(e){if(e.determinantAffine()===0)return this.identity();const t=this.elements,i=e.elements,n=1/Er.setFromMatrixColumn(e,0).length(),s=1/Er.setFromMatrixColumn(e,1).length(),a=1/Er.setFromMatrixColumn(e,2).length();return t[0]=i[0]*n,t[1]=i[1]*n,t[2]=i[2]*n,t[3]=0,t[4]=i[4]*s,t[5]=i[5]*s,t[6]=i[6]*s,t[7]=0,t[8]=i[8]*a,t[9]=i[9]*a,t[10]=i[10]*a,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromEuler(e){const t=this.elements,i=e.x,n=e.y,s=e.z,a=Math.cos(i),o=Math.sin(i),l=Math.cos(n),c=Math.sin(n),u=Math.cos(s),d=Math.sin(s);if(e.order==="XYZ"){const h=a*u,f=a*d,g=o*u,_=o*d;t[0]=l*u,t[4]=-l*d,t[8]=c,t[1]=f+g*c,t[5]=h-_*c,t[9]=-o*l,t[2]=_-h*c,t[6]=g+f*c,t[10]=a*l}else if(e.order==="YXZ"){const h=l*u,f=l*d,g=c*u,_=c*d;t[0]=h+_*o,t[4]=g*o-f,t[8]=a*c,t[1]=a*d,t[5]=a*u,t[9]=-o,t[2]=f*o-g,t[6]=_+h*o,t[10]=a*l}else if(e.order==="ZXY"){const h=l*u,f=l*d,g=c*u,_=c*d;t[0]=h-_*o,t[4]=-a*d,t[8]=g+f*o,t[1]=f+g*o,t[5]=a*u,t[9]=_-h*o,t[2]=-a*c,t[6]=o,t[10]=a*l}else if(e.order==="ZYX"){const h=a*u,f=a*d,g=o*u,_=o*d;t[0]=l*u,t[4]=g*c-f,t[8]=h*c+_,t[1]=l*d,t[5]=_*c+h,t[9]=f*c-g,t[2]=-c,t[6]=o*l,t[10]=a*l}else if(e.order==="YZX"){const h=a*l,f=a*c,g=o*l,_=o*c;t[0]=l*u,t[4]=_-h*d,t[8]=g*d+f,t[1]=d,t[5]=a*u,t[9]=-o*u,t[2]=-c*u,t[6]=f*d+g,t[10]=h-_*d}else if(e.order==="XZY"){const h=a*l,f=a*c,g=o*l,_=o*c;t[0]=l*u,t[4]=-d,t[8]=c*u,t[1]=h*d+_,t[5]=a*u,t[9]=f*d-g,t[2]=g*d-f,t[6]=o*u,t[10]=_*d+h}return t[3]=0,t[7]=0,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromQuaternion(e){return this.compose(j_,e,eg)}lookAt(e,t,i){const n=this.elements;return Ci.subVectors(e,t),Ci.lengthSq()===0&&(Ci.z=1),Ci.normalize(),Nn.crossVectors(i,Ci),Nn.lengthSq()===0&&(Math.abs(i.z)===1?Ci.x+=1e-4:Ci.z+=1e-4,Ci.normalize(),Nn.crossVectors(i,Ci)),Nn.normalize(),_a.crossVectors(Ci,Nn),n[0]=Nn.x,n[4]=_a.x,n[8]=Ci.x,n[1]=Nn.y,n[5]=_a.y,n[9]=Ci.y,n[2]=Nn.z,n[6]=_a.z,n[10]=Ci.z,this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){const i=e.elements,n=t.elements,s=this.elements,a=i[0],o=i[4],l=i[8],c=i[12],u=i[1],d=i[5],h=i[9],f=i[13],g=i[2],_=i[6],p=i[10],m=i[14],x=i[3],b=i[7],S=i[11],E=i[15],A=n[0],v=n[4],M=n[8],R=n[12],C=n[1],L=n[5],B=n[9],O=n[13],P=n[2],k=n[6],G=n[10],z=n[14],ee=n[3],W=n[7],Z=n[11],te=n[15];return s[0]=a*A+o*C+l*P+c*ee,s[4]=a*v+o*L+l*k+c*W,s[8]=a*M+o*B+l*G+c*Z,s[12]=a*R+o*O+l*z+c*te,s[1]=u*A+d*C+h*P+f*ee,s[5]=u*v+d*L+h*k+f*W,s[9]=u*M+d*B+h*G+f*Z,s[13]=u*R+d*O+h*z+f*te,s[2]=g*A+_*C+p*P+m*ee,s[6]=g*v+_*L+p*k+m*W,s[10]=g*M+_*B+p*G+m*Z,s[14]=g*R+_*O+p*z+m*te,s[3]=x*A+b*C+S*P+E*ee,s[7]=x*v+b*L+S*k+E*W,s[11]=x*M+b*B+S*G+E*Z,s[15]=x*R+b*O+S*z+E*te,this}multiplyScalar(e){const t=this.elements;return t[0]*=e,t[4]*=e,t[8]*=e,t[12]*=e,t[1]*=e,t[5]*=e,t[9]*=e,t[13]*=e,t[2]*=e,t[6]*=e,t[10]*=e,t[14]*=e,t[3]*=e,t[7]*=e,t[11]*=e,t[15]*=e,this}determinant(){const e=this.elements,t=e[0],i=e[4],n=e[8],s=e[12],a=e[1],o=e[5],l=e[9],c=e[13],u=e[2],d=e[6],h=e[10],f=e[14],g=e[3],_=e[7],p=e[11],m=e[15],x=l*f-c*h,b=o*f-c*d,S=o*h-l*d,E=a*f-c*u,A=a*h-l*u,v=a*d-o*u;return t*(_*x-p*b+m*S)-i*(g*x-p*E+m*A)+n*(g*b-_*E+m*v)-s*(g*S-_*A+p*v)}determinantAffine(){const e=this.elements,t=e[0],i=e[4],n=e[8],s=e[1],a=e[5],o=e[9],l=e[2],c=e[6],u=e[10];return t*(a*u-o*c)-i*(s*u-o*l)+n*(s*c-a*l)}transpose(){const e=this.elements;let t;return t=e[1],e[1]=e[4],e[4]=t,t=e[2],e[2]=e[8],e[8]=t,t=e[6],e[6]=e[9],e[9]=t,t=e[3],e[3]=e[12],e[12]=t,t=e[7],e[7]=e[13],e[13]=t,t=e[11],e[11]=e[14],e[14]=t,this}setPosition(e,t,i){const n=this.elements;return e.isVector3?(n[12]=e.x,n[13]=e.y,n[14]=e.z):(n[12]=e,n[13]=t,n[14]=i),this}invert(){const e=this.elements,t=e[0],i=e[1],n=e[2],s=e[3],a=e[4],o=e[5],l=e[6],c=e[7],u=e[8],d=e[9],h=e[10],f=e[11],g=e[12],_=e[13],p=e[14],m=e[15],x=t*o-i*a,b=t*l-n*a,S=t*c-s*a,E=i*l-n*o,A=i*c-s*o,v=n*c-s*l,M=u*_-d*g,R=u*p-h*g,C=u*m-f*g,L=d*p-h*_,B=d*m-f*_,O=h*m-f*p,P=x*O-b*B+S*L+E*C-A*R+v*M;if(P===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);const k=1/P;return e[0]=(o*O-l*B+c*L)*k,e[1]=(n*B-i*O-s*L)*k,e[2]=(_*v-p*A+m*E)*k,e[3]=(h*A-d*v-f*E)*k,e[4]=(l*C-a*O-c*R)*k,e[5]=(t*O-n*C+s*R)*k,e[6]=(p*S-g*v-m*b)*k,e[7]=(u*v-h*S+f*b)*k,e[8]=(a*B-o*C+c*M)*k,e[9]=(i*C-t*B-s*M)*k,e[10]=(g*A-_*S+m*x)*k,e[11]=(d*S-u*A-f*x)*k,e[12]=(o*R-a*L-l*M)*k,e[13]=(t*L-i*R+n*M)*k,e[14]=(_*b-g*E-p*x)*k,e[15]=(u*E-d*b+h*x)*k,this}scale(e){const t=this.elements,i=e.x,n=e.y,s=e.z;return t[0]*=i,t[4]*=n,t[8]*=s,t[1]*=i,t[5]*=n,t[9]*=s,t[2]*=i,t[6]*=n,t[10]*=s,t[3]*=i,t[7]*=n,t[11]*=s,this}getMaxScaleOnAxis(){const e=this.elements,t=e[0]*e[0]+e[1]*e[1]+e[2]*e[2],i=e[4]*e[4]+e[5]*e[5]+e[6]*e[6],n=e[8]*e[8]+e[9]*e[9]+e[10]*e[10];return Math.sqrt(Math.max(t,i,n))}makeTranslation(e,t,i){return e.isVector3?this.set(1,0,0,e.x,0,1,0,e.y,0,0,1,e.z,0,0,0,1):this.set(1,0,0,e,0,1,0,t,0,0,1,i,0,0,0,1),this}makeRotationX(e){const t=Math.cos(e),i=Math.sin(e);return this.set(1,0,0,0,0,t,-i,0,0,i,t,0,0,0,0,1),this}makeRotationY(e){const t=Math.cos(e),i=Math.sin(e);return this.set(t,0,i,0,0,1,0,0,-i,0,t,0,0,0,0,1),this}makeRotationZ(e){const t=Math.cos(e),i=Math.sin(e);return this.set(t,-i,0,0,i,t,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(e,t){const i=Math.cos(t),n=Math.sin(t),s=1-i,a=e.x,o=e.y,l=e.z,c=s*a,u=s*o;return this.set(c*a+i,c*o-n*l,c*l+n*o,0,c*o+n*l,u*o+i,u*l-n*a,0,c*l-n*o,u*l+n*a,s*l*l+i,0,0,0,0,1),this}makeScale(e,t,i){return this.set(e,0,0,0,0,t,0,0,0,0,i,0,0,0,0,1),this}makeShear(e,t,i,n,s,a){return this.set(1,i,s,0,e,1,a,0,t,n,1,0,0,0,0,1),this}compose(e,t,i){const n=this.elements,s=t._x,a=t._y,o=t._z,l=t._w,c=s+s,u=a+a,d=o+o,h=s*c,f=s*u,g=s*d,_=a*u,p=a*d,m=o*d,x=l*c,b=l*u,S=l*d,E=i.x,A=i.y,v=i.z;return n[0]=(1-(_+m))*E,n[1]=(f+S)*E,n[2]=(g-b)*E,n[3]=0,n[4]=(f-S)*A,n[5]=(1-(h+m))*A,n[6]=(p+x)*A,n[7]=0,n[8]=(g+b)*v,n[9]=(p-x)*v,n[10]=(1-(h+_))*v,n[11]=0,n[12]=e.x,n[13]=e.y,n[14]=e.z,n[15]=1,this}decompose(e,t,i){const n=this.elements;e.x=n[12],e.y=n[13],e.z=n[14];const s=this.determinantAffine();if(s===0)return i.set(1,1,1),t.identity(),this;let a=Er.set(n[0],n[1],n[2]).length();const o=Er.set(n[4],n[5],n[6]).length(),l=Er.set(n[8],n[9],n[10]).length();s<0&&(a=-a),Ki.copy(this);const c=1/a,u=1/o,d=1/l;return Ki.elements[0]*=c,Ki.elements[1]*=c,Ki.elements[2]*=c,Ki.elements[4]*=u,Ki.elements[5]*=u,Ki.elements[6]*=u,Ki.elements[8]*=d,Ki.elements[9]*=d,Ki.elements[10]*=d,t.setFromRotationMatrix(Ki),i.x=a,i.y=o,i.z=l,this}makePerspective(e,t,i,n,s,a,o=en,l=!1){const c=this.elements,u=2*s/(t-e),d=2*s/(i-n),h=(t+e)/(t-e),f=(i+n)/(i-n);let g,_;if(l)g=s/(a-s),_=a*s/(a-s);else if(o===en)g=-(a+s)/(a-s),_=-2*a*s/(a-s);else if(o===Vs)g=-a/(a-s),_=-a*s/(a-s);else throw new Error("THREE.Matrix4.makePerspective(): Invalid coordinate system: "+o);return c[0]=u,c[4]=0,c[8]=h,c[12]=0,c[1]=0,c[5]=d,c[9]=f,c[13]=0,c[2]=0,c[6]=0,c[10]=g,c[14]=_,c[3]=0,c[7]=0,c[11]=-1,c[15]=0,this}makeOrthographic(e,t,i,n,s,a,o=en,l=!1){const c=this.elements,u=2/(t-e),d=2/(i-n),h=-(t+e)/(t-e),f=-(i+n)/(i-n);let g,_;if(l)g=1/(a-s),_=a/(a-s);else if(o===en)g=-2/(a-s),_=-(a+s)/(a-s);else if(o===Vs)g=-1/(a-s),_=-s/(a-s);else throw new Error("THREE.Matrix4.makeOrthographic(): Invalid coordinate system: "+o);return c[0]=u,c[4]=0,c[8]=0,c[12]=h,c[1]=0,c[5]=d,c[9]=0,c[13]=f,c[2]=0,c[6]=0,c[10]=g,c[14]=_,c[3]=0,c[7]=0,c[11]=0,c[15]=1,this}equals(e){const t=this.elements,i=e.elements;for(let n=0;n<16;n++)if(t[n]!==i[n])return!1;return!0}fromArray(e,t=0){for(let i=0;i<16;i++)this.elements[i]=e[i+t];return this}toArray(e=[],t=0){const i=this.elements;return e[t]=i[0],e[t+1]=i[1],e[t+2]=i[2],e[t+3]=i[3],e[t+4]=i[4],e[t+5]=i[5],e[t+6]=i[6],e[t+7]=i[7],e[t+8]=i[8],e[t+9]=i[9],e[t+10]=i[10],e[t+11]=i[11],e[t+12]=i[12],e[t+13]=i[13],e[t+14]=i[14],e[t+15]=i[15],e}}const Er=new F,Ki=new At,j_=new F(0,0,0),eg=new F(1,1,1),Nn=new F,_a=new F,Ci=new F,ch=new At,uh=new Zn;class Jn{constructor(e=0,t=0,i=0,n=Jn.DEFAULT_ORDER){this.isEuler=!0,this._x=e,this._y=t,this._z=i,this._order=n}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get order(){return this._order}set order(e){this._order=e,this._onChangeCallback()}set(e,t,i,n=this._order){return this._x=e,this._y=t,this._z=i,this._order=n,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(e){return this._x=e._x,this._y=e._y,this._z=e._z,this._order=e._order,this._onChangeCallback(),this}setFromRotationMatrix(e,t=this._order,i=!0){const n=e.elements,s=n[0],a=n[4],o=n[8],l=n[1],c=n[5],u=n[9],d=n[2],h=n[6],f=n[10];switch(t){case"XYZ":this._y=Math.asin(nt(o,-1,1)),Math.abs(o)<.9999999?(this._x=Math.atan2(-u,f),this._z=Math.atan2(-a,s)):(this._x=Math.atan2(h,c),this._z=0);break;case"YXZ":this._x=Math.asin(-nt(u,-1,1)),Math.abs(u)<.9999999?(this._y=Math.atan2(o,f),this._z=Math.atan2(l,c)):(this._y=Math.atan2(-d,s),this._z=0);break;case"ZXY":this._x=Math.asin(nt(h,-1,1)),Math.abs(h)<.9999999?(this._y=Math.atan2(-d,f),this._z=Math.atan2(-a,c)):(this._y=0,this._z=Math.atan2(l,s));break;case"ZYX":this._y=Math.asin(-nt(d,-1,1)),Math.abs(d)<.9999999?(this._x=Math.atan2(h,f),this._z=Math.atan2(l,s)):(this._x=0,this._z=Math.atan2(-a,c));break;case"YZX":this._z=Math.asin(nt(l,-1,1)),Math.abs(l)<.9999999?(this._x=Math.atan2(-u,c),this._y=Math.atan2(-d,s)):(this._x=0,this._y=Math.atan2(o,f));break;case"XZY":this._z=Math.asin(-nt(a,-1,1)),Math.abs(a)<.9999999?(this._x=Math.atan2(h,c),this._y=Math.atan2(o,s)):(this._x=Math.atan2(-u,f),this._y=0);break;default:We("Euler: .setFromRotationMatrix() encountered an unknown order: "+t)}return this._order=t,i===!0&&this._onChangeCallback(),this}setFromQuaternion(e,t,i){return ch.makeRotationFromQuaternion(e),this.setFromRotationMatrix(ch,t,i)}setFromVector3(e,t=this._order){return this.set(e.x,e.y,e.z,t)}reorder(e){return uh.setFromEuler(this),this.setFromQuaternion(uh,e)}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._order===this._order}fromArray(e){return this._x=e[0],this._y=e[1],this._z=e[2],e[3]!==void 0&&(this._order=e[3]),this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._order,e}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}}Jn.DEFAULT_ORDER="XYZ";class ru{constructor(){this.mask=1}set(e){this.mask=(1<<e|0)>>>0}enable(e){this.mask|=1<<e|0}enableAll(){this.mask=-1}toggle(e){this.mask^=1<<e|0}disable(e){this.mask&=~(1<<e|0)}disableAll(){this.mask=0}test(e){return(this.mask&e.mask)!==0}isEnabled(e){return(this.mask&(1<<e|0))!==0}}let tg=0;const hh=new F,Tr=new Zn,mn=new At,ga=new F,vs=new F,ig=new F,ng=new Zn,dh=new F(1,0,0),fh=new F(0,1,0),ph=new F(0,0,1),mh={type:"added"},rg={type:"removed"},Ar={type:"childadded",child:null},Wo={type:"childremoved",child:null};class Kt extends tr{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:tg++}),this.uuid=us(),this.name="",this.type="Object3D",this.parent=null,this.children=[],this.up=Kt.DEFAULT_UP.clone();const e=new F,t=new Jn,i=new Zn,n=new F(1,1,1);function s(){i.setFromEuler(t,!1)}function a(){t.setFromQuaternion(i,void 0,!1)}t._onChange(s),i._onChange(a),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:e},rotation:{configurable:!0,enumerable:!0,value:t},quaternion:{configurable:!0,enumerable:!0,value:i},scale:{configurable:!0,enumerable:!0,value:n},modelViewMatrix:{value:new At},normalMatrix:{value:new Qe}}),this.matrix=new At,this.matrixWorld=new At,this.matrixAutoUpdate=Kt.DEFAULT_MATRIX_AUTO_UPDATE,this.matrixWorldAutoUpdate=Kt.DEFAULT_MATRIX_WORLD_AUTO_UPDATE,this.matrixWorldNeedsUpdate=!1,this.layers=new ru,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.customDepthMaterial=void 0,this.customDistanceMaterial=void 0,this.static=!1,this.userData={},this.pivot=null}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(e){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(e),this.matrix.decompose(this.position,this.quaternion,this.scale),this.pivot!==null&&this.position.copy(this.pivot).applyMatrix4(this.matrix).sub(this.pivot)}applyQuaternion(e){return this.quaternion.premultiply(e),this}setRotationFromAxisAngle(e,t){this.quaternion.setFromAxisAngle(e,t)}setRotationFromEuler(e){this.quaternion.setFromEuler(e,!0)}setRotationFromMatrix(e){this.quaternion.setFromRotationMatrix(e)}setRotationFromQuaternion(e){this.quaternion.copy(e)}rotateOnAxis(e,t){return Tr.setFromAxisAngle(e,t),this.quaternion.multiply(Tr),this}rotateOnWorldAxis(e,t){return Tr.setFromAxisAngle(e,t),this.quaternion.premultiply(Tr),this}rotateX(e){return this.rotateOnAxis(dh,e)}rotateY(e){return this.rotateOnAxis(fh,e)}rotateZ(e){return this.rotateOnAxis(ph,e)}translateOnAxis(e,t){return hh.copy(e).applyQuaternion(this.quaternion),this.position.add(hh.multiplyScalar(t)),this}translateX(e){return this.translateOnAxis(dh,e)}translateY(e){return this.translateOnAxis(fh,e)}translateZ(e){return this.translateOnAxis(ph,e)}localToWorld(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(this.matrixWorld)}worldToLocal(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(mn.copy(this.matrixWorld).invert())}lookAt(e,t,i){e.isVector3?ga.copy(e):ga.set(e,t,i);const n=this.parent;this.updateWorldMatrix(!0,!1),vs.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?mn.lookAt(vs,ga,this.up):mn.lookAt(ga,vs,this.up),this.quaternion.setFromRotationMatrix(mn),n&&(mn.extractRotation(n.matrixWorld),Tr.setFromRotationMatrix(mn),this.quaternion.premultiply(Tr.invert()))}add(e){if(arguments.length>1){for(let t=0;t<arguments.length;t++)this.add(arguments[t]);return this}return e===this?(pt("Object3D.add: object can't be added as a child of itself.",e),this):(e&&e.isObject3D?(e.removeFromParent(),e.parent=this,this.children.push(e),e.dispatchEvent(mh),Ar.child=e,this.dispatchEvent(Ar),Ar.child=null):pt("Object3D.add: object not an instance of THREE.Object3D.",e),this)}remove(e){if(arguments.length>1){for(let i=0;i<arguments.length;i++)this.remove(arguments[i]);return this}const t=this.children.indexOf(e);return t!==-1&&(e.parent=null,this.children.splice(t,1),e.dispatchEvent(rg),Wo.child=e,this.dispatchEvent(Wo),Wo.child=null),this}removeFromParent(){const e=this.parent;return e!==null&&e.remove(this),this}clear(){return this.remove(...this.children)}attach(e){return this.updateWorldMatrix(!0,!1),mn.copy(this.matrixWorld).invert(),e.parent!==null&&(e.parent.updateWorldMatrix(!0,!1),mn.multiply(e.parent.matrixWorld)),e.applyMatrix4(mn),e.removeFromParent(),e.parent=this,this.children.push(e),e.updateWorldMatrix(!1,!0),e.dispatchEvent(mh),Ar.child=e,this.dispatchEvent(Ar),Ar.child=null,this}getObjectById(e){return this.getObjectByProperty("id",e)}getObjectByName(e){return this.getObjectByProperty("name",e)}getObjectByProperty(e,t){if(this[e]===t)return this;for(let i=0,n=this.children.length;i<n;i++){const a=this.children[i].getObjectByProperty(e,t);if(a!==void 0)return a}}getObjectsByProperty(e,t,i=[]){this[e]===t&&i.push(this);const n=this.children;for(let s=0,a=n.length;s<a;s++)n[s].getObjectsByProperty(e,t,i);return i}getWorldPosition(e){return this.updateWorldMatrix(!0,!1),e.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(vs,e,ig),e}getWorldScale(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(vs,ng,e),e}getWorldDirection(e){this.updateWorldMatrix(!0,!1);const t=this.matrixWorld.elements;return e.set(t[8],t[9],t[10]).normalize()}raycast(){}intersectsFrustum(){return!0}traverse(e){e(this);const t=this.children;for(let i=0,n=t.length;i<n;i++)t[i].traverse(e)}traverseVisible(e){if(this.visible===!1)return;e(this);const t=this.children;for(let i=0,n=t.length;i<n;i++)t[i].traverseVisible(e)}traverseAncestors(e){const t=this.parent;t!==null&&(e(t),t.traverseAncestors(e))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale);const e=this.pivot;if(e!==null){const t=e.x,i=e.y,n=e.z,s=this.matrix.elements;s[12]+=t-s[0]*t-s[4]*i-s[8]*n,s[13]+=i-s[1]*t-s[5]*i-s[9]*n,s[14]+=n-s[2]*t-s[6]*i-s[10]*n}this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(e){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||e)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,e=!0);const t=this.children;for(let i=0,n=t.length;i<n;i++)t[i].updateMatrixWorld(e)}updateWorldMatrix(e,t,i=!1){const n=this.parent;if(e===!0&&n!==null&&n.updateWorldMatrix(!0,!1),this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||i)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,i=!0),t===!0){const s=this.children;for(let a=0,o=s.length;a<o;a++)s[a].updateWorldMatrix(!1,!0,i)}}toJSON(e){const t=e===void 0||typeof e=="string",i={};t&&(e={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},i.metadata={version:4.7,type:"Object",generator:"Object3D.toJSON"});const n={};n.uuid=this.uuid,n.type=this.type,n.name=this.name,n.castShadow=this.castShadow,n.receiveShadow=this.receiveShadow,n.visible=this.visible,n.frustumCulled=this.frustumCulled,n.renderOrder=this.renderOrder,n.static=this.static,n.matrixAutoUpdate=this.matrixAutoUpdate,Object.keys(this.userData).length>0&&(n.userData=this.userData),n.layers=this.layers.mask,n.matrix=this.matrix.toArray(),n.up=this.up.toArray(),this.pivot!==null&&(n.pivot=this.pivot.toArray()),this.morphTargetDictionary!==void 0&&(n.morphTargetDictionary=Object.assign({},this.morphTargetDictionary)),this.morphTargetInfluences!==void 0&&(n.morphTargetInfluences=this.morphTargetInfluences.slice()),this.isInstancedMesh&&(n.type="InstancedMesh",n.count=this.count,n.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(n.instanceColor=this.instanceColor.toJSON())),this.isBatchedMesh&&(n.type="BatchedMesh",n.perObjectFrustumCulled=this.perObjectFrustumCulled,n.sortObjects=this.sortObjects,n.drawRanges=this._drawRanges,n.reservedRanges=this._reservedRanges,n.geometryInfo=this._geometryInfo.map(o=>({...o,boundingBox:o.boundingBox?o.boundingBox.toJSON():void 0,boundingSphere:o.boundingSphere?o.boundingSphere.toJSON():void 0})),n.instanceInfo=this._instanceInfo.map(o=>({...o})),n.availableInstanceIds=this._availableInstanceIds.slice(),n.availableGeometryIds=this._availableGeometryIds.slice(),n.nextIndexStart=this._nextIndexStart,n.nextVertexStart=this._nextVertexStart,n.geometryCount=this._geometryCount,n.maxInstanceCount=this._maxInstanceCount,n.maxVertexCount=this._maxVertexCount,n.maxIndexCount=this._maxIndexCount,n.geometryInitialized=this._geometryInitialized,n.matricesTexture=this._matricesTexture.toJSON(e),n.indirectTexture=this._indirectTexture.toJSON(e),this._colorsTexture!==null&&(n.colorsTexture=this._colorsTexture.toJSON(e)),this.boundingSphere!==null&&(n.boundingSphere=this.boundingSphere.toJSON()),this.boundingBox!==null&&(n.boundingBox=this.boundingBox.toJSON()));function s(o,l){return o[l.uuid]===void 0&&(o[l.uuid]=l.toJSON(e)),l.uuid}if(this.isScene)this.background&&(this.background.isColor?n.background=this.background.toJSON():this.background.isTexture&&(n.background=this.background.toJSON(e).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(n.environment=this.environment.toJSON(e).uuid);else if(this.isMesh||this.isLine||this.isPoints){n.geometry=s(e.geometries,this.geometry);const o=this.geometry.parameters;if(o!==void 0&&o.shapes!==void 0){const l=o.shapes;if(Array.isArray(l))for(let c=0,u=l.length;c<u;c++){const d=l[c];s(e.shapes,d)}else s(e.shapes,l)}}if(this.isSkinnedMesh&&(n.bindMode=this.bindMode,n.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(s(e.skeletons,this.skeleton),n.skeleton=this.skeleton.uuid)),this.material!==void 0)if(Array.isArray(this.material)){const o=[];for(let l=0,c=this.material.length;l<c;l++)o.push(s(e.materials,this.material[l]));n.material=o}else n.material=s(e.materials,this.material);if(this.children.length>0){n.children=[];for(let o=0;o<this.children.length;o++)n.children.push(this.children[o].toJSON(e).object)}if(this.animations.length>0){n.animations=[];for(let o=0;o<this.animations.length;o++){const l=this.animations[o];n.animations.push(s(e.animations,l))}}if(t){const o=a(e.geometries),l=a(e.materials),c=a(e.textures),u=a(e.images),d=a(e.shapes),h=a(e.skeletons),f=a(e.animations),g=a(e.nodes);o.length>0&&(i.geometries=o),l.length>0&&(i.materials=l),c.length>0&&(i.textures=c),u.length>0&&(i.images=u),d.length>0&&(i.shapes=d),h.length>0&&(i.skeletons=h),f.length>0&&(i.animations=f),g.length>0&&(i.nodes=g)}return i.object=n,i;function a(o){const l=[];for(const c in o){const u=o[c];delete u.metadata,l.push(u)}return l}}clone(e){return new this.constructor().copy(this,e)}copy(e,t=!0){if(this.name=e.name,this.up.copy(e.up),this.position.copy(e.position),this.rotation.order=e.rotation.order,this.quaternion.copy(e.quaternion),this.scale.copy(e.scale),this.pivot=e.pivot!==null?e.pivot.clone():null,this.matrix.copy(e.matrix),this.matrixWorld.copy(e.matrixWorld),this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrixWorldAutoUpdate=e.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=e.matrixWorldNeedsUpdate,this.layers.mask=e.layers.mask,this.visible=e.visible,this.castShadow=e.castShadow,this.receiveShadow=e.receiveShadow,this.frustumCulled=e.frustumCulled,this.renderOrder=e.renderOrder,this.static=e.static,this.animations=e.animations.slice(),this.userData=JSON.parse(JSON.stringify(e.userData)),t===!0)for(let i=0;i<e.children.length;i++){const n=e.children[i];this.add(n.clone())}return this}dispose(){this.dispatchEvent({type:"dispose"})}}Kt.DEFAULT_UP=new F(0,1,0);Kt.DEFAULT_MATRIX_AUTO_UPDATE=!0;Kt.DEFAULT_MATRIX_WORLD_AUTO_UPDATE=!0;class Hi extends Kt{constructor(){super(),this.isGroup=!0,this.type="Group"}}const sg={type:"move"};class Xo{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new Hi,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new Hi,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new F,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new F),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new Hi,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new F,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new F,this._grip.eventsEnabled=!1),this._grip}dispatchEvent(e){return this._targetRay!==null&&this._targetRay.dispatchEvent(e),this._grip!==null&&this._grip.dispatchEvent(e),this._hand!==null&&this._hand.dispatchEvent(e),this}connect(e){if(e&&e.hand){const t=this._hand;if(t)for(const i of e.hand.values())this._getHandJoint(t,i)}return this.dispatchEvent({type:"connected",data:e}),this}disconnect(e){return this.dispatchEvent({type:"disconnected",data:e}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(e,t,i){let n=null,s=null,a=null;const o=this._targetRay,l=this._grip,c=this._hand;if(e&&t.session.visibilityState!=="visible-blurred"){if(c&&e.hand){a=!0;for(const _ of e.hand.values()){const p=t.getJointPose(_,i),m=this._getHandJoint(c,_);p!==null&&(m.matrix.fromArray(p.transform.matrix),m.matrix.decompose(m.position,m.quaternion,m.scale),m.matrixWorldNeedsUpdate=!0,m.jointRadius=p.radius),m.visible=p!==null}const u=c.joints["index-finger-tip"],d=c.joints["thumb-tip"],h=u.position.distanceTo(d.position),f=.02,g=.005;c.inputState.pinching&&h>f+g?(c.inputState.pinching=!1,this.dispatchEvent({type:"pinchend",handedness:e.handedness,target:this})):!c.inputState.pinching&&h<=f-g&&(c.inputState.pinching=!0,this.dispatchEvent({type:"pinchstart",handedness:e.handedness,target:this}))}else l!==null&&e.gripSpace&&(s=t.getPose(e.gripSpace,i),s!==null&&(l.matrix.fromArray(s.transform.matrix),l.matrix.decompose(l.position,l.quaternion,l.scale),l.matrixWorldNeedsUpdate=!0,s.linearVelocity?(l.hasLinearVelocity=!0,l.linearVelocity.copy(s.linearVelocity)):l.hasLinearVelocity=!1,s.angularVelocity?(l.hasAngularVelocity=!0,l.angularVelocity.copy(s.angularVelocity)):l.hasAngularVelocity=!1,l.eventsEnabled&&l.dispatchEvent({type:"gripUpdated",data:e,target:this})));o!==null&&(n=t.getPose(e.targetRaySpace,i),n===null&&s!==null&&(n=s),n!==null&&(o.matrix.fromArray(n.transform.matrix),o.matrix.decompose(o.position,o.quaternion,o.scale),o.matrixWorldNeedsUpdate=!0,n.linearVelocity?(o.hasLinearVelocity=!0,o.linearVelocity.copy(n.linearVelocity)):o.hasLinearVelocity=!1,n.angularVelocity?(o.hasAngularVelocity=!0,o.angularVelocity.copy(n.angularVelocity)):o.hasAngularVelocity=!1,this.dispatchEvent(sg)))}return o!==null&&(o.visible=n!==null),l!==null&&(l.visible=s!==null),c!==null&&(c.visible=a!==null),this}_getHandJoint(e,t){if(e.joints[t.jointName]===void 0){const i=new Hi;i.matrixAutoUpdate=!1,i.visible=!1,e.joints[t.jointName]=i,e.add(i)}return e.joints[t.jointName]}}const gf={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},In={h:0,s:0,l:0},va={h:0,s:0,l:0};function qo(r,e,t){return t<0&&(t+=1),t>1&&(t-=1),t<1/6?r+(e-r)*6*t:t<1/2?e:t<2/3?r+(e-r)*6*(2/3-t):r}class Ve{constructor(e,t,i){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(e,t,i)}set(e,t,i){if(t===void 0&&i===void 0){const n=e;n&&n.isColor?this.copy(n):typeof n=="number"?this.setHex(n):typeof n=="string"&&this.setStyle(n)}else this.setRGB(e,t,i);return this}setScalar(e){return this.r=e,this.g=e,this.b=e,this}setHex(e,t=yi){return e=Math.floor(e),this.r=(e>>16&255)/255,this.g=(e>>8&255)/255,this.b=(e&255)/255,lt.colorSpaceToWorking(this,t),this}setRGB(e,t,i,n=lt.workingColorSpace){return this.r=e,this.g=t,this.b=i,lt.colorSpaceToWorking(this,n),this}setHSL(e,t,i,n=lt.workingColorSpace){if(e=tu(e,1),t=nt(t,0,1),i=nt(i,0,1),t===0)this.r=this.g=this.b=i;else{const s=i<=.5?i*(1+t):i+t-i*t,a=2*i-s;this.r=qo(a,s,e+1/3),this.g=qo(a,s,e),this.b=qo(a,s,e-1/3)}return lt.colorSpaceToWorking(this,n),this}setStyle(e,t=yi){function i(s){s!==void 0&&parseFloat(s)<1&&We("Color: Alpha component of "+e+" will be ignored.")}let n;if(n=/^(\w+)\(([^\)]*)\)/.exec(e)){let s;const a=n[1],o=n[2];switch(a){case"rgb":case"rgba":if(s=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(o))return i(s[4]),this.setRGB(Math.min(255,parseInt(s[1],10))/255,Math.min(255,parseInt(s[2],10))/255,Math.min(255,parseInt(s[3],10))/255,t);if(s=/^\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(o))return i(s[4]),this.setRGB(Math.min(100,parseFloat(s[1]))/100,Math.min(100,parseFloat(s[2]))/100,Math.min(100,parseFloat(s[3]))/100,t);break;case"hsl":case"hsla":if(s=/^\s*([+-]?(?:\d+(?:\.\d+)?|\.\d+))\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(o))return i(s[4]),this.setHSL(parseFloat(s[1])/360,parseFloat(s[2])/100,parseFloat(s[3])/100,t);break;default:We("Color: Unknown color model "+e)}}else if(n=/^\#([A-Fa-f\d]+)$/.exec(e)){const s=n[1],a=s.length;if(a===3)return this.setRGB(parseInt(s.charAt(0),16)/15,parseInt(s.charAt(1),16)/15,parseInt(s.charAt(2),16)/15,t);if(a===6)return this.setHex(parseInt(s,16),t);We("Color: Invalid hex color "+e)}else if(e&&e.length>0)return this.setColorName(e,t);return this}setColorName(e,t=yi){const i=gf[e.toLowerCase()];return i!==void 0?this.setHex(i,t):We("Color: Unknown color "+e),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(e){return this.r=e.r,this.g=e.g,this.b=e.b,this}copySRGBToLinear(e){return this.r=Rn(e.r),this.g=Rn(e.g),this.b=Rn(e.b),this}copyLinearToSRGB(e){return this.r=Yr(e.r),this.g=Yr(e.g),this.b=Yr(e.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(e=yi){return lt.workingToColorSpace(ci.copy(this),e),Math.round(nt(ci.r*255,0,255))*65536+Math.round(nt(ci.g*255,0,255))*256+Math.round(nt(ci.b*255,0,255))}getHexString(e=yi){return("000000"+this.getHex(e).toString(16)).slice(-6)}getHSL(e,t=lt.workingColorSpace){lt.workingToColorSpace(ci.copy(this),t);const i=ci.r,n=ci.g,s=ci.b,a=Math.max(i,n,s),o=Math.min(i,n,s);let l,c;const u=(o+a)/2;if(o===a)l=0,c=0;else{const d=a-o;switch(c=u<=.5?d/(a+o):d/(2-a-o),a){case i:l=(n-s)/d+(n<s?6:0);break;case n:l=(s-i)/d+2;break;case s:l=(i-n)/d+4;break}l/=6}return e.h=l,e.s=c,e.l=u,e}getRGB(e,t=lt.workingColorSpace){return lt.workingToColorSpace(ci.copy(this),t),e.r=ci.r,e.g=ci.g,e.b=ci.b,e}getStyle(e=yi){lt.workingToColorSpace(ci.copy(this),e);const t=ci.r,i=ci.g,n=ci.b;return e!==yi?`color(${e} ${t.toFixed(3)} ${i.toFixed(3)} ${n.toFixed(3)})`:`rgb(${Math.round(t*255)},${Math.round(i*255)},${Math.round(n*255)})`}offsetHSL(e,t,i){return this.getHSL(In),this.setHSL(In.h+e,In.s+t,In.l+i)}add(e){return this.r+=e.r,this.g+=e.g,this.b+=e.b,this}addColors(e,t){return this.r=e.r+t.r,this.g=e.g+t.g,this.b=e.b+t.b,this}addScalar(e){return this.r+=e,this.g+=e,this.b+=e,this}sub(e){return this.r=Math.max(0,this.r-e.r),this.g=Math.max(0,this.g-e.g),this.b=Math.max(0,this.b-e.b),this}multiply(e){return this.r*=e.r,this.g*=e.g,this.b*=e.b,this}multiplyScalar(e){return this.r*=e,this.g*=e,this.b*=e,this}lerp(e,t){return this.r+=(e.r-this.r)*t,this.g+=(e.g-this.g)*t,this.b+=(e.b-this.b)*t,this}lerpColors(e,t,i){return this.r=e.r+(t.r-e.r)*i,this.g=e.g+(t.g-e.g)*i,this.b=e.b+(t.b-e.b)*i,this}lerpHSL(e,t){this.getHSL(In),e.getHSL(va);const i=Is(In.h,va.h,t),n=Is(In.s,va.s,t),s=Is(In.l,va.l,t);return this.setHSL(i,n,s),this}setFromVector3(e){return this.r=e.x,this.g=e.y,this.b=e.z,this}applyMatrix3(e){const t=this.r,i=this.g,n=this.b,s=e.elements;return this.r=s[0]*t+s[3]*i+s[6]*n,this.g=s[1]*t+s[4]*i+s[7]*n,this.b=s[2]*t+s[5]*i+s[8]*n,this}equals(e){return e.r===this.r&&e.g===this.g&&e.b===this.b}fromArray(e,t=0){return this.r=e[t],this.g=e[t+1],this.b=e[t+2],this}toArray(e=[],t=0){return e[t]=this.r,e[t+1]=this.g,e[t+2]=this.b,e}fromBufferAttribute(e,t){return this.r=e.getX(t),this.g=e.getY(t),this.b=e.getZ(t),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}}const ci=new Ve;Ve.NAMES=gf;class ag extends Kt{constructor(){super(),this.isScene=!0,this.type="Scene",this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.backgroundRotation=new Jn,this.environmentIntensity=1,this.environmentRotation=new Jn,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}copy(e,t){return super.copy(e,t),this.background=e.background!==null?e.background.clone():null,this.environment=e.environment!==null?e.environment.clone():null,this.fog=e.fog!==null?e.fog.clone():null,this.backgroundBlurriness=e.backgroundBlurriness,this.backgroundIntensity=e.backgroundIntensity,this.backgroundRotation.copy(e.backgroundRotation),this.environmentIntensity=e.environmentIntensity,this.environmentRotation.copy(e.environmentRotation),this.overrideMaterial=e.overrideMaterial!==null?e.overrideMaterial.clone():null,this.matrixAutoUpdate=e.matrixAutoUpdate,this}toJSON(e){const t=super.toJSON(e);return this.fog!==null&&(t.object.fog=this.fog.toJSON()),t.object.backgroundBlurriness=this.backgroundBlurriness,t.object.backgroundIntensity=this.backgroundIntensity,t.object.backgroundRotation=this.backgroundRotation.toArray(),t.object.environmentIntensity=this.environmentIntensity,t.object.environmentRotation=this.environmentRotation.toArray(),t}}const Zi=new F,_n=new F,Yo=new F,gn=new F,wr=new F,Rr=new F,_h=new F,Ko=new F,Zo=new F,Jo=new F,Qo=new Ht,$o=new Ht,jo=new Ht;class $i{constructor(e=new F,t=new F,i=new F){this.a=e,this.b=t,this.c=i}static getNormal(e,t,i,n){n.subVectors(i,t),Zi.subVectors(e,t),n.cross(Zi);const s=n.lengthSq();return s>0?n.multiplyScalar(1/Math.sqrt(s)):n.set(0,0,0)}static getBarycoord(e,t,i,n,s){Zi.subVectors(n,t),_n.subVectors(i,t),Yo.subVectors(e,t);const a=Zi.dot(Zi),o=Zi.dot(_n),l=Zi.dot(Yo),c=_n.dot(_n),u=_n.dot(Yo),d=a*c-o*o;if(d===0)return s.set(0,0,0),null;const h=1/d,f=(c*l-o*u)*h,g=(a*u-o*l)*h;return s.set(1-f-g,g,f)}static containsPoint(e,t,i,n){return this.getBarycoord(e,t,i,n,gn)===null?!1:gn.x>=0&&gn.y>=0&&gn.x+gn.y<=1}static getInterpolation(e,t,i,n,s,a,o,l){return this.getBarycoord(e,t,i,n,gn)===null?(l.x=0,l.y=0,"z"in l&&(l.z=0),"w"in l&&(l.w=0),null):(l.setScalar(0),l.addScaledVector(s,gn.x),l.addScaledVector(a,gn.y),l.addScaledVector(o,gn.z),l)}static getInterpolatedAttribute(e,t,i,n,s,a){return Qo.setScalar(0),$o.setScalar(0),jo.setScalar(0),Qo.fromBufferAttribute(e,t),$o.fromBufferAttribute(e,i),jo.fromBufferAttribute(e,n),a.setScalar(0),a.addScaledVector(Qo,s.x),a.addScaledVector($o,s.y),a.addScaledVector(jo,s.z),a}static isFrontFacing(e,t,i,n){return Zi.subVectors(i,t),_n.subVectors(e,t),Zi.cross(_n).dot(n)<0}set(e,t,i){return this.a.copy(e),this.b.copy(t),this.c.copy(i),this}setFromPointsAndIndices(e,t,i,n){return this.a.copy(e[t]),this.b.copy(e[i]),this.c.copy(e[n]),this}setFromAttributeAndIndices(e,t,i,n){return this.a.fromBufferAttribute(e,t),this.b.fromBufferAttribute(e,i),this.c.fromBufferAttribute(e,n),this}clone(){return new this.constructor().copy(this)}copy(e){return this.a.copy(e.a),this.b.copy(e.b),this.c.copy(e.c),this}getArea(){return Zi.subVectors(this.c,this.b),_n.subVectors(this.a,this.b),Zi.cross(_n).length()*.5}getMidpoint(e){return e.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(e){return $i.getNormal(this.a,this.b,this.c,e)}getPlane(e){return e.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(e,t){return $i.getBarycoord(e,this.a,this.b,this.c,t)}getInterpolation(e,t,i,n,s){return $i.getInterpolation(e,this.a,this.b,this.c,t,i,n,s)}containsPoint(e){return $i.containsPoint(e,this.a,this.b,this.c)}isFrontFacing(e){return $i.isFrontFacing(this.a,this.b,this.c,e)}intersectsBox(e){return e.intersectsTriangle(this)}closestPointToPoint(e,t){const i=this.a,n=this.b,s=this.c;let a,o;wr.subVectors(n,i),Rr.subVectors(s,i),Ko.subVectors(e,i);const l=wr.dot(Ko),c=Rr.dot(Ko);if(l<=0&&c<=0)return t.copy(i);Zo.subVectors(e,n);const u=wr.dot(Zo),d=Rr.dot(Zo);if(u>=0&&d<=u)return t.copy(n);const h=l*d-u*c;if(h<=0&&l>=0&&u<=0&&l-u>0)return a=l/(l-u),t.copy(i).addScaledVector(wr,a);Jo.subVectors(e,s);const f=wr.dot(Jo),g=Rr.dot(Jo);if(g>=0&&f<=g)return t.copy(s);const _=f*c-l*g;if(_<=0&&c>=0&&g<=0)return o=c/(c-g),t.copy(i).addScaledVector(Rr,o);const p=u*g-f*d;if(p<=0&&d-u>=0&&f-g>=0)return _h.subVectors(s,n),o=(d-u)/(d-u+(f-g)),t.copy(n).addScaledVector(_h,o);const m=1/(p+_+h);return a=_*m,o=h*m,t.copy(i).addScaledVector(wr,a).addScaledVector(Rr,o)}equals(e){return e.a.equals(this.a)&&e.b.equals(this.b)&&e.c.equals(this.c)}}class ra{constructor(e=new F(1/0,1/0,1/0),t=new F(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=e,this.max=t}set(e,t){return this.min.copy(e),this.max.copy(t),this}setFromArray(e){this.makeEmpty();for(let t=0,i=e.length;t<i;t+=3)this.expandByPoint(Ji.fromArray(e,t));return this}setFromBufferAttribute(e){this.makeEmpty();for(let t=0,i=e.count;t<i;t++)this.expandByPoint(Ji.fromBufferAttribute(e,t));return this}setFromPoints(e){this.makeEmpty();for(let t=0,i=e.length;t<i;t++)this.expandByPoint(e[t]);return this}setFromCenterAndSize(e,t){const i=Ji.copy(t).multiplyScalar(.5);return this.min.copy(e).sub(i),this.max.copy(e).add(i),this}setFromObject(e,t=!1){return this.makeEmpty(),this.expandByObject(e,t)}clone(){return new this.constructor().copy(this)}copy(e){return this.min.copy(e.min),this.max.copy(e.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(e){return this.isEmpty()?e.set(0,0,0):e.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(e){return this.isEmpty()?e.set(0,0,0):e.subVectors(this.max,this.min)}expandByPoint(e){return this.min.min(e),this.max.max(e),this}expandByVector(e){return this.min.sub(e),this.max.add(e),this}expandByScalar(e){return this.min.addScalar(-e),this.max.addScalar(e),this}expandByObject(e,t=!1){e.updateWorldMatrix(!1,!1);const i=e.geometry;if(i!==void 0){const s=i.getAttribute("position");if(t===!0&&s!==void 0&&e.isInstancedMesh!==!0&&e.isBatchedMesh!==!0)for(let a=0,o=s.count;a<o;a++)e.isMesh===!0?e.getVertexPosition(a,Ji):Ji.fromBufferAttribute(s,a),Ji.applyMatrix4(e.matrixWorld),this.expandByPoint(Ji);else e.boundingBox!==void 0?(e.boundingBox===null&&e.computeBoundingBox(),xa.copy(e.boundingBox)):(i.boundingBox===null&&i.computeBoundingBox(),xa.copy(i.boundingBox)),xa.applyMatrix4(e.matrixWorld),this.union(xa)}const n=e.children;for(let s=0,a=n.length;s<a;s++)this.expandByObject(n[s],t);return this}containsPoint(e){return e.x>=this.min.x&&e.x<=this.max.x&&e.y>=this.min.y&&e.y<=this.max.y&&e.z>=this.min.z&&e.z<=this.max.z}containsBox(e){return this.min.x<=e.min.x&&e.max.x<=this.max.x&&this.min.y<=e.min.y&&e.max.y<=this.max.y&&this.min.z<=e.min.z&&e.max.z<=this.max.z}getParameter(e,t){return t.set((e.x-this.min.x)/(this.max.x-this.min.x),(e.y-this.min.y)/(this.max.y-this.min.y),(e.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(e){return e.max.x>=this.min.x&&e.min.x<=this.max.x&&e.max.y>=this.min.y&&e.min.y<=this.max.y&&e.max.z>=this.min.z&&e.min.z<=this.max.z}intersectsSphere(e){return this.clampPoint(e.center,Ji),Ji.distanceToSquared(e.center)<=e.radius*e.radius}intersectsPlane(e){let t,i;return e.normal.x>0?(t=e.normal.x*this.min.x,i=e.normal.x*this.max.x):(t=e.normal.x*this.max.x,i=e.normal.x*this.min.x),e.normal.y>0?(t+=e.normal.y*this.min.y,i+=e.normal.y*this.max.y):(t+=e.normal.y*this.max.y,i+=e.normal.y*this.min.y),e.normal.z>0?(t+=e.normal.z*this.min.z,i+=e.normal.z*this.max.z):(t+=e.normal.z*this.max.z,i+=e.normal.z*this.min.z),t<=-e.constant&&i>=-e.constant}intersectsTriangle(e){if(this.isEmpty())return!1;this.getCenter(xs),Sa.subVectors(this.max,xs),Cr.subVectors(e.a,xs),Pr.subVectors(e.b,xs),Dr.subVectors(e.c,xs),Un.subVectors(Pr,Cr),On.subVectors(Dr,Pr),or.subVectors(Cr,Dr);let t=[0,-Un.z,Un.y,0,-On.z,On.y,0,-or.z,or.y,Un.z,0,-Un.x,On.z,0,-On.x,or.z,0,-or.x,-Un.y,Un.x,0,-On.y,On.x,0,-or.y,or.x,0];return!el(t,Cr,Pr,Dr,Sa)||(t=[1,0,0,0,1,0,0,0,1],!el(t,Cr,Pr,Dr,Sa))?!1:(Ma.crossVectors(Un,On),t=[Ma.x,Ma.y,Ma.z],el(t,Cr,Pr,Dr,Sa))}clampPoint(e,t){return t.copy(e).clamp(this.min,this.max)}distanceToPoint(e){return this.clampPoint(e,Ji).distanceTo(e)}getBoundingSphere(e){return this.isEmpty()?e.makeEmpty():(this.getCenter(e.center),e.radius=this.getSize(Ji).length()*.5),e}intersect(e){return this.min.max(e.min),this.max.min(e.max),this.isEmpty()&&this.makeEmpty(),this}union(e){return this.min.min(e.min),this.max.max(e.max),this}applyMatrix4(e){return this.isEmpty()?this:(vn[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(e),vn[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(e),vn[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(e),vn[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(e),vn[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(e),vn[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(e),vn[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(e),vn[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(e),this.setFromPoints(vn),this)}translate(e){return this.min.add(e),this.max.add(e),this}equals(e){return e.min.equals(this.min)&&e.max.equals(this.max)}toJSON(){return{min:this.min.toArray(),max:this.max.toArray()}}fromJSON(e){return this.min.fromArray(e.min),this.max.fromArray(e.max),this}}const vn=[new F,new F,new F,new F,new F,new F,new F,new F],Ji=new F,xa=new ra,Cr=new F,Pr=new F,Dr=new F,Un=new F,On=new F,or=new F,xs=new F,Sa=new F,Ma=new F,lr=new F;function el(r,e,t,i,n){for(let s=0,a=r.length-3;s<=a;s+=3){lr.fromArray(r,s);const o=n.x*Math.abs(lr.x)+n.y*Math.abs(lr.y)+n.z*Math.abs(lr.z),l=e.dot(lr),c=t.dot(lr),u=i.dot(lr);if(Math.max(-Math.max(l,c,u),Math.min(l,c,u))>o)return!1}return!0}const Xt=new F,ya=new ze;let og=0;class jt extends tr{constructor(e,t,i=!1){if(super(),Array.isArray(e))throw new TypeError("THREE.BufferAttribute: array should be a Typed Array.");this.isBufferAttribute=!0,Object.defineProperty(this,"id",{value:og++}),this.name="",this.array=e,this.itemSize=t,this.count=e!==void 0?e.length/t:0,this.normalized=i,this.usage=w_,this.updateRanges=[],this.gpuType=cn,this.version=0,this._normalizationScale=e!==void 0?iu(e):void 0}onUploadCallback(){}set needsUpdate(e){e===!0&&this.version++}setUsage(e){return this.usage=e,this}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}copy(e){return this.name=e.name,this.array=new e.array.constructor(e.array),this.itemSize=e.itemSize,this.count=e.count,this.normalized=e.normalized,this.usage=e.usage,this.gpuType=e.gpuType,this._normalizationScale=e._normalizationScale,this}copyAt(e,t,i){e*=this.itemSize,i*=t.itemSize;for(let n=0,s=this.itemSize;n<s;n++)this.array[e+n]=t.array[i+n];return this}copyArray(e){return this.array.set(e),this}applyMatrix3(e){if(this.itemSize===2)for(let t=0,i=this.count;t<i;t++)ya.fromBufferAttribute(this,t),ya.applyMatrix3(e),this.setXY(t,ya.x,ya.y);else if(this.itemSize===3)for(let t=0,i=this.count;t<i;t++)Xt.fromBufferAttribute(this,t),Xt.applyMatrix3(e),this.setXYZ(t,Xt.x,Xt.y,Xt.z);return this}applyMatrix4(e){for(let t=0,i=this.count;t<i;t++)Xt.fromBufferAttribute(this,t),Xt.applyMatrix4(e),this.setXYZ(t,Xt.x,Xt.y,Xt.z);return this}applyNormalMatrix(e){for(let t=0,i=this.count;t<i;t++)Xt.fromBufferAttribute(this,t),Xt.applyNormalMatrix(e),this.setXYZ(t,Xt.x,Xt.y,Xt.z);return this}transformDirection(e){for(let t=0,i=this.count;t<i;t++)Xt.fromBufferAttribute(this,t),Xt.transformDirection(e),this.setXYZ(t,Xt.x,Xt.y,Xt.z);return this}set(e,t=0){return this.array.set(e,t),this}getComponent(e,t){let i=this.array[e*this.itemSize+t];return this.normalized&&(i=this._denormalize(i)),i}setComponent(e,t,i){return this.normalized&&(i=this._normalize(i)),this.array[e*this.itemSize+t]=i,this}getX(e){let t=this.array[e*this.itemSize];return this.normalized&&(t=this._denormalize(t)),t}setX(e,t){return this.normalized&&(t=this._normalize(t)),this.array[e*this.itemSize]=t,this}getY(e){let t=this.array[e*this.itemSize+1];return this.normalized&&(t=this._denormalize(t)),t}setY(e,t){return this.normalized&&(t=this._normalize(t)),this.array[e*this.itemSize+1]=t,this}getZ(e){let t=this.array[e*this.itemSize+2];return this.normalized&&(t=this._denormalize(t)),t}setZ(e,t){return this.normalized&&(t=this._normalize(t)),this.array[e*this.itemSize+2]=t,this}getW(e){let t=this.array[e*this.itemSize+3];return this.normalized&&(t=this._denormalize(t)),t}setW(e,t){return this.normalized&&(t=this._normalize(t)),this.array[e*this.itemSize+3]=t,this}setXY(e,t,i){return e*=this.itemSize,this.normalized&&(t=this._normalize(t),i=this._normalize(i)),this.array[e+0]=t,this.array[e+1]=i,this}setXYZ(e,t,i,n){return e*=this.itemSize,this.normalized&&(t=this._normalize(t),i=this._normalize(i),n=this._normalize(n)),this.array[e+0]=t,this.array[e+1]=i,this.array[e+2]=n,this}setXYZW(e,t,i,n,s){return e*=this.itemSize,this.normalized&&(t=this._normalize(t),i=this._normalize(i),n=this._normalize(n),s=this._normalize(s)),this.array[e+0]=t,this.array[e+1]=i,this.array[e+2]=n,this.array[e+3]=s,this}onUpload(e){return this.onUploadCallback=e,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){const e={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return e.name=this.name,e.usage=this.usage,e.gpuType=this.gpuType,e}dispose(){this.dispatchEvent({type:"dispose"})}_denormalize(e){const t=this._normalizationScale;return t!==void 0?Math.max(e/t,-1):ff(e,this.array)}_normalize(e){const t=this._normalizationScale;return t!==void 0?Math.round(e*t):pf(e,this.array)}}class lg extends jt{constructor(e,t,i){super(new Int8Array(e),t,i)}}class cg extends jt{constructor(e,t,i){super(new Uint8Array(e),t,i)}}class gh extends jt{constructor(e,t,i){super(new Int16Array(e),t,i)}}class vf extends jt{constructor(e,t,i){super(new Uint16Array(e),t,i)}}class xf extends jt{constructor(e,t,i){super(new Uint32Array(e),t,i)}}class kt extends jt{constructor(e,t,i){super(new Float32Array(e),t,i)}}const ug=new ra,Ss=new F,tl=new F;class hs{constructor(e=new F,t=-1){this.isSphere=!0,this.center=e,this.radius=t}set(e,t){return this.center.copy(e),this.radius=t,this}setFromPoints(e,t){const i=this.center;t!==void 0?i.copy(t):ug.setFromPoints(e).getCenter(i);let n=0;for(let s=0,a=e.length;s<a;s++)n=Math.max(n,i.distanceToSquared(e[s]));return this.radius=Math.sqrt(n),this}copy(e){return this.center.copy(e.center),this.radius=e.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(e){return e.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(e){return e.distanceTo(this.center)-this.radius}intersectsSphere(e){const t=this.radius+e.radius;return e.center.distanceToSquared(this.center)<=t*t}intersectsBox(e){return e.intersectsSphere(this)}intersectsPlane(e){return Math.abs(e.distanceToPoint(this.center))<=this.radius}clampPoint(e,t){const i=this.center.distanceToSquared(e);return t.copy(e),i>this.radius*this.radius&&(t.sub(this.center).normalize(),t.multiplyScalar(this.radius).add(this.center)),t}getBoundingBox(e){return this.isEmpty()?(e.makeEmpty(),e):(e.set(this.center,this.center),e.expandByScalar(this.radius),e)}applyMatrix4(e){return this.center.applyMatrix4(e),this.radius=this.radius*e.getMaxScaleOnAxis(),this}translate(e){return this.center.add(e),this}expandByPoint(e){if(this.isEmpty())return this.center.copy(e),this.radius=0,this;Ss.subVectors(e,this.center);const t=Ss.lengthSq();if(t>this.radius*this.radius){const i=Math.sqrt(t),n=(i-this.radius)*.5;this.center.addScaledVector(Ss,n/i),this.radius+=n}return this}union(e){return e.isEmpty()?this:this.isEmpty()?(this.copy(e),this):(this.center.equals(e.center)===!0?this.radius=Math.max(this.radius,e.radius):(tl.subVectors(e.center,this.center).setLength(e.radius),this.expandByPoint(Ss.copy(e.center).add(tl)),this.expandByPoint(Ss.copy(e.center).sub(tl))),this)}equals(e){return e.center.equals(this.center)&&e.radius===this.radius}clone(){return new this.constructor().copy(this)}toJSON(){return{radius:this.radius,center:this.center.toArray()}}fromJSON(e){return this.radius=e.radius,this.center.fromArray(e.center),this}}let hg=0;const zi=new At,il=new Kt,Lr=new F,Pi=new ra,Ms=new ra,$t=new F;class Bt extends tr{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:hg++}),this.uuid=us(),this.name="",this.type="BufferGeometry",this.index=null,this.indirect=null,this.indirectOffset=0,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={},this._transformed=!1}getIndex(){return this.index}setIndex(e){return Array.isArray(e)?this.index=new(R_(e)?xf:vf)(e,1):this.index=e,this}setIndirect(e,t=0){return this.indirect=e,this.indirectOffset=t,this}getIndirect(){return this.indirect}getAttribute(e){return this.attributes[e]}setAttribute(e,t){return this.attributes[e]=t,this}deleteAttribute(e){return delete this.attributes[e],this}hasAttribute(e){return this.attributes[e]!==void 0}addGroup(e,t,i=0){this.groups.push({start:e,count:t,materialIndex:i})}clearGroups(){this.groups=[]}setDrawRange(e,t){this.drawRange.start=e,this.drawRange.count=t}applyMatrix4(e){const t=this.attributes.position;t!==void 0&&(t.applyMatrix4(e),t.needsUpdate=!0);const i=this.attributes.normal;if(i!==void 0){const s=new Qe().getNormalMatrix(e);i.applyNormalMatrix(s),i.needsUpdate=!0}const n=this.attributes.tangent;return n!==void 0&&(n.transformDirection(e),n.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this._transformed=!0,this}applyQuaternion(e){return zi.makeRotationFromQuaternion(e),this.applyMatrix4(zi),this}rotateX(e){return zi.makeRotationX(e),this.applyMatrix4(zi),this}rotateY(e){return zi.makeRotationY(e),this.applyMatrix4(zi),this}rotateZ(e){return zi.makeRotationZ(e),this.applyMatrix4(zi),this}translate(e,t,i){return zi.makeTranslation(e,t,i),this.applyMatrix4(zi),this}scale(e,t,i){return zi.makeScale(e,t,i),this.applyMatrix4(zi),this}lookAt(e){return il.lookAt(e),il.updateMatrix(),this.applyMatrix4(il.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(Lr).negate(),this.translate(Lr.x,Lr.y,Lr.z),this}setFromPoints(e){const t=this.getAttribute("position");if(t===void 0){const i=[];for(let n=0,s=e.length;n<s;n++){const a=e[n];i.push(a.x,a.y,a.z||0)}this.setAttribute("position",new kt(i,3))}else{const i=Math.min(e.length,t.count);for(let n=0;n<i;n++){const s=e[n];t.setXYZ(n,s.x,s.y,s.z||0)}e.length>t.count&&We("BufferGeometry: Buffer size too small for points data. Use .dispose() and create a new geometry."),t.needsUpdate=!0}return this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new ra);const e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute){pt("BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.",this),this.boundingBox.set(new F(-1/0,-1/0,-1/0),new F(1/0,1/0,1/0));return}if(e!==void 0){if(this.boundingBox.setFromBufferAttribute(e),t)for(let i=0,n=t.length;i<n;i++){const s=t[i];Pi.setFromBufferAttribute(s),this.morphTargetsRelative?($t.addVectors(this.boundingBox.min,Pi.min),this.boundingBox.expandByPoint($t),$t.addVectors(this.boundingBox.max,Pi.max),this.boundingBox.expandByPoint($t)):(this.boundingBox.expandByPoint(Pi.min),this.boundingBox.expandByPoint(Pi.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&pt('BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.',this)}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new hs);const e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute){pt("BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.",this),this.boundingSphere.set(new F,1/0);return}if(e){const i=this.boundingSphere.center;if(Pi.setFromBufferAttribute(e),t)for(let s=0,a=t.length;s<a;s++){const o=t[s];Ms.setFromBufferAttribute(o),this.morphTargetsRelative?($t.addVectors(Pi.min,Ms.min),Pi.expandByPoint($t),$t.addVectors(Pi.max,Ms.max),Pi.expandByPoint($t)):(Pi.expandByPoint(Ms.min),Pi.expandByPoint(Ms.max))}Pi.getCenter(i);let n=0;for(let s=0,a=e.count;s<a;s++)$t.fromBufferAttribute(e,s),n=Math.max(n,i.distanceToSquared($t));if(t)for(let s=0,a=t.length;s<a;s++){const o=t[s],l=this.morphTargetsRelative;for(let c=0,u=o.count;c<u;c++)$t.fromBufferAttribute(o,c),l&&(Lr.fromBufferAttribute(e,c),$t.add(Lr)),n=Math.max(n,i.distanceToSquared($t))}this.boundingSphere.radius=Math.sqrt(n),isNaN(this.boundingSphere.radius)&&pt('BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.',this)}}computeTangents(){const e=this.index,t=this.attributes;if(e===null||t.position===void 0||t.normal===void 0||t.uv===void 0){pt("BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)");return}const i=t.position,n=t.normal,s=t.uv;let a=this.getAttribute("tangent");(a===void 0||a.count!==i.count)&&(a=new jt(new Float32Array(4*i.count),4),this.setAttribute("tangent",a));const o=[],l=[],c=new Uint8Array(i.count);for(let R=0;R<i.count;R++)o[R]=new F,l[R]=new F;const u=new F,d=new F,h=new F,f=new ze,g=new ze,_=new ze,p=new F,m=new F;function x(R,C,L){c[R]=c[C]=c[L]=1,u.fromBufferAttribute(i,R),d.fromBufferAttribute(i,C),h.fromBufferAttribute(i,L),f.fromBufferAttribute(s,R),g.fromBufferAttribute(s,C),_.fromBufferAttribute(s,L),d.sub(u),h.sub(u),g.sub(f),_.sub(f);const B=1/(g.x*_.y-_.x*g.y);isFinite(B)&&(p.copy(d).multiplyScalar(_.y).addScaledVector(h,-g.y).multiplyScalar(B),m.copy(h).multiplyScalar(g.x).addScaledVector(d,-_.x).multiplyScalar(B),o[R].add(p),o[C].add(p),o[L].add(p),l[R].add(m),l[C].add(m),l[L].add(m))}let b=this.groups;b.length===0&&(b=[{start:0,count:e.count}]);for(let R=0,C=b.length;R<C;++R){const L=b[R],B=L.start,O=L.count;for(let P=B,k=B+O;P<k;P+=3)x(e.getX(P+0),e.getX(P+1),e.getX(P+2))}const S=new F,E=new F,A=new F,v=new F;function M(R){A.fromBufferAttribute(n,R),v.copy(A);const C=o[R];S.copy(C),S.sub(A.multiplyScalar(A.dot(C))).normalize(),E.crossVectors(v,C);const B=E.dot(l[R])<0?-1:1;a.setXYZW(R,S.x,S.y,S.z,B)}for(let R=0,C=i.count;R<C;++R)c[R]&&M(R);this._transformed=!0}computeVertexNormals(){const e=this.index,t=this.getAttribute("position");if(t!==void 0){let i=this.getAttribute("normal");if(i===void 0||i.count!==t.count)i=new jt(new Float32Array(t.count*3),3),this.setAttribute("normal",i);else for(let h=0,f=i.count;h<f;h++)i.setXYZ(h,0,0,0);const n=new F,s=new F,a=new F,o=new F,l=new F,c=new F,u=new F,d=new F;if(e)for(let h=0,f=e.count;h<f;h+=3){const g=e.getX(h+0),_=e.getX(h+1),p=e.getX(h+2);n.fromBufferAttribute(t,g),s.fromBufferAttribute(t,_),a.fromBufferAttribute(t,p),u.subVectors(a,s),d.subVectors(n,s),u.cross(d),o.fromBufferAttribute(i,g),l.fromBufferAttribute(i,_),c.fromBufferAttribute(i,p),o.add(u),l.add(u),c.add(u),i.setXYZ(g,o.x,o.y,o.z),i.setXYZ(_,l.x,l.y,l.z),i.setXYZ(p,c.x,c.y,c.z)}else for(let h=0,f=t.count;h<f;h+=3)n.fromBufferAttribute(t,h+0),s.fromBufferAttribute(t,h+1),a.fromBufferAttribute(t,h+2),u.subVectors(a,s),d.subVectors(n,s),u.cross(d),i.setXYZ(h+0,u.x,u.y,u.z),i.setXYZ(h+1,u.x,u.y,u.z),i.setXYZ(h+2,u.x,u.y,u.z);this.normalizeNormals(),i.needsUpdate=!0}}normalizeNormals(){const e=this.attributes.normal;for(let t=0,i=e.count;t<i;t++)$t.fromBufferAttribute(e,t),$t.normalize(),e.setXYZ(t,$t.x,$t.y,$t.z)}toNonIndexed(){function e(o,l){const c=o.array,u=o.itemSize,d=o.normalized,h=new c.constructor(l.length*u);let f=0,g=0;for(let _=0,p=l.length;_<p;_++){o.isInterleavedBufferAttribute?f=l[_]*o.data.stride+o.offset:f=l[_]*u;for(let m=0;m<u;m++)h[g++]=c[f++]}return new jt(h,u,d)}if(this.index===null)return We("BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed."),this;const t=new Bt,i=this.index.array,n=this.attributes;for(const o in n){const l=n[o],c=e(l,i);t.setAttribute(o,c)}const s=this.morphAttributes;for(const o in s){const l=[],c=s[o];for(let u=0,d=c.length;u<d;u++){const h=c[u],f=e(h,i);l.push(f)}t.morphAttributes[o]=l}t.morphTargetsRelative=this.morphTargetsRelative;const a=this.groups;for(let o=0,l=a.length;o<l;o++){const c=a[o];t.addGroup(c.start,c.count,c.materialIndex)}return t}toJSON(){const e={metadata:{version:4.7,type:"BufferGeometry",generator:"BufferGeometry.toJSON"}};if(e.uuid=this.uuid,e.type=this.parameters!==void 0&&this._transformed===!0?"BufferGeometry":this.type,e.name=this.name,Object.keys(this.userData).length>0&&(e.userData=this.userData),this.parameters!==void 0&&this._transformed!==!0){const l=this.parameters;for(const c in l)l[c]!==void 0&&(e[c]=l[c]);return e}e.data={attributes:{}};const t=this.index;t!==null&&(e.data.index={type:t.array.constructor.name,array:Array.prototype.slice.call(t.array)});const i=this.attributes;for(const l in i){const c=i[l];e.data.attributes[l]=c.toJSON(e.data)}const n={};let s=!1;for(const l in this.morphAttributes){const c=this.morphAttributes[l],u=[];for(let d=0,h=c.length;d<h;d++){const f=c[d];u.push(f.toJSON(e.data))}u.length>0&&(n[l]=u,s=!0)}s&&(e.data.morphAttributes=n,e.data.morphTargetsRelative=this.morphTargetsRelative);const a=this.groups;a.length>0&&(e.data.groups=JSON.parse(JSON.stringify(a)));const o=this.boundingSphere;return o!==null&&(e.data.boundingSphere=o.toJSON()),e}clone(){return new this.constructor().copy(this)}copy(e){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;const t={};this.name=e.name;const i=e.index;i!==null&&this.setIndex(i.clone());const n=e.attributes;for(const c in n){const u=n[c];this.setAttribute(c,u.clone(t))}const s=e.morphAttributes;for(const c in s){const u=[],d=s[c];for(let h=0,f=d.length;h<f;h++)u.push(d[h].clone(t));this.morphAttributes[c]=u}this.morphTargetsRelative=e.morphTargetsRelative;const a=e.groups;for(let c=0,u=a.length;c<u;c++){const d=a[c];this.addGroup(d.start,d.count,d.materialIndex)}const o=e.boundingBox;o!==null&&(this.boundingBox=o.clone());const l=e.boundingSphere;return l!==null&&(this.boundingSphere=l.clone()),this.drawRange.start=e.drawRange.start,this.drawRange.count=e.drawRange.count,this.userData=e.userData,this._transformed=e._transformed,this}dispose(){this.dispatchEvent({type:"dispose"})}}const nl=new F,dg=new F,fg=new Qe;class yn{constructor(e=new F(1,0,0),t=0){this.isPlane=!0,this.normal=e,this.constant=t}set(e,t){return this.normal.copy(e),this.constant=t,this}setComponents(e,t,i,n){return this.normal.set(e,t,i),this.constant=n,this}setFromNormalAndCoplanarPoint(e,t){return this.normal.copy(e),this.constant=-t.dot(this.normal),this}setFromCoplanarPoints(e,t,i){const n=nl.subVectors(i,t).cross(dg.subVectors(e,t)).normalize();return this.setFromNormalAndCoplanarPoint(n,e),this}copy(e){return this.normal.copy(e.normal),this.constant=e.constant,this}normalize(){const e=1/this.normal.length();return this.normal.multiplyScalar(e),this.constant*=e,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(e){return this.normal.dot(e)+this.constant}distanceToSphere(e){return this.distanceToPoint(e.center)-e.radius}projectPoint(e,t){return t.copy(e).addScaledVector(this.normal,-this.distanceToPoint(e))}intersectLine(e,t,i=!0){const n=e.delta(nl),s=this.normal.dot(n);if(s===0)return this.distanceToPoint(e.start)===0?t.copy(e.start):null;const a=-(e.start.dot(this.normal)+this.constant)/s;return i===!0&&(a<0||a>1)?null:t.copy(e.start).addScaledVector(n,a)}intersectsLine(e){const t=this.distanceToPoint(e.start),i=this.distanceToPoint(e.end);return t<0&&i>0||i<0&&t>0}intersectsBox(e){return e.intersectsPlane(this)}intersectsSphere(e){return e.intersectsPlane(this)}coplanarPoint(e){return e.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(e,t){const i=t||fg.getNormalMatrix(e),n=this.coplanarPoint(nl).applyMatrix4(e),s=this.normal.applyMatrix3(i).normalize();return this.constant=-n.dot(s),this}translate(e){return this.constant-=e.dot(this.normal),this}equals(e){return e.normal.equals(this.normal)&&e.constant===this.constant}clone(){return new this.constructor().copy(this)}toJSON(){return{normal:this.normal.toArray(),constant:this.constant}}fromJSON(e){return this.normal.fromArray(e.normal),this.constant=e.constant,this}}let pg=0;class Mr extends tr{constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:pg++}),this.uuid=us(),this.name="",this.type="Material",this.blending=qr,this.side=Yn,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=Jd,this.blendDst=Qd,this.blendEquation=Fr,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new Ve(0,0,0),this.blendAlpha=0,this.depthFunc=ks,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=M_,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=zo,this.stencilZFail=zo,this.stencilZPass=zo,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.allowOverride=!0,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(e){this._alphaTest>0!=e>0&&this.version++,this._alphaTest=e}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(e){if(e!==void 0)for(const t in e){const i=e[t];if(i===void 0){We(`Material: parameter '${t}' has value of undefined.`);continue}const n=this[t];if(n===void 0){We(`Material: '${t}' is not a property of THREE.${this.type}.`);continue}n&&n.isColor?n.set(i):n&&n.isVector2&&i&&i.isVector2||n&&n.isEuler&&i&&i.isEuler||n&&n.isVector3&&i&&i.isVector3?n.copy(i):this[t]=i}}toJSON(e){const t=e===void 0||typeof e=="string";t&&(e={textures:{},images:{}});const i={metadata:{version:4.7,type:"Material",generator:"Material.toJSON"}};i.uuid=this.uuid,i.type=this.type,i.blending=this.blending,i.side=this.side,i.shadowSide=this.shadowSide,i.vertexColors=this.vertexColors,i.opacity=this.opacity,i.transparent=this.transparent,i.blendSrc=this.blendSrc,i.blendDst=this.blendDst,i.blendEquation=this.blendEquation,i.blendSrcAlpha=this.blendSrcAlpha,i.blendDstAlpha=this.blendDstAlpha,i.blendEquationAlpha=this.blendEquationAlpha,i.blendColor=this.blendColor.getHex(),i.blendAlpha=this.blendAlpha,i.depthFunc=this.depthFunc,i.depthTest=this.depthTest,i.depthWrite=this.depthWrite,i.colorWrite=this.colorWrite,i.clipIntersection=this.clipIntersection,i.clipShadows=this.clipShadows,i.stencilWriteMask=this.stencilWriteMask,i.stencilFunc=this.stencilFunc,i.stencilRef=this.stencilRef,i.stencilFuncMask=this.stencilFuncMask,i.stencilFail=this.stencilFail,i.stencilZFail=this.stencilZFail,i.stencilZPass=this.stencilZPass,i.stencilWrite=this.stencilWrite,i.polygonOffset=this.polygonOffset,i.polygonOffsetFactor=this.polygonOffsetFactor,i.polygonOffsetUnits=this.polygonOffsetUnits,i.dithering=this.dithering,i.alphaTest=this.alphaTest,i.alphaHash=this.alphaHash,i.alphaToCoverage=this.alphaToCoverage,i.premultipliedAlpha=this.premultipliedAlpha,i.forceSinglePass=this.forceSinglePass,i.allowOverride=this.allowOverride,i.visible=this.visible,i.toneMapped=this.toneMapped,i.name=this.name,this.color&&this.color.isColor&&(i.color=this.color.getHex()),this.roughness!==void 0&&(i.roughness=this.roughness),this.metalness!==void 0&&(i.metalness=this.metalness),this.sheen!==void 0&&(i.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(i.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(i.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(i.emissive=this.emissive.getHex()),this.emissiveIntensity!==void 0&&(i.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(i.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(i.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(i.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(i.shininess=this.shininess),this.clearcoat!==void 0&&(i.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(i.clearcoatRoughness=this.clearcoatRoughness),this.diffuseRoughness!==void 0&&(i.diffuseRoughness=this.diffuseRoughness),this.diffuseRoughnessMap&&this.diffuseRoughnessMap.isTexture&&(i.diffuseRoughnessMap=this.diffuseRoughnessMap.toJSON(e).uuid),this.clearcoatMap&&this.clearcoatMap.isTexture&&(i.clearcoatMap=this.clearcoatMap.toJSON(e).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(i.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(e).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(i.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(e).uuid,i.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.sheenColorMap&&this.sheenColorMap.isTexture&&(i.sheenColorMap=this.sheenColorMap.toJSON(e).uuid),this.sheenRoughnessMap&&this.sheenRoughnessMap.isTexture&&(i.sheenRoughnessMap=this.sheenRoughnessMap.toJSON(e).uuid),this.dispersion!==void 0&&(i.dispersion=this.dispersion),this.retroreflectivity!==void 0&&(i.retroreflectivity=this.retroreflectivity),this.iridescence!==void 0&&(i.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(i.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessMinimum!==void 0&&(i.iridescenceThicknessMinimum=this.iridescenceThicknessMinimum),this.iridescenceThicknessMaximum!==void 0&&(i.iridescenceThicknessMaximum=this.iridescenceThicknessMaximum),this.iridescenceMap&&this.iridescenceMap.isTexture&&(i.iridescenceMap=this.iridescenceMap.toJSON(e).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(i.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(e).uuid),this.anisotropy!==void 0&&(i.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(i.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(i.anisotropyMap=this.anisotropyMap.toJSON(e).uuid),this.map&&this.map.isTexture&&(i.map=this.map.toJSON(e).uuid),this.matcap&&this.matcap.isTexture&&(i.matcap=this.matcap.toJSON(e).uuid),this.alphaMap&&this.alphaMap.isTexture&&(i.alphaMap=this.alphaMap.toJSON(e).uuid),this.lightMap&&this.lightMap.isTexture&&(i.lightMap=this.lightMap.toJSON(e).uuid,i.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(i.aoMap=this.aoMap.toJSON(e).uuid,i.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(i.bumpMap=this.bumpMap.toJSON(e).uuid,i.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(i.normalMap=this.normalMap.toJSON(e).uuid,i.normalMapType=this.normalMapType,i.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(i.displacementMap=this.displacementMap.toJSON(e).uuid,i.displacementScale=this.displacementScale,i.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(i.roughnessMap=this.roughnessMap.toJSON(e).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(i.metalnessMap=this.metalnessMap.toJSON(e).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(i.emissiveMap=this.emissiveMap.toJSON(e).uuid),this.specularMap&&this.specularMap.isTexture&&(i.specularMap=this.specularMap.toJSON(e).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(i.specularIntensityMap=this.specularIntensityMap.toJSON(e).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(i.specularColorMap=this.specularColorMap.toJSON(e).uuid),this.envMap&&this.envMap.isTexture&&(i.envMap=this.envMap.toJSON(e).uuid,this.combine!==void 0&&(i.combine=this.combine)),this.envMapRotation!==void 0&&(i.envMapRotation=this.envMapRotation.toArray()),this.envMapIntensity!==void 0&&(i.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(i.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(i.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(i.gradientMap=this.gradientMap.toJSON(e).uuid),this.transmission!==void 0&&(i.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(i.transmissionMap=this.transmissionMap.toJSON(e).uuid),this.thickness!==void 0&&(i.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(i.thicknessMap=this.thicknessMap.toJSON(e).uuid),this.attenuationDistance!==void 0&&(i.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(i.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(i.size=this.size),this.sizeAttenuation!==void 0&&(i.sizeAttenuation=this.sizeAttenuation),Array.isArray(this.clippingPlanes)&&this.clippingPlanes.length>0&&(i.clippingPlanes=this.clippingPlanes.map(s=>s.toJSON())),this.rotation!==void 0&&(i.rotation=this.rotation),this.depthPacking!==void 0&&(i.depthPacking=this.depthPacking),this.linewidth!==void 0&&(i.linewidth=this.linewidth),this.linecap!==void 0&&(i.linecap=this.linecap),this.linejoin!==void 0&&(i.linejoin=this.linejoin),this.dashSize!==void 0&&(i.dashSize=this.dashSize),this.gapSize!==void 0&&(i.gapSize=this.gapSize),this.scale!==void 0&&(i.scale=this.scale),this.wireframe!==void 0&&(i.wireframe=this.wireframe),this.wireframeLinewidth!==void 0&&(i.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!==void 0&&(i.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!==void 0&&(i.wireframeLinejoin=this.wireframeLinejoin),this.flatShading!==void 0&&(i.flatShading=this.flatShading),this.fog!==void 0&&(i.fog=this.fog),Object.keys(this.userData).length>0&&(i.userData=this.userData);function n(s){const a=[];for(const o in s){const l=s[o];delete l.metadata,a.push(l)}return a}if(t){const s=n(e.textures),a=n(e.images);s.length>0&&(i.textures=s),a.length>0&&(i.images=a)}return i}fromJSON(e,t){if(e.uuid!==void 0&&(this.uuid=e.uuid),e.name!==void 0&&(this.name=e.name),e.color!==void 0&&this.color!==void 0&&this.color.setHex(e.color),e.roughness!==void 0&&(this.roughness=e.roughness),e.metalness!==void 0&&(this.metalness=e.metalness),e.sheen!==void 0&&(this.sheen=e.sheen),e.sheenColor!==void 0&&(this.sheenColor=new Ve().setHex(e.sheenColor)),e.sheenRoughness!==void 0&&(this.sheenRoughness=e.sheenRoughness),e.emissive!==void 0&&this.emissive!==void 0&&this.emissive.setHex(e.emissive),e.specular!==void 0&&this.specular!==void 0&&this.specular.setHex(e.specular),e.specularIntensity!==void 0&&(this.specularIntensity=e.specularIntensity),e.specularColor!==void 0&&this.specularColor!==void 0&&this.specularColor.setHex(e.specularColor),e.shininess!==void 0&&(this.shininess=e.shininess),e.clearcoat!==void 0&&(this.clearcoat=e.clearcoat),e.clearcoatRoughness!==void 0&&(this.clearcoatRoughness=e.clearcoatRoughness),e.diffuseRoughness!==void 0&&(this.diffuseRoughness=e.diffuseRoughness),e.dispersion!==void 0&&(this.dispersion=e.dispersion),e.retroreflectivity!==void 0&&(this.retroreflectivity=e.retroreflectivity),e.iridescence!==void 0&&(this.iridescence=e.iridescence),e.iridescenceIOR!==void 0&&(this.iridescenceIOR=e.iridescenceIOR),e.iridescenceThicknessMinimum!==void 0&&(this.iridescenceThicknessMinimum=e.iridescenceThicknessMinimum),e.iridescenceThicknessMaximum!==void 0&&(this.iridescenceThicknessMaximum=e.iridescenceThicknessMaximum),e.iridescenceThicknessRange!==void 0&&(this.iridescenceThicknessMinimum=e.iridescenceThicknessRange[0],this.iridescenceThicknessMaximum=e.iridescenceThicknessRange[1]),e.transmission!==void 0&&(this.transmission=e.transmission),e.thickness!==void 0&&(this.thickness=e.thickness),e.attenuationDistance!==void 0&&(this.attenuationDistance=e.attenuationDistance),e.attenuationColor!==void 0&&this.attenuationColor!==void 0&&this.attenuationColor.setHex(e.attenuationColor),e.anisotropy!==void 0&&(this.anisotropy=e.anisotropy),e.anisotropyRotation!==void 0&&(this.anisotropyRotation=e.anisotropyRotation),e.fog!==void 0&&(this.fog=e.fog),e.flatShading!==void 0&&(this.flatShading=e.flatShading),e.blending!==void 0&&(this.blending=e.blending),e.combine!==void 0&&(this.combine=e.combine),e.side!==void 0&&(this.side=e.side),e.shadowSide!==void 0&&(this.shadowSide=e.shadowSide),e.opacity!==void 0&&(this.opacity=e.opacity),e.transparent!==void 0&&(this.transparent=e.transparent),e.alphaTest!==void 0&&(this.alphaTest=e.alphaTest),e.alphaHash!==void 0&&(this.alphaHash=e.alphaHash),e.depthFunc!==void 0&&(this.depthFunc=e.depthFunc),e.depthTest!==void 0&&(this.depthTest=e.depthTest),e.depthWrite!==void 0&&(this.depthWrite=e.depthWrite),e.colorWrite!==void 0&&(this.colorWrite=e.colorWrite),e.clippingPlanes!==void 0&&(this.clippingPlanes=e.clippingPlanes.map(i=>new yn().fromJSON(i))),e.clipIntersection!==void 0&&(this.clipIntersection=e.clipIntersection),e.clipShadows!==void 0&&(this.clipShadows=e.clipShadows),e.depthPacking!==void 0&&(this.depthPacking=e.depthPacking),e.blendSrc!==void 0&&(this.blendSrc=e.blendSrc),e.blendDst!==void 0&&(this.blendDst=e.blendDst),e.blendEquation!==void 0&&(this.blendEquation=e.blendEquation),e.blendSrcAlpha!==void 0&&(this.blendSrcAlpha=e.blendSrcAlpha),e.blendDstAlpha!==void 0&&(this.blendDstAlpha=e.blendDstAlpha),e.blendEquationAlpha!==void 0&&(this.blendEquationAlpha=e.blendEquationAlpha),e.blendColor!==void 0&&this.blendColor!==void 0&&this.blendColor.setHex(e.blendColor),e.blendAlpha!==void 0&&(this.blendAlpha=e.blendAlpha),e.stencilWriteMask!==void 0&&(this.stencilWriteMask=e.stencilWriteMask),e.stencilFunc!==void 0&&(this.stencilFunc=e.stencilFunc),e.stencilRef!==void 0&&(this.stencilRef=e.stencilRef),e.stencilFuncMask!==void 0&&(this.stencilFuncMask=e.stencilFuncMask),e.stencilFail!==void 0&&(this.stencilFail=e.stencilFail),e.stencilZFail!==void 0&&(this.stencilZFail=e.stencilZFail),e.stencilZPass!==void 0&&(this.stencilZPass=e.stencilZPass),e.stencilWrite!==void 0&&(this.stencilWrite=e.stencilWrite),e.wireframe!==void 0&&(this.wireframe=e.wireframe),e.wireframeLinewidth!==void 0&&(this.wireframeLinewidth=e.wireframeLinewidth),e.wireframeLinecap!==void 0&&(this.wireframeLinecap=e.wireframeLinecap),e.wireframeLinejoin!==void 0&&(this.wireframeLinejoin=e.wireframeLinejoin),e.rotation!==void 0&&(this.rotation=e.rotation),e.linewidth!==void 0&&(this.linewidth=e.linewidth),e.linecap!==void 0&&(this.linecap=e.linecap),e.linejoin!==void 0&&(this.linejoin=e.linejoin),e.dashSize!==void 0&&(this.dashSize=e.dashSize),e.gapSize!==void 0&&(this.gapSize=e.gapSize),e.scale!==void 0&&(this.scale=e.scale),e.polygonOffset!==void 0&&(this.polygonOffset=e.polygonOffset),e.polygonOffsetFactor!==void 0&&(this.polygonOffsetFactor=e.polygonOffsetFactor),e.polygonOffsetUnits!==void 0&&(this.polygonOffsetUnits=e.polygonOffsetUnits),e.dithering!==void 0&&(this.dithering=e.dithering),e.alphaToCoverage!==void 0&&(this.alphaToCoverage=e.alphaToCoverage),e.premultipliedAlpha!==void 0&&(this.premultipliedAlpha=e.premultipliedAlpha),e.forceSinglePass!==void 0&&(this.forceSinglePass=e.forceSinglePass),e.allowOverride!==void 0&&(this.allowOverride=e.allowOverride),e.visible!==void 0&&(this.visible=e.visible),e.toneMapped!==void 0&&(this.toneMapped=e.toneMapped),e.userData!==void 0&&(this.userData=e.userData),e.vertexColors!==void 0&&(typeof e.vertexColors=="number"?this.vertexColors=e.vertexColors>0:this.vertexColors=e.vertexColors),e.size!==void 0&&(this.size=e.size),e.sizeAttenuation!==void 0&&(this.sizeAttenuation=e.sizeAttenuation),e.map!==void 0&&(this.map=t[e.map]||null),e.matcap!==void 0&&(this.matcap=t[e.matcap]||null),e.alphaMap!==void 0&&(this.alphaMap=t[e.alphaMap]||null),e.bumpMap!==void 0&&(this.bumpMap=t[e.bumpMap]||null),e.bumpScale!==void 0&&(this.bumpScale=e.bumpScale),e.normalMap!==void 0&&(this.normalMap=t[e.normalMap]||null),e.normalMapType!==void 0&&(this.normalMapType=e.normalMapType),e.normalScale!==void 0){let i=e.normalScale;Array.isArray(i)===!1&&(i=[i,i]),this.normalScale=new ze().fromArray(i)}return e.displacementMap!==void 0&&(this.displacementMap=t[e.displacementMap]||null),e.displacementScale!==void 0&&(this.displacementScale=e.displacementScale),e.displacementBias!==void 0&&(this.displacementBias=e.displacementBias),e.roughnessMap!==void 0&&(this.roughnessMap=t[e.roughnessMap]||null),e.metalnessMap!==void 0&&(this.metalnessMap=t[e.metalnessMap]||null),e.emissiveMap!==void 0&&(this.emissiveMap=t[e.emissiveMap]||null),e.emissiveIntensity!==void 0&&(this.emissiveIntensity=e.emissiveIntensity),e.specularMap!==void 0&&(this.specularMap=t[e.specularMap]||null),e.specularIntensityMap!==void 0&&(this.specularIntensityMap=t[e.specularIntensityMap]||null),e.specularColorMap!==void 0&&(this.specularColorMap=t[e.specularColorMap]||null),e.envMap!==void 0&&(this.envMap=t[e.envMap]||null),e.envMapRotation!==void 0&&this.envMapRotation.fromArray(e.envMapRotation),e.envMapIntensity!==void 0&&(this.envMapIntensity=e.envMapIntensity),e.reflectivity!==void 0&&(this.reflectivity=e.reflectivity),e.refractionRatio!==void 0&&(this.refractionRatio=e.refractionRatio),e.lightMap!==void 0&&(this.lightMap=t[e.lightMap]||null),e.lightMapIntensity!==void 0&&(this.lightMapIntensity=e.lightMapIntensity),e.aoMap!==void 0&&(this.aoMap=t[e.aoMap]||null),e.aoMapIntensity!==void 0&&(this.aoMapIntensity=e.aoMapIntensity),e.gradientMap!==void 0&&(this.gradientMap=t[e.gradientMap]||null),e.clearcoatMap!==void 0&&(this.clearcoatMap=t[e.clearcoatMap]||null),e.clearcoatRoughnessMap!==void 0&&(this.clearcoatRoughnessMap=t[e.clearcoatRoughnessMap]||null),e.clearcoatNormalMap!==void 0&&(this.clearcoatNormalMap=t[e.clearcoatNormalMap]||null),e.clearcoatNormalScale!==void 0&&(this.clearcoatNormalScale=new ze().fromArray(e.clearcoatNormalScale)),e.diffuseRoughnessMap!==void 0&&(this.diffuseRoughnessMap=t[e.diffuseRoughnessMap]||null),e.iridescenceMap!==void 0&&(this.iridescenceMap=t[e.iridescenceMap]||null),e.iridescenceThicknessMap!==void 0&&(this.iridescenceThicknessMap=t[e.iridescenceThicknessMap]||null),e.transmissionMap!==void 0&&(this.transmissionMap=t[e.transmissionMap]||null),e.thicknessMap!==void 0&&(this.thicknessMap=t[e.thicknessMap]||null),e.anisotropyMap!==void 0&&(this.anisotropyMap=t[e.anisotropyMap]||null),e.sheenColorMap!==void 0&&(this.sheenColorMap=t[e.sheenColorMap]||null),e.sheenRoughnessMap!==void 0&&(this.sheenRoughnessMap=t[e.sheenRoughnessMap]||null),this}clone(){return new this.constructor().copy(this)}copy(e){this.name=e.name,this.blending=e.blending,this.side=e.side,this.vertexColors=e.vertexColors,this.opacity=e.opacity,this.transparent=e.transparent,this.blendSrc=e.blendSrc,this.blendDst=e.blendDst,this.blendEquation=e.blendEquation,this.blendSrcAlpha=e.blendSrcAlpha,this.blendDstAlpha=e.blendDstAlpha,this.blendEquationAlpha=e.blendEquationAlpha,this.blendColor.copy(e.blendColor),this.blendAlpha=e.blendAlpha,this.depthFunc=e.depthFunc,this.depthTest=e.depthTest,this.depthWrite=e.depthWrite,this.stencilWriteMask=e.stencilWriteMask,this.stencilFunc=e.stencilFunc,this.stencilRef=e.stencilRef,this.stencilFuncMask=e.stencilFuncMask,this.stencilFail=e.stencilFail,this.stencilZFail=e.stencilZFail,this.stencilZPass=e.stencilZPass,this.stencilWrite=e.stencilWrite;const t=e.clippingPlanes;let i=null;if(t!==null){const n=t.length;i=new Array(n);for(let s=0;s!==n;++s)i[s]=t[s].clone()}return this.clippingPlanes=i,this.clipIntersection=e.clipIntersection,this.clipShadows=e.clipShadows,this.shadowSide=e.shadowSide,this.colorWrite=e.colorWrite,this.precision=e.precision,this.polygonOffset=e.polygonOffset,this.polygonOffsetFactor=e.polygonOffsetFactor,this.polygonOffsetUnits=e.polygonOffsetUnits,this.dithering=e.dithering,this.alphaTest=e.alphaTest,this.alphaHash=e.alphaHash,this.alphaToCoverage=e.alphaToCoverage,this.premultipliedAlpha=e.premultipliedAlpha,this.forceSinglePass=e.forceSinglePass,this.allowOverride=e.allowOverride,this.visible=e.visible,this.toneMapped=e.toneMapped,this.userData=JSON.parse(JSON.stringify(e.userData)),this}dispose(){this.dispatchEvent({type:"dispose"})}set needsUpdate(e){e===!0&&this.version++}}const xn=new F,rl=new F,ba=new F,Ea=new F;class sa{constructor(e=new F,t=new F(0,0,-1)){this.origin=e,this.direction=t}set(e,t){return this.origin.copy(e),this.direction.copy(t),this}copy(e){return this.origin.copy(e.origin),this.direction.copy(e.direction),this}at(e,t){return t.copy(this.origin).addScaledVector(this.direction,e)}lookAt(e){return this.direction.copy(e).sub(this.origin).normalize(),this}recast(e){return this.origin.copy(this.at(e,xn)),this}closestPointToPoint(e,t){t.subVectors(e,this.origin);const i=t.dot(this.direction);return i<0?t.copy(this.origin):t.copy(this.origin).addScaledVector(this.direction,i)}distanceToPoint(e){return Math.sqrt(this.distanceSqToPoint(e))}distanceSqToPoint(e){const t=xn.subVectors(e,this.origin).dot(this.direction);return t<0?this.origin.distanceToSquared(e):(xn.copy(this.origin).addScaledVector(this.direction,t),xn.distanceToSquared(e))}distanceSqToSegment(e,t,i,n){rl.copy(e).add(t).multiplyScalar(.5),ba.copy(t).sub(e).normalize(),Ea.copy(this.origin).sub(rl);const s=e.distanceTo(t)*.5,a=-this.direction.dot(ba),o=Ea.dot(this.direction),l=-Ea.dot(ba),c=Ea.lengthSq(),u=Math.abs(1-a*a);let d,h,f,g;if(u>0)if(d=a*l-o,h=a*o-l,g=s*u,d>=0)if(h>=-g)if(h<=g){const _=1/u;d*=_,h*=_,f=d*(d+a*h+2*o)+h*(a*d+h+2*l)+c}else h=s,d=Math.max(0,-(a*h+o)),f=-d*d+h*(h+2*l)+c;else h=-s,d=Math.max(0,-(a*h+o)),f=-d*d+h*(h+2*l)+c;else h<=-g?(d=Math.max(0,-(-a*s+o)),h=d>0?-s:Math.min(Math.max(-s,-l),s),f=-d*d+h*(h+2*l)+c):h<=g?(d=0,h=Math.min(Math.max(-s,-l),s),f=h*(h+2*l)+c):(d=Math.max(0,-(a*s+o)),h=d>0?s:Math.min(Math.max(-s,-l),s),f=-d*d+h*(h+2*l)+c);else h=a>0?-s:s,d=Math.max(0,-(a*h+o)),f=-d*d+h*(h+2*l)+c;return i&&i.copy(this.origin).addScaledVector(this.direction,d),n&&n.copy(rl).addScaledVector(ba,h),f}intersectSphere(e,t){if(e.radius<0)return null;xn.subVectors(e.center,this.origin);const i=xn.dot(this.direction),n=xn.dot(xn)-i*i,s=e.radius*e.radius;if(n>s)return null;const a=Math.sqrt(s-n),o=i-a,l=i+a;return l<0?null:o<0?this.at(l,t):this.at(o,t)}intersectsSphere(e){return e.radius<0?!1:this.distanceSqToPoint(e.center)<=e.radius*e.radius}distanceToPlane(e){const t=e.normal.dot(this.direction);if(t===0)return e.distanceToPoint(this.origin)===0?0:null;const i=-(this.origin.dot(e.normal)+e.constant)/t;return i>=0?i:null}intersectPlane(e,t){const i=this.distanceToPlane(e);return i===null?null:this.at(i,t)}intersectsPlane(e){const t=e.distanceToPoint(this.origin);return t===0||e.normal.dot(this.direction)*t<0}intersectBox(e,t){let i,n,s,a,o,l;const c=1/this.direction.x,u=1/this.direction.y,d=1/this.direction.z,h=this.origin;return c>=0?(i=(e.min.x-h.x)*c,n=(e.max.x-h.x)*c):(i=(e.max.x-h.x)*c,n=(e.min.x-h.x)*c),u>=0?(s=(e.min.y-h.y)*u,a=(e.max.y-h.y)*u):(s=(e.max.y-h.y)*u,a=(e.min.y-h.y)*u),i>a||s>n||((s>i||isNaN(i))&&(i=s),(a<n||isNaN(n))&&(n=a),d>=0?(o=(e.min.z-h.z)*d,l=(e.max.z-h.z)*d):(o=(e.max.z-h.z)*d,l=(e.min.z-h.z)*d),i>l||o>n)||((o>i||i!==i)&&(i=o),(l<n||n!==n)&&(n=l),n<0)?null:this.at(i>=0?i:n,t)}intersectsBox(e){return this.intersectBox(e,xn)!==null}intersectTriangle(e,t,i,n,s){const a=this.origin,o=this.direction,l=o.x,c=o.y,u=o.z,d=e.x-a.x,h=e.y-a.y,f=e.z-a.z,g=t.x-a.x,_=t.y-a.y,p=t.z-a.z,m=i.x-a.x,x=i.y-a.y,b=i.z-a.z,S=Math.abs(l),E=Math.abs(c),A=Math.abs(u);let v,M,R,C,L,B,O,P,k,G,z,ee;if(S>=E&&S>=A?(R=l,B=d,k=g,ee=m,l>=0?(v=c,M=u,C=h,L=f,O=_,P=p,G=x,z=b):(v=u,M=c,C=f,L=h,O=p,P=_,G=b,z=x)):E>=A?(R=c,B=h,k=_,ee=x,c>=0?(v=u,M=l,C=f,L=d,O=p,P=g,G=b,z=m):(v=l,M=u,C=d,L=f,O=g,P=p,G=m,z=b)):(R=u,B=f,k=p,ee=b,u>=0?(v=l,M=c,C=d,L=h,O=g,P=_,G=m,z=x):(v=c,M=l,C=h,L=d,O=_,P=g,G=x,z=m)),R===0)return null;const W=v/R,Z=M/R,te=1/R,me=C-W*B,Pe=L-Z*B,q=O-W*k,ie=P-Z*k,fe=G-W*ee,be=z-Z*ee,de=fe*ie-be*q,Oe=me*be-Pe*fe,ft=q*Pe-ie*me;if(n){if(de<0||Oe<0||ft<0)return null}else if((de<0||Oe<0||ft<0)&&(de>0||Oe>0||ft>0))return null;const Ne=de+Oe+ft;if(Ne===0)return null;const $e=te*(de*B+Oe*k+ft*ee);return(Ne>0?$e<0:$e>0)?null:this.at($e/Ne,s)}applyMatrix4(e){return this.origin.applyMatrix4(e),this.direction.transformDirection(e),this}equals(e){return e.origin.equals(this.origin)&&e.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}}class su extends Mr{constructor(e){super(),this.isMeshBasicMaterial=!0,this.type="MeshBasicMaterial",this.color=new Ve(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new Jn,this.combine=$d,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.specularMap=e.specularMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.combine=e.combine,this.reflectivity=e.reflectivity,this.refractionRatio=e.refractionRatio,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.fog=e.fog,this}}const vh=new At,cr=new sa,Ta=new hs,xh=new F,Aa=new F,wa=new F,Ra=new F,sl=new F,Ca=new F,Sh=new F,Pa=new F;class Lt extends Kt{constructor(e=new Bt,t=new su){super(),this.isMesh=!0,this.type="Mesh",this.geometry=e,this.material=t,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.count=1,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),e.morphTargetInfluences!==void 0?this.morphTargetInfluences=e.morphTargetInfluences.slice():this.morphTargetInfluences=void 0,e.morphTargetDictionary!==void 0?this.morphTargetDictionary=Object.assign({},e.morphTargetDictionary):this.morphTargetDictionary=void 0,this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}updateMorphTargets(){const t=this.geometry.morphAttributes,i=Object.keys(t);if(i.length>0){const n=t[i[0]];if(n!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let s=0,a=n.length;s<a;s++){const o=n[s].name||String(s);this.morphTargetInfluences.push(0),this.morphTargetDictionary[o]=s}}}}getVertexPosition(e,t){const i=this.geometry,n=i.attributes.position,s=i.morphAttributes.position,a=i.morphTargetsRelative;t.fromBufferAttribute(n,e);const o=this.morphTargetInfluences;if(s&&o){Ca.set(0,0,0);for(let l=0,c=s.length;l<c;l++){const u=o[l],d=s[l];u!==0&&(sl.fromBufferAttribute(d,e),a?Ca.addScaledVector(sl,u):Ca.addScaledVector(sl.sub(t),u))}t.add(Ca)}return t}intersectsFrustum(e){return e.intersectsObject(this)}raycast(e,t){const i=this.geometry,n=this.material,s=this.matrixWorld;n!==void 0&&(i.boundingSphere===null&&i.computeBoundingSphere(),Ta.copy(i.boundingSphere),Ta.applyMatrix4(s),cr.copy(e.ray).recast(e.near),!(Ta.containsPoint(cr.origin)===!1&&(cr.intersectSphere(Ta,xh)===null||cr.origin.distanceToSquared(xh)>(e.far-e.near)**2))&&(vh.copy(s).invert(),cr.copy(e.ray).applyMatrix4(vh),!(i.boundingBox!==null&&cr.intersectsBox(i.boundingBox)===!1)&&this._computeIntersections(e,t,cr)))}_computeIntersections(e,t,i){let n;const s=this.geometry,a=this.material,o=s.index,l=s.attributes.position,c=s.attributes.uv,u=s.attributes.uv1,d=s.attributes.normal,h=s.groups,f=s.drawRange;if(o!==null)if(Array.isArray(a))for(let g=0,_=h.length;g<_;g++){const p=h[g],m=a[p.materialIndex],x=Math.max(p.start,f.start),b=Math.min(o.count,Math.min(p.start+p.count,f.start+f.count));for(let S=x,E=b;S<E;S+=3){const A=o.getX(S),v=o.getX(S+1),M=o.getX(S+2);n=Da(this,m,e,i,c,u,d,A,v,M),n&&(n.faceIndex=Math.floor(S/3),n.face.materialIndex=p.materialIndex,t.push(n))}}else{const g=Math.max(0,f.start),_=Math.min(o.count,f.start+f.count);for(let p=g,m=_;p<m;p+=3){const x=o.getX(p),b=o.getX(p+1),S=o.getX(p+2);n=Da(this,a,e,i,c,u,d,x,b,S),n&&(n.faceIndex=Math.floor(p/3),t.push(n))}}else if(l!==void 0)if(Array.isArray(a))for(let g=0,_=h.length;g<_;g++){const p=h[g],m=a[p.materialIndex],x=Math.max(p.start,f.start),b=Math.min(l.count,Math.min(p.start+p.count,f.start+f.count));for(let S=x,E=b;S<E;S+=3){const A=S,v=S+1,M=S+2;n=Da(this,m,e,i,c,u,d,A,v,M),n&&(n.faceIndex=Math.floor(S/3),n.face.materialIndex=p.materialIndex,t.push(n))}}else{const g=Math.max(0,f.start),_=Math.min(l.count,f.start+f.count);for(let p=g,m=_;p<m;p+=3){const x=p,b=p+1,S=p+2;n=Da(this,a,e,i,c,u,d,x,b,S),n&&(n.faceIndex=Math.floor(p/3),t.push(n))}}}}function mg(r,e,t,i,n,s,a,o){let l;if(e.side===gi?l=i.intersectTriangle(a,s,n,!0,o):l=i.intersectTriangle(n,s,a,e.side===Yn,o),l===null)return null;Pa.copy(o),Pa.applyMatrix4(r.matrixWorld);const c=t.ray.origin.distanceTo(Pa);return c<t.near||c>t.far?null:{distance:c,point:Pa.clone(),object:r}}function Da(r,e,t,i,n,s,a,o,l,c){r.getVertexPosition(o,Aa),r.getVertexPosition(l,wa),r.getVertexPosition(c,Ra);const u=mg(r,e,t,i,Aa,wa,Ra,Sh);if(u){const d=new F;$i.getBarycoord(Sh,Aa,wa,Ra,d),n&&(u.uv=$i.getInterpolatedAttribute(n,o,l,c,d,new ze)),s&&(u.uv1=$i.getInterpolatedAttribute(s,o,l,c,d,new ze)),a&&(u.normal=$i.getInterpolatedAttribute(a,o,l,c,d,new F),u.normal.dot(i.direction)>0&&u.normal.multiplyScalar(-1));const h={a:o,b:l,c,normal:new F,materialIndex:0};$i.getNormal(Aa,wa,Ra,h.normal),u.face=h,u.barycoord=d}return u}class _g extends hi{constructor(e=null,t=1,i=1,n,s,a,o,l,c=ni,u=ni,d,h){super(null,a,o,l,c,u,n,s,d,h),this.isDataTexture=!0,this.image={data:e,width:t,height:i},this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}}const ur=new hs,gg=new ze(.5,.5),La=new F;class qs{constructor(e=new yn,t=new yn,i=new yn,n=new yn,s=new yn,a=new yn){this.planes=[e,t,i,n,s,a]}set(e,t,i,n,s,a){const o=this.planes;return o[0].copy(e),o[1].copy(t),o[2].copy(i),o[3].copy(n),o[4].copy(s),o[5].copy(a),this}copy(e){const t=this.planes;for(let i=0;i<6;i++)t[i].copy(e.planes[i]);return this}setFromProjectionMatrix(e,t=en,i=!1){const n=this.planes,s=e.elements,a=s[0],o=s[1],l=s[2],c=s[3],u=s[4],d=s[5],h=s[6],f=s[7],g=s[8],_=s[9],p=s[10],m=s[11],x=s[12],b=s[13],S=s[14],E=s[15];if(n[0].setComponents(c-a,f-u,m-g,E-x).normalize(),n[1].setComponents(c+a,f+u,m+g,E+x).normalize(),n[2].setComponents(c+o,f+d,m+_,E+b).normalize(),n[3].setComponents(c-o,f-d,m-_,E-b).normalize(),i)n[4].setComponents(l,h,p,S).normalize(),n[5].setComponents(c-l,f-h,m-p,E-S).normalize();else if(n[4].setComponents(c-l,f-h,m-p,E-S).normalize(),t===en)n[5].setComponents(c+l,f+h,m+p,E+S).normalize();else if(t===Vs)n[5].setComponents(l,h,p,S).normalize();else throw new Error("THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: "+t);return this}intersectsObject(e){if(e.boundingSphere!==void 0)e.boundingSphere===null&&e.computeBoundingSphere(),ur.copy(e.boundingSphere).applyMatrix4(e.matrixWorld);else{const t=e.geometry;t.boundingSphere===null&&t.computeBoundingSphere(),ur.copy(t.boundingSphere).applyMatrix4(e.matrixWorld)}return this.intersectsSphere(ur)}intersectsSprite(e){ur.center.set(0,0,0);const t=gg.distanceTo(e.center);return ur.radius=.7071067811865476+t,ur.applyMatrix4(e.matrixWorld),this.intersectsSphere(ur)}intersectsSphere(e){const t=this.planes,i=e.center,n=-e.radius;for(let s=0;s<6;s++)if(t[s].distanceToPoint(i)<n)return!1;return!0}intersectsBox(e){const t=this.planes;for(let i=0;i<6;i++){const n=t[i];if(La.x=n.normal.x>0?e.max.x:e.min.x,La.y=n.normal.y>0?e.max.y:e.min.y,La.z=n.normal.z>0?e.max.z:e.min.z,n.distanceToPoint(La)<0)return!1}return!0}containsPoint(e){const t=this.planes;for(let i=0;i<6;i++)if(t[i].distanceToPoint(e)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}}const Mh=new At;class au{constructor(){this.coordinateSystem=en,this._frustums=[],this._count=0}setFromArrayCamera(e){const t=e.cameras,i=this._frustums;for(let n=0;n<t.length;n++){const s=t[n];Mh.multiplyMatrices(s.projectionMatrix,s.matrixWorldInverse),i[n]===void 0&&(i[n]=new qs),i[n].setFromProjectionMatrix(Mh,s.coordinateSystem,s.reversedDepth)}return this._count=t.length,this}getFrustum(e){return this._frustums[e]}intersectsObject(e){const t=this._frustums;for(let i=0;i<this._count;i++)if(t[i].intersectsObject(e))return!0;return!1}intersectsSprite(e){const t=this._frustums;for(let i=0;i<this._count;i++)if(t[i].intersectsSprite(e))return!0;return!1}intersectsSphere(e){const t=this._frustums;for(let i=0;i<this._count;i++)if(t[i].intersectsSphere(e))return!0;return!1}intersectsBox(e){const t=this._frustums;for(let i=0;i<this._count;i++)if(t[i].intersectsBox(e))return!0;return!1}containsPoint(e){const t=this._frustums;for(let i=0;i<this._count;i++)if(t[i].containsPoint(e))return!0;return!1}copy(e){this.coordinateSystem=e.coordinateSystem;const t=this._frustums,i=e._frustums;for(let n=0;n<e._count;n++)t[n]===void 0&&(t[n]=new qs),t[n].copy(i[n]);return this._count=e._count,this}clone(){return new au().copy(this)}}class Bn extends Mr{constructor(e){super(),this.isLineBasicMaterial=!0,this.type="LineBasicMaterial",this.color=new Ve(16777215),this.map=null,this.linewidth=1,this.linecap="round",this.linejoin="round",this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.linewidth=e.linewidth,this.linecap=e.linecap,this.linejoin=e.linejoin,this.fog=e.fog,this}}const uo=new F,ho=new F,yh=new At,ys=new sa,Na=new hs,al=new F,bh=new F;class Us extends Kt{constructor(e=new Bt,t=new Bn){super(),this.isLine=!0,this.type="Line",this.geometry=e,this.material=t,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),e.morphTargetInfluences!==void 0?this.morphTargetInfluences=e.morphTargetInfluences.slice():this.morphTargetInfluences=void 0,e.morphTargetDictionary!==void 0?this.morphTargetDictionary=Object.assign({},e.morphTargetDictionary):this.morphTargetDictionary=void 0,this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}computeLineDistances(){const e=this.geometry;if(e.index===null){const t=e.attributes.position,i=[0];for(let n=1,s=t.count;n<s;n++)uo.fromBufferAttribute(t,n-1),ho.fromBufferAttribute(t,n),i[n]=i[n-1],i[n]+=uo.distanceTo(ho);e.setAttribute("lineDistance",new kt(i,1))}else We("Line.computeLineDistances(): Computation only possible with non-indexed BufferGeometry.");return this}intersectsFrustum(e){return e.intersectsObject(this)}raycast(e,t){const i=this.geometry,n=this.matrixWorld,s=e.params.Line.threshold,a=i.drawRange;if(i.boundingSphere===null&&i.computeBoundingSphere(),Na.copy(i.boundingSphere),Na.applyMatrix4(n),Na.radius+=s,e.ray.intersectsSphere(Na)===!1)return;yh.copy(n).invert(),ys.copy(e.ray).applyMatrix4(yh);const o=s/((this.scale.x+this.scale.y+this.scale.z)/3),l=o*o,c=this.isLineSegments?2:1,u=i.index,h=i.attributes.position;if(u!==null){const f=Math.max(0,a.start),g=Math.min(u.count,a.start+a.count);for(let _=f,p=g-1;_<p;_+=c){const m=u.getX(_),x=u.getX(_+1),b=Ia(this,e,ys,l,m,x,_);b&&t.push(b)}if(this.isLineLoop){const _=u.getX(g-1),p=u.getX(f),m=Ia(this,e,ys,l,_,p,g-1);m&&t.push(m)}}else{const f=Math.max(0,a.start),g=Math.min(h.count,a.start+a.count);for(let _=f,p=g-1;_<p;_+=c){const m=Ia(this,e,ys,l,_,_+1,_);m&&t.push(m)}if(this.isLineLoop){const _=Ia(this,e,ys,l,g-1,f,g-1);_&&t.push(_)}}}updateMorphTargets(){const t=this.geometry.morphAttributes,i=Object.keys(t);if(i.length>0){const n=t[i[0]];if(n!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let s=0,a=n.length;s<a;s++){const o=n[s].name||String(s);this.morphTargetInfluences.push(0),this.morphTargetDictionary[o]=s}}}}}function Ia(r,e,t,i,n,s,a){const o=r.geometry.attributes.position;if(uo.fromBufferAttribute(o,n),ho.fromBufferAttribute(o,s),t.distanceSqToSegment(uo,ho,al,bh)>i)return;al.applyMatrix4(r.matrixWorld);const c=e.ray.origin.distanceTo(al);if(!(c<e.near||c>e.far))return{distance:c,point:bh.clone().applyMatrix4(r.matrixWorld),index:a,face:null,faceIndex:null,barycoord:null,object:r}}const Eh=new F,Th=new F;class fc extends Us{constructor(e,t){super(e,t),this.isLineSegments=!0,this.type="LineSegments"}computeLineDistances(){const e=this.geometry;if(e.index===null){const t=e.attributes.position,i=[];for(let n=0,s=t.count;n<s;n+=2)Eh.fromBufferAttribute(t,n),Th.fromBufferAttribute(t,n+1),i[n]=n===0?0:i[n-1],i[n+1]=i[n]+Eh.distanceTo(Th);e.setAttribute("lineDistance",new kt(i,1))}else We("LineSegments.computeLineDistances(): Computation only possible with non-indexed BufferGeometry.");return this}}class vg extends Mr{constructor(e){super(),this.isPointsMaterial=!0,this.type="PointsMaterial",this.color=new Ve(16777215),this.map=null,this.alphaMap=null,this.size=1,this.sizeAttenuation=!0,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.alphaMap=e.alphaMap,this.size=e.size,this.sizeAttenuation=e.sizeAttenuation,this.fog=e.fog,this}}const Ah=new At,pc=new sa,Ua=new hs,Oa=new F;class ol extends Kt{constructor(e=new Bt,t=new vg){super(),this.isPoints=!0,this.type="Points",this.geometry=e,this.material=t,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),e.morphTargetInfluences!==void 0?this.morphTargetInfluences=e.morphTargetInfluences.slice():this.morphTargetInfluences=void 0,e.morphTargetDictionary!==void 0?this.morphTargetDictionary=Object.assign({},e.morphTargetDictionary):this.morphTargetDictionary=void 0,this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}intersectsFrustum(e){return e.intersectsObject(this)}raycast(e,t){const i=this.geometry,n=this.matrixWorld,s=e.params.Points.threshold,a=i.drawRange;if(i.boundingSphere===null&&i.computeBoundingSphere(),Ua.copy(i.boundingSphere),Ua.applyMatrix4(n),Ua.radius+=s,e.ray.intersectsSphere(Ua)===!1)return;Ah.copy(n).invert(),pc.copy(e.ray).applyMatrix4(Ah);const o=s/((this.scale.x+this.scale.y+this.scale.z)/3),l=o*o,c=i.index,d=i.attributes.position;if(c!==null){const h=Math.max(0,a.start),f=Math.min(c.count,a.start+a.count);for(let g=h,_=f;g<_;g++){const p=c.getX(g);Oa.fromBufferAttribute(d,p),wh(Oa,p,l,n,e,t,this)}}else{const h=Math.max(0,a.start),f=Math.min(d.count,a.start+a.count);for(let g=h,_=f;g<_;g++)Oa.fromBufferAttribute(d,g),wh(Oa,g,l,n,e,t,this)}}updateMorphTargets(){const t=this.geometry.morphAttributes,i=Object.keys(t);if(i.length>0){const n=t[i[0]];if(n!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let s=0,a=n.length;s<a;s++){const o=n[s].name||String(s);this.morphTargetInfluences.push(0),this.morphTargetDictionary[o]=s}}}}}function wh(r,e,t,i,n,s,a){const o=pc.distanceSqToPoint(r);if(o<t){const l=new F;pc.closestPointToPoint(r,l),l.applyMatrix4(i);const c=n.ray.origin.distanceTo(l);if(c<n.near||c>n.far)return;s.push({distance:c,distanceToRay:Math.sqrt(o),point:l,index:e,face:null,faceIndex:null,barycoord:null,object:a})}}class Sf extends hi{constructor(e=[],t=$r,i,n,s,a,o,l,c,u){super(e,t,i,n,s,a,o,l,c,u),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(e){this.image=e}}class es extends hi{constructor(e,t,i=dn,n,s,a,o=ni,l=ni,c,u=Kn,d=1){if(u!==Kn&&u!==zn)throw new Error("THREE.DepthTexture: format must be either THREE.DepthFormat or THREE.DepthStencilFormat");const h={width:e,height:t,depth:d};super(h,n,s,a,o,l,u,i,c),this.isDepthTexture=!0,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(e){return super.copy(e),this.source=new nu(Object.assign({},e.image)),this.compareFunction=e.compareFunction,this}toJSON(e){const t=super.toJSON(e);return t.compareFunction=this.compareFunction,t}}class Mf extends es{constructor(e,t=dn,i=$r,n,s,a=ni,o=ni,l,c=Kn){const u={width:e,height:e,depth:1},d=[u,u,u,u,u,u];super(e,e,t,i,n,s,a,o,l,c),this.image=d,this.isCubeDepthTexture=!0,this.isCubeTexture=!0}get images(){return this.image}set images(e){this.image=e}}class yf extends hi{constructor(e=null){super(),this.sourceTexture=e,this.isExternalTexture=!0}copy(e){return super.copy(e),this.sourceTexture=e.sourceTexture,this}}class aa extends Bt{constructor(e=1,t=1,i=1,n=1,s=1,a=1){super(),this.type="BoxGeometry",this.parameters={width:e,height:t,depth:i,widthSegments:n,heightSegments:s,depthSegments:a};const o=this;n=Math.floor(n),s=Math.floor(s),a=Math.floor(a);const l=[],c=[],u=[],d=[];let h=0,f=0;g("z","y","x",-1,-1,i,t,e,a,s,0),g("z","y","x",1,-1,i,t,-e,a,s,1),g("x","z","y",1,1,e,i,t,n,a,2),g("x","z","y",1,-1,e,i,-t,n,a,3),g("x","y","z",1,-1,e,t,i,n,s,4),g("x","y","z",-1,-1,e,t,-i,n,s,5),this.setIndex(l),this.setAttribute("position",new kt(c,3)),this.setAttribute("normal",new kt(u,3)),this.setAttribute("uv",new kt(d,2));function g(_,p,m,x,b,S,E,A,v,M,R){const C=S/v,L=E/M,B=S/2,O=E/2,P=A/2,k=v+1,G=M+1;let z=0,ee=0;const W=new F;for(let Z=0;Z<G;Z++){const te=Z*L-O;for(let me=0;me<k;me++){const Pe=me*C-B;W[_]=Pe*x,W[p]=te*b,W[m]=P,c.push(W.x,W.y,W.z),W[_]=0,W[p]=0,W[m]=A>0?1:-1,u.push(W.x,W.y,W.z),d.push(me/v),d.push(1-Z/M),z+=1}}for(let Z=0;Z<M;Z++)for(let te=0;te<v;te++){const me=h+te+k*Z,Pe=h+te+k*(Z+1),q=h+(te+1)+k*(Z+1),ie=h+(te+1)+k*Z;l.push(me,Pe,ie),l.push(Pe,q,ie),ee+=6}o.addGroup(f,ee,R),f+=ee,h+=z}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new aa(e.width,e.height,e.depth,e.widthSegments,e.heightSegments,e.depthSegments)}}class Qn extends Bt{constructor(e=1,t=1,i=1,n=1){super(),this.type="PlaneGeometry",this.parameters={width:e,height:t,widthSegments:i,heightSegments:n};const s=e/2,a=t/2,o=Math.floor(i),l=Math.floor(n),c=o+1,u=l+1,d=e/o,h=t/l,f=[],g=[],_=[],p=[];for(let m=0;m<u;m++){const x=m*h-a;for(let b=0;b<c;b++){const S=b*d-s;g.push(S,-x,0),_.push(0,0,1),p.push(b/o),p.push(1-m/l)}}for(let m=0;m<l;m++)for(let x=0;x<o;x++){const b=x+c*m,S=x+c*(m+1),E=x+1+c*(m+1),A=x+1+c*m;f.push(b,S,A),f.push(S,E,A)}this.setIndex(f),this.setAttribute("position",new kt(g,3)),this.setAttribute("normal",new kt(_,3)),this.setAttribute("uv",new kt(p,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new Qn(e.width,e.height,e.widthSegments,e.heightSegments)}}class ou extends Bt{constructor(e=.5,t=1,i=32,n=1,s=0,a=Math.PI*2){super(),this.type="RingGeometry",this.parameters={innerRadius:e,outerRadius:t,thetaSegments:i,phiSegments:n,thetaStart:s,thetaLength:a},i=Math.max(3,i),n=Math.max(1,n);const o=[],l=[],c=[],u=[];let d=e;const h=(t-e)/n,f=new F,g=new ze;for(let _=0;_<=n;_++){for(let p=0;p<=i;p++){const m=s+p/i*a;f.x=d*Math.cos(m),f.y=d*Math.sin(m),l.push(f.x,f.y,f.z),c.push(0,0,1),g.x=(f.x/t+1)/2,g.y=(f.y/t+1)/2,u.push(g.x,g.y)}d+=h}for(let _=0;_<n;_++){const p=_*(i+1);for(let m=0;m<i;m++){const x=m+p,b=x,S=x+i+1,E=x+i+2,A=x+1;o.push(b,S,A),o.push(S,E,A)}}this.setIndex(o),this.setAttribute("position",new kt(l,3)),this.setAttribute("normal",new kt(c,3)),this.setAttribute("uv",new kt(u,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new ou(e.innerRadius,e.outerRadius,e.thetaSegments,e.phiSegments,e.thetaStart,e.thetaLength)}}class Vi extends Bt{constructor(e=1,t=32,i=16,n=0,s=Math.PI*2,a=0,o=Math.PI){super(),this.type="SphereGeometry",this.parameters={radius:e,widthSegments:t,heightSegments:i,phiStart:n,phiLength:s,thetaStart:a,thetaLength:o},t=Math.max(3,Math.floor(t)),i=Math.max(2,Math.floor(i));const l=Math.min(a+o,Math.PI);let c=0;const u=[],d=new F,h=new F,f=[],g=[],_=[],p=[];for(let m=0;m<=i;m++){const x=[],b=m/i,S=a+b*o,E=e*Math.cos(S),A=Math.sqrt(e*e-E*E);let v=0;m===0&&a===0?v=.5/t:m===i&&l===Math.PI&&(v=-.5/t);for(let M=0;M<=t;M++){const R=M/t,C=n+R*s;d.x=-A*Math.cos(C),d.y=E,d.z=A*Math.sin(C),g.push(d.x,d.y,d.z),h.copy(d).normalize(),_.push(h.x,h.y,h.z),p.push(R+v,1-b),x.push(c++)}u.push(x)}for(let m=0;m<i;m++)for(let x=0;x<t;x++){const b=u[m][x+1],S=u[m][x],E=u[m+1][x],A=u[m+1][x+1];(m!==0||a>0)&&f.push(b,S,A),(m!==i-1||l<Math.PI)&&f.push(S,E,A)}this.setIndex(f),this.setAttribute("position",new kt(g,3)),this.setAttribute("normal",new kt(_,3)),this.setAttribute("uv",new kt(p,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new Vi(e.radius,e.widthSegments,e.heightSegments,e.phiStart,e.phiLength,e.thetaStart,e.thetaLength)}}function ts(r){const e={};for(const t in r){e[t]={};for(const i in r[t]){const n=r[t][i];if(Rh(n))n.isRenderTargetTexture?(We("UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms()."),e[t][i]=null):e[t][i]=n.clone();else if(Array.isArray(n))if(Rh(n[0])){const s=[];for(let a=0,o=n.length;a<o;a++)s[a]=n[a].clone();e[t][i]=s}else e[t][i]=n.slice();else e[t][i]=n}}return e}function pi(r){const e={};for(let t=0;t<r.length;t++){const i=ts(r[t]);for(const n in i)e[n]=i[n]}return e}function Rh(r){return r&&(r.isColor||r.isMatrix3||r.isMatrix4||r.isVector2||r.isVector3||r.isVector4||r.isTexture||r.isQuaternion)}function xg(r){const e=[];for(let t=0;t<r.length;t++)e.push(r[t].clone());return e}function bf(r){const e=r.getRenderTarget();return e===null?r.outputColorSpace:e.isXRRenderTarget===!0?e.texture.colorSpace:lt.workingColorSpace}const Ys={clone:ts,merge:pi};var Sg=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,Mg=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`;class xt extends Mr{constructor(e){super(),this.isShaderMaterial=!0,this.type="ShaderMaterial",this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=Sg,this.fragmentShader=Mg,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={clipCullDistance:!1,multiDraw:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,e!==void 0&&this.setValues(e)}copy(e){return super.copy(e),this.fragmentShader=e.fragmentShader,this.vertexShader=e.vertexShader,this.uniforms=ts(e.uniforms),this.uniformsGroups=xg(e.uniformsGroups),this.defines=Object.assign({},e.defines),this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.fog=e.fog,this.lights=e.lights,this.clipping=e.clipping,this.extensions=Object.assign({},e.extensions),this.glslVersion=e.glslVersion,this.defaultAttributeValues=Object.assign({},e.defaultAttributeValues),this.index0AttributeName=e.index0AttributeName,this.uniformsNeedUpdate=e.uniformsNeedUpdate,this}toJSON(e){const t=super.toJSON(e);t.glslVersion=this.glslVersion,t.uniforms={};for(const n in this.uniforms){const a=this.uniforms[n].value;a&&a.isTexture?t.uniforms[n]={type:"t",value:a.toJSON(e).uuid}:a&&a.isColor?t.uniforms[n]={type:"c",value:a.getHex()}:a&&a.isVector2?t.uniforms[n]={type:"v2",value:a.toArray()}:a&&a.isVector3?t.uniforms[n]={type:"v3",value:a.toArray()}:a&&a.isVector4?t.uniforms[n]={type:"v4",value:a.toArray()}:a&&a.isMatrix3?t.uniforms[n]={type:"m3",value:a.toArray()}:a&&a.isMatrix4?t.uniforms[n]={type:"m4",value:a.toArray()}:t.uniforms[n]={value:a}}Object.keys(this.defines).length>0&&(t.defines=this.defines),t.vertexShader=this.vertexShader,t.fragmentShader=this.fragmentShader,t.lights=this.lights,t.clipping=this.clipping;const i={};for(const n in this.extensions)this.extensions[n]===!0&&(i[n]=!0);return Object.keys(i).length>0&&(t.extensions=i),t}fromJSON(e,t){if(super.fromJSON(e,t),e.uniforms!==void 0)for(const i in e.uniforms){const n=e.uniforms[i];switch(this.uniforms[i]={},n.type){case"t":this.uniforms[i].value=t[n.value]||null;break;case"c":this.uniforms[i].value=new Ve().setHex(n.value);break;case"v2":this.uniforms[i].value=new ze().fromArray(n.value);break;case"v3":this.uniforms[i].value=new F().fromArray(n.value);break;case"v4":this.uniforms[i].value=new Ht().fromArray(n.value);break;case"m3":this.uniforms[i].value=new Qe().fromArray(n.value);break;case"m4":this.uniforms[i].value=new At().fromArray(n.value);break;default:this.uniforms[i].value=n.value}}if(e.defines!==void 0&&(this.defines=e.defines),e.vertexShader!==void 0&&(this.vertexShader=e.vertexShader),e.fragmentShader!==void 0&&(this.fragmentShader=e.fragmentShader),e.glslVersion!==void 0&&(this.glslVersion=e.glslVersion),e.extensions!==void 0)for(const i in e.extensions)this.extensions[i]=e.extensions[i];return e.lights!==void 0&&(this.lights=e.lights),e.clipping!==void 0&&(this.clipping=e.clipping),this}}class Ef extends xt{constructor(e){super(e),this.isRawShaderMaterial=!0,this.type="RawShaderMaterial"}}class yg extends Mr{constructor(e){super(),this.isMeshStandardMaterial=!0,this.type="MeshStandardMaterial",this.defines={STANDARD:""},this.color=new Ve(16777215),this.roughness=1,this.metalness=0,this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new Ve(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=dc,this.normalScale=new ze(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.roughnessMap=null,this.metalnessMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new Jn,this.envMapIntensity=1,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.defines={STANDARD:""},this.color.copy(e.color),this.roughness=e.roughness,this.metalness=e.metalness,this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.emissive.copy(e.emissive),this.emissiveMap=e.emissiveMap,this.emissiveIntensity=e.emissiveIntensity,this.bumpMap=e.bumpMap,this.bumpScale=e.bumpScale,this.normalMap=e.normalMap,this.normalMapType=e.normalMapType,this.normalScale.copy(e.normalScale),this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.roughnessMap=e.roughnessMap,this.metalnessMap=e.metalnessMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.envMapIntensity=e.envMapIntensity,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.flatShading=e.flatShading,this.fog=e.fog,this}}class bg extends Mr{constructor(e){super(),this.isMeshDepthMaterial=!0,this.type="MeshDepthMaterial",this.depthPacking=x_,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(e)}copy(e){return super.copy(e),this.depthPacking=e.depthPacking,this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this}}class Eg extends Mr{constructor(e){super(),this.isMeshDistanceMaterial=!0,this.type="MeshDistanceMaterial",this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(e)}copy(e){return super.copy(e),this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this}}const ll={enabled:!1,files:{},add:function(r,e){this.enabled!==!1&&(Ch(r)||(this.files[r]=e))},get:function(r){if(this.enabled!==!1&&!Ch(r))return this.files[r]},remove:function(r){delete this.files[r]},clear:function(){this.files={}}};function Ch(r){try{const e=r.slice(r.indexOf(":")+1);return new URL(e).protocol==="blob:"}catch{return!1}}class Tg{constructor(e,t,i){const n=this;let s=!1,a=0,o=0,l;const c=[];this.onStart=void 0,this.onLoad=e,this.onProgress=t,this.onError=i,this._abortController=null,this.itemStart=function(u){o++,s===!1&&n.onStart!==void 0&&n.onStart(u,a,o),s=!0},this.itemEnd=function(u){a++,n.onProgress!==void 0&&n.onProgress(u,a,o),a===o&&(s=!1,n.onLoad!==void 0&&n.onLoad())},this.itemError=function(u){n.onError!==void 0&&n.onError(u)},this.resolveURL=function(u){return u=u.normalize("NFC"),l?l(u):u},this.setURLModifier=function(u){return l=u,this},this.addHandler=function(u,d){return c.push(u,d),this},this.removeHandler=function(u){const d=c.indexOf(u);return d!==-1&&c.splice(d,2),this},this.getHandler=function(u){for(let d=0,h=c.length;d<h;d+=2){const f=c[d],g=c[d+1];if(f.global&&(f.lastIndex=0),f.test(u))return g}return null},this.abort=function(){return this.abortController.abort(),this._abortController=null,this}}get abortController(){return this._abortController||(this._abortController=new AbortController),this._abortController}}const Ag=new Tg;class lu{constructor(e){this.manager=e!==void 0?e:Ag,this.crossOrigin="anonymous",this.withCredentials=!1,this.path="",this.resourcePath="",this.requestHeader={},this.priority="auto",this.cache="default",typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}load(){}loadAsync(e,t){const i=this;return new Promise(function(n,s){i.load(e,n,t,s)})}parse(){}setCrossOrigin(e){return this.crossOrigin=e,this}setWithCredentials(e){return this.withCredentials=e,this}setPath(e){return this.path=e,this}setResourcePath(e){return this.resourcePath=e,this}setRequestHeader(e){return this.requestHeader=e,this}setPriority(e){return this.priority=e,this}setCache(e){return this.cache=e,this}abort(){return this}}lu.DEFAULT_MATERIAL_NAME="__DEFAULT";const Nr=new WeakMap;class wg extends lu{constructor(e){super(e)}load(e,t,i,n){this.path!==void 0&&(e=this.path+e),e=this.manager.resolveURL(e);const s=this,a=ll.get(`image:${e}`);if(a!==void 0){if(a.complete===!0)s.manager.itemStart(e),setTimeout(function(){t&&t(a),s.manager.itemEnd(e)},0);else{let d=Nr.get(a);d===void 0&&(d=[],Nr.set(a,d)),d.push({onLoad:t,onError:n})}return a}const o=Ws("img");function l(){u(),t&&t(this);const d=Nr.get(this)||[];for(let h=0;h<d.length;h++){const f=d[h];f.onLoad&&f.onLoad(this)}Nr.delete(this),s.manager.itemEnd(e)}function c(d){u(),n&&n(d),ll.remove(`image:${e}`);const h=Nr.get(this)||[];for(let f=0;f<h.length;f++){const g=h[f];g.onError&&g.onError(d)}Nr.delete(this),s.manager.itemError(e),s.manager.itemEnd(e)}function u(){o.removeEventListener("load",l,!1),o.removeEventListener("error",c,!1)}return o.addEventListener("load",l,!1),o.addEventListener("error",c,!1),e.slice(0,5)!=="data:"&&this.crossOrigin!==void 0&&(o.crossOrigin=this.crossOrigin),ll.add(`image:${e}`,o),s.manager.itemStart(e),o.fetchPriority=this.priority,o.src=e,o}}class Ph extends lu{constructor(e){super(e)}load(e,t,i,n){const s=new hi,a=new wg(this.manager);return a.setPriority(this.priority),a.setCache(this.cache),a.setCrossOrigin(this.crossOrigin),a.setPath(this.path),a.load(e,function(o){s.image=o,s.needsUpdate=!0,t!==void 0&&t(s)},i,n),s}}class Tf extends Kt{static registerNode(e){this.prototype._lightNode=e}constructor(e,t=1){super(),this.isLight=!0,this.type="Light",this.color=new Ve(e),this.intensity=t}copy(e,t){return super.copy(e,t),this.color.copy(e.color),this.intensity=e.intensity,this}toJSON(e){const t=super.toJSON(e);return t.object.color=this.color.getHex(),t.object.intensity=this.intensity,t}}const cl=new At,Dh=new F,Lh=new F;class Rg{constructor(e){this.camera=e,this.intensity=1,this.bias=0,this.biasNode=null,this.normalBias=0,this.radius=1,this.blurSamples=8,this.mapSize=new ze(512,512),this.mapType=Li,this.map=null,this.mapPass=null,this.matrix=new At,this.autoUpdate=!0,this.needsUpdate=!1,this._frustum=new qs,this._frameExtents=new ze(1,1),this._viewportCount=1,this._viewports=[new Ht(0,0,1,1)]}getViewportCount(){return this._viewportCount}getCamera(){return this.camera}getFrustum(){return this._frustum}updateMatrices(e){const t=this.camera;Dh.setFromMatrixPosition(e.matrixWorld),t.position.copy(Dh),Lh.setFromMatrixPosition(e.target.matrixWorld),t.lookAt(Lh),t.updateMatrixWorld(),this._updateMatrix(t,this.matrix,this._frustum)}_updateMatrix(e,t,i,n){cl.multiplyMatrices(e.projectionMatrix,e.matrixWorldInverse),i.setFromProjectionMatrix(cl,e.coordinateSystem,e.reversedDepth);const s=this._frameExtents,a=n?n.z/s.x:1,o=n?n.w/s.y:1,l=n?n.x/s.x:0,c=n?n.y/s.y:0;e.coordinateSystem===Vs||e.reversedDepth?t.set(.5*a,0,0,.5*a+l,0,.5*o,0,.5*o+c,0,0,1,0,0,0,0,1):t.set(.5*a,0,0,.5*a+l,0,.5*o,0,.5*o+c,0,0,.5,.5,0,0,0,1),t.multiply(cl)}getViewport(e){return this._viewports[e]}getFrameExtents(){return this._frameExtents}dispose(){this.map&&this.map.dispose(),this.mapPass&&this.mapPass.dispose()}copy(e){return this.camera=e.camera.clone(),this.intensity=e.intensity,this.bias=e.bias,this.radius=e.radius,this.autoUpdate=e.autoUpdate,this.needsUpdate=e.needsUpdate,this.normalBias=e.normalBias,this.blurSamples=e.blurSamples,this.mapSize.copy(e.mapSize),this.mapType=e.mapType,this.biasNode=e.biasNode,this}clone(){return new this.constructor().copy(this)}toJSON(){const e={};return e.intensity=this.intensity,e.bias=this.bias,e.normalBias=this.normalBias,e.radius=this.radius,e.blurSamples=this.blurSamples,e.mapSize=this.mapSize.toArray(),e.mapType=this.mapType,e.camera=this.camera.toJSON(!1).object,delete e.camera.matrix,e}}const Fa=new F,Ba=new Zn,tn=new F;class Af extends Kt{constructor(){super(),this.isCamera=!0,this.type="Camera",this.matrixWorldInverse=new At,this.projectionMatrix=new At,this.projectionMatrixInverse=new At,this.coordinateSystem=en,this._reversedDepth=!1}get reversedDepth(){return this._reversedDepth}copy(e,t){return super.copy(e,t),this.matrixWorldInverse.copy(e.matrixWorldInverse),this.projectionMatrix.copy(e.projectionMatrix),this.projectionMatrixInverse.copy(e.projectionMatrixInverse),this.coordinateSystem=e.coordinateSystem,this}getWorldDirection(e){return super.getWorldDirection(e).negate()}updateMatrixWorld(e){super.updateMatrixWorld(e),this.matrixWorld.decompose(Fa,Ba,tn),tn.x===1&&tn.y===1&&tn.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose(Fa,Ba,tn.set(1,1,1)).invert()}updateWorldMatrix(e,t,i=!1){super.updateWorldMatrix(e,t,i),this.matrixWorld.decompose(Fa,Ba,tn),tn.x===1&&tn.y===1&&tn.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose(Fa,Ba,tn.set(1,1,1)).invert()}clone(){return new this.constructor().copy(this)}}const Fn=new F,Nh=new ze,Ih=new ze;class Wi extends Af{constructor(e=50,t=1,i=.1,n=2e3){super(),this.isPerspectiveCamera=!0,this.type="PerspectiveCamera",this.fov=e,this.zoom=1,this.near=i,this.far=n,this.focus=10,this.aspect=t,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.fov=e.fov,this.zoom=e.zoom,this.near=e.near,this.far=e.far,this.focus=e.focus,this.aspect=e.aspect,this.view=e.view===null?null:Object.assign({},e.view),this.filmGauge=e.filmGauge,this.filmOffset=e.filmOffset,this}setFocalLength(e){const t=.5*this.getFilmHeight()/e;this.fov=Xs*2*Math.atan(t),this.updateProjectionMatrix()}getFocalLength(){const e=Math.tan(Ns*.5*this.fov);return .5*this.getFilmHeight()/e}getEffectiveFOV(){return Xs*2*Math.atan(Math.tan(Ns*.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}getViewBounds(e,t,i){Fn.set(-1,-1,.5).applyMatrix4(this.projectionMatrixInverse),t.set(Fn.x,Fn.y).multiplyScalar(-e/Fn.z),Fn.set(1,1,.5).applyMatrix4(this.projectionMatrixInverse),i.set(Fn.x,Fn.y).multiplyScalar(-e/Fn.z)}getViewSize(e,t){return this.getViewBounds(e,Nh,Ih),t.subVectors(Ih,Nh)}setViewOffset(e,t,i,n,s,a){this.aspect=e/t,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=i,this.view.offsetY=n,this.view.width=s,this.view.height=a,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){const e=this.near;let t=e*Math.tan(Ns*.5*this.fov)/this.zoom,i=2*t,n=this.aspect*i,s=-.5*n;const a=this.view;if(this.view!==null&&this.view.enabled){const l=a.fullWidth,c=a.fullHeight;s+=a.offsetX*n/l,t-=a.offsetY*i/c,n*=a.width/l,i*=a.height/c}const o=this.filmOffset;o!==0&&(s+=e*o/this.getFilmWidth()),this.projectionMatrix.makePerspective(s,s+n,t,t-i,e,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){const t=super.toJSON(e);return t.object.fov=this.fov,t.object.zoom=this.zoom,t.object.near=this.near,t.object.far=this.far,t.object.focus=this.focus,t.object.aspect=this.aspect,this.view!==null&&(t.object.view=Object.assign({},this.view)),t.object.filmGauge=this.filmGauge,t.object.filmOffset=this.filmOffset,t}}class Cg extends Rg{constructor(){super(new Wi(90,1,.5,500)),this.isPointLightShadow=!0}}class Pg extends Tf{constructor(e,t,i=0,n=2){super(e,t),this.isPointLight=!0,this.type="PointLight",this.distance=i,this.decay=n,this.shadow=new Cg}get power(){return this.intensity*4*Math.PI}set power(e){this.intensity=e/(4*Math.PI)}dispose(){super.dispose(),this.shadow.dispose()}copy(e,t){return super.copy(e,t),this.distance=e.distance,this.decay=e.decay,this.shadow=e.shadow.clone(),this}toJSON(e){const t=super.toJSON(e);return t.object.distance=this.distance,t.object.decay=this.decay,t.object.shadow=this.shadow.toJSON(),t}}class wf extends Af{constructor(e=-1,t=1,i=1,n=-1,s=.1,a=2e3){super(),this.isOrthographicCamera=!0,this.type="OrthographicCamera",this.zoom=1,this.view=null,this.left=e,this.right=t,this.top=i,this.bottom=n,this.near=s,this.far=a,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.left=e.left,this.right=e.right,this.top=e.top,this.bottom=e.bottom,this.near=e.near,this.far=e.far,this.zoom=e.zoom,this.view=e.view===null?null:Object.assign({},e.view),this}setViewOffset(e,t,i,n,s,a){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=i,this.view.offsetY=n,this.view.width=s,this.view.height=a,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){const e=(this.right-this.left)/(2*this.zoom),t=(this.top-this.bottom)/(2*this.zoom),i=(this.right+this.left)/2,n=(this.top+this.bottom)/2;let s=i-e,a=i+e,o=n+t,l=n-t;if(this.view!==null&&this.view.enabled){const c=(this.right-this.left)/this.view.fullWidth/this.zoom,u=(this.top-this.bottom)/this.view.fullHeight/this.zoom;s+=c*this.view.offsetX,a=s+c*this.view.width,o-=u*this.view.offsetY,l=o-u*this.view.height}this.projectionMatrix.makeOrthographic(s,a,o,l,this.near,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){const t=super.toJSON(e);return t.object.zoom=this.zoom,t.object.left=this.left,t.object.right=this.right,t.object.top=this.top,t.object.bottom=this.bottom,t.object.near=this.near,t.object.far=this.far,this.view!==null&&(t.object.view=Object.assign({},this.view)),t}}class Dg extends Tf{constructor(e,t){super(e,t),this.isAmbientLight=!0,this.type="AmbientLight"}}const Ir=-90,Ur=1;class mc extends Kt{constructor(e,t,i){super(),this.type="CubeCamera",this.renderTarget=i,this.coordinateSystem=null,this.activeMipmapLevel=0;const n=new Wi(Ir,Ur,e,t);n.layers=this.layers,this.add(n);const s=new Wi(Ir,Ur,e,t);s.layers=this.layers,this.add(s);const a=new Wi(Ir,Ur,e,t);a.layers=this.layers,this.add(a);const o=new Wi(Ir,Ur,e,t);o.layers=this.layers,this.add(o);const l=new Wi(Ir,Ur,e,t);l.layers=this.layers,this.add(l);const c=new Wi(Ir,Ur,e,t);c.layers=this.layers,this.add(c)}updateCoordinateSystem(){const e=this.coordinateSystem,t=this.children.concat(),[i,n,s,a,o,l]=t;for(const c of t)this.remove(c);if(e===en)i.up.set(0,1,0),i.lookAt(1,0,0),n.up.set(0,1,0),n.lookAt(-1,0,0),s.up.set(0,0,-1),s.lookAt(0,1,0),a.up.set(0,0,1),a.lookAt(0,-1,0),o.up.set(0,1,0),o.lookAt(0,0,1),l.up.set(0,1,0),l.lookAt(0,0,-1);else if(e===Vs)i.up.set(0,-1,0),i.lookAt(-1,0,0),n.up.set(0,-1,0),n.lookAt(1,0,0),s.up.set(0,0,1),s.lookAt(0,1,0),a.up.set(0,0,-1),a.lookAt(0,-1,0),o.up.set(0,-1,0),o.lookAt(0,0,1),l.up.set(0,-1,0),l.lookAt(0,0,-1);else throw new Error("THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: "+e);for(const c of t)this.add(c),c.updateMatrixWorld()}update(e,t){this.parent===null&&this.updateMatrixWorld();const{renderTarget:i,activeMipmapLevel:n}=this;this.coordinateSystem!==e.coordinateSystem&&(this.coordinateSystem=e.coordinateSystem,this.updateCoordinateSystem());const[s,a,o,l,c,u]=this.children,d=e.getRenderTarget(),h=e.getActiveCubeFace(),f=e.getActiveMipmapLevel(),g=e.xr.enabled;e.xr.enabled=!1;const _=i.texture.mipmapsAutoUpdate;i.texture.mipmapsAutoUpdate=!1;let p=!1;e.isWebGLRenderer===!0?p=e.state.buffers.depth.getReversed():p=e.reversedDepthBuffer,e.setRenderTarget(i,0,n),p&&e.autoClear===!1&&e.clearDepth(),e.render(t,s),e.setRenderTarget(i,1,n),p&&e.autoClear===!1&&e.clearDepth(),e.render(t,a),e.setRenderTarget(i,2,n),p&&e.autoClear===!1&&e.clearDepth(),e.render(t,o),e.setRenderTarget(i,3,n),p&&e.autoClear===!1&&e.clearDepth(),e.render(t,l),e.setRenderTarget(i,4,n),p&&e.autoClear===!1&&e.clearDepth(),e.render(t,c),i.texture.mipmapsAutoUpdate=_,e.setRenderTarget(i,5,n),p&&e.autoClear===!1&&e.clearDepth(),e.render(t,u),e.setRenderTarget(d,h,f),e.xr.enabled=g,i.texture.needsPMREMUpdate=!0}}class Lg extends Wi{constructor(e=[]){super(),this.isArrayCamera=!0,this.isMultiViewCamera=!1,this.cameras=e,this.perCameraFrustumCulled=!1}}class Ng{constructor(){this._previousTime=0,this._currentTime=0,this._startTime=performance.now(),this._delta=0,this._elapsed=0,this._timescale=1,this._document=null,this._pageVisibilityHandler=null}connect(e){this._document=e,e.hidden!==void 0&&(this._pageVisibilityHandler=Ig.bind(this),e.addEventListener("visibilitychange",this._pageVisibilityHandler,!1))}disconnect(){this._pageVisibilityHandler!==null&&(this._document.removeEventListener("visibilitychange",this._pageVisibilityHandler),this._pageVisibilityHandler=null),this._document=null}getDelta(){return this._delta/1e3}getElapsed(){return this._elapsed/1e3}getTimescale(){return this._timescale}setTimescale(e){return this._timescale=e,this}reset(){return this._currentTime=performance.now()-this._startTime,this}dispose(){this.disconnect()}update(e){return this._pageVisibilityHandler!==null&&this._document.hidden===!0?this._delta=0:(this._previousTime=this._currentTime,this._currentTime=(e!==void 0?e:performance.now())-this._startTime,this._delta=(this._currentTime-this._previousTime)*this._timescale,this._elapsed+=this._delta),this}}function Ig(){this._document.hidden===!1&&this.reset()}const Uh=new At;class Ug{constructor(e,t,i=0,n=1/0){this.ray=new sa(e,t),this.near=i,this.far=n,this.camera=null,this.layers=new ru,this.params={Mesh:{},Line:{threshold:1},LOD:{},Points:{threshold:1},Sprite:{}}}set(e,t){this.ray.set(e,t)}setFromCamera(e,t){t.isPerspectiveCamera?(this.ray.origin.setFromMatrixPosition(t.matrixWorld),this.ray.direction.set(e.x,e.y,.5).unproject(t).sub(this.ray.origin).normalize(),this.camera=t):t.isOrthographicCamera?(this.ray.origin.set(e.x,e.y,t.projectionMatrix.elements[14]).unproject(t),this.ray.direction.set(0,0,-1).transformDirection(t.matrixWorld),this.camera=t):pt("Raycaster: Unsupported camera type: "+t.type)}setFromXRController(e){return Uh.identity().extractRotation(e.matrixWorld),this.ray.origin.setFromMatrixPosition(e.matrixWorld),this.ray.direction.set(0,0,-1).applyMatrix4(Uh),this}intersectObject(e,t=!0,i=[]){return _c(e,this,i,t),i.sort(Oh),i}intersectObjects(e,t=!0,i=[]){for(let n=0,s=e.length;n<s;n++)_c(e[n],this,i,t);return i.sort(Oh),i}}function Oh(r,e){return r.distance-e.distance}function _c(r,e,t,i){let n=!0;if(r.layers.test(e.layers)&&r.raycast(e,t)===!1&&(n=!1),n===!0&&i===!0){const s=r.children;for(let a=0,o=s.length;a<o;a++)_c(s[a],e,t,!0)}}class Fh{constructor(e=1,t=0,i=0){this.radius=e,this.phi=t,this.theta=i}set(e,t,i){return this.radius=e,this.phi=t,this.theta=i,this}copy(e){return this.radius=e.radius,this.phi=e.phi,this.theta=e.theta,this}makeSafe(){return this.phi=nt(this.phi,1e-6,Math.PI-1e-6),this}setFromVector3(e){return this.setFromCartesianCoords(e.x,e.y,e.z)}setFromCartesianCoords(e,t,i){return this.radius=Math.sqrt(e*e+t*t+i*i),this.radius===0?(this.theta=0,this.phi=0):(this.theta=Math.atan2(e,i),this.phi=Math.acos(nt(t/this.radius,-1,1))),this}clone(){return new this.constructor().copy(this)}}class Og extends fc{constructor(e=10,t=16,i=8,n=64,s=4473924,a=8947848){s=new Ve(s),a=new Ve(a);const o=[],l=[];if(t>1)for(let d=0;d<t;d++){const h=d/t*(Math.PI*2),f=Math.sin(h)*e,g=Math.cos(h)*e;o.push(0,0,0),o.push(f,0,g);const _=d&1?s:a;l.push(_.r,_.g,_.b),l.push(_.r,_.g,_.b)}for(let d=0;d<i;d++){const h=d&1?s:a,f=e-e/i*d;for(let g=0;g<n;g++){let _=g/n*(Math.PI*2),p=Math.sin(_)*f,m=Math.cos(_)*f;o.push(p,0,m),l.push(h.r,h.g,h.b),_=(g+1)/n*(Math.PI*2),p=Math.sin(_)*f,m=Math.cos(_)*f,o.push(p,0,m),l.push(h.r,h.g,h.b)}}const c=new Bt;c.setAttribute("position",new kt(o,3)),c.setAttribute("color",new kt(l,3));const u=new Bn({vertexColors:!0,toneMapped:!1});super(c,u),this.type="PolarGridHelper"}dispose(){super.dispose(),this.geometry.dispose(),this.material.dispose()}}class Fg extends tr{constructor(e,t=null){super(),this.object=e,this.domElement=t,this.enabled=!0,this.state=-1,this.keys={},this.mouseButtons={LEFT:null,MIDDLE:null,RIGHT:null},this.touches={ONE:null,TWO:null}}connect(e){this.domElement!==null&&this.disconnect(),this.domElement=e}disconnect(){}dispose(){}update(){}}function Bh(r,e,t,i){const n=Bg(i);switch(t){case sf:return r*e;case of:return r*e/n.components*n.byteLength;case $c:return r*e/n.components*n.byteLength;case Sr:return r*e*2/n.components*n.byteLength;case jc:return r*e*2/n.components*n.byteLength;case af:return r*e*3/n.components*n.byteLength;case un:return r*e*4/n.components*n.byteLength;case eu:return r*e*4/n.components*n.byteLength;case Ya:case Ka:return Math.floor((r+3)/4)*Math.floor((e+3)/4)*8;case Za:case Ja:return Math.floor((r+3)/4)*Math.floor((e+3)/4)*16;case Fl:case zl:return Math.max(r,16)*Math.max(e,8)/4;case Ol:case Bl:return Math.max(r,8)*Math.max(e,8)/2;case kl:case Gl:case Vl:case Wl:return Math.floor((r+3)/4)*Math.floor((e+3)/4)*8;case Hl:case ao:case Xl:return Math.floor((r+3)/4)*Math.floor((e+3)/4)*16;case ql:return Math.floor((r+3)/4)*Math.floor((e+3)/4)*16;case Yl:return Math.floor((r+4)/5)*Math.floor((e+3)/4)*16;case Kl:return Math.floor((r+4)/5)*Math.floor((e+4)/5)*16;case Zl:return Math.floor((r+5)/6)*Math.floor((e+4)/5)*16;case Jl:return Math.floor((r+5)/6)*Math.floor((e+5)/6)*16;case Ql:return Math.floor((r+7)/8)*Math.floor((e+4)/5)*16;case $l:return Math.floor((r+7)/8)*Math.floor((e+5)/6)*16;case jl:return Math.floor((r+7)/8)*Math.floor((e+7)/8)*16;case ec:return Math.floor((r+9)/10)*Math.floor((e+4)/5)*16;case tc:return Math.floor((r+9)/10)*Math.floor((e+5)/6)*16;case ic:return Math.floor((r+9)/10)*Math.floor((e+7)/8)*16;case nc:return Math.floor((r+9)/10)*Math.floor((e+9)/10)*16;case rc:return Math.floor((r+11)/12)*Math.floor((e+9)/10)*16;case sc:return Math.floor((r+11)/12)*Math.floor((e+11)/12)*16;case ac:case oc:case lc:return Math.ceil(r/4)*Math.ceil(e/4)*16;case cc:case uc:return Math.ceil(r/4)*Math.ceil(e/4)*8;case oo:case hc:return Math.ceil(r/4)*Math.ceil(e/4)*16}throw new Error(`Unable to determine texture byte length for ${t} format.`)}function Bg(r){switch(r){case Li:case ef:return{byteLength:1,components:1};case Hs:case tf:case vi:return{byteLength:2,components:1};case Jc:case Qc:return{byteLength:2,components:4};case dn:case Zc:case cn:return{byteLength:4,components:1};case nf:case rf:return{byteLength:4,components:3}}throw new Error(`THREE.TextureUtils: Unknown texture type ${r}.`)}typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register",{detail:{revision:Hc}}));typeof window<"u"&&(window.__THREE__?We("WARNING: Multiple instances of Three.js being imported."):window.__THREE__=Hc);/**
 * @license
 * Copyright 2010-2026 Three.js Authors
 * SPDX-License-Identifier: MIT
 */function Rf(){let r=null,e=!1,t=null,i=null;function n(s,a){i=r.requestAnimationFrame(n),t(s,a)}return{start:function(){e!==!0&&t!==null&&r!==null&&(i=r.requestAnimationFrame(n),e=!0)},stop:function(){r!==null&&r.cancelAnimationFrame(i),e=!1},setAnimationLoop:function(s){t=s},setContext:function(s){r=s}}}function zg(r){const e=new WeakMap;function t(o,l){const c=o.array,u=o.usage,d=c.byteLength,h=r.createBuffer();r.bindBuffer(l,h),r.bufferData(l,c,u),o.onUploadCallback();let f;if(c instanceof Float32Array)f=r.FLOAT;else if(typeof Float16Array<"u"&&c instanceof Float16Array)f=r.HALF_FLOAT;else if(c instanceof Uint16Array)o.isFloat16BufferAttribute?f=r.HALF_FLOAT:f=r.UNSIGNED_SHORT;else if(c instanceof Int16Array)f=r.SHORT;else if(c instanceof Uint32Array)f=r.UNSIGNED_INT;else if(c instanceof Int32Array)f=r.INT;else if(c instanceof Int8Array)f=r.BYTE;else if(c instanceof Uint8Array)f=r.UNSIGNED_BYTE;else if(c instanceof Uint8ClampedArray)f=r.UNSIGNED_BYTE;else throw new Error("THREE.WebGLAttributes: Unsupported buffer data format: "+c);return{buffer:h,type:f,bytesPerElement:c.BYTES_PER_ELEMENT,version:o.version,size:d}}function i(o,l,c){const u=l.array,d=l.updateRanges;if(r.bindBuffer(c,o),d.length===0)r.bufferSubData(c,0,u);else{d.sort((f,g)=>f.start-g.start);let h=0;for(let f=1;f<d.length;f++){const g=d[h],_=d[f];_.start<=g.start+g.count+1?g.count=Math.max(g.count,_.start+_.count-g.start):(++h,d[h]=_)}d.length=h+1;for(let f=0,g=d.length;f<g;f++){const _=d[f];r.bufferSubData(c,_.start*u.BYTES_PER_ELEMENT,u,_.start,_.count)}l.clearUpdateRanges()}l.onUploadCallback()}function n(o){return o.isInterleavedBufferAttribute&&(o=o.data),e.get(o)}function s(o){o.isInterleavedBufferAttribute&&(o=o.data);const l=e.get(o);l&&(r.deleteBuffer(l.buffer),e.delete(o))}function a(o,l){if(o.isInterleavedBufferAttribute&&(o=o.data),o.isGLBufferAttribute){const u=e.get(o);(!u||u.version<o.version)&&e.set(o,{buffer:o.buffer,type:o.type,bytesPerElement:o.elementSize,version:o.version});return}const c=e.get(o);if(c===void 0)e.set(o,t(o,l));else if(c.version<o.version){if(c.size!==o.array.byteLength)throw new Error("THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.");i(c.buffer,o,l),c.version=o.version}}return{get:n,remove:s,update:a}}var kg=`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,Gg=`#ifdef USE_ALPHAHASH
	const float ALPHA_HASH_SCALE = 0.05;
	float hash2D( vec2 value ) {
		return fract( 1.0e4 * sin( 17.0 * value.x + 0.1 * value.y ) * ( 0.1 + abs( sin( 13.0 * value.y + value.x ) ) ) );
	}
	float hash3D( vec3 value ) {
		return hash2D( vec2( hash2D( value.xy ), value.z ) );
	}
	float getAlphaHashThreshold( vec3 position ) {
		float maxDeriv = max(
			length( dFdx( position.xyz ) ),
			length( dFdy( position.xyz ) )
		);
		float pixScale = 1.0 / ( ALPHA_HASH_SCALE * maxDeriv );
		vec2 pixScales = vec2(
			exp2( floor( log2( pixScale ) ) ),
			exp2( ceil( log2( pixScale ) ) )
		);
		vec2 alpha = vec2(
			hash3D( floor( pixScales.x * position.xyz ) ),
			hash3D( floor( pixScales.y * position.xyz ) )
		);
		float lerpFactor = fract( log2( pixScale ) );
		float x = ( 1.0 - lerpFactor ) * alpha.x + lerpFactor * alpha.y;
		float a = min( lerpFactor, 1.0 - lerpFactor );
		vec3 cases = vec3(
			x * x / ( 2.0 * a * ( 1.0 - a ) ),
			( x - 0.5 * a ) / ( 1.0 - a ),
			1.0 - ( ( 1.0 - x ) * ( 1.0 - x ) / ( 2.0 * a * ( 1.0 - a ) ) )
		);
		float threshold = ( x < ( 1.0 - a ) )
			? ( ( x < a ) ? cases.x : cases.y )
			: cases.z;
		return clamp( threshold , 1.0e-6, 1.0 );
	}
#endif`,Hg=`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,Vg=`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,Wg=`#ifdef USE_ALPHATEST
	#ifdef ALPHA_TO_COVERAGE
	diffuseColor.a = smoothstep( alphaTest, alphaTest + fwidth( diffuseColor.a ), diffuseColor.a );
	if ( diffuseColor.a == 0.0 ) discard;
	#else
	if ( diffuseColor.a < alphaTest ) discard;
	#endif
#endif`,Xg=`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,qg=`#ifdef USE_AOMAP
	float ambientOcclusion = ( texture2D( aoMap, vAoMapUv ).r - 1.0 ) * aoMapIntensity + 1.0;
	reflectedLight.indirectDiffuse *= ambientOcclusion;
	#if defined( USE_CLEARCOAT ) 
		clearcoatSpecularIndirect *= ambientOcclusion;
	#endif
	#if defined( USE_SHEEN ) 
		sheenSpecularIndirect *= ambientOcclusion;
	#endif
	#if defined( USE_ENVMAP ) && defined( STANDARD )
		float dotNV = saturate( dot( geometryNormal, geometryViewDir ) );
		reflectedLight.indirectSpecular *= computeSpecularOcclusion( dotNV, ambientOcclusion, material.roughness );
	#endif
#endif`,Yg=`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,Kg=`#ifdef USE_BATCHING
	#if ! defined( GL_ANGLE_multi_draw )
	#define gl_DrawID _gl_DrawID
	uniform int _gl_DrawID;
	#endif
	uniform highp sampler2D batchingTexture;
	uniform highp usampler2D batchingIdTexture;
	mat4 getBatchingMatrix( const in float i ) {
		int size = textureSize( batchingTexture, 0 ).x;
		int j = int( i ) * 4;
		int x = j % size;
		int y = j / size;
		vec4 v1 = texelFetch( batchingTexture, ivec2( x, y ), 0 );
		vec4 v2 = texelFetch( batchingTexture, ivec2( x + 1, y ), 0 );
		vec4 v3 = texelFetch( batchingTexture, ivec2( x + 2, y ), 0 );
		vec4 v4 = texelFetch( batchingTexture, ivec2( x + 3, y ), 0 );
		return mat4( v1, v2, v3, v4 );
	}
	float getIndirectIndex( const in int i ) {
		int size = textureSize( batchingIdTexture, 0 ).x;
		int x = i % size;
		int y = i / size;
		return float( texelFetch( batchingIdTexture, ivec2( x, y ), 0 ).r );
	}
#endif
#ifdef USE_BATCHING_COLOR
	uniform sampler2D batchingColorTexture;
	vec4 getBatchingColor( const in float i ) {
		int size = textureSize( batchingColorTexture, 0 ).x;
		int j = int( i );
		int x = j % size;
		int y = j / size;
		return texelFetch( batchingColorTexture, ivec2( x, y ), 0 );
	}
#endif`,Zg=`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( getIndirectIndex( gl_DrawID ) );
#endif`,Jg=`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,Qg=`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,$g=`float G_BlinnPhong_Implicit( ) {
	return 0.25;
}
float D_BlinnPhong( const in float shininess, const in float dotNH ) {
	return RECIPROCAL_PI * ( shininess * 0.5 + 1.0 ) * pow( dotNH, shininess );
}
vec3 BRDF_BlinnPhong( const in vec3 lightDir, const in vec3 viewDir, const in vec3 normal, const in vec3 specularColor, const in float shininess ) {
	vec3 halfDir = normalize( lightDir + viewDir );
	float dotNH = saturate( dot( normal, halfDir ) );
	float dotVH = saturate( dot( viewDir, halfDir ) );
	vec3 F = F_Schlick( specularColor, 1.0, dotVH );
	float G = G_BlinnPhong_Implicit( );
	float D = D_BlinnPhong( shininess, dotNH );
	return F * ( G * D );
} // validated`,jg=`#ifdef USE_IRIDESCENCE
	const mat3 XYZ_TO_REC709 = mat3(
		 3.2404542, -0.9692660,  0.0556434,
		-1.5371385,  1.8760108, -0.2040259,
		-0.4985314,  0.0415560,  1.0572252
	);
	vec3 Fresnel0ToIor( vec3 fresnel0 ) {
		vec3 sqrtF0 = sqrt( fresnel0 );
		return ( vec3( 1.0 ) + sqrtF0 ) / ( vec3( 1.0 ) - sqrtF0 );
	}
	vec3 IorToFresnel0( vec3 transmittedIor, float incidentIor ) {
		return pow2( ( transmittedIor - vec3( incidentIor ) ) / ( transmittedIor + vec3( incidentIor ) ) );
	}
	float IorToFresnel0( float transmittedIor, float incidentIor ) {
		return pow2( ( transmittedIor - incidentIor ) / ( transmittedIor + incidentIor ));
	}
	vec3 evalSensitivity( float OPD, vec3 shift ) {
		float phase = 2.0 * PI * OPD * 1.0e-9;
		vec3 val = vec3( 5.4856e-13, 4.4201e-13, 5.2481e-13 );
		vec3 pos = vec3( 1.6810e+06, 1.7953e+06, 2.2084e+06 );
		vec3 var = vec3( 4.3278e+09, 9.3046e+09, 6.6121e+09 );
		vec3 xyz = val * sqrt( 2.0 * PI * var ) * cos( pos * phase + shift ) * exp( - pow2( phase ) * var );
		xyz.x += 9.7470e-14 * sqrt( 2.0 * PI * 4.5282e+09 ) * cos( 2.2399e+06 * phase + shift[ 0 ] ) * exp( - 4.5282e+09 * pow2( phase ) );
		xyz /= 1.0685e-7;
		vec3 rgb = XYZ_TO_REC709 * xyz;
		return rgb;
	}
	vec3 evalIridescence( float outsideIOR, float eta2, float cosTheta1, float thinFilmThickness, vec3 baseF0 ) {
		vec3 I;
		float iridescenceIOR = mix( outsideIOR, eta2, smoothstep( 0.0, 0.03, thinFilmThickness ) );
		float sinTheta2Sq = pow2( outsideIOR / iridescenceIOR ) * ( 1.0 - pow2( cosTheta1 ) );
		float cosTheta2Sq = 1.0 - sinTheta2Sq;
		if ( cosTheta2Sq < 0.0 ) {
			return vec3( 1.0 );
		}
		float cosTheta2 = sqrt( cosTheta2Sq );
		float R0 = IorToFresnel0( iridescenceIOR, outsideIOR );
		float R12 = F_Schlick( R0, 1.0, cosTheta1 );
		float T121 = 1.0 - R12;
		float phi12 = 0.0;
		if ( iridescenceIOR < outsideIOR ) phi12 = PI;
		float phi21 = PI - phi12;
		vec3 baseIOR = Fresnel0ToIor( clamp( baseF0, 0.0, 0.9999 ) );		vec3 R1 = IorToFresnel0( baseIOR, iridescenceIOR );
		vec3 R23 = F_Schlick( R1, 1.0, cosTheta2 );
		vec3 phi23 = vec3( 0.0 );
		if ( baseIOR[ 0 ] < iridescenceIOR ) phi23[ 0 ] = PI;
		if ( baseIOR[ 1 ] < iridescenceIOR ) phi23[ 1 ] = PI;
		if ( baseIOR[ 2 ] < iridescenceIOR ) phi23[ 2 ] = PI;
		float OPD = 2.0 * iridescenceIOR * thinFilmThickness * cosTheta2;
		vec3 phi = vec3( phi21 ) + phi23;
		vec3 R123 = clamp( R12 * R23, 1e-5, 0.9999 );
		vec3 r123 = sqrt( R123 );
		vec3 Rs = pow2( T121 ) * R23 / ( vec3( 1.0 ) - R123 );
		vec3 C0 = R12 + Rs;
		I = C0;
		vec3 Cm = Rs - T121;
		for ( int m = 1; m <= 2; ++ m ) {
			Cm *= r123;
			vec3 Sm = 2.0 * evalSensitivity( float( m ) * OPD, float( m ) * phi );
			I += Cm * Sm;
		}
		return max( I, vec3( 0.0 ) );
	}
#endif`,e0=`#ifdef USE_BUMPMAP
	uniform sampler2D bumpMap;
	uniform float bumpScale;
	vec2 dHdxy_fwd() {
		vec2 dSTdx = dFdx( vBumpMapUv );
		vec2 dSTdy = dFdy( vBumpMapUv );
		float Hll = bumpScale * texture2D( bumpMap, vBumpMapUv ).x;
		float dBx = bumpScale * texture2D( bumpMap, vBumpMapUv + dSTdx ).x - Hll;
		float dBy = bumpScale * texture2D( bumpMap, vBumpMapUv + dSTdy ).x - Hll;
		return vec2( dBx, dBy );
	}
	vec3 perturbNormalArb( vec3 surf_pos, vec3 surf_norm, vec2 dHdxy, float faceDirection ) {
		vec3 vSigmaX = normalize( dFdx( surf_pos.xyz ) );
		vec3 vSigmaY = normalize( dFdy( surf_pos.xyz ) );
		vec3 vN = surf_norm;
		vec3 R1 = cross( vSigmaY, vN );
		vec3 R2 = cross( vN, vSigmaX );
		float fDet = dot( vSigmaX, R1 ) * faceDirection;
		vec3 vGrad = sign( fDet ) * ( dHdxy.x * R1 + dHdxy.y * R2 );
		return normalize( abs( fDet ) * surf_norm - vGrad );
	}
#endif`,t0=`#if NUM_CLIPPING_PLANES > 0
	vec4 plane;
	#ifdef ALPHA_TO_COVERAGE
		float distanceToPlane, distanceGradient;
		float clipOpacity = 1.0;
		#pragma unroll_loop_start
		for ( int i = 0; i < UNION_CLIPPING_PLANES; i ++ ) {
			plane = clippingPlanes[ i ];
			distanceToPlane = - dot( vClipPosition, plane.xyz ) + plane.w;
			distanceGradient = fwidth( distanceToPlane ) / 2.0;
			clipOpacity *= smoothstep( - distanceGradient, distanceGradient, distanceToPlane );
			if ( clipOpacity == 0.0 ) discard;
		}
		#pragma unroll_loop_end
		#if UNION_CLIPPING_PLANES < NUM_CLIPPING_PLANES
			float unionClipOpacity = 1.0;
			#pragma unroll_loop_start
			for ( int i = UNION_CLIPPING_PLANES; i < NUM_CLIPPING_PLANES; i ++ ) {
				plane = clippingPlanes[ i ];
				distanceToPlane = - dot( vClipPosition, plane.xyz ) + plane.w;
				distanceGradient = fwidth( distanceToPlane ) / 2.0;
				unionClipOpacity *= 1.0 - smoothstep( - distanceGradient, distanceGradient, distanceToPlane );
			}
			#pragma unroll_loop_end
			clipOpacity *= 1.0 - unionClipOpacity;
		#endif
		diffuseColor.a *= clipOpacity;
		if ( diffuseColor.a == 0.0 ) discard;
	#else
		#pragma unroll_loop_start
		for ( int i = 0; i < UNION_CLIPPING_PLANES; i ++ ) {
			plane = clippingPlanes[ i ];
			if ( dot( vClipPosition, plane.xyz ) > plane.w ) discard;
		}
		#pragma unroll_loop_end
		#if UNION_CLIPPING_PLANES < NUM_CLIPPING_PLANES
			bool clipped = true;
			#pragma unroll_loop_start
			for ( int i = UNION_CLIPPING_PLANES; i < NUM_CLIPPING_PLANES; i ++ ) {
				plane = clippingPlanes[ i ];
				clipped = ( dot( vClipPosition, plane.xyz ) > plane.w ) && clipped;
			}
			#pragma unroll_loop_end
			if ( clipped ) discard;
		#endif
	#endif
#endif`,i0=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,n0=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,r0=`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,s0=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#endif`,a0=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#endif`,o0=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	varying vec4 vColor;
#endif`,l0=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	vColor = vec4( 1.0 );
#endif
#ifdef USE_COLOR_ALPHA
	vColor *= color;
#elif defined( USE_COLOR )
	vColor.rgb *= color;
#endif
#ifdef USE_INSTANCING_COLOR
	vColor.rgb *= instanceColor.rgb;
#endif
#ifdef USE_BATCHING_COLOR
	vColor *= getBatchingColor( getIndirectIndex( gl_DrawID ) );
#endif`,c0=`#define PI 3.141592653589793
#define PI2 6.283185307179586
#define PI_HALF 1.5707963267948966
#define RECIPROCAL_PI 0.3183098861837907
#define RECIPROCAL_PI2 0.15915494309189535
#define EPSILON 1e-6
#ifndef saturate
#define saturate( a ) clamp( a, 0.0, 1.0 )
#endif
#define whiteComplement( a ) ( 1.0 - saturate( a ) )
float pow2( const in float x ) { return x*x; }
vec3 pow2( const in vec3 x ) { return x*x; }
float pow3( const in float x ) { return x*x*x; }
float pow4( const in float x ) { float x2 = x*x; return x2*x2; }
float max3( const in vec3 v ) { return max( max( v.x, v.y ), v.z ); }
float average( const in vec3 v ) { return dot( v, vec3( 0.3333333 ) ); }
highp float rand( const in vec2 uv ) {
	const highp float a = 12.9898, b = 78.233, c = 43758.5453;
	highp float dt = dot( uv.xy, vec2( a,b ) ), sn = mod( dt, PI );
	return fract( sin( sn ) * c );
}
#ifdef HIGH_PRECISION
	float precisionSafeLength( vec3 v ) { return length( v ); }
#else
	float precisionSafeLength( vec3 v ) {
		float maxComponent = max3( abs( v ) );
		return length( v / maxComponent ) * maxComponent;
	}
#endif
struct IncidentLight {
	vec3 color;
	vec3 direction;
	bool visible;
};
struct ReflectedLight {
	vec3 directDiffuse;
	vec3 directSpecular;
	vec3 indirectDiffuse;
	vec3 indirectSpecular;
};
#ifdef USE_ALPHAHASH
	varying vec3 vPosition;
#endif
vec3 transformDirection( in vec3 dir, in mat4 matrix ) {
	return normalize( ( matrix * vec4( dir, 0.0 ) ).xyz );
}
#define inverseTransformDirection transformDirectionByInverseViewMatrix
vec3 transformNormalByInverseViewMatrix( in vec3 normal, in mat4 viewMatrix ) {
	return normalize( ( vec4( normal, 0.0 ) * viewMatrix ).xyz );
}
vec3 transformDirectionByInverseViewMatrix( in vec3 dir, in mat4 viewMatrix ) {
	return normalize( ( vec4( dir, 0.0 ) * viewMatrix ).xyz );
}
bool isPerspectiveMatrix( mat4 m ) {
	return m[ 2 ][ 3 ] == - 1.0;
}
vec2 equirectUv( in vec3 dir ) {
	float u = atan( dir.z, dir.x ) * RECIPROCAL_PI2 + 0.5;
	float v = asin( clamp( dir.y, - 1.0, 1.0 ) ) * RECIPROCAL_PI + 0.5;
	return vec2( u, v );
}
vec3 BRDF_Lambert( const in vec3 diffuseColor ) {
	return RECIPROCAL_PI * diffuseColor;
}
vec3 F_Schlick( const in vec3 f0, const in float f90, const in float dotVH ) {
	float fresnel = exp2( ( - 5.55473 * dotVH - 6.98316 ) * dotVH );
	return f0 * ( 1.0 - fresnel ) + ( f90 * fresnel );
}
float F_Schlick( const in float f0, const in float f90, const in float dotVH ) {
	float fresnel = exp2( ( - 5.55473 * dotVH - 6.98316 ) * dotVH );
	return f0 * ( 1.0 - fresnel ) + ( f90 * fresnel );
} // validated`,u0=`vec3 transformedNormal = objectNormal;
#ifdef USE_TANGENT
	vec3 transformedTangent = objectTangent;
#endif
#ifdef USE_BATCHING
	mat3 bm = mat3( batchingMatrix );
	transformedNormal /= vec3( dot( bm[ 0 ], bm[ 0 ] ), dot( bm[ 1 ], bm[ 1 ] ), dot( bm[ 2 ], bm[ 2 ] ) );
	transformedNormal = bm * transformedNormal;
	#ifdef USE_TANGENT
		transformedTangent = bm * transformedTangent;
	#endif
#endif
#ifdef USE_INSTANCING
	mat3 im = mat3( instanceMatrix );
	transformedNormal /= vec3( dot( im[ 0 ], im[ 0 ] ), dot( im[ 1 ], im[ 1 ] ), dot( im[ 2 ], im[ 2 ] ) );
	transformedNormal = im * transformedNormal;
	#ifdef USE_TANGENT
		transformedTangent = im * transformedTangent;
	#endif
#endif
transformedNormal = normalMatrix * transformedNormal;
#ifdef FLIP_SIDED
	transformedNormal = - transformedNormal;
#endif
#ifdef USE_TANGENT
	transformedTangent = ( modelViewMatrix * vec4( transformedTangent, 0.0 ) ).xyz;
#endif`,h0=`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,d0=`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,f0=`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	#ifdef DECODE_VIDEO_TEXTURE_EMISSIVE
		emissiveColor = sRGBTransferEOTF( emissiveColor );
	#endif
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,p0=`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,m0="gl_FragColor = linearToOutputTexel( gl_FragColor );",_0=`vec4 LinearTransferOETF( in vec4 value ) {
	return value;
}
vec4 sRGBTransferEOTF( in vec4 value ) {
	return vec4( mix( pow( value.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), value.rgb * 0.0773993808, vec3( lessThanEqual( value.rgb, vec3( 0.04045 ) ) ) ), value.a );
}
vec4 sRGBTransferOETF( in vec4 value ) {
	return vec4( mix( pow( value.rgb, vec3( 0.41666 ) ) * 1.055 - vec3( 0.055 ), value.rgb * 12.92, vec3( lessThanEqual( value.rgb, vec3( 0.0031308 ) ) ) ), value.a );
}`,g0=`#ifdef USE_ENVMAP
	#ifdef ENV_WORLDPOS
		vec3 cameraToFrag;
		if ( isOrthographic ) {
			cameraToFrag = normalize( vec3( - viewMatrix[ 0 ][ 2 ], - viewMatrix[ 1 ][ 2 ], - viewMatrix[ 2 ][ 2 ] ) );
		} else {
			cameraToFrag = normalize( vWorldPosition - cameraPosition );
		}
		vec3 worldNormal = transformNormalByInverseViewMatrix( normal, viewMatrix );
		#ifdef ENVMAP_MODE_REFLECTION
			vec3 reflectVec = reflect( cameraToFrag, worldNormal );
		#else
			vec3 reflectVec = refract( cameraToFrag, worldNormal, refractionRatio );
		#endif
	#else
		vec3 reflectVec = vReflect;
	#endif
	#ifdef ENVMAP_TYPE_CUBE
		vec4 envColor = textureCube( envMap, envMapRotation * reflectVec );
		#ifdef ENVMAP_BLENDING_MULTIPLY
			outgoingLight = mix( outgoingLight, outgoingLight * envColor.xyz, specularStrength * reflectivity );
		#elif defined( ENVMAP_BLENDING_MIX )
			outgoingLight = mix( outgoingLight, envColor.xyz, specularStrength * reflectivity );
		#elif defined( ENVMAP_BLENDING_ADD )
			outgoingLight += envColor.xyz * specularStrength * reflectivity;
		#endif
	#endif
#endif`,v0=`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform mat3 envMapRotation;
	uniform samplerCube envMap;
	#ifdef ENVMAP_TYPE_PMREM
		float roughnessToMip( const in float roughness ) {
			float r = clamp( roughness, 0.0, 1.0 );
			return ENVMAP_MAX_LOD * r * ( 2.0 - r );
		}
	#endif
#endif`,x0=`#ifdef USE_ENVMAP
	uniform float reflectivity;
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		varying vec3 vWorldPosition;
		uniform float refractionRatio;
	#else
		varying vec3 vReflect;
	#endif
#endif`,S0=`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,M0=`#ifdef USE_ENVMAP
	#ifdef ENV_WORLDPOS
		vWorldPosition = worldPosition.xyz;
	#else
		vec3 cameraToVertex;
		if ( isOrthographic ) {
			cameraToVertex = normalize( vec3( - viewMatrix[ 0 ][ 2 ], - viewMatrix[ 1 ][ 2 ], - viewMatrix[ 2 ][ 2 ] ) );
		} else {
			cameraToVertex = normalize( worldPosition.xyz - cameraPosition );
		}
		vec3 worldNormal = transformNormalByInverseViewMatrix( transformedNormal, viewMatrix );
		#ifdef ENVMAP_MODE_REFLECTION
			vReflect = reflect( cameraToVertex, worldNormal );
		#else
			vReflect = refract( cameraToVertex, worldNormal, refractionRatio );
		#endif
	#endif
#endif`,y0=`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,b0=`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,E0=`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,T0=`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,A0=`#ifdef USE_GRADIENTMAP
	uniform sampler2D gradientMap;
#endif
vec3 getGradientIrradiance( vec3 normal, vec3 lightDirection ) {
	float dotNL = dot( normal, lightDirection );
	vec2 coord = vec2( dotNL * 0.5 + 0.5, 0.0 );
	#ifdef USE_GRADIENTMAP
		return vec3( texture2D( gradientMap, coord ).r );
	#else
		vec2 fw = fwidth( coord ) * 0.5;
		return mix( vec3( 0.7 ), vec3( 1.0 ), smoothstep( 0.7 - fw.x, 0.7 + fw.x, coord.x ) );
	#endif
}`,w0=`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,R0=`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,C0=`varying vec3 vViewPosition;
struct LambertMaterial {
	vec3 diffuseColor;
	float specularStrength;
};
void RE_Direct_Lambert( const in IncidentLight directLight, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in LambertMaterial material, inout ReflectedLight reflectedLight ) {
	float dotNL = saturate( dot( geometryNormal, directLight.direction ) );
	vec3 irradiance = dotNL * directLight.color;
	reflectedLight.directDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
void RE_IndirectDiffuse_Lambert( const in vec3 irradiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in LambertMaterial material, inout ReflectedLight reflectedLight ) {
	reflectedLight.indirectDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
#define RE_Direct				RE_Direct_Lambert
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,P0=`uniform bool receiveShadow;
uniform vec3 ambientLightColor;
#if defined( USE_LIGHT_PROBES )
	uniform vec3 lightProbe[ 9 ];
#endif
vec3 shGetIrradianceAt( in vec3 normal, in vec3 shCoefficients[ 9 ] ) {
	float x = normal.x, y = normal.y, z = normal.z;
	vec3 result = shCoefficients[ 0 ] * 0.886227;
	result += shCoefficients[ 1 ] * 2.0 * 0.511664 * y;
	result += shCoefficients[ 2 ] * 2.0 * 0.511664 * z;
	result += shCoefficients[ 3 ] * 2.0 * 0.511664 * x;
	result += shCoefficients[ 4 ] * 2.0 * 0.429043 * x * y;
	result += shCoefficients[ 5 ] * 2.0 * 0.429043 * y * z;
	result += shCoefficients[ 6 ] * ( 0.743125 * z * z - 0.247708 );
	result += shCoefficients[ 7 ] * 2.0 * 0.429043 * x * z;
	result += shCoefficients[ 8 ] * 0.429043 * ( x * x - y * y );
	return result;
}
vec3 getLightProbeIrradiance( const in vec3 lightProbe[ 9 ], const in vec3 normal ) {
	vec3 worldNormal = transformNormalByInverseViewMatrix( normal, viewMatrix );
	vec3 irradiance = shGetIrradianceAt( worldNormal, lightProbe );
	return irradiance;
}
vec3 getAmbientLightIrradiance( const in vec3 ambientLightColor ) {
	vec3 irradiance = ambientLightColor;
	return irradiance;
}
float getDistanceAttenuation( const in float lightDistance, const in float cutoffDistance, const in float decayExponent ) {
	float distanceFalloff = 1.0 / max( pow( lightDistance, decayExponent ), 0.01 );
	if ( cutoffDistance > 0.0 ) {
		distanceFalloff *= pow2( saturate( 1.0 - pow4( lightDistance / cutoffDistance ) ) );
	}
	return distanceFalloff;
}
float getSpotAttenuation( const in float coneCosine, const in float penumbraCosine, const in float angleCosine ) {
	return smoothstep( coneCosine, penumbraCosine, angleCosine );
}
#if NUM_SUN_LIGHTS > 0
	struct SunLight {
		vec3 direction;
		vec3 color;
	};
	uniform SunLight sunLights[ NUM_SUN_LIGHTS ];
	void getSunLightInfo( const in SunLight sunLight, out IncidentLight light ) {
		light.color = sunLight.color;
		light.direction = sunLight.direction;
		light.visible = true;
	}
#endif
#if NUM_DIR_LIGHTS > 0
	struct DirectionalLight {
		vec3 direction;
		vec3 color;
	};
	uniform DirectionalLight directionalLights[ NUM_DIR_LIGHTS ];
	void getDirectionalLightInfo( const in DirectionalLight directionalLight, out IncidentLight light ) {
		light.color = directionalLight.color;
		light.direction = directionalLight.direction;
		light.visible = true;
	}
#endif
#if NUM_POINT_LIGHTS > 0
	struct PointLight {
		vec3 position;
		vec3 color;
		float distance;
		float decay;
	};
	uniform PointLight pointLights[ NUM_POINT_LIGHTS ];
	void getPointLightInfo( const in PointLight pointLight, const in vec3 geometryPosition, out IncidentLight light ) {
		vec3 lVector = pointLight.position - geometryPosition;
		light.direction = normalize( lVector );
		float lightDistance = length( lVector );
		light.color = pointLight.color;
		light.color *= getDistanceAttenuation( lightDistance, pointLight.distance, pointLight.decay );
		light.visible = ( light.color != vec3( 0.0 ) );
	}
#endif
#if NUM_SPOT_LIGHTS > 0
	struct SpotLight {
		vec3 position;
		vec3 direction;
		vec3 color;
		float distance;
		float decay;
		float coneCos;
		float penumbraCos;
	};
	uniform SpotLight spotLights[ NUM_SPOT_LIGHTS ];
	void getSpotLightInfo( const in SpotLight spotLight, const in vec3 geometryPosition, out IncidentLight light ) {
		vec3 lVector = spotLight.position - geometryPosition;
		light.direction = normalize( lVector );
		float angleCos = dot( light.direction, spotLight.direction );
		float spotAttenuation = getSpotAttenuation( spotLight.coneCos, spotLight.penumbraCos, angleCos );
		if ( spotAttenuation > 0.0 ) {
			float lightDistance = length( lVector );
			light.color = spotLight.color * spotAttenuation;
			light.color *= getDistanceAttenuation( lightDistance, spotLight.distance, spotLight.decay );
			light.visible = ( light.color != vec3( 0.0 ) );
		} else {
			light.color = vec3( 0.0 );
			light.visible = false;
		}
	}
#endif
#if NUM_RECT_AREA_LIGHTS > 0
	struct RectAreaLight {
		vec3 color;
		vec3 position;
		vec3 halfWidth;
		vec3 halfHeight;
	};
	uniform sampler2D ltc_1;	uniform sampler2D ltc_2;
	uniform RectAreaLight rectAreaLights[ NUM_RECT_AREA_LIGHTS ];
#endif
#if NUM_HEMI_LIGHTS > 0
	struct HemisphereLight {
		vec3 direction;
		vec3 skyColor;
		vec3 groundColor;
	};
	uniform HemisphereLight hemisphereLights[ NUM_HEMI_LIGHTS ];
	vec3 getHemisphereLightIrradiance( const in HemisphereLight hemiLight, const in vec3 normal ) {
		float dotNL = dot( normal, hemiLight.direction );
		float hemiDiffuseWeight = 0.5 * dotNL + 0.5;
		vec3 irradiance = mix( hemiLight.groundColor, hemiLight.skyColor, hemiDiffuseWeight );
		return irradiance;
	}
#endif
#include <lightprobes_pars_fragment>`,D0=`#ifdef USE_ENVMAP
	vec3 getIBLIrradiance( const in vec3 normal ) {
		#ifdef ENVMAP_TYPE_PMREM
			vec3 worldNormal = transformNormalByInverseViewMatrix( normal, viewMatrix );
			vec4 envMapColor = textureLod( envMap, envMapRotation * worldNormal, ENVMAP_MAX_LOD );
			return PI * envMapColor.rgb * envMapIntensity;
		#else
			return vec3( 0.0 );
		#endif
	}
	vec3 getIBLRadiance( const in vec3 viewDir, const in vec3 normal, const in float roughness ) {
		#ifdef ENVMAP_TYPE_PMREM
			vec3 reflectVec = reflect( - viewDir, normal );
			reflectVec = normalize( mix( reflectVec, normal, pow4( roughness ) ) );
			reflectVec = transformDirectionByInverseViewMatrix( reflectVec, viewMatrix );
			vec4 envMapColor = textureLod( envMap, envMapRotation * reflectVec, roughnessToMip( roughness ) );
			return envMapColor.rgb * envMapIntensity;
		#else
			return vec3( 0.0 );
		#endif
	}
	#ifdef USE_RETROREFLECTION
		vec3 getIBLRetroRadiance( const in vec3 viewDir, const in vec3 normal, const in float roughness ) {
			#ifdef ENVMAP_TYPE_PMREM
				vec3 retroVec = normalize( mix( viewDir, normal, pow4( roughness ) ) );
				retroVec = transformDirectionByInverseViewMatrix( retroVec, viewMatrix );
				vec4 envMapColor = textureLod( envMap, envMapRotation * retroVec, roughnessToMip( roughness ) );
				return envMapColor.rgb * envMapIntensity;
			#else
				return vec3( 0.0 );
			#endif
		}
	#endif
	#ifdef USE_ANISOTROPY
		vec3 getIBLAnisotropyRadiance( const in vec3 viewDir, const in vec3 normal, const in float roughness, const in vec3 bitangent, const in float anisotropy ) {
			#ifdef ENVMAP_TYPE_PMREM
				vec3 bentNormal = cross( bitangent, viewDir );
				bentNormal = normalize( cross( bentNormal, bitangent ) );
				bentNormal = normalize( mix( bentNormal, normal, pow2( pow2( 1.0 - anisotropy * ( 1.0 - roughness ) ) ) ) );
				return getIBLRadiance( viewDir, bentNormal, roughness );
			#else
				return vec3( 0.0 );
			#endif
		}
		#ifdef USE_RETROREFLECTION
			vec3 getIBLAnisotropyRetroRadiance( const in vec3 viewDir, const in vec3 normal, const in float roughness, const in vec3 bitangent, const in float anisotropy ) {
				#ifdef ENVMAP_TYPE_PMREM
					vec3 bentNormal = cross( bitangent, viewDir );
					bentNormal = normalize( cross( bentNormal, bitangent ) );
					bentNormal = normalize( mix( bentNormal, normal, pow2( pow2( 1.0 - anisotropy * ( 1.0 - roughness ) ) ) ) );
					return getIBLRetroRadiance( viewDir, bentNormal, roughness );
				#else
					return vec3( 0.0 );
				#endif
			}
		#endif
	#endif
#endif`,L0=`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,N0=`varying vec3 vViewPosition;
struct ToonMaterial {
	vec3 diffuseColor;
};
void RE_Direct_Toon( const in IncidentLight directLight, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in ToonMaterial material, inout ReflectedLight reflectedLight ) {
	vec3 irradiance = getGradientIrradiance( geometryNormal, directLight.direction ) * directLight.color;
	reflectedLight.directDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
void RE_IndirectDiffuse_Toon( const in vec3 irradiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in ToonMaterial material, inout ReflectedLight reflectedLight ) {
	reflectedLight.indirectDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
#define RE_Direct				RE_Direct_Toon
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,I0=`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,U0=`varying vec3 vViewPosition;
struct BlinnPhongMaterial {
	vec3 diffuseColor;
	vec3 specularColor;
	float specularShininess;
	float specularStrength;
};
void RE_Direct_BlinnPhong( const in IncidentLight directLight, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in BlinnPhongMaterial material, inout ReflectedLight reflectedLight ) {
	float dotNL = saturate( dot( geometryNormal, directLight.direction ) );
	vec3 irradiance = dotNL * directLight.color;
	reflectedLight.directDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
	reflectedLight.directSpecular += irradiance * BRDF_BlinnPhong( directLight.direction, geometryViewDir, geometryNormal, material.specularColor, material.specularShininess ) * material.specularStrength;
}
void RE_IndirectDiffuse_BlinnPhong( const in vec3 irradiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in BlinnPhongMaterial material, inout ReflectedLight reflectedLight ) {
	reflectedLight.indirectDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
#define RE_Direct				RE_Direct_BlinnPhong
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,O0=`PhysicalMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.diffuseContribution = diffuseColor.rgb * ( 1.0 - metalnessFactor );
material.metalness = metalnessFactor;
vec3 dxy = max( abs( dFdx( nonPerturbedNormal ) ), abs( dFdy( nonPerturbedNormal ) ) );
float geometryRoughness = max( max( dxy.x, dxy.y ), dxy.z );
material.roughness = max( roughnessFactor, 0.045 );
material.roughness += geometryRoughness;
material.roughness = min( material.roughness, 1.0 );
#ifdef USE_DIFFUSE_ROUGHNESS
	float diffuseRoughnessFactor = diffuseRoughness;
	#ifdef USE_DIFFUSE_ROUGHNESSMAP
		diffuseRoughnessFactor *= texture2D( diffuseRoughnessMap, vDiffuseRoughnessMapUv ).r;
	#endif
	material.diffuseRoughness = saturate( diffuseRoughnessFactor );
#endif
#ifdef IOR
	material.ior = ior;
	#ifdef USE_SPECULAR
		float specularIntensityFactor = specularIntensity;
		vec3 specularColorFactor = specularColor;
		#ifdef USE_SPECULAR_COLORMAP
			specularColorFactor *= texture2D( specularColorMap, vSpecularColorMapUv ).rgb;
		#endif
		#ifdef USE_SPECULAR_INTENSITYMAP
			specularIntensityFactor *= texture2D( specularIntensityMap, vSpecularIntensityMapUv ).a;
		#endif
		material.specularF90 = mix( specularIntensityFactor, 1.0, metalnessFactor );
	#else
		float specularIntensityFactor = 1.0;
		vec3 specularColorFactor = vec3( 1.0 );
		material.specularF90 = 1.0;
	#endif
	material.specularColor = min( pow2( ( material.ior - 1.0 ) / ( material.ior + 1.0 ) ) * specularColorFactor, vec3( 1.0 ) ) * specularIntensityFactor;
	material.specularColorBlended = mix( material.specularColor, diffuseColor.rgb, metalnessFactor );
#else
	material.specularColor = vec3( 0.04 );
	material.specularColorBlended = mix( material.specularColor, diffuseColor.rgb, metalnessFactor );
	material.specularF90 = 1.0;
#endif
#ifdef USE_CLEARCOAT
	material.clearcoat = clearcoat;
	material.clearcoatRoughness = clearcoatRoughness;
	material.clearcoatF0 = vec3( 0.04 );
	material.clearcoatF90 = 1.0;
	#ifdef USE_CLEARCOATMAP
		material.clearcoat *= texture2D( clearcoatMap, vClearcoatMapUv ).x;
	#endif
	#ifdef USE_CLEARCOAT_ROUGHNESSMAP
		material.clearcoatRoughness *= texture2D( clearcoatRoughnessMap, vClearcoatRoughnessMapUv ).y;
	#endif
	material.clearcoat = saturate( material.clearcoat );	material.clearcoatRoughness = max( material.clearcoatRoughness, 0.045 );
	material.clearcoatRoughness += geometryRoughness;
	material.clearcoatRoughness = min( material.clearcoatRoughness, 1.0 );
#endif
#ifdef USE_DISPERSION
	material.dispersion = dispersion;
#endif
#ifdef USE_RETROREFLECTION
	material.retroreflectivity = retroreflectivity;
#endif
#ifdef USE_IRIDESCENCE
	material.iridescence = iridescence;
	material.iridescenceIOR = iridescenceIOR;
	#ifdef USE_IRIDESCENCEMAP
		material.iridescence *= texture2D( iridescenceMap, vIridescenceMapUv ).r;
	#endif
	#ifdef USE_IRIDESCENCE_THICKNESSMAP
		material.iridescenceThickness = (iridescenceThicknessMaximum - iridescenceThicknessMinimum) * texture2D( iridescenceThicknessMap, vIridescenceThicknessMapUv ).g + iridescenceThicknessMinimum;
	#else
		material.iridescenceThickness = iridescenceThicknessMaximum;
	#endif
#endif
#ifdef USE_SHEEN
	material.sheenColor = sheenColor;
	#ifdef USE_SHEEN_COLORMAP
		material.sheenColor *= texture2D( sheenColorMap, vSheenColorMapUv ).rgb;
	#endif
	material.sheenRoughness = clamp( sheenRoughness, 0.0001, 1.0 );
	#ifdef USE_SHEEN_ROUGHNESSMAP
		material.sheenRoughness *= texture2D( sheenRoughnessMap, vSheenRoughnessMapUv ).a;
	#endif
#endif
#ifdef USE_ANISOTROPY
	#ifdef USE_ANISOTROPYMAP
		mat2 anisotropyMat = mat2( anisotropyVector.x, anisotropyVector.y, - anisotropyVector.y, anisotropyVector.x );
		vec3 anisotropyPolar = texture2D( anisotropyMap, vAnisotropyMapUv ).rgb;
		vec2 anisotropyV = anisotropyMat * normalize( 2.0 * anisotropyPolar.rg - vec2( 1.0 ) ) * anisotropyPolar.b;
	#else
		vec2 anisotropyV = anisotropyVector;
	#endif
	material.anisotropy = length( anisotropyV );
	if( material.anisotropy == 0.0 ) {
		anisotropyV = vec2( 1.0, 0.0 );
	} else {
		anisotropyV /= material.anisotropy;
		material.anisotropy = saturate( material.anisotropy );
	}
	material.alphaT = mix( pow2( material.roughness ), 1.0, pow2( material.anisotropy ) );
	material.anisotropyT = tbn[ 0 ] * anisotropyV.x + tbn[ 1 ] * anisotropyV.y;
	material.anisotropyB = tbn[ 1 ] * anisotropyV.x - tbn[ 0 ] * anisotropyV.y;
#endif`,F0=`uniform sampler2D dfgLUT;
struct PhysicalMaterial {
	vec3 diffuseColor;
	vec3 diffuseContribution;
	vec3 specularColor;
	vec3 specularColorBlended;
	float roughness;
	float metalness;
	float specularF90;
	float dispersion;
	vec2 dfg;
	vec3 multiScatteringCompensation;
	#ifdef USE_DIFFUSE_ROUGHNESS
		float diffuseRoughness;
	#endif
	#ifdef USE_RETROREFLECTION
		float retroreflectivity;
	#endif
	#ifdef USE_CLEARCOAT
		float clearcoat;
		float clearcoatRoughness;
		vec3 clearcoatF0;
		float clearcoatF90;
	#endif
	#ifdef USE_IRIDESCENCE
		float iridescence;
		float iridescenceIOR;
		float iridescenceThickness;
		vec3 iridescenceFresnel;
		vec3 iridescenceF0Dielectric;
		vec3 iridescenceF0Metallic;
	#endif
	#ifdef USE_SHEEN
		vec3 sheenColor;
		float sheenRoughness;
	#endif
	#ifdef IOR
		float ior;
	#endif
	#ifdef USE_TRANSMISSION
		float transmission;
		float transmissionAlpha;
		float thickness;
		float attenuationDistance;
		vec3 attenuationColor;
	#endif
	#ifdef USE_ANISOTROPY
		float anisotropy;
		float alphaT;
		vec3 anisotropyT;
		vec3 anisotropyB;
	#endif
};
vec3 clearcoatSpecularDirect = vec3( 0.0 );
vec3 clearcoatSpecularIndirect = vec3( 0.0 );
vec3 sheenSpecularDirect = vec3( 0.0 );
vec3 sheenSpecularIndirect = vec3(0.0 );
vec3 Schlick_to_F0( const in vec3 f, const in float f90, const in float dotVH ) {
    float x = clamp( 1.0 - dotVH, 0.0, 1.0 );
    float x2 = x * x;
    float x5 = clamp( x * x2 * x2, 0.0, 0.9999 );
    return ( f - vec3( f90 ) * x5 ) / ( 1.0 - x5 );
}
#ifdef USE_DIFFUSE_ROUGHNESS
	const float EON_EPSILON = 1e-7;
	float FON_DirectionalAlbedo( const in float mu, const in float roughness, const in float A ) {
		float muComp = 1.0 - mu;
		float gOverPi = muComp * ( 0.0571085289 + muComp * ( 0.491881867 + muComp * ( - 0.332181442 + muComp * 0.0714429953 ) ) );
		return A * ( 1.0 + roughness * gOverPi );
	}
	vec3 BRDF_EON( const in vec3 lightDir, const in vec3 viewDir, const in vec3 normal, const in vec3 diffuseColor, const in float roughness ) {
		vec3 rho = saturate( diffuseColor );
		if ( roughness <= EON_EPSILON ) return BRDF_Lambert( rho );
		float dotNL = saturate( dot( normal, lightDir ) );
		float dotNV = saturate( dot( normal, viewDir ) );
		float s = dot( lightDir, viewDir ) - dotNL * dotNV;
		float sOverT = ( s > 0.0 ) ? s / max( max( dotNL, dotNV ), EON_EPSILON ) : s;
		float A = 1.0 / ( 1.0 + ( 0.5 - 2.0 / ( 3.0 * PI ) ) * roughness );
		vec3 singleScatter = rho * RECIPROCAL_PI * A * ( 1.0 + roughness * sOverT );
		float averageAlbedo = A * ( 1.0 + ( 2.0 / 3.0 - 28.0 / ( 15.0 * PI ) ) * roughness );
		float albedoV = FON_DirectionalAlbedo( dotNV, roughness, A );
		float albedoL = FON_DirectionalAlbedo( dotNL, roughness, A );
		vec3 rhoMultiScatter = rho * rho * averageAlbedo / max( vec3( EON_EPSILON ), vec3( 1.0 ) - rho * ( 1.0 - averageAlbedo ) );
		vec3 multiScatter = rhoMultiScatter * RECIPROCAL_PI
			* max( EON_EPSILON, 1.0 - albedoV )
			* max( EON_EPSILON, 1.0 - albedoL )
			/ max( EON_EPSILON, 1.0 - averageAlbedo );
		return singleScatter + multiScatter;
	}
	vec3 EON_DirectionalAlbedo( const in vec3 diffuseColor, const in float roughness, const in float dotNV ) {
		vec3 rho = saturate( diffuseColor );
		if ( roughness <= EON_EPSILON ) return rho;
		float A = 1.0 / ( 1.0 + ( 0.5 - 2.0 / ( 3.0 * PI ) ) * roughness );
		float directionalAlbedo = FON_DirectionalAlbedo( dotNV, roughness, A );
		float averageAlbedo = A * ( 1.0 + ( 2.0 / 3.0 - 28.0 / ( 15.0 * PI ) ) * roughness );
		vec3 rhoMultiScatter = rho * rho * averageAlbedo / max( vec3( EON_EPSILON ), vec3( 1.0 ) - rho * ( 1.0 - averageAlbedo ) );
		return rho * directionalAlbedo + rhoMultiScatter * ( 1.0 - directionalAlbedo );
	}
#endif
float V_GGX_SmithCorrelated( const in float alpha, const in float dotNL, const in float dotNV ) {
	float a2 = pow2( alpha );
	float gv = dotNL * sqrt( a2 + ( 1.0 - a2 ) * pow2( dotNV ) );
	float gl = dotNV * sqrt( a2 + ( 1.0 - a2 ) * pow2( dotNL ) );
	return 0.5 / max( gv + gl, EPSILON );
}
float D_GGX( const in float alpha, const in float dotNH ) {
	float a2 = pow2( alpha );
	float denom = pow2( dotNH ) * ( a2 - 1.0 ) + 1.0;
	return RECIPROCAL_PI * a2 / pow2( denom );
}
#ifdef USE_ANISOTROPY
	float V_GGX_SmithCorrelated_Anisotropic( const in float alphaT, const in float alphaB, const in float dotTV, const in float dotBV, const in float dotTL, const in float dotBL, const in float dotNV, const in float dotNL ) {
		float gv = dotNL * length( vec3( alphaT * dotTV, alphaB * dotBV, dotNV ) );
		float gl = dotNV * length( vec3( alphaT * dotTL, alphaB * dotBL, dotNL ) );
		return 0.5 / max( gv + gl, EPSILON );
	}
	float D_GGX_Anisotropic( const in float alphaT, const in float alphaB, const in float dotNH, const in float dotTH, const in float dotBH ) {
		float a2 = alphaT * alphaB;
		highp vec3 v = vec3( alphaB * dotTH, alphaT * dotBH, a2 * dotNH );
		highp float v2 = dot( v, v );
		float w2 = a2 / v2;
		return RECIPROCAL_PI * a2 * pow2 ( w2 );
	}
#endif
#ifdef USE_CLEARCOAT
	vec3 BRDF_GGX_Clearcoat( const in vec3 lightDir, const in vec3 viewDir, const in vec3 normal, const in PhysicalMaterial material) {
		vec3 f0 = material.clearcoatF0;
		float f90 = material.clearcoatF90;
		float roughness = max( material.clearcoatRoughness, 0.045 );
		float alpha = pow2( roughness );
		vec3 halfDir = normalize( lightDir + viewDir );
		float dotNL = saturate( dot( normal, lightDir ) );
		float dotNV = saturate( dot( normal, viewDir ) );
		float dotNH = saturate( dot( normal, halfDir ) );
		float dotVH = saturate( dot( viewDir, halfDir ) );
		vec3 F = F_Schlick( f0, f90, dotVH );
		float V = V_GGX_SmithCorrelated( alpha, dotNL, dotNV );
		float D = D_GGX( alpha, dotNH );
		return F * ( V * D );
	}
#endif
vec3 BRDF_GGX( const in vec3 lightDir, const in vec3 viewDir, const in vec3 normal, const in PhysicalMaterial material ) {
	vec3 f0 = material.specularColorBlended;
	float f90 = material.specularF90;
	float roughness = max( material.roughness, 0.045 );
	float alpha = pow2( roughness );
	vec3 halfDir = normalize( lightDir + viewDir );
	float dotNL = saturate( dot( normal, lightDir ) );
	float dotNV = saturate( dot( normal, viewDir ) );
	float dotNH = saturate( dot( normal, halfDir ) );
	float dotVH = saturate( dot( viewDir, halfDir ) );
	vec3 F = F_Schlick( f0, f90, dotVH );
	#ifdef USE_IRIDESCENCE
		F = mix( F, material.iridescenceFresnel, material.iridescence );
	#endif
	#ifdef USE_ANISOTROPY
		float dotTL = dot( material.anisotropyT, lightDir );
		float dotTV = dot( material.anisotropyT, viewDir );
		float dotTH = dot( material.anisotropyT, halfDir );
		float dotBL = dot( material.anisotropyB, lightDir );
		float dotBV = dot( material.anisotropyB, viewDir );
		float dotBH = dot( material.anisotropyB, halfDir );
		float alphaT = max( material.alphaT, alpha );
		float V = V_GGX_SmithCorrelated_Anisotropic( alphaT, alpha, dotTV, dotBV, dotTL, dotBL, dotNV, dotNL );
		float D = D_GGX_Anisotropic( alphaT, alpha, dotNH, dotTH, dotBH );
	#else
		float V = V_GGX_SmithCorrelated( alpha, dotNL, dotNV );
		float D = D_GGX( alpha, dotNH );
	#endif
	return F * ( V * D );
}
vec2 LTC_Uv( const in vec3 N, const in vec3 V, const in float roughness ) {
	const float LUT_SIZE = 64.0;
	const float LUT_SCALE = ( LUT_SIZE - 1.0 ) / LUT_SIZE;
	const float LUT_BIAS = 0.5 / LUT_SIZE;
	float dotNV = saturate( dot( N, V ) );
	vec2 uv = vec2( roughness, sqrt( 1.0 - dotNV ) );
	uv = uv * LUT_SCALE + LUT_BIAS;
	return uv;
}
float LTC_ClippedSphereFormFactor( const in vec3 f ) {
	float l = length( f );
	return max( ( l * l + f.z ) / ( l + 1.0 ), 0.0 );
}
vec3 LTC_EdgeVectorFormFactor( const in vec3 v1, const in vec3 v2 ) {
	float x = dot( v1, v2 );
	float y = abs( x );
	float a = 0.8543985 + ( 0.4965155 + 0.0145206 * y ) * y;
	float b = 3.4175940 + ( 4.1616724 + y ) * y;
	float v = a / b;
	float theta_sintheta = ( x > 0.0 ) ? v : 0.5 * inversesqrt( max( 1.0 - x * x, 1e-7 ) ) - v;
	return cross( v1, v2 ) * theta_sintheta;
}
vec3 LTC_Evaluate( const in vec3 N, const in vec3 V, const in vec3 P, const in mat3 mInv, const in vec3 rectCoords[ 4 ] ) {
	vec3 v1 = rectCoords[ 1 ] - rectCoords[ 0 ];
	vec3 v2 = rectCoords[ 3 ] - rectCoords[ 0 ];
	vec3 lightNormal = cross( v1, v2 );
	if( dot( lightNormal, P - rectCoords[ 0 ] ) < 0.0 ) return vec3( 0.0 );
	vec3 T1, T2;
	T1 = normalize( V - N * dot( V, N ) );
	T2 = - cross( N, T1 );
	mat3 mat = mInv * transpose( mat3( T1, T2, N ) );
	vec3 coords[ 4 ];
	coords[ 0 ] = mat * ( rectCoords[ 0 ] - P );
	coords[ 1 ] = mat * ( rectCoords[ 1 ] - P );
	coords[ 2 ] = mat * ( rectCoords[ 2 ] - P );
	coords[ 3 ] = mat * ( rectCoords[ 3 ] - P );
	coords[ 0 ] = normalize( coords[ 0 ] );
	coords[ 1 ] = normalize( coords[ 1 ] );
	coords[ 2 ] = normalize( coords[ 2 ] );
	coords[ 3 ] = normalize( coords[ 3 ] );
	vec3 vectorFormFactor = vec3( 0.0 );
	vectorFormFactor += LTC_EdgeVectorFormFactor( coords[ 0 ], coords[ 1 ] );
	vectorFormFactor += LTC_EdgeVectorFormFactor( coords[ 1 ], coords[ 2 ] );
	vectorFormFactor += LTC_EdgeVectorFormFactor( coords[ 2 ], coords[ 3 ] );
	vectorFormFactor += LTC_EdgeVectorFormFactor( coords[ 3 ], coords[ 0 ] );
	float result = LTC_ClippedSphereFormFactor( vectorFormFactor );
	return vec3( result );
}
#if defined( USE_SHEEN )
float D_Charlie( float roughness, float dotNH ) {
	float alpha = pow2( roughness );
	float invAlpha = 1.0 / alpha;
	float cos2h = dotNH * dotNH;
	float sin2h = max( 1.0 - cos2h, 0.0078125 );
	return ( 2.0 + invAlpha ) * pow( sin2h, invAlpha * 0.5 ) / ( 2.0 * PI );
}
float V_Neubelt( float dotNV, float dotNL ) {
	return saturate( 1.0 / ( 4.0 * ( dotNL + dotNV - dotNL * dotNV ) ) );
}
vec3 BRDF_Sheen( const in vec3 lightDir, const in vec3 viewDir, const in vec3 normal, vec3 sheenColor, const in float sheenRoughness ) {
	vec3 halfDir = normalize( lightDir + viewDir );
	float dotNL = saturate( dot( normal, lightDir ) );
	float dotNV = saturate( dot( normal, viewDir ) );
	float dotNH = saturate( dot( normal, halfDir ) );
	float D = D_Charlie( sheenRoughness, dotNH );
	float V = V_Neubelt( dotNV, dotNL );
	return sheenColor * ( D * V );
}
#endif
float IBLSheenBRDF( const in vec3 normal, const in vec3 viewDir, const in float roughness ) {
	float dotNV = saturate( dot( normal, viewDir ) );
	float r2 = roughness * roughness;
	float rInv = 1.0 / ( roughness + 0.1 );
	float a = -1.9362 + 1.0678 * roughness + 0.4573 * r2 - 0.8469 * rInv;
	float b = -0.6014 + 0.5538 * roughness - 0.4670 * r2 - 0.1255 * rInv;
	float DG = exp( a * dotNV + b );
	return saturate( DG );
}
vec3 EnvironmentBRDF( const in vec3 normal, const in vec3 viewDir, const in vec3 specularColor, const in float specularF90, const in float roughness ) {
	float dotNV = saturate( dot( normal, viewDir ) );
	vec2 fab = texture2D( dfgLUT, vec2( roughness, dotNV ) ).rg;
	return specularColor * fab.x + specularF90 * fab.y;
}
#ifdef USE_IRIDESCENCE
void computeMultiscatteringIridescence( const in vec2 fab, const in vec3 specularColor, const in float specularF90, const in float iridescence, const in vec3 iridescenceF0, inout vec3 singleScatter, inout vec3 multiScatter ) {
#else
void computeMultiscattering( const in vec2 fab, const in vec3 specularColor, const in float specularF90, inout vec3 singleScatter, inout vec3 multiScatter ) {
#endif
	#ifdef USE_IRIDESCENCE
		vec3 Fr = mix( specularColor, iridescenceF0, iridescence );
	#else
		vec3 Fr = specularColor;
	#endif
	vec3 FssEss = Fr * fab.x + specularF90 * fab.y;
	float Ess = fab.x + fab.y;
	float Ems = 1.0 - Ess;
	vec3 Favg = Fr + ( 1.0 - Fr ) * 0.047619;	vec3 Fms = FssEss * Favg / ( 1.0 - Ems * Favg );
	singleScatter += FssEss;
	multiScatter += Fms * Ems;
}
#if NUM_RECT_AREA_LIGHTS > 0
	void RE_Direct_RectArea_Physical( const in RectAreaLight rectAreaLight, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in PhysicalMaterial material, inout ReflectedLight reflectedLight ) {
		vec3 normal = geometryNormal;
		vec3 viewDir = geometryViewDir;
		vec3 position = geometryPosition;
		vec3 lightPos = rectAreaLight.position;
		vec3 halfWidth = rectAreaLight.halfWidth;
		vec3 halfHeight = rectAreaLight.halfHeight;
		vec3 lightColor = rectAreaLight.color;
		float roughness = material.roughness;
		vec3 rectCoords[ 4 ];
		rectCoords[ 0 ] = lightPos + halfWidth - halfHeight;		rectCoords[ 1 ] = lightPos - halfWidth - halfHeight;
		rectCoords[ 2 ] = lightPos - halfWidth + halfHeight;
		rectCoords[ 3 ] = lightPos + halfWidth + halfHeight;
		vec2 uv = LTC_Uv( normal, viewDir, roughness );
		vec4 t1 = texture2D( ltc_1, uv );
		vec4 t2 = texture2D( ltc_2, uv );
		mat3 mInv = mat3(
			vec3( t1.x, 0, t1.y ),
			vec3(    0, 1,    0 ),
			vec3( t1.z, 0, t1.w )
		);
		vec3 fresnel = ( material.specularColorBlended * t2.x + ( material.specularF90 - material.specularColorBlended ) * t2.y );
		reflectedLight.directSpecular += lightColor * fresnel * LTC_Evaluate( normal, viewDir, position, mInv, rectCoords );
		reflectedLight.directDiffuse += lightColor * material.diffuseContribution * LTC_Evaluate( normal, viewDir, position, mat3( 1.0 ), rectCoords );
		#ifdef USE_CLEARCOAT
			vec3 Ncc = geometryClearcoatNormal;
			vec2 uvClearcoat = LTC_Uv( Ncc, viewDir, material.clearcoatRoughness );
			vec4 t1Clearcoat = texture2D( ltc_1, uvClearcoat );
			vec4 t2Clearcoat = texture2D( ltc_2, uvClearcoat );
			mat3 mInvClearcoat = mat3(
				vec3( t1Clearcoat.x, 0, t1Clearcoat.y ),
				vec3(             0, 1,             0 ),
				vec3( t1Clearcoat.z, 0, t1Clearcoat.w )
			);
			vec3 fresnelClearcoat = material.clearcoatF0 * t2Clearcoat.x + ( material.clearcoatF90 - material.clearcoatF0 ) * t2Clearcoat.y;
			clearcoatSpecularDirect += lightColor * fresnelClearcoat * LTC_Evaluate( Ncc, viewDir, position, mInvClearcoat, rectCoords );
		#endif
	}
#endif
void RE_Direct_Physical( const in IncidentLight directLight, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in PhysicalMaterial material, inout ReflectedLight reflectedLight ) {
	float dotNL = saturate( dot( geometryNormal, directLight.direction ) );
	vec3 irradiance = dotNL * directLight.color;
	#ifdef USE_CLEARCOAT
		float dotNLcc = saturate( dot( geometryClearcoatNormal, directLight.direction ) );
		vec3 ccIrradiance = dotNLcc * directLight.color;
		clearcoatSpecularDirect += ccIrradiance * BRDF_GGX_Clearcoat( directLight.direction, geometryViewDir, geometryClearcoatNormal, material );
	#endif
	#ifdef USE_SHEEN
 
 		sheenSpecularDirect += irradiance * BRDF_Sheen( directLight.direction, geometryViewDir, geometryNormal, material.sheenColor, material.sheenRoughness );
 
 		float sheenAlbedoV = IBLSheenBRDF( geometryNormal, geometryViewDir, material.sheenRoughness );
 		float sheenAlbedoL = IBLSheenBRDF( geometryNormal, directLight.direction, material.sheenRoughness );
 
 		float sheenEnergyComp = 1.0 - max3( material.sheenColor ) * max( sheenAlbedoV, sheenAlbedoL );
 
 		irradiance *= sheenEnergyComp;
 
 	#endif
	vec3 specularBRDF = BRDF_GGX( directLight.direction, geometryViewDir, geometryNormal, material );
	#ifdef USE_RETROREFLECTION
		vec3 retroViewDir = reflect( - geometryViewDir, geometryNormal );
		vec3 retroSpecularBRDF = BRDF_GGX( directLight.direction, retroViewDir, geometryNormal, material );
		specularBRDF = mix( specularBRDF, retroSpecularBRDF, saturate( material.retroreflectivity ) );
	#endif
	reflectedLight.directSpecular += irradiance * specularBRDF * material.multiScatteringCompensation;
	vec3 halfDir = normalize( directLight.direction + geometryViewDir );
	float dotVH = saturate( dot( geometryViewDir, halfDir ) );
	vec3 F = F_Schlick( material.specularColor, material.specularF90, dotVH );
	#ifdef USE_RETROREFLECTION
		vec3 retroHalfDir = normalize( directLight.direction + retroViewDir );
		float dotRetroVH = saturate( dot( retroViewDir, retroHalfDir ) );
		vec3 retroF = F_Schlick( material.specularColor, material.specularF90, dotRetroVH );
		F = mix( F, retroF, saturate( material.retroreflectivity ) );
	#endif
	#ifdef USE_DIFFUSE_ROUGHNESS
		vec3 diffuseBRDF = BRDF_EON( directLight.direction, geometryViewDir, geometryNormal, material.diffuseColor, material.diffuseRoughness ) * ( 1.0 - material.metalness );
	#else
		vec3 diffuseBRDF = BRDF_Lambert( material.diffuseContribution );
	#endif
	reflectedLight.directDiffuse += irradiance * diffuseBRDF * ( 1.0 - F );
}
void RE_IndirectDiffuse_Physical( const in vec3 irradiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in PhysicalMaterial material, inout ReflectedLight reflectedLight ) {
	vec3 singleScattering = vec3( 0.0 );
	vec3 multiScattering = vec3( 0.0 );
	#ifdef USE_IRIDESCENCE
		computeMultiscatteringIridescence( material.dfg, material.specularColor, material.specularF90, material.iridescence, material.iridescenceF0Dielectric, singleScattering, multiScattering );
	#else
		computeMultiscattering( material.dfg, material.specularColor, material.specularF90, singleScattering, multiScattering );
	#endif
	#ifdef USE_DIFFUSE_ROUGHNESS
		float dotNV = saturate( dot( geometryNormal, geometryViewDir ) );
		vec3 diffuseAlbedo = EON_DirectionalAlbedo( material.diffuseColor, material.diffuseRoughness, dotNV ) * ( 1.0 - material.metalness );
		vec3 diffuse = irradiance * RECIPROCAL_PI * diffuseAlbedo * ( 1.0 - singleScattering - multiScattering );
	#else
		vec3 diffuse = irradiance * BRDF_Lambert( material.diffuseContribution ) * ( 1.0 - singleScattering - multiScattering );
	#endif
	#ifdef USE_SHEEN
		float sheenAlbedo = IBLSheenBRDF( geometryNormal, geometryViewDir, material.sheenRoughness );
		sheenSpecularIndirect += irradiance * material.sheenColor * sheenAlbedo * RECIPROCAL_PI;
		float sheenEnergyComp = 1.0 - max3( material.sheenColor ) * sheenAlbedo;
		diffuse *= sheenEnergyComp;
	#endif
	reflectedLight.indirectDiffuse += diffuse;
}
void RE_IndirectSpecular_Physical( const in vec3 radiance, const in vec3 irradiance, const in vec3 clearcoatRadiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in PhysicalMaterial material, inout ReflectedLight reflectedLight) {
	#ifdef USE_CLEARCOAT
		clearcoatSpecularIndirect += clearcoatRadiance * EnvironmentBRDF( geometryClearcoatNormal, geometryViewDir, material.clearcoatF0, material.clearcoatF90, material.clearcoatRoughness );
	#endif
	#ifdef USE_SHEEN
		sheenSpecularIndirect += irradiance * material.sheenColor * IBLSheenBRDF( geometryNormal, geometryViewDir, material.sheenRoughness ) * RECIPROCAL_PI;
 	#endif
	vec3 singleScatteringDielectric = vec3( 0.0 );
	vec3 multiScatteringDielectric = vec3( 0.0 );
	vec3 singleScatteringMetallic = vec3( 0.0 );
	vec3 multiScatteringMetallic = vec3( 0.0 );
	#ifdef USE_IRIDESCENCE
		computeMultiscatteringIridescence( material.dfg, material.specularColor, material.specularF90, material.iridescence, material.iridescenceF0Dielectric, singleScatteringDielectric, multiScatteringDielectric );
		computeMultiscatteringIridescence( material.dfg, material.diffuseColor, material.specularF90, material.iridescence, material.iridescenceF0Metallic, singleScatteringMetallic, multiScatteringMetallic );
	#else
		computeMultiscattering( material.dfg, material.specularColor, material.specularF90, singleScatteringDielectric, multiScatteringDielectric );
		computeMultiscattering( material.dfg, material.diffuseColor, material.specularF90, singleScatteringMetallic, multiScatteringMetallic );
	#endif
	vec3 singleScattering = mix( singleScatteringDielectric, singleScatteringMetallic, material.metalness );
	vec3 multiScattering = mix( multiScatteringDielectric, multiScatteringMetallic, material.metalness );
	vec3 totalScatteringDielectric = singleScatteringDielectric + multiScatteringDielectric;
	#ifdef USE_DIFFUSE_ROUGHNESS
		float dotNV = saturate( dot( geometryNormal, geometryViewDir ) );
		vec3 diffuse = EON_DirectionalAlbedo( material.diffuseColor, material.diffuseRoughness, dotNV ) * ( 1.0 - material.metalness ) * ( 1.0 - totalScatteringDielectric );
	#else
		vec3 diffuse = material.diffuseContribution * ( 1.0 - totalScatteringDielectric );
	#endif
	vec3 cosineWeightedIrradiance = irradiance * RECIPROCAL_PI;
	vec3 indirectSpecular = radiance * singleScattering;
	indirectSpecular += multiScattering * cosineWeightedIrradiance;
	vec3 indirectDiffuse = diffuse * cosineWeightedIrradiance;
	#ifdef USE_SHEEN
		float sheenAlbedo = IBLSheenBRDF( geometryNormal, geometryViewDir, material.sheenRoughness );
		float sheenEnergyComp = 1.0 - max3( material.sheenColor ) * sheenAlbedo;
		indirectSpecular *= sheenEnergyComp;
		indirectDiffuse *= sheenEnergyComp;
	#endif
	reflectedLight.indirectSpecular += indirectSpecular;
	reflectedLight.indirectDiffuse += indirectDiffuse;
}
#define RE_Direct				RE_Direct_Physical
#define RE_Direct_RectArea		RE_Direct_RectArea_Physical
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Physical
#define RE_IndirectSpecular		RE_IndirectSpecular_Physical
float computeSpecularOcclusion( const in float dotNV, const in float ambientOcclusion, const in float roughness ) {
	return saturate( pow( dotNV + ambientOcclusion, exp2( - 16.0 * roughness - 1.0 ) ) - 1.0 + ambientOcclusion );
}`,B0=`
vec3 geometryPosition = - vViewPosition;
vec3 geometryNormal = normal;
vec3 geometryViewDir = ( isOrthographic ) ? vec3( 0, 0, 1 ) : normalize( vViewPosition );
vec3 geometryClearcoatNormal = vec3( 0.0 );
#ifdef USE_CLEARCOAT
	geometryClearcoatNormal = clearcoatNormal;
#endif
#ifdef USE_IRIDESCENCE
	float dotNVi = saturate( dot( normal, geometryViewDir ) );
	if ( material.iridescenceThickness == 0.0 ) {
		material.iridescence = 0.0;
	} else {
		material.iridescence = saturate( material.iridescence );
	}
	if ( material.iridescence > 0.0 ) {
		vec3 iridescenceFresnelDielectric = evalIridescence( 1.0, material.iridescenceIOR, dotNVi, material.iridescenceThickness, material.specularColor );
		vec3 iridescenceFresnelMetallic = evalIridescence( 1.0, material.iridescenceIOR, dotNVi, material.iridescenceThickness, material.diffuseColor );
		material.iridescenceFresnel = mix( iridescenceFresnelDielectric, iridescenceFresnelMetallic, material.metalness );
		material.iridescenceF0Dielectric = Schlick_to_F0( iridescenceFresnelDielectric, 1.0, dotNVi );
		material.iridescenceF0Metallic = Schlick_to_F0( iridescenceFresnelMetallic, 1.0, dotNVi );
	}
#endif
#ifdef STANDARD
	float dotNVms = saturate( dot( geometryNormal, geometryViewDir ) );
	material.dfg = texture2D( dfgLUT, vec2( material.roughness, dotNVms ) ).rg;
	#if ( NUM_SUN_LIGHTS > 0 || NUM_DIR_LIGHTS > 0 || NUM_POINT_LIGHTS > 0 || NUM_SPOT_LIGHTS > 0 )
		float EssMs = material.dfg.x + material.dfg.y;
		material.multiScatteringCompensation = 1.0 + material.specularColorBlended * ( 1.0 / EssMs - 1.0 );
	#endif
#endif
IncidentLight directLight;
#if ( NUM_POINT_LIGHTS > 0 ) && defined( RE_Direct )
	PointLight pointLight;
	#if defined( USE_SHADOWMAP ) && NUM_POINT_LIGHT_SHADOWS > 0
	PointLightShadow pointLightShadow;
	#endif
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_POINT_LIGHTS; i ++ ) {
		pointLight = pointLights[ i ];
		getPointLightInfo( pointLight, geometryPosition, directLight );
		#if defined( USE_SHADOWMAP ) && ( UNROLLED_LOOP_INDEX < NUM_POINT_LIGHT_SHADOWS ) && ( defined( SHADOWMAP_TYPE_PCF ) || defined( SHADOWMAP_TYPE_BASIC ) )
		pointLightShadow = pointLightShadows[ i ];
		directLight.color *= ( directLight.visible && receiveShadow ) ? getPointShadow( pointShadowMap[ i ], pointLightShadow.shadowMapSize, pointLightShadow.shadowIntensity, pointLightShadow.shadowBias, pointLightShadow.shadowRadius, vPointShadowCoord[ i ], pointLightShadow.shadowCameraNear, pointLightShadow.shadowCameraFar ) : 1.0;
		#endif
		RE_Direct( directLight, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
	}
	#pragma unroll_loop_end
#endif
#if ( NUM_SPOT_LIGHTS > 0 ) && defined( RE_Direct )
	SpotLight spotLight;
	vec4 spotColor;
	vec3 spotLightCoord;
	bool inSpotLightMap;
	#if defined( USE_SHADOWMAP ) && NUM_SPOT_LIGHT_SHADOWS > 0
	SpotLightShadow spotLightShadow;
	#endif
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_SPOT_LIGHTS; i ++ ) {
		spotLight = spotLights[ i ];
		getSpotLightInfo( spotLight, geometryPosition, directLight );
		#if ( UNROLLED_LOOP_INDEX < NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS )
		#define SPOT_LIGHT_MAP_INDEX UNROLLED_LOOP_INDEX
		#elif ( UNROLLED_LOOP_INDEX < NUM_SPOT_LIGHT_SHADOWS )
		#define SPOT_LIGHT_MAP_INDEX NUM_SPOT_LIGHT_MAPS
		#else
		#define SPOT_LIGHT_MAP_INDEX ( UNROLLED_LOOP_INDEX - NUM_SPOT_LIGHT_SHADOWS + NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS )
		#endif
		#if ( SPOT_LIGHT_MAP_INDEX < NUM_SPOT_LIGHT_MAPS )
			spotLightCoord = vSpotLightCoord[ i ].xyz / vSpotLightCoord[ i ].w;
			inSpotLightMap = all( lessThan( abs( spotLightCoord * 2. - 1. ), vec3( 1.0 ) ) );
			spotColor = texture2D( spotLightMap[ SPOT_LIGHT_MAP_INDEX ], spotLightCoord.xy );
			directLight.color = inSpotLightMap ? directLight.color * spotColor.rgb : directLight.color;
		#endif
		#undef SPOT_LIGHT_MAP_INDEX
		#if defined( USE_SHADOWMAP ) && ( UNROLLED_LOOP_INDEX < NUM_SPOT_LIGHT_SHADOWS )
		spotLightShadow = spotLightShadows[ i ];
		directLight.color *= ( directLight.visible && receiveShadow ) ? getShadow( spotShadowMap[ i ], spotLightShadow.shadowMapSize, spotLightShadow.shadowIntensity, spotLightShadow.shadowBias, spotLightShadow.shadowRadius, vSpotLightCoord[ i ] ) : 1.0;
		#endif
		RE_Direct( directLight, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
	}
	#pragma unroll_loop_end
#endif
#if ( NUM_SUN_LIGHTS > 0 ) && defined( RE_Direct )
	SunLight sunLight;
	#if defined( USE_SHADOWMAP ) && NUM_SUN_LIGHT_SHADOWS > 0
	SunLightShadow sunLightShadow;
	#endif
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_SUN_LIGHTS; i ++ ) {
		sunLight = sunLights[ i ];
		getSunLightInfo( sunLight, directLight );
		#if defined( USE_SHADOWMAP ) && ( UNROLLED_LOOP_INDEX < NUM_SUN_LIGHT_SHADOWS )
		sunLightShadow = sunLightShadows[ i ];
		directLight.color *= ( directLight.visible && receiveShadow ) ? getSunShadow( sunShadowMap[ i ], sunLightShadow, UNROLLED_LOOP_INDEX ) : 1.0;
		#endif
		RE_Direct( directLight, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
	}
	#pragma unroll_loop_end
#endif
#if ( NUM_DIR_LIGHTS > 0 ) && defined( RE_Direct )
	DirectionalLight directionalLight;
	#if defined( USE_SHADOWMAP ) && NUM_DIR_LIGHT_SHADOWS > 0
	DirectionalLightShadow directionalLightShadow;
	#endif
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_DIR_LIGHTS; i ++ ) {
		directionalLight = directionalLights[ i ];
		getDirectionalLightInfo( directionalLight, directLight );
		#if defined( USE_SHADOWMAP ) && ( UNROLLED_LOOP_INDEX < NUM_DIR_LIGHT_SHADOWS )
		directionalLightShadow = directionalLightShadows[ i ];
		directLight.color *= ( directLight.visible && receiveShadow ) ? getShadow( directionalShadowMap[ i ], directionalLightShadow.shadowMapSize, directionalLightShadow.shadowIntensity, directionalLightShadow.shadowBias, directionalLightShadow.shadowRadius, vDirectionalShadowCoord[ i ] ) : 1.0;
		#endif
		RE_Direct( directLight, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
	}
	#pragma unroll_loop_end
#endif
#if ( NUM_RECT_AREA_LIGHTS > 0 ) && defined( RE_Direct_RectArea )
	RectAreaLight rectAreaLight;
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_RECT_AREA_LIGHTS; i ++ ) {
		rectAreaLight = rectAreaLights[ i ];
		RE_Direct_RectArea( rectAreaLight, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
	}
	#pragma unroll_loop_end
#endif
#if defined( RE_IndirectDiffuse )
	vec3 iblIrradiance = vec3( 0.0 );
	vec3 irradiance = getAmbientLightIrradiance( ambientLightColor );
	#if defined( USE_LIGHT_PROBES )
		irradiance += getLightProbeIrradiance( lightProbe, geometryNormal );
	#endif
	#if ( NUM_HEMI_LIGHTS > 0 )
		#pragma unroll_loop_start
		for ( int i = 0; i < NUM_HEMI_LIGHTS; i ++ ) {
			irradiance += getHemisphereLightIrradiance( hemisphereLights[ i ], geometryNormal );
		}
		#pragma unroll_loop_end
	#endif
	#if NUM_LIGHT_PROBE_GRIDS > 0
		vec3 probeWorldPos = ( ( vec4( geometryPosition, 1.0 ) - viewMatrix[ 3 ] ) * viewMatrix ).xyz;
		vec3 probeWorldNormal = transformNormalByInverseViewMatrix( geometryNormal, viewMatrix );
		int probeGrid = - 1;
		#pragma unroll_loop_start
		for ( int i = 0; i < NUM_LIGHT_PROBE_GRIDS; i ++ ) {
			if ( isInsideLightProbeGrid( probeWorldPos, probeWorldNormal, probesMin[ i ], probesMax[ i ], probesResolution[ i ] ) ) probeGrid = UNROLLED_LOOP_INDEX;
		}
		#pragma unroll_loop_end
		#pragma unroll_loop_start
		for ( int i = 0; i < NUM_LIGHT_PROBE_GRIDS; i ++ ) {
			if ( probeGrid == UNROLLED_LOOP_INDEX ) irradiance += getLightProbeGridIrradiance( probesSH[ i ], probesMin[ i ], probesMax[ i ], probesResolution[ i ], probeWorldPos, probeWorldNormal );
		}
		#pragma unroll_loop_end
	#endif
#endif
#if defined( RE_IndirectSpecular )
	vec3 radiance = vec3( 0.0 );
	vec3 clearcoatRadiance = vec3( 0.0 );
#endif`,z0=`#if defined( RE_IndirectDiffuse )
	#ifdef USE_LIGHTMAP
		vec4 lightMapTexel = texture2D( lightMap, vLightMapUv );
		vec3 lightMapIrradiance = lightMapTexel.rgb * lightMapIntensity;
		irradiance += lightMapIrradiance;
	#endif
	#if defined( USE_ENVMAP ) && defined( ENVMAP_TYPE_PMREM )
		#if defined( STANDARD ) || defined( LAMBERT ) || defined( PHONG )
			iblIrradiance += getIBLIrradiance( geometryNormal );
		#endif
	#endif
#endif
#if defined( USE_ENVMAP ) && defined( RE_IndirectSpecular )
	#ifdef USE_ANISOTROPY
		vec3 iblRadiance = getIBLAnisotropyRadiance( geometryViewDir, geometryNormal, material.roughness, material.anisotropyB, material.anisotropy );
	#else
		vec3 iblRadiance = getIBLRadiance( geometryViewDir, geometryNormal, material.roughness );
	#endif
	#ifdef USE_RETROREFLECTION
		#ifdef USE_ANISOTROPY
			vec3 retroIBLRadiance = getIBLAnisotropyRetroRadiance( geometryViewDir, geometryNormal, material.roughness, material.anisotropyB, material.anisotropy );
		#else
			vec3 retroIBLRadiance = getIBLRetroRadiance( geometryViewDir, geometryNormal, material.roughness );
		#endif
		iblRadiance = mix( iblRadiance, retroIBLRadiance, saturate( material.retroreflectivity ) );
	#endif
	radiance += iblRadiance;
	#ifdef USE_CLEARCOAT
		clearcoatRadiance += getIBLRadiance( geometryViewDir, geometryClearcoatNormal, material.clearcoatRoughness );
	#endif
#endif`,k0=`#if defined( RE_IndirectDiffuse )
	#if defined( LAMBERT ) || defined( PHONG )
		irradiance += iblIrradiance;
	#endif
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, iblIrradiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,G0=`#if NUM_LIGHT_PROBE_GRIDS > 0
uniform highp sampler3D probesSH[ NUM_LIGHT_PROBE_GRIDS ];
uniform vec3 probesMin[ NUM_LIGHT_PROBE_GRIDS ];
uniform vec3 probesMax[ NUM_LIGHT_PROBE_GRIDS ];
uniform vec3 probesResolution[ NUM_LIGHT_PROBE_GRIDS ];
bool isInsideLightProbeGrid( vec3 worldPos, vec3 worldNormal, vec3 probesMin, vec3 probesMax, vec3 probesResolution ) {
	vec3 spacing = ( probesMax - probesMin ) / probesResolution;
	vec3 samplePos = worldPos + worldNormal * spacing * 0.5;
	vec3 margin = spacing * 0.01;
	return all( greaterThanEqual( samplePos, probesMin - margin ) ) && all( lessThanEqual( samplePos, probesMax + margin ) );
}
vec3 getLightProbeGridIrradiance( highp sampler3D probesSH, vec3 probesMin, vec3 probesMax, vec3 probesResolution, vec3 worldPos, vec3 worldNormal ) {
	vec3 res = probesResolution;
	vec3 gridRange = probesMax - probesMin;
	vec3 probeSpacing = gridRange / res;
	vec3 samplePos = worldPos + worldNormal * probeSpacing * 0.5;
	vec3 uvw = clamp( ( samplePos - probesMin ) / gridRange, 0.5 / res, 1.0 - 0.5 / res );
	float nz          = res.z;
	float paddedSlices = nz + 2.0;
	float atlasDepth  = 7.0 * paddedSlices;
	float uvZBase     = uvw.z * nz + 1.0;
	vec4 s0 = texture( probesSH, vec3( uvw.xy, ( uvZBase                       ) / atlasDepth ) );
	vec4 s1 = texture( probesSH, vec3( uvw.xy, ( uvZBase +       paddedSlices   ) / atlasDepth ) );
	vec4 s2 = texture( probesSH, vec3( uvw.xy, ( uvZBase + 2.0 * paddedSlices   ) / atlasDepth ) );
	vec4 s3 = texture( probesSH, vec3( uvw.xy, ( uvZBase + 3.0 * paddedSlices   ) / atlasDepth ) );
	vec4 s4 = texture( probesSH, vec3( uvw.xy, ( uvZBase + 4.0 * paddedSlices   ) / atlasDepth ) );
	vec4 s5 = texture( probesSH, vec3( uvw.xy, ( uvZBase + 5.0 * paddedSlices   ) / atlasDepth ) );
	vec4 s6 = texture( probesSH, vec3( uvw.xy, ( uvZBase + 6.0 * paddedSlices   ) / atlasDepth ) );
	vec3 c0 = s0.xyz;
	vec3 c1 = vec3( s0.w, s1.xy );
	vec3 c2 = vec3( s1.zw, s2.x );
	vec3 c3 = s2.yzw;
	vec3 c4 = s3.xyz;
	vec3 c5 = vec3( s3.w, s4.xy );
	vec3 c6 = vec3( s4.zw, s5.x );
	vec3 c7 = s5.yzw;
	vec3 c8 = s6.xyz;
	float x = worldNormal.x, y = worldNormal.y, z = worldNormal.z;
	vec3 result = c0 * 0.886227;
	result += c1 * 2.0 * 0.511664 * y;
	result += c2 * 2.0 * 0.511664 * z;
	result += c3 * 2.0 * 0.511664 * x;
	result += c4 * 2.0 * 0.429043 * x * y;
	result += c5 * 2.0 * 0.429043 * y * z;
	result += c6 * ( 0.743125 * z * z - 0.247708 );
	result += c7 * 2.0 * 0.429043 * x * z;
	result += c8 * 0.429043 * ( x * x - y * y );
	return max( result, vec3( 0.0 ) );
}
#endif`,H0=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	gl_FragDepth = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,V0=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,W0=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,X0=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	vFragDepth = 1.0 + gl_Position.w;
	vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
#endif`,q0=`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = sRGBTransferEOTF( sampledDiffuseColor );
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,Y0=`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,K0=`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
	#if defined( USE_POINTS_UV )
		vec2 uv = vUv;
	#else
		vec2 uv = ( uvTransform * vec3( gl_PointCoord.x, 1.0 - gl_PointCoord.y, 1 ) ).xy;
	#endif
#endif
#ifdef USE_MAP
	diffuseColor *= texture2D( map, uv );
#endif
#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, uv ).g;
#endif`,Z0=`#if defined( USE_POINTS_UV )
	varying vec2 vUv;
#else
	#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
		uniform mat3 uvTransform;
	#endif
#endif
#ifdef USE_MAP
	uniform sampler2D map;
#endif
#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,J0=`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,Q0=`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,$0=`#ifdef USE_INSTANCING_MORPH
	float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	float morphTargetBaseInfluence = texelFetch( morphTexture, ivec2( 0, gl_InstanceID ), 0 ).r;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		morphTargetInfluences[i] =  texelFetch( morphTexture, ivec2( i + 1, gl_InstanceID ), 0 ).r;
	}
#endif`,j0=`#if defined( USE_MORPHCOLORS )
	#if defined( USE_COLOR_ALPHA )
		vColor *= morphTargetBaseInfluence;
	#elif defined( USE_COLOR )
		vColor.rgb *= morphTargetBaseInfluence;
	#endif
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		#if defined( USE_COLOR_ALPHA )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ) * morphTargetInfluences[ i ];
		#elif defined( USE_COLOR )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor.rgb += getMorph( gl_VertexID, i, 2 ).rgb * morphTargetInfluences[ i ];
		#endif
	}
#endif`,ev=`#ifdef USE_MORPHNORMALS
	objectNormal *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) objectNormal += getMorph( gl_VertexID, i, 1 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,tv=`#ifdef USE_MORPHTARGETS
	#ifndef USE_INSTANCING_MORPH
		uniform float morphTargetBaseInfluence;
		uniform float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	#endif
	uniform sampler2DArray morphTargetsTexture;
	uniform ivec2 morphTargetsTextureSize;
	vec4 getMorph( const in int vertexIndex, const in int morphTargetIndex, const in int offset ) {
		int texelIndex = vertexIndex * MORPHTARGETS_TEXTURE_STRIDE + offset;
		int y = texelIndex / morphTargetsTextureSize.x;
		int x = texelIndex - y * morphTargetsTextureSize.x;
		ivec3 morphUV = ivec3( x, y, morphTargetIndex );
		return texelFetch( morphTargetsTexture, morphUV, 0 );
	}
#endif`,iv=`#ifdef USE_MORPHTARGETS
	transformed *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) transformed += getMorph( gl_VertexID, i, 0 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,nv=`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
#ifdef FLAT_SHADED
	vec3 fdx = dFdx( vViewPosition );
	vec3 fdy = dFdy( vViewPosition );
	vec3 normal = normalize( cross( fdx, fdy ) );
#else
	vec3 normal = normalize( vNormal );
	#ifdef DOUBLE_SIDED
		normal *= faceDirection;
	#endif
#endif
#if defined( USE_NORMALMAP_TANGENTSPACE ) || defined( USE_CLEARCOAT_NORMALMAP ) || defined( USE_ANISOTROPY )
	#ifdef USE_TANGENT
		mat3 tbn = mat3( normalize( vTangent ), normalize( vBitangent ), normal );
	#else
		mat3 tbn = getTangentFrame( - vViewPosition, normal,
		#if defined( USE_NORMALMAP )
			vNormalMapUv
		#elif defined( USE_CLEARCOAT_NORMALMAP )
			vClearcoatNormalMapUv
		#else
			vUv
		#endif
		);
	#endif
	#ifdef DOUBLE_SIDED
		tbn[0] *= faceDirection;
		tbn[1] *= faceDirection;
	#endif
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	#ifdef USE_TANGENT
		mat3 tbn2 = mat3( normalize( vTangent ), normalize( vBitangent ), normal );
	#else
		mat3 tbn2 = getTangentFrame( - vViewPosition, normal, vClearcoatNormalMapUv );
	#endif
	#ifdef DOUBLE_SIDED
		tbn2[0] *= faceDirection;
		tbn2[1] *= faceDirection;
	#endif
#endif
vec3 nonPerturbedNormal = normal;`,rv=`#ifdef USE_NORMALMAP_OBJECTSPACE
	normal = texture2D( normalMap, vNormalMapUv ).xyz * 2.0 - 1.0;
	#ifdef FLIP_SIDED
		normal = - normal;
	#endif
	#ifdef DOUBLE_SIDED
		normal = normal * faceDirection;
	#endif
	normal = normalize( normalMatrix * normal );
#elif defined( USE_NORMALMAP_TANGENTSPACE )
	vec3 mapN = texture2D( normalMap, vNormalMapUv ).xyz * 2.0 - 1.0;
	#if defined( USE_PACKED_NORMALMAP )
		mapN = vec3( mapN.xy, sqrt( saturate( 1.0 - dot( mapN.xy, mapN.xy ) ) ) );
	#endif
	mapN.xy *= normalScale;
	normal = normalize( tbn * mapN );
#elif defined( USE_BUMPMAP )
	normal = perturbNormalArb( - vViewPosition, normal, dHdxy_fwd(), faceDirection );
#endif`,sv=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,av=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,ov=`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
		#ifdef FLIP_SIDED
			vBitangent = - vBitangent;
		#endif
	#endif
#endif`,lv=`#ifdef USE_NORMALMAP
	uniform sampler2D normalMap;
	uniform vec2 normalScale;
#endif
#ifdef USE_NORMALMAP_OBJECTSPACE
	uniform mat3 normalMatrix;
#endif
#if ! defined ( USE_TANGENT ) && ( defined ( USE_NORMALMAP_TANGENTSPACE ) || defined ( USE_CLEARCOAT_NORMALMAP ) || defined( USE_ANISOTROPY ) )
	mat3 getTangentFrame( vec3 eye_pos, vec3 surf_norm, vec2 uv ) {
		vec3 q0 = dFdx( eye_pos.xyz );
		vec3 q1 = dFdy( eye_pos.xyz );
		vec2 st0 = dFdx( uv.st );
		vec2 st1 = dFdy( uv.st );
		vec3 N = surf_norm;
		vec3 q1perp = cross( q1, N );
		vec3 q0perp = cross( N, q0 );
		vec3 T = q1perp * st0.x + q0perp * st1.x;
		vec3 B = q1perp * st0.y + q0perp * st1.y;
		float det = max( dot( T, T ), dot( B, B ) );
		float scale = ( det == 0.0 ) ? 0.0 : inversesqrt( det );
		return mat3( T * scale, B * scale, N );
	}
#endif`,cv=`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,uv=`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,hv=`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`,dv=`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,fv=`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,pv=`vec3 packNormalToRGB( const in vec3 normal ) {
	return normalize( normal ) * 0.5 + 0.5;
}
vec3 unpackRGBToNormal( const in vec3 rgb ) {
	return 2.0 * rgb.xyz - 1.0;
}
const float PackUpscale = 256. / 255.;const float UnpackDownscale = 255. / 256.;const float ShiftRight8 = 1. / 256.;
const float Inv255 = 1. / 255.;
const vec4 PackFactors = vec4( 1.0, 256.0, 256.0 * 256.0, 256.0 * 256.0 * 256.0 );
const vec2 UnpackFactors2 = vec2( UnpackDownscale, 1.0 / PackFactors.g );
const vec3 UnpackFactors3 = vec3( UnpackDownscale / PackFactors.rg, 1.0 / PackFactors.b );
const vec4 UnpackFactors4 = vec4( UnpackDownscale / PackFactors.rgb, 1.0 / PackFactors.a );
vec4 packDepthToRGBA( const in float v ) {
	if( v <= 0.0 )
		return vec4( 0., 0., 0., 0. );
	if( v >= 1.0 )
		return vec4( 1., 1., 1., 1. );
	float vuf;
	float af = modf( v * PackFactors.a, vuf );
	float bf = modf( vuf * ShiftRight8, vuf );
	float gf = modf( vuf * ShiftRight8, vuf );
	return vec4( vuf * Inv255, gf * PackUpscale, bf * PackUpscale, af );
}
vec3 packDepthToRGB( const in float v ) {
	if( v <= 0.0 )
		return vec3( 0., 0., 0. );
	if( v >= 1.0 )
		return vec3( 1., 1., 1. );
	float vuf;
	float bf = modf( v * PackFactors.b, vuf );
	float gf = modf( vuf * ShiftRight8, vuf );
	return vec3( vuf * Inv255, gf * PackUpscale, bf );
}
vec2 packDepthToRG( const in float v ) {
	if( v <= 0.0 )
		return vec2( 0., 0. );
	if( v >= 1.0 )
		return vec2( 1., 1. );
	float vuf;
	float gf = modf( v * 256., vuf );
	return vec2( vuf * Inv255, gf );
}
float unpackRGBAToDepth( const in vec4 v ) {
	return dot( v, UnpackFactors4 );
}
float unpackRGBToDepth( const in vec3 v ) {
	return dot( v, UnpackFactors3 );
}
float unpackRGToDepth( const in vec2 v ) {
	return v.r * UnpackFactors2.r + v.g * UnpackFactors2.g;
}
vec4 pack2HalfToRGBA( const in vec2 v ) {
	vec4 r = vec4( v.x, fract( v.x * 255.0 ), v.y, fract( v.y * 255.0 ) );
	return vec4( r.x - r.y / 255.0, r.y, r.z - r.w / 255.0, r.w );
}
vec2 unpackRGBATo2Half( const in vec4 v ) {
	return vec2( v.x + ( v.y / 255.0 ), v.z + ( v.w / 255.0 ) );
}
float viewZToOrthographicDepth( const in float viewZ, const in float near, const in float far ) {
	return ( viewZ + near ) / ( near - far );
}
float orthographicDepthToViewZ( const in float depth, const in float near, const in float far ) {
	#ifdef USE_REVERSED_DEPTH_BUFFER
	
		return depth * ( far - near ) - far;
	#else
		return depth * ( near - far ) - near;
	#endif
}
float viewZToPerspectiveDepth( const in float viewZ, const in float near, const in float far ) {
	return ( ( near + viewZ ) * far ) / ( ( far - near ) * viewZ );
}
float perspectiveDepthToViewZ( const in float depth, const in float near, const in float far ) {
	
	#ifdef USE_REVERSED_DEPTH_BUFFER
		return ( near * far ) / ( ( near - far ) * depth - near );
	#else
		return ( near * far ) / ( ( far - near ) * depth - far );
	#endif
}`,mv=`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,_v=`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,gv=`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,vv=`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,xv=`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,Sv=`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,Mv=`#if NUM_SPOT_LIGHT_COORDS > 0
	varying vec4 vSpotLightCoord[ NUM_SPOT_LIGHT_COORDS ];
#endif
#if NUM_SPOT_LIGHT_MAPS > 0
	uniform sampler2D spotLightMap[ NUM_SPOT_LIGHT_MAPS ];
#endif
#ifdef USE_SHADOWMAP
	#if NUM_SUN_LIGHT_SHADOWS > 0
		#define SUN_LIGHT_CASCADES 2
		#if defined( SHADOWMAP_TYPE_PCF )
			uniform sampler2DShadow sunShadowMap[ NUM_SUN_LIGHT_SHADOWS ];
		#else
			uniform sampler2D sunShadowMap[ NUM_SUN_LIGHT_SHADOWS ];
		#endif
		uniform mat4 sunShadowMatrix[ NUM_SUN_LIGHT_SHADOWS * SUN_LIGHT_CASCADES ];
		uniform vec4 sunShadowCascade[ NUM_SUN_LIGHT_SHADOWS * SUN_LIGHT_CASCADES ];
		varying vec4 vSunShadowWorldPosition;
		varying vec3 vSunShadowWorldNormal;
		struct SunLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
		};
		uniform SunLightShadow sunLightShadows[ NUM_SUN_LIGHT_SHADOWS ];
	#endif
	#if NUM_DIR_LIGHT_SHADOWS > 0
		#if defined( SHADOWMAP_TYPE_PCF )
			uniform sampler2DShadow directionalShadowMap[ NUM_DIR_LIGHT_SHADOWS ];
		#else
			uniform sampler2D directionalShadowMap[ NUM_DIR_LIGHT_SHADOWS ];
		#endif
		varying vec4 vDirectionalShadowCoord[ NUM_DIR_LIGHT_SHADOWS ];
		struct DirectionalLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
		};
		uniform DirectionalLightShadow directionalLightShadows[ NUM_DIR_LIGHT_SHADOWS ];
	#endif
	#if NUM_SPOT_LIGHT_SHADOWS > 0
		#if defined( SHADOWMAP_TYPE_PCF )
			uniform sampler2DShadow spotShadowMap[ NUM_SPOT_LIGHT_SHADOWS ];
		#else
			uniform sampler2D spotShadowMap[ NUM_SPOT_LIGHT_SHADOWS ];
		#endif
		struct SpotLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
		};
		uniform SpotLightShadow spotLightShadows[ NUM_SPOT_LIGHT_SHADOWS ];
	#endif
	#if NUM_POINT_LIGHT_SHADOWS > 0
		#if defined( SHADOWMAP_TYPE_PCF )
			uniform samplerCubeShadow pointShadowMap[ NUM_POINT_LIGHT_SHADOWS ];
		#elif defined( SHADOWMAP_TYPE_BASIC )
			uniform samplerCube pointShadowMap[ NUM_POINT_LIGHT_SHADOWS ];
		#endif
		varying vec4 vPointShadowCoord[ NUM_POINT_LIGHT_SHADOWS ];
		struct PointLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
			float shadowCameraNear;
			float shadowCameraFar;
		};
		uniform PointLightShadow pointLightShadows[ NUM_POINT_LIGHT_SHADOWS ];
	#endif
	#if defined( SHADOWMAP_TYPE_PCF )
		float interleavedGradientNoise( vec2 position ) {
			return fract( 52.9829189 * fract( dot( position, vec2( 0.06711056, 0.00583715 ) ) ) );
		}
		vec2 vogelDiskSample( int sampleIndex, int samplesCount, float phi ) {
			const float goldenAngle = 2.399963229728653;
			float r = sqrt( ( float( sampleIndex ) + 0.5 ) / float( samplesCount ) );
			float theta = float( sampleIndex ) * goldenAngle + phi;
			return vec2( cos( theta ), sin( theta ) ) * r;
		}
	#endif
	#if defined( SHADOWMAP_TYPE_PCF )
		float getShadow( sampler2DShadow shadowMap, vec2 shadowMapSize, float shadowIntensity, float shadowBias, float shadowRadius, vec4 shadowCoord ) {
			float shadow = 1.0;
			shadowCoord.xyz /= shadowCoord.w;
			#ifdef USE_REVERSED_DEPTH_BUFFER
				shadowCoord.z -= shadowBias;
			#else
				shadowCoord.z += shadowBias;
			#endif
			bool inFrustum = shadowCoord.x >= 0.0 && shadowCoord.x <= 1.0 && shadowCoord.y >= 0.0 && shadowCoord.y <= 1.0;
			bool frustumTest = inFrustum && shadowCoord.z <= 1.0;
			if ( frustumTest ) {
				vec2 texelSize = vec2( 1.0 ) / shadowMapSize;
				vec2 radius = shadowRadius * texelSize;
				float phi = interleavedGradientNoise( gl_FragCoord.xy ) * PI2;
				shadow = (
					texture( shadowMap, vec3( shadowCoord.xy + vogelDiskSample( 0, 5, phi ) * radius, shadowCoord.z ) ) +
					texture( shadowMap, vec3( shadowCoord.xy + vogelDiskSample( 1, 5, phi ) * radius, shadowCoord.z ) ) +
					texture( shadowMap, vec3( shadowCoord.xy + vogelDiskSample( 2, 5, phi ) * radius, shadowCoord.z ) ) +
					texture( shadowMap, vec3( shadowCoord.xy + vogelDiskSample( 3, 5, phi ) * radius, shadowCoord.z ) ) +
					texture( shadowMap, vec3( shadowCoord.xy + vogelDiskSample( 4, 5, phi ) * radius, shadowCoord.z ) )
				) * 0.2;
			}
			return mix( 1.0, shadow, shadowIntensity );
		}
	#elif defined( SHADOWMAP_TYPE_VSM )
		float getShadow( sampler2D shadowMap, vec2 shadowMapSize, float shadowIntensity, float shadowBias, float shadowRadius, vec4 shadowCoord ) {
			float shadow = 1.0;
			shadowCoord.xyz /= shadowCoord.w;
			#ifdef USE_REVERSED_DEPTH_BUFFER
				shadowCoord.z -= shadowBias;
			#else
				shadowCoord.z += shadowBias;
			#endif
			bool inFrustum = shadowCoord.x >= 0.0 && shadowCoord.x <= 1.0 && shadowCoord.y >= 0.0 && shadowCoord.y <= 1.0;
			bool frustumTest = inFrustum && shadowCoord.z <= 1.0;
			if ( frustumTest ) {
				vec2 distribution = texture2D( shadowMap, shadowCoord.xy ).rg;
				float mean = distribution.x;
				float variance = distribution.y * distribution.y;
				#ifdef USE_REVERSED_DEPTH_BUFFER
					float hard_shadow = step( mean, shadowCoord.z );
				#else
					float hard_shadow = step( shadowCoord.z, mean );
				#endif
				
				if ( hard_shadow == 1.0 ) {
					shadow = 1.0;
				} else {
					variance = max( variance, 0.0000001 );
					float d = shadowCoord.z - mean;
					float p_max = variance / ( variance + d * d );
					p_max = clamp( ( p_max - 0.3 ) / 0.65, 0.0, 1.0 );
					shadow = max( hard_shadow, p_max );
				}
			}
			return mix( 1.0, shadow, shadowIntensity );
		}
	#else
		float getShadow( sampler2D shadowMap, vec2 shadowMapSize, float shadowIntensity, float shadowBias, float shadowRadius, vec4 shadowCoord ) {
			float shadow = 1.0;
			shadowCoord.xyz /= shadowCoord.w;
			#ifdef USE_REVERSED_DEPTH_BUFFER
				shadowCoord.z -= shadowBias;
			#else
				shadowCoord.z += shadowBias;
			#endif
			bool inFrustum = shadowCoord.x >= 0.0 && shadowCoord.x <= 1.0 && shadowCoord.y >= 0.0 && shadowCoord.y <= 1.0;
			bool frustumTest = inFrustum && shadowCoord.z <= 1.0;
			if ( frustumTest ) {
				float depth = texture2D( shadowMap, shadowCoord.xy ).r;
				#ifdef USE_REVERSED_DEPTH_BUFFER
					shadow = step( depth, shadowCoord.z );
				#else
					shadow = step( shadowCoord.z, depth );
				#endif
			}
			return mix( 1.0, shadow, shadowIntensity );
		}
	#endif
	#if NUM_SUN_LIGHT_SHADOWS > 0
		float getSunShadow(
			#if defined( SHADOWMAP_TYPE_PCF )
				sampler2DShadow shadowMap,
			#else
				sampler2D shadowMap,
			#endif
			SunLightShadow sunLightShadow,
			int shadowIndex
		) {
			vec4 shadowWorldPosition = vec4( vSunShadowWorldPosition.xyz + vSunShadowWorldNormal * sunLightShadow.shadowNormalBias, 1.0 );
			float viewDepth = vSunShadowWorldPosition.w;
			int cascadeOffset = shadowIndex * SUN_LIGHT_CASCADES;
			float shadow = 1.0;
			for ( int i = SUN_LIGHT_CASCADES - 1; i >= 0; i -- ) {
				vec4 cascade = sunShadowCascade[ cascadeOffset + i ];
				if ( viewDepth >= cascade.x && viewDepth < cascade.y ) {
					float cascadeShadow = getShadow(
						shadowMap,
						sunLightShadow.shadowMapSize,
						sunLightShadow.shadowIntensity,
						sunLightShadow.shadowBias,
						sunLightShadow.shadowRadius,
						sunShadowMatrix[ cascadeOffset + i ] * shadowWorldPosition
					);
					shadow = mix( cascadeShadow, shadow, smoothstep( cascade.z, cascade.y, viewDepth ) );
				}
			}
			return shadow;
		}
	#endif
	#if NUM_POINT_LIGHT_SHADOWS > 0
	#if defined( SHADOWMAP_TYPE_PCF )
	float getPointShadow( samplerCubeShadow shadowMap, vec2 shadowMapSize, float shadowIntensity, float shadowBias, float shadowRadius, vec4 shadowCoord, float shadowCameraNear, float shadowCameraFar ) {
		float shadow = 1.0;
		vec3 lightToPosition = shadowCoord.xyz;
		vec3 bd3D = normalize( lightToPosition );
		vec3 absVec = abs( lightToPosition );
		float viewSpaceZ = max( max( absVec.x, absVec.y ), absVec.z );
		if ( viewSpaceZ - shadowCameraFar <= 0.0 && viewSpaceZ - shadowCameraNear >= 0.0 ) {
			float lightDistance = length( lightToPosition );
			float depthRange = shadowCameraFar - shadowCameraNear;
			#ifdef USE_REVERSED_DEPTH_BUFFER
				float depthA = - shadowCameraNear / depthRange - shadowBias;
				float depthB = shadowCameraNear * shadowCameraFar / ( depthRange * lightDistance );
			#else
				float depthA = shadowCameraFar / depthRange + shadowBias;
				float depthB = - shadowCameraNear * shadowCameraFar / ( depthRange * lightDistance );
			#endif
			float texelSize = shadowRadius / shadowMapSize.x;
			vec3 absDir = abs( bd3D );
			vec3 tangent = absDir.x > absDir.z ? vec3( 0.0, 1.0, 0.0 ) : vec3( 1.0, 0.0, 0.0 );
			tangent = normalize( cross( bd3D, tangent ) );
			vec3 bitangent = cross( bd3D, tangent );
			float phi = interleavedGradientNoise( gl_FragCoord.xy ) * PI2;
			shadow = 0.0;
			for ( int i = 0; i < 5; i ++ ) {
				vec2 offset = vogelDiskSample( i, 5, phi );
				vec3 direction = bd3D + ( tangent * offset.x + bitangent * offset.y ) * texelSize;
				vec3 absDirection = abs( direction );
				float dp = depthA + depthB / max( max( absDirection.x, absDirection.y ), absDirection.z );
				shadow += texture( shadowMap, vec4( direction, dp ) );
			}
			shadow *= 0.2;
		}
		return mix( 1.0, shadow, shadowIntensity );
	}
	#elif defined( SHADOWMAP_TYPE_BASIC )
	float getPointShadow( samplerCube shadowMap, vec2 shadowMapSize, float shadowIntensity, float shadowBias, float shadowRadius, vec4 shadowCoord, float shadowCameraNear, float shadowCameraFar ) {
		float shadow = 1.0;
		vec3 lightToPosition = shadowCoord.xyz;
		vec3 absVec = abs( lightToPosition );
		float viewSpaceZ = max( max( absVec.x, absVec.y ), absVec.z );
		if ( viewSpaceZ - shadowCameraFar <= 0.0 && viewSpaceZ - shadowCameraNear >= 0.0 ) {
			float dp = ( shadowCameraFar * ( viewSpaceZ - shadowCameraNear ) ) / ( viewSpaceZ * ( shadowCameraFar - shadowCameraNear ) );
			dp += shadowBias;
			vec3 bd3D = normalize( lightToPosition );
			float depth = textureCube( shadowMap, bd3D ).r;
			#ifdef USE_REVERSED_DEPTH_BUFFER
				depth = 1.0 - depth;
			#endif
			shadow = step( dp, depth );
		}
		return mix( 1.0, shadow, shadowIntensity );
	}
	#endif
	#endif
#endif`,yv=`#if NUM_SPOT_LIGHT_COORDS > 0
	uniform mat4 spotLightMatrix[ NUM_SPOT_LIGHT_COORDS ];
	varying vec4 vSpotLightCoord[ NUM_SPOT_LIGHT_COORDS ];
#endif
#ifdef USE_SHADOWMAP
	#if NUM_SUN_LIGHT_SHADOWS > 0
		varying vec4 vSunShadowWorldPosition;
		varying vec3 vSunShadowWorldNormal;
	#endif
	#if NUM_DIR_LIGHT_SHADOWS > 0
		uniform mat4 directionalShadowMatrix[ NUM_DIR_LIGHT_SHADOWS ];
		varying vec4 vDirectionalShadowCoord[ NUM_DIR_LIGHT_SHADOWS ];
		struct DirectionalLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
		};
		uniform DirectionalLightShadow directionalLightShadows[ NUM_DIR_LIGHT_SHADOWS ];
	#endif
	#if NUM_SPOT_LIGHT_SHADOWS > 0
		struct SpotLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
		};
		uniform SpotLightShadow spotLightShadows[ NUM_SPOT_LIGHT_SHADOWS ];
	#endif
	#if NUM_POINT_LIGHT_SHADOWS > 0
		uniform mat4 pointShadowMatrix[ NUM_POINT_LIGHT_SHADOWS ];
		varying vec4 vPointShadowCoord[ NUM_POINT_LIGHT_SHADOWS ];
		struct PointLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
			float shadowCameraNear;
			float shadowCameraFar;
		};
		uniform PointLightShadow pointLightShadows[ NUM_POINT_LIGHT_SHADOWS ];
	#endif
#endif`,bv=`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_SUN_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
	#ifdef HAS_NORMAL
		vec3 shadowWorldNormal = transformNormalByInverseViewMatrix( transformedNormal, viewMatrix );
	#else
		vec3 shadowWorldNormal = vec3( 0.0 );
	#endif
	vec4 shadowWorldPosition;
#endif
#if defined( USE_SHADOWMAP )
	#if NUM_SUN_LIGHT_SHADOWS > 0
		vSunShadowWorldPosition = vec4( worldPosition.xyz, - mvPosition.z );
		vSunShadowWorldNormal = shadowWorldNormal;
	#endif
	#if NUM_DIR_LIGHT_SHADOWS > 0
		#pragma unroll_loop_start
		for ( int i = 0; i < NUM_DIR_LIGHT_SHADOWS; i ++ ) {
			shadowWorldPosition = worldPosition + vec4( shadowWorldNormal * directionalLightShadows[ i ].shadowNormalBias, 0 );
			vDirectionalShadowCoord[ i ] = directionalShadowMatrix[ i ] * shadowWorldPosition;
		}
		#pragma unroll_loop_end
	#endif
	#if NUM_POINT_LIGHT_SHADOWS > 0
		#pragma unroll_loop_start
		for ( int i = 0; i < NUM_POINT_LIGHT_SHADOWS; i ++ ) {
			shadowWorldPosition = worldPosition + vec4( shadowWorldNormal * pointLightShadows[ i ].shadowNormalBias, 0 );
			vPointShadowCoord[ i ] = pointShadowMatrix[ i ] * shadowWorldPosition;
		}
		#pragma unroll_loop_end
	#endif
#endif
#if NUM_SPOT_LIGHT_COORDS > 0
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_SPOT_LIGHT_COORDS; i ++ ) {
		shadowWorldPosition = worldPosition;
		#if ( defined( USE_SHADOWMAP ) && UNROLLED_LOOP_INDEX < NUM_SPOT_LIGHT_SHADOWS )
			shadowWorldPosition.xyz += shadowWorldNormal * spotLightShadows[ i ].shadowNormalBias;
		#endif
		vSpotLightCoord[ i ] = spotLightMatrix[ i ] * shadowWorldPosition;
	}
	#pragma unroll_loop_end
#endif`,Ev=`float getShadowMask() {
	float shadow = 1.0;
	#ifdef USE_SHADOWMAP
	#if NUM_SUN_LIGHT_SHADOWS > 0
	SunLightShadow sunLight;
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_SUN_LIGHT_SHADOWS; i ++ ) {
		sunLight = sunLightShadows[ i ];
		shadow *= receiveShadow ? getSunShadow( sunShadowMap[ i ], sunLight, UNROLLED_LOOP_INDEX ) : 1.0;
	}
	#pragma unroll_loop_end
	#endif
	#if NUM_DIR_LIGHT_SHADOWS > 0
	DirectionalLightShadow directionalLight;
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_DIR_LIGHT_SHADOWS; i ++ ) {
		directionalLight = directionalLightShadows[ i ];
		shadow *= receiveShadow ? getShadow( directionalShadowMap[ i ], directionalLight.shadowMapSize, directionalLight.shadowIntensity, directionalLight.shadowBias, directionalLight.shadowRadius, vDirectionalShadowCoord[ i ] ) : 1.0;
	}
	#pragma unroll_loop_end
	#endif
	#if NUM_SPOT_LIGHT_SHADOWS > 0
	SpotLightShadow spotLight;
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_SPOT_LIGHT_SHADOWS; i ++ ) {
		spotLight = spotLightShadows[ i ];
		shadow *= receiveShadow ? getShadow( spotShadowMap[ i ], spotLight.shadowMapSize, spotLight.shadowIntensity, spotLight.shadowBias, spotLight.shadowRadius, vSpotLightCoord[ i ] ) : 1.0;
	}
	#pragma unroll_loop_end
	#endif
	#if NUM_POINT_LIGHT_SHADOWS > 0 && ( defined( SHADOWMAP_TYPE_PCF ) || defined( SHADOWMAP_TYPE_BASIC ) )
	PointLightShadow pointLight;
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_POINT_LIGHT_SHADOWS; i ++ ) {
		pointLight = pointLightShadows[ i ];
		shadow *= receiveShadow ? getPointShadow( pointShadowMap[ i ], pointLight.shadowMapSize, pointLight.shadowIntensity, pointLight.shadowBias, pointLight.shadowRadius, vPointShadowCoord[ i ], pointLight.shadowCameraNear, pointLight.shadowCameraFar ) : 1.0;
	}
	#pragma unroll_loop_end
	#endif
	#endif
	return shadow;
}`,Tv=`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,Av=`#ifdef USE_SKINNING
	uniform mat4 bindMatrix;
	uniform mat4 bindMatrixInverse;
	uniform highp sampler2D boneTexture;
	mat4 getBoneMatrix( const in float i ) {
		int size = textureSize( boneTexture, 0 ).x;
		int j = int( i ) * 4;
		int x = j % size;
		int y = j / size;
		vec4 v1 = texelFetch( boneTexture, ivec2( x, y ), 0 );
		vec4 v2 = texelFetch( boneTexture, ivec2( x + 1, y ), 0 );
		vec4 v3 = texelFetch( boneTexture, ivec2( x + 2, y ), 0 );
		vec4 v4 = texelFetch( boneTexture, ivec2( x + 3, y ), 0 );
		return mat4( v1, v2, v3, v4 );
	}
#endif`,wv=`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,Rv=`#ifdef USE_SKINNING
	mat4 skinMatrix = mat4( 0.0 );
	skinMatrix += skinWeight.x * boneMatX;
	skinMatrix += skinWeight.y * boneMatY;
	skinMatrix += skinWeight.z * boneMatZ;
	skinMatrix += skinWeight.w * boneMatW;
	skinMatrix = bindMatrixInverse * skinMatrix * bindMatrix;
	objectNormal = vec4( skinMatrix * vec4( objectNormal, 0.0 ) ).xyz;
	#ifdef USE_TANGENT
		objectTangent = vec4( skinMatrix * vec4( objectTangent, 0.0 ) ).xyz;
	#endif
#endif`,Cv=`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,Pv=`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,Dv=`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,Lv=`#ifndef saturate
#define saturate( a ) clamp( a, 0.0, 1.0 )
#endif
uniform float toneMappingExposure;
vec3 LinearToneMapping( vec3 color ) {
	return saturate( toneMappingExposure * color );
}
vec3 ReinhardToneMapping( vec3 color ) {
	color *= toneMappingExposure;
	return saturate( color / ( vec3( 1.0 ) + color ) );
}
vec3 CineonToneMapping( vec3 color ) {
	color *= toneMappingExposure;
	color = max( vec3( 0.0 ), color - 0.004 );
	return pow( ( color * ( 6.2 * color + 0.5 ) ) / ( color * ( 6.2 * color + 1.7 ) + 0.06 ), vec3( 2.2 ) );
}
vec3 RRTAndODTFit( vec3 v ) {
	vec3 a = v * ( v + 0.0245786 ) - 0.000090537;
	vec3 b = v * ( 0.983729 * v + 0.4329510 ) + 0.238081;
	return a / b;
}
vec3 ACESFilmicToneMapping( vec3 color ) {
	const mat3 ACESInputMat = mat3(
		vec3( 0.59719, 0.07600, 0.02840 ),		vec3( 0.35458, 0.90834, 0.13383 ),
		vec3( 0.04823, 0.01566, 0.83777 )
	);
	const mat3 ACESOutputMat = mat3(
		vec3(  1.60475, -0.10208, -0.00327 ),		vec3( -0.53108,  1.10813, -0.07276 ),
		vec3( -0.07367, -0.00605,  1.07602 )
	);
	color *= toneMappingExposure / 0.6;
	color = ACESInputMat * color;
	color = RRTAndODTFit( color );
	color = ACESOutputMat * color;
	return saturate( color );
}
const mat3 LINEAR_REC2020_TO_LINEAR_SRGB = mat3(
	vec3( 1.6605, - 0.1246, - 0.0182 ),
	vec3( - 0.5876, 1.1329, - 0.1006 ),
	vec3( - 0.0728, - 0.0083, 1.1187 )
);
const mat3 LINEAR_SRGB_TO_LINEAR_REC2020 = mat3(
	vec3( 0.6274, 0.0691, 0.0164 ),
	vec3( 0.3293, 0.9195, 0.0880 ),
	vec3( 0.0433, 0.0113, 0.8956 )
);
vec3 agxDefaultContrastApprox( vec3 x ) {
	vec3 x2 = x * x;
	vec3 x4 = x2 * x2;
	return + 15.5 * x4 * x2
		- 40.14 * x4 * x
		+ 31.96 * x4
		- 6.868 * x2 * x
		+ 0.4298 * x2
		+ 0.1191 * x
		- 0.00232;
}
vec3 AgXToneMapping( vec3 color ) {
	const mat3 AgXInsetMatrix = mat3(
		vec3( 0.856627153315983, 0.137318972929847, 0.11189821299995 ),
		vec3( 0.0951212405381588, 0.761241990602591, 0.0767994186031903 ),
		vec3( 0.0482516061458583, 0.101439036467562, 0.811302368396859 )
	);
	const mat3 AgXOutsetMatrix = mat3(
		vec3( 1.1271005818144368, - 0.1413297634984383, - 0.14132976349843826 ),
		vec3( - 0.11060664309660323, 1.157823702216272, - 0.11060664309660294 ),
		vec3( - 0.016493938717834573, - 0.016493938717834257, 1.2519364065950405 )
	);
	const float AgxMinEv = - 12.47393;	const float AgxMaxEv = 4.026069;
	color *= toneMappingExposure;
	color = LINEAR_SRGB_TO_LINEAR_REC2020 * color;
	color = AgXInsetMatrix * color;
	color = max( color, 1e-10 );	color = log2( color );
	color = ( color - AgxMinEv ) / ( AgxMaxEv - AgxMinEv );
	color = clamp( color, 0.0, 1.0 );
	color = agxDefaultContrastApprox( color );
	color = AgXOutsetMatrix * color;
	color = pow( max( vec3( 0.0 ), color ), vec3( 2.2 ) );
	color = LINEAR_REC2020_TO_LINEAR_SRGB * color;
	color = clamp( color, 0.0, 1.0 );
	return color;
}
vec3 NeutralToneMapping( vec3 color ) {
	const float StartCompression = 0.8 - 0.04;
	const float Desaturation = 0.15;
	color *= toneMappingExposure;
	float x = min( color.r, min( color.g, color.b ) );
	float offset = x < 0.08 ? x - 6.25 * x * x : 0.04;
	color -= offset;
	float peak = max( color.r, max( color.g, color.b ) );
	if ( peak < StartCompression ) return color;
	float d = 1. - StartCompression;
	float newPeak = 1. - d * d / ( peak + d - StartCompression );
	color *= newPeak / peak;
	float g = 1. - 1. / ( Desaturation * ( peak - newPeak ) + 1. );
	return mix( color, vec3( newPeak ), g );
}
vec3 CustomToneMapping( vec3 color ) { return color; }`,Nv=`#ifdef USE_TRANSMISSION
	material.transmission = transmission;
	material.transmissionAlpha = 1.0;
	material.thickness = thickness;
	material.attenuationDistance = attenuationDistance;
	material.attenuationColor = attenuationColor;
	#ifdef USE_TRANSMISSIONMAP
		material.transmission *= texture2D( transmissionMap, vTransmissionMapUv ).r;
	#endif
	#ifdef USE_THICKNESSMAP
		material.thickness *= texture2D( thicknessMap, vThicknessMapUv ).g;
	#endif
	vec3 pos = vWorldPosition;
	vec3 v = normalize( cameraPosition - pos );
	vec3 n = transformNormalByInverseViewMatrix( normal, viewMatrix );
	vec4 transmitted = getIBLVolumeRefraction(
		n, v, material.roughness, material.diffuseContribution, material.specularColorBlended, material.specularF90,
		pos, modelMatrix, viewMatrix, projectionMatrix, material.dispersion, material.ior, material.thickness,
		material.attenuationColor, material.attenuationDistance );
	material.transmissionAlpha = mix( material.transmissionAlpha, transmitted.a, material.transmission );
	totalDiffuse = mix( totalDiffuse, transmitted.rgb, material.transmission );
#endif`,Iv=`#ifdef USE_TRANSMISSION
	uniform float transmission;
	uniform float thickness;
	uniform float attenuationDistance;
	uniform vec3 attenuationColor;
	#ifdef USE_TRANSMISSIONMAP
		uniform sampler2D transmissionMap;
	#endif
	#ifdef USE_THICKNESSMAP
		uniform sampler2D thicknessMap;
	#endif
	uniform vec2 transmissionSamplerSize;
	uniform sampler2D transmissionSamplerMap;
	uniform mat4 modelMatrix;
	uniform mat4 projectionMatrix;
	varying vec3 vWorldPosition;
	float w0( float a ) {
		return ( 1.0 / 6.0 ) * ( a * ( a * ( - a + 3.0 ) - 3.0 ) + 1.0 );
	}
	float w1( float a ) {
		return ( 1.0 / 6.0 ) * ( a *  a * ( 3.0 * a - 6.0 ) + 4.0 );
	}
	float w2( float a ){
		return ( 1.0 / 6.0 ) * ( a * ( a * ( - 3.0 * a + 3.0 ) + 3.0 ) + 1.0 );
	}
	float w3( float a ) {
		return ( 1.0 / 6.0 ) * ( a * a * a );
	}
	float g0( float a ) {
		return w0( a ) + w1( a );
	}
	float g1( float a ) {
		return w2( a ) + w3( a );
	}
	float h0( float a ) {
		return - 1.0 + w1( a ) / ( w0( a ) + w1( a ) );
	}
	float h1( float a ) {
		return 1.0 + w3( a ) / ( w2( a ) + w3( a ) );
	}
	vec4 bicubic( sampler2D tex, vec2 uv, vec4 texelSize, float lod ) {
		uv = uv * texelSize.zw + 0.5;
		vec2 iuv = floor( uv );
		vec2 fuv = fract( uv );
		float g0x = g0( fuv.x );
		float g1x = g1( fuv.x );
		float h0x = h0( fuv.x );
		float h1x = h1( fuv.x );
		float h0y = h0( fuv.y );
		float h1y = h1( fuv.y );
		vec2 p0 = ( vec2( iuv.x + h0x, iuv.y + h0y ) - 0.5 ) * texelSize.xy;
		vec2 p1 = ( vec2( iuv.x + h1x, iuv.y + h0y ) - 0.5 ) * texelSize.xy;
		vec2 p2 = ( vec2( iuv.x + h0x, iuv.y + h1y ) - 0.5 ) * texelSize.xy;
		vec2 p3 = ( vec2( iuv.x + h1x, iuv.y + h1y ) - 0.5 ) * texelSize.xy;
		return g0( fuv.y ) * ( g0x * textureLod( tex, p0, lod ) + g1x * textureLod( tex, p1, lod ) ) +
			g1( fuv.y ) * ( g0x * textureLod( tex, p2, lod ) + g1x * textureLod( tex, p3, lod ) );
	}
	vec4 textureBicubic( sampler2D sampler, vec2 uv, float lod ) {
		vec2 fLodSize = vec2( textureSize( sampler, int( lod ) ) );
		vec2 cLodSize = vec2( textureSize( sampler, int( lod + 1.0 ) ) );
		vec2 fLodSizeInv = 1.0 / fLodSize;
		vec2 cLodSizeInv = 1.0 / cLodSize;
		vec4 fSample = bicubic( sampler, uv, vec4( fLodSizeInv, fLodSize ), floor( lod ) );
		vec4 cSample = bicubic( sampler, uv, vec4( cLodSizeInv, cLodSize ), ceil( lod ) );
		return mix( fSample, cSample, fract( lod ) );
	}
	vec3 getVolumeTransmissionRay( const in vec3 n, const in vec3 v, const in float thickness, const in float ior, const in mat4 modelMatrix ) {
		vec3 refractionVector = refract( - v, normalize( n ), 1.0 / ior );
		vec3 modelScale;
		modelScale.x = length( vec3( modelMatrix[ 0 ].xyz ) );
		modelScale.y = length( vec3( modelMatrix[ 1 ].xyz ) );
		modelScale.z = length( vec3( modelMatrix[ 2 ].xyz ) );
		return normalize( refractionVector ) * thickness * modelScale;
	}
	float applyIorToRoughness( const in float roughness, const in float ior ) {
		return roughness * clamp( ior * 2.0 - 2.0, 0.0, 1.0 );
	}
	vec4 getTransmissionSample( const in vec2 fragCoord, const in float roughness, const in float ior ) {
		float lod = log2( transmissionSamplerSize.x ) * applyIorToRoughness( roughness, ior );
		return textureBicubic( transmissionSamplerMap, fragCoord.xy, lod );
	}
	vec3 volumeAttenuation( const in float transmissionDistance, const in vec3 attenuationColor, const in float attenuationDistance ) {
		if ( isinf( attenuationDistance ) ) {
			return vec3( 1.0 );
		} else {
			vec3 attenuationCoefficient = -log( attenuationColor ) / attenuationDistance;
			vec3 transmittance = exp( - attenuationCoefficient * transmissionDistance );			return transmittance;
		}
	}
	vec4 getIBLVolumeRefraction( const in vec3 n, const in vec3 v, const in float roughness, const in vec3 diffuseColor,
		const in vec3 specularColor, const in float specularF90, const in vec3 position, const in mat4 modelMatrix,
		const in mat4 viewMatrix, const in mat4 projMatrix, const in float dispersion, const in float ior, const in float thickness,
		const in vec3 attenuationColor, const in float attenuationDistance ) {
		vec4 transmittedLight;
		vec3 transmittance;
		#ifdef USE_DISPERSION
			float halfSpread = ( ior - 1.0 ) * 0.025 * dispersion;
			vec3 iors = vec3( ior - halfSpread, ior, ior + halfSpread );
			for ( int i = 0; i < 3; i ++ ) {
				vec3 transmissionRay = getVolumeTransmissionRay( n, v, thickness, iors[ i ], modelMatrix );
				vec3 refractedRayExit = position + transmissionRay;
				vec4 ndcPos = projMatrix * viewMatrix * vec4( refractedRayExit, 1.0 );
				vec2 refractionCoords = ndcPos.xy / ndcPos.w;
				refractionCoords += 1.0;
				refractionCoords /= 2.0;
				vec4 transmissionSample = getTransmissionSample( refractionCoords, roughness, iors[ i ] );
				transmittedLight[ i ] = transmissionSample[ i ];
				transmittedLight.a += transmissionSample.a;
				transmittance[ i ] = diffuseColor[ i ] * volumeAttenuation( length( transmissionRay ), attenuationColor, attenuationDistance )[ i ];
			}
			transmittedLight.a /= 3.0;
		#else
			vec3 transmissionRay = getVolumeTransmissionRay( n, v, thickness, ior, modelMatrix );
			vec3 refractedRayExit = position + transmissionRay;
			vec4 ndcPos = projMatrix * viewMatrix * vec4( refractedRayExit, 1.0 );
			vec2 refractionCoords = ndcPos.xy / ndcPos.w;
			refractionCoords += 1.0;
			refractionCoords /= 2.0;
			transmittedLight = getTransmissionSample( refractionCoords, roughness, ior );
			transmittance = diffuseColor * volumeAttenuation( length( transmissionRay ), attenuationColor, attenuationDistance );
		#endif
		vec3 attenuatedColor = transmittance * transmittedLight.rgb;
		vec3 F = EnvironmentBRDF( n, v, specularColor, specularF90, roughness );
		float transmittanceFactor = ( transmittance.r + transmittance.g + transmittance.b ) / 3.0;
		return vec4( ( 1.0 - F ) * attenuatedColor, 1.0 - ( 1.0 - transmittedLight.a ) * transmittanceFactor );
	}
#endif`,Uv=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
	varying vec2 vUv;
#endif
#ifdef USE_MAP
	varying vec2 vMapUv;
#endif
#ifdef USE_ALPHAMAP
	varying vec2 vAlphaMapUv;
#endif
#ifdef USE_LIGHTMAP
	varying vec2 vLightMapUv;
#endif
#ifdef USE_AOMAP
	varying vec2 vAoMapUv;
#endif
#ifdef USE_BUMPMAP
	varying vec2 vBumpMapUv;
#endif
#ifdef USE_NORMALMAP
	varying vec2 vNormalMapUv;
#endif
#ifdef USE_EMISSIVEMAP
	varying vec2 vEmissiveMapUv;
#endif
#ifdef USE_METALNESSMAP
	varying vec2 vMetalnessMapUv;
#endif
#ifdef USE_ROUGHNESSMAP
	varying vec2 vRoughnessMapUv;
#endif
#ifdef USE_DIFFUSE_ROUGHNESSMAP
	varying vec2 vDiffuseRoughnessMapUv;
#endif
#ifdef USE_ANISOTROPYMAP
	varying vec2 vAnisotropyMapUv;
#endif
#ifdef USE_CLEARCOATMAP
	varying vec2 vClearcoatMapUv;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	varying vec2 vClearcoatNormalMapUv;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	varying vec2 vClearcoatRoughnessMapUv;
#endif
#ifdef USE_IRIDESCENCEMAP
	varying vec2 vIridescenceMapUv;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	varying vec2 vIridescenceThicknessMapUv;
#endif
#ifdef USE_SHEEN_COLORMAP
	varying vec2 vSheenColorMapUv;
#endif
#ifdef USE_SHEEN_ROUGHNESSMAP
	varying vec2 vSheenRoughnessMapUv;
#endif
#ifdef USE_SPECULARMAP
	varying vec2 vSpecularMapUv;
#endif
#ifdef USE_SPECULAR_COLORMAP
	varying vec2 vSpecularColorMapUv;
#endif
#ifdef USE_SPECULAR_INTENSITYMAP
	varying vec2 vSpecularIntensityMapUv;
#endif
#ifdef USE_TRANSMISSIONMAP
	uniform mat3 transmissionMapTransform;
	varying vec2 vTransmissionMapUv;
#endif
#ifdef USE_THICKNESSMAP
	uniform mat3 thicknessMapTransform;
	varying vec2 vThicknessMapUv;
#endif`,Ov=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
	varying vec2 vUv;
#endif
#ifdef USE_MAP
	uniform mat3 mapTransform;
	varying vec2 vMapUv;
#endif
#ifdef USE_ALPHAMAP
	uniform mat3 alphaMapTransform;
	varying vec2 vAlphaMapUv;
#endif
#ifdef USE_LIGHTMAP
	uniform mat3 lightMapTransform;
	varying vec2 vLightMapUv;
#endif
#ifdef USE_AOMAP
	uniform mat3 aoMapTransform;
	varying vec2 vAoMapUv;
#endif
#ifdef USE_BUMPMAP
	uniform mat3 bumpMapTransform;
	varying vec2 vBumpMapUv;
#endif
#ifdef USE_NORMALMAP
	uniform mat3 normalMapTransform;
	varying vec2 vNormalMapUv;
#endif
#ifdef USE_DISPLACEMENTMAP
	uniform mat3 displacementMapTransform;
	varying vec2 vDisplacementMapUv;
#endif
#ifdef USE_EMISSIVEMAP
	uniform mat3 emissiveMapTransform;
	varying vec2 vEmissiveMapUv;
#endif
#ifdef USE_METALNESSMAP
	uniform mat3 metalnessMapTransform;
	varying vec2 vMetalnessMapUv;
#endif
#ifdef USE_ROUGHNESSMAP
	uniform mat3 roughnessMapTransform;
	varying vec2 vRoughnessMapUv;
#endif
#ifdef USE_DIFFUSE_ROUGHNESSMAP
	uniform mat3 diffuseRoughnessMapTransform;
	varying vec2 vDiffuseRoughnessMapUv;
#endif
#ifdef USE_ANISOTROPYMAP
	uniform mat3 anisotropyMapTransform;
	varying vec2 vAnisotropyMapUv;
#endif
#ifdef USE_CLEARCOATMAP
	uniform mat3 clearcoatMapTransform;
	varying vec2 vClearcoatMapUv;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform mat3 clearcoatNormalMapTransform;
	varying vec2 vClearcoatNormalMapUv;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform mat3 clearcoatRoughnessMapTransform;
	varying vec2 vClearcoatRoughnessMapUv;
#endif
#ifdef USE_SHEEN_COLORMAP
	uniform mat3 sheenColorMapTransform;
	varying vec2 vSheenColorMapUv;
#endif
#ifdef USE_SHEEN_ROUGHNESSMAP
	uniform mat3 sheenRoughnessMapTransform;
	varying vec2 vSheenRoughnessMapUv;
#endif
#ifdef USE_IRIDESCENCEMAP
	uniform mat3 iridescenceMapTransform;
	varying vec2 vIridescenceMapUv;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform mat3 iridescenceThicknessMapTransform;
	varying vec2 vIridescenceThicknessMapUv;
#endif
#ifdef USE_SPECULARMAP
	uniform mat3 specularMapTransform;
	varying vec2 vSpecularMapUv;
#endif
#ifdef USE_SPECULAR_COLORMAP
	uniform mat3 specularColorMapTransform;
	varying vec2 vSpecularColorMapUv;
#endif
#ifdef USE_SPECULAR_INTENSITYMAP
	uniform mat3 specularIntensityMapTransform;
	varying vec2 vSpecularIntensityMapUv;
#endif
#ifdef USE_TRANSMISSIONMAP
	uniform mat3 transmissionMapTransform;
	varying vec2 vTransmissionMapUv;
#endif
#ifdef USE_THICKNESSMAP
	uniform mat3 thicknessMapTransform;
	varying vec2 vThicknessMapUv;
#endif`,Fv=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
	vUv = vec3( uv, 1 ).xy;
#endif
#ifdef USE_MAP
	vMapUv = ( mapTransform * vec3( MAP_UV, 1 ) ).xy;
#endif
#ifdef USE_ALPHAMAP
	vAlphaMapUv = ( alphaMapTransform * vec3( ALPHAMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_LIGHTMAP
	vLightMapUv = ( lightMapTransform * vec3( LIGHTMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_AOMAP
	vAoMapUv = ( aoMapTransform * vec3( AOMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_BUMPMAP
	vBumpMapUv = ( bumpMapTransform * vec3( BUMPMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_NORMALMAP
	vNormalMapUv = ( normalMapTransform * vec3( NORMALMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_DISPLACEMENTMAP
	vDisplacementMapUv = ( displacementMapTransform * vec3( DISPLACEMENTMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_EMISSIVEMAP
	vEmissiveMapUv = ( emissiveMapTransform * vec3( EMISSIVEMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_METALNESSMAP
	vMetalnessMapUv = ( metalnessMapTransform * vec3( METALNESSMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_ROUGHNESSMAP
	vRoughnessMapUv = ( roughnessMapTransform * vec3( ROUGHNESSMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_DIFFUSE_ROUGHNESSMAP
	vDiffuseRoughnessMapUv = ( diffuseRoughnessMapTransform * vec3( DIFFUSE_ROUGHNESSMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_ANISOTROPYMAP
	vAnisotropyMapUv = ( anisotropyMapTransform * vec3( ANISOTROPYMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_CLEARCOATMAP
	vClearcoatMapUv = ( clearcoatMapTransform * vec3( CLEARCOATMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	vClearcoatNormalMapUv = ( clearcoatNormalMapTransform * vec3( CLEARCOAT_NORMALMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	vClearcoatRoughnessMapUv = ( clearcoatRoughnessMapTransform * vec3( CLEARCOAT_ROUGHNESSMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_IRIDESCENCEMAP
	vIridescenceMapUv = ( iridescenceMapTransform * vec3( IRIDESCENCEMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	vIridescenceThicknessMapUv = ( iridescenceThicknessMapTransform * vec3( IRIDESCENCE_THICKNESSMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_SHEEN_COLORMAP
	vSheenColorMapUv = ( sheenColorMapTransform * vec3( SHEEN_COLORMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_SHEEN_ROUGHNESSMAP
	vSheenRoughnessMapUv = ( sheenRoughnessMapTransform * vec3( SHEEN_ROUGHNESSMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_SPECULARMAP
	vSpecularMapUv = ( specularMapTransform * vec3( SPECULARMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_SPECULAR_COLORMAP
	vSpecularColorMapUv = ( specularColorMapTransform * vec3( SPECULAR_COLORMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_SPECULAR_INTENSITYMAP
	vSpecularIntensityMapUv = ( specularIntensityMapTransform * vec3( SPECULAR_INTENSITYMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_TRANSMISSIONMAP
	vTransmissionMapUv = ( transmissionMapTransform * vec3( TRANSMISSIONMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_THICKNESSMAP
	vThicknessMapUv = ( thicknessMapTransform * vec3( THICKNESSMAP_UV, 1 ) ).xy;
#endif`,Bv=`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`;const zv=`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,kv=`uniform sampler2D t2D;
uniform float backgroundIntensity;
varying vec2 vUv;
void main() {
	vec4 texColor = texture2D( t2D, vUv );
	#ifdef DECODE_VIDEO_TEXTURE
		texColor = vec4( mix( pow( texColor.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), texColor.rgb * 0.0773993808, vec3( lessThanEqual( texColor.rgb, vec3( 0.04045 ) ) ) ), texColor.w );
	#endif
	texColor.rgb *= backgroundIntensity;
	gl_FragColor = texColor;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,Gv=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,Hv=`uniform float backgroundBlurriness;
uniform float backgroundIntensity;
uniform mat3 backgroundRotation;
varying vec3 vWorldDirection;
#include <envmap_common_pars_fragment>
void main() {
	#ifdef ENVMAP_TYPE_PMREM
		vec4 texColor = textureLod( envMap, backgroundRotation * vWorldDirection, roughnessToMip( backgroundBlurriness ) );
	#else
		vec4 texColor = textureCube( envMap, backgroundRotation * vWorldDirection );
	#endif
	texColor.rgb *= backgroundIntensity;
	gl_FragColor = texColor;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,Vv=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,Wv=`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,Xv=`#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
varying vec2 vHighPrecisionZW;
void main() {
	#include <uv_vertex>
	#include <batching_vertex>
	#include <skinbase_vertex>
	#include <morphinstance_vertex>
	#ifdef USE_DISPLACEMENTMAP
		#include <beginnormal_vertex>
		#include <morphnormal_vertex>
		#include <skinnormal_vertex>
	#endif
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	vHighPrecisionZW = gl_Position.zw;
}`,qv=`#if DEPTH_PACKING == 3200
	uniform float opacity;
#endif
#include <common>
#include <packing>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
varying vec2 vHighPrecisionZW;
void main() {
	vec4 diffuseColor = vec4( 1.0 );
	#include <clipping_planes_fragment>
	#if DEPTH_PACKING == 3200
		diffuseColor.a = opacity;
	#endif
	#include <map_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <logdepthbuf_fragment>
	#ifdef USE_REVERSED_DEPTH_BUFFER
		float fragCoordZ = vHighPrecisionZW[ 0 ] / vHighPrecisionZW[ 1 ];
	#else
		float fragCoordZ = 0.5 * vHighPrecisionZW[ 0 ] / vHighPrecisionZW[ 1 ] + 0.5;
	#endif
	#if DEPTH_PACKING == 3200
		gl_FragColor = vec4( vec3( 1.0 - fragCoordZ ), opacity );
	#elif DEPTH_PACKING == 3201
		gl_FragColor = packDepthToRGBA( fragCoordZ );
	#elif DEPTH_PACKING == 3202
		gl_FragColor = vec4( packDepthToRGB( fragCoordZ ), 1.0 );
	#elif DEPTH_PACKING == 3203
		gl_FragColor = vec4( packDepthToRG( fragCoordZ ), 0.0, 1.0 );
	#endif
}`,Yv=`#define DISTANCE
varying vec3 vWorldPosition;
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <batching_vertex>
	#include <skinbase_vertex>
	#include <morphinstance_vertex>
	#ifdef USE_DISPLACEMENTMAP
		#include <beginnormal_vertex>
		#include <morphnormal_vertex>
		#include <skinnormal_vertex>
	#endif
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <worldpos_vertex>
	#include <clipping_planes_vertex>
	vWorldPosition = worldPosition.xyz;
}`,Kv=`#define DISTANCE
uniform vec3 referencePosition;
uniform float nearDistance;
uniform float farDistance;
varying vec3 vWorldPosition;
#include <common>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( 1.0 );
	#include <clipping_planes_fragment>
	#include <map_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	float dist = length( vWorldPosition - referencePosition );
	dist = ( dist - nearDistance ) / ( farDistance - nearDistance );
	dist = saturate( dist );
	gl_FragColor = vec4( dist, 0.0, 0.0, 1.0 );
}`,Zv=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,Jv=`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,Qv=`uniform float scale;
attribute float lineDistance;
varying float vLineDistance;
#include <common>
#include <uv_pars_vertex>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <morphtarget_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	vLineDistance = scale * lineDistance;
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	#include <fog_vertex>
}`,$v=`uniform vec3 diffuse;
uniform float opacity;
uniform float dashSize;
uniform float totalSize;
varying float vLineDistance;
#include <common>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <fog_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	if ( mod( vLineDistance, totalSize ) > dashSize ) {
		discard;
	}
	vec3 outgoingLight = vec3( 0.0 );
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	outgoingLight = diffuseColor.rgb;
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
}`,jv=`#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <envmap_pars_vertex>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <batching_vertex>
	#if defined ( USE_ENVMAP ) || defined ( USE_SKINNING )
		#include <beginnormal_vertex>
		#include <morphnormal_vertex>
		#include <skinbase_vertex>
		#include <skinnormal_vertex>
		#include <defaultnormal_vertex>
	#endif
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	#include <worldpos_vertex>
	#include <envmap_vertex>
	#include <fog_vertex>
}`,ex=`uniform vec3 diffuse;
uniform float opacity;
#ifndef FLAT_SHADED
	varying vec3 vNormal;
#endif
#include <common>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <aomap_pars_fragment>
#include <lightmap_pars_fragment>
#include <envmap_common_pars_fragment>
#include <envmap_pars_fragment>
#include <fog_pars_fragment>
#include <specularmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <specularmap_fragment>
	ReflectedLight reflectedLight = ReflectedLight( vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ) );
	#ifdef USE_LIGHTMAP
		vec4 lightMapTexel = texture2D( lightMap, vLightMapUv );
		reflectedLight.indirectDiffuse += lightMapTexel.rgb * lightMapIntensity * RECIPROCAL_PI;
	#else
		reflectedLight.indirectDiffuse += vec3( 1.0 );
	#endif
	#include <aomap_fragment>
	reflectedLight.indirectDiffuse *= diffuseColor.rgb;
	vec3 outgoingLight = reflectedLight.indirectDiffuse;
	#include <envmap_fragment>
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`,tx=`#define LAMBERT
varying vec3 vViewPosition;
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <envmap_pars_vertex>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <normal_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <shadowmap_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <normal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	vViewPosition = - mvPosition.xyz;
	#include <worldpos_vertex>
	#include <envmap_vertex>
	#include <shadowmap_vertex>
	#include <fog_vertex>
}`,ix=`#define LAMBERT
uniform vec3 diffuse;
uniform vec3 emissive;
uniform float opacity;
#include <common>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <aomap_pars_fragment>
#include <lightmap_pars_fragment>
#include <emissivemap_pars_fragment>
#include <envmap_common_pars_fragment>
#include <envmap_pars_fragment>
#include <envmap_physical_pars_fragment>
#include <fog_pars_fragment>
#include <bsdfs>
#include <lights_pars_begin>
#include <normal_pars_fragment>
#include <lights_lambert_pars_fragment>
#include <shadowmap_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <specularmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	ReflectedLight reflectedLight = ReflectedLight( vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ) );
	vec3 totalEmissiveRadiance = emissive;
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <specularmap_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	#include <emissivemap_fragment>
	#include <lights_lambert_fragment>
	#include <lights_fragment_begin>
	#include <lights_fragment_maps>
	#include <lights_fragment_end>
	#include <aomap_fragment>
	vec3 outgoingLight = reflectedLight.directDiffuse + reflectedLight.indirectDiffuse + totalEmissiveRadiance;
	#include <envmap_fragment>
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`,nx=`#define MATCAP
varying vec3 vViewPosition;
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <color_pars_vertex>
#include <displacementmap_pars_vertex>
#include <fog_pars_vertex>
#include <normal_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <normal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	#include <fog_vertex>
	vViewPosition = - mvPosition.xyz;
}`,rx=`#define MATCAP
uniform vec3 diffuse;
uniform float opacity;
uniform sampler2D matcap;
varying vec3 vViewPosition;
#include <common>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <fog_pars_fragment>
#include <normal_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	vec3 viewDir = normalize( vViewPosition );
	vec3 x = normalize( vec3( viewDir.z, 0.0, - viewDir.x ) );
	vec3 y = cross( viewDir, x );
	vec2 uv = vec2( dot( x, normal ), dot( y, normal ) ) * 0.495 + 0.5;
	#ifdef USE_MATCAP
		vec4 matcapColor = texture2D( matcap, uv );
	#else
		vec4 matcapColor = vec4( vec3( mix( 0.2, 0.8, uv.y ) ), 1.0 );
	#endif
	vec3 outgoingLight = diffuseColor.rgb * matcapColor.rgb;
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`,sx=`#define NORMAL
#if defined( FLAT_SHADED ) || defined( USE_BUMPMAP ) || defined( USE_NORMALMAP_TANGENTSPACE )
	varying vec3 vViewPosition;
#endif
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <normal_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphinstance_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <normal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
#if defined( FLAT_SHADED ) || defined( USE_BUMPMAP ) || defined( USE_NORMALMAP_TANGENTSPACE )
	vViewPosition = - mvPosition.xyz;
#endif
}`,ax=`#define NORMAL
uniform float opacity;
#if defined( FLAT_SHADED ) || defined( USE_BUMPMAP ) || defined( USE_NORMALMAP_TANGENTSPACE )
	varying vec3 vViewPosition;
#endif
#include <uv_pars_fragment>
#include <normal_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( 0.0, 0.0, 0.0, opacity );
	#include <clipping_planes_fragment>
	#include <logdepthbuf_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	gl_FragColor = vec4( normalize( normal ) * 0.5 + 0.5, diffuseColor.a );
	#ifdef OPAQUE
		gl_FragColor.a = 1.0;
	#endif
}`,ox=`#define PHONG
varying vec3 vViewPosition;
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <envmap_pars_vertex>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <normal_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <shadowmap_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphcolor_vertex>
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphinstance_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <normal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	vViewPosition = - mvPosition.xyz;
	#include <worldpos_vertex>
	#include <envmap_vertex>
	#include <shadowmap_vertex>
	#include <fog_vertex>
}`,lx=`#define PHONG
uniform vec3 diffuse;
uniform vec3 emissive;
uniform vec3 specular;
uniform float shininess;
uniform float opacity;
#include <common>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <aomap_pars_fragment>
#include <lightmap_pars_fragment>
#include <emissivemap_pars_fragment>
#include <envmap_common_pars_fragment>
#include <envmap_pars_fragment>
#include <envmap_physical_pars_fragment>
#include <fog_pars_fragment>
#include <bsdfs>
#include <lights_pars_begin>
#include <normal_pars_fragment>
#include <lights_phong_pars_fragment>
#include <shadowmap_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <specularmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	ReflectedLight reflectedLight = ReflectedLight( vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ) );
	vec3 totalEmissiveRadiance = emissive;
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <specularmap_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	#include <emissivemap_fragment>
	#include <lights_phong_fragment>
	#include <lights_fragment_begin>
	#include <lights_fragment_maps>
	#include <lights_fragment_end>
	#include <aomap_fragment>
	vec3 outgoingLight = reflectedLight.directDiffuse + reflectedLight.indirectDiffuse + reflectedLight.directSpecular + reflectedLight.indirectSpecular + totalEmissiveRadiance;
	#include <envmap_fragment>
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`,cx=`#define STANDARD
varying vec3 vViewPosition;
#ifdef USE_TRANSMISSION
	varying vec3 vWorldPosition;
#endif
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <normal_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <shadowmap_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <normal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	vViewPosition = - mvPosition.xyz;
	#include <worldpos_vertex>
	#include <shadowmap_vertex>
	#include <fog_vertex>
#ifdef USE_TRANSMISSION
	vWorldPosition = worldPosition.xyz;
#endif
}`,ux=`#define STANDARD
#ifdef PHYSICAL
	#define IOR
	#define USE_SPECULAR
#endif
uniform vec3 diffuse;
uniform vec3 emissive;
uniform float roughness;
uniform float metalness;
uniform float opacity;
#ifdef IOR
	uniform float ior;
#endif
#ifdef USE_SPECULAR
	uniform float specularIntensity;
	uniform vec3 specularColor;
	#ifdef USE_SPECULAR_COLORMAP
		uniform sampler2D specularColorMap;
	#endif
	#ifdef USE_SPECULAR_INTENSITYMAP
		uniform sampler2D specularIntensityMap;
	#endif
#endif
#ifdef USE_CLEARCOAT
	uniform float clearcoat;
	uniform float clearcoatRoughness;
#endif
#ifdef USE_DIFFUSE_ROUGHNESS
	uniform float diffuseRoughness;
	#ifdef USE_DIFFUSE_ROUGHNESSMAP
		uniform sampler2D diffuseRoughnessMap;
	#endif
#endif
#ifdef USE_DISPERSION
	uniform float dispersion;
#endif
#ifdef USE_RETROREFLECTION
	uniform float retroreflectivity;
#endif
#ifdef USE_IRIDESCENCE
	uniform float iridescence;
	uniform float iridescenceIOR;
	uniform float iridescenceThicknessMinimum;
	uniform float iridescenceThicknessMaximum;
#endif
#ifdef USE_SHEEN
	uniform vec3 sheenColor;
	uniform float sheenRoughness;
	#ifdef USE_SHEEN_COLORMAP
		uniform sampler2D sheenColorMap;
	#endif
	#ifdef USE_SHEEN_ROUGHNESSMAP
		uniform sampler2D sheenRoughnessMap;
	#endif
#endif
#ifdef USE_ANISOTROPY
	uniform vec2 anisotropyVector;
	#ifdef USE_ANISOTROPYMAP
		uniform sampler2D anisotropyMap;
	#endif
#endif
varying vec3 vViewPosition;
#include <common>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <aomap_pars_fragment>
#include <lightmap_pars_fragment>
#include <emissivemap_pars_fragment>
#include <iridescence_fragment>
#include <envmap_common_pars_fragment>
#include <envmap_physical_pars_fragment>
#include <fog_pars_fragment>
#include <lights_pars_begin>
#include <normal_pars_fragment>
#include <lights_physical_pars_fragment>
#include <transmission_pars_fragment>
#include <shadowmap_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <clearcoat_pars_fragment>
#include <iridescence_pars_fragment>
#include <roughnessmap_pars_fragment>
#include <metalnessmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	ReflectedLight reflectedLight = ReflectedLight( vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ) );
	vec3 totalEmissiveRadiance = emissive;
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <roughnessmap_fragment>
	#include <metalnessmap_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	#include <clearcoat_normal_fragment_begin>
	#include <clearcoat_normal_fragment_maps>
	#include <emissivemap_fragment>
	#include <lights_physical_fragment>
	#include <lights_fragment_begin>
	#include <lights_fragment_maps>
	#include <lights_fragment_end>
	#include <aomap_fragment>
	vec3 totalDiffuse = reflectedLight.directDiffuse + reflectedLight.indirectDiffuse;
	vec3 totalSpecular = reflectedLight.directSpecular + reflectedLight.indirectSpecular;
	#include <transmission_fragment>
	vec3 outgoingLight = totalDiffuse + totalSpecular + totalEmissiveRadiance;
	#ifdef USE_SHEEN
 
		outgoingLight = outgoingLight + sheenSpecularDirect + sheenSpecularIndirect;
 
 	#endif
	#ifdef USE_CLEARCOAT
		float dotNVcc = saturate( dot( geometryClearcoatNormal, geometryViewDir ) );
		vec3 Fcc = F_Schlick( material.clearcoatF0, material.clearcoatF90, dotNVcc );
		outgoingLight = outgoingLight * ( 1.0 - material.clearcoat * Fcc ) + ( clearcoatSpecularDirect + clearcoatSpecularIndirect ) * material.clearcoat;
	#endif
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`,hx=`#define TOON
varying vec3 vViewPosition;
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <normal_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <shadowmap_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <normal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	vViewPosition = - mvPosition.xyz;
	#include <worldpos_vertex>
	#include <shadowmap_vertex>
	#include <fog_vertex>
}`,dx=`#define TOON
uniform vec3 diffuse;
uniform vec3 emissive;
uniform float opacity;
#include <common>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <aomap_pars_fragment>
#include <lightmap_pars_fragment>
#include <emissivemap_pars_fragment>
#include <gradientmap_pars_fragment>
#include <fog_pars_fragment>
#include <bsdfs>
#include <lights_pars_begin>
#include <normal_pars_fragment>
#include <lights_toon_pars_fragment>
#include <shadowmap_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	ReflectedLight reflectedLight = ReflectedLight( vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ) );
	vec3 totalEmissiveRadiance = emissive;
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	#include <emissivemap_fragment>
	#include <lights_toon_fragment>
	#include <lights_fragment_begin>
	#include <lights_fragment_maps>
	#include <lights_fragment_end>
	#include <aomap_fragment>
	vec3 outgoingLight = reflectedLight.directDiffuse + reflectedLight.indirectDiffuse + totalEmissiveRadiance;
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`,fx=`uniform float size;
uniform float scale;
#include <common>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <morphtarget_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
#ifdef USE_POINTS_UV
	varying vec2 vUv;
	uniform mat3 uvTransform;
#endif
void main() {
	#ifdef USE_POINTS_UV
		vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	#endif
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <project_vertex>
	gl_PointSize = size;
	#ifdef USE_SIZEATTENUATION
		bool isPerspective = isPerspectiveMatrix( projectionMatrix );
		if ( isPerspective ) gl_PointSize *= ( scale / - mvPosition.z );
	#endif
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	#include <worldpos_vertex>
	#include <fog_vertex>
}`,px=`uniform vec3 diffuse;
uniform float opacity;
#include <common>
#include <color_pars_fragment>
#include <map_particle_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <fog_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	vec3 outgoingLight = vec3( 0.0 );
	#include <logdepthbuf_fragment>
	#include <map_particle_fragment>
	#include <color_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	outgoingLight = diffuseColor.rgb;
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
}`,mx=`#include <common>
#include <batching_pars_vertex>
#include <fog_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <shadowmap_pars_vertex>
void main() {
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphinstance_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <worldpos_vertex>
	#include <shadowmap_vertex>
	#include <fog_vertex>
}`,_x=`uniform vec3 color;
uniform float opacity;
#include <common>
#include <fog_pars_fragment>
#include <bsdfs>
#include <lights_pars_begin>
#include <logdepthbuf_pars_fragment>
#include <shadowmap_pars_fragment>
#include <shadowmask_pars_fragment>
void main() {
	#include <logdepthbuf_fragment>
	gl_FragColor = vec4( color, opacity * ( 1.0 - getShadowMask() ) );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
}`,gx=`uniform float rotation;
uniform vec2 center;
#include <common>
#include <uv_pars_vertex>
#include <fog_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	vec4 mvPosition = modelViewMatrix[ 3 ];
	vec2 scale = vec2( length( modelMatrix[ 0 ].xyz ), length( modelMatrix[ 1 ].xyz ) );
	#ifndef USE_SIZEATTENUATION
		bool isPerspective = isPerspectiveMatrix( projectionMatrix );
		if ( isPerspective ) scale *= - mvPosition.z;
	#endif
	vec2 alignedPosition = ( position.xy - ( center - vec2( 0.5 ) ) ) * scale;
	vec2 rotatedPosition;
	rotatedPosition.x = cos( rotation ) * alignedPosition.x - sin( rotation ) * alignedPosition.y;
	rotatedPosition.y = sin( rotation ) * alignedPosition.x + cos( rotation ) * alignedPosition.y;
	mvPosition.xy += rotatedPosition;
	gl_Position = projectionMatrix * mvPosition;
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	#include <fog_vertex>
}`,vx=`uniform vec3 diffuse;
uniform float opacity;
#include <common>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <fog_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	vec3 outgoingLight = vec3( 0.0 );
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	outgoingLight = diffuseColor.rgb;
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
}`,et={alphahash_fragment:kg,alphahash_pars_fragment:Gg,alphamap_fragment:Hg,alphamap_pars_fragment:Vg,alphatest_fragment:Wg,alphatest_pars_fragment:Xg,aomap_fragment:qg,aomap_pars_fragment:Yg,batching_pars_vertex:Kg,batching_vertex:Zg,begin_vertex:Jg,beginnormal_vertex:Qg,bsdfs:$g,iridescence_fragment:jg,bumpmap_pars_fragment:e0,clipping_planes_fragment:t0,clipping_planes_pars_fragment:i0,clipping_planes_pars_vertex:n0,clipping_planes_vertex:r0,color_fragment:s0,color_pars_fragment:a0,color_pars_vertex:o0,color_vertex:l0,common:c0,defaultnormal_vertex:u0,displacementmap_pars_vertex:h0,displacementmap_vertex:d0,emissivemap_fragment:f0,emissivemap_pars_fragment:p0,colorspace_fragment:m0,colorspace_pars_fragment:_0,envmap_fragment:g0,envmap_common_pars_fragment:v0,envmap_pars_fragment:x0,envmap_pars_vertex:S0,envmap_physical_pars_fragment:D0,envmap_vertex:M0,fog_vertex:y0,fog_pars_vertex:b0,fog_fragment:E0,fog_pars_fragment:T0,gradientmap_pars_fragment:A0,lightmap_pars_fragment:w0,lights_lambert_fragment:R0,lights_lambert_pars_fragment:C0,lights_pars_begin:P0,lights_toon_fragment:L0,lights_toon_pars_fragment:N0,lights_phong_fragment:I0,lights_phong_pars_fragment:U0,lights_physical_fragment:O0,lights_physical_pars_fragment:F0,lights_fragment_begin:B0,lights_fragment_maps:z0,lights_fragment_end:k0,lightprobes_pars_fragment:G0,logdepthbuf_fragment:H0,logdepthbuf_pars_fragment:V0,logdepthbuf_pars_vertex:W0,logdepthbuf_vertex:X0,map_fragment:q0,map_pars_fragment:Y0,map_particle_fragment:K0,map_particle_pars_fragment:Z0,metalnessmap_fragment:J0,metalnessmap_pars_fragment:Q0,morphinstance_vertex:$0,morphcolor_vertex:j0,morphnormal_vertex:ev,morphtarget_pars_vertex:tv,morphtarget_vertex:iv,normal_fragment_begin:nv,normal_fragment_maps:rv,normal_pars_fragment:sv,normal_pars_vertex:av,normal_vertex:ov,normalmap_pars_fragment:lv,clearcoat_normal_fragment_begin:cv,clearcoat_normal_fragment_maps:uv,clearcoat_pars_fragment:hv,iridescence_pars_fragment:dv,opaque_fragment:fv,packing:pv,premultiplied_alpha_fragment:mv,project_vertex:_v,dithering_fragment:gv,dithering_pars_fragment:vv,roughnessmap_fragment:xv,roughnessmap_pars_fragment:Sv,shadowmap_pars_fragment:Mv,shadowmap_pars_vertex:yv,shadowmap_vertex:bv,shadowmask_pars_fragment:Ev,skinbase_vertex:Tv,skinning_pars_vertex:Av,skinning_vertex:wv,skinnormal_vertex:Rv,specularmap_fragment:Cv,specularmap_pars_fragment:Pv,tonemapping_fragment:Dv,tonemapping_pars_fragment:Lv,transmission_fragment:Nv,transmission_pars_fragment:Iv,uv_pars_fragment:Uv,uv_pars_vertex:Ov,uv_vertex:Fv,worldpos_vertex:Bv,background_vert:zv,background_frag:kv,backgroundCube_vert:Gv,backgroundCube_frag:Hv,cube_vert:Vv,cube_frag:Wv,depth_vert:Xv,depth_frag:qv,distance_vert:Yv,distance_frag:Kv,equirect_vert:Zv,equirect_frag:Jv,linedashed_vert:Qv,linedashed_frag:$v,meshbasic_vert:jv,meshbasic_frag:ex,meshlambert_vert:tx,meshlambert_frag:ix,meshmatcap_vert:nx,meshmatcap_frag:rx,meshnormal_vert:sx,meshnormal_frag:ax,meshphong_vert:ox,meshphong_frag:lx,meshphysical_vert:cx,meshphysical_frag:ux,meshtoon_vert:hx,meshtoon_frag:dx,points_vert:fx,points_frag:px,shadow_vert:mx,shadow_frag:_x,sprite_vert:gx,sprite_frag:vx},ye={common:{diffuse:{value:new Ve(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new Qe},alphaMap:{value:null},alphaMapTransform:{value:new Qe},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new Qe}},envmap:{envMap:{value:null},envMapRotation:{value:new Qe},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98},dfgLUT:{value:null}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new Qe}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new Qe}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new Qe},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new Qe},normalScale:{value:new ze(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new Qe},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new Qe}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new Qe}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new Qe}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new Ve(16777215)}},lights:{ambientLightColor:{value:[]},lightProbe:{value:[]},sunLights:{value:[],properties:{direction:{},color:{}}},sunLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},sunShadowMatrix:{value:[]},sunShadowCascade:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null},probesSH:{value:[]},probesMin:{value:[]},probesMax:{value:[]},probesResolution:{value:[]}},points:{diffuse:{value:new Ve(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new Qe},alphaTest:{value:0},uvTransform:{value:new Qe}},sprite:{diffuse:{value:new Ve(16777215)},opacity:{value:1},center:{value:new ze(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new Qe},alphaMap:{value:null},alphaMapTransform:{value:new Qe},alphaTest:{value:0}}},sn={basic:{uniforms:pi([ye.common,ye.specularmap,ye.envmap,ye.aomap,ye.lightmap,ye.fog]),vertexShader:et.meshbasic_vert,fragmentShader:et.meshbasic_frag},lambert:{uniforms:pi([ye.common,ye.specularmap,ye.envmap,ye.aomap,ye.lightmap,ye.emissivemap,ye.bumpmap,ye.normalmap,ye.displacementmap,ye.fog,ye.lights,{emissive:{value:new Ve(0)},envMapIntensity:{value:1}}]),vertexShader:et.meshlambert_vert,fragmentShader:et.meshlambert_frag},phong:{uniforms:pi([ye.common,ye.specularmap,ye.envmap,ye.aomap,ye.lightmap,ye.emissivemap,ye.bumpmap,ye.normalmap,ye.displacementmap,ye.fog,ye.lights,{emissive:{value:new Ve(0)},specular:{value:new Ve(1118481)},shininess:{value:30},envMapIntensity:{value:1}}]),vertexShader:et.meshphong_vert,fragmentShader:et.meshphong_frag},standard:{uniforms:pi([ye.common,ye.envmap,ye.aomap,ye.lightmap,ye.emissivemap,ye.bumpmap,ye.normalmap,ye.displacementmap,ye.roughnessmap,ye.metalnessmap,ye.fog,ye.lights,{emissive:{value:new Ve(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:et.meshphysical_vert,fragmentShader:et.meshphysical_frag},toon:{uniforms:pi([ye.common,ye.aomap,ye.lightmap,ye.emissivemap,ye.bumpmap,ye.normalmap,ye.displacementmap,ye.gradientmap,ye.fog,ye.lights,{emissive:{value:new Ve(0)}}]),vertexShader:et.meshtoon_vert,fragmentShader:et.meshtoon_frag},matcap:{uniforms:pi([ye.common,ye.bumpmap,ye.normalmap,ye.displacementmap,ye.fog,{matcap:{value:null}}]),vertexShader:et.meshmatcap_vert,fragmentShader:et.meshmatcap_frag},points:{uniforms:pi([ye.points,ye.fog]),vertexShader:et.points_vert,fragmentShader:et.points_frag},dashed:{uniforms:pi([ye.common,ye.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:et.linedashed_vert,fragmentShader:et.linedashed_frag},depth:{uniforms:pi([ye.common,ye.displacementmap]),vertexShader:et.depth_vert,fragmentShader:et.depth_frag},normal:{uniforms:pi([ye.common,ye.bumpmap,ye.normalmap,ye.displacementmap,{opacity:{value:1}}]),vertexShader:et.meshnormal_vert,fragmentShader:et.meshnormal_frag},sprite:{uniforms:pi([ye.sprite,ye.fog]),vertexShader:et.sprite_vert,fragmentShader:et.sprite_frag},background:{uniforms:{uvTransform:{value:new Qe},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:et.background_vert,fragmentShader:et.background_frag},backgroundCube:{uniforms:{envMap:{value:null},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new Qe}},vertexShader:et.backgroundCube_vert,fragmentShader:et.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:et.cube_vert,fragmentShader:et.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:et.equirect_vert,fragmentShader:et.equirect_frag},distance:{uniforms:pi([ye.common,ye.displacementmap,{referencePosition:{value:new F},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:et.distance_vert,fragmentShader:et.distance_frag},shadow:{uniforms:pi([ye.lights,ye.fog,{color:{value:new Ve(0)},opacity:{value:1}}]),vertexShader:et.shadow_vert,fragmentShader:et.shadow_frag}};sn.physical={uniforms:pi([sn.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new Qe},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new Qe},clearcoatNormalScale:{value:new ze(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new Qe},diffuseRoughness:{value:0},diffuseRoughnessMap:{value:null},diffuseRoughnessMapTransform:{value:new Qe},dispersion:{value:0},retroreflectivity:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new Qe},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new Qe},sheen:{value:0},sheenColor:{value:new Ve(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new Qe},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new Qe},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new Qe},transmissionSamplerSize:{value:new ze},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new Qe},attenuationDistance:{value:0},attenuationColor:{value:new Ve(0)},specularColor:{value:new Ve(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new Qe},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new Qe},anisotropyVector:{value:new ze},anisotropyMap:{value:null},anisotropyMapTransform:{value:new Qe}}]),vertexShader:et.meshphysical_vert,fragmentShader:et.meshphysical_frag};const za={r:0,b:0,g:0},xx=new At,Cf=new Qe;Cf.set(-1,0,0,0,1,0,0,0,1);function Sx(r,e,t,i,n,s){const a=new Ve(0);let o=n===!0?0:1,l,c,u=null,d=0,h=null;function f(x){let b=x.isScene===!0?x.background:null;if(b&&b.isTexture){const S=x.backgroundBlurriness>0;b=e.get(b,S)}return b}function g(x){let b=!1;const S=f(x);S===null?p(a,o):S&&S.isColor&&(p(S,1),b=!0);const E=r.xr.getEnvironmentBlendMode();E==="additive"?t.buffers.color.setClear(0,0,0,1,s):E==="alpha-blend"&&t.buffers.color.setClear(0,0,0,0,s),(r.autoClear||b)&&(t.buffers.depth.setTest(!0),t.buffers.depth.setMask(!0),t.buffers.color.setMask(!0),r.clear(r.autoClearColor,r.autoClearDepth,r.autoClearStencil))}function _(x,b){const S=f(b);S&&S.isCubeTexture?(c===void 0&&(c=new Lt(new aa(1,1,1),new xt({name:"BackgroundCubeMaterial",uniforms:ts(sn.backgroundCube.uniforms),vertexShader:sn.backgroundCube.vertexShader,fragmentShader:sn.backgroundCube.fragmentShader,side:gi,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),c.geometry.deleteAttribute("normal"),c.geometry.deleteAttribute("uv"),c.onBeforeRender=function(E,A,v){this.matrixWorld.copyPosition(v.matrixWorld)},Object.defineProperty(c.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),i.update(c)),c.material.uniforms.envMap.value=S,c.material.uniforms.backgroundBlurriness.value=b.backgroundBlurriness,c.material.uniforms.backgroundIntensity.value=b.backgroundIntensity,c.material.uniforms.backgroundRotation.value.setFromMatrix4(xx.makeRotationFromEuler(b.backgroundRotation)).transpose(),S.isRenderTargetTexture===!1&&c.material.uniforms.backgroundRotation.value.premultiply(Cf),c.material.toneMapped=lt.getTransfer(S.colorSpace)!==vt,(u!==S||d!==S.version||h!==r.toneMapping)&&(c.material.needsUpdate=!0,u=S,d=S.version,h=r.toneMapping),c.layers.enableAll(),x.unshift(c,c.geometry,c.material,0,0,null)):S&&S.isTexture&&(l===void 0&&(l=new Lt(new Qn(2,2),new xt({name:"BackgroundMaterial",uniforms:ts(sn.background.uniforms),vertexShader:sn.background.vertexShader,fragmentShader:sn.background.fragmentShader,side:Yn,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),l.geometry.deleteAttribute("normal"),Object.defineProperty(l.material,"map",{get:function(){return this.uniforms.t2D.value}}),i.update(l)),l.material.uniforms.t2D.value=S,l.material.uniforms.backgroundIntensity.value=b.backgroundIntensity,l.material.toneMapped=lt.getTransfer(S.colorSpace)!==vt,S.matrixAutoUpdate===!0&&S.updateMatrix(),l.material.uniforms.uvTransform.value.copy(S.matrix),(u!==S||d!==S.version||h!==r.toneMapping)&&(l.material.needsUpdate=!0,u=S,d=S.version,h=r.toneMapping),l.layers.enableAll(),x.unshift(l,l.geometry,l.material,0,0,null))}function p(x,b){x.getRGB(za,bf(r)),t.buffers.color.setClear(za.r,za.g,za.b,b,s)}function m(){c!==void 0&&(c.geometry.dispose(),c.material.dispose(),c=void 0),l!==void 0&&(l.geometry.dispose(),l.material.dispose(),l=void 0)}return{getClearColor:function(){return a},setClearColor:function(x,b=1){a.set(x),o=b,p(a,o)},getClearAlpha:function(){return o},setClearAlpha:function(x){o=x,p(a,o)},render:g,addToRenderList:_,dispose:m}}function Mx(r,e){const t=r.getParameter(r.MAX_VERTEX_ATTRIBS),i={},n=h(null);let s=n,a=!1;function o(L,B,O,P,k){let G=!1;const z=d(L,P,O,B);s!==z&&(s=z,c(s.object)),G=f(L,P,O,k),G&&g(L,P,O,k),k!==null&&e.update(k,r.ELEMENT_ARRAY_BUFFER),(G||a)&&(a=!1,S(L,B,O,P),k!==null&&r.bindBuffer(r.ELEMENT_ARRAY_BUFFER,e.get(k).buffer))}function l(){return r.createVertexArray()}function c(L){return r.bindVertexArray(L)}function u(L){return r.deleteVertexArray(L)}function d(L,B,O,P){const k=P.wireframe===!0;let G=i[B.id];G===void 0&&(G={},i[B.id]=G);const z=L.isInstancedMesh===!0?L.id:0;let ee=G[z];ee===void 0&&(ee={},G[z]=ee);let W=ee[O.id];W===void 0&&(W={},ee[O.id]=W);let Z=W[k];return Z===void 0&&(Z=h(l()),W[k]=Z),Z}function h(L){const B=[],O=[],P=[];for(let k=0;k<t;k++)B[k]=0,O[k]=0,P[k]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:B,enabledAttributes:O,attributeDivisors:P,object:L,attributes:{},index:null}}function f(L,B,O,P){const k=s.attributes,G=B.attributes;let z=0;const ee=O.getAttributes();for(const W in ee)if(ee[W].location>=0){const te=k[W];let me=G[W];if(me===void 0&&(W==="instanceMatrix"&&L.instanceMatrix&&(me=L.instanceMatrix),W==="instanceColor"&&L.instanceColor&&(me=L.instanceColor)),te===void 0||te.attribute!==me||me&&te.data!==me.data)return!0;z++}return s.attributesNum!==z||s.index!==P}function g(L,B,O,P){const k={},G=B.attributes;let z=0;const ee=O.getAttributes();for(const W in ee)if(ee[W].location>=0){let te=G[W];te===void 0&&(W==="instanceMatrix"&&L.instanceMatrix&&(te=L.instanceMatrix),W==="instanceColor"&&L.instanceColor&&(te=L.instanceColor));const me={};me.attribute=te,te&&te.data&&(me.data=te.data),k[W]=me,z++}s.attributes=k,s.attributesNum=z,s.index=P}function _(){const L=s.newAttributes;for(let B=0,O=L.length;B<O;B++)L[B]=0}function p(L){m(L,0)}function m(L,B){const O=s.newAttributes,P=s.enabledAttributes,k=s.attributeDivisors;O[L]=1,P[L]===0&&(r.enableVertexAttribArray(L),P[L]=1),k[L]!==B&&(r.vertexAttribDivisor(L,B),k[L]=B)}function x(){const L=s.newAttributes,B=s.enabledAttributes;for(let O=0,P=B.length;O<P;O++)B[O]!==L[O]&&(r.disableVertexAttribArray(O),B[O]=0)}function b(L,B,O,P,k,G,z){z===!0?r.vertexAttribIPointer(L,B,O,k,G):r.vertexAttribPointer(L,B,O,P,k,G)}function S(L,B,O,P){_();const k=P.attributes,G=O.getAttributes(),z=B.defaultAttributeValues;for(const ee in G){const W=G[ee];if(W.location>=0){let Z=k[ee];if(Z===void 0&&(ee==="instanceMatrix"&&L.instanceMatrix&&(Z=L.instanceMatrix),ee==="instanceColor"&&L.instanceColor&&(Z=L.instanceColor)),Z!==void 0){const te=Z.normalized,me=Z.itemSize,Pe=e.get(Z);if(Pe===void 0)continue;const q=Pe.buffer,ie=Pe.type,fe=Pe.bytesPerElement,be=ie===r.INT||ie===r.UNSIGNED_INT||Z.gpuType===Zc;if(Z.isInterleavedBufferAttribute){const de=Z.data,Oe=de.isInterleavedBuffer===!0?de.stride:de.itemSize,ft=Z.offset;if(de.isInstancedInterleavedBuffer||de.isInstancedBufferAttribute){for(let Ne=0;Ne<W.locationSize;Ne++)m(W.location+Ne,de.meshPerAttribute);L.isInstancedMesh!==!0&&P._maxInstanceCount===void 0&&(P._maxInstanceCount=de.meshPerAttribute*de.count)}else for(let Ne=0;Ne<W.locationSize;Ne++)p(W.location+Ne);r.bindBuffer(r.ARRAY_BUFFER,q);for(let Ne=0;Ne<W.locationSize;Ne++)b(W.location+Ne,me/W.locationSize,ie,te,Oe*fe,(ft+me/W.locationSize*Ne)*fe,be)}else{if(Z.isInstancedBufferAttribute){for(let de=0;de<W.locationSize;de++)m(W.location+de,Z.meshPerAttribute);L.isInstancedMesh!==!0&&P._maxInstanceCount===void 0&&(P._maxInstanceCount=Z.meshPerAttribute*Z.count)}else for(let de=0;de<W.locationSize;de++)p(W.location+de);r.bindBuffer(r.ARRAY_BUFFER,q);for(let de=0;de<W.locationSize;de++)b(W.location+de,me/W.locationSize,ie,te,me*fe,me/W.locationSize*de*fe,be)}}else if(z!==void 0){const te=z[ee];if(te!==void 0)switch(te.length){case 2:r.vertexAttrib2fv(W.location,te);break;case 3:r.vertexAttrib3fv(W.location,te);break;case 4:r.vertexAttrib4fv(W.location,te);break;default:r.vertexAttrib1fv(W.location,te)}}}}x()}function E(){R();for(const L in i){const B=i[L];for(const O in B){const P=B[O];for(const k in P){const G=P[k];for(const z in G)u(G[z].object),delete G[z];delete P[k]}}delete i[L]}}function A(L){if(i[L.id]===void 0)return;const B=i[L.id];for(const O in B){const P=B[O];for(const k in P){const G=P[k];for(const z in G)u(G[z].object),delete G[z];delete P[k]}}delete i[L.id]}function v(L){for(const B in i){const O=i[B];for(const P in O){const k=O[P];if(k[L.id]===void 0)continue;const G=k[L.id];for(const z in G)u(G[z].object),delete G[z];delete k[L.id]}}}function M(L){for(const B in i){const O=i[B],P=L.isInstancedMesh===!0?L.id:0,k=O[P];if(k!==void 0){for(const G in k){const z=k[G];for(const ee in z)u(z[ee].object),delete z[ee];delete k[G]}delete O[P],Object.keys(O).length===0&&delete i[B]}}}function R(){C(),a=!0,s!==n&&(s=n,c(s.object))}function C(){n.geometry=null,n.program=null,n.wireframe=!1}return{setup:o,reset:R,resetDefaultState:C,dispose:E,releaseStatesOfGeometry:A,releaseStatesOfObject:M,releaseStatesOfProgram:v,initAttributes:_,enableAttribute:p,disableUnusedAttributes:x}}function yx(r,e,t){let i;function n(l){i=l}function s(l,c){r.drawArrays(i,l,c),t.update(c,i,1)}function a(l,c,u){u!==0&&(r.drawArraysInstanced(i,l,c,u),t.update(c,i,u))}function o(l,c,u){if(u===0)return;e.get("WEBGL_multi_draw").multiDrawArraysWEBGL(i,l,0,c,0,u);let h=0;for(let f=0;f<u;f++)h+=c[f];t.update(h,i,1)}this.setMode=n,this.render=s,this.renderInstances=a,this.renderMultiDraw=o}function bx(r,e,t,i){let n;function s(){if(n!==void 0)return n;if(e.has("EXT_texture_filter_anisotropic")===!0){const v=e.get("EXT_texture_filter_anisotropic");n=r.getParameter(v.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else n=0;return n}function a(v){return!(v!==un&&i.convert(v)!==r.getParameter(r.IMPLEMENTATION_COLOR_READ_FORMAT))}function o(v){const M=v===vi&&(e.has("EXT_color_buffer_half_float")||e.has("EXT_color_buffer_float"));return!(v!==Li&&v!==cn&&!M&&i.convert(v)!==r.getParameter(r.IMPLEMENTATION_COLOR_READ_TYPE))}function l(v){if(v==="highp"){if(r.getShaderPrecisionFormat(r.VERTEX_SHADER,r.HIGH_FLOAT).precision>0&&r.getShaderPrecisionFormat(r.FRAGMENT_SHADER,r.HIGH_FLOAT).precision>0)return"highp";v="mediump"}return v==="mediump"&&r.getShaderPrecisionFormat(r.VERTEX_SHADER,r.MEDIUM_FLOAT).precision>0&&r.getShaderPrecisionFormat(r.FRAGMENT_SHADER,r.MEDIUM_FLOAT).precision>0?"mediump":"lowp"}let c=t.precision!==void 0?t.precision:"highp";const u=l(c);u!==c&&(We("WebGLRenderer:",c,"not supported, using",u,"instead."),c=u);const d=t.reversedDepthBuffer===!0&&e.has("EXT_clip_control"),h=t.logarithmicDepthBuffer===!0&&d===!1;t.reversedDepthBuffer===!0&&d===!1&&We("WebGLRenderer: Unable to use reversed depth buffer due to missing EXT_clip_control extension. Fallback to default depth buffer."),t.logarithmicDepthBuffer===!0&&d===!0&&We("WebGLRenderer: Logarithmic depth buffer is ignored when reversed depth buffer is enabled.");const f=r.getParameter(r.MAX_TEXTURE_IMAGE_UNITS),g=r.getParameter(r.MAX_VERTEX_TEXTURE_IMAGE_UNITS),_=r.getParameter(r.MAX_TEXTURE_SIZE),p=r.getParameter(r.MAX_CUBE_MAP_TEXTURE_SIZE),m=r.getParameter(r.MAX_VERTEX_ATTRIBS),x=r.getParameter(r.MAX_VERTEX_UNIFORM_VECTORS),b=r.getParameter(r.MAX_VARYING_VECTORS),S=r.getParameter(r.MAX_FRAGMENT_UNIFORM_VECTORS),E=r.getParameter(r.MAX_SAMPLES),A=r.getParameter(r.SAMPLES);return{isWebGL2:!0,getMaxAnisotropy:s,getMaxPrecision:l,textureFormatReadable:a,textureTypeReadable:o,precision:c,logarithmicDepthBuffer:h,reversedDepthBuffer:d,maxTextures:f,maxVertexTextures:g,maxTextureSize:_,maxCubemapSize:p,maxAttributes:m,maxVertexUniforms:x,maxVaryings:b,maxFragmentUniforms:S,maxSamples:E,samples:A}}function Ex(r){const e=this;let t=null,i=0,n=!1,s=!1;const a=new yn,o=new Qe,l={value:null,needsUpdate:!1};this.uniform=l,this.numPlanes=0,this.numIntersection=0,this.init=function(d,h){const f=d.length!==0||h||i!==0||n;return n=h,i=d.length,f},this.beginShadows=function(){s=!0,u(null)},this.endShadows=function(){s=!1},this.setGlobalState=function(d,h){t=u(d,h,0)},this.setState=function(d,h,f){const g=d.clippingPlanes,_=d.clipIntersection,p=d.clipShadows,m=r.get(d);if(!n||g===null||g.length===0||s&&!p)s?u(null):c();else{const x=s?0:i,b=x*4;let S=m.clippingState||null;l.value=S,S=u(g,h,b,f);for(let E=0;E!==b;++E)S[E]=t[E];m.clippingState=S,this.numIntersection=_?this.numPlanes:0,this.numPlanes+=x}};function c(){l.value!==t&&(l.value=t,l.needsUpdate=i>0),e.numPlanes=i,e.numIntersection=0}function u(d,h,f,g){const _=d!==null?d.length:0;let p=null;if(_!==0){if(p=l.value,g!==!0||p===null){const m=f+_*4,x=h.matrixWorldInverse;o.getNormalMatrix(x),(p===null||p.length<m)&&(p=new Float32Array(m));for(let b=0,S=f;b!==_;++b,S+=4)a.copy(d[b]).applyMatrix4(x,o),a.normal.toArray(p,S),p[S+3]=a.constant}l.value=p,l.needsUpdate=!0}return e.numPlanes=_,e.numIntersection=0,p}}class cu extends xi{constructor(e=1,t={}){super(e,e,t),this.isWebGLCubeRenderTarget=!0;const i={width:e,height:e,depth:1},n=[i,i,i,i,i,i];this.texture=new Sf(n),this._setTextureOptions(t),this.texture.isRenderTargetTexture=!0}fromEquirectangularTexture(e,t){this.texture.type=t.type,this.texture.colorSpace=t.colorSpace,this.texture.generateMipmaps=t.generateMipmaps,this.texture.minFilter=t.minFilter,this.texture.magFilter=t.magFilter;const i={uniforms:{tEquirect:{value:null}},vertexShader:`

				varying vec3 vWorldDirection;

				vec3 transformDirection( in vec3 dir, in mat4 matrix ) {

					return normalize( ( matrix * vec4( dir, 0.0 ) ).xyz );

				}

				void main() {

					vWorldDirection = transformDirection( position, modelMatrix );

					#include <begin_vertex>
					#include <project_vertex>

				}
			`,fragmentShader:`

				uniform sampler2D tEquirect;

				varying vec3 vWorldDirection;

				#include <common>

				void main() {

					vec3 direction = normalize( vWorldDirection );

					vec2 sampleUV = equirectUv( direction );

					gl_FragColor = texture2D( tEquirect, sampleUV );

				}
			`},n=new aa(5,5,5),s=new xt({name:"CubemapFromEquirect",uniforms:ts(i.uniforms),vertexShader:i.vertexShader,fragmentShader:i.fragmentShader,side:gi,blending:mr});s.uniforms.tEquirect.value=t;const a=new Lt(n,s),o=t.minFilter;return t.minFilter===An&&(t.minFilter=_i),new mc(1,10,this).update(e,a),t.minFilter=o,a.geometry.dispose(),a.material.dispose(),this}clear(e,t=!0,i=!0,n=!0){const s=e.getRenderTarget();for(let a=0;a<6;a++)e.setRenderTarget(this,a),e.clear(t,i,n);e.setRenderTarget(s)}}const zh=256,Tx=3,Ax=20,Pf=256,Df=16,wx=3,Rx=new F,Cx=new Ve;class fo{constructor(e){this._renderer=e,this._cubeSize=0,this._sourceTarget=null,this._cubeCamera=new mc(1,10,null),this._boxMesh=new Lt(new aa(5,5,5),null),this._cubemapMaterial=null,this._equirectMaterial=null,this._blurMaterial=null,this._ggxMaterial=null,this._integrationMaterial=null}fromScene(e,t=0,i=.1,n=100,s={}){const{size:a=256,position:o=Rx}=s,l=this._renderer;this._setSize(a);const c=this._allocateTarget(),u=this._getSourceTarget(!0);t>0&&(u.texture.mipmapsAutoUpdate=!1);const d=l.autoClear,h=l.autoClearColor,f=l.autoClearDepth,g=l.autoClearStencil,_=e.background;l.autoClear=!0,l.autoClearColor=!0,l.autoClearDepth=!0,l.autoClearStencil=!0,_===null&&(e.background=l.getClearColor(Cx));const p=new mc(i,n,u);return p.position.copy(o),p.update(l,e),l.autoClear=d,l.autoClearColor=h,l.autoClearDepth=f,l.autoClearStencil=g,e.background=_,t>0&&(u.texture.mipmapsAutoUpdate=!0,this._blur(c,t)),this._applyPMREM(c),c}fromEquirectangular(e,t=null){return this._fromTexture(e,t)}fromCubemap(e,t=null){return this._fromTexture(e,t)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=Hh(),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=Gh(),this._compileMaterial(this._equirectMaterial))}dispose(){this._sourceTarget!==null&&this._sourceTarget.dispose(),this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose(),this._blurMaterial!==null&&this._blurMaterial.dispose(),this._ggxMaterial!==null&&this._ggxMaterial.dispose(),this._integrationMaterial!==null&&this._integrationMaterial.dispose(),this._boxMesh.geometry.dispose()}static lodToRoughness(e,t){return t>0?1-Math.sqrt(1-e/t):0}_setSize(e){this._cubeSize=Math.max(zh,df(e))}_fromTexture(e,t){e.mapping===$r||e.mapping===Gs?this._setSize(e.image.length===0?zh:e.image[0].width||e.image[0].image.width):this._setSize(e.image.width/4);const i=t||this._allocateTarget();return this._textureToCubemap(e),this._applyPMREM(i),i}_allocateTarget(){const e=this._cubeSize,t=kh(e,!1,!1),i=Math.log2(e)-Tx;for(let n=0;n<=i;n++)t.texture.mipmaps.push({width:e>>n,height:e>>n});return t.texture.name="PMREM",t.texture.isPMREMTexture=!0,t}_getSourceTarget(e=!1){const t=this._cubeSize,i=this._sourceTarget;return(i===null||i.width!==t||e&&i.depthBuffer===!1)&&(i!==null&&i.dispose(),this._sourceTarget=kh(t,!0,e)),this._sourceTarget}_compileMaterial(e){this._boxMesh.material=e,this._renderer.compile(this._boxMesh,this._cubeCamera.children[0])}_renderCube(e,t,i){const n=this._boxMesh,s=this._cubeCamera;n.material=i,s.renderTarget=e,s.activeMipmapLevel=t;const a=e.width>>t;e.viewport.set(0,0,a,a),s.update(this._renderer,n),e.viewport.set(0,0,e.width,e.height)}_textureToCubemap(e){let t;e.mapping===$r||e.mapping===Gs?(this._cubemapMaterial===null&&(this._cubemapMaterial=Hh()),t=this._cubemapMaterial,t.uniforms.flipEnvMap.value=e.isRenderTargetTexture===!1?-1:1):(this._equirectMaterial===null&&(this._equirectMaterial=Gh()),t=this._equirectMaterial),t.uniforms.envMap.value=e,this._renderCube(this._getSourceTarget(),0,t)}_applyPMREM(e){this._ggxMaterial===null&&(this._ggxMaterial=Px(),this._integrationMaterial=Dx());const t=this._cubeSize,i=e.texture.mipmaps.length-1,n=this._ggxMaterial.uniforms;n.envMap.value=this._sourceTarget.texture;const s=this._integrationMaterial.uniforms;s.envMap.value=this._sourceTarget.texture,s.sourceLod.value=Math.log2(t/Df);for(let a=0;a<=i;a++){const o=fo.lodToRoughness(a,i);if(a>i-wx)s.roughness.value=o,this._renderCube(e,a,this._integrationMaterial);else{const l=o>0?Math.log2(t)+.5*Math.log2(6/(Pf*Math.pow(o,4)))+.5:0;n.roughness.value=o,n.lodBias.value=l,this._renderCube(e,a,this._ggxMaterial)}}}_blur(e,t){this._blurMaterial===null&&(this._blurMaterial=Lx());const i=this._blurMaterial,n=i.uniforms,s=this._sourceTarget;n.sigma.value=Math.min(t,Math.PI)/Math.SQRT2,n.envMap.value=s.texture,this._renderCube(e,0,i),n.envMap.value=e.texture,this._renderCube(s,0,i)}}function kh(r,e,t){return new cu(r,{minFilter:An,generateMipmaps:e,type:vi,colorSpace:lo,depthBuffer:t})}function oa(r,e,t){return new xt({name:r,uniforms:e,vertexShader:et.cube_vert,fragmentShader:t,side:gi,blending:mr,depthTest:!1,depthWrite:!1})}function Px(){return oa("PMREMGGXConvolution",{envMap:{value:null},roughness:{value:0},lodBias:{value:0}},`

		#define GGX_SAMPLES ${Pf}u

		varying vec3 vWorldDirection;

		uniform samplerCube envMap;
		uniform float roughness;
		uniform float lodBias;

		#include <common>

		// Van der Corput radical inverse
		float radicalInverse_VdC( uint bits ) {

			bits = ( bits << 16u ) | ( bits >> 16u );
			bits = ( ( bits & 0x55555555u ) << 1u ) | ( ( bits & 0xAAAAAAAAu ) >> 1u );
			bits = ( ( bits & 0x33333333u ) << 2u ) | ( ( bits & 0xCCCCCCCCu ) >> 2u );
			bits = ( ( bits & 0x0F0F0F0Fu ) << 4u ) | ( ( bits & 0xF0F0F0F0u ) >> 4u );
			bits = ( ( bits & 0x00FF00FFu ) << 8u ) | ( ( bits & 0xFF00FF00u ) >> 8u );
			return float( bits ) * 2.3283064365386963e-10; // / 0x100000000

		}

		// Hammersley sequence
		vec2 hammersley( uint i, uint N ) {

			return vec2( float( i ) / float( N ), radicalInverse_VdC( i ) );

		}

		void main() {

			vec3 N = normalize( vWorldDirection );

			// For very low roughness, just sample the environment directly
			if ( roughness < 0.001 ) {

				gl_FragColor = vec4( textureLod( envMap, N, 0.0 ).rgb, 1.0 );
				return;

			}

			float alpha = roughness * roughness;
			float alpha2 = alpha * alpha;

			// Tangent space basis for VNDF sampling
			vec3 up = abs( N.z ) < 0.999 ? vec3( 0.0, 0.0, 1.0 ) : vec3( 1.0, 0.0, 0.0 );
			vec3 tangent = normalize( cross( up, N ) );
			vec3 bitangent = cross( N, tangent );

			vec3 prefilteredColor = vec3( 0.0 );
			float totalWeight = 0.0;

			for ( uint i = 0u; i < GGX_SAMPLES; i ++ ) {

				vec2 Xi = hammersley( i, GGX_SAMPLES );

				// With V = N, sample the reflected direction directly.
				float invQ = 1.0 / ( 1.0 - Xi.x + alpha2 * Xi.x );
				float NdotL = ( 1.0 - Xi.x - alpha2 * Xi.x ) * invQ;

				if ( NdotL > 0.0 ) {

					float phi = 2.0 * PI * Xi.y;
					float sinTheta = 2.0 * alpha * sqrt( Xi.x * ( 1.0 - Xi.x ) ) * invQ;
					vec3 L = N * NdotL + ( tangent * cos( phi ) + bitangent * sin( phi ) ) * sinTheta;

					// Match the source mip to the sample's solid angle. The terms
					// independent of the sample are precomputed in lodBias.
					float d = alpha2 * invQ;
					float lod = max( log2( d ) + lodBias, 0.0 );

					// Weight by NdotL for the split-sum approximation
					prefilteredColor += textureLod( envMap, L, lod ).rgb * NdotL;
					totalWeight += NdotL;

				}

			}

			gl_FragColor = vec4( prefilteredColor / totalWeight, 1.0 );

		}
	`)}function Dx(){return oa("PMREMGGXIntegration",{envMap:{value:null},roughness:{value:0},sourceLod:{value:0},sourceSize:{value:Df}},`

		varying vec3 vWorldDirection;

		uniform samplerCube envMap;
		uniform float roughness;
		uniform float sourceLod;
		uniform int sourceSize;

		void main() {

			vec3 N = normalize( vWorldDirection );

			float alpha = roughness * roughness;
			float alpha2 = alpha * alpha;

			float texelSize = 2.0 / float( sourceSize );

			vec3 prefilteredColor = vec3( 0.0 );
			float totalWeight = 0.0;

			// Pair opposite texels: only the one in N's hemisphere contributes.
			for ( int face = 0; face < 3; face ++ ) {

				for ( int y = 0; y < sourceSize; y ++ ) {

					for ( int x = 0; x < sourceSize; x ++ ) {

						vec2 uv = ( vec2( x, y ) + 0.5 ) * texelSize - 1.0;
						vec3 texelDirection = face == 0 ? vec3( 1.0, uv ) : ( face == 1 ? vec3( uv.x, 1.0, uv.y ) : vec3( uv, 1.0 ) );

						float invDistance = inversesqrt( 1.0 + dot( uv, uv ) );
						float NdotL = dot( N, texelDirection );
						texelDirection *= NdotL < 0.0 ? - 1.0 : 1.0;
						NdotL = abs( NdotL ) * invDistance;

						// With V = N, NdotH squared is ( 1 + NdotL ) / 2. Common factors
						// in the GGX distribution and texel solid angle cancel when normalized.
						float d = 1.0 + alpha2 + ( alpha2 - 1.0 ) * NdotL;
						float weight = NdotL * invDistance * invDistance * invDistance / ( d * d );

						prefilteredColor += textureLod( envMap, texelDirection, sourceLod ).rgb * weight;
						totalWeight += weight;

					}

				}

			}

			gl_FragColor = vec4( prefilteredColor / totalWeight, 1.0 );

		}
	`)}function Lx(){return oa("PMREMSphericalGaussianBlur",{envMap:{value:null},sigma:{value:0}},`

		#define SAMPLES ${Ax}
		#define GOLDEN_ANGLE 2.39996322973

		varying vec3 vWorldDirection;

		uniform samplerCube envMap;
		uniform float sigma;

		#include <common>

		void main() {

			vec3 outputDirection = normalize( vWorldDirection );

			vec3 up = abs( outputDirection.z ) < 0.999 ? vec3( 0.0, 0.0, 1.0 ) : vec3( 1.0, 0.0, 0.0 );
			vec3 tangent = normalize( cross( up, outputDirection ) );
			vec3 bitangent = cross( outputDirection, tangent );

			// Truncate the kernel at three standard deviations or at the antipode.
			float thetaMax = min( 3.0 * sigma, PI );
			float truncation = 1.0 - exp( - 0.5 * thetaMax * thetaMax / ( sigma * sigma ) );

			vec3 accumColor = vec3( 0.0 );
			float accumWeight = 0.0;

			for ( int i = 0; i < SAMPLES; i ++ ) {

				// Stratified inverse-CDF sampling of the Gaussian, placed on a golden-angle spiral.
				float stratum = ( float( i ) + 0.5 ) / float( SAMPLES );
				float theta = sigma * sqrt( - 2.0 * log( 1.0 - stratum * truncation ) );
				float phi = float( i ) * GOLDEN_ANGLE;

				vec3 offset = cos( phi ) * tangent + sin( phi ) * bitangent;
				vec3 sampleDirection = cos( theta ) * outputDirection + sin( theta ) * offset;

				// Correct the planar sample density to solid angle.
				float weight = sin( theta ) / theta;

				accumColor += weight * textureLod( envMap, sampleDirection, 0.0 ).rgb;
				accumWeight += weight;

			}

			gl_FragColor = vec4( accumColor / accumWeight, 1.0 );

		}
	`)}function Gh(){return oa("PMREMEquirectangularToCubemap",{envMap:{value:null}},`

		varying vec3 vWorldDirection;

		uniform sampler2D envMap;

		#include <common>

		void main() {

			// Average four subpixel samples to preserve small, bright features.
			vec3 direction = normalize( vWorldDirection );
			vec3 dx = dFdx( direction ) * 0.25;
			vec3 dy = dFdy( direction ) * 0.25;

			vec3 color = textureLod( envMap, equirectUv( normalize( direction - dx - dy ) ), 0.0 ).rgb;
			color += textureLod( envMap, equirectUv( normalize( direction + dx - dy ) ), 0.0 ).rgb;
			color += textureLod( envMap, equirectUv( normalize( direction - dx + dy ) ), 0.0 ).rgb;
			color += textureLod( envMap, equirectUv( normalize( direction + dx + dy ) ), 0.0 ).rgb;
			gl_FragColor = vec4( color * 0.25, 1.0 );

		}
	`)}function Hh(){return oa("PMREMCubemapToCubemap",{envMap:{value:null},flipEnvMap:{value:-1}},`

		varying vec3 vWorldDirection;

		uniform samplerCube envMap;
		uniform float flipEnvMap;

		void main() {

			gl_FragColor = vec4( textureCube( envMap, vec3( flipEnvMap * vWorldDirection.x, vWorldDirection.yz ) ).rgb, 1.0 );

		}
	`)}function Nx(r){let e=new WeakMap,t=new WeakMap,i=null;function n(h,f=!1){return h==null?null:f?a(h):s(h)}function s(h){if(h&&h.isTexture){const f=h.mapping;if(f===Oo||f===Fo)if(e.has(h)){const g=e.get(h).texture;return o(g,h.mapping)}else{const g=h.image;if(g&&g.height>0){const _=new cu(g.height);return _.fromEquirectangularTexture(r,h),e.set(h,_),h.addEventListener("dispose",c),o(_.texture,h.mapping)}else return null}}return h}function a(h){if(h&&h.isTexture&&h.isPMREMTexture!==!0){const f=h.mapping,g=f===Oo||f===Fo,_=f===$r||f===Gs;if(g||_){let p=t.get(h);const m=p!==void 0?p.texture.pmremVersion:0;if(h.isRenderTargetTexture&&h.pmremVersion!==m)return i===null&&(i=new fo(r)),p=g?i.fromEquirectangular(h,p):i.fromCubemap(h,p),p.texture.pmremVersion=h.pmremVersion,t.set(h,p),p.texture;if(p!==void 0)return p.texture;{const x=h.image;return g&&x&&x.height>0||_&&x&&l(x)?(i===null&&(i=new fo(r)),p=g?i.fromEquirectangular(h):i.fromCubemap(h),p.texture.pmremVersion=h.pmremVersion,t.set(h,p),h.addEventListener("dispose",u),p.texture):null}}}return h}function o(h,f){return f===Oo?h.mapping=$r:f===Fo&&(h.mapping=Gs),h}function l(h){let f=0;const g=6;for(let _=0;_<g;_++)h[_]!==void 0&&f++;return f===g}function c(h){const f=h.target;f.removeEventListener("dispose",c);const g=e.get(f);g!==void 0&&(e.delete(f),g.dispose())}function u(h){const f=h.target;f.removeEventListener("dispose",u);const g=t.get(f);g!==void 0&&(t.delete(f),g.dispose())}function d(){e=new WeakMap,t=new WeakMap,i!==null&&(i.dispose(),i=null)}return{get:n,dispose:d}}function Ix(r){const e={};function t(i){if(e[i]!==void 0)return e[i];const n=r.getExtension(i);return e[i]=n,n}return{has:function(i){return t(i)!==null},init:function(){t("EXT_color_buffer_float"),t("WEBGL_clip_cull_distance"),t("OES_texture_float_linear"),t("EXT_color_buffer_half_float"),t("WEBGL_multisampled_render_to_texture"),t("WEBGL_render_shared_exponent")},get:function(i){const n=t(i);return n===null&&Qa("WebGLRenderer: "+i+" extension not supported."),n}}}function Ux(r,e,t,i){const n={},s=new WeakMap,a=new FinalizationRegistry(g=>delete n[g]);function o(g){l(g.target)}function l(g){g.index!==null&&e.remove(g.index);for(const p in g.attributes)e.remove(g.attributes[p]);g.removeEventListener("dispose",o),delete n[g.id],a.unregister(g);const _=s.get(g);_&&(e.remove(_),s.delete(g)),i.releaseStatesOfGeometry(g),g.isInstancedBufferGeometry===!0&&delete g._maxInstanceCount,t.memory.geometries--}function c(g,_){return n[_.id]!==void 0||(_.addEventListener("dispose",o),n[_.id]=new WeakRef(_),a.register(_,_.id,_),t.memory.geometries++),_}function u(g){const _=g.attributes;for(const p in _)e.update(_[p],r.ARRAY_BUFFER)}function d(g){const _=g.index,p=g.attributes.position;let m=0;if(p===void 0)return;const x=_!==null?_.array.length:p.array.length/3-1,b=p.count>=65535?xf:vf,S=new b(Math.ceil(x/3)*6,1),E=S.array;if(_!==null){const v=_.array;m=_.version;for(let M=0,R=0;M<x;M+=3){const C=v[M+0],L=v[M+1],B=v[M+2];E[R++]=C,E[R++]=L,E[R++]=L,E[R++]=B,E[R++]=B,E[R++]=C}}else{m=p.version;for(let v=0,M=0;v<x;v+=3){const R=v+0,C=v+1,L=v+2;E[M++]=R,E[M++]=C,E[M++]=C,E[M++]=L,E[M++]=L,E[M++]=R}}S.version=m;const A=s.get(g);A&&e.remove(A),s.set(g,S)}function h(g){const _=s.get(g);if(_){const p=g.index;p!==null&&_.version<p.version&&d(g)}else d(g);return s.get(g)}function f(){for(const g in n){const _=n[g].deref();_!==void 0&&l(_)}}return{get:c,update:u,getWireframeAttribute:h,dispose:f}}function Ox(r,e,t){let i;function n(d){i=d}let s,a;function o(d){s=d.type,a=d.bytesPerElement}function l(d,h){r.drawElements(i,h,s,d*a),t.update(h,i,1)}function c(d,h,f){f!==0&&(r.drawElementsInstanced(i,h,s,d*a,f),t.update(h,i,f))}function u(d,h,f){if(f===0)return;e.get("WEBGL_multi_draw").multiDrawElementsWEBGL(i,h,0,s,d,0,f);let _=0;for(let p=0;p<f;p++)_+=h[p];t.update(_,i,1)}this.setMode=n,this.setIndex=o,this.render=l,this.renderInstances=c,this.renderMultiDraw=u}function Fx(r){const e={geometries:0,textures:0},t={frame:0,calls:0,triangles:0,points:0,lines:0};function i(s,a,o){switch(t.calls++,a){case r.TRIANGLES:t.triangles+=o*(s/3);break;case r.LINES:t.lines+=o*(s/2);break;case r.LINE_STRIP:t.lines+=o*(s-1);break;case r.LINE_LOOP:t.lines+=o*s;break;case r.POINTS:t.points+=o*s;break;default:pt("WebGLInfo: Unknown draw mode:",a);break}}function n(){t.calls=0,t.triangles=0,t.points=0,t.lines=0}return{memory:e,render:t,programs:null,autoReset:!0,reset:n,update:i}}function Bx(r,e,t){const i=new WeakMap,n=new Ht;function s(a,o,l){const c=a.morphTargetInfluences,u=o.morphAttributes.position||o.morphAttributes.normal||o.morphAttributes.color,d=u!==void 0?u.length:0;let h=i.get(o);if(h===void 0||h.count!==d){let R=function(){v.dispose(),i.delete(o),o.removeEventListener("dispose",R)};h!==void 0&&h.texture.dispose();const f=o.morphAttributes.position!==void 0,g=o.morphAttributes.normal!==void 0,_=o.morphAttributes.color!==void 0,p=o.morphAttributes.position||[],m=o.morphAttributes.normal||[],x=o.morphAttributes.color||[];let b=0;f===!0&&(b=1),g===!0&&(b=2),_===!0&&(b=3);let S=o.attributes.position.count*b,E=1;S>e.maxTextureSize&&(E=Math.ceil(S/e.maxTextureSize),S=e.maxTextureSize);const A=new Float32Array(S*E*4*d),v=new _f(A,S,E,d);v.type=cn,v.needsUpdate=!0;const M=b*4;for(let C=0;C<d;C++){const L=p[C],B=m[C],O=x[C],P=S*E*4*C;for(let k=0;k<L.count;k++){const G=k*M;f===!0&&(n.fromBufferAttribute(L,k),A[P+G+0]=n.x,A[P+G+1]=n.y,A[P+G+2]=n.z,A[P+G+3]=0),g===!0&&(n.fromBufferAttribute(B,k),A[P+G+4]=n.x,A[P+G+5]=n.y,A[P+G+6]=n.z,A[P+G+7]=0),_===!0&&(n.fromBufferAttribute(O,k),A[P+G+8]=n.x,A[P+G+9]=n.y,A[P+G+10]=n.z,A[P+G+11]=O.itemSize===4?n.w:1)}}h={count:d,texture:v,size:new ze(S,E)},i.set(o,h),o.addEventListener("dispose",R)}if(a.isInstancedMesh===!0&&a.morphTexture!==null)l.getUniforms().setValue(r,"morphTexture",a.morphTexture,t);else{let f=0;for(let _=0;_<c.length;_++)f+=c[_];const g=o.morphTargetsRelative?1:1-f;l.getUniforms().setValue(r,"morphTargetBaseInfluence",g),l.getUniforms().setValue(r,"morphTargetInfluences",c)}l.getUniforms().setValue(r,"morphTargetsTexture",h.texture,t),l.getUniforms().setValue(r,"morphTargetsTextureSize",h.size)}return{update:s}}function zx(r,e,t,i,n){let s=new WeakMap;function a(c){const u=n.render.frame,d=c.geometry,h=e.get(c,d);if(s.get(h)!==u&&(e.update(h),s.set(h,u)),c.isInstancedMesh&&(c.hasEventListener("dispose",l)===!1&&c.addEventListener("dispose",l),s.get(c)!==u&&(t.update(c.instanceMatrix,r.ARRAY_BUFFER),c.instanceColor!==null&&t.update(c.instanceColor,r.ARRAY_BUFFER),s.set(c,u))),c.isSkinnedMesh){const f=c.skeleton;s.get(f)!==u&&(f.update(),s.set(f,u))}return h}function o(){s=new WeakMap}function l(c){const u=c.target;u.removeEventListener("dispose",l),i.releaseStatesOfObject(u),t.remove(u.instanceMatrix),u.instanceColor!==null&&t.remove(u.instanceColor)}return{update:a,dispose:o}}const kx={[Vc]:"LINEAR_TONE_MAPPING",[Wc]:"REINHARD_TONE_MAPPING",[Xc]:"CINEON_TONE_MAPPING",[To]:"ACES_FILMIC_TONE_MAPPING",[Yc]:"AGX_TONE_MAPPING",[Kc]:"NEUTRAL_TONE_MAPPING",[qc]:"CUSTOM_TONE_MAPPING"};function Gx(r,e,t,i,n,s){const a=new xi(e,t,{type:r,depthBuffer:n,stencilBuffer:s,samples:i?4:0,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,resolveDepthBuffer:!1,resolveStencilBuffer:!1});let o=null,l=null,c=null;const u=new Bt;u.setAttribute("position",new kt([-1,3,0,-1,-1,0,3,-1,0],3)),u.setAttribute("uv",new kt([0,2,0,0,2,0],2));const d=new Ef({uniforms:{tDiffuse:{value:null}},vertexShader:`
			precision highp float;

			uniform mat4 modelViewMatrix;
			uniform mat4 projectionMatrix;

			attribute vec3 position;
			attribute vec2 uv;

			varying vec2 vUv;

			void main() {
				vUv = uv;
				gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
			}`,fragmentShader:`
			precision highp float;

			uniform sampler2D tDiffuse;

			varying vec2 vUv;

			#include <tonemapping_pars_fragment>
			#include <colorspace_pars_fragment>

			void main() {
				gl_FragColor = texture2D( tDiffuse, vUv );

				#ifdef LINEAR_TONE_MAPPING
					gl_FragColor.rgb = LinearToneMapping( gl_FragColor.rgb );
				#elif defined( REINHARD_TONE_MAPPING )
					gl_FragColor.rgb = ReinhardToneMapping( gl_FragColor.rgb );
				#elif defined( CINEON_TONE_MAPPING )
					gl_FragColor.rgb = CineonToneMapping( gl_FragColor.rgb );
				#elif defined( ACES_FILMIC_TONE_MAPPING )
					gl_FragColor.rgb = ACESFilmicToneMapping( gl_FragColor.rgb );
				#elif defined( AGX_TONE_MAPPING )
					gl_FragColor.rgb = AgXToneMapping( gl_FragColor.rgb );
				#elif defined( NEUTRAL_TONE_MAPPING )
					gl_FragColor.rgb = NeutralToneMapping( gl_FragColor.rgb );
				#elif defined( CUSTOM_TONE_MAPPING )
					gl_FragColor.rgb = CustomToneMapping( gl_FragColor.rgb );
				#endif

				#ifdef SRGB_TRANSFER
					gl_FragColor = sRGBTransferOETF( gl_FragColor );
				#endif
			}`,depthTest:!1,depthWrite:!1}),h=new Lt(u,d),f=new wf(-1,1,1,-1,0,1);let g=null,_=null,p=!1,m,x=null,b=[],S=!1;this.setSize=function(E,A){a.setSize(E,A),o!==null&&o.setSize(E,A),l!==null&&l.setSize(E,A);for(let v=0;v<b.length;v++){const M=b[v];M.setSize&&M.setSize(E,A)}},this.setEffects=function(E){b=E,S=b.length>0&&b[0].isRenderPass===!0;const A=a.width,v=a.height;b.length>0&&o===null&&(o=new xi(A,v,{type:vi,depthBuffer:!1,stencilBuffer:!1}),l=new xi(A,v,{type:vi,depthBuffer:!1,stencilBuffer:!1}));const M=n===!0&&b.some(R=>R.needsDepthTexture===!0);M!==(a.depthTexture!==null)&&(M===!0&&c===null&&(c=new es(A,v),s===!0&&(c.format=zn,c.type=jr)),a.dispose(),a.depthTexture=M?c:null,a.resolveDepthBuffer=M,a.storeMultisampledDepthBuffer=M);for(let R=0;R<b.length;R++){const C=b[R];C.setSize&&C.setSize(A,v),M&&C.needsDepthTexture===!0&&C.setDepthTexture&&C.setDepthTexture(c)}},this.begin=function(E,A){if(p||E.toneMapping===wn&&b.length===0)return!1;if(x=A,A!==null){const v=A.width,M=A.height;(a.width!==v||a.height!==M)&&this.setSize(v,M)}return S===!1&&E.setRenderTarget(a),m=E.toneMapping,E.toneMapping=wn,!0},this.hasRenderPass=function(){return S},this.end=function(E,A){E.toneMapping=m,p=!0;let v=a,M=o;for(let R=0;R<b.length;R++){const C=b[R];C.enabled!==!1&&(C.render(E,M,v,A),C.needsSwap!==!1&&(v=M,M=M===o?l:o))}if(g!==E.outputColorSpace||_!==E.toneMapping){g=E.outputColorSpace,_=E.toneMapping,d.defines={},lt.getTransfer(g)===vt&&(d.defines.SRGB_TRANSFER="");const R=kx[_];R&&(d.defines[R]=""),d.needsUpdate=!0}d.uniforms.tDiffuse.value=v.texture,E.setRenderTarget(x),E.render(h,f),x=null,p=!1},this.isCompositing=function(){return p},this.dispose=function(){a.dispose(),o!==null&&o.dispose(),l!==null&&l.dispose(),u.dispose(),d.dispose()}}const Lf=new hi,Nf=new es(1,1),If=new Mf(1),Uf=new _f,Of=new $_,Ff=new Sf,Vh=[],Wh=[],Xh=new Float32Array(16),qh=new Float32Array(9),Yh=new Float32Array(4);function ds(r,e,t){const i=r[0];if(i<=0||i>0)return r;const n=e*t;let s=Vh[n];if(s===void 0&&(s=new Float32Array(n),Vh[n]=s),e!==0){i.toArray(s,0);for(let a=1,o=0;a!==e;++a)o+=t,r[a].toArray(s,o)}return s}function Zt(r,e){if(r.length!==e.length)return!1;for(let t=0,i=r.length;t<i;t++)if(r[t]!==e[t])return!1;return!0}function Jt(r,e){for(let t=0,i=e.length;t<i;t++)r[t]=e[t]}function Ao(r,e){let t=Wh[e];t===void 0&&(t=new Int32Array(e),Wh[e]=t);for(let i=0;i!==e;++i)t[i]=r.allocateTextureUnit();return t}function Hx(r,e){const t=this.cache;t[0]!==e&&(r.uniform1f(this.addr,e),t[0]=e)}function Vx(r,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(r.uniform2f(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(Zt(t,e))return;r.uniform2fv(this.addr,e),Jt(t,e)}}function Wx(r,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(r.uniform3f(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else if(e.r!==void 0)(t[0]!==e.r||t[1]!==e.g||t[2]!==e.b)&&(r.uniform3f(this.addr,e.r,e.g,e.b),t[0]=e.r,t[1]=e.g,t[2]=e.b);else{if(Zt(t,e))return;r.uniform3fv(this.addr,e),Jt(t,e)}}function Xx(r,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(r.uniform4f(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(Zt(t,e))return;r.uniform4fv(this.addr,e),Jt(t,e)}}function qx(r,e){const t=this.cache,i=e.elements;if(i===void 0){if(Zt(t,e))return;r.uniformMatrix2fv(this.addr,!1,e),Jt(t,e)}else{if(Zt(t,i))return;Yh.set(i),r.uniformMatrix2fv(this.addr,!1,Yh),Jt(t,i)}}function Yx(r,e){const t=this.cache,i=e.elements;if(i===void 0){if(Zt(t,e))return;r.uniformMatrix3fv(this.addr,!1,e),Jt(t,e)}else{if(Zt(t,i))return;qh.set(i),r.uniformMatrix3fv(this.addr,!1,qh),Jt(t,i)}}function Kx(r,e){const t=this.cache,i=e.elements;if(i===void 0){if(Zt(t,e))return;r.uniformMatrix4fv(this.addr,!1,e),Jt(t,e)}else{if(Zt(t,i))return;Xh.set(i),r.uniformMatrix4fv(this.addr,!1,Xh),Jt(t,i)}}function Zx(r,e){const t=this.cache;t[0]!==e&&(r.uniform1i(this.addr,e),t[0]=e)}function Jx(r,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(r.uniform2i(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(Zt(t,e))return;r.uniform2iv(this.addr,e),Jt(t,e)}}function Qx(r,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(r.uniform3i(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else{if(Zt(t,e))return;r.uniform3iv(this.addr,e),Jt(t,e)}}function $x(r,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(r.uniform4i(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(Zt(t,e))return;r.uniform4iv(this.addr,e),Jt(t,e)}}function jx(r,e){const t=this.cache;t[0]!==e&&(r.uniform1ui(this.addr,e),t[0]=e)}function eS(r,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(r.uniform2ui(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(Zt(t,e))return;r.uniform2uiv(this.addr,e),Jt(t,e)}}function tS(r,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(r.uniform3ui(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else{if(Zt(t,e))return;r.uniform3uiv(this.addr,e),Jt(t,e)}}function iS(r,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(r.uniform4ui(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(Zt(t,e))return;r.uniform4uiv(this.addr,e),Jt(t,e)}}function wo(r){return r.version===0&&(r.compareFunction=uf,r.needsUpdate=!0),r}function nS(r,e,t){const i=this.cache,n=t.allocateTextureUnit();i[0]!==n&&(r.uniform1i(this.addr,n),i[0]=n);let s;this.type===r.SAMPLER_2D_SHADOW?s=wo(Nf):s=Lf,t.setTexture2D(e||s,n)}function rS(r,e,t){const i=this.cache,n=t.allocateTextureUnit();i[0]!==n&&(r.uniform1i(this.addr,n),i[0]=n),t.setTexture3D(e||Of,n)}function sS(r,e,t){const i=this.cache,n=t.allocateTextureUnit();i[0]!==n&&(r.uniform1i(this.addr,n),i[0]=n);let s;this.type===r.SAMPLER_CUBE_SHADOW?s=wo(If):s=Ff,t.setTextureCube(e||s,n)}function aS(r,e,t){const i=this.cache,n=t.allocateTextureUnit();i[0]!==n&&(r.uniform1i(this.addr,n),i[0]=n),t.setTexture2DArray(e||Uf,n)}function oS(r){switch(r){case 5126:return Hx;case 35664:return Vx;case 35665:return Wx;case 35666:return Xx;case 35674:return qx;case 35675:return Yx;case 35676:return Kx;case 5124:case 35670:return Zx;case 35667:case 35671:return Jx;case 35668:case 35672:return Qx;case 35669:case 35673:return $x;case 5125:return jx;case 36294:return eS;case 36295:return tS;case 36296:return iS;case 35678:case 36198:case 36298:case 36306:case 35682:return nS;case 35679:case 36299:case 36307:return rS;case 35680:case 36300:case 36308:case 36293:return sS;case 36289:case 36303:case 36311:case 36292:return aS}}function lS(r,e){r.uniform1fv(this.addr,e)}function cS(r,e){const t=ds(e,this.size,2);r.uniform2fv(this.addr,t)}function uS(r,e){const t=ds(e,this.size,3);r.uniform3fv(this.addr,t)}function hS(r,e){const t=ds(e,this.size,4);r.uniform4fv(this.addr,t)}function dS(r,e){const t=ds(e,this.size,4);r.uniformMatrix2fv(this.addr,!1,t)}function fS(r,e){const t=ds(e,this.size,9);r.uniformMatrix3fv(this.addr,!1,t)}function pS(r,e){const t=ds(e,this.size,16);r.uniformMatrix4fv(this.addr,!1,t)}function mS(r,e){r.uniform1iv(this.addr,e)}function _S(r,e){r.uniform2iv(this.addr,e)}function gS(r,e){r.uniform3iv(this.addr,e)}function vS(r,e){r.uniform4iv(this.addr,e)}function xS(r,e){r.uniform1uiv(this.addr,e)}function SS(r,e){r.uniform2uiv(this.addr,e)}function MS(r,e){r.uniform3uiv(this.addr,e)}function yS(r,e){r.uniform4uiv(this.addr,e)}function bS(r,e,t){const i=this.cache,n=e.length,s=Ao(t,n);Zt(i,s)||(r.uniform1iv(this.addr,s),Jt(i,s));let a;this.type===r.SAMPLER_2D_SHADOW?a=wo(Nf):a=Lf;for(let o=0;o!==n;++o)t.setTexture2D(e[o]||a,s[o])}function ES(r,e,t){const i=this.cache,n=e.length,s=Ao(t,n);Zt(i,s)||(r.uniform1iv(this.addr,s),Jt(i,s));for(let a=0;a!==n;++a)t.setTexture3D(e[a]||Of,s[a])}function TS(r,e,t){const i=this.cache,n=e.length,s=Ao(t,n);Zt(i,s)||(r.uniform1iv(this.addr,s),Jt(i,s));let a;this.type===r.SAMPLER_CUBE_SHADOW?a=wo(If):a=Ff;for(let o=0;o!==n;++o)t.setTextureCube(e[o]||a,s[o])}function AS(r,e,t){const i=this.cache,n=e.length,s=Ao(t,n);Zt(i,s)||(r.uniform1iv(this.addr,s),Jt(i,s));for(let a=0;a!==n;++a)t.setTexture2DArray(e[a]||Uf,s[a])}function wS(r){switch(r){case 5126:return lS;case 35664:return cS;case 35665:return uS;case 35666:return hS;case 35674:return dS;case 35675:return fS;case 35676:return pS;case 5124:case 35670:return mS;case 35667:case 35671:return _S;case 35668:case 35672:return gS;case 35669:case 35673:return vS;case 5125:return xS;case 36294:return SS;case 36295:return MS;case 36296:return yS;case 35678:case 36198:case 36298:case 36306:case 35682:return bS;case 35679:case 36299:case 36307:return ES;case 35680:case 36300:case 36308:case 36293:return TS;case 36289:case 36303:case 36311:case 36292:return AS}}class RS{constructor(e,t,i){this.id=e,this.addr=i,this.cache=[],this.type=t.type,this.setValue=oS(t.type)}}class CS{constructor(e,t,i){this.id=e,this.addr=i,this.cache=[],this.type=t.type,this.size=t.size,this.setValue=wS(t.type)}}class PS{constructor(e){this.id=e,this.seq=[],this.map={}}setValue(e,t,i){const n=this.seq;for(let s=0,a=n.length;s!==a;++s){const o=n[s];o.setValue(e,t[o.id],i)}}}const ul=/(\w+)(\])?(\[|\.)?/g;function Kh(r,e){r.seq.push(e),r.map[e.id]=e}function DS(r,e,t){const i=r.name,n=i.length;for(ul.lastIndex=0;;){const s=ul.exec(i),a=ul.lastIndex;let o=s[1];const l=s[2]==="]",c=s[3];if(l&&(o=o|0),c===void 0||c==="["&&a+2===n){Kh(t,c===void 0?new RS(o,r,e):new CS(o,r,e));break}else{let d=t.map[o];d===void 0&&(d=new PS(o),Kh(t,d)),t=d}}}class $a{constructor(e,t){this.seq=[],this.map={};const i=e.getProgramParameter(t,e.ACTIVE_UNIFORMS);for(let a=0;a<i;++a){const o=e.getActiveUniform(t,a),l=e.getUniformLocation(t,o.name);DS(o,l,this)}const n=[],s=[];for(const a of this.seq)a.type===e.SAMPLER_2D_SHADOW||a.type===e.SAMPLER_CUBE_SHADOW||a.type===e.SAMPLER_2D_ARRAY_SHADOW?n.push(a):s.push(a);n.length>0&&(this.seq=n.concat(s))}setValue(e,t,i,n){const s=this.map[t];s!==void 0&&s.setValue(e,i,n)}setOptional(e,t,i){const n=t[i];n!==void 0&&this.setValue(e,i,n)}static upload(e,t,i,n){for(let s=0,a=t.length;s!==a;++s){const o=t[s],l=i[o.id];l.needsUpdate!==!1&&o.setValue(e,l.value,n)}}static seqWithValue(e,t){const i=[];for(let n=0,s=e.length;n!==s;++n){const a=e[n];a.id in t&&i.push(a)}return i}}function Zh(r,e,t){const i=r.createShader(e);return r.shaderSource(i,t),r.compileShader(i),i}const LS=37297;let NS=0;function IS(r,e){const t=r.split(`
`),i=[],n=Math.max(e-6,0),s=Math.min(e+6,t.length);for(let a=n;a<s;a++){const o=a+1;i.push(`${o===e?">":" "} ${o}: ${t[a]}`)}return i.join(`
`)}const Jh=new Qe;function US(r){lt._getMatrix(Jh,lt.workingColorSpace,r);const e=`mat3( ${Jh.elements.map(t=>t.toFixed(4))} )`;switch(lt.getTransfer(r)){case co:return[e,"LinearTransferOETF"];case vt:return[e,"sRGBTransferOETF"];default:return We("WebGLProgram: Unsupported color space: ",r),[e,"LinearTransferOETF"]}}function Qh(r,e,t){const i=r.getShaderParameter(e,r.COMPILE_STATUS),s=(r.getShaderInfoLog(e)||"").trim();if(i&&s==="")return"";const a=/ERROR: 0:(\d+)/.exec(s);if(a){const o=parseInt(a[1]);return t.toUpperCase()+`

`+s+`

`+IS(r.getShaderSource(e),o)}else return s}function OS(r,e){const t=US(e);return[`vec4 ${r}( vec4 value ) {`,`	return ${t[1]}( vec4( ${t[0]} * value.rgb, value.a ) );`,"}"].join(`
`)}const FS={[Vc]:"Linear",[Wc]:"Reinhard",[Xc]:"Cineon",[To]:"ACESFilmic",[Yc]:"AgX",[Kc]:"Neutral",[qc]:"Custom"};function BS(r,e){const t=FS[e];return t===void 0?(We("WebGLProgram: Unsupported toneMapping:",e),"vec3 "+r+"( vec3 color ) { return LinearToneMapping( color ); }"):"vec3 "+r+"( vec3 color ) { return "+t+"ToneMapping( color ); }"}const ka=new F;function zS(){lt.getLuminanceCoefficients(ka);const r=ka.x.toFixed(4),e=ka.y.toFixed(4),t=ka.z.toFixed(4);return["float luminance( const in vec3 rgb ) {",`	const vec3 weights = vec3( ${r}, ${e}, ${t} );`,"	return dot( weights, rgb );","}"].join(`
`)}function kS(r){return[r.extensionClipCullDistance?"#extension GL_ANGLE_clip_cull_distance : require":"",r.extensionMultiDraw?"#extension GL_ANGLE_multi_draw : require":""].filter(ws).join(`
`)}function GS(r){const e=[];for(const t in r){const i=r[t];i!==!1&&e.push("#define "+t+" "+i)}return e.join(`
`)}function HS(r,e){const t={},i=r.getProgramParameter(e,r.ACTIVE_ATTRIBUTES);for(let n=0;n<i;n++){const s=r.getActiveAttrib(e,n),a=s.name;let o=1;s.type===r.FLOAT_MAT2&&(o=2),s.type===r.FLOAT_MAT3&&(o=3),s.type===r.FLOAT_MAT4&&(o=4),t[a]={type:s.type,location:r.getAttribLocation(e,a),locationSize:o}}return t}function ws(r){return r!==""}function $h(r,e){const t=e.numSpotLightShadows+e.numSpotLightMaps-e.numSpotLightShadowsWithMaps;return r.replace(/NUM_SUN_LIGHTS/g,e.numSunLights).replace(/NUM_DIR_LIGHTS/g,e.numDirLights).replace(/NUM_SPOT_LIGHTS/g,e.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,e.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,t).replace(/NUM_RECT_AREA_LIGHTS/g,e.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,e.numPointLights).replace(/NUM_HEMI_LIGHTS/g,e.numHemiLights).replace(/NUM_SUN_LIGHT_SHADOWS/g,e.numSunLightShadows).replace(/NUM_DIR_LIGHT_SHADOWS/g,e.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,e.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,e.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,e.numPointLightShadows).replace(/NUM_LIGHT_PROBE_GRIDS/g,e.numLightProbeGrids)}function jh(r,e){return r.replace(/NUM_CLIPPING_PLANES/g,e.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,e.numClippingPlanes-e.numClipIntersection)}const VS=/^[ \t]*#include +<([\w\d./]+)>/gm;function gc(r){return r.replace(VS,WS)}function WS(r,e){const t=et[e];if(t===void 0)throw new Error("THREE.WebGLProgram: Can not resolve #include <"+e+">");return gc(t)}const XS=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function ed(r){return r.replace(XS,qS)}function qS(r,e,t,i){let n="";for(let s=parseInt(e);s<parseInt(t);s++)n+=i.replace(/\[\s*i\s*\]/g,"[ "+s+" ]").replace(/UNROLLED_LOOP_INDEX/g,s);return n}function td(r){let e=`precision ${r.precision} float;
	precision ${r.precision} int;
	precision ${r.precision} sampler2D;
	precision ${r.precision} samplerCube;
	precision ${r.precision} sampler3D;
	precision ${r.precision} sampler2DArray;
	precision ${r.precision} sampler2DShadow;
	precision ${r.precision} samplerCubeShadow;
	precision ${r.precision} sampler2DArrayShadow;
	precision ${r.precision} isampler2D;
	precision ${r.precision} isampler3D;
	precision ${r.precision} isamplerCube;
	precision ${r.precision} isampler2DArray;
	precision ${r.precision} usampler2D;
	precision ${r.precision} usampler3D;
	precision ${r.precision} usamplerCube;
	precision ${r.precision} usampler2DArray;
	`;return r.precision==="highp"?e+=`
#define HIGH_PRECISION`:r.precision==="mediump"?e+=`
#define MEDIUM_PRECISION`:r.precision==="lowp"&&(e+=`
#define LOW_PRECISION`),e}const YS={[qa]:"SHADOWMAP_TYPE_PCF",[As]:"SHADOWMAP_TYPE_VSM"};function KS(r){return YS[r.shadowMapType]||"SHADOWMAP_TYPE_BASIC"}const ZS={[Gs]:"ENVMAP_MODE_REFRACTION"};function JS(r){return r.envMap===!1?"ENVMAP_MODE_REFLECTION":ZS[r.envMapMode]||"ENVMAP_MODE_REFLECTION"}const QS={[$d]:"ENVMAP_BLENDING_MULTIPLY",[__]:"ENVMAP_BLENDING_MIX",[g_]:"ENVMAP_BLENDING_ADD"};function $S(r){return r.envMap===!1?"ENVMAP_BLENDING_NONE":QS[r.combine]||"ENVMAP_BLENDING_NONE"}function jS(r,e,t,i){const n=r.getContext(),s=t.defines;let a=t.vertexShader,o=t.fragmentShader;const l=KS(t),c=t.envMapPMREM===!0?"ENVMAP_TYPE_PMREM":"ENVMAP_TYPE_CUBE",u=JS(t),d=$S(t),h=kS(t),f=GS(s),g=n.createProgram();let _,p,m=t.glslVersion?"#version "+t.glslVersion+`
`:"";t.isRawShaderMaterial?(_=["#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,f].filter(ws).join(`
`),_.length>0&&(_+=`
`),p=["#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,f].filter(ws).join(`
`),p.length>0&&(p+=`
`)):(_=[td(t),"#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,f,t.extensionClipCullDistance?"#define USE_CLIP_DISTANCE":"",t.batching?"#define USE_BATCHING":"",t.batchingColor?"#define USE_BATCHING_COLOR":"",t.instancing?"#define USE_INSTANCING":"",t.instancingColor?"#define USE_INSTANCING_COLOR":"",t.instancingMorph?"#define USE_INSTANCING_MORPH":"",t.useFog&&t.fog?"#define USE_FOG":"",t.useFog&&t.fogExp2?"#define FOG_EXP2":"",t.map?"#define USE_MAP":"",t.envMap?"#define USE_ENVMAP":"",t.envMap?"#define "+u:"",t.lightMap?"#define USE_LIGHTMAP":"",t.aoMap?"#define USE_AOMAP":"",t.bumpMap?"#define USE_BUMPMAP":"",t.normalMap?"#define USE_NORMALMAP":"",t.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",t.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",t.displacementMap?"#define USE_DISPLACEMENTMAP":"",t.emissiveMap?"#define USE_EMISSIVEMAP":"",t.anisotropy?"#define USE_ANISOTROPY":"",t.anisotropyMap?"#define USE_ANISOTROPYMAP":"",t.clearcoatMap?"#define USE_CLEARCOATMAP":"",t.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",t.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",t.diffuseRoughnessMap?"#define USE_DIFFUSE_ROUGHNESSMAP":"",t.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",t.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",t.specularMap?"#define USE_SPECULARMAP":"",t.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",t.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",t.roughnessMap?"#define USE_ROUGHNESSMAP":"",t.metalnessMap?"#define USE_METALNESSMAP":"",t.alphaMap?"#define USE_ALPHAMAP":"",t.alphaHash?"#define USE_ALPHAHASH":"",t.transmission?"#define USE_TRANSMISSION":"",t.transmissionMap?"#define USE_TRANSMISSIONMAP":"",t.thicknessMap?"#define USE_THICKNESSMAP":"",t.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",t.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",t.mapUv?"#define MAP_UV "+t.mapUv:"",t.alphaMapUv?"#define ALPHAMAP_UV "+t.alphaMapUv:"",t.lightMapUv?"#define LIGHTMAP_UV "+t.lightMapUv:"",t.aoMapUv?"#define AOMAP_UV "+t.aoMapUv:"",t.emissiveMapUv?"#define EMISSIVEMAP_UV "+t.emissiveMapUv:"",t.bumpMapUv?"#define BUMPMAP_UV "+t.bumpMapUv:"",t.normalMapUv?"#define NORMALMAP_UV "+t.normalMapUv:"",t.displacementMapUv?"#define DISPLACEMENTMAP_UV "+t.displacementMapUv:"",t.metalnessMapUv?"#define METALNESSMAP_UV "+t.metalnessMapUv:"",t.roughnessMapUv?"#define ROUGHNESSMAP_UV "+t.roughnessMapUv:"",t.anisotropyMapUv?"#define ANISOTROPYMAP_UV "+t.anisotropyMapUv:"",t.clearcoatMapUv?"#define CLEARCOATMAP_UV "+t.clearcoatMapUv:"",t.clearcoatNormalMapUv?"#define CLEARCOAT_NORMALMAP_UV "+t.clearcoatNormalMapUv:"",t.clearcoatRoughnessMapUv?"#define CLEARCOAT_ROUGHNESSMAP_UV "+t.clearcoatRoughnessMapUv:"",t.diffuseRoughnessMapUv?"#define DIFFUSE_ROUGHNESSMAP_UV "+t.diffuseRoughnessMapUv:"",t.iridescenceMapUv?"#define IRIDESCENCEMAP_UV "+t.iridescenceMapUv:"",t.iridescenceThicknessMapUv?"#define IRIDESCENCE_THICKNESSMAP_UV "+t.iridescenceThicknessMapUv:"",t.sheenColorMapUv?"#define SHEEN_COLORMAP_UV "+t.sheenColorMapUv:"",t.sheenRoughnessMapUv?"#define SHEEN_ROUGHNESSMAP_UV "+t.sheenRoughnessMapUv:"",t.specularMapUv?"#define SPECULARMAP_UV "+t.specularMapUv:"",t.specularColorMapUv?"#define SPECULAR_COLORMAP_UV "+t.specularColorMapUv:"",t.specularIntensityMapUv?"#define SPECULAR_INTENSITYMAP_UV "+t.specularIntensityMapUv:"",t.transmissionMapUv?"#define TRANSMISSIONMAP_UV "+t.transmissionMapUv:"",t.thicknessMapUv?"#define THICKNESSMAP_UV "+t.thicknessMapUv:"",t.vertexTangents&&t.flatShading===!1?"#define USE_TANGENT":"",t.vertexNormals?"#define HAS_NORMAL":"",t.vertexColors?"#define USE_COLOR":"",t.vertexAlphas?"#define USE_COLOR_ALPHA":"",t.vertexUv1s?"#define USE_UV1":"",t.vertexUv2s?"#define USE_UV2":"",t.vertexUv3s?"#define USE_UV3":"",t.pointsUvs?"#define USE_POINTS_UV":"",t.flatShading?"#define FLAT_SHADED":"",t.skinning?"#define USE_SKINNING":"",t.morphTargets?"#define USE_MORPHTARGETS":"",t.morphNormals&&t.flatShading===!1?"#define USE_MORPHNORMALS":"",t.morphColors?"#define USE_MORPHCOLORS":"",t.morphTargetsCount>0?"#define MORPHTARGETS_TEXTURE_STRIDE "+t.morphTextureStride:"",t.morphTargetsCount>0?"#define MORPHTARGETS_COUNT "+t.morphTargetsCount:"",t.doubleSided?"#define DOUBLE_SIDED":"",t.flipSided?"#define FLIP_SIDED":"",t.shadowMapEnabled?"#define USE_SHADOWMAP":"",t.shadowMapEnabled?"#define "+l:"",t.sizeAttenuation?"#define USE_SIZEATTENUATION":"",t.numLightProbes>0?"#define USE_LIGHT_PROBES":"",t.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",t.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 modelMatrix;","uniform mat4 modelViewMatrix;","uniform mat4 projectionMatrix;","uniform mat4 viewMatrix;","uniform mat3 normalMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;","#ifdef USE_INSTANCING","	attribute mat4 instanceMatrix;","#endif","#ifdef USE_INSTANCING_COLOR","	attribute vec3 instanceColor;","#endif","#ifdef USE_INSTANCING_MORPH","	uniform sampler2D morphTexture;","#endif","attribute vec3 position;","attribute vec3 normal;","attribute vec2 uv;","#ifdef USE_UV1","	attribute vec2 uv1;","#endif","#ifdef USE_UV2","	attribute vec2 uv2;","#endif","#ifdef USE_UV3","	attribute vec2 uv3;","#endif","#ifdef USE_TANGENT","	attribute vec4 tangent;","#endif","#if defined( USE_COLOR_ALPHA )","	attribute vec4 color;","#elif defined( USE_COLOR )","	attribute vec3 color;","#endif","#ifdef USE_SKINNING","	attribute vec4 skinIndex;","	attribute vec4 skinWeight;","#endif",`
`].filter(ws).join(`
`),p=[td(t),"#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,f,t.useFog&&t.fog?"#define USE_FOG":"",t.useFog&&t.fogExp2?"#define FOG_EXP2":"",t.alphaToCoverage?"#define ALPHA_TO_COVERAGE":"",t.map?"#define USE_MAP":"",t.matcap?"#define USE_MATCAP":"",t.envMap?"#define USE_ENVMAP":"",t.envMap?"#define "+c:"",t.envMap?"#define "+u:"",t.envMap?"#define "+d:"",t.envMapPMREM?"#define ENVMAP_MAX_LOD "+t.envMapMaxLod+".0":"",t.envMapPMREM?"#define ENVMAP_SIZE "+t.envMapSize+".0":"",t.lightMap?"#define USE_LIGHTMAP":"",t.aoMap?"#define USE_AOMAP":"",t.bumpMap?"#define USE_BUMPMAP":"",t.normalMap?"#define USE_NORMALMAP":"",t.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",t.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",t.packedNormalMap?"#define USE_PACKED_NORMALMAP":"",t.emissiveMap?"#define USE_EMISSIVEMAP":"",t.anisotropy?"#define USE_ANISOTROPY":"",t.anisotropyMap?"#define USE_ANISOTROPYMAP":"",t.clearcoat?"#define USE_CLEARCOAT":"",t.clearcoatMap?"#define USE_CLEARCOATMAP":"",t.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",t.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",t.diffuseRoughness?"#define USE_DIFFUSE_ROUGHNESS":"",t.diffuseRoughnessMap?"#define USE_DIFFUSE_ROUGHNESSMAP":"",t.dispersion?"#define USE_DISPERSION":"",t.retroreflection?"#define USE_RETROREFLECTION":"",t.iridescence?"#define USE_IRIDESCENCE":"",t.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",t.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",t.specularMap?"#define USE_SPECULARMAP":"",t.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",t.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",t.roughnessMap?"#define USE_ROUGHNESSMAP":"",t.metalnessMap?"#define USE_METALNESSMAP":"",t.alphaMap?"#define USE_ALPHAMAP":"",t.alphaTest?"#define USE_ALPHATEST":"",t.alphaHash?"#define USE_ALPHAHASH":"",t.sheen?"#define USE_SHEEN":"",t.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",t.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",t.transmission?"#define USE_TRANSMISSION":"",t.transmissionMap?"#define USE_TRANSMISSIONMAP":"",t.thicknessMap?"#define USE_THICKNESSMAP":"",t.vertexTangents&&t.flatShading===!1?"#define USE_TANGENT":"",t.vertexColors||t.instancingColor?"#define USE_COLOR":"",t.vertexAlphas||t.batchingColor?"#define USE_COLOR_ALPHA":"",t.vertexUv1s?"#define USE_UV1":"",t.vertexUv2s?"#define USE_UV2":"",t.vertexUv3s?"#define USE_UV3":"",t.pointsUvs?"#define USE_POINTS_UV":"",t.gradientMap?"#define USE_GRADIENTMAP":"",t.flatShading?"#define FLAT_SHADED":"",t.doubleSided?"#define DOUBLE_SIDED":"",t.flipSided?"#define FLIP_SIDED":"",t.shadowMapEnabled?"#define USE_SHADOWMAP":"",t.shadowMapEnabled?"#define "+l:"",t.premultipliedAlpha?"#define PREMULTIPLIED_ALPHA":"",t.numLightProbes>0?"#define USE_LIGHT_PROBES":"",t.decodeVideoTexture?"#define DECODE_VIDEO_TEXTURE":"",t.decodeVideoTextureEmissive?"#define DECODE_VIDEO_TEXTURE_EMISSIVE":"",t.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",t.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 viewMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;",t.toneMapping!==wn?"#define TONE_MAPPING":"",t.toneMapping!==wn?et.tonemapping_pars_fragment:"",t.toneMapping!==wn?BS("toneMapping",t.toneMapping):"",t.dithering?"#define DITHERING":"",t.opaque?"#define OPAQUE":"",et.colorspace_pars_fragment,OS("linearToOutputTexel",t.outputColorSpace),zS(),t.useDepthPacking?"#define DEPTH_PACKING "+t.depthPacking:"",`
`].filter(ws).join(`
`)),a=gc(a),a=$h(a,t),a=jh(a,t),o=gc(o),o=$h(o,t),o=jh(o,t),a=ed(a),o=ed(o),t.isRawShaderMaterial!==!0&&(m=`#version 300 es
`,_=[h,"#define attribute in","#define varying out","#define texture2D texture"].join(`
`)+`
`+_,p=["#define varying in",t.glslVersion===ih?"":"layout(location = 0) out highp vec4 pc_fragColor;",t.glslVersion===ih?"":"#define gl_FragColor pc_fragColor","#define gl_FragDepthEXT gl_FragDepth","#define texture2D texture","#define textureCube texture","#define texture2DProj textureProj","#define texture2DLodEXT textureLod","#define texture2DProjLodEXT textureProjLod","#define textureCubeLodEXT textureLod","#define texture2DGradEXT textureGrad","#define texture2DProjGradEXT textureProjGrad","#define textureCubeGradEXT textureGrad"].join(`
`)+`
`+p);const x=m+_+a,b=m+p+o,S=Zh(n,n.VERTEX_SHADER,x),E=Zh(n,n.FRAGMENT_SHADER,b);n.attachShader(g,S),n.attachShader(g,E),t.index0AttributeName!==void 0?n.bindAttribLocation(g,0,t.index0AttributeName):t.hasPositionAttribute===!0&&n.bindAttribLocation(g,0,"position"),n.linkProgram(g);function A(C){if(r.debug.checkShaderErrors){const L=n.getProgramInfoLog(g)||"",B=n.getShaderInfoLog(S)||"",O=n.getShaderInfoLog(E)||"",P=L.trim(),k=B.trim(),G=O.trim();let z=!0,ee=!0;if(n.getProgramParameter(g,n.LINK_STATUS)===!1)if(z=!1,typeof r.debug.onShaderError=="function")r.debug.onShaderError(n,g,S,E);else{const W=Qh(n,S,"vertex"),Z=Qh(n,E,"fragment");pt("WebGLProgram: Shader Error "+n.getError()+" - VALIDATE_STATUS "+n.getProgramParameter(g,n.VALIDATE_STATUS)+`

Material Name: `+C.name+`
Material Type: `+C.type+`

Program Info Log: `+P+`
`+W+`
`+Z)}else P!==""?We("WebGLProgram: Program Info Log:",P):(k===""||G==="")&&(ee=!1);ee&&(C.diagnostics={runnable:z,programLog:P,vertexShader:{log:k,prefix:_},fragmentShader:{log:G,prefix:p}})}n.deleteShader(S),n.deleteShader(E),v=new $a(n,g),M=HS(n,g)}let v;this.getUniforms=function(){return v===void 0&&A(this),v};let M;this.getAttributes=function(){return M===void 0&&A(this),M};let R=t.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return R===!1&&(R=n.getProgramParameter(g,LS)),R},this.destroy=function(){i.releaseStatesOfProgram(this),n.deleteProgram(g),this.program=void 0},this.type=t.shaderType,this.name=t.shaderName,this.id=NS++,this.cacheKey=e,this.usedTimes=1,this.program=g,this.vertexShader=S,this.fragmentShader=E,this}let eM=0;class tM{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(e,t,i){const n=this._getShaderCacheForMaterial(e);return n.has(t)===!1&&(n.add(t),t.usedTimes++),n.has(i)===!1&&(n.add(i),i.usedTimes++),this}remove(e){const t=this.materialCache.get(e);for(const i of t)i.usedTimes--,i.usedTimes===0&&this.shaderCache.delete(i.code);return this.materialCache.delete(e),this}getVertexShaderStage(e){return this._getShaderStage(e.vertexShader)}getFragmentShaderStage(e){return this._getShaderStage(e.fragmentShader)}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(e){const t=this.materialCache;let i=t.get(e);return i===void 0&&(i=new Set,t.set(e,i)),i}_getShaderStage(e){const t=this.shaderCache;let i=t.get(e);return i===void 0&&(i=new iM(e),t.set(e,i)),i}}class iM{constructor(e){this.id=eM++,this.code=e,this.usedTimes=0}}function nM(r){return r===Sr||r===ao||r===oo}function rM(r,e,t,i,n,s){const a=new ru,o=new tM,l=new Set,c=[],u=new Map,d=i.logarithmicDepthBuffer,h={MeshDepthMaterial:"depth",MeshDistanceMaterial:"distance",MeshNormalMaterial:"normal",MeshBasicMaterial:"basic",MeshLambertMaterial:"lambert",MeshPhongMaterial:"phong",MeshToonMaterial:"toon",MeshStandardMaterial:"physical",MeshPhysicalMaterial:"physical",MeshMatcapMaterial:"matcap",LineBasicMaterial:"basic",LineDashedMaterial:"dashed",PointsMaterial:"points",ShadowMaterial:"shadow",SpriteMaterial:"sprite"};function f(v){return l.add(v),v===0?"uv":`uv${v}`}function g(v,M,R,C,L,B){const O=C.fog,P=L.geometry,k=v.isMeshStandardMaterial||v.isMeshLambertMaterial||v.isMeshPhongMaterial?C.environment:null,G=v.isMeshStandardMaterial||v.isMeshLambertMaterial&&!v.envMap||v.isMeshPhongMaterial&&!v.envMap,z=e.get(v.envMap||k,G),ee=h[v.type];let W=i.precision;v.precision!==null&&(W=i.getMaxPrecision(v.precision),W!==v.precision&&We("WebGLProgram.getParameters:",v.precision,"not supported, using",W,"instead."));const Z=P.morphAttributes.position||P.morphAttributes.normal||P.morphAttributes.color,te=Z!==void 0?Z.length:0;let me=0;P.morphAttributes.position!==void 0&&(me=1),P.morphAttributes.normal!==void 0&&(me=2),P.morphAttributes.color!==void 0&&(me=3);let Pe,q,ie,fe;if(ee){const Me=sn[ee];Pe=Me.vertexShader,q=Me.fragmentShader}else{Pe=v.vertexShader,q=v.fragmentShader;const Me=o.getVertexShaderStage(v),Je=o.getFragmentShaderStage(v);o.update(v,Me,Je),ie=Me.id,fe=Je.id}const be=r.getRenderTarget(),de=r.state.buffers.depth.getReversed(),Oe=L.isInstancedMesh===!0,ft=L.isBatchedMesh===!0,Ne=!!v.map,$e=!!v.matcap,st=!!z,qe=st&&z.isPMREMTexture===!0,Mt=!!v.aoMap,we=!!v.lightMap,je=!!v.bumpMap&&v.wireframe===!1,_e=!!v.normalMap,it=!!v.displacementMap,Ke=!!v.emissiveMap,ct=!!v.metalnessMap,Et=!!v.roughnessMap,Pt=v.anisotropy>0,U=v.clearcoat>0,Ot=v.diffuseRoughness>0,Ge=v.dispersion>0,tt=v.retroreflectivity>0,ce=v.iridescence>0,gt=v.sheen>0,Be=v.transmission>0,ke=Pt&&!!v.anisotropyMap,w=U&&!!v.clearcoatMap,y=U&&!!v.clearcoatNormalMap,H=U&&!!v.clearcoatRoughnessMap,re=Ot&&!!v.diffuseRoughnessMap,$=ce&&!!v.iridescenceMap,le=ce&&!!v.iridescenceThicknessMap,pe=gt&&!!v.sheenColorMap,J=gt&&!!v.sheenRoughnessMap,Q=!!v.specularMap,oe=!!v.specularColorMap,D=!!v.specularIntensityMap,j=Be&&!!v.transmissionMap,K=Be&&!!v.thicknessMap,ue=!!v.gradientMap,ae=!!v.alphaMap,he=v.alphaTest>0,Ie=!!v.alphaHash,Ye=!!v.extensions;let se=wn;v.toneMapped&&(be===null||be.isXRRenderTarget===!0)&&(se=r.toneMapping);const Ue=qe?z.isCompressedCubeTexture?z.image[0].mipmaps:z.mipmaps:null,Xe={shaderID:ee,shaderType:v.type,shaderName:v.name,vertexShader:Pe,fragmentShader:q,defines:v.defines,customVertexShaderID:ie,customFragmentShaderID:fe,isRawShaderMaterial:v.isRawShaderMaterial===!0,glslVersion:v.glslVersion,precision:W,batching:ft,batchingColor:ft&&L._colorsTexture!==null,instancing:Oe,instancingColor:Oe&&L.instanceColor!==null,instancingMorph:Oe&&L.morphTexture!==null,outputColorSpace:be===null?r.outputColorSpace:be.isXRRenderTarget===!0?be.texture.colorSpace:lt.workingColorSpace,alphaToCoverage:!!v.alphaToCoverage,map:Ne,matcap:$e,envMap:st,envMapMode:st&&z.mapping,envMapPMREM:qe,envMapMaxLod:qe?Ue.length-1:null,envMapSize:qe?Ue[0].width:null,aoMap:Mt,lightMap:we,bumpMap:je,normalMap:_e,displacementMap:it,emissiveMap:Ke,normalMapObjectSpace:_e&&v.normalMapType===S_,normalMapTangentSpace:_e&&v.normalMapType===dc,packedNormalMap:_e&&v.normalMapType===dc&&nM(v.normalMap.format),metalnessMap:ct,roughnessMap:Et,anisotropy:Pt,anisotropyMap:ke,clearcoat:U,clearcoatMap:w,clearcoatNormalMap:y,clearcoatRoughnessMap:H,diffuseRoughness:Ot,diffuseRoughnessMap:re,dispersion:Ge,retroreflection:tt,iridescence:ce,iridescenceMap:$,iridescenceThicknessMap:le,sheen:gt,sheenColorMap:pe,sheenRoughnessMap:J,specularMap:Q,specularColorMap:oe,specularIntensityMap:D,transmission:Be,transmissionMap:j,thicknessMap:K,gradientMap:ue,opaque:v.transparent===!1&&v.blending===qr&&v.alphaToCoverage===!1,alphaMap:ae,alphaTest:he,alphaHash:Ie,combine:v.combine,mapUv:Ne&&f(v.map.channel),aoMapUv:Mt&&f(v.aoMap.channel),lightMapUv:we&&f(v.lightMap.channel),bumpMapUv:je&&f(v.bumpMap.channel),normalMapUv:_e&&f(v.normalMap.channel),displacementMapUv:it&&f(v.displacementMap.channel),emissiveMapUv:Ke&&f(v.emissiveMap.channel),metalnessMapUv:ct&&f(v.metalnessMap.channel),roughnessMapUv:Et&&f(v.roughnessMap.channel),anisotropyMapUv:ke&&f(v.anisotropyMap.channel),clearcoatMapUv:w&&f(v.clearcoatMap.channel),clearcoatNormalMapUv:y&&f(v.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:H&&f(v.clearcoatRoughnessMap.channel),diffuseRoughnessMapUv:re&&f(v.diffuseRoughnessMap.channel),iridescenceMapUv:$&&f(v.iridescenceMap.channel),iridescenceThicknessMapUv:le&&f(v.iridescenceThicknessMap.channel),sheenColorMapUv:pe&&f(v.sheenColorMap.channel),sheenRoughnessMapUv:J&&f(v.sheenRoughnessMap.channel),specularMapUv:Q&&f(v.specularMap.channel),specularColorMapUv:oe&&f(v.specularColorMap.channel),specularIntensityMapUv:D&&f(v.specularIntensityMap.channel),transmissionMapUv:j&&f(v.transmissionMap.channel),thicknessMapUv:K&&f(v.thicknessMap.channel),alphaMapUv:ae&&f(v.alphaMap.channel),vertexTangents:!!P.attributes.tangent&&(_e||Pt),vertexNormals:!!P.attributes.normal,vertexColors:v.vertexColors,vertexAlphas:v.vertexColors===!0&&!!P.attributes.color&&P.attributes.color.itemSize===4,pointsUvs:L.isPoints===!0&&!!P.attributes.uv&&(Ne||ae),fog:!!O,useFog:v.fog===!0,fogExp2:!!O&&O.isFogExp2,flatShading:v.wireframe===!1&&(v.flatShading===!0||P.attributes.normal===void 0&&_e===!1&&(v.isMeshLambertMaterial||v.isMeshPhongMaterial||v.isMeshStandardMaterial||v.isMeshPhysicalMaterial)),sizeAttenuation:v.sizeAttenuation===!0,logarithmicDepthBuffer:d,reversedDepthBuffer:de,skinning:L.isSkinnedMesh===!0,hasPositionAttribute:P.attributes.position!==void 0,morphTargets:P.morphAttributes.position!==void 0,morphNormals:P.morphAttributes.normal!==void 0,morphColors:P.morphAttributes.color!==void 0,morphTargetsCount:te,morphTextureStride:me,numSunLights:M.sun.length,numDirLights:M.directional.length,numPointLights:M.point.length,numSpotLights:M.spot.length,numSpotLightMaps:M.spotLightMap.length,numRectAreaLights:M.rectArea.length,numHemiLights:M.hemi.length,numSunLightShadows:M.sunShadowMap.length,numDirLightShadows:M.directionalShadowMap.length,numPointLightShadows:M.pointShadowMap.length,numSpotLightShadows:M.spotShadowMap.length,numSpotLightShadowsWithMaps:M.numSpotLightShadowsWithMaps,numLightProbes:M.numLightProbes,numLightProbeGrids:B.filter(Me=>Me.texture!==null).length,numClippingPlanes:s.numPlanes,numClipIntersection:s.numIntersection,dithering:v.dithering,shadowMapEnabled:r.shadowMap.enabled&&R.length>0,shadowMapType:r.shadowMap.type,toneMapping:se,decodeVideoTexture:Ne&&v.map.isVideoTexture===!0&&lt.getTransfer(v.map.colorSpace)===vt,decodeVideoTextureEmissive:Ke&&v.emissiveMap.isVideoTexture===!0&&lt.getTransfer(v.emissiveMap.colorSpace)===vt,premultipliedAlpha:v.premultipliedAlpha,doubleSided:v.side===an,flipSided:v.side===gi,useDepthPacking:v.depthPacking>=0,depthPacking:v.depthPacking||0,index0AttributeName:v.index0AttributeName,extensionClipCullDistance:Ye&&v.extensions.clipCullDistance===!0&&t.has("WEBGL_clip_cull_distance"),extensionMultiDraw:(Ye&&v.extensions.multiDraw===!0||ft)&&t.has("WEBGL_multi_draw"),rendererExtensionParallelShaderCompile:t.has("KHR_parallel_shader_compile"),customProgramCacheKey:v.customProgramCacheKey()};return Xe.vertexUv1s=l.has(1),Xe.vertexUv2s=l.has(2),Xe.vertexUv3s=l.has(3),l.clear(),Xe}function _(v){const M=[];if(v.shaderID?M.push(v.shaderID):(M.push(v.customVertexShaderID),M.push(v.customFragmentShaderID)),v.defines!==void 0)for(const R in v.defines)M.push(R),M.push(v.defines[R]);return v.isRawShaderMaterial===!1&&(p(M,v),m(M,v),M.push(r.outputColorSpace)),M.push(v.customProgramCacheKey),M.join()}function p(v,M){v.push(M.precision),v.push(M.outputColorSpace),v.push(M.envMapMode),v.push(M.envMapPMREM),v.push(M.envMapMaxLod),v.push(M.envMapSize),v.push(M.mapUv),v.push(M.alphaMapUv),v.push(M.lightMapUv),v.push(M.aoMapUv),v.push(M.bumpMapUv),v.push(M.normalMapUv),v.push(M.displacementMapUv),v.push(M.emissiveMapUv),v.push(M.metalnessMapUv),v.push(M.roughnessMapUv),v.push(M.anisotropyMapUv),v.push(M.clearcoatMapUv),v.push(M.clearcoatNormalMapUv),v.push(M.clearcoatRoughnessMapUv),v.push(M.diffuseRoughnessMapUv),v.push(M.iridescenceMapUv),v.push(M.iridescenceThicknessMapUv),v.push(M.sheenColorMapUv),v.push(M.sheenRoughnessMapUv),v.push(M.specularMapUv),v.push(M.specularColorMapUv),v.push(M.specularIntensityMapUv),v.push(M.transmissionMapUv),v.push(M.thicknessMapUv),v.push(M.combine),v.push(M.fogExp2),v.push(M.sizeAttenuation),v.push(M.morphTargetsCount),v.push(M.numSunLights),v.push(M.numDirLights),v.push(M.numPointLights),v.push(M.numSpotLights),v.push(M.numSpotLightMaps),v.push(M.numHemiLights),v.push(M.numRectAreaLights),v.push(M.numSunLightShadows),v.push(M.numDirLightShadows),v.push(M.numPointLightShadows),v.push(M.numSpotLightShadows),v.push(M.numSpotLightShadowsWithMaps),v.push(M.numLightProbes),v.push(M.numLightProbeGrids),v.push(M.shadowMapType),v.push(M.toneMapping),v.push(M.numClippingPlanes),v.push(M.numClipIntersection),v.push(M.depthPacking)}function m(v,M){a.disableAll(),M.instancing&&a.enable(0),M.instancingColor&&a.enable(1),M.instancingMorph&&a.enable(2),M.matcap&&a.enable(3),M.envMap&&a.enable(4),M.normalMapObjectSpace&&a.enable(5),M.normalMapTangentSpace&&a.enable(6),M.clearcoat&&a.enable(7),M.iridescence&&a.enable(8),M.alphaTest&&a.enable(9),M.vertexColors&&a.enable(10),M.vertexAlphas&&a.enable(11),M.vertexUv1s&&a.enable(12),M.vertexUv2s&&a.enable(13),M.vertexUv3s&&a.enable(14),M.vertexTangents&&a.enable(15),M.anisotropy&&a.enable(16),M.alphaHash&&a.enable(17),M.batching&&a.enable(18),M.dispersion&&a.enable(19),M.retroreflection&&a.enable(24),M.diffuseRoughness&&a.enable(25),M.batchingColor&&a.enable(20),M.gradientMap&&a.enable(21),M.packedNormalMap&&a.enable(22),M.vertexNormals&&a.enable(23),v.push(a.mask),a.disableAll(),M.fog&&a.enable(0),M.useFog&&a.enable(1),M.flatShading&&a.enable(2),M.logarithmicDepthBuffer&&a.enable(3),M.reversedDepthBuffer&&a.enable(4),M.skinning&&a.enable(5),M.morphTargets&&a.enable(6),M.morphNormals&&a.enable(7),M.morphColors&&a.enable(8),M.premultipliedAlpha&&a.enable(9),M.shadowMapEnabled&&a.enable(10),M.doubleSided&&a.enable(11),M.flipSided&&a.enable(12),M.useDepthPacking&&a.enable(13),M.dithering&&a.enable(14),M.transmission&&a.enable(15),M.sheen&&a.enable(16),M.opaque&&a.enable(17),M.pointsUvs&&a.enable(18),M.decodeVideoTexture&&a.enable(19),M.decodeVideoTextureEmissive&&a.enable(20),M.alphaToCoverage&&a.enable(21),M.numLightProbeGrids>0&&a.enable(22),M.hasPositionAttribute&&a.enable(23),v.push(a.mask)}function x(v){const M=h[v.type];let R;if(M){const C=sn[M];R=Ys.clone(C.uniforms)}else R=v.uniforms;return R}function b(v,M){let R=u.get(M);return R!==void 0?++R.usedTimes:(R=new jS(r,M,v,n),c.push(R),u.set(M,R)),R}function S(v){if(--v.usedTimes===0){const M=c.indexOf(v);c[M]=c[c.length-1],c.pop(),u.delete(v.cacheKey),v.destroy()}}function E(v){o.remove(v)}function A(){o.dispose()}return{getParameters:g,getProgramCacheKey:_,getUniforms:x,acquireProgram:b,releaseProgram:S,releaseShaderCache:E,programs:c,dispose:A}}function sM(){let r=new WeakMap;function e(a){return r.has(a)}function t(a){let o=r.get(a);return o===void 0&&(o={},r.set(a,o)),o}function i(a){r.delete(a)}function n(a,o,l){r.get(a)[o]=l}function s(){r=new WeakMap}return{has:e,get:t,remove:i,update:n,dispose:s}}function aM(r,e){return r.groupOrder!==e.groupOrder?r.groupOrder-e.groupOrder:r.renderOrder!==e.renderOrder?r.renderOrder-e.renderOrder:r.material.id!==e.material.id?r.material.id-e.material.id:r.materialVariant!==e.materialVariant?r.materialVariant-e.materialVariant:r.z!==e.z?r.z-e.z:r.id-e.id}function id(r,e){return r.groupOrder!==e.groupOrder?r.groupOrder-e.groupOrder:r.renderOrder!==e.renderOrder?r.renderOrder-e.renderOrder:r.z!==e.z?e.z-r.z:r.id-e.id}function nd(){const r=[];let e=0;const t=[],i=[],n=[];function s(){e=0,t.length=0,i.length=0,n.length=0}function a(h){let f=0;return h.isInstancedMesh&&(f+=2),h.isSkinnedMesh&&(f+=1),f}function o(h,f,g,_,p,m){let x=r[e];return x===void 0?(x={id:h.id,object:h,geometry:f,material:g,materialVariant:a(h),groupOrder:_,renderOrder:h.renderOrder,z:p,group:m},r[e]=x):(x.id=h.id,x.object=h,x.geometry=f,x.material=g,x.materialVariant=a(h),x.groupOrder=_,x.renderOrder=h.renderOrder,x.z=p,x.group=m),e++,x}function l(h,f,g,_,p,m,x){x.reversedDepth===!0&&(p=-p);const b=o(h,f,g,_,p,m);g.transmission>0?i.push(b):g.transparent===!0?n.push(b):t.push(b)}function c(h,f,g,_,p,m){const x=o(h,f,g,_,p,m);g.transmission>0?i.unshift(x):g.transparent===!0?n.unshift(x):t.unshift(x)}function u(h,f){t.length>1&&t.sort(h||aM),i.length>1&&i.sort(f||id),n.length>1&&n.sort(f||id)}function d(){for(let h=e,f=r.length;h<f;h++){const g=r[h];if(g.id===null)break;g.id=null,g.object=null,g.geometry=null,g.material=null,g.group=null}}return{opaque:t,transmissive:i,transparent:n,init:s,push:l,unshift:c,finish:d,sort:u}}function oM(){let r=new WeakMap;function e(i,n){const s=r.get(i);let a;return s===void 0?(a=new nd,r.set(i,[a])):n>=s.length?(a=new nd,s.push(a)):a=s[n],a}function t(){r=new WeakMap}return{get:e,dispose:t}}function lM(){const r={};return{get:function(e){if(r[e.id]!==void 0)return r[e.id];let t;switch(e.type){case"SunLight":case"DirectionalLight":t={direction:new F,color:new Ve};break;case"SpotLight":t={position:new F,direction:new F,color:new Ve,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case"PointLight":t={position:new F,color:new Ve,distance:0,decay:0};break;case"HemisphereLight":t={direction:new F,skyColor:new Ve,groundColor:new Ve};break;case"RectAreaLight":t={color:new Ve,position:new F,halfWidth:new F,halfHeight:new F};break}return r[e.id]=t,t}}}function cM(){const r={};return{get:function(e){if(r[e.id]!==void 0)return r[e.id];let t;switch(e.type){case"SunLight":case"DirectionalLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new ze};break;case"SpotLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new ze};break;case"PointLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new ze,shadowCameraNear:1,shadowCameraFar:1e3};break}return r[e.id]=t,t}}}let uM=0;function hM(r,e){return(e.castShadow?2:0)-(r.castShadow?2:0)+(e.map?1:0)-(r.map?1:0)}function dM(r){const e=new lM,t=cM(),i={version:0,hash:{sunLength:-1,directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numSunShadows:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1,numLightProbes:-1},ambient:[0,0,0],probe:[],sun:[],sunShadow:[],sunShadowMap:[],sunShadowMatrix:[],sunShadowCascade:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0,numLightProbes:0};for(let c=0;c<9;c++)i.probe.push(new F);const n=new F,s=new At,a=new At;function o(c){let u=0,d=0,h=0;for(let B=0;B<9;B++)i.probe[B].set(0,0,0);let f=0,g=0,_=0,p=0,m=0,x=0,b=0,S=0,E=0,A=0,v=0,M=0,R=0,C=0;c.sort(hM);for(let B=0,O=c.length;B<O;B++){const P=c[B],k=P.color,G=P.intensity,z=P.distance;let ee=null;if(P.shadow&&P.shadow.map&&(P.shadow.map.texture.format===Sr?ee=P.shadow.map.texture:ee=P.shadow.map.depthTexture||P.shadow.map.texture),P.isAmbientLight)u+=k.r*G,d+=k.g*G,h+=k.b*G;else if(P.isLightProbe){for(let W=0;W<9;W++)i.probe[W].addScaledVector(P.sh.coefficients[W],G);C++}else if(P.isSunLight){const W=e.get(P);if(W.color.copy(P.color).multiplyScalar(P.intensity),P.castShadow){const Z=P.shadow,te=t.get(P);te.shadowIntensity=Z.intensity,te.shadowBias=Z.bias,te.shadowNormalBias=Z.normalBias,te.shadowRadius=Z.radius,te.shadowMapSize.copy(Z.mapSize).multiply(Z.getFrameExtents()),i.sunShadow[g]=te,i.sunShadowMap[g]=ee;const me=Z.getViewportCount();for(let Pe=0;Pe<me;Pe++)i.sunShadowMatrix[_+Pe]=Z.getMatrix(Pe),i.sunShadowCascade[_+Pe]=Z._cascadeData[Pe];_+=me,g++}i.sun[f]=W,f++}else if(P.isDirectionalLight){const W=e.get(P);if(W.color.copy(P.color).multiplyScalar(P.intensity),P.castShadow){const Z=P.shadow,te=t.get(P);te.shadowIntensity=Z.intensity,te.shadowBias=Z.bias,te.shadowNormalBias=Z.normalBias,te.shadowRadius=Z.radius,te.shadowMapSize=Z.mapSize,i.directionalShadow[p]=te,i.directionalShadowMap[p]=ee,i.directionalShadowMatrix[p]=P.shadow.matrix,E++}i.directional[p]=W,p++}else if(P.isSpotLight){const W=e.get(P);W.position.setFromMatrixPosition(P.matrixWorld),W.color.copy(k).multiplyScalar(G),W.distance=z,W.coneCos=Math.cos(P.angle),W.penumbraCos=Math.cos(P.angle*(1-P.penumbra)),W.decay=P.decay,i.spot[x]=W;const Z=P.shadow;if(P.map&&(i.spotLightMap[M]=P.map,M++,Z.updateMatrices(P),P.castShadow&&R++),i.spotLightMatrix[x]=Z.matrix,P.castShadow){const te=t.get(P);te.shadowIntensity=Z.intensity,te.shadowBias=Z.bias,te.shadowNormalBias=Z.normalBias,te.shadowRadius=Z.radius,te.shadowMapSize=Z.mapSize,i.spotShadow[x]=te,i.spotShadowMap[x]=ee,v++}x++}else if(P.isRectAreaLight){const W=e.get(P);W.color.copy(k).multiplyScalar(G),W.halfWidth.set(P.width*.5,0,0),W.halfHeight.set(0,P.height*.5,0),i.rectArea[b]=W,b++}else if(P.isPointLight){const W=e.get(P);if(W.color.copy(P.color).multiplyScalar(P.intensity),W.distance=P.distance,W.decay=P.decay,P.castShadow){const Z=P.shadow,te=t.get(P);te.shadowIntensity=Z.intensity,te.shadowBias=Z.bias,te.shadowNormalBias=Z.normalBias,te.shadowRadius=Z.radius,te.shadowMapSize=Z.mapSize,te.shadowCameraNear=Z.camera.near,te.shadowCameraFar=Z.camera.far,i.pointShadow[m]=te,i.pointShadowMap[m]=ee,i.pointShadowMatrix[m]=P.shadow.matrix,A++}i.point[m]=W,m++}else if(P.isHemisphereLight){const W=e.get(P);W.skyColor.copy(P.color).multiplyScalar(G),W.groundColor.copy(P.groundColor).multiplyScalar(G),i.hemi[S]=W,S++}}b>0&&(r.has("OES_texture_float_linear")===!0?(i.rectAreaLTC1=ye.LTC_FLOAT_1,i.rectAreaLTC2=ye.LTC_FLOAT_2):(i.rectAreaLTC1=ye.LTC_HALF_1,i.rectAreaLTC2=ye.LTC_HALF_2)),i.ambient[0]=u,i.ambient[1]=d,i.ambient[2]=h;const L=i.hash;(L.sunLength!==f||L.directionalLength!==p||L.pointLength!==m||L.spotLength!==x||L.rectAreaLength!==b||L.hemiLength!==S||L.numSunShadows!==g||L.numDirectionalShadows!==E||L.numPointShadows!==A||L.numSpotShadows!==v||L.numSpotMaps!==M||L.numLightProbes!==C)&&(i.sun.length=f,i.directional.length=p,i.spot.length=x,i.rectArea.length=b,i.point.length=m,i.hemi.length=S,i.sunShadow.length=g,i.sunShadowMap.length=g,i.sunShadowMatrix.length=_,i.sunShadowCascade.length=_,i.directionalShadow.length=E,i.directionalShadowMap.length=E,i.directionalShadowMatrix.length=E,i.pointShadow.length=A,i.pointShadowMap.length=A,i.pointShadowMatrix.length=A,i.spotShadow.length=v,i.spotShadowMap.length=v,i.spotLightMatrix.length=v+M-R,i.spotLightMap.length=M,i.numSpotLightShadowsWithMaps=R,i.numLightProbes=C,L.sunLength=f,L.directionalLength=p,L.pointLength=m,L.spotLength=x,L.rectAreaLength=b,L.hemiLength=S,L.numSunShadows=g,L.numDirectionalShadows=E,L.numPointShadows=A,L.numSpotShadows=v,L.numSpotMaps=M,L.numLightProbes=C,i.version=uM++)}function l(c,u){let d=0,h=0,f=0,g=0,_=0,p=0;const m=u.matrixWorldInverse;for(let x=0,b=c.length;x<b;x++){const S=c[x];if(S.isSunLight){const E=i.sun[d];E.direction.setFromMatrixPosition(S.matrixWorld),E.direction.transformDirection(m),d++}else if(S.isDirectionalLight){const E=i.directional[h];E.direction.setFromMatrixPosition(S.matrixWorld),n.setFromMatrixPosition(S.target.matrixWorld),E.direction.sub(n),E.direction.transformDirection(m),h++}else if(S.isSpotLight){const E=i.spot[g];E.position.setFromMatrixPosition(S.matrixWorld),E.position.applyMatrix4(m),E.direction.setFromMatrixPosition(S.matrixWorld),n.setFromMatrixPosition(S.target.matrixWorld),E.direction.sub(n),E.direction.transformDirection(m),g++}else if(S.isRectAreaLight){const E=i.rectArea[_];E.position.setFromMatrixPosition(S.matrixWorld),E.position.applyMatrix4(m),a.identity(),s.copy(S.matrixWorld),s.premultiply(m),a.extractRotation(s),E.halfWidth.set(S.width*.5,0,0),E.halfHeight.set(0,S.height*.5,0),E.halfWidth.applyMatrix4(a),E.halfHeight.applyMatrix4(a),_++}else if(S.isPointLight){const E=i.point[f];E.position.setFromMatrixPosition(S.matrixWorld),E.position.applyMatrix4(m),f++}else if(S.isHemisphereLight){const E=i.hemi[p];E.direction.setFromMatrixPosition(S.matrixWorld),E.direction.transformDirection(m),p++}}}return{setup:o,setupView:l,state:i}}function rd(r){const e=new dM(r),t=[],i=[],n=[];function s(d){u.camera=d,t.length=0,i.length=0,n.length=0}function a(d){d.isLightProbeGrid?n.push(d):t.push(d)}function o(d){i.push(d)}function l(){e.setup(t),n.sort((d,h)=>d.priority-h.priority||d.id-h.id)}function c(d){e.setupView(t,d)}const u={lightsArray:t,shadowsArray:i,lightProbeGridArray:n,camera:null,lights:e,transmissionRenderTarget:{},textureUnits:0};return{init:s,state:u,setupLights:l,setupLightsView:c,pushLight:a,pushShadow:o}}function fM(r){let e=new WeakMap;function t(n,s=0){const a=e.get(n);let o;return a===void 0?(o=new rd(r),e.set(n,[o])):s>=a.length?(o=new rd(r),a.push(o)):o=a[s],o}function i(){e=new WeakMap}return{get:t,dispose:i}}const pM=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,mM=`uniform sampler2D shadow_pass;
uniform vec2 resolution;
uniform float radius;
void main() {
	const float samples = float( VSM_SAMPLES );
	float mean = 0.0;
	float squared_mean = 0.0;
	float uvStride = samples <= 1.0 ? 0.0 : 2.0 / ( samples - 1.0 );
	float uvStart = samples <= 1.0 ? 0.0 : - 1.0;
	for ( float i = 0.0; i < samples; i ++ ) {
		float uvOffset = uvStart + i * uvStride;
		#ifdef HORIZONTAL_PASS
			vec2 distribution = texture2D( shadow_pass, ( gl_FragCoord.xy + vec2( uvOffset, 0.0 ) * radius ) / resolution ).rg;
			mean += distribution.x;
			squared_mean += distribution.y * distribution.y + distribution.x * distribution.x;
		#else
			float depth = texture2D( shadow_pass, ( gl_FragCoord.xy + vec2( 0.0, uvOffset ) * radius ) / resolution ).r;
			mean += depth;
			squared_mean += depth * depth;
		#endif
	}
	mean = mean / samples;
	squared_mean = squared_mean / samples;
	float std_dev = sqrt( max( 0.0, squared_mean - mean * mean ) );
	gl_FragColor = vec4( mean, std_dev, 0.0, 1.0 );
}`,_M=[new F(1,0,0),new F(-1,0,0),new F(0,1,0),new F(0,-1,0),new F(0,0,1),new F(0,0,-1)],gM=[new F(0,-1,0),new F(0,-1,0),new F(0,0,1),new F(0,0,-1),new F(0,-1,0),new F(0,-1,0)],sd=new At,bs=new F,hl=new F;function vM(r,e,t){let i=new qs;const n=new ze,s=new ze,a=new Ht,o=new bg,l=new Eg,c={},u=t.maxTextureSize,d={[Yn]:gi,[gi]:Yn,[an]:an},h=new xt({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new ze},radius:{value:4}},vertexShader:pM,fragmentShader:mM}),f=h.clone();f.defines.HORIZONTAL_PASS=1;const g=new Bt;g.setAttribute("position",new jt(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));const _=new Lt(g,h),p=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=qa;let m=this.type;this.render=function(A,v,M){if(p.enabled===!1||p.autoUpdate===!1&&p.needsUpdate===!1||A.length===0)return;this.type===Qm&&(We("WebGLShadowMap: PCFSoftShadowMap has been removed. Using PCFShadowMap instead."),this.type=qa);const R=r.getRenderTarget(),C=r.getActiveCubeFace(),L=r.getActiveMipmapLevel(),B=r.state;B.setBlending(mr),B.buffers.depth.getReversed()===!0?B.buffers.color.setClear(0,0,0,0):B.buffers.color.setClear(1,1,1,1),B.buffers.depth.setTest(!0),B.setScissorTest(!1);const O=m!==this.type;O&&v.traverse(function(P){P.material&&(Array.isArray(P.material)?P.material.forEach(k=>k.needsUpdate=!0):P.material.needsUpdate=!0)});for(let P=0,k=A.length;P<k;P++){const G=A[P],z=G.shadow;if(z===void 0){We("WebGLShadowMap:",G,"has no shadow.");continue}if(z.autoUpdate===!1&&z.needsUpdate===!1)continue;n.copy(z.mapSize);const ee=z.getFrameExtents();n.multiply(ee),s.copy(z.mapSize),(n.x>u||n.y>u)&&(n.x>u&&(s.x=Math.floor(u/ee.x),n.x=s.x*ee.x,z.mapSize.x=s.x),n.y>u&&(s.y=Math.floor(u/ee.y),n.y=s.y*ee.y,z.mapSize.y=s.y));const W=r.state.buffers.depth.getReversed();if(z.camera._reversedDepth=W,z.map===null||O===!0){if(z.map!==null&&(z.map.depthTexture!==null&&(z.map.depthTexture.dispose(),z.map.depthTexture=null),z.map.dispose()),this.type===As){if(G.isPointLight){We("WebGLShadowMap: VSM shadow maps are not supported for PointLights. Use PCF or BasicShadowMap instead.");continue}z.map=new xi(n.x,n.y,{format:Sr,type:vi,minFilter:_i,magFilter:_i,generateMipmaps:!1}),z.map.texture.name=G.name+".shadowMap",z.map.depthTexture=new es(n.x,n.y,cn),z.map.depthTexture.name=G.name+".shadowMapDepth",z.map.depthTexture.format=Kn,z.map.depthTexture.compareFunction=null,z.map.depthTexture.minFilter=ni,z.map.depthTexture.magFilter=ni}else G.isPointLight?(z.map=new cu(n.x),z.map.depthTexture=new Mf(n.x,dn)):(z.map=new xi(n.x,n.y),z.map.depthTexture=new es(n.x,n.y,dn)),z.map.depthTexture.name=G.name+".shadowMap",z.map.depthTexture.format=Kn,this.type===qa?(z.map.depthTexture.compareFunction=W?cf:lf,z.map.depthTexture.minFilter=_i,z.map.depthTexture.magFilter=_i):(z.map.depthTexture.compareFunction=null,z.map.depthTexture.minFilter=ni,z.map.depthTexture.magFilter=ni);z.camera.updateProjectionMatrix()}z.map.isWebGLCubeRenderTarget!==!0&&(z.map.width!==n.x||z.map.height!==n.y)&&z.map.setSize(n.x,n.y);const Z=z.map.isWebGLCubeRenderTarget?6:z.getViewportCount();G.isPointLight!==!0&&z.updateMatrices(G,M);const te=(z.camera.layers.mask&4294967294)!==0?z.camera.layers:M.layers;for(let me=0;me<Z;me++){const Pe=z.getCamera(me);if(G.isPointLight){const q=z.camera,ie=z.matrix,fe=G.distance||q.far;fe!==q.far&&(q.far=fe,q.updateProjectionMatrix()),bs.setFromMatrixPosition(G.matrixWorld),q.position.copy(bs),hl.copy(q.position),hl.add(_M[me]),q.up.copy(gM[me]),q.lookAt(hl),q.updateMatrixWorld(),ie.makeTranslation(-bs.x,-bs.y,-bs.z),sd.multiplyMatrices(q.projectionMatrix,q.matrixWorldInverse),z._frustum.setFromProjectionMatrix(sd,q.coordinateSystem,q.reversedDepth)}if(z.map.isWebGLCubeRenderTarget)r.setRenderTarget(z.map,me),r.clear();else{me===0&&(r.setRenderTarget(z.map),r.clear());const q=z.getViewport(me);a.set(s.x*q.x,s.y*q.y,s.x*q.z,s.y*q.w),B.viewport(a)}i=z.getFrustum(me),S(v,M,Pe,G,te,this.type)}z.isPointLightShadow!==!0&&this.type===As&&x(z,M),z.needsUpdate=!1}m=this.type,p.needsUpdate=!1,r.setRenderTarget(R,C,L)};function x(A,v){const M=e.update(_);h.defines.VSM_SAMPLES!==A.blurSamples&&(h.defines.VSM_SAMPLES=A.blurSamples,f.defines.VSM_SAMPLES=A.blurSamples,h.needsUpdate=!0,f.needsUpdate=!0),A.mapPass===null?A.mapPass=new xi(n.x,n.y,{format:Sr,type:vi}):(A.mapPass.width!==A.map.width||A.mapPass.height!==A.map.height)&&A.mapPass.setSize(A.map.width,A.map.height),h.uniforms.shadow_pass.value=A.map.depthTexture,h.uniforms.resolution.value.set(A.map.width,A.map.height),h.uniforms.radius.value=A.radius,r.setRenderTarget(A.mapPass),r.clear(),r.renderBufferDirect(v,null,M,h,_,null),f.uniforms.shadow_pass.value=A.mapPass.texture,f.uniforms.resolution.value.set(A.map.width,A.map.height),f.uniforms.radius.value=A.radius,r.setRenderTarget(A.map),r.clear(),r.renderBufferDirect(v,null,M,f,_,null)}function b(A,v,M,R){let C=null;const L=M.isPointLight===!0?A.customDistanceMaterial:A.customDepthMaterial;if(L!==void 0)C=L;else if(C=M.isPointLight===!0?l:o,r.localClippingEnabled&&v.clipShadows===!0&&Array.isArray(v.clippingPlanes)&&v.clippingPlanes.length!==0||v.displacementMap&&v.displacementScale!==0||v.alphaMap&&v.alphaTest>0||v.map&&v.alphaTest>0||v.alphaToCoverage===!0){const B=C.uuid,O=v.uuid;let P=c[B];P===void 0&&(P={},c[B]=P);let k=P[O];k===void 0&&(k=C.clone(),P[O]=k,v.addEventListener("dispose",E)),C=k}if(C.visible=v.visible,C.wireframe=v.wireframe,R===As?C.side=v.shadowSide!==null?v.shadowSide:v.side:C.side=v.shadowSide!==null?v.shadowSide:d[v.side],C.alphaMap=v.alphaMap,C.alphaTest=v.alphaToCoverage===!0?.5:v.alphaTest,C.map=v.map,C.clipShadows=v.clipShadows,C.clippingPlanes=v.clippingPlanes,C.clipIntersection=v.clipIntersection,C.displacementMap=v.displacementMap,C.displacementScale=v.displacementScale,C.displacementBias=v.displacementBias,C.wireframeLinewidth=v.wireframeLinewidth,C.linewidth=v.linewidth,M.isPointLight===!0&&C.isMeshDistanceMaterial===!0){const B=r.properties.get(C);B.light=M}return C}function S(A,v,M,R,C,L){if(A.visible===!1)return;if(A.layers.test(C)&&(A.isMesh||A.isLine||A.isPoints)&&(A.castShadow||A.receiveShadow&&L===As)&&(!A.frustumCulled||A.intersectsFrustum(i))){A.modelViewMatrix.multiplyMatrices(M.matrixWorldInverse,A.matrixWorld);const P=e.update(A),k=A.material;if(Array.isArray(k)){const G=P.groups;for(let z=0,ee=G.length;z<ee;z++){const W=G[z],Z=k[W.materialIndex];if(Z&&Z.visible){const te=b(A,Z,R,L);A.onBeforeShadow(r,A,v,M,P,te,W),r.renderBufferDirect(M,null,P,te,A,W),A.onAfterShadow(r,A,v,M,P,te,W)}}}else if(k.visible){const G=b(A,k,R,L);A.onBeforeShadow(r,A,v,M,P,G,null),r.renderBufferDirect(M,null,P,G,A,null),A.onAfterShadow(r,A,v,M,P,G,null)}}const O=A.children;for(let P=0,k=O.length;P<k;P++)S(O[P],v,M,R,C,L)}function E(A){A.target.removeEventListener("dispose",E);for(const M in c){const R=c[M],C=A.target.uuid;C in R&&(R[C].dispose(),delete R[C])}}}function xM(r,e){function t(){let D=!1;const j=new Ht;let K=null;const ue=new Ht(0,0,0,0);return{setMask:function(ae){K!==ae&&!D&&(r.colorMask(ae,ae,ae,ae),K=ae)},setLocked:function(ae){D=ae},setClear:function(ae,he,Ie,Ye,se){se===!0&&(ae*=Ye,he*=Ye,Ie*=Ye),j.set(ae,he,Ie,Ye),ue.equals(j)===!1&&(r.clearColor(ae,he,Ie,Ye),ue.copy(j))},reset:function(){D=!1,K=null,ue.set(-1,0,0,0)}}}function i(){let D=!1,j=!1,K=null,ue=null,ae=null;return{setReversed:function(he){if(j!==he){const Ie=e.get("EXT_clip_control");he?Ie.clipControlEXT(Ie.LOWER_LEFT_EXT,Ie.ZERO_TO_ONE_EXT):Ie.clipControlEXT(Ie.LOWER_LEFT_EXT,Ie.NEGATIVE_ONE_TO_ONE_EXT),j=he;const Ye=ae;ae=null,this.setClear(Ye)}},getReversed:function(){return j},setTest:function(he){he?de(r.DEPTH_TEST):Oe(r.DEPTH_TEST)},setMask:function(he){K!==he&&!D&&(r.depthMask(he),K=he)},setFunc:function(he){if(j&&(he=D_[he]),ue!==he){switch(he){case wl:r.depthFunc(r.NEVER);break;case Rl:r.depthFunc(r.ALWAYS);break;case Cl:r.depthFunc(r.LESS);break;case ks:r.depthFunc(r.LEQUAL);break;case Pl:r.depthFunc(r.EQUAL);break;case Dl:r.depthFunc(r.GEQUAL);break;case Ll:r.depthFunc(r.GREATER);break;case Nl:r.depthFunc(r.NOTEQUAL);break;default:r.depthFunc(r.LEQUAL)}ue=he}},setLocked:function(he){D=he},setClear:function(he){ae!==he&&(ae=he,j&&(he=1-he),r.clearDepth(he))},reset:function(){D=!1,K=null,ue=null,ae=null,j=!1}}}function n(){let D=!1,j=null,K=null,ue=null,ae=null,he=null,Ie=null,Ye=null,se=null;return{setTest:function(Ue){D||(Ue?de(r.STENCIL_TEST):Oe(r.STENCIL_TEST))},setMask:function(Ue){j!==Ue&&!D&&(r.stencilMask(Ue),j=Ue)},setFunc:function(Ue,Xe,Me){(K!==Ue||ue!==Xe||ae!==Me)&&(r.stencilFunc(Ue,Xe,Me),K=Ue,ue=Xe,ae=Me)},setOp:function(Ue,Xe,Me){(he!==Ue||Ie!==Xe||Ye!==Me)&&(r.stencilOp(Ue,Xe,Me),he=Ue,Ie=Xe,Ye=Me)},setLocked:function(Ue){D=Ue},setClear:function(Ue){se!==Ue&&(r.clearStencil(Ue),se=Ue)},reset:function(){D=!1,j=null,K=null,ue=null,ae=null,he=null,Ie=null,Ye=null,se=null}}}const s=new t,a=new i,o=new n;let l={};const c=new WeakMap;let u={},d={},h={},f=new WeakMap,g=[],_=null,p=!1,m=null,x=null,b=null,S=null,E=null,A=null,v=null,M=new Ve(0,0,0),R=0,C=!1,L=null,B=null,O=null,P=null,k=null;const G=r.getParameter(r.MAX_COMBINED_TEXTURE_IMAGE_UNITS);let z=!1,ee=0;const W=r.getParameter(r.VERSION);W.indexOf("WebGL")!==-1?(ee=parseFloat(/^WebGL (\d)/.exec(W)[1]),z=ee>=1):W.indexOf("OpenGL ES")!==-1&&(ee=parseFloat(/^OpenGL ES (\d)/.exec(W)[1]),z=ee>=2);let Z=null,te={};const me=r.getParameter(r.SCISSOR_BOX),Pe=r.getParameter(r.VIEWPORT),q=new Ht().fromArray(me),ie=new Ht().fromArray(Pe);function fe(D,j,K,ue){const ae=new Uint8Array(4),he=r.createTexture();r.bindTexture(D,he),r.texParameteri(D,r.TEXTURE_MIN_FILTER,r.NEAREST),r.texParameteri(D,r.TEXTURE_MAG_FILTER,r.NEAREST);for(let Ie=0;Ie<K;Ie++)D===r.TEXTURE_3D||D===r.TEXTURE_2D_ARRAY?r.texImage3D(j,0,r.RGBA,1,1,ue,0,r.RGBA,r.UNSIGNED_BYTE,ae):r.texImage2D(j+Ie,0,r.RGBA,1,1,0,r.RGBA,r.UNSIGNED_BYTE,ae);return he}const be={};be[r.TEXTURE_2D]=fe(r.TEXTURE_2D,r.TEXTURE_2D,1),be[r.TEXTURE_CUBE_MAP]=fe(r.TEXTURE_CUBE_MAP,r.TEXTURE_CUBE_MAP_POSITIVE_X,6),be[r.TEXTURE_2D_ARRAY]=fe(r.TEXTURE_2D_ARRAY,r.TEXTURE_2D_ARRAY,1,1),be[r.TEXTURE_3D]=fe(r.TEXTURE_3D,r.TEXTURE_3D,1,1),s.setClear(0,0,0,1),a.setClear(1),o.setClear(0),de(r.DEPTH_TEST),a.setFunc(ks),je(!1),_e(ju),de(r.CULL_FACE),Mt(mr);function de(D){u[D]!==!0&&(r.enable(D),u[D]=!0)}function Oe(D){u[D]!==!1&&(r.disable(D),u[D]=!1)}function ft(D,j){return h[D]!==j?(r.bindFramebuffer(D,j),h[D]=j,D===r.DRAW_FRAMEBUFFER&&(h[r.FRAMEBUFFER]=j),D===r.FRAMEBUFFER&&(h[r.DRAW_FRAMEBUFFER]=j),!0):!1}function Ne(D,j){let K=g,ue=!1;if(D){K=f.get(j),K===void 0&&(K=[],f.set(j,K));const ae=D.textures;if(K.length!==ae.length||K[0]!==r.COLOR_ATTACHMENT0){for(let he=0,Ie=ae.length;he<Ie;he++)K[he]=r.COLOR_ATTACHMENT0+he;K.length=ae.length,ue=!0}}else K[0]!==r.BACK&&(K[0]=r.BACK,ue=!0);ue&&r.drawBuffers(K)}function $e(D){return _!==D?(r.useProgram(D),_=D,!0):!1}const st={[Fr]:r.FUNC_ADD,[jm]:r.FUNC_SUBTRACT,[e_]:r.FUNC_REVERSE_SUBTRACT};st[t_]=r.MIN,st[i_]=r.MAX;const qe={[n_]:r.ZERO,[r_]:r.ONE,[s_]:r.SRC_COLOR,[Jd]:r.SRC_ALPHA,[h_]:r.SRC_ALPHA_SATURATE,[c_]:r.DST_COLOR,[o_]:r.DST_ALPHA,[a_]:r.ONE_MINUS_SRC_COLOR,[Qd]:r.ONE_MINUS_SRC_ALPHA,[u_]:r.ONE_MINUS_DST_COLOR,[l_]:r.ONE_MINUS_DST_ALPHA,[d_]:r.CONSTANT_COLOR,[f_]:r.ONE_MINUS_CONSTANT_COLOR,[p_]:r.CONSTANT_ALPHA,[m_]:r.ONE_MINUS_CONSTANT_ALPHA};function Mt(D,j,K,ue,ae,he,Ie,Ye,se,Ue){if(D===mr){p===!0&&(Oe(r.BLEND),p=!1);return}if(p===!1&&(de(r.BLEND),p=!0),D!==$m){if(D!==m||Ue!==C){if((x!==Fr||E!==Fr)&&(r.blendEquation(r.FUNC_ADD),x=Fr,E=Fr),Ue)switch(D){case qr:r.blendFuncSeparate(r.ONE,r.ONE_MINUS_SRC_ALPHA,r.ONE,r.ONE_MINUS_SRC_ALPHA);break;case Gi:r.blendFunc(r.ONE,r.ONE);break;case eh:r.blendFuncSeparate(r.ZERO,r.ONE_MINUS_SRC_COLOR,r.ZERO,r.ONE);break;case th:r.blendFuncSeparate(r.DST_COLOR,r.ONE_MINUS_SRC_ALPHA,r.ZERO,r.ONE);break;default:pt("WebGLState: Invalid blending: ",D);break}else switch(D){case qr:r.blendFuncSeparate(r.SRC_ALPHA,r.ONE_MINUS_SRC_ALPHA,r.ONE,r.ONE_MINUS_SRC_ALPHA);break;case Gi:r.blendFuncSeparate(r.SRC_ALPHA,r.ONE,r.ONE,r.ONE);break;case eh:pt("WebGLState: SubtractiveBlending requires material.premultipliedAlpha = true");break;case th:pt("WebGLState: MultiplyBlending requires material.premultipliedAlpha = true");break;default:pt("WebGLState: Invalid blending: ",D);break}b=null,S=null,A=null,v=null,M.set(0,0,0),R=0,m=D,C=Ue}return}ae=ae||j,he=he||K,Ie=Ie||ue,(j!==x||ae!==E)&&(r.blendEquationSeparate(st[j],st[ae]),x=j,E=ae),(K!==b||ue!==S||he!==A||Ie!==v)&&(r.blendFuncSeparate(qe[K],qe[ue],qe[he],qe[Ie]),b=K,S=ue,A=he,v=Ie),(Ye.equals(M)===!1||se!==R)&&(r.blendColor(Ye.r,Ye.g,Ye.b,se),M.copy(Ye),R=se),m=D,C=!1}function we(D,j){D.side===an?Oe(r.CULL_FACE):de(r.CULL_FACE);let K=D.side===gi;j&&(K=!K),je(K),D.blending===qr&&D.transparent===!1?Mt(mr):Mt(D.blending,D.blendEquation,D.blendSrc,D.blendDst,D.blendEquationAlpha,D.blendSrcAlpha,D.blendDstAlpha,D.blendColor,D.blendAlpha,D.premultipliedAlpha),a.setFunc(D.depthFunc),a.setTest(D.depthTest),a.setMask(D.depthWrite),s.setMask(D.colorWrite);const ue=D.stencilWrite;o.setTest(ue),ue&&(o.setMask(D.stencilWriteMask),o.setFunc(D.stencilFunc,D.stencilRef,D.stencilFuncMask),o.setOp(D.stencilFail,D.stencilZFail,D.stencilZPass)),Ke(D.polygonOffset,D.polygonOffsetFactor,D.polygonOffsetUnits),D.alphaToCoverage===!0?de(r.SAMPLE_ALPHA_TO_COVERAGE):Oe(r.SAMPLE_ALPHA_TO_COVERAGE)}function je(D){L!==D&&(D?r.frontFace(r.CW):r.frontFace(r.CCW),L=D)}function _e(D){D!==Zm?(de(r.CULL_FACE),D!==B&&(D===ju?r.cullFace(r.BACK):D===Jm?r.cullFace(r.FRONT):r.cullFace(r.FRONT_AND_BACK))):Oe(r.CULL_FACE),B=D}function it(D){D!==O&&(z&&r.lineWidth(D),O=D)}function Ke(D,j,K){D?(de(r.POLYGON_OFFSET_FILL),(P!==j||k!==K)&&(P=j,k=K,a.getReversed()&&(j=-j,K=-K),r.polygonOffset(j,K))):Oe(r.POLYGON_OFFSET_FILL)}function ct(D){D?de(r.SCISSOR_TEST):Oe(r.SCISSOR_TEST)}function Et(D){D===void 0&&(D=r.TEXTURE0+G-1),Z!==D&&(r.activeTexture(D),Z=D)}function Pt(D,j,K){K===void 0&&(Z===null?K=r.TEXTURE0+G-1:K=Z);let ue=te[K];ue===void 0&&(ue={type:void 0,texture:void 0},te[K]=ue),(ue.type!==D||ue.texture!==j)&&(Z!==K&&(r.activeTexture(K),Z=K),r.bindTexture(D,j||be[D]),ue.type=D,ue.texture=j)}function U(){const D=te[Z];D!==void 0&&D.type!==void 0&&(r.bindTexture(D.type,null),D.type=void 0,D.texture=void 0)}function Ot(){try{r.compressedTexImage2D(...arguments)}catch(D){pt("WebGLState:",D)}}function Ge(){try{r.compressedTexImage3D(...arguments)}catch(D){pt("WebGLState:",D)}}function tt(){try{r.texSubImage2D(...arguments)}catch(D){pt("WebGLState:",D)}}function ce(){try{r.texSubImage3D(...arguments)}catch(D){pt("WebGLState:",D)}}function gt(){try{r.compressedTexSubImage2D(...arguments)}catch(D){pt("WebGLState:",D)}}function Be(){try{r.compressedTexSubImage3D(...arguments)}catch(D){pt("WebGLState:",D)}}function ke(){try{r.texStorage2D(...arguments)}catch(D){pt("WebGLState:",D)}}function w(){try{r.texStorage3D(...arguments)}catch(D){pt("WebGLState:",D)}}function y(){try{r.texImage2D(...arguments)}catch(D){pt("WebGLState:",D)}}function H(){try{r.texImage3D(...arguments)}catch(D){pt("WebGLState:",D)}}function re(D){return d[D]!==void 0?d[D]:r.getParameter(D)}function $(D,j){d[D]!==j&&(r.pixelStorei(D,j),d[D]=j)}function le(D){q.equals(D)===!1&&(r.scissor(D.x,D.y,D.z,D.w),q.copy(D))}function pe(D){ie.equals(D)===!1&&(r.viewport(D.x,D.y,D.z,D.w),ie.copy(D))}function J(D,j){let K=c.get(j);K===void 0&&(K=new WeakMap,c.set(j,K));let ue=K.get(D);ue===void 0&&(ue=r.getUniformBlockIndex(j,D.name),r.uniformBlockBinding(j,ue,ue),K.set(D,ue))}function Q(D,j,K){const ae=c.get(j).get(D);l[ae]!==K&&(r.bindBufferBase(r.UNIFORM_BUFFER,ae,K),l[ae]=K)}function oe(){r.disable(r.BLEND),r.disable(r.CULL_FACE),r.disable(r.DEPTH_TEST),r.disable(r.POLYGON_OFFSET_FILL),r.disable(r.SCISSOR_TEST),r.disable(r.STENCIL_TEST),r.disable(r.SAMPLE_ALPHA_TO_COVERAGE),r.blendEquation(r.FUNC_ADD),r.blendFunc(r.ONE,r.ZERO),r.blendFuncSeparate(r.ONE,r.ZERO,r.ONE,r.ZERO),r.blendColor(0,0,0,0),r.colorMask(!0,!0,!0,!0),r.clearColor(0,0,0,0),r.depthMask(!0),r.depthFunc(r.LESS),a.setReversed(!1),r.clearDepth(1),r.stencilMask(4294967295),r.stencilFunc(r.ALWAYS,0,4294967295),r.stencilOp(r.KEEP,r.KEEP,r.KEEP),r.clearStencil(0),r.cullFace(r.BACK),r.frontFace(r.CCW),r.polygonOffset(0,0),r.activeTexture(r.TEXTURE0),r.bindFramebuffer(r.FRAMEBUFFER,null),r.bindFramebuffer(r.DRAW_FRAMEBUFFER,null),r.bindFramebuffer(r.READ_FRAMEBUFFER,null),r.useProgram(null),r.lineWidth(1),r.scissor(0,0,r.canvas.width,r.canvas.height),r.viewport(0,0,r.canvas.width,r.canvas.height),r.pixelStorei(r.PACK_ALIGNMENT,4),r.pixelStorei(r.UNPACK_ALIGNMENT,4),r.pixelStorei(r.UNPACK_FLIP_Y_WEBGL,!1),r.pixelStorei(r.UNPACK_PREMULTIPLY_ALPHA_WEBGL,!1),r.pixelStorei(r.UNPACK_COLORSPACE_CONVERSION_WEBGL,r.BROWSER_DEFAULT_WEBGL),r.pixelStorei(r.PACK_ROW_LENGTH,0),r.pixelStorei(r.PACK_SKIP_PIXELS,0),r.pixelStorei(r.PACK_SKIP_ROWS,0),r.pixelStorei(r.UNPACK_ROW_LENGTH,0),r.pixelStorei(r.UNPACK_IMAGE_HEIGHT,0),r.pixelStorei(r.UNPACK_SKIP_PIXELS,0),r.pixelStorei(r.UNPACK_SKIP_ROWS,0),r.pixelStorei(r.UNPACK_SKIP_IMAGES,0),u={},d={},Z=null,te={},h={},l={},f=new WeakMap,g=[],_=null,p=!1,m=null,x=null,b=null,S=null,E=null,A=null,v=null,M=new Ve(0,0,0),R=0,C=!1,L=null,B=null,O=null,P=null,k=null,q.set(0,0,r.canvas.width,r.canvas.height),ie.set(0,0,r.canvas.width,r.canvas.height),s.reset(),a.reset(),o.reset()}return{buffers:{color:s,depth:a,stencil:o},enable:de,disable:Oe,bindFramebuffer:ft,drawBuffers:Ne,useProgram:$e,setBlending:Mt,setMaterial:we,setFlipSided:je,setCullFace:_e,setLineWidth:it,setPolygonOffset:Ke,setScissorTest:ct,activeTexture:Et,bindTexture:Pt,unbindTexture:U,compressedTexImage2D:Ot,compressedTexImage3D:Ge,texImage2D:y,texImage3D:H,pixelStorei:$,getParameter:re,updateUBOMapping:J,uniformBlockBinding:Q,texStorage2D:ke,texStorage3D:w,texSubImage2D:tt,texSubImage3D:ce,compressedTexSubImage2D:gt,compressedTexSubImage3D:Be,scissor:le,viewport:pe,reset:oe}}function SM(r,e,t,i,n,s,a){const o=e.has("WEBGL_multisampled_render_to_texture")?e.get("WEBGL_multisampled_render_to_texture"):null,l=typeof navigator>"u"?!1:/OculusBrowser/g.test(navigator.userAgent),c=new ze,u=new WeakMap,d=new Set;let h;const f=new WeakMap,g=new Set,_=new FinalizationRegistry(w=>g.delete(w));let p=!1;try{p=typeof OffscreenCanvas<"u"&&new OffscreenCanvas(1,1).getContext("2d")!==null}catch{}function m(w,y){return p?new OffscreenCanvas(w,y):Ws("canvas")}function x(w,y,H){let re=1;const $=ke(w);if(($.width>H||$.height>H)&&(re=H/Math.max($.width,$.height)),re<1)if(typeof HTMLImageElement<"u"&&w instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&w instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&w instanceof ImageBitmap||typeof VideoFrame<"u"&&w instanceof VideoFrame){const le=Math.floor(re*$.width),pe=Math.floor(re*$.height);h===void 0&&(h=m(le,pe));const J=y?m(le,pe):h;return J.width=le,J.height=pe,J.getContext("2d").drawImage(w,0,0,le,pe),We("WebGLRenderer: Texture has been resized from ("+$.width+"x"+$.height+") to ("+le+"x"+pe+")."),J}else return"data"in w&&We("WebGLRenderer: Image in DataTexture is too big ("+$.width+"x"+$.height+")."),w;return w}function b(w){return w.generateMipmaps}function S(w){r.generateMipmap(w)}function E(w){return w.isWebGLCubeRenderTarget?r.TEXTURE_CUBE_MAP:w.isWebGL3DRenderTarget?r.TEXTURE_3D:w.isWebGLArrayRenderTarget||w.isCompressedArrayTexture?r.TEXTURE_2D_ARRAY:r.TEXTURE_2D}function A(w,y,H,re,$,le=!1){if(w!==null){if(r[w]!==void 0)return r[w];We("WebGLRenderer: Attempt to use non-existing WebGL internal format '"+w+"'")}let pe;re&&(pe=e.get("EXT_texture_norm16"),pe||We("WebGLRenderer: Unable to use normalized textures without EXT_texture_norm16 extension"));let J=y;if(y===r.RED&&(H===r.FLOAT&&(J=r.R32F),H===r.HALF_FLOAT&&(J=r.R16F),H===r.UNSIGNED_BYTE&&(J=r.R8),H===r.UNSIGNED_SHORT&&pe&&(J=pe.R16_EXT),H===r.SHORT&&pe&&(J=pe.R16_SNORM_EXT)),y===r.RED_INTEGER&&(H===r.UNSIGNED_BYTE&&(J=r.R8UI),H===r.UNSIGNED_SHORT&&(J=r.R16UI),H===r.UNSIGNED_INT&&(J=r.R32UI),H===r.BYTE&&(J=r.R8I),H===r.SHORT&&(J=r.R16I),H===r.INT&&(J=r.R32I)),y===r.RG&&(H===r.FLOAT&&(J=r.RG32F),H===r.HALF_FLOAT&&(J=r.RG16F),H===r.UNSIGNED_BYTE&&(J=r.RG8),H===r.UNSIGNED_SHORT&&pe&&(J=pe.RG16_EXT),H===r.SHORT&&pe&&(J=pe.RG16_SNORM_EXT)),y===r.RG_INTEGER&&(H===r.UNSIGNED_BYTE&&(J=r.RG8UI),H===r.UNSIGNED_SHORT&&(J=r.RG16UI),H===r.UNSIGNED_INT&&(J=r.RG32UI),H===r.BYTE&&(J=r.RG8I),H===r.SHORT&&(J=r.RG16I),H===r.INT&&(J=r.RG32I)),y===r.RGB_INTEGER&&(H===r.UNSIGNED_BYTE&&(J=r.RGB8UI),H===r.UNSIGNED_SHORT&&(J=r.RGB16UI),H===r.UNSIGNED_INT&&(J=r.RGB32UI),H===r.BYTE&&(J=r.RGB8I),H===r.SHORT&&(J=r.RGB16I),H===r.INT&&(J=r.RGB32I)),y===r.RGBA_INTEGER&&(H===r.UNSIGNED_BYTE&&(J=r.RGBA8UI),H===r.UNSIGNED_SHORT&&(J=r.RGBA16UI),H===r.UNSIGNED_INT&&(J=r.RGBA32UI),H===r.BYTE&&(J=r.RGBA8I),H===r.SHORT&&(J=r.RGBA16I),H===r.INT&&(J=r.RGBA32I)),y===r.RGB&&(H===r.UNSIGNED_SHORT&&pe&&(J=pe.RGB16_EXT),H===r.SHORT&&pe&&(J=pe.RGB16_SNORM_EXT),H===r.UNSIGNED_INT_5_9_9_9_REV&&(J=r.RGB9_E5),H===r.UNSIGNED_INT_10F_11F_11F_REV&&(J=r.R11F_G11F_B10F)),y===r.RGBA){const Q=le?co:lt.getTransfer($);H===r.FLOAT&&(J=r.RGBA32F),H===r.HALF_FLOAT&&(J=r.RGBA16F),H===r.UNSIGNED_BYTE&&(J=Q===vt?r.SRGB8_ALPHA8:r.RGBA8),H===r.UNSIGNED_SHORT&&pe&&(J=pe.RGBA16_EXT),H===r.SHORT&&pe&&(J=pe.RGBA16_SNORM_EXT),H===r.UNSIGNED_SHORT_4_4_4_4&&(J=r.RGBA4),H===r.UNSIGNED_SHORT_5_5_5_1&&(J=r.RGB5_A1)}return(J===r.R16F||J===r.R32F||J===r.RG16F||J===r.RG32F||J===r.RGBA16F||J===r.RGBA32F)&&e.get("EXT_color_buffer_float"),J}function v(w,y){let H;return w?y===null||y===dn||y===jr?H=r.DEPTH24_STENCIL8:y===cn?H=r.DEPTH32F_STENCIL8:y===Hs&&(H=r.DEPTH24_STENCIL8,We("DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.")):y===null||y===dn||y===jr?H=r.DEPTH_COMPONENT24:y===cn?H=r.DEPTH_COMPONENT32F:y===Hs&&(H=r.DEPTH_COMPONENT16),H}function M(w,y){return b(w)===!0||w.isFramebufferTexture&&w.minFilter!==ni&&w.minFilter!==_i?Math.log2(Math.max(y.width,y.height))+1:w.mipmaps.length>0?w.mipmaps.length:w.isCompressedTexture&&Array.isArray(w.image)?y.mipmaps.length:1}function R(w){const y=new WeakRef(w);i.get(w).__ref=y,g.add(y),_.register(w,y,y)}function C(w){const y=i.get(w).__ref;y!==void 0&&(g.delete(y),_.unregister(y))}function L(w){O(w.target)}function B(w){P(w.target)}function O(w){w.removeEventListener("dispose",L),C(w),G(w),w.isVideoTexture&&u.delete(w),w.isHTMLTexture&&d.delete(w)}function P(w){w.removeEventListener("dispose",B),C(w),ee(w)}function k(){for(const w of g){const y=w.deref();y!==void 0&&(y.isRenderTarget===!0?P(y):O(y))}g.clear(),d.clear()}function G(w){const y=i.get(w);if(y.__webglInit===void 0)return;const H=w.source,re=f.get(H);if(re){const $=re[y.__cacheKey];$.usedTimes--,$.usedTimes===0&&z(w),Object.keys(re).length===0&&f.delete(H)}i.remove(w)}function z(w){const y=i.get(w);r.deleteTexture(y.__webglTexture);const H=w.source,re=f.get(H);delete re[y.__cacheKey],a.memory.textures--}function ee(w){const y=i.get(w);y.__depthDisposeCallback&&y.__depthDisposeCallback();const H=w.depthTexture;if(H&&H.renderTarget===w&&O(H),w.isWebGLCubeRenderTarget)for(let $=0;$<6;$++){if(Array.isArray(y.__webglFramebuffer[$]))for(let le=0;le<y.__webglFramebuffer[$].length;le++)r.deleteFramebuffer(y.__webglFramebuffer[$][le]);else r.deleteFramebuffer(y.__webglFramebuffer[$]);y.__webglDepthbuffer&&r.deleteRenderbuffer(y.__webglDepthbuffer[$])}else{if(Array.isArray(y.__webglFramebuffer))for(let $=0;$<y.__webglFramebuffer.length;$++)r.deleteFramebuffer(y.__webglFramebuffer[$]);else r.deleteFramebuffer(y.__webglFramebuffer);if(y.__webglDepthbuffer&&r.deleteRenderbuffer(y.__webglDepthbuffer),y.__webglMultisampledFramebuffer&&r.deleteFramebuffer(y.__webglMultisampledFramebuffer),y.__webglColorRenderbuffer)for(let $=0;$<y.__webglColorRenderbuffer.length;$++)y.__webglColorRenderbuffer[$]&&r.deleteRenderbuffer(y.__webglColorRenderbuffer[$]);y.__webglDepthRenderbuffer&&r.deleteRenderbuffer(y.__webglDepthRenderbuffer)}const re=w.textures;for(let $=0,le=re.length;$<le;$++){const pe=i.get(re[$]);pe.__webglTexture&&(r.deleteTexture(pe.__webglTexture),a.memory.textures--),i.remove(re[$])}i.remove(w)}let W=0;function Z(){W=0}function te(){return W}function me(w){W=w}function Pe(){const w=W;return w>=n.maxTextures&&We("WebGLTextures: Trying to use "+(w+1)+" texture units while this GPU supports only "+n.maxTextures),W+=1,w}function q(w){const y=[];return y.push(w.wrapS),y.push(w.wrapT),y.push(w.wrapR||0),y.push(w.magFilter),y.push(w.minFilter),y.push(w.anisotropy),y.push(w.internalFormat),y.push(w.format),y.push(w.type),y.push(w.generateMipmaps),y.push(w.mipmapsAutoUpdate),y.push(w.premultiplyAlpha),y.push(w.flipY),y.push(w.unpackAlignment),y.push(w.colorSpace),y.join()}function ie(w,y){const H=i.get(w);if(w.isVideoTexture&&gt(w),w.isRenderTargetTexture===!1&&w.isExternalTexture!==!0&&w.version>0&&H.__version!==w.version){const re=w.image;if(re===null)We("WebGLRenderer: Texture marked for update but no image data found.");else if(re.complete===!1)We("WebGLRenderer: Texture marked for update but image is incomplete");else{we(H,w,y);return}}else w.isExternalTexture&&(H.__webglTexture=w.sourceTexture?w.sourceTexture:null);t.bindTexture(r.TEXTURE_2D,H.__webglTexture,r.TEXTURE0+y)}function fe(w,y){const H=i.get(w);if(w.isRenderTargetTexture===!1&&w.version>0&&H.__version!==w.version){we(H,w,y);return}else w.isExternalTexture&&(H.__webglTexture=w.sourceTexture?w.sourceTexture:null);t.bindTexture(r.TEXTURE_2D_ARRAY,H.__webglTexture,r.TEXTURE0+y)}function be(w,y){const H=i.get(w);if(w.isRenderTargetTexture===!1&&w.version>0&&H.__version!==w.version){we(H,w,y);return}t.bindTexture(r.TEXTURE_3D,H.__webglTexture,r.TEXTURE0+y)}function de(w,y){const H=i.get(w);if(w.version>0&&H.__version!==w.version){je(H,w,y);return}t.bindTexture(r.TEXTURE_CUBE_MAP,H.__webglTexture,r.TEXTURE0+y)}const Oe={[Il]:r.REPEAT,[Tn]:r.CLAMP_TO_EDGE,[Ul]:r.MIRRORED_REPEAT},ft={[ni]:r.NEAREST,[v_]:r.NEAREST_MIPMAP_NEAREST,[ma]:r.NEAREST_MIPMAP_LINEAR,[_i]:r.LINEAR,[Bo]:r.LINEAR_MIPMAP_NEAREST,[An]:r.LINEAR_MIPMAP_LINEAR},Ne={[y_]:r.NEVER,[uf]:r.ALWAYS,[b_]:r.LESS,[lf]:r.LEQUAL,[E_]:r.EQUAL,[cf]:r.GEQUAL,[T_]:r.GREATER,[A_]:r.NOTEQUAL};function $e(w,y){if(y.type===cn&&e.has("OES_texture_float_linear")===!1&&(y.magFilter===_i||y.magFilter===Bo||y.magFilter===ma||y.magFilter===An||y.minFilter===_i||y.minFilter===Bo||y.minFilter===ma||y.minFilter===An)&&We("WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device."),r.texParameteri(w,r.TEXTURE_WRAP_S,Oe[y.wrapS]),r.texParameteri(w,r.TEXTURE_WRAP_T,Oe[y.wrapT]),(w===r.TEXTURE_3D||w===r.TEXTURE_2D_ARRAY)&&r.texParameteri(w,r.TEXTURE_WRAP_R,Oe[y.wrapR]),r.texParameteri(w,r.TEXTURE_MAG_FILTER,ft[y.magFilter]),r.texParameteri(w,r.TEXTURE_MIN_FILTER,ft[y.minFilter]),y.compareFunction&&(r.texParameteri(w,r.TEXTURE_COMPARE_MODE,r.COMPARE_REF_TO_TEXTURE),r.texParameteri(w,r.TEXTURE_COMPARE_FUNC,Ne[y.compareFunction])),e.has("EXT_texture_filter_anisotropic")===!0){if(y.magFilter===ni||y.minFilter!==ma&&y.minFilter!==An||y.type===cn&&e.has("OES_texture_float_linear")===!1)return;if(y.anisotropy>1||i.get(y).__currentAnisotropy){const H=e.get("EXT_texture_filter_anisotropic");r.texParameterf(w,H.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(y.anisotropy,n.getMaxAnisotropy())),i.get(y).__currentAnisotropy=y.anisotropy}}}function st(w,y){let H=!1;w.__webglInit===void 0&&(w.__webglInit=!0,y.addEventListener("dispose",L),R(y));const re=y.source;let $=f.get(re);$===void 0&&($={},f.set(re,$));const le=q(y);if(le!==w.__cacheKey){$[le]===void 0&&($[le]={texture:r.createTexture(),usedTimes:0},a.memory.textures++,H=!0),$[le].usedTimes++;const pe=$[w.__cacheKey];pe!==void 0&&($[w.__cacheKey].usedTimes--,pe.usedTimes===0&&z(y)),w.__cacheKey=le,w.__webglTexture=$[le].texture}return H}function qe(w,y,H){return Math.floor(Math.floor(w/H)/y)}function Mt(w,y,H,re){const le=w.updateRanges;if(le.length===0)t.texSubImage2D(r.TEXTURE_2D,0,0,0,y.width,y.height,H,re,y.data);else{le.sort((D,j)=>D.start-j.start);let pe=0;for(let D=1;D<le.length;D++){const j=le[pe],K=le[D],ue=j.start+j.count,ae=qe(K.start,y.width,4),he=qe(j.start,y.width,4);K.start<=ue+1&&ae===he&&qe(K.start+K.count-1,y.width,4)===ae?j.count=Math.max(j.count,K.start+K.count-j.start):(++pe,le[pe]=K)}le.length=pe+1;const J=t.getParameter(r.UNPACK_ROW_LENGTH),Q=t.getParameter(r.UNPACK_SKIP_PIXELS),oe=t.getParameter(r.UNPACK_SKIP_ROWS);t.pixelStorei(r.UNPACK_ROW_LENGTH,y.width);for(let D=0,j=le.length;D<j;D++){const K=le[D],ue=Math.floor(K.start/4),ae=Math.ceil(K.count/4),he=ue%y.width,Ie=Math.floor(ue/y.width),Ye=ae,se=1;t.pixelStorei(r.UNPACK_SKIP_PIXELS,he),t.pixelStorei(r.UNPACK_SKIP_ROWS,Ie),t.texSubImage2D(r.TEXTURE_2D,0,he,Ie,Ye,se,H,re,y.data)}w.clearUpdateRanges(),t.pixelStorei(r.UNPACK_ROW_LENGTH,J),t.pixelStorei(r.UNPACK_SKIP_PIXELS,Q),t.pixelStorei(r.UNPACK_SKIP_ROWS,oe)}}function we(w,y,H){let re=r.TEXTURE_2D;(y.isDataArrayTexture||y.isCompressedArrayTexture)&&(re=r.TEXTURE_2D_ARRAY),y.isData3DTexture&&(re=r.TEXTURE_3D);const $=st(w,y),le=y.source;t.bindTexture(re,w.__webglTexture,r.TEXTURE0+H);const pe=i.get(le);if(le.version!==pe.__version||$===!0){if(t.activeTexture(r.TEXTURE0+H),(typeof ImageBitmap<"u"&&y.image instanceof ImageBitmap)===!1){const se=lt.getPrimaries(lt.workingColorSpace),Ue=y.colorSpace===En?null:lt.getPrimaries(y.colorSpace),Xe=y.colorSpace===En||se===Ue?r.NONE:r.BROWSER_DEFAULT_WEBGL;t.pixelStorei(r.UNPACK_FLIP_Y_WEBGL,y.flipY),t.pixelStorei(r.UNPACK_PREMULTIPLY_ALPHA_WEBGL,y.premultiplyAlpha),t.pixelStorei(r.UNPACK_COLORSPACE_CONVERSION_WEBGL,Xe)}t.pixelStorei(r.UNPACK_ALIGNMENT,y.unpackAlignment);let Q=x(y.image,!1,n.maxTextureSize);Q=Be(y,Q);const oe=s.convert(y.format,y.colorSpace),D=s.convert(y.type);let j=A(y.internalFormat,oe,D,y.normalized,y.colorSpace,y.isVideoTexture);$e(re,y);let K;const ue=y.mipmaps,ae=y.isVideoTexture!==!0,he=pe.__version===void 0||$===!0,Ie=le.dataReady,Ye=M(y,Q);if(y.isDepthTexture)j=v(y.format===zn,y.type),he&&(ae?t.texStorage2D(r.TEXTURE_2D,1,j,Q.width,Q.height):t.texImage2D(r.TEXTURE_2D,0,j,Q.width,Q.height,0,oe,D,null));else if(y.isDataTexture)if(ue.length>0){ae&&he&&t.texStorage2D(r.TEXTURE_2D,Ye,j,ue[0].width,ue[0].height);for(let se=0,Ue=ue.length;se<Ue;se++)K=ue[se],ae?Ie&&t.texSubImage2D(r.TEXTURE_2D,se,0,0,K.width,K.height,oe,D,K.data):t.texImage2D(r.TEXTURE_2D,se,j,K.width,K.height,0,oe,D,K.data);y.generateMipmaps=!1}else ae?(he&&t.texStorage2D(r.TEXTURE_2D,Ye,j,Q.width,Q.height),Ie&&Mt(y,Q,oe,D)):t.texImage2D(r.TEXTURE_2D,0,j,Q.width,Q.height,0,oe,D,Q.data);else if(y.isCompressedTexture)if(y.isCompressedArrayTexture){ae&&he&&t.texStorage3D(r.TEXTURE_2D_ARRAY,Ye,j,ue[0].width,ue[0].height,Q.depth);for(let se=0,Ue=ue.length;se<Ue;se++)if(K=ue[se],y.format!==un)if(oe!==null)if(ae){if(Ie)if(y.layerUpdates.size>0){const Xe=Bh(K.width,K.height,y.format,y.type);for(const Me of y.layerUpdates){const Je=K.data.subarray(Me*Xe/K.data.BYTES_PER_ELEMENT,(Me+1)*Xe/K.data.BYTES_PER_ELEMENT);t.compressedTexSubImage3D(r.TEXTURE_2D_ARRAY,se,0,0,Me,K.width,K.height,1,oe,Je)}}else t.compressedTexSubImage3D(r.TEXTURE_2D_ARRAY,se,0,0,0,K.width,K.height,Q.depth,oe,K.data)}else t.compressedTexImage3D(r.TEXTURE_2D_ARRAY,se,j,K.width,K.height,Q.depth,0,K.data,0,0);else We("WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()");else ae?Ie&&t.texSubImage3D(r.TEXTURE_2D_ARRAY,se,0,0,0,K.width,K.height,Q.depth,oe,D,K.data):t.texImage3D(r.TEXTURE_2D_ARRAY,se,j,K.width,K.height,Q.depth,0,oe,D,K.data);y.layerUpdates.size>0&&y.clearLayerUpdates()}else{ae&&he&&t.texStorage2D(r.TEXTURE_2D,Ye,j,ue[0].width,ue[0].height);for(let se=0,Ue=ue.length;se<Ue;se++)K=ue[se],y.format!==un?oe!==null?ae?Ie&&t.compressedTexSubImage2D(r.TEXTURE_2D,se,0,0,K.width,K.height,oe,K.data):t.compressedTexImage2D(r.TEXTURE_2D,se,j,K.width,K.height,0,K.data):We("WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):ae?Ie&&t.texSubImage2D(r.TEXTURE_2D,se,0,0,K.width,K.height,oe,D,K.data):t.texImage2D(r.TEXTURE_2D,se,j,K.width,K.height,0,oe,D,K.data)}else if(y.isDataArrayTexture)if(ae){if(he&&t.texStorage3D(r.TEXTURE_2D_ARRAY,Ye,j,Q.width,Q.height,Q.depth),Ie)if(y.layerUpdates.size>0){const se=Bh(Q.width,Q.height,y.format,y.type);for(const Ue of y.layerUpdates){const Xe=Q.data.subarray(Ue*se/Q.data.BYTES_PER_ELEMENT,(Ue+1)*se/Q.data.BYTES_PER_ELEMENT);t.texSubImage3D(r.TEXTURE_2D_ARRAY,0,0,0,Ue,Q.width,Q.height,1,oe,D,Xe)}y.clearLayerUpdates()}else t.texSubImage3D(r.TEXTURE_2D_ARRAY,0,0,0,0,Q.width,Q.height,Q.depth,oe,D,Q.data)}else t.texImage3D(r.TEXTURE_2D_ARRAY,0,j,Q.width,Q.height,Q.depth,0,oe,D,Q.data);else if(y.isData3DTexture)ae?(he&&t.texStorage3D(r.TEXTURE_3D,Ye,j,Q.width,Q.height,Q.depth),Ie&&t.texSubImage3D(r.TEXTURE_3D,0,0,0,0,Q.width,Q.height,Q.depth,oe,D,Q.data)):t.texImage3D(r.TEXTURE_3D,0,j,Q.width,Q.height,Q.depth,0,oe,D,Q.data);else if(y.isFramebufferTexture){if(he)if(ae)t.texStorage2D(r.TEXTURE_2D,Ye,j,Q.width,Q.height);else{let se=Q.width,Ue=Q.height;for(let Xe=0;Xe<Ye;Xe++)t.texImage2D(r.TEXTURE_2D,Xe,j,se,Ue,0,oe,D,null),se>>=1,Ue>>=1}}else if(y.isHTMLTexture){if("texElementImage2D"in r){const se=r.canvas;if(se.hasAttribute("layoutsubtree")||se.setAttribute("layoutsubtree","true"),Q.parentNode!==se){se.appendChild(Q),d.add(y),se.onpaint=Ue=>{const Xe=Ue.changedElements;for(const Me of d)Xe.includes(Me.image)&&(Me.needsUpdate=!0)},se.requestPaint();return}if(r.texElementImage2D.length===3)r.texElementImage2D(r.TEXTURE_2D,r.RGBA8,Q);else{const Xe=r.RGBA,Me=r.RGBA,Je=r.UNSIGNED_BYTE;r.texElementImage2D(r.TEXTURE_2D,0,Xe,Me,Je,Q)}r.texParameteri(r.TEXTURE_2D,r.TEXTURE_MIN_FILTER,r.LINEAR),r.texParameteri(r.TEXTURE_2D,r.TEXTURE_WRAP_S,r.CLAMP_TO_EDGE),r.texParameteri(r.TEXTURE_2D,r.TEXTURE_WRAP_T,r.CLAMP_TO_EDGE)}}else if(ue.length>0){if(ae&&he){const se=ke(ue[0]);t.texStorage2D(r.TEXTURE_2D,Ye,j,se.width,se.height)}for(let se=0,Ue=ue.length;se<Ue;se++)K=ue[se],ae?Ie&&t.texSubImage2D(r.TEXTURE_2D,se,0,0,oe,D,K):t.texImage2D(r.TEXTURE_2D,se,j,oe,D,K);y.generateMipmaps=!1}else if(ae){if(he){const se=ke(Q);t.texStorage2D(r.TEXTURE_2D,Ye,j,se.width,se.height)}Ie&&t.texSubImage2D(r.TEXTURE_2D,0,0,0,oe,D,Q)}else t.texImage2D(r.TEXTURE_2D,0,j,oe,D,Q);b(y)&&y.mipmapsAutoUpdate===!0&&S(re),pe.__version=le.version,y.onUpdate&&y.onUpdate(y)}w.__version=y.version}function je(w,y,H){if(y.image.length!==6)return;const re=st(w,y),$=y.source;t.bindTexture(r.TEXTURE_CUBE_MAP,w.__webglTexture,r.TEXTURE0+H);const le=i.get($);if($.version!==le.__version||re===!0){t.activeTexture(r.TEXTURE0+H);const pe=lt.getPrimaries(lt.workingColorSpace),J=y.colorSpace===En?null:lt.getPrimaries(y.colorSpace),Q=y.colorSpace===En||pe===J?r.NONE:r.BROWSER_DEFAULT_WEBGL;t.pixelStorei(r.UNPACK_FLIP_Y_WEBGL,y.flipY),t.pixelStorei(r.UNPACK_PREMULTIPLY_ALPHA_WEBGL,y.premultiplyAlpha),t.pixelStorei(r.UNPACK_ALIGNMENT,y.unpackAlignment),t.pixelStorei(r.UNPACK_COLORSPACE_CONVERSION_WEBGL,Q);const oe=y.isCompressedTexture||y.image[0].isCompressedTexture,D=y.image[0]&&y.image[0].isDataTexture,j=[];for(let Me=0;Me<6;Me++)!oe&&!D?j[Me]=x(y.image[Me],!0,n.maxCubemapSize):j[Me]=D?y.image[Me].image:y.image[Me],j[Me]=Be(y,j[Me]);const K=j[0],ue=s.convert(y.format,y.colorSpace),ae=s.convert(y.type);let he=A(y.internalFormat,ue,ae,y.normalized,y.colorSpace);const Ie=y.isVideoTexture!==!0,Ye=le.__version===void 0||re===!0,se=$.dataReady;let Ue=M(y,K);$e(r.TEXTURE_CUBE_MAP,y);let Xe;if(y.isDepthTexture){if(he=v(y.format===zn,y.type),Ye)if(Ie)t.texStorage2D(r.TEXTURE_CUBE_MAP,1,he,K.width,K.height);else for(let Me=0;Me<6;Me++)t.texImage2D(r.TEXTURE_CUBE_MAP_POSITIVE_X+Me,0,he,K.width,K.height,0,ue,ae,null)}else if(oe){Ie&&Ye&&t.texStorage2D(r.TEXTURE_CUBE_MAP,Ue,he,K.width,K.height);for(let Me=0;Me<6;Me++){Xe=j[Me].mipmaps;for(let Je=0;Je<Xe.length;Je++){const He=Xe[Je];y.format!==un?ue!==null?Ie?se&&t.compressedTexSubImage2D(r.TEXTURE_CUBE_MAP_POSITIVE_X+Me,Je,0,0,He.width,He.height,ue,He.data):t.compressedTexImage2D(r.TEXTURE_CUBE_MAP_POSITIVE_X+Me,Je,he,He.width,He.height,0,He.data):We("WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()"):Ie?se&&t.texSubImage2D(r.TEXTURE_CUBE_MAP_POSITIVE_X+Me,Je,0,0,He.width,He.height,ue,ae,He.data):t.texImage2D(r.TEXTURE_CUBE_MAP_POSITIVE_X+Me,Je,he,He.width,He.height,0,ue,ae,He.data)}}}else{if(Xe=y.mipmaps,Ie&&Ye){Xe.length>0&&Ue++;const Me=ke(j[0]);t.texStorage2D(r.TEXTURE_CUBE_MAP,Ue,he,Me.width,Me.height)}for(let Me=0;Me<6;Me++)if(D){Ie?se&&t.texSubImage2D(r.TEXTURE_CUBE_MAP_POSITIVE_X+Me,0,0,0,j[Me].width,j[Me].height,ue,ae,j[Me].data):t.texImage2D(r.TEXTURE_CUBE_MAP_POSITIVE_X+Me,0,he,j[Me].width,j[Me].height,0,ue,ae,j[Me].data);for(let Je=0;Je<Xe.length;Je++){const si=Xe[Je].image[Me].image;Ie?se&&t.texSubImage2D(r.TEXTURE_CUBE_MAP_POSITIVE_X+Me,Je+1,0,0,si.width,si.height,ue,ae,si.data):t.texImage2D(r.TEXTURE_CUBE_MAP_POSITIVE_X+Me,Je+1,he,si.width,si.height,0,ue,ae,si.data)}}else{Ie?se&&t.texSubImage2D(r.TEXTURE_CUBE_MAP_POSITIVE_X+Me,0,0,0,ue,ae,j[Me]):t.texImage2D(r.TEXTURE_CUBE_MAP_POSITIVE_X+Me,0,he,ue,ae,j[Me]);for(let Je=0;Je<Xe.length;Je++){const He=Xe[Je];Ie?se&&t.texSubImage2D(r.TEXTURE_CUBE_MAP_POSITIVE_X+Me,Je+1,0,0,ue,ae,He.image[Me]):t.texImage2D(r.TEXTURE_CUBE_MAP_POSITIVE_X+Me,Je+1,he,ue,ae,He.image[Me])}}}b(y)&&y.mipmapsAutoUpdate===!0&&S(r.TEXTURE_CUBE_MAP),le.__version=$.version,y.onUpdate&&y.onUpdate(y)}w.__version=y.version}function _e(w,y,H,re,$,le){const pe=s.convert(H.format,H.colorSpace),J=s.convert(H.type),Q=A(H.internalFormat,pe,J,H.normalized,H.colorSpace),oe=i.get(y),D=i.get(H);if(D.__renderTarget=y,!oe.__hasExternalTextures){const j=Math.max(1,y.width>>le),K=Math.max(1,y.height>>le);$===r.TEXTURE_3D||$===r.TEXTURE_2D_ARRAY?t.texImage3D($,le,Q,j,K,y.depth,0,pe,J,null):t.texImage2D($,le,Q,j,K,0,pe,J,null)}t.bindFramebuffer(r.FRAMEBUFFER,w),ce(y)?o.framebufferTexture2DMultisampleEXT(r.FRAMEBUFFER,re,$,D.__webglTexture,0,tt(y)):($===r.TEXTURE_2D||$>=r.TEXTURE_CUBE_MAP_POSITIVE_X&&$<=r.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&r.framebufferTexture2D(r.FRAMEBUFFER,re,$,D.__webglTexture,le),t.bindFramebuffer(r.FRAMEBUFFER,null)}function it(w,y,H){if(r.bindRenderbuffer(r.RENDERBUFFER,w),y.depthBuffer){const re=y.depthTexture,$=re&&re.isDepthTexture?re.type:null,le=v(y.stencilBuffer,$),pe=y.stencilBuffer?r.DEPTH_STENCIL_ATTACHMENT:r.DEPTH_ATTACHMENT;ce(y)?o.renderbufferStorageMultisampleEXT(r.RENDERBUFFER,tt(y),le,y.width,y.height):H?r.renderbufferStorageMultisample(r.RENDERBUFFER,tt(y),le,y.width,y.height):r.renderbufferStorage(r.RENDERBUFFER,le,y.width,y.height),r.framebufferRenderbuffer(r.FRAMEBUFFER,pe,r.RENDERBUFFER,w)}else{const re=y.textures;for(let $=0;$<re.length;$++){const le=re[$],pe=s.convert(le.format,le.colorSpace),J=s.convert(le.type),Q=A(le.internalFormat,pe,J,le.normalized,le.colorSpace);ce(y)?o.renderbufferStorageMultisampleEXT(r.RENDERBUFFER,tt(y),Q,y.width,y.height):H?r.renderbufferStorageMultisample(r.RENDERBUFFER,tt(y),Q,y.width,y.height):r.renderbufferStorage(r.RENDERBUFFER,Q,y.width,y.height)}}r.bindRenderbuffer(r.RENDERBUFFER,null)}function Ke(w,y,H){const re=y.isWebGLCubeRenderTarget===!0;if(t.bindFramebuffer(r.FRAMEBUFFER,w),!(y.depthTexture&&y.depthTexture.isDepthTexture))throw new Error("THREE.WebGLTextures: renderTarget.depthTexture must be an instance of THREE.DepthTexture.");const $=i.get(y.depthTexture);$.__renderTarget=y;const le=re?y.depthTexture.image[0]:y.depthTexture.image;(!$.__webglTexture||le.width!==y.width||le.height!==y.height)&&(le.width=y.width,le.height=y.height,y.depthTexture.needsUpdate=!0),re?de(y.depthTexture,0):ie(y.depthTexture,0);const pe=$.__webglTexture,J=tt(y),Q=re?r.TEXTURE_CUBE_MAP_POSITIVE_X+H:r.TEXTURE_2D,oe=y.depthTexture.format===zn?r.DEPTH_STENCIL_ATTACHMENT:r.DEPTH_ATTACHMENT;if(y.depthTexture.format===Kn)ce(y)?o.framebufferTexture2DMultisampleEXT(r.FRAMEBUFFER,oe,Q,pe,0,J):r.framebufferTexture2D(r.FRAMEBUFFER,oe,Q,pe,0);else if(y.depthTexture.format===zn)ce(y)?o.framebufferTexture2DMultisampleEXT(r.FRAMEBUFFER,oe,Q,pe,0,J):r.framebufferTexture2D(r.FRAMEBUFFER,oe,Q,pe,0);else throw new Error("THREE.WebGLTextures: Unknown depthTexture format.")}function ct(w){const y=i.get(w),H=w.isWebGLCubeRenderTarget===!0;if(y.__boundDepthTexture!==w.depthTexture){const re=w.depthTexture;if(y.__depthDisposeCallback&&y.__depthDisposeCallback(),re){const $=()=>{delete y.__boundDepthTexture,delete y.__depthDisposeCallback,re.removeEventListener("dispose",$)};re.addEventListener("dispose",$),y.__depthDisposeCallback=$}y.__boundDepthTexture=re}if(w.depthTexture&&!y.__autoAllocateDepthBuffer)if(H)for(let re=0;re<6;re++)Ke(y.__webglFramebuffer[re],w,re);else w.texture.mipmaps.length>0?Ke(y.__webglFramebuffer[0],w,0):Ke(y.__webglFramebuffer,w,0);else if(H){y.__webglDepthbuffer=[];for(let re=0;re<6;re++)if(t.bindFramebuffer(r.FRAMEBUFFER,y.__webglFramebuffer[re]),y.__webglDepthbuffer[re]===void 0)y.__webglDepthbuffer[re]=r.createRenderbuffer(),it(y.__webglDepthbuffer[re],w,!1);else{const $=w.stencilBuffer?r.DEPTH_STENCIL_ATTACHMENT:r.DEPTH_ATTACHMENT,le=y.__webglDepthbuffer[re];r.bindRenderbuffer(r.RENDERBUFFER,le),r.framebufferRenderbuffer(r.FRAMEBUFFER,$,r.RENDERBUFFER,le)}}else if(w.texture.mipmaps.length>0?t.bindFramebuffer(r.FRAMEBUFFER,y.__webglFramebuffer[0]):t.bindFramebuffer(r.FRAMEBUFFER,y.__webglFramebuffer),y.__webglDepthbuffer===void 0)y.__webglDepthbuffer=r.createRenderbuffer(),it(y.__webglDepthbuffer,w,!1);else{const $=w.stencilBuffer?r.DEPTH_STENCIL_ATTACHMENT:r.DEPTH_ATTACHMENT,le=y.__webglDepthbuffer;r.bindRenderbuffer(r.RENDERBUFFER,le),r.framebufferRenderbuffer(r.FRAMEBUFFER,$,r.RENDERBUFFER,le)}t.bindFramebuffer(r.FRAMEBUFFER,null)}function Et(w,y,H){const re=i.get(w);y!==void 0&&_e(re.__webglFramebuffer,w,w.texture,r.COLOR_ATTACHMENT0,r.TEXTURE_2D,0),H!==void 0&&ct(w)}function Pt(w){const y=w.texture,H=i.get(w),re=i.get(y);w.addEventListener("dispose",B),R(w);const $=w.textures,le=w.isWebGLCubeRenderTarget===!0,pe=$.length>1;if(pe||(re.__webglTexture===void 0&&(re.__webglTexture=r.createTexture()),re.__version=y.version,a.memory.textures++),le){H.__webglFramebuffer=[];for(let J=0;J<6;J++)if(y.mipmaps.length>0){H.__webglFramebuffer[J]=[];for(let Q=0;Q<y.mipmaps.length;Q++)H.__webglFramebuffer[J][Q]=r.createFramebuffer()}else H.__webglFramebuffer[J]=r.createFramebuffer()}else{if(y.mipmaps.length>0){H.__webglFramebuffer=[];for(let J=0;J<y.mipmaps.length;J++)H.__webglFramebuffer[J]=r.createFramebuffer()}else H.__webglFramebuffer=r.createFramebuffer();if(pe)for(let J=0,Q=$.length;J<Q;J++){const oe=i.get($[J]);oe.__webglTexture===void 0&&(oe.__webglTexture=r.createTexture(),a.memory.textures++)}if(w.samples>0&&ce(w)===!1){H.__webglMultisampledFramebuffer=r.createFramebuffer(),H.__webglColorRenderbuffer=[],t.bindFramebuffer(r.FRAMEBUFFER,H.__webglMultisampledFramebuffer);for(let J=0;J<$.length;J++){const Q=$[J];H.__webglColorRenderbuffer[J]=r.createRenderbuffer(),r.bindRenderbuffer(r.RENDERBUFFER,H.__webglColorRenderbuffer[J]);const oe=s.convert(Q.format,Q.colorSpace),D=s.convert(Q.type),j=A(Q.internalFormat,oe,D,Q.normalized,Q.colorSpace,w.isXRRenderTarget===!0),K=tt(w);r.renderbufferStorageMultisample(r.RENDERBUFFER,K,j,w.width,w.height),r.framebufferRenderbuffer(r.FRAMEBUFFER,r.COLOR_ATTACHMENT0+J,r.RENDERBUFFER,H.__webglColorRenderbuffer[J])}r.bindRenderbuffer(r.RENDERBUFFER,null),w.depthBuffer&&(H.__webglDepthRenderbuffer=r.createRenderbuffer(),it(H.__webglDepthRenderbuffer,w,!0)),t.bindFramebuffer(r.FRAMEBUFFER,null)}}if(le){t.bindTexture(r.TEXTURE_CUBE_MAP,re.__webglTexture),$e(r.TEXTURE_CUBE_MAP,y);for(let J=0;J<6;J++)if(y.mipmaps.length>0)for(let Q=0;Q<y.mipmaps.length;Q++)_e(H.__webglFramebuffer[J][Q],w,y,r.COLOR_ATTACHMENT0,r.TEXTURE_CUBE_MAP_POSITIVE_X+J,Q);else _e(H.__webglFramebuffer[J],w,y,r.COLOR_ATTACHMENT0,r.TEXTURE_CUBE_MAP_POSITIVE_X+J,0);b(y)?S(r.TEXTURE_CUBE_MAP):y.mipmaps.length>0&&r.texParameteri(r.TEXTURE_CUBE_MAP,r.TEXTURE_MAX_LEVEL,y.mipmaps.length-1),t.unbindTexture()}else if(pe){for(let J=0,Q=$.length;J<Q;J++){const oe=$[J],D=i.get(oe);let j=r.TEXTURE_2D;(w.isWebGL3DRenderTarget||w.isWebGLArrayRenderTarget)&&(j=w.isWebGL3DRenderTarget?r.TEXTURE_3D:r.TEXTURE_2D_ARRAY),t.bindTexture(j,D.__webglTexture),$e(j,oe),_e(H.__webglFramebuffer,w,oe,r.COLOR_ATTACHMENT0+J,j,0),b(oe)&&S(j)}t.unbindTexture()}else{let J=r.TEXTURE_2D;if((w.isWebGL3DRenderTarget||w.isWebGLArrayRenderTarget)&&(J=w.isWebGL3DRenderTarget?r.TEXTURE_3D:r.TEXTURE_2D_ARRAY),t.bindTexture(J,re.__webglTexture),$e(J,y),y.mipmaps.length>0)for(let Q=0;Q<y.mipmaps.length;Q++)_e(H.__webglFramebuffer[Q],w,y,r.COLOR_ATTACHMENT0,J,Q);else _e(H.__webglFramebuffer,w,y,r.COLOR_ATTACHMENT0,J,0);b(y)?S(J):y.mipmaps.length>0&&r.texParameteri(J,r.TEXTURE_MAX_LEVEL,y.mipmaps.length-1),t.unbindTexture()}w.depthBuffer&&ct(w)}function U(w){const y=w.textures;for(let H=0,re=y.length;H<re;H++){const $=y[H];if(b($)&&$.mipmapsAutoUpdate===!0){const le=E(w),pe=i.get($).__webglTexture;t.bindTexture(le,pe),S(le),t.unbindTexture()}}}const Ot=[];function Ge(w){if(w.samples>0){if(ce(w)===!1){const y=w.textures,H=w.width,re=w.height;let $=r.COLOR_BUFFER_BIT;const le=w.stencilBuffer?r.DEPTH_STENCIL_ATTACHMENT:r.DEPTH_ATTACHMENT,pe=i.get(w),J=y.length>1;if(J)for(let oe=0;oe<y.length;oe++)t.bindFramebuffer(r.FRAMEBUFFER,pe.__webglMultisampledFramebuffer),r.framebufferRenderbuffer(r.FRAMEBUFFER,r.COLOR_ATTACHMENT0+oe,r.RENDERBUFFER,null),t.bindFramebuffer(r.FRAMEBUFFER,pe.__webglFramebuffer),r.framebufferTexture2D(r.DRAW_FRAMEBUFFER,r.COLOR_ATTACHMENT0+oe,r.TEXTURE_2D,null,0);t.bindFramebuffer(r.READ_FRAMEBUFFER,pe.__webglMultisampledFramebuffer),w.texture.mipmaps.length>0?t.bindFramebuffer(r.DRAW_FRAMEBUFFER,pe.__webglFramebuffer[0]):t.bindFramebuffer(r.DRAW_FRAMEBUFFER,pe.__webglFramebuffer);for(let oe=0;oe<y.length;oe++){if(w.resolveDepthBuffer&&(w.depthBuffer&&($|=r.DEPTH_BUFFER_BIT),w.stencilBuffer&&w.resolveStencilBuffer&&($|=r.STENCIL_BUFFER_BIT)),J){r.framebufferRenderbuffer(r.READ_FRAMEBUFFER,r.COLOR_ATTACHMENT0,r.RENDERBUFFER,pe.__webglColorRenderbuffer[oe]);const D=i.get(y[oe]).__webglTexture;r.framebufferTexture2D(r.DRAW_FRAMEBUFFER,r.COLOR_ATTACHMENT0,r.TEXTURE_2D,D,0)}r.blitFramebuffer(0,0,H,re,0,0,H,re,$,r.NEAREST),l===!0&&(Ot.length=0,Ot.push(r.COLOR_ATTACHMENT0+oe),w.depthBuffer&&w.storeMultisampledDepthBuffer===!1&&Ot.push(le),r.invalidateFramebuffer(r.READ_FRAMEBUFFER,Ot))}if(t.bindFramebuffer(r.READ_FRAMEBUFFER,null),t.bindFramebuffer(r.DRAW_FRAMEBUFFER,null),J)for(let oe=0;oe<y.length;oe++){t.bindFramebuffer(r.FRAMEBUFFER,pe.__webglMultisampledFramebuffer),r.framebufferRenderbuffer(r.FRAMEBUFFER,r.COLOR_ATTACHMENT0+oe,r.RENDERBUFFER,pe.__webglColorRenderbuffer[oe]);const D=i.get(y[oe]).__webglTexture;t.bindFramebuffer(r.FRAMEBUFFER,pe.__webglFramebuffer),r.framebufferTexture2D(r.DRAW_FRAMEBUFFER,r.COLOR_ATTACHMENT0+oe,r.TEXTURE_2D,D,0)}t.bindFramebuffer(r.DRAW_FRAMEBUFFER,pe.__webglMultisampledFramebuffer)}else if(w.depthBuffer&&w.storeMultisampledDepthBuffer===!1&&l){const y=w.stencilBuffer?r.DEPTH_STENCIL_ATTACHMENT:r.DEPTH_ATTACHMENT;r.invalidateFramebuffer(r.DRAW_FRAMEBUFFER,[y])}}}function tt(w){return Math.min(n.maxSamples,w.samples)}function ce(w){const y=i.get(w);return w.samples>0&&e.has("WEBGL_multisampled_render_to_texture")===!0&&y.__useRenderToTexture!==!1}function gt(w){const y=a.render.frame;u.get(w)!==y&&(u.set(w,y),w.update())}function Be(w,y){const H=w.colorSpace,re=w.format,$=w.type;return w.isCompressedTexture===!0||w.isVideoTexture===!0||H!==lo&&H!==En&&(lt.getTransfer(H)===vt?(re!==un||$!==Li)&&We("WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType."):pt("WebGLTextures: Unsupported texture color space:",H)),y}function ke(w){return typeof HTMLImageElement<"u"&&w instanceof HTMLImageElement?(c.width=w.naturalWidth||w.width,c.height=w.naturalHeight||w.height):typeof VideoFrame<"u"&&w instanceof VideoFrame?(c.width=w.displayWidth,c.height=w.displayHeight):(c.width=w.width,c.height=w.height),c}this.allocateTextureUnit=Pe,this.resetTextureUnits=Z,this.getTextureUnits=te,this.setTextureUnits=me,this.setTexture2D=ie,this.setTexture2DArray=fe,this.setTexture3D=be,this.setTextureCube=de,this.rebindTextures=Et,this.setupRenderTarget=Pt,this.updateRenderTargetMipmap=U,this.updateMultisampleRenderTarget=Ge,this.setupDepthRenderbuffer=ct,this.setupFrameBufferTexture=_e,this.useMultisampledRTT=ce,this.dispose=k}function MM(r,e){function t(i,n=En){let s;const a=lt.getTransfer(n);if(i===Li)return r.UNSIGNED_BYTE;if(i===Jc)return r.UNSIGNED_SHORT_4_4_4_4;if(i===Qc)return r.UNSIGNED_SHORT_5_5_5_1;if(i===nf)return r.UNSIGNED_INT_5_9_9_9_REV;if(i===rf)return r.UNSIGNED_INT_10F_11F_11F_REV;if(i===ef)return r.BYTE;if(i===tf)return r.SHORT;if(i===Hs)return r.UNSIGNED_SHORT;if(i===Zc)return r.INT;if(i===dn)return r.UNSIGNED_INT;if(i===cn)return r.FLOAT;if(i===vi)return r.HALF_FLOAT;if(i===sf)return r.ALPHA;if(i===af)return r.RGB;if(i===un)return r.RGBA;if(i===Kn)return r.DEPTH_COMPONENT;if(i===zn)return r.DEPTH_STENCIL;if(i===of)return r.RED;if(i===$c)return r.RED_INTEGER;if(i===Sr)return r.RG;if(i===jc)return r.RG_INTEGER;if(i===eu)return r.RGBA_INTEGER;if(i===Ya||i===Ka||i===Za||i===Ja)if(a===vt)if(s=e.get("WEBGL_compressed_texture_s3tc_srgb"),s!==null){if(i===Ya)return s.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(i===Ka)return s.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(i===Za)return s.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(i===Ja)return s.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null;else if(s=e.get("WEBGL_compressed_texture_s3tc"),s!==null){if(i===Ya)return s.COMPRESSED_RGB_S3TC_DXT1_EXT;if(i===Ka)return s.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(i===Za)return s.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(i===Ja)return s.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null;if(i===Ol||i===Fl||i===Bl||i===zl)if(s=e.get("WEBGL_compressed_texture_pvrtc"),s!==null){if(i===Ol)return s.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(i===Fl)return s.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(i===Bl)return s.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(i===zl)return s.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null;if(i===kl||i===Gl||i===Hl||i===Vl||i===Wl||i===ao||i===Xl)if(s=e.get("WEBGL_compressed_texture_etc"),s!==null){if(i===kl||i===Gl)return a===vt?s.COMPRESSED_SRGB8_ETC2:s.COMPRESSED_RGB8_ETC2;if(i===Hl)return a===vt?s.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:s.COMPRESSED_RGBA8_ETC2_EAC;if(i===Vl)return s.COMPRESSED_R11_EAC;if(i===Wl)return s.COMPRESSED_SIGNED_R11_EAC;if(i===ao)return s.COMPRESSED_RG11_EAC;if(i===Xl)return s.COMPRESSED_SIGNED_RG11_EAC}else return null;if(i===ql||i===Yl||i===Kl||i===Zl||i===Jl||i===Ql||i===$l||i===jl||i===ec||i===tc||i===ic||i===nc||i===rc||i===sc)if(s=e.get("WEBGL_compressed_texture_astc"),s!==null){if(i===ql)return a===vt?s.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:s.COMPRESSED_RGBA_ASTC_4x4_KHR;if(i===Yl)return a===vt?s.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:s.COMPRESSED_RGBA_ASTC_5x4_KHR;if(i===Kl)return a===vt?s.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:s.COMPRESSED_RGBA_ASTC_5x5_KHR;if(i===Zl)return a===vt?s.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:s.COMPRESSED_RGBA_ASTC_6x5_KHR;if(i===Jl)return a===vt?s.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:s.COMPRESSED_RGBA_ASTC_6x6_KHR;if(i===Ql)return a===vt?s.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:s.COMPRESSED_RGBA_ASTC_8x5_KHR;if(i===$l)return a===vt?s.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:s.COMPRESSED_RGBA_ASTC_8x6_KHR;if(i===jl)return a===vt?s.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:s.COMPRESSED_RGBA_ASTC_8x8_KHR;if(i===ec)return a===vt?s.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:s.COMPRESSED_RGBA_ASTC_10x5_KHR;if(i===tc)return a===vt?s.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:s.COMPRESSED_RGBA_ASTC_10x6_KHR;if(i===ic)return a===vt?s.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:s.COMPRESSED_RGBA_ASTC_10x8_KHR;if(i===nc)return a===vt?s.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:s.COMPRESSED_RGBA_ASTC_10x10_KHR;if(i===rc)return a===vt?s.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:s.COMPRESSED_RGBA_ASTC_12x10_KHR;if(i===sc)return a===vt?s.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:s.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null;if(i===ac||i===oc||i===lc)if(s=e.get("EXT_texture_compression_bptc"),s!==null){if(i===ac)return a===vt?s.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:s.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(i===oc)return s.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(i===lc)return s.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null;if(i===cc||i===uc||i===oo||i===hc)if(s=e.get("EXT_texture_compression_rgtc"),s!==null){if(i===cc)return s.COMPRESSED_RED_RGTC1_EXT;if(i===uc)return s.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(i===oo)return s.COMPRESSED_RED_GREEN_RGTC2_EXT;if(i===hc)return s.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null;return i===jr?r.UNSIGNED_INT_24_8:r[i]!==void 0?r[i]:null}return{convert:t}}const yM=`
void main() {

	gl_Position = vec4( position, 1.0 );

}`,bM=`
uniform sampler2DArray depthColor;
uniform float depthWidth;
uniform float depthHeight;

void main() {

	vec2 coord = vec2( gl_FragCoord.x / depthWidth, gl_FragCoord.y / depthHeight );

	if ( coord.x >= 1.0 ) {

		gl_FragDepth = texture( depthColor, vec3( coord.x - 1.0, coord.y, 1 ) ).r;

	} else {

		gl_FragDepth = texture( depthColor, vec3( coord.x, coord.y, 0 ) ).r;

	}

}`;class EM{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(e,t){if(this.texture===null){const i=new yf(e.texture);(e.depthNear!==t.depthNear||e.depthFar!==t.depthFar)&&(this.depthNear=e.depthNear,this.depthFar=e.depthFar),this.texture=i}}getMesh(e){if(this.texture!==null&&this.mesh===null){const t=e.cameras[0].viewport,i=new xt({vertexShader:yM,fragmentShader:bM,uniforms:{depthColor:{value:this.texture},depthWidth:{value:t.z},depthHeight:{value:t.w}}});this.mesh=new Lt(new Qn(20,20),i)}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}}class TM extends tr{constructor(e,t){super();const i=this;let n=null,s=1,a=null,o="local-floor",l=1,c=null,u=null,d=null,h=null,f=null,g=null;const _=typeof XRWebGLBinding<"u",p=new EM,m={},x=t.getContextAttributes();let b=null,S=null;const E=[],A=[],v=new ze;let M=null,R=null;const C=new Wi;C.viewport=new Ht;const L=new Wi;L.viewport=new Ht;const B=[C,L],O=new Lg;let P=null,k=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(q){let ie=E[q];return ie===void 0&&(ie=new Xo,E[q]=ie),ie.getTargetRaySpace()},this.getControllerGrip=function(q){let ie=E[q];return ie===void 0&&(ie=new Xo,E[q]=ie),ie.getGripSpace()},this.getHand=function(q){let ie=E[q];return ie===void 0&&(ie=new Xo,E[q]=ie),ie.getHandSpace()};function G(q){const ie=A.indexOf(q.inputSource);if(ie===-1)return;const fe=E[ie];fe!==void 0&&(fe.update(q.inputSource,q.frame,c||a),fe.dispatchEvent({type:q.type,data:q.inputSource}))}function z(){n.removeEventListener("select",G),n.removeEventListener("selectstart",G),n.removeEventListener("selectend",G),n.removeEventListener("squeeze",G),n.removeEventListener("squeezestart",G),n.removeEventListener("squeezeend",G),n.removeEventListener("end",z),n.removeEventListener("inputsourceschange",ee);for(let q=0;q<E.length;q++){const ie=A[q];ie!==null&&(A[q]=null,E[q].disconnect(ie))}P=null,k=null,p.reset();for(const q in m)delete m[q];if(e.setRenderTarget(b),f=null,h=null,d=null,n=null,S=null,Pe.stop(),i.isPresenting=!1,e.setPixelRatio(M),e.setSize(v.width,v.height,!1),R!==null){const q=R.camera;q.fov=R.fov,q.zoom=R.zoom,q.updateProjectionMatrix(),R=null}i.dispatchEvent({type:"sessionend"})}this.setFramebufferScaleFactor=function(q){s=q,i.isPresenting===!0&&We("WebXRManager: Cannot change framebuffer scale while presenting.")},this.setReferenceSpaceType=function(q){o=q,i.isPresenting===!0&&We("WebXRManager: Cannot change reference space type while presenting.")},this.getReferenceSpace=function(){return c||a},this.setReferenceSpace=function(q){c=q},this.getBaseLayer=function(){return h!==null?h:f},this.getBinding=function(){return d===null&&_&&(d=new XRWebGLBinding(n,t)),d},this.getFrame=function(){return g},this.getSession=function(){return n},this.setSession=async function(q){if(n=q,n!==null){if(b=e.getRenderTarget(),n.addEventListener("select",G),n.addEventListener("selectstart",G),n.addEventListener("selectend",G),n.addEventListener("squeeze",G),n.addEventListener("squeezestart",G),n.addEventListener("squeezeend",G),n.addEventListener("end",z),n.addEventListener("inputsourceschange",ee),x.xrCompatible!==!0&&await t.makeXRCompatible(),M=e.getPixelRatio(),e.getSize(v),_&&"createProjectionLayer"in XRWebGLBinding.prototype){let fe=null,be=null,de=null;x.depth&&(de=x.stencil?t.DEPTH24_STENCIL8:t.DEPTH_COMPONENT24,fe=x.stencil?zn:Kn,be=x.stencil?jr:dn);const Oe={colorFormat:t.RGBA8,depthFormat:de,scaleFactor:s};d=this.getBinding(),h=d.createProjectionLayer(Oe),n.updateRenderState({layers:[h]}),e.setPixelRatio(1),e.setSize(h.textureWidth,h.textureHeight,!1),S=new xi(h.textureWidth,h.textureHeight,{format:un,type:Li,depthTexture:new es(h.textureWidth,h.textureHeight,be,void 0,void 0,void 0,void 0,void 0,void 0,fe),stencilBuffer:x.stencil,colorSpace:e.outputColorSpace,samples:x.antialias?4:0,resolveDepthBuffer:h.ignoreDepthValues===!1,resolveStencilBuffer:h.ignoreDepthValues===!1,storeMultisampledDepthBuffer:h.ignoreDepthValues===!1,storeMultisampledStencilBuffer:h.ignoreDepthValues===!1})}else{const fe={antialias:x.antialias,alpha:!0,depth:x.depth,stencil:x.stencil,framebufferScaleFactor:s};f=new XRWebGLLayer(n,t,fe),n.updateRenderState({baseLayer:f}),e.setPixelRatio(1),e.setSize(f.framebufferWidth,f.framebufferHeight,!1),S=new xi(f.framebufferWidth,f.framebufferHeight,{format:un,type:Li,colorSpace:e.outputColorSpace,stencilBuffer:x.stencil,resolveDepthBuffer:f.ignoreDepthValues===!1,resolveStencilBuffer:f.ignoreDepthValues===!1,storeMultisampledDepthBuffer:f.ignoreDepthValues===!1,storeMultisampledStencilBuffer:f.ignoreDepthValues===!1})}S.isXRRenderTarget=!0,this.setFoveation(l),c=null,a=await n.requestReferenceSpace(o),Pe.setContext(n),Pe.start(),i.isPresenting=!0,i.dispatchEvent({type:"sessionstart"})}},this.getEnvironmentBlendMode=function(){if(n!==null)return n.environmentBlendMode},this.getDepthTexture=function(){return p.getDepthTexture()};function ee(q){for(let ie=0;ie<q.removed.length;ie++){const fe=q.removed[ie],be=A.indexOf(fe);be>=0&&(A[be]=null,E[be].disconnect(fe))}for(let ie=0;ie<q.added.length;ie++){const fe=q.added[ie];let be=A.indexOf(fe);if(be===-1){for(let Oe=0;Oe<E.length;Oe++)if(Oe>=A.length){A.push(fe),be=Oe;break}else if(A[Oe]===null){A[Oe]=fe,be=Oe;break}if(be===-1)break}const de=E[be];de&&de.connect(fe)}}function W(q,ie){ie===null?q.matrixWorld.copy(q.matrix):q.matrixWorld.multiplyMatrices(ie.matrixWorld,q.matrix),q.matrixWorldInverse.copy(q.matrixWorld).invert()}this.updateCamera=function(q){if(n===null)return;let ie=q.near,fe=q.far;p.texture!==null&&(p.depthNear>0&&(ie=p.depthNear),p.depthFar>0&&(fe=p.depthFar)),O.near=L.near=C.near=ie,O.far=L.far=C.far=fe,(P!==O.near||k!==O.far)&&(n.updateRenderState({depthNear:O.near,depthFar:O.far}),P=O.near,k=O.far),O.layers.mask=q.layers.mask|6,C.layers.mask=O.layers.mask&-5,L.layers.mask=O.layers.mask&-3;const be=q.parent,de=O.cameras;W(O,be);for(let Oe=0;Oe<de.length;Oe++)W(de[Oe],be);O.projectionMatrix.copy(C.projectionMatrix),O.projectionMatrixInverse.copy(C.projectionMatrixInverse),R===null&&q.isPerspectiveCamera&&(R={camera:q,fov:q.fov,zoom:q.zoom}),Z(q,O,be)};function Z(q,ie,fe){fe===null?q.matrix.copy(ie.matrixWorld):(q.matrix.copy(fe.matrixWorld),q.matrix.invert(),q.matrix.multiply(ie.matrixWorld)),q.matrix.decompose(q.position,q.quaternion,q.scale),q.updateMatrixWorld(!0),q.projectionMatrix.copy(ie.projectionMatrix),q.projectionMatrixInverse.copy(ie.projectionMatrixInverse),q.isPerspectiveCamera&&(q.fov=Xs*2*Math.atan(1/q.projectionMatrix.elements[5]),q.zoom=1)}this.getCamera=function(){return O},this.getFoveation=function(){if(!(h===null&&f===null))return l},this.setFoveation=function(q){l=q,h!==null&&(h.fixedFoveation=q),f!==null&&f.fixedFoveation!==void 0&&(f.fixedFoveation=q)},this.hasDepthSensing=function(){return p.texture!==null},this.getDepthSensingMesh=function(){return p.getMesh(O)},this.getCameraTexture=function(q){return m[q]};let te=null;function me(q,ie){if(u=ie.getViewerPose(c||a),g=ie,u!==null){const fe=u.views;f!==null&&(e.setRenderTargetFramebuffer(S,f.framebuffer),e.setRenderTarget(S));let be=!1;fe.length!==O.cameras.length&&(O.cameras.length=0,be=!0);for(let Ne=0;Ne<fe.length;Ne++){const $e=fe[Ne];let st=null;if(f!==null)st=f.getViewport($e);else{const Mt=d.getViewSubImage(h,$e);st=Mt.viewport,Ne===0&&(e.setRenderTargetTextures(S,Mt.colorTexture,Mt.depthStencilTexture),e.setRenderTarget(S))}let qe=B[Ne];qe===void 0&&(qe=new Wi,qe.layers.enable(Ne),qe.viewport=new Ht,B[Ne]=qe),qe.matrix.fromArray($e.transform.matrix),qe.matrix.decompose(qe.position,qe.quaternion,qe.scale),qe.projectionMatrix.fromArray($e.projectionMatrix),qe.projectionMatrixInverse.copy(qe.projectionMatrix).invert(),qe.viewport.set(st.x,st.y,st.width,st.height),Ne===0&&(O.matrix.copy(qe.matrix),O.matrix.decompose(O.position,O.quaternion,O.scale)),be===!0&&O.cameras.push(qe)}const de=n.enabledFeatures;if(de&&de.includes("depth-sensing")&&n.depthUsage=="gpu-optimized"&&_){d=i.getBinding();const Ne=d.getDepthInformation(fe[0]);Ne&&Ne.isValid&&Ne.texture&&p.init(Ne,n.renderState)}if(de&&de.includes("camera-access")&&_){e.state.unbindTexture(),d=i.getBinding();for(let Ne=0;Ne<fe.length;Ne++){const $e=fe[Ne].camera;if($e){let st=m[$e];st||(st=new yf,m[$e]=st);const qe=d.getCameraImage($e);st.sourceTexture=qe}}}}for(let fe=0;fe<E.length;fe++){const be=A[fe],de=E[fe];be!==null&&de!==void 0&&de.update(be,ie,c||a)}te&&te(q,ie),ie.detectedPlanes&&i.dispatchEvent({type:"planesdetected",data:ie}),g=null}const Pe=new Rf;Pe.setAnimationLoop(me),this.setAnimationLoop=function(q){te=q},this.dispose=function(){}}}const AM=new At,Bf=new Qe;Bf.set(-1,0,0,0,1,0,0,0,1);function wM(r,e){function t(p,m){p.matrixAutoUpdate===!0&&p.updateMatrix(),m.value.copy(p.matrix)}function i(p,m){m.color.getRGB(p.fogColor.value,bf(r)),m.isFog?(p.fogNear.value=m.near,p.fogFar.value=m.far):m.isFogExp2&&(p.fogDensity.value=m.density)}function n(p,m,x,b,S){m.isNodeMaterial?m.uniformsNeedUpdate=!1:m.isMeshBasicMaterial?s(p,m):m.isMeshLambertMaterial?(s(p,m),m.envMap&&(p.envMapIntensity.value=m.envMapIntensity)):m.isMeshToonMaterial?(s(p,m),d(p,m)):m.isMeshPhongMaterial?(s(p,m),u(p,m),m.envMap&&(p.envMapIntensity.value=m.envMapIntensity)):m.isMeshStandardMaterial?(s(p,m),h(p,m),m.isMeshPhysicalMaterial&&f(p,m,S)):m.isMeshMatcapMaterial?(s(p,m),g(p,m)):m.isMeshDepthMaterial?s(p,m):m.isMeshDistanceMaterial?(s(p,m),_(p,m)):m.isMeshNormalMaterial?s(p,m):m.isLineBasicMaterial?(a(p,m),m.isLineDashedMaterial&&o(p,m)):m.isPointsMaterial?l(p,m,x,b):m.isSpriteMaterial?c(p,m):m.isShadowMaterial?(p.color.value.copy(m.color),p.opacity.value=m.opacity):m.isShaderMaterial&&(m.uniformsNeedUpdate=!1)}function s(p,m){p.opacity.value=m.opacity,m.color&&p.diffuse.value.copy(m.color),m.emissive&&p.emissive.value.copy(m.emissive).multiplyScalar(m.emissiveIntensity),m.map&&(p.map.value=m.map,t(m.map,p.mapTransform)),m.alphaMap&&(p.alphaMap.value=m.alphaMap,t(m.alphaMap,p.alphaMapTransform)),m.bumpMap&&(p.bumpMap.value=m.bumpMap,t(m.bumpMap,p.bumpMapTransform),p.bumpScale.value=m.bumpScale,m.side===gi&&(p.bumpScale.value*=-1)),m.normalMap&&(p.normalMap.value=m.normalMap,t(m.normalMap,p.normalMapTransform),p.normalScale.value.copy(m.normalScale),m.side===gi&&p.normalScale.value.negate()),m.displacementMap&&(p.displacementMap.value=m.displacementMap,t(m.displacementMap,p.displacementMapTransform),p.displacementScale.value=m.displacementScale,p.displacementBias.value=m.displacementBias),m.emissiveMap&&(p.emissiveMap.value=m.emissiveMap,t(m.emissiveMap,p.emissiveMapTransform)),m.specularMap&&(p.specularMap.value=m.specularMap,t(m.specularMap,p.specularMapTransform)),m.alphaTest>0&&(p.alphaTest.value=m.alphaTest);const x=e.get(m),b=x.envMap,S=x.envMapRotation;b&&(p.envMap.value=b,p.envMapRotation.value.setFromMatrix4(AM.makeRotationFromEuler(S)).transpose(),b.isCubeTexture&&b.isRenderTargetTexture===!1&&p.envMapRotation.value.premultiply(Bf),p.reflectivity.value=m.reflectivity,p.ior.value=m.ior,p.refractionRatio.value=m.refractionRatio),m.lightMap&&(p.lightMap.value=m.lightMap,p.lightMapIntensity.value=m.lightMapIntensity,t(m.lightMap,p.lightMapTransform)),m.aoMap&&(p.aoMap.value=m.aoMap,p.aoMapIntensity.value=m.aoMapIntensity,t(m.aoMap,p.aoMapTransform))}function a(p,m){p.diffuse.value.copy(m.color),p.opacity.value=m.opacity,m.map&&(p.map.value=m.map,t(m.map,p.mapTransform))}function o(p,m){p.dashSize.value=m.dashSize,p.totalSize.value=m.dashSize+m.gapSize,p.scale.value=m.scale}function l(p,m,x,b){p.diffuse.value.copy(m.color),p.opacity.value=m.opacity,p.size.value=m.size*x,p.scale.value=b*.5,m.map&&(p.map.value=m.map,t(m.map,p.uvTransform)),m.alphaMap&&(p.alphaMap.value=m.alphaMap,t(m.alphaMap,p.alphaMapTransform)),m.alphaTest>0&&(p.alphaTest.value=m.alphaTest)}function c(p,m){p.diffuse.value.copy(m.color),p.opacity.value=m.opacity,p.rotation.value=m.rotation,m.map&&(p.map.value=m.map,t(m.map,p.mapTransform)),m.alphaMap&&(p.alphaMap.value=m.alphaMap,t(m.alphaMap,p.alphaMapTransform)),m.alphaTest>0&&(p.alphaTest.value=m.alphaTest)}function u(p,m){p.specular.value.copy(m.specular),p.shininess.value=Math.max(m.shininess,1e-4)}function d(p,m){m.gradientMap&&(p.gradientMap.value=m.gradientMap)}function h(p,m){p.metalness.value=m.metalness,m.metalnessMap&&(p.metalnessMap.value=m.metalnessMap,t(m.metalnessMap,p.metalnessMapTransform)),p.roughness.value=m.roughness,m.roughnessMap&&(p.roughnessMap.value=m.roughnessMap,t(m.roughnessMap,p.roughnessMapTransform)),m.envMap&&(p.envMapIntensity.value=m.envMapIntensity)}function f(p,m,x){p.ior.value=m.ior,m.diffuseRoughness>0&&(p.diffuseRoughness.value=m.diffuseRoughness,m.diffuseRoughnessMap&&(p.diffuseRoughnessMap.value=m.diffuseRoughnessMap,t(m.diffuseRoughnessMap,p.diffuseRoughnessMapTransform))),m.sheen>0&&(p.sheenColor.value.copy(m.sheenColor).multiplyScalar(m.sheen),p.sheenRoughness.value=m.sheenRoughness,m.sheenColorMap&&(p.sheenColorMap.value=m.sheenColorMap,t(m.sheenColorMap,p.sheenColorMapTransform)),m.sheenRoughnessMap&&(p.sheenRoughnessMap.value=m.sheenRoughnessMap,t(m.sheenRoughnessMap,p.sheenRoughnessMapTransform))),m.clearcoat>0&&(p.clearcoat.value=m.clearcoat,p.clearcoatRoughness.value=m.clearcoatRoughness,m.clearcoatMap&&(p.clearcoatMap.value=m.clearcoatMap,t(m.clearcoatMap,p.clearcoatMapTransform)),m.clearcoatRoughnessMap&&(p.clearcoatRoughnessMap.value=m.clearcoatRoughnessMap,t(m.clearcoatRoughnessMap,p.clearcoatRoughnessMapTransform)),m.clearcoatNormalMap&&(p.clearcoatNormalMap.value=m.clearcoatNormalMap,t(m.clearcoatNormalMap,p.clearcoatNormalMapTransform),p.clearcoatNormalScale.value.copy(m.clearcoatNormalScale),m.side===gi&&p.clearcoatNormalScale.value.negate())),m.dispersion>0&&(p.dispersion.value=m.dispersion),m.retroreflectivity>0&&(p.retroreflectivity.value=m.retroreflectivity),m.iridescence>0&&(p.iridescence.value=m.iridescence,p.iridescenceIOR.value=m.iridescenceIOR,p.iridescenceThicknessMinimum.value=m.iridescenceThicknessMinimum,p.iridescenceThicknessMaximum.value=m.iridescenceThicknessMaximum,m.iridescenceMap&&(p.iridescenceMap.value=m.iridescenceMap,t(m.iridescenceMap,p.iridescenceMapTransform)),m.iridescenceThicknessMap&&(p.iridescenceThicknessMap.value=m.iridescenceThicknessMap,t(m.iridescenceThicknessMap,p.iridescenceThicknessMapTransform))),m.transmission>0&&(p.transmission.value=m.transmission,p.transmissionSamplerMap.value=x.texture,p.transmissionSamplerSize.value.set(x.width,x.height),m.transmissionMap&&(p.transmissionMap.value=m.transmissionMap,t(m.transmissionMap,p.transmissionMapTransform)),p.thickness.value=m.thickness,m.thicknessMap&&(p.thicknessMap.value=m.thicknessMap,t(m.thicknessMap,p.thicknessMapTransform)),p.attenuationDistance.value=m.attenuationDistance,p.attenuationColor.value.copy(m.attenuationColor)),m.anisotropy>0&&(p.anisotropyVector.value.set(m.anisotropy*Math.cos(m.anisotropyRotation),m.anisotropy*Math.sin(m.anisotropyRotation)),m.anisotropyMap&&(p.anisotropyMap.value=m.anisotropyMap,t(m.anisotropyMap,p.anisotropyMapTransform))),p.specularIntensity.value=m.specularIntensity,p.specularColor.value.copy(m.specularColor),m.specularColorMap&&(p.specularColorMap.value=m.specularColorMap,t(m.specularColorMap,p.specularColorMapTransform)),m.specularIntensityMap&&(p.specularIntensityMap.value=m.specularIntensityMap,t(m.specularIntensityMap,p.specularIntensityMapTransform))}function g(p,m){m.matcap&&(p.matcap.value=m.matcap)}function _(p,m){const x=e.get(m).light;p.referencePosition.value.setFromMatrixPosition(x.matrixWorld),p.nearDistance.value=x.shadow.camera.near,p.farDistance.value=x.shadow.camera.far}return{refreshFogUniforms:i,refreshMaterialUniforms:n}}function RM(r,e,t,i){let n={},s={};function a(x,b){const S=b.program;i.uniformBlockBinding(x,S,n[x.id])}function o(x,b){let S=n[x.id];S===void 0&&(g(x),S=l(x),n[x.id]=S,x.addEventListener("dispose",p));const E=b.program;i.updateUBOMapping(x,E);const A=e.render.frame;s[x.id]!==A&&(c(x),s[x.id]=A)}function l(x){const b=r.createBuffer(),S=x.__size,E=x.usage;return r.bindBuffer(r.UNIFORM_BUFFER,b),r.bufferData(r.UNIFORM_BUFFER,S,E),r.bindBuffer(r.UNIFORM_BUFFER,null),b}function c(x){const b=n[x.id],S=x.uniforms,E=x.__cache;r.bindBuffer(r.UNIFORM_BUFFER,b);for(let A=0,v=S.length;A<v;A++){const M=S[A];if(Array.isArray(M))for(let R=0,C=M.length;R<C;R++)u(M[R],A,R,E);else u(M,A,0,E)}r.bindBuffer(r.UNIFORM_BUFFER,null)}function u(x,b,S,E){if(h(x,b,S,E)===!0){const A=x.__offset,v=x.value;if(Array.isArray(v)){let M=0;for(let R=0;R<v.length;R++){const C=v[R],L=_(C,!0);d(C,x.__data,M),M+=L.storage/Float32Array.BYTES_PER_ELEMENT}}else d(v,x.__data,0);r.bufferSubData(r.UNIFORM_BUFFER,A,x.__data)}}function d(x,b,S){typeof x=="number"||typeof x=="boolean"?b[S]=x:x.isMatrix3?(b[S]=x.elements[0],b[S+1]=x.elements[1],b[S+2]=x.elements[2],b[S+3]=0,b[S+4]=x.elements[3],b[S+5]=x.elements[4],b[S+6]=x.elements[5],b[S+7]=0,b[S+8]=x.elements[6],b[S+9]=x.elements[7],b[S+10]=x.elements[8],b[S+11]=0):ArrayBuffer.isView(x)?b.set(x.subarray(0,b.length-S),S):x.toArray(b,S)}function h(x,b,S,E){const A=x.value,v=b+"_"+S;if(Array.isArray(A)){E[v]===void 0&&(E[v]=[]);const M=E[v];let R=!1;for(let C=0;C<A.length;C++)f(A[C],M,C)===!0&&(R=!0);return R}return f(A,E,v)}function f(x,b,S){if(b[S]===void 0)return typeof x=="number"||typeof x=="boolean"?b[S]=x:ArrayBuffer.isView(x)?b[S]=x.slice():b[S]=x.clone(),!0;{const E=b[S];if(typeof x=="number"||typeof x=="boolean"){if(E!==x)return b[S]=x,!0}else{if(ArrayBuffer.isView(x))return!0;if(E.equals(x)===!1)return E.copy(x),!0}}return!1}function g(x){const b=x.uniforms;let S=0;const E=16;for(let v=0,M=b.length;v<M;v++){const R=Array.isArray(b[v])?b[v]:[b[v]];for(let C=0,L=R.length;C<L;C++){const B=R[C],O=Array.isArray(B.value)?B.value:[B.value],P=Array.isArray(b[v])||Array.isArray(B.value);let k=S;for(let z=0,ee=O.length;z<ee;z++){const W=O[z],Z=_(W,P),te=S%E,me=te%Z.boundary,Pe=te+me;S+=me,Pe!==0&&E-Pe<Z.storage&&(S+=E-Pe),z===0&&(k=S),S+=Z.storage}const G=B.type==="int"?Int32Array:B.type==="uint"?Uint32Array:Float32Array;B.__data=new G((S-k)/Float32Array.BYTES_PER_ELEMENT),B.__offset=k}}const A=S%E;return A>0&&(S+=E-A),x.__size=S,x.__cache={},this}function _(x,b){const S={boundary:0,storage:0};return typeof x=="number"||typeof x=="boolean"?(S.boundary=4,S.storage=4):x.isVector2?(S.boundary=8,S.storage=8):x.isVector3||x.isColor?(S.boundary=16,S.storage=12):x.isVector4?(S.boundary=16,S.storage=16):x.isMatrix3?(S.boundary=16,S.storage=48):x.isMatrix4?(S.boundary=16,S.storage=64):x.isTexture?We("WebGLRenderer: Texture samplers can not be part of an uniforms group."):ArrayBuffer.isView(x)?(S.boundary=16,S.storage=x.byteLength):We("WebGLRenderer: Unsupported uniform value type.",x),b===!0&&(S.boundary=16,S.storage=Math.ceil(S.storage/16)*16),S}function p(x){const b=x.target;b.removeEventListener("dispose",p),r.deleteBuffer(n[b.id]),delete n[b.id],delete s[b.id]}function m(){for(const x in n)r.deleteBuffer(n[x]);n={},s={}}return{bind:a,update:o,dispose:m}}const CM=new Uint16Array([12469,15057,12620,14925,13266,14620,13807,14376,14323,13990,14545,13625,14713,13328,14840,12882,14931,12528,14996,12233,15039,11829,15066,11525,15080,11295,15085,10976,15082,10705,15073,10495,13880,14564,13898,14542,13977,14430,14158,14124,14393,13732,14556,13410,14702,12996,14814,12596,14891,12291,14937,11834,14957,11489,14958,11194,14943,10803,14921,10506,14893,10278,14858,9960,14484,14039,14487,14025,14499,13941,14524,13740,14574,13468,14654,13106,14743,12678,14818,12344,14867,11893,14889,11509,14893,11180,14881,10751,14852,10428,14812,10128,14765,9754,14712,9466,14764,13480,14764,13475,14766,13440,14766,13347,14769,13070,14786,12713,14816,12387,14844,11957,14860,11549,14868,11215,14855,10751,14825,10403,14782,10044,14729,9651,14666,9352,14599,9029,14967,12835,14966,12831,14963,12804,14954,12723,14936,12564,14917,12347,14900,11958,14886,11569,14878,11247,14859,10765,14828,10401,14784,10011,14727,9600,14660,9289,14586,8893,14508,8533,15111,12234,15110,12234,15104,12216,15092,12156,15067,12010,15028,11776,14981,11500,14942,11205,14902,10752,14861,10393,14812,9991,14752,9570,14682,9252,14603,8808,14519,8445,14431,8145,15209,11449,15208,11451,15202,11451,15190,11438,15163,11384,15117,11274,15055,10979,14994,10648,14932,10343,14871,9936,14803,9532,14729,9218,14645,8742,14556,8381,14461,8020,14365,7603,15273,10603,15272,10607,15267,10619,15256,10631,15231,10614,15182,10535,15118,10389,15042,10167,14963,9787,14883,9447,14800,9115,14710,8665,14615,8318,14514,7911,14411,7507,14279,7198,15314,9675,15313,9683,15309,9712,15298,9759,15277,9797,15229,9773,15166,9668,15084,9487,14995,9274,14898,8910,14800,8539,14697,8234,14590,7790,14479,7409,14367,7067,14178,6621,15337,8619,15337,8631,15333,8677,15325,8769,15305,8871,15264,8940,15202,8909,15119,8775,15022,8565,14916,8328,14804,8009,14688,7614,14569,7287,14448,6888,14321,6483,14088,6171,15350,7402,15350,7419,15347,7480,15340,7613,15322,7804,15287,7973,15229,8057,15148,8012,15046,7846,14933,7611,14810,7357,14682,7069,14552,6656,14421,6316,14251,5948,14007,5528,15356,5942,15356,5977,15353,6119,15348,6294,15332,6551,15302,6824,15249,7044,15171,7122,15070,7050,14949,6861,14818,6611,14679,6349,14538,6067,14398,5651,14189,5311,13935,4958,15359,4123,15359,4153,15356,4296,15353,4646,15338,5160,15311,5508,15263,5829,15188,6042,15088,6094,14966,6001,14826,5796,14678,5543,14527,5287,14377,4985,14133,4586,13869,4257,15360,1563,15360,1642,15358,2076,15354,2636,15341,3350,15317,4019,15273,4429,15203,4732,15105,4911,14981,4932,14836,4818,14679,4621,14517,4386,14359,4156,14083,3795,13808,3437,15360,122,15360,137,15358,285,15355,636,15344,1274,15322,2177,15281,2765,15215,3223,15120,3451,14995,3569,14846,3567,14681,3466,14511,3305,14344,3121,14037,2800,13753,2467,15360,0,15360,1,15359,21,15355,89,15346,253,15325,479,15287,796,15225,1148,15133,1492,15008,1749,14856,1882,14685,1886,14506,1783,14324,1608,13996,1398,13702,1183]);let nn=null;function PM(){return nn===null&&(nn=new _g(CM,16,16,Sr,vi),nn.name="DFG_LUT",nn.minFilter=_i,nn.magFilter=_i,nn.wrapS=Tn,nn.wrapT=Tn,nn.generateMipmaps=!1,nn.needsUpdate=!0),nn}class DM{constructor(e={}){const{canvas:t=C_(),context:i=null,depth:n=!0,stencil:s=!1,alpha:a=!1,antialias:o=!1,premultipliedAlpha:l=!0,preserveDrawingBuffer:c=!1,powerPreference:u="default",failIfMajorPerformanceCaveat:d=!1,reversedDepthBuffer:h=!1,outputBufferType:f=Li}=e;this.isWebGLRenderer=!0;let g;if(i!==null){if(typeof WebGLRenderingContext<"u"&&i instanceof WebGLRenderingContext)throw new Error("THREE.WebGLRenderer: WebGL 1 is not supported since r163.");g=i.getContextAttributes().alpha}else g=a;const _=f,p=new Set([eu,jc,$c]),m=new Set([Li,dn,Hs,jr,Jc,Qc]),x=new Uint32Array(4),b=new Int32Array(4),S={textures:[],min:[],max:[],resolution:[]};let E=null,A=null;const v=[],M=[];let R=null;this.domElement=t,this.debug={checkShaderErrors:!0,diagnostics:{keywords:!1},onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this.toneMapping=wn,this.toneMappingExposure=1,this.transmissionResolutionScale=1;const C=this;let L=!1,B=null,O=null,P=null,k=null;this._outputColorSpace=yi;let G=0,z=0,ee=null,W=-1,Z=null;const te=new Ht,me=new Ht;let Pe=null;const q=new Ve(0);let ie=0,fe=t.width,be=t.height,de=1,Oe=null,ft=null;const Ne=new Ht(0,0,fe,be),$e=new Ht(0,0,fe,be);let st=!1;const qe=new qs,Mt=new au;let we=!1,je=!1;const _e=new At,it=new F,Ke=new Ht,ct={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0};let Et=!1;function Pt(){return ee===null?de:1}let U=i;function Ot(T,N){return t.getContext(T,N)}let Ge,tt,ce,gt,Be,ke,w,y,H,re,$,le,pe,J,Q,oe,D,j,K,ue,ae,he,Ie;try{const T={alpha:!0,depth:n,stencil:s,antialias:o,premultipliedAlpha:l,preserveDrawingBuffer:c,powerPreference:u,failIfMajorPerformanceCaveat:d};if("setAttribute"in t&&t.setAttribute("data-engine",`three.js r${Hc}`),t.addEventListener("webglcontextlost",Ue,!1),t.addEventListener("webglcontextrestored",Xe,!1),t.addEventListener("webglcontextcreationerror",Me,!1),U===null){const N="webgl2";if(U=Ot(N,T),U===null)throw Ot(N)?new Error("THREE.WebGLRenderer: Error creating WebGL context with your selected attributes."):new Error("THREE.WebGLRenderer: Error creating WebGL context.")}Ye()}catch(T){throw t.removeEventListener("webglcontextlost",Ue,!1),t.removeEventListener("webglcontextrestored",Xe,!1),t.removeEventListener("webglcontextcreationerror",Me,!1),pt("WebGLRenderer: "+T.message),T}function Ye(){Ge=new Ix(U),Ge.init(),ae=new MM(U,Ge),tt=new bx(U,Ge,e,ae),ce=new xM(U,Ge),tt.reversedDepthBuffer&&h&&ce.buffers.depth.setReversed(!0),O=U.createFramebuffer(),P=U.createFramebuffer(),k=U.createFramebuffer(),gt=new Fx(U),Be=new sM,ke=new SM(U,Ge,ce,Be,tt,ae,gt),w=new Nx(C),y=new zg(U),he=new Mx(U,y),H=new Ux(U,y,gt,he),re=new zx(U,H,y,he,gt),j=new Bx(U,tt,ke),Q=new Ex(Be),$=new rM(C,w,Ge,tt,he,Q),le=new wM(C,Be),pe=new oM,J=new fM(Ge),D=new Sx(C,w,ce,re,g,l),oe=new vM(C,re,tt),Ie=new RM(U,gt,tt,ce),K=new yx(U,Ge,gt),ue=new Ox(U,Ge,gt),gt.programs=$.programs,C.capabilities=tt,C.extensions=Ge,C.properties=Be,C.renderLists=pe,C.shadowMap=oe,C.state=ce,C.info=gt}_!==Li&&(R=new Gx(_,t.width,t.height,o,n,s));const se=new TM(C,U);this.xr=se,this.getContext=function(){return U},this.getContextAttributes=function(){return U.getContextAttributes()},this.forceContextLoss=function(){const T=Ge.get("WEBGL_lose_context");T&&T.loseContext()},this.forceContextRestore=function(){const T=Ge.get("WEBGL_lose_context");T&&T.restoreContext()},this.getPixelRatio=function(){return de},this.setPixelRatio=function(T){T!==void 0&&(de=T,this.setSize(fe,be,!1))},this.getSize=function(T){return T.set(fe,be)},this.setSize=function(T,N,Y=!0){if(se.isPresenting){We("WebGLRenderer: Can't change size while VR device is presenting.");return}fe=T,be=N,t.width=Math.floor(T*de),t.height=Math.floor(N*de),Y===!0&&(t.style.width=T+"px",t.style.height=N+"px"),R!==null&&R.setSize(t.width,t.height),this.setViewport(0,0,T,N)},this.getDrawingBufferSize=function(T){return T.set(fe*de,be*de).floor()},this.setDrawingBufferSize=function(T,N,Y){fe=T,be=N,de=Y,t.width=Math.floor(T*Y),t.height=Math.floor(N*Y),this.setViewport(0,0,T,N)},this.setEffects=function(T){if(_===Li){pt("WebGLRenderer: setEffects() requires outputBufferType set to HalfFloatType or FloatType.");return}if(T){for(let N=0;N<T.length;N++)if(T[N].isOutputPass===!0){We("WebGLRenderer: OutputPass is not needed in setEffects(). Tone mapping and color space conversion are applied automatically.");break}}R.setEffects(T||[])},this.getCurrentViewport=function(T){return T.copy(te)},this.getViewport=function(T){return T.copy(Ne)},this.setViewport=function(T,N,Y,V){T.isVector4?Ne.set(T.x,T.y,T.z,T.w):Ne.set(T,N,Y,V),ce.viewport(te.copy(Ne).multiplyScalar(Pt()).round())},this.getScissor=function(T){return T.copy($e)},this.setScissor=function(T,N,Y,V){T.isVector4?$e.set(T.x,T.y,T.z,T.w):$e.set(T,N,Y,V),ce.scissor(me.copy($e).multiplyScalar(Pt()).round())},this.getScissorTest=function(){return st},this.setScissorTest=function(T){ce.setScissorTest(st=T)},this.setOpaqueSort=function(T){Oe=T},this.setTransparentSort=function(T){ft=T},this.getClearColor=function(T){return T.copy(D.getClearColor())},this.setClearColor=function(){D.setClearColor(...arguments)},this.getClearAlpha=function(){return D.getClearAlpha()},this.setClearAlpha=function(){D.setClearAlpha(...arguments)},this.clear=function(T=!0,N=!0,Y=!0){let V=0;if(T){let X=!1;if(ee!==null){const ve=ee.texture.format;X=p.has(ve)}if(X){const ve=ee.texture.type,Ce=m.has(ve),ge=D.getClearColor(),Ee=D.getClearAlpha(),Fe=ge.r,Ze=ge.g,at=ge.b;Ce?(x[0]=Fe,x[1]=Ze,x[2]=at,x[3]=Ee,U.clearBufferuiv(U.COLOR,0,x)):(b[0]=Fe,b[1]=Ze,b[2]=at,b[3]=Ee,U.clearBufferiv(U.COLOR,0,b))}else V|=U.COLOR_BUFFER_BIT}N&&(V|=U.DEPTH_BUFFER_BIT,this.state.buffers.depth.setMask(!0)),Y&&(V|=U.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(4294967295)),V!==0&&U.clear(V)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.setNodesHandler=function(T){T.setRenderer(this),B=T},this.dispose=function(){t.removeEventListener("webglcontextlost",Ue,!1),t.removeEventListener("webglcontextrestored",Xe,!1),t.removeEventListener("webglcontextcreationerror",Me,!1),D.dispose(),pe.dispose(),J.dispose(),ke.dispose(),Be.dispose(),w.dispose(),re.dispose(),H.dispose(),he.dispose(),Ie.dispose(),$.dispose(),se.dispose(),se.removeEventListener("sessionstart",ua),se.removeEventListener("sessionend",ha),rr.stop()};function Ue(T){T.preventDefault(),rh("WebGLRenderer: Context Lost."),L=!0}function Xe(){rh("WebGLRenderer: Context Restored."),L=!1;const T=gt.autoReset,N=oe.enabled,Y=oe.autoUpdate,V=oe.needsUpdate,X=oe.type;Ye(),gt.autoReset=T,oe.enabled=N,oe.autoUpdate=Y,oe.needsUpdate=V,oe.type=X}function Me(T){pt("WebGLRenderer: A WebGL context could not be created. Reason: ",T.statusMessage)}function Je(T){const N=T.target;N.removeEventListener("dispose",Je),He(N)}function He(T){si(T),Be.remove(T)}function si(T){const N=Be.get(T).programs;N!==void 0&&(N.forEach(function(Y){$.releaseProgram(Y)}),T.isShaderMaterial&&$.releaseShaderCache(T))}this.renderBufferDirect=function(T,N,Y,V,X,ve){N===null&&(N=ct);const Ce=X.isMesh&&X.matrixWorld.determinantAffine()<0,ge=zp(T,N,Y,V,X);ce.setMaterial(V,Ce);let Ee=Y.index,Fe=1;if(V.wireframe===!0){if(Ee=H.getWireframeAttribute(Y),Ee===void 0)return;Fe=2}const Ze=Y.drawRange,at=Y.attributes.position;let De=Ze.start*Fe,ot=(Ze.start+Ze.count)*Fe;ve!==null&&(De=Math.max(De,ve.start*Fe),ot=Math.min(ot,(ve.start+ve.count)*Fe)),Ee!==null?(De=Math.max(De,0),ot=Math.min(ot,Ee.count)):at!=null&&(De=Math.max(De,0),ot=Math.min(ot,at.count));const Wt=ot-De;if(Wt<0||Wt===1/0)return;he.setup(X,V,ge,Y,Ee);let Tt,yt=K;if(Ee!==null&&(Tt=y.get(Ee),yt=ue,yt.setIndex(Tt)),X.isMesh)V.wireframe===!0?(ce.setLineWidth(V.wireframeLinewidth*Pt()),yt.setMode(U.LINES)):yt.setMode(U.TRIANGLES);else if(X.isLine){let ai=V.linewidth;ai===void 0&&(ai=1),ce.setLineWidth(ai*Pt()),X.isLineSegments?yt.setMode(U.LINES):X.isLineLoop?yt.setMode(U.LINE_LOOP):yt.setMode(U.LINE_STRIP)}else X.isPoints?yt.setMode(U.POINTS):X.isSprite&&yt.setMode(U.TRIANGLES);if(X.isBatchedMesh)if(Ge.get("WEBGL_multi_draw"))yt.renderMultiDraw(X._multiDrawStarts,X._multiDrawCounts,X._multiDrawCount);else{const ai=X._multiDrawStarts,Le=X._multiDrawCounts,fi=X._multiDrawCount,mt=Ee?y.get(Ee).bytesPerElement:1,sr=Be.get(V).currentProgram.getUniforms();for(let oi=0;oi<fi;oi++)sr.setValue(U,"_gl_DrawID",oi),yt.render(ai[oi]/mt,Le[oi])}else if(X.isInstancedMesh)yt.renderInstances(De,Wt,X.count);else if(Y.isInstancedBufferGeometry){const ai=Y._maxInstanceCount!==void 0?Y._maxInstanceCount:1/0,Le=Math.min(Y.instanceCount,ai);yt.renderInstances(De,Wt,Le)}else yt.render(De,Wt)};function nr(T,N,Y,V){B!==null&&T.isNodeMaterial&&B.setObject(V,T),we===!0&&Q.setState(T,Y,!1),T.transparent===!0&&T.side===an&&T.forceSinglePass===!1?(T.side=gi,T.needsUpdate=!0,ms(T,N,V),T.side=Yn,T.needsUpdate=!0,ms(T,N,V),T.side=an):ms(T,N,V)}this.compile=function(T,N,Y=null){Y===null&&(Y=T),B!==null&&B.renderStart(T,N,Y),A=J.get(Y),A.init(N),M.push(A),Y.traverseVisible(function(X){X.isLight&&X.layers.test(N.layers)&&(A.pushLight(X),X.castShadow&&A.pushShadow(X))}),T!==Y&&T.traverseVisible(function(X){X.isLight&&X.layers.test(N.layers)&&(A.pushLight(X),X.castShadow&&A.pushShadow(X))}),A.setupLights(),B!==null&&B.updateLights(A.state.lightsArray),je=this.localClippingEnabled,we=Q.init(this.clippingPlanes,je),we===!0&&Q.setGlobalState(this.clippingPlanes,N),B!==null&&oe.render(A.state.shadowsArray,Y,N);const V=new Set;return T.traverse(function(X){if(!(X.isMesh||X.isPoints||X.isLine||X.isSprite))return;const ve=X.material;if(ve)if(Array.isArray(ve))for(let Ce=0;Ce<ve.length;Ce++){const ge=ve[Ce];nr(ge,Y,N,X),V.add(ge)}else nr(ve,Y,N,X),V.add(ve)}),A=M.pop(),B!==null&&B.renderEnd(),V},this.compileAsync=function(T,N,Y=null){const V=this.compile(T,N,Y);return new Promise(X=>{function ve(){if(V.forEach(function(Ce){const Ee=Be.get(Ce).currentProgram;(Ee===void 0||Ee.isReady())&&V.delete(Ce)}),V.size===0){X(T);return}setTimeout(ve,10)}Ge.get("KHR_parallel_shader_compile")!==null?ve():setTimeout(ve,10)})};let Dn=null;function ps(T){Dn&&Dn(T)}function ua(){rr.stop()}function ha(){rr.start()}const rr=new Rf;rr.setAnimationLoop(ps),typeof self<"u"&&rr.setContext(self),this.setAnimationLoop=function(T){Dn=T,se.setAnimationLoop(T),T===null?rr.stop():rr.start()},se.addEventListener("sessionstart",ua),se.addEventListener("sessionend",ha),this.render=function(T,N){if(N!==void 0&&N.isCamera!==!0){pt("WebGLRenderer.render: camera is not an instance of THREE.Camera.");return}if(L===!0)return;B!==null&&B.renderStart(T,N);const Y=se.enabled===!0&&se.isPresenting===!0,V=R!==null&&(ee===null||Y)&&R.begin(C,ee);if(T.matrixWorldAutoUpdate===!0&&T.updateMatrixWorld(),N.parent===null&&N.matrixWorldAutoUpdate===!0&&N.updateMatrixWorld(),se.enabled===!0&&se.isPresenting===!0&&(R===null||R.isCompositing()===!1)&&(se.cameraAutoUpdate===!0&&se.updateCamera(N),N=se.getCamera()),T.isScene===!0&&T.onBeforeRender(C,T,N,ee),A=J.get(T,M.length),A.init(N),A.state.textureUnits=ke.getTextureUnits(),M.push(A),_e.multiplyMatrices(N.projectionMatrix,N.matrixWorldInverse),N.isArrayCamera?Mt.setFromArrayCamera(N):qe.setFromProjectionMatrix(_e,en,N.reversedDepth),je=this.localClippingEnabled,we=Q.init(this.clippingPlanes,je),E=pe.get(T,v.length),E.init(),v.push(E),this.info.render.frame++,se.enabled===!0&&se.isPresenting===!0){const Ce=C.xr.getDepthSensingMesh();Ce!==null&&Do(Ce,N,-1/0,C.sortObjects)}Do(T,N,0,C.sortObjects),E.finish(),B!==null&&B.updateLights(A.state.lightsArray),C.sortObjects===!0&&E.sort(Oe,ft),Et=se.enabled===!1||se.isPresenting===!1||se.hasDepthSensing()===!1,Et&&D.addToRenderList(E,T),this.info.autoReset===!0&&this.info.reset(),we===!0&&Q.beginShadows();const X=A.state.shadowsArray;if(oe.render(X,T,N),we===!0&&Q.endShadows(),(V&&R.hasRenderPass())===!1){const Ce=E.opaque,ge=E.transmissive;if(A.setupLights(),N.isArrayCamera){const Ee=N.cameras;if(ge.length>0)for(let Fe=0,Ze=Ee.length;Fe<Ze;Fe++){const at=Ee[Fe];Du(Ce,ge,T,at)}Et&&D.render(T);for(let Fe=0,Ze=Ee.length;Fe<Ze;Fe++){const at=Ee[Fe];Pu(E,T,at,at.viewport)}}else ge.length>0&&Du(Ce,ge,T,N),Et&&D.render(T),Pu(E,T,N)}ee!==null&&z===0&&(ke.updateMultisampleRenderTarget(ee),ke.updateRenderTargetMipmap(ee)),V&&R.end(C),T.isScene===!0&&T.onAfterRender(C,T,N),he.resetDefaultState(),W=-1,Z=null,M.pop(),M.length>0?(A=M[M.length-1],ke.setTextureUnits(A.state.textureUnits),we===!0&&Q.setGlobalState(C.clippingPlanes,A.state.camera)):A=null,v.pop(),v.length>0?E=v[v.length-1]:E=null,B!==null&&B.renderEnd()};function Do(T,N,Y,V){if(T.visible===!1)return;if(T.layers.test(N.layers)){if(T.isGroup)Y=T.renderOrder;else if(T.isLOD)T.autoUpdate===!0&&T.update(N);else if(T.isLight)A.pushLight(T),T.castShadow&&A.pushShadow(T);else if(T.isSprite){const Ce=N.isArrayCamera?Mt:qe;if(!T.frustumCulled||T.intersectsFrustum(Ce)){V&&Ke.setFromMatrixPosition(T.matrixWorld).applyMatrix4(_e);const ge=re.update(T),Ee=T.material;Ee.visible&&E.push(T,ge,Ee,Y,Ke.z,null,N)}}else if(T.isMesh||T.isLine||T.isPoints){const Ce=N.isArrayCamera?Mt:qe;if(!T.frustumCulled||T.intersectsFrustum(Ce)){const ge=re.update(T),Ee=T.material;if(V&&(T.boundingSphere!==void 0?(T.boundingSphere===null&&T.computeBoundingSphere(),Ke.copy(T.boundingSphere.center)):(ge.boundingSphere===null&&ge.computeBoundingSphere(),Ke.copy(ge.boundingSphere.center)),Ke.applyMatrix4(T.matrixWorld).applyMatrix4(_e)),Array.isArray(Ee)){const Fe=ge.groups;for(let Ze=0,at=Fe.length;Ze<at;Ze++){const De=Fe[Ze],ot=Ee[De.materialIndex];ot&&ot.visible&&E.push(T,ge,ot,Y,Ke.z,De,N)}}else Ee.visible&&E.push(T,ge,Ee,Y,Ke.z,null,N)}}}const ve=T.children;for(let Ce=0,ge=ve.length;Ce<ge;Ce++)Do(ve[Ce],N,Y,V)}function Pu(T,N,Y,V){const{opaque:X,transmissive:ve,transparent:Ce}=T;A.setupLightsView(Y),we===!0&&Q.setGlobalState(C.clippingPlanes,Y),V&&ce.viewport(te.copy(V)),X.length>0&&da(X,N,Y),ve.length>0&&da(ve,N,Y),Ce.length>0&&da(Ce,N,Y),ce.buffers.depth.setTest(!0),ce.buffers.depth.setMask(!0),ce.buffers.color.setMask(!0),ce.setPolygonOffset(!1)}function Du(T,N,Y,V){if((Y.isScene===!0?Y.overrideMaterial:null)!==null)return;if(A.state.transmissionRenderTarget[V.id]===void 0){const De=Ge.has("EXT_color_buffer_half_float")||Ge.has("EXT_color_buffer_float");A.state.transmissionRenderTarget[V.id]=new xi(1,1,{generateMipmaps:!0,type:De?vi:Li,minFilter:An,samples:Math.max(4,tt.samples),stencilBuffer:s,resolveDepthBuffer:!1,resolveStencilBuffer:!1,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,colorSpace:lt.workingColorSpace})}const ve=A.state.transmissionRenderTarget[V.id],Ce=V.viewport||te;ve.setSize(Ce.z*C.transmissionResolutionScale,Ce.w*C.transmissionResolutionScale);const ge=C.getRenderTarget(),Ee=C.getActiveCubeFace(),Fe=C.getActiveMipmapLevel();C.setRenderTarget(ve),C.getClearColor(q),ie=C.getClearAlpha(),ie<1&&C.setClearColor(16777215,.5),C.clear(),Et&&D.render(Y);const Ze=C.toneMapping;C.toneMapping=wn;const at=V.viewport;if(V.viewport!==void 0&&(V.viewport=void 0),A.setupLightsView(V),we===!0&&Q.setGlobalState(C.clippingPlanes,V),da(T,Y,V),ke.updateMultisampleRenderTarget(ve),ke.updateRenderTargetMipmap(ve),Ge.has("WEBGL_multisampled_render_to_texture")===!1){let De=!1;for(let ot=0,Wt=N.length;ot<Wt;ot++){const Tt=N[ot],{object:yt,geometry:ai,material:Le,group:fi}=Tt;if(Le.side===an&&yt.layers.test(V.layers)){const mt=Le.side;Le.side=gi,Le.needsUpdate=!0,Lu(yt,Y,V,ai,Le,fi),Le.side=mt,Le.needsUpdate=!0,De=!0}}De===!0&&(ke.updateMultisampleRenderTarget(ve),ke.updateRenderTargetMipmap(ve))}C.setRenderTarget(ge,Ee,Fe),C.setClearColor(q,ie),at!==void 0&&(V.viewport=at),C.toneMapping=Ze}function da(T,N,Y){const V=N.isScene===!0?N.overrideMaterial:null;for(let X=0,ve=T.length;X<ve;X++){const Ce=T[X],{object:ge,geometry:Ee,group:Fe}=Ce;let Ze=Ce.material;Ze.allowOverride===!0&&V!==null&&(Ze=V),ge.layers.test(Y.layers)&&Lu(ge,N,Y,Ee,Ze,Fe)}}function Lu(T,N,Y,V,X,ve){B!==null&&X.isNodeMaterial&&B.setObject(T,X),T.onBeforeRender(C,N,Y,V,X,ve),T.modelViewMatrix.multiplyMatrices(Y.matrixWorldInverse,T.matrixWorld),T.normalMatrix.getNormalMatrix(T.modelViewMatrix),X.onBeforeRender(C,N,Y,V,T,ve),X.transparent===!0&&X.side===an&&X.forceSinglePass===!1?(X.side=gi,X.needsUpdate=!0,C.renderBufferDirect(Y,N,V,X,T,ve),X.side=Yn,X.needsUpdate=!0,C.renderBufferDirect(Y,N,V,X,T,ve),X.side=an):C.renderBufferDirect(Y,N,V,X,T,ve),T.onAfterRender(C,N,Y,V,X,ve)}function Nu(T){let N=0;for(const Y of T)Y.texture!==null&&N++;return N}function ms(T,N,Y){N.isScene!==!0&&(N=ct);const V=Be.get(T),X=A.state.lights,ve=A.state.shadowsArray,Ce=X.state.version,ge=$.getParameters(T,X.state,ve,N,Y,A.state.lightProbeGridArray),Ee=$.getProgramCacheKey(ge);let Fe=V.programs;V.environment=T.isMeshStandardMaterial||T.isMeshLambertMaterial||T.isMeshPhongMaterial?N.environment:null,V.fog=N.fog;const Ze=T.isMeshStandardMaterial||T.isMeshLambertMaterial&&!T.envMap||T.isMeshPhongMaterial&&!T.envMap;V.envMap=w.get(T.envMap||V.environment,Ze),V.envMapRotation=V.environment!==null&&T.envMap===null?N.environmentRotation:T.envMapRotation,Fe===void 0&&(T.addEventListener("dispose",Je),Fe=new Map,V.programs=Fe,V.programVariants=new Map);let at=Fe.get(Ee);if(at!==void 0){if(V.currentProgram===at&&V.lightsStateVersion===Ce)return Uu(T,ge),at}else ge.uniforms=$.getUniforms(T),B!==null&&T.isNodeMaterial&&B.build(T,Y,ge),T.onBeforeCompile(ge,C),at=$.acquireProgram(ge,Ee),Fe.set(Ee,at),V.uniforms=ge.uniforms;const De=V.uniforms;return(!T.isShaderMaterial&&!T.isRawShaderMaterial||T.clipping===!0)&&(De.clippingPlanes=Q.uniform),Uu(T,ge),V.needsLights=Gp(T),V.lightsStateVersion=Ce,V.needsLights&&(De.ambientLightColor.value=X.state.ambient,De.lightProbe.value=X.state.probe,De.sunLights.value=X.state.sun,De.sunLightShadows.value=X.state.sunShadow,De.directionalLights.value=X.state.directional,De.directionalLightShadows.value=X.state.directionalShadow,De.spotLights.value=X.state.spot,De.spotLightShadows.value=X.state.spotShadow,De.rectAreaLights.value=X.state.rectArea,De.ltc_1.value=X.state.rectAreaLTC1,De.ltc_2.value=X.state.rectAreaLTC2,De.pointLights.value=X.state.point,De.pointLightShadows.value=X.state.pointShadow,De.hemisphereLights.value=X.state.hemi,De.sunShadowMatrix.value=X.state.sunShadowMatrix,De.sunShadowCascade.value=X.state.sunShadowCascade,De.directionalShadowMatrix.value=X.state.directionalShadowMatrix,De.spotLightMatrix.value=X.state.spotLightMatrix,De.spotLightMap.value=X.state.spotLightMap,De.pointShadowMatrix.value=X.state.pointShadowMatrix),V.numLightProbeGrids=Nu(A.state.lightProbeGridArray),V.currentProgram=at,V.uniformsList=null,at}function Bp(T,N,Y,V,X){const ve=Be.get(T),Ce=ve.currentProgram.id+","+V+","+X;let ge=ve.programVariants.get(Ce);return ge===void 0?(ge=ms(T,N,Y),ve.programVariants.set(Ce,ge)):(ve.currentProgram=ge,ve.uniformsList=null,ve.outputColorSpace=V,ve.toneMapping=X),ge}function Iu(T){if(T.uniformsList===null){const N=T.currentProgram.getUniforms();T.uniformsList=$a.seqWithValue(N.seq,T.uniforms)}return T.uniformsList}function Uu(T,N){const Y=Be.get(T);Y.outputColorSpace=N.outputColorSpace,Y.batching=N.batching,Y.batchingColor=N.batchingColor,Y.instancing=N.instancing,Y.instancingColor=N.instancingColor,Y.instancingMorph=N.instancingMorph,Y.skinning=N.skinning,Y.morphTargets=N.morphTargets,Y.morphNormals=N.morphNormals,Y.morphColors=N.morphColors,Y.morphTargetsCount=N.morphTargetsCount,Y.numClippingPlanes=N.numClippingPlanes,Y.numIntersection=N.numClipIntersection,Y.vertexAlphas=N.vertexAlphas,Y.vertexTangents=N.vertexTangents,Y.toneMapping=N.toneMapping}function zp(T,N,Y,V,X){N.isScene!==!0&&(N=ct),ke.resetTextureUnits();const ve=N.fog,Ce=V.isMeshStandardMaterial||V.isMeshLambertMaterial||V.isMeshPhongMaterial?N.environment:null,ge=ee===null?C.outputColorSpace:ee.isXRRenderTarget===!0?ee.texture.colorSpace:lt.workingColorSpace,Ee=V.isMeshStandardMaterial||V.isMeshLambertMaterial&&!V.envMap||V.isMeshPhongMaterial&&!V.envMap,Fe=w.get(V.envMap||Ce,Ee),Ze=V.vertexColors===!0&&!!Y.attributes.color&&Y.attributes.color.itemSize===4,at=!!Y.attributes.tangent&&(!!V.normalMap||V.anisotropy>0),De=!!Y.morphAttributes.position,ot=!!Y.morphAttributes.normal,Wt=!!Y.morphAttributes.color;let Tt=wn;V.toneMapped&&(ee===null||ee.isXRRenderTarget===!0)&&(Tt=C.toneMapping);const yt=Y.morphAttributes.position||Y.morphAttributes.normal||Y.morphAttributes.color,ai=yt!==void 0?yt.length:0,Le=Be.get(V),fi=A.state.lights;if(we===!0&&(je===!0||T!==Z)){const Dt=T===Z&&V.id===W;Q.setState(V,T,Dt)}let mt=!1,sr=!1;V.version===Le.__version?Le.needsLights&&Le.lightsStateVersion!==fi.state.version||X.isBatchedMesh&&Le.batching===!1||!X.isBatchedMesh&&Le.batching===!0||X.isBatchedMesh&&Le.batchingColor===!0&&X._colorsTexture===null||X.isBatchedMesh&&Le.batchingColor===!1&&X._colorsTexture!==null||X.isInstancedMesh&&Le.instancing===!1||!X.isInstancedMesh&&Le.instancing===!0||X.isSkinnedMesh&&Le.skinning===!1||!X.isSkinnedMesh&&Le.skinning===!0||X.isInstancedMesh&&Le.instancingColor===!0&&X.instanceColor===null||X.isInstancedMesh&&Le.instancingColor===!1&&X.instanceColor!==null||X.isInstancedMesh&&Le.instancingMorph===!0&&X.morphTexture===null||X.isInstancedMesh&&Le.instancingMorph===!1&&X.morphTexture!==null||Le.envMap!==Fe||V.fog===!0&&Le.fog!==ve||Le.numClippingPlanes!==void 0&&(Le.numClippingPlanes!==Q.numPlanes||Le.numIntersection!==Q.numIntersection)||Le.vertexAlphas!==Ze||Le.vertexTangents!==at||Le.morphTargets!==De||Le.morphNormals!==ot||Le.morphColors!==Wt||Le.morphTargetsCount!==ai||Le.numLightProbeGrids!==Nu(A.state.lightProbeGridArray)?mt=!0:(Le.outputColorSpace!==ge||Le.toneMapping!==Tt)&&(sr=!0):(mt=!0,Le.__version=V.version);let oi=Le.currentProgram;(mt===!0||sr===!0)&&(oi=sr===!0?Bp(V,N,X,ge,Tt):ms(V,N,X),B&&V.isNodeMaterial&&B.onUpdateProgram(V,oi,Le));let fa=!1,Ln=!1,ar=!1;const dt=oi.getUniforms(),ti=Le.uniforms;if(ce.useProgram(oi.program)&&(fa=!0,Ln=!0,ar=!0),V.id!==W&&(W=V.id,Ln=!0),fa||Z!==T){ce.buffers.depth.getReversed()&&T.reversedDepth!==!0&&(T._reversedDepth=!0,T.updateProjectionMatrix()),dt.setValue(U,"projectionMatrix",T.projectionMatrix),dt.setValue(U,"viewMatrix",T.matrixWorldInverse);const Qt=dt.map.cameraPosition;Qt!==void 0&&Qt.setValue(U,it.setFromMatrixPosition(T.matrixWorld)),tt.logarithmicDepthBuffer&&dt.setValue(U,"logDepthBufFC",2/(Math.log(T.far+1)/Math.LN2)),(V.isMeshPhongMaterial||V.isMeshToonMaterial||V.isMeshLambertMaterial||V.isMeshBasicMaterial||V.isMeshStandardMaterial||V.isShaderMaterial)&&dt.setValue(U,"isOrthographic",T.isOrthographicCamera===!0),Z!==T&&(Z=T,Ln=!0,ar=!0)}if(Le.needsLights&&(fi.state.sunShadowMap.length>0&&dt.setValue(U,"sunShadowMap",fi.state.sunShadowMap,ke),fi.state.directionalShadowMap.length>0&&dt.setValue(U,"directionalShadowMap",fi.state.directionalShadowMap,ke),fi.state.spotShadowMap.length>0&&dt.setValue(U,"spotShadowMap",fi.state.spotShadowMap,ke),fi.state.pointShadowMap.length>0&&dt.setValue(U,"pointShadowMap",fi.state.pointShadowMap,ke)),X.isSkinnedMesh){dt.setOptional(U,X,"bindMatrix"),dt.setOptional(U,X,"bindMatrixInverse");const Dt=X.skeleton;Dt&&(Dt.boneTexture===null&&Dt.computeBoneTexture(),dt.setValue(U,"boneTexture",Dt.boneTexture,ke))}X.isBatchedMesh&&(dt.setOptional(U,X,"batchingTexture"),dt.setValue(U,"batchingTexture",X._matricesTexture,ke),dt.setOptional(U,X,"batchingIdTexture"),dt.setValue(U,"batchingIdTexture",X._indirectTexture,ke),dt.setOptional(U,X,"batchingColorTexture"),X._colorsTexture!==null&&dt.setValue(U,"batchingColorTexture",X._colorsTexture,ke));const Yi=Y.morphAttributes;if((Yi.position!==void 0||Yi.normal!==void 0||Yi.color!==void 0)&&j.update(X,Y,oi),(Ln||Le.receiveShadow!==X.receiveShadow)&&(Le.receiveShadow=X.receiveShadow,dt.setValue(U,"receiveShadow",X.receiveShadow)),(V.isMeshStandardMaterial||V.isMeshLambertMaterial||V.isMeshPhongMaterial)&&V.envMap===null&&N.environment!==null&&(ti.envMapIntensity.value=N.environmentIntensity),ti.dfgLUT!==void 0&&(ti.dfgLUT.value=PM()),Ln){if(dt.setValue(U,"toneMappingExposure",C.toneMappingExposure),Le.needsLights&&kp(ti,ar),ve&&V.fog===!0&&le.refreshFogUniforms(ti,ve),le.refreshMaterialUniforms(ti,V,de,be,A.state.transmissionRenderTarget[T.id]),Le.needsLights&&Le.numLightProbeGrids>0){const Dt=S;let Qt=0;for(const pn of A.state.lightProbeGridArray)pn.texture!==null&&(Dt.textures[Qt]=pn.texture,Dt.min[Qt]=pn.boundingBox.min,Dt.max[Qt]=pn.boundingBox.max,Dt.resolution[Qt]=pn.resolution,Qt++);for(const pn in Dt)Dt[pn].length=Qt;ti.probesSH.value=Dt.textures,ti.probesMin.value=Dt.min,ti.probesMax.value=Dt.max,ti.probesResolution.value=Dt.resolution}$a.upload(U,Iu(Le),ti,ke)}if(V.isShaderMaterial&&V.uniformsNeedUpdate===!0&&($a.upload(U,Iu(Le),ti,ke),V.uniformsNeedUpdate=!1),V.isSpriteMaterial&&dt.setValue(U,"center",X.center),dt.setValue(U,"modelViewMatrix",X.modelViewMatrix),dt.setValue(U,"normalMatrix",X.normalMatrix),dt.setValue(U,"modelMatrix",X.matrixWorld),V.uniformsGroups!==void 0){const Dt=V.uniformsGroups;for(let Qt=0,pn=Dt.length;Qt<pn;Qt++){const Fu=Dt[Qt];Ie.update(Fu,oi),Ie.bind(Fu,oi)}}return oi}function kp(T,N){T.ambientLightColor.needsUpdate=N,T.lightProbe.needsUpdate=N,T.sunLights.needsUpdate=N,T.sunLightShadows.needsUpdate=N,T.directionalLights.needsUpdate=N,T.directionalLightShadows.needsUpdate=N,T.pointLights.needsUpdate=N,T.pointLightShadows.needsUpdate=N,T.spotLights.needsUpdate=N,T.spotLightShadows.needsUpdate=N,T.rectAreaLights.needsUpdate=N,T.hemisphereLights.needsUpdate=N}function Gp(T){return T.isMeshLambertMaterial||T.isMeshToonMaterial||T.isMeshPhongMaterial||T.isMeshStandardMaterial||T.isShadowMaterial||T.isShaderMaterial&&T.lights===!0}this.getActiveCubeFace=function(){return G},this.getActiveMipmapLevel=function(){return z},this.getRenderTarget=function(){return ee},this.setRenderTargetTextures=function(T,N,Y){const V=Be.get(T);V.__autoAllocateDepthBuffer=T.resolveDepthBuffer===!1,V.__autoAllocateDepthBuffer===!1&&(V.__useRenderToTexture=!1),Be.get(T.texture).__webglTexture=N,Be.get(T.depthTexture).__webglTexture=V.__autoAllocateDepthBuffer?void 0:Y,V.__hasExternalTextures=!0},this.setRenderTargetFramebuffer=function(T,N){const Y=Be.get(T);Y.__webglFramebuffer=N,Y.__useDefaultFramebuffer=N===void 0},this.setRenderTarget=function(T,N=0,Y=0){ee=T,G=N,z=Y;let V=null,X=!1,ve=!1;if(T){const ge=Be.get(T);if(ge.__useDefaultFramebuffer!==void 0){ce.bindFramebuffer(U.FRAMEBUFFER,ge.__webglFramebuffer),te.copy(T.viewport),me.copy(T.scissor),Pe=T.scissorTest,ce.viewport(te),ce.scissor(me),ce.setScissorTest(Pe),W=-1;return}else if(ge.__webglFramebuffer===void 0)ke.setupRenderTarget(T);else if(ge.__hasExternalTextures)ke.rebindTextures(T,Be.get(T.texture).__webglTexture,Be.get(T.depthTexture).__webglTexture);else if(T.depthBuffer){const Ze=T.depthTexture;if(ge.__boundDepthTexture!==Ze){if(Ze!==null&&Be.has(Ze)&&(T.width!==Ze.image.width||T.height!==Ze.image.height))throw new Error("THREE.WebGLRenderer: Attached DepthTexture is initialized to the incorrect size.");ke.setupDepthRenderbuffer(T)}}const Ee=T.texture;(Ee.isData3DTexture||Ee.isDataArrayTexture||Ee.isCompressedArrayTexture)&&(ve=!0);const Fe=Be.get(T).__webglFramebuffer;T.isWebGLCubeRenderTarget?(Array.isArray(Fe[N])?V=Fe[N][Y]:V=Fe[N],X=!0):T.samples>0&&ke.useMultisampledRTT(T)===!1?V=Be.get(T).__webglMultisampledFramebuffer:Array.isArray(Fe)?V=Fe[Y]:V=Fe,te.copy(T.viewport),me.copy(T.scissor),Pe=T.scissorTest}else te.copy(Ne).multiplyScalar(de).floor(),me.copy($e).multiplyScalar(de).floor(),Pe=st;if(Y!==0&&(V=O),ce.bindFramebuffer(U.FRAMEBUFFER,V)&&ce.drawBuffers(T,V),ce.viewport(te),ce.scissor(me),ce.setScissorTest(Pe),X){const ge=Be.get(T.texture);U.framebufferTexture2D(U.FRAMEBUFFER,U.COLOR_ATTACHMENT0,U.TEXTURE_CUBE_MAP_POSITIVE_X+N,ge.__webglTexture,Y)}else if(ve){const ge=N;for(let Ee=0;Ee<T.textures.length;Ee++){const Fe=Be.get(T.textures[Ee]);U.framebufferTextureLayer(U.FRAMEBUFFER,U.COLOR_ATTACHMENT0+Ee,Fe.__webglTexture,Y,ge)}}else if(T!==null&&Y!==0){const ge=Be.get(T.texture);U.framebufferTexture2D(U.FRAMEBUFFER,U.COLOR_ATTACHMENT0,U.TEXTURE_2D,ge.__webglTexture,Y)}W=-1};function Ou(T){const N=Be.get(T);return(N.__readFormat!==T.format||N.__readType!==T.type)&&(N.__readFormat=T.format,N.__readType=T.type,N.__formatReadable=tt.textureFormatReadable(T.format),N.__typeReadable=tt.textureTypeReadable(T.type)),N}this.readRenderTargetPixels=function(T,N,Y,V,X,ve,Ce,ge=0){if(!(T&&T.isWebGLRenderTarget)){pt("WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");return}let Ee=Be.get(T).__webglFramebuffer;if(T.isWebGLCubeRenderTarget&&Ce!==void 0&&(Ee=Ee[Ce],Array.isArray(Ee)&&(Ee=Ee[0])),Ee){ce.bindFramebuffer(U.FRAMEBUFFER,Ee);try{const Fe=T.textures[ge],Ze=Fe.format,at=Fe.type;T.textures.length>1&&U.readBuffer(U.COLOR_ATTACHMENT0+ge);const De=Ou(Fe);if(De.__formatReadable===!1){pt("WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.");return}if(De.__typeReadable===!1){pt("WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.");return}N>=0&&N<=T.width-V&&Y>=0&&Y<=T.height-X&&U.readPixels(N,Y,V,X,ae.convert(Ze),ae.convert(at),ve)}finally{const Fe=ee!==null?Be.get(ee).__webglFramebuffer:null;ce.bindFramebuffer(U.FRAMEBUFFER,Fe)}}},this.readRenderTargetPixelsAsync=async function(T,N,Y,V,X,ve,Ce,ge=0){if(!(T&&T.isWebGLRenderTarget))throw new Error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");let Ee=Be.get(T).__webglFramebuffer;if(T.isWebGLCubeRenderTarget&&Ce!==void 0&&(Ee=Ee[Ce],Array.isArray(Ee)&&(Ee=Ee[0])),Ee)if(N>=0&&N<=T.width-V&&Y>=0&&Y<=T.height-X){ce.bindFramebuffer(U.FRAMEBUFFER,Ee);const Fe=T.textures[ge],Ze=Fe.format,at=Fe.type;T.textures.length>1&&U.readBuffer(U.COLOR_ATTACHMENT0+ge);const De=Ou(Fe);if(De.__formatReadable===!1)throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.");if(De.__typeReadable===!1)throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.");const ot=U.createBuffer();U.bindBuffer(U.PIXEL_PACK_BUFFER,ot),U.bufferData(U.PIXEL_PACK_BUFFER,ve.byteLength,U.STREAM_READ),U.readPixels(N,Y,V,X,ae.convert(Ze),ae.convert(at),0),U.bindBuffer(U.PIXEL_PACK_BUFFER,null);const Wt=ee!==null?Be.get(ee).__webglFramebuffer:null;ce.bindFramebuffer(U.FRAMEBUFFER,Wt);const Tt=U.fenceSync(U.SYNC_GPU_COMMANDS_COMPLETE,0);return U.flush(),await P_(U,Tt,4),U.bindBuffer(U.PIXEL_PACK_BUFFER,ot),U.getBufferSubData(U.PIXEL_PACK_BUFFER,0,ve),U.bindBuffer(U.PIXEL_PACK_BUFFER,null),U.deleteBuffer(ot),U.deleteSync(Tt),ve}else throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.")},this.copyFramebufferToTexture=function(T,N=null,Y=0){const V=Math.pow(2,-Y),X=Math.floor(T.image.width*V),ve=Math.floor(T.image.height*V),Ce=N!==null?N.x:0,ge=N!==null?N.y:0;ke.setTexture2D(T,0),U.copyTexSubImage2D(U.TEXTURE_2D,Y,0,0,Ce,ge,X,ve),ce.unbindTexture()},this.copyTextureToTexture=function(T,N,Y=null,V=null,X=0,ve=0){let Ce,ge,Ee,Fe,Ze,at,De,ot,Wt;const Tt=T.isCompressedTexture?T.mipmaps[ve]:T.image;if(Y!==null)Ce=Y.max.x-Y.min.x,ge=Y.max.y-Y.min.y,Ee=Y.isBox3?Y.max.z-Y.min.z:1,Fe=Y.min.x,Ze=Y.min.y,at=Y.isBox3?Y.min.z:0;else{const dt=Math.pow(2,-X);Ce=Math.floor(Tt.width*dt),ge=Math.floor(Tt.height*dt),T.isDataArrayTexture?Ee=Tt.depth:T.isData3DTexture?Ee=Math.floor(Tt.depth*dt):Ee=1,Fe=0,Ze=0,at=0}V!==null?(De=V.x,ot=V.y,Wt=V.z):(De=0,ot=0,Wt=0);const yt=ae.convert(N.format),ai=ae.convert(N.type);let Le;N.isData3DTexture?(ke.setTexture3D(N,0),Le=U.TEXTURE_3D):N.isDataArrayTexture||N.isCompressedArrayTexture?(ke.setTexture2DArray(N,0),Le=U.TEXTURE_2D_ARRAY):(ke.setTexture2D(N,0),Le=U.TEXTURE_2D),ce.activeTexture(U.TEXTURE0),ce.pixelStorei(U.UNPACK_FLIP_Y_WEBGL,N.flipY),ce.pixelStorei(U.UNPACK_PREMULTIPLY_ALPHA_WEBGL,N.premultiplyAlpha),ce.pixelStorei(U.UNPACK_ALIGNMENT,N.unpackAlignment);const fi=ce.getParameter(U.UNPACK_ROW_LENGTH),mt=ce.getParameter(U.UNPACK_IMAGE_HEIGHT),sr=ce.getParameter(U.UNPACK_SKIP_PIXELS),oi=ce.getParameter(U.UNPACK_SKIP_ROWS),fa=ce.getParameter(U.UNPACK_SKIP_IMAGES);ce.pixelStorei(U.UNPACK_ROW_LENGTH,Tt.width),ce.pixelStorei(U.UNPACK_IMAGE_HEIGHT,Tt.height),ce.pixelStorei(U.UNPACK_SKIP_PIXELS,Fe),ce.pixelStorei(U.UNPACK_SKIP_ROWS,Ze),ce.pixelStorei(U.UNPACK_SKIP_IMAGES,at);const Ln=T.isDataArrayTexture||T.isData3DTexture,ar=N.isDataArrayTexture||N.isData3DTexture;if(T.isDepthTexture){const dt=Be.get(T),ti=Be.get(N),Yi=Be.get(dt.__renderTarget),Dt=Be.get(ti.__renderTarget);ce.bindFramebuffer(U.READ_FRAMEBUFFER,Yi.__webglFramebuffer),ce.bindFramebuffer(U.DRAW_FRAMEBUFFER,Dt.__webglFramebuffer);for(let Qt=0;Qt<Ee;Qt++)Ln&&(U.framebufferTextureLayer(U.READ_FRAMEBUFFER,U.COLOR_ATTACHMENT0,Be.get(T).__webglTexture,X,at+Qt),U.framebufferTextureLayer(U.DRAW_FRAMEBUFFER,U.COLOR_ATTACHMENT0,Be.get(N).__webglTexture,ve,Wt+Qt)),U.blitFramebuffer(Fe,Ze,Fe+Ce,Ze+ge,De,ot,De+Ce,ot+ge,U.DEPTH_BUFFER_BIT,U.NEAREST);ce.bindFramebuffer(U.READ_FRAMEBUFFER,null),ce.bindFramebuffer(U.DRAW_FRAMEBUFFER,null)}else if(X!==0||T.isRenderTargetTexture||Be.has(T)){const dt=Be.get(T),ti=Be.get(N);ce.bindFramebuffer(U.READ_FRAMEBUFFER,P),ce.bindFramebuffer(U.DRAW_FRAMEBUFFER,k);for(let Yi=0;Yi<Ee;Yi++)Ln?U.framebufferTextureLayer(U.READ_FRAMEBUFFER,U.COLOR_ATTACHMENT0,dt.__webglTexture,X,at+Yi):U.framebufferTexture2D(U.READ_FRAMEBUFFER,U.COLOR_ATTACHMENT0,U.TEXTURE_2D,dt.__webglTexture,X),ar?U.framebufferTextureLayer(U.DRAW_FRAMEBUFFER,U.COLOR_ATTACHMENT0,ti.__webglTexture,ve,Wt+Yi):U.framebufferTexture2D(U.DRAW_FRAMEBUFFER,U.COLOR_ATTACHMENT0,U.TEXTURE_2D,ti.__webglTexture,ve),X!==0?U.blitFramebuffer(Fe,Ze,Fe+Ce,Ze+ge,De,ot,De+Ce,ot+ge,U.COLOR_BUFFER_BIT,U.NEAREST):ar?U.copyTexSubImage3D(Le,ve,De,ot,Wt+Yi,Fe,Ze,Ce,ge):U.copyTexSubImage2D(Le,ve,De,ot,Fe,Ze,Ce,ge);ce.bindFramebuffer(U.READ_FRAMEBUFFER,null),ce.bindFramebuffer(U.DRAW_FRAMEBUFFER,null)}else ar?T.isDataTexture||T.isData3DTexture?U.texSubImage3D(Le,ve,De,ot,Wt,Ce,ge,Ee,yt,ai,Tt.data):N.isCompressedArrayTexture?U.compressedTexSubImage3D(Le,ve,De,ot,Wt,Ce,ge,Ee,yt,Tt.data):U.texSubImage3D(Le,ve,De,ot,Wt,Ce,ge,Ee,yt,ai,Tt):T.isDataTexture?U.texSubImage2D(U.TEXTURE_2D,ve,De,ot,Ce,ge,yt,ai,Tt.data):T.isCompressedTexture?U.compressedTexSubImage2D(U.TEXTURE_2D,ve,De,ot,Tt.width,Tt.height,yt,Tt.data):U.texSubImage2D(U.TEXTURE_2D,ve,De,ot,Ce,ge,yt,ai,Tt);ce.pixelStorei(U.UNPACK_ROW_LENGTH,fi),ce.pixelStorei(U.UNPACK_IMAGE_HEIGHT,mt),ce.pixelStorei(U.UNPACK_SKIP_PIXELS,sr),ce.pixelStorei(U.UNPACK_SKIP_ROWS,oi),ce.pixelStorei(U.UNPACK_SKIP_IMAGES,fa),ve===0&&N.generateMipmaps===!0&&N.mipmapsAutoUpdate===!0&&U.generateMipmap(Le),ce.unbindTexture()},this.initRenderTarget=function(T){Be.get(T).__webglFramebuffer===void 0&&ke.setupRenderTarget(T)},this.initTexture=function(T){T.isCubeTexture?ke.setTextureCube(T,0):T.isData3DTexture?ke.setTexture3D(T,0):T.isDataArrayTexture||T.isCompressedArrayTexture?ke.setTexture2DArray(T,0):ke.setTexture2D(T,0),ce.unbindTexture()},this.resetState=function(){G=0,z=0,ee=null,ce.reset(),he.reset()},typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}get coordinateSystem(){return en}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(e){this._outputColorSpace=e;const t=this.getContext();t.drawingBufferColorSpace=lt._getDrawingBufferColorSpace(e),t.unpackColorSpace=lt._getUnpackColorSpace()}}const ad={type:"change"},uu={type:"start"},zf={type:"end"},Ga=new sa,od=new yn,LM=Math.cos(70*mf.DEG2RAD),Yt=new F,Si=2*Math.PI,_t={NONE:-1,ROTATE:0,DOLLY:1,PAN:2,TOUCH_ROTATE:3,TOUCH_PAN:4,TOUCH_DOLLY_PAN:5,TOUCH_DOLLY_ROTATE:6},dl=1e-6;class NM extends Fg{constructor(e,t=null){super(e,t),this.state=_t.NONE,this.target=new F,this.cursor=new F,this.minDistance=0,this.maxDistance=1/0,this.minZoom=0,this.maxZoom=1/0,this.minTargetRadius=0,this.maxTargetRadius=1/0,this.minPolarAngle=0,this.maxPolarAngle=Math.PI,this.minAzimuthAngle=-1/0,this.maxAzimuthAngle=1/0,this.enableDamping=!1,this.dampingFactor=.05,this.enableZoom=!0,this.zoomSpeed=1,this.enableRotate=!0,this.rotateSpeed=1,this.keyRotateSpeed=1,this.enablePan=!0,this.panSpeed=1,this.screenSpacePanning=!0,this.keyPanSpeed=7,this.zoomToCursor=!1,this.autoRotate=!1,this.autoRotateSpeed=2,this.keys={LEFT:"ArrowLeft",UP:"ArrowUp",RIGHT:"ArrowRight",BOTTOM:"ArrowDown"},this.mouseButtons={LEFT:Xr.ROTATE,MIDDLE:Xr.DOLLY,RIGHT:Xr.PAN},this.touches={ONE:kr.ROTATE,TWO:kr.DOLLY_PAN},this.target0=this.target.clone(),this.position0=this.object.position.clone(),this.zoom0=this.object.zoom,this._cursorStyle="auto",this._domElementKeyEvents=null,this._lastPosition=new F,this._lastQuaternion=new Zn,this._lastTargetPosition=new F,this._quat=new Zn().setFromUnitVectors(e.up,new F(0,1,0)),this._quatInverse=this._quat.clone().invert(),this._spherical=new Fh,this._sphericalDelta=new Fh,this._scale=1,this._panOffset=new F,this._rotateStart=new ze,this._rotateEnd=new ze,this._rotateDelta=new ze,this._panStart=new ze,this._panEnd=new ze,this._panDelta=new ze,this._dollyStart=new ze,this._dollyEnd=new ze,this._dollyDelta=new ze,this._dollyDirection=new F,this._mouse=new ze,this._performCursorZoom=!1,this._pointers=[],this._pointerPositions={},this._controlActive=!1,this._onPointerMove=UM.bind(this),this._onPointerDown=IM.bind(this),this._onPointerUp=OM.bind(this),this._onContextMenu=VM.bind(this),this._onMouseWheel=zM.bind(this),this._onKeyDown=kM.bind(this),this._onTouchStart=GM.bind(this),this._onTouchMove=HM.bind(this),this._onMouseDown=FM.bind(this),this._onMouseMove=BM.bind(this),this._interceptControlDown=WM.bind(this),this._interceptControlUp=XM.bind(this),this.domElement!==null&&this.connect(this.domElement),this.update()}set cursorStyle(e){this._cursorStyle=e,e==="grab"?this.domElement.style.cursor="grab":this.domElement.style.cursor="auto"}get cursorStyle(){return this._cursorStyle}connect(e){super.connect(e),this.domElement.addEventListener("pointerdown",this._onPointerDown),this.domElement.addEventListener("pointercancel",this._onPointerUp),this.domElement.addEventListener("contextmenu",this._onContextMenu),this.domElement.addEventListener("wheel",this._onMouseWheel,{passive:!1}),this.domElement.ownerDocument.addEventListener("keydown",this._interceptControlDown,{passive:!0,capture:!0}),this.domElement.style.touchAction="none"}disconnect(){this.state=_t.NONE,this.domElement.removeEventListener("pointerdown",this._onPointerDown),this.domElement.ownerDocument.removeEventListener("pointermove",this._onPointerMove),this.domElement.ownerDocument.removeEventListener("pointerup",this._onPointerUp),this.domElement.removeEventListener("pointercancel",this._onPointerUp),this.domElement.removeEventListener("wheel",this._onMouseWheel),this.domElement.removeEventListener("contextmenu",this._onContextMenu),this.stopListenToKeyEvents(),this.domElement.ownerDocument.removeEventListener("keydown",this._interceptControlDown,{capture:!0}),this.domElement.ownerDocument.removeEventListener("keyup",this._interceptControlUp,{capture:!0}),this._controlActive=!1,this._pointers.length=0,this._pointerPositions={},this.domElement.style.touchAction="",this.domElement.style.cursor="auto"}dispose(){this.disconnect()}getPolarAngle(){return this._spherical.phi}getAzimuthalAngle(){return this._spherical.theta}getDistance(){return this.object.position.distanceTo(this.target)}listenToKeyEvents(e){e.addEventListener("keydown",this._onKeyDown),this._domElementKeyEvents=e}stopListenToKeyEvents(){this._domElementKeyEvents!==null&&(this._domElementKeyEvents.removeEventListener("keydown",this._onKeyDown),this._domElementKeyEvents=null)}saveState(){this.target0.copy(this.target),this.position0.copy(this.object.position),this.zoom0=this.object.zoom}reset(){this.target.copy(this.target0),this.object.position.copy(this.position0),this.object.zoom=this.zoom0,this.object.updateProjectionMatrix(),this.dispatchEvent(ad),this.update(),this.state=_t.NONE}pan(e,t){this._pan(e,t),this.update()}dollyIn(e){this._dollyIn(e),this.update()}dollyOut(e){this._dollyOut(e),this.update()}rotateLeft(e){this._rotateLeft(e),this.update()}rotateUp(e){this._rotateUp(e),this.update()}update(e=null){const t=this.object.position;Yt.copy(t).sub(this.target),Yt.applyQuaternion(this._quat),this._spherical.setFromVector3(Yt),this.autoRotate&&this.state===_t.NONE&&this._rotateLeft(this._getAutoRotationAngle(e)),this.enableDamping?(this._spherical.theta+=this._sphericalDelta.theta*this.dampingFactor,this._spherical.phi+=this._sphericalDelta.phi*this.dampingFactor):(this._spherical.theta+=this._sphericalDelta.theta,this._spherical.phi+=this._sphericalDelta.phi);let i=this.minAzimuthAngle,n=this.maxAzimuthAngle;isFinite(i)&&isFinite(n)&&(i<-Math.PI?i+=Si:i>Math.PI&&(i-=Si),n<-Math.PI?n+=Si:n>Math.PI&&(n-=Si),i<=n?this._spherical.theta=Math.max(i,Math.min(n,this._spherical.theta)):this._spherical.theta=this._spherical.theta>(i+n)/2?Math.max(i,this._spherical.theta):Math.min(n,this._spherical.theta)),this._spherical.phi=Math.max(this.minPolarAngle,Math.min(this.maxPolarAngle,this._spherical.phi)),this._spherical.makeSafe(),this.enableDamping===!0?this.target.addScaledVector(this._panOffset,this.dampingFactor):this.target.add(this._panOffset),this.target.sub(this.cursor),this.target.clampLength(this.minTargetRadius,this.maxTargetRadius),this.target.add(this.cursor);let s=!1;if(this.zoomToCursor&&this._performCursorZoom||this.object.isOrthographicCamera)this._spherical.radius=this._clampDistance(this._spherical.radius);else{const a=this._spherical.radius;this._spherical.radius=this._clampDistance(this._spherical.radius*this._scale),s=a!=this._spherical.radius}if(Yt.setFromSpherical(this._spherical),Yt.applyQuaternion(this._quatInverse),t.copy(this.target).add(Yt),this.object.lookAt(this.target),this.enableDamping===!0?(this._sphericalDelta.theta*=1-this.dampingFactor,this._sphericalDelta.phi*=1-this.dampingFactor,this._panOffset.multiplyScalar(1-this.dampingFactor)):(this._sphericalDelta.set(0,0,0),this._panOffset.set(0,0,0)),this.zoomToCursor&&this._performCursorZoom){let a=null;if(this.object.isPerspectiveCamera){const o=Yt.length();a=this._clampDistance(o*this._scale);const l=o-a;this.object.position.addScaledVector(this._dollyDirection,l),this.object.updateMatrixWorld(),s=!!l}else if(this.object.isOrthographicCamera){const o=new F(this._mouse.x,this._mouse.y,0);o.unproject(this.object);const l=this.object.zoom;this.object.zoom=Math.max(this.minZoom,Math.min(this.maxZoom,this.object.zoom/this._scale)),this.object.updateProjectionMatrix(),s=l!==this.object.zoom;const c=new F(this._mouse.x,this._mouse.y,0);c.unproject(this.object),this.object.position.sub(c).add(o),this.object.updateMatrixWorld(),a=Yt.length()}else console.warn("WARNING: OrbitControls.js encountered an unknown camera type - zoom to cursor disabled."),this.zoomToCursor=!1;a!==null&&(this.screenSpacePanning?this.target.set(0,0,-1).transformDirection(this.object.matrix).multiplyScalar(a).add(this.object.position):(Ga.origin.copy(this.object.position),Ga.direction.set(0,0,-1).transformDirection(this.object.matrix),Math.abs(this.object.up.dot(Ga.direction))<LM?this.object.lookAt(this.target):(od.setFromNormalAndCoplanarPoint(this.object.up,this.target),Ga.intersectPlane(od,this.target))))}else if(this.object.isOrthographicCamera){const a=this.object.zoom;this.object.zoom=Math.max(this.minZoom,Math.min(this.maxZoom,this.object.zoom/this._scale)),a!==this.object.zoom&&(this.object.updateProjectionMatrix(),s=!0)}return this._scale=1,this._performCursorZoom=!1,s||this._lastPosition.distanceToSquared(this.object.position)>dl||8*(1-this._lastQuaternion.dot(this.object.quaternion))>dl||this._lastTargetPosition.distanceToSquared(this.target)>dl?(this.dispatchEvent(ad),this._lastPosition.copy(this.object.position),this._lastQuaternion.copy(this.object.quaternion),this._lastTargetPosition.copy(this.target),!0):!1}_getAutoRotationAngle(e){return e!==null?Si/60*this.autoRotateSpeed*e:Si/60/60*this.autoRotateSpeed}_getZoomScale(e){const t=Math.abs(e*.01);return Math.pow(.95,this.zoomSpeed*t)}_rotateLeft(e){this._sphericalDelta.theta-=e}_rotateUp(e){this._sphericalDelta.phi-=e}_panLeft(e,t){Yt.setFromMatrixColumn(t,0),Yt.multiplyScalar(-e),this._panOffset.add(Yt)}_panUp(e,t){this.screenSpacePanning===!0?Yt.setFromMatrixColumn(t,1):(Yt.setFromMatrixColumn(t,0),Yt.crossVectors(this.object.up,Yt)),Yt.multiplyScalar(e),this._panOffset.add(Yt)}_pan(e,t){const i=this.domElement;if(this.object.isPerspectiveCamera){const n=this.object.position;Yt.copy(n).sub(this.target);let s=Yt.length();s*=Math.tan(this.object.fov/2*Math.PI/180),this._panLeft(2*e*s/i.clientHeight,this.object.matrix),this._panUp(2*t*s/i.clientHeight,this.object.matrix)}else this.object.isOrthographicCamera?(this._panLeft(e*(this.object.right-this.object.left)/this.object.zoom/i.clientWidth,this.object.matrix),this._panUp(t*(this.object.top-this.object.bottom)/this.object.zoom/i.clientHeight,this.object.matrix)):(console.warn("WARNING: OrbitControls.js encountered an unknown camera type - pan disabled."),this.enablePan=!1)}_dollyOut(e){this.object.isPerspectiveCamera||this.object.isOrthographicCamera?this._scale/=e:(console.warn("WARNING: OrbitControls.js encountered an unknown camera type - dolly/zoom disabled."),this.enableZoom=!1)}_dollyIn(e){this.object.isPerspectiveCamera||this.object.isOrthographicCamera?this._scale*=e:(console.warn("WARNING: OrbitControls.js encountered an unknown camera type - dolly/zoom disabled."),this.enableZoom=!1)}_updateZoomParameters(e,t){if(!this.zoomToCursor)return;this._performCursorZoom=!0;const i=this.domElement.getBoundingClientRect(),n=e-i.left,s=t-i.top,a=i.width,o=i.height;this._mouse.x=n/a*2-1,this._mouse.y=-(s/o)*2+1,this._dollyDirection.set(this._mouse.x,this._mouse.y,1).unproject(this.object).sub(this.object.position).normalize()}_clampDistance(e){return Math.max(this.minDistance,Math.min(this.maxDistance,e))}_handleMouseDownRotate(e){this._rotateStart.set(e.clientX,e.clientY)}_handleMouseDownDolly(e){this._updateZoomParameters(e.clientX,e.clientY),this._dollyStart.set(e.clientX,e.clientY)}_handleMouseDownPan(e){this._panStart.set(e.clientX,e.clientY)}_handleMouseMoveRotate(e){this._rotateEnd.set(e.clientX,e.clientY),this._rotateDelta.subVectors(this._rotateEnd,this._rotateStart).multiplyScalar(this.rotateSpeed);const t=this.domElement;this._rotateLeft(Si*this._rotateDelta.x/t.clientHeight),this._rotateUp(Si*this._rotateDelta.y/t.clientHeight),this._rotateStart.copy(this._rotateEnd),this.update()}_handleMouseMoveDolly(e){this._dollyEnd.set(e.clientX,e.clientY),this._dollyDelta.subVectors(this._dollyEnd,this._dollyStart),this._dollyDelta.y>0?this._dollyOut(this._getZoomScale(this._dollyDelta.y)):this._dollyDelta.y<0&&this._dollyIn(this._getZoomScale(this._dollyDelta.y)),this._dollyStart.copy(this._dollyEnd),this.zoomToCursor&&(this._performCursorZoom=!0,this._dollyDirection.set(this._mouse.x,this._mouse.y,1).unproject(this.object).sub(this.object.position).normalize()),this.update()}_handleMouseMovePan(e){this._panEnd.set(e.clientX,e.clientY),this._panDelta.subVectors(this._panEnd,this._panStart).multiplyScalar(this.panSpeed),this._pan(this._panDelta.x,this._panDelta.y),this._panStart.copy(this._panEnd),this.update()}_handleMouseWheel(e){this._updateZoomParameters(e.clientX,e.clientY),e.deltaY<0?this._dollyIn(this._getZoomScale(e.deltaY)):e.deltaY>0&&this._dollyOut(this._getZoomScale(e.deltaY)),this.update()}_handleKeyDown(e){let t=!1;switch(e.code){case this.keys.UP:e.ctrlKey||e.metaKey||e.shiftKey?this.enableRotate&&this._rotateUp(Si*this.keyRotateSpeed/this.domElement.clientHeight):this.enablePan&&this._pan(0,this.keyPanSpeed),t=!0;break;case this.keys.BOTTOM:e.ctrlKey||e.metaKey||e.shiftKey?this.enableRotate&&this._rotateUp(-Si*this.keyRotateSpeed/this.domElement.clientHeight):this.enablePan&&this._pan(0,-this.keyPanSpeed),t=!0;break;case this.keys.LEFT:e.ctrlKey||e.metaKey||e.shiftKey?this.enableRotate&&this._rotateLeft(Si*this.keyRotateSpeed/this.domElement.clientHeight):this.enablePan&&this._pan(this.keyPanSpeed,0),t=!0;break;case this.keys.RIGHT:e.ctrlKey||e.metaKey||e.shiftKey?this.enableRotate&&this._rotateLeft(-Si*this.keyRotateSpeed/this.domElement.clientHeight):this.enablePan&&this._pan(-this.keyPanSpeed,0),t=!0;break}t&&(e.preventDefault(),this.update())}_handleTouchStartRotate(e){if(this._pointers.length===1)this._rotateStart.set(e.pageX,e.pageY);else{const t=this._getSecondPointerPosition(e),i=.5*(e.pageX+t.x),n=.5*(e.pageY+t.y);this._rotateStart.set(i,n)}}_handleTouchStartPan(e){if(this._pointers.length===1)this._panStart.set(e.pageX,e.pageY);else{const t=this._getSecondPointerPosition(e),i=.5*(e.pageX+t.x),n=.5*(e.pageY+t.y);this._panStart.set(i,n)}}_handleTouchStartDolly(e){const t=this._getSecondPointerPosition(e),i=e.pageX-t.x,n=e.pageY-t.y,s=Math.sqrt(i*i+n*n);this._dollyStart.set(0,s)}_handleTouchStartDollyPan(e){this.enableZoom&&this._handleTouchStartDolly(e),this.enablePan&&this._handleTouchStartPan(e)}_handleTouchStartDollyRotate(e){this.enableZoom&&this._handleTouchStartDolly(e),this.enableRotate&&this._handleTouchStartRotate(e)}_handleTouchMoveRotate(e){if(this._pointers.length==1)this._rotateEnd.set(e.pageX,e.pageY);else{const i=this._getSecondPointerPosition(e),n=.5*(e.pageX+i.x),s=.5*(e.pageY+i.y);this._rotateEnd.set(n,s)}this._rotateDelta.subVectors(this._rotateEnd,this._rotateStart).multiplyScalar(this.rotateSpeed);const t=this.domElement;this._rotateLeft(Si*this._rotateDelta.x/t.clientHeight),this._rotateUp(Si*this._rotateDelta.y/t.clientHeight),this._rotateStart.copy(this._rotateEnd)}_handleTouchMovePan(e){if(this._pointers.length===1)this._panEnd.set(e.pageX,e.pageY);else{const t=this._getSecondPointerPosition(e),i=.5*(e.pageX+t.x),n=.5*(e.pageY+t.y);this._panEnd.set(i,n)}this._panDelta.subVectors(this._panEnd,this._panStart).multiplyScalar(this.panSpeed),this._pan(this._panDelta.x,this._panDelta.y),this._panStart.copy(this._panEnd)}_handleTouchMoveDolly(e){const t=this._getSecondPointerPosition(e),i=e.pageX-t.x,n=e.pageY-t.y,s=Math.sqrt(i*i+n*n);this._dollyEnd.set(0,s),this._dollyDelta.set(0,Math.pow(this._dollyEnd.y/this._dollyStart.y,this.zoomSpeed)),this._dollyOut(this._dollyDelta.y),this._dollyStart.copy(this._dollyEnd);const a=(e.pageX+t.x)*.5,o=(e.pageY+t.y)*.5;this._updateZoomParameters(a,o)}_handleTouchMoveDollyPan(e){this.enableZoom&&this._handleTouchMoveDolly(e),this.enablePan&&this._handleTouchMovePan(e)}_handleTouchMoveDollyRotate(e){this.enableZoom&&this._handleTouchMoveDolly(e),this.enableRotate&&this._handleTouchMoveRotate(e)}_addPointer(e){this._pointers.push(e.pointerId)}_removePointer(e){delete this._pointerPositions[e.pointerId];for(let t=0;t<this._pointers.length;t++)if(this._pointers[t]==e.pointerId){this._pointers.splice(t,1);return}}_isTrackingPointer(e){for(let t=0;t<this._pointers.length;t++)if(this._pointers[t]==e.pointerId)return!0;return!1}_trackPointer(e){let t=this._pointerPositions[e.pointerId];t===void 0&&(t=new ze,this._pointerPositions[e.pointerId]=t),t.set(e.pageX,e.pageY)}_getSecondPointerPosition(e){const t=e.pointerId===this._pointers[0]?this._pointers[1]:this._pointers[0];return this._pointerPositions[t]}_customWheelEvent(e){const t=e.deltaMode,i={clientX:e.clientX,clientY:e.clientY,deltaY:e.deltaY};switch(t){case 1:i.deltaY*=16;break;case 2:i.deltaY*=100;break}return e.ctrlKey&&!this._controlActive&&(i.deltaY*=10),i}}function IM(r){this.enabled!==!1&&(this._pointers.length===0&&(this.domElement.setPointerCapture(r.pointerId),this.domElement.ownerDocument.addEventListener("pointermove",this._onPointerMove),this.domElement.ownerDocument.addEventListener("pointerup",this._onPointerUp)),!this._isTrackingPointer(r)&&(this._addPointer(r),r.pointerType==="touch"?this._onTouchStart(r):this._onMouseDown(r),this._cursorStyle==="grab"&&(this.domElement.style.cursor="grabbing")))}function UM(r){this.enabled!==!1&&(r.pointerType==="touch"?this._onTouchMove(r):this._onMouseMove(r))}function OM(r){switch(this._removePointer(r),this._pointers.length){case 0:this.domElement.releasePointerCapture(r.pointerId),this.domElement.ownerDocument.removeEventListener("pointermove",this._onPointerMove),this.domElement.ownerDocument.removeEventListener("pointerup",this._onPointerUp),this.dispatchEvent(zf),this.state=_t.NONE,this._cursorStyle==="grab"&&(this.domElement.style.cursor="grab");break;case 1:const e=this._pointers[0],t=this._pointerPositions[e];this._onTouchStart({pointerId:e,pageX:t.x,pageY:t.y});break}}function FM(r){let e;switch(r.button){case 0:e=this.mouseButtons.LEFT;break;case 1:e=this.mouseButtons.MIDDLE;break;case 2:e=this.mouseButtons.RIGHT;break;default:e=-1}switch(e){case Xr.DOLLY:if(this.enableZoom===!1)return;this._handleMouseDownDolly(r),this.state=_t.DOLLY;break;case Xr.ROTATE:if(r.ctrlKey||r.metaKey||r.shiftKey){if(this.enablePan===!1)return;this._handleMouseDownPan(r),this.state=_t.PAN}else{if(this.enableRotate===!1)return;this._handleMouseDownRotate(r),this.state=_t.ROTATE}break;case Xr.PAN:if(r.ctrlKey||r.metaKey||r.shiftKey){if(this.enableRotate===!1)return;this._handleMouseDownRotate(r),this.state=_t.ROTATE}else{if(this.enablePan===!1)return;this._handleMouseDownPan(r),this.state=_t.PAN}break;default:this.state=_t.NONE}this.state!==_t.NONE&&this.dispatchEvent(uu)}function BM(r){switch(this.state){case _t.ROTATE:if(this.enableRotate===!1)return;this._handleMouseMoveRotate(r);break;case _t.DOLLY:if(this.enableZoom===!1)return;this._handleMouseMoveDolly(r);break;case _t.PAN:if(this.enablePan===!1)return;this._handleMouseMovePan(r);break}}function zM(r){this.enabled===!1||this.enableZoom===!1||this.state!==_t.NONE||(r.preventDefault(),this.dispatchEvent(uu),this._handleMouseWheel(this._customWheelEvent(r)),this.dispatchEvent(zf))}function kM(r){this.enabled!==!1&&this._handleKeyDown(r)}function GM(r){switch(this._trackPointer(r),this._pointers.length){case 1:switch(this.touches.ONE){case kr.ROTATE:if(this.enableRotate===!1){this.state=_t.NONE;break}this._handleTouchStartRotate(r),this.state=_t.TOUCH_ROTATE;break;case kr.PAN:if(this.enablePan===!1){this.state=_t.NONE;break}this._handleTouchStartPan(r),this.state=_t.TOUCH_PAN;break;default:this.state=_t.NONE}break;case 2:switch(this.touches.TWO){case kr.DOLLY_PAN:if(this.enableZoom===!1&&this.enablePan===!1)return;this._handleTouchStartDollyPan(r),this.state=_t.TOUCH_DOLLY_PAN;break;case kr.DOLLY_ROTATE:if(this.enableZoom===!1&&this.enableRotate===!1)return;this._handleTouchStartDollyRotate(r),this.state=_t.TOUCH_DOLLY_ROTATE;break;default:this.state=_t.NONE}break;default:this.state=_t.NONE}this.state!==_t.NONE&&this.dispatchEvent(uu)}function HM(r){switch(this._trackPointer(r),this.state){case _t.TOUCH_ROTATE:if(this.enableRotate===!1)return;this._handleTouchMoveRotate(r),this.update();break;case _t.TOUCH_PAN:if(this.enablePan===!1)return;this._handleTouchMovePan(r),this.update();break;case _t.TOUCH_DOLLY_PAN:if(this.enableZoom===!1&&this.enablePan===!1)return;this._handleTouchMoveDollyPan(r),this.update();break;case _t.TOUCH_DOLLY_ROTATE:if(this.enableZoom===!1&&this.enableRotate===!1)return;this._handleTouchMoveDollyRotate(r),this.update();break;default:this.state=_t.NONE}}function VM(r){this.enabled!==!1&&r.preventDefault()}function WM(r){r.key==="Control"&&(this._controlActive=!0,this.domElement.ownerDocument.addEventListener("keyup",this._interceptControlUp,{passive:!0,capture:!0}))}function XM(r){r.key==="Control"&&(this._controlActive=!1,this.domElement.ownerDocument.removeEventListener("keyup",this._interceptControlUp,{passive:!0,capture:!0}))}const ja={name:"CopyShader",uniforms:{tDiffuse:{value:null},opacity:{value:1}},vertexShader:`

		varying vec2 vUv;

		void main() {

			vUv = uv;
			gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );

		}`,fragmentShader:`

		uniform float opacity;

		uniform sampler2D tDiffuse;

		varying vec2 vUv;

		void main() {

			vec4 texel = texture2D( tDiffuse, vUv );
			gl_FragColor = opacity * texel;


		}`};class fs{constructor(){this.isPass=!0,this.enabled=!0,this.needsSwap=!0,this.clear=!1,this.renderToScreen=!1}setSize(){}render(){console.error("THREE.Pass: .render() must be implemented in derived pass.")}dispose(){}}const qM=new wf(-1,1,1,-1,0,1);class YM extends Bt{constructor(){super(),this.setAttribute("position",new kt([-1,3,0,-1,-1,0,3,-1,0],3)),this.setAttribute("uv",new kt([0,2,0,0,2,0],2))}}const KM=new YM;class hu{constructor(e){this._mesh=new Lt(KM,e)}dispose(){this._mesh.geometry.dispose()}render(e){e.render(this._mesh,qM)}get material(){return this._mesh.material}set material(e){this._mesh.material=e}}class ZM extends fs{constructor(e,t="tDiffuse"){super(),this.textureID=t,this.uniforms=null,this.material=null,e instanceof xt?(this.uniforms=e.uniforms,this.material=e):e&&(this.uniforms=Ys.clone(e.uniforms),this.material=new xt({name:e.name!==void 0?e.name:"unspecified",defines:Object.assign({},e.defines),uniforms:this.uniforms,vertexShader:e.vertexShader,fragmentShader:e.fragmentShader})),this._fsQuad=new hu(this.material)}render(e,t,i){this.uniforms[this.textureID]&&(this.uniforms[this.textureID].value=i.texture),this._fsQuad.material=this.material,this.renderToScreen?(e.setRenderTarget(null),this._fsQuad.render(e)):(e.setRenderTarget(t),this.clear&&e.clear(e.autoClearColor,e.autoClearDepth,e.autoClearStencil),this._fsQuad.render(e))}dispose(){this.material.dispose(),this._fsQuad.dispose()}}class ld extends fs{constructor(e,t){super(),this.scene=e,this.camera=t,this.clear=!0,this.needsSwap=!1,this.inverse=!1}render(e,t,i){const n=e.getContext(),s=e.state;s.buffers.color.setMask(!1),s.buffers.depth.setMask(!1),s.buffers.color.setLocked(!0),s.buffers.depth.setLocked(!0);let a,o;this.inverse?(a=0,o=1):(a=1,o=0),s.buffers.stencil.setTest(!0),s.buffers.stencil.setOp(n.REPLACE,n.REPLACE,n.REPLACE),s.buffers.stencil.setFunc(n.ALWAYS,a,4294967295),s.buffers.stencil.setClear(o),s.buffers.stencil.setLocked(!0),e.setRenderTarget(i),this.clear&&e.clear(),e.render(this.scene,this.camera),e.setRenderTarget(t),this.clear&&e.clear(),e.render(this.scene,this.camera),s.buffers.color.setLocked(!1),s.buffers.depth.setLocked(!1),s.buffers.color.setMask(!0),s.buffers.depth.setMask(!0),s.buffers.stencil.setLocked(!1),s.buffers.stencil.setFunc(n.EQUAL,1,4294967295),s.buffers.stencil.setOp(n.KEEP,n.KEEP,n.KEEP),s.buffers.stencil.setLocked(!0)}}class JM extends fs{constructor(){super(),this.needsSwap=!1}render(e){e.state.buffers.stencil.setLocked(!1),e.state.buffers.stencil.setTest(!1)}}class QM{constructor(e,t){if(this.renderer=e,this._pixelRatio=e.getPixelRatio(),t===void 0){const i=e.getSize(new ze);this._width=i.width,this._height=i.height,t=new xi(this._width*this._pixelRatio,this._height*this._pixelRatio,{type:vi}),t.texture.name="EffectComposer.rt1"}else this._width=t.width,this._height=t.height;this.renderTarget1=t,this.renderTarget2=t.clone(),this.renderTarget2.texture.name="EffectComposer.rt2",this.writeBuffer=this.renderTarget1,this.readBuffer=this.renderTarget2,this.renderToScreen=!0,this.passes=[],this.copyPass=new ZM(ja),this.copyPass.material.blending=mr,this.timer=new Ng}swapBuffers(){const e=this.readBuffer;this.readBuffer=this.writeBuffer,this.writeBuffer=e}addPass(e){this.passes.push(e),e.setSize(this._width*this._pixelRatio,this._height*this._pixelRatio)}insertPass(e,t){this.passes.splice(t,0,e),e.setSize(this._width*this._pixelRatio,this._height*this._pixelRatio)}removePass(e){const t=this.passes.indexOf(e);t!==-1&&this.passes.splice(t,1)}isLastEnabledPass(e){for(let t=e+1;t<this.passes.length;t++)if(this.passes[t].enabled)return!1;return!0}render(e){this.timer.update(),e===void 0&&(e=this.timer.getDelta());const t=this.renderer.getRenderTarget();let i=!1;for(let n=0,s=this.passes.length;n<s;n++){const a=this.passes[n];if(a.enabled!==!1){if(a.renderToScreen=this.renderToScreen&&this.isLastEnabledPass(n),a.render(this.renderer,this.writeBuffer,this.readBuffer,e,i),a.needsSwap){if(i){const o=this.renderer.getContext(),l=this.renderer.state.buffers.stencil;l.setFunc(o.NOTEQUAL,1,4294967295),this.copyPass.render(this.renderer,this.writeBuffer,this.readBuffer,e),l.setFunc(o.EQUAL,1,4294967295)}this.swapBuffers()}ld!==void 0&&(a instanceof ld?i=!0:a instanceof JM&&(i=!1))}}this.renderer.setRenderTarget(t)}reset(e){if(e===void 0){const t=this.renderer.getSize(new ze);this._pixelRatio=this.renderer.getPixelRatio(),this._width=t.width,this._height=t.height,e=this.renderTarget1.clone(),e.setSize(this._width*this._pixelRatio,this._height*this._pixelRatio)}this.renderTarget1.dispose(),this.renderTarget2.dispose(),this.renderTarget1=e,this.renderTarget2=e.clone(),this.writeBuffer=this.renderTarget1,this.readBuffer=this.renderTarget2}setSize(e,t){this._width=e,this._height=t;const i=this._width*this._pixelRatio,n=this._height*this._pixelRatio;this.renderTarget1.setSize(i,n),this.renderTarget2.setSize(i,n);for(let s=0;s<this.passes.length;s++)this.passes[s].setSize(i,n)}setPixelRatio(e){this._pixelRatio=e,this.setSize(this._width,this._height)}dispose(){this.renderTarget1.dispose(),this.renderTarget2.dispose(),this.copyPass.dispose()}}class $M extends fs{constructor(e,t,i=null,n=null,s=null){super(),this.scene=e,this.camera=t,this.overrideMaterial=i,this.clearColor=n,this.clearAlpha=s,this.clear=!0,this.clearDepth=!1,this.needsSwap=!1,this.isRenderPass=!0,this._oldClearColor=new Ve}render(e,t,i){const n=e.autoClear;e.autoClear=!1;let s,a;this.overrideMaterial!==null&&(a=this.scene.overrideMaterial,this.scene.overrideMaterial=this.overrideMaterial),this.clearColor!==null&&(e.getClearColor(this._oldClearColor),e.setClearColor(this.clearColor,e.getClearAlpha())),this.clearAlpha!==null&&(s=e.getClearAlpha(),e.setClearAlpha(this.clearAlpha)),this.clearDepth==!0&&e.clearDepth(),e.setRenderTarget(this.renderToScreen?null:i),this.clear===!0&&e.clear(e.autoClearColor,e.autoClearDepth,e.autoClearStencil),e.render(this.scene,this.camera),this.clearColor!==null&&e.setClearColor(this._oldClearColor),this.clearAlpha!==null&&e.setClearAlpha(s),this.overrideMaterial!==null&&(this.scene.overrideMaterial=a),e.autoClear=n}}const jM={uniforms:{tDiffuse:{value:null},luminosityThreshold:{value:1},smoothWidth:{value:1},defaultColor:{value:new Ve(0)},defaultOpacity:{value:0}},vertexShader:`

		varying vec2 vUv;

		void main() {

			vUv = uv;

			gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );

		}`,fragmentShader:`

		uniform sampler2D tDiffuse;
		uniform vec3 defaultColor;
		uniform float defaultOpacity;
		uniform float luminosityThreshold;
		uniform float smoothWidth;

		varying vec2 vUv;

		void main() {

			vec4 texel = texture2D( tDiffuse, vUv );

			float v = luminance( texel.xyz );

			vec4 outputColor = vec4( defaultColor.rgb, defaultOpacity );

			float alpha = smoothstep( luminosityThreshold, luminosityThreshold + smoothWidth, v );

			gl_FragColor = mix( outputColor, texel, alpha );

		}`};class is extends fs{constructor(e,t=1,i,n){super(),this.strength=t,this.radius=i,this.threshold=n,this.resolution=e!==void 0?new ze(e.x,e.y):new ze(256,256),this.clearColor=new Ve(0,0,0),this.needsSwap=!1,this.renderTargetsHorizontal=[],this.renderTargetsVertical=[],this.nMips=5;let s=Math.round(this.resolution.x/2),a=Math.round(this.resolution.y/2);this.renderTargetBright=new xi(s,a,{type:vi,depthBuffer:!1}),this.renderTargetBright.texture.name="UnrealBloomPass.bright",this.renderTargetBright.texture.generateMipmaps=!1;for(let u=0;u<this.nMips;u++){const d=new xi(s,a,{type:vi,depthBuffer:!1});d.texture.name="UnrealBloomPass.h"+u,d.texture.generateMipmaps=!1,this.renderTargetsHorizontal.push(d);const h=new xi(s,a,{type:vi,depthBuffer:!1});h.texture.name="UnrealBloomPass.v"+u,h.texture.generateMipmaps=!1,this.renderTargetsVertical.push(h),s=Math.round(s/2),a=Math.round(a/2)}const o=jM;this.highPassUniforms=Ys.clone(o.uniforms),this.highPassUniforms.luminosityThreshold.value=n,this.highPassUniforms.smoothWidth.value=.01,this.materialHighPassFilter=new xt({uniforms:this.highPassUniforms,vertexShader:o.vertexShader,fragmentShader:o.fragmentShader}),this.separableBlurMaterials=[];const l=[6,10,14,18,22];s=Math.round(this.resolution.x/2),a=Math.round(this.resolution.y/2);for(let u=0;u<this.nMips;u++)this.separableBlurMaterials.push(this._getSeparableBlurMaterial(l[u])),this.separableBlurMaterials[u].uniforms.invSize.value=new ze(1/s,1/a),s=Math.round(s/2),a=Math.round(a/2);this.compositeMaterial=this._getCompositeMaterial(this.nMips),this.compositeMaterial.uniforms.blurTexture1.value=this.renderTargetsVertical[0].texture,this.compositeMaterial.uniforms.blurTexture2.value=this.renderTargetsVertical[1].texture,this.compositeMaterial.uniforms.blurTexture3.value=this.renderTargetsVertical[2].texture,this.compositeMaterial.uniforms.blurTexture4.value=this.renderTargetsVertical[3].texture,this.compositeMaterial.uniforms.blurTexture5.value=this.renderTargetsVertical[4].texture,this.compositeMaterial.uniforms.bloomStrength.value=t,this.compositeMaterial.uniforms.bloomRadius.value=.1;const c=[1,.8,.6,.4,.2];this.compositeMaterial.uniforms.bloomFactors.value=c,this.bloomTintColors=[new F(1,1,1),new F(1,1,1),new F(1,1,1),new F(1,1,1),new F(1,1,1)],this.compositeMaterial.uniforms.bloomTintColors.value=this.bloomTintColors,this.copyUniforms=Ys.clone(ja.uniforms),this.blendMaterial=new xt({uniforms:this.copyUniforms,vertexShader:ja.vertexShader,fragmentShader:ja.fragmentShader,premultipliedAlpha:!0,blending:Gi,depthTest:!1,depthWrite:!1,transparent:!0}),this._oldClearColor=new Ve,this._oldClearAlpha=1,this._basic=new su,this._fsQuad=new hu(null)}dispose(){for(let e=0;e<this.renderTargetsHorizontal.length;e++)this.renderTargetsHorizontal[e].dispose();for(let e=0;e<this.renderTargetsVertical.length;e++)this.renderTargetsVertical[e].dispose();this.renderTargetBright.dispose();for(let e=0;e<this.separableBlurMaterials.length;e++)this.separableBlurMaterials[e].dispose();this.compositeMaterial.dispose(),this.blendMaterial.dispose(),this._basic.dispose(),this._fsQuad.dispose()}setSize(e,t){let i=Math.round(e/2),n=Math.round(t/2);this.renderTargetBright.setSize(i,n);for(let s=0;s<this.nMips;s++)this.renderTargetsHorizontal[s].setSize(i,n),this.renderTargetsVertical[s].setSize(i,n),this.separableBlurMaterials[s].uniforms.invSize.value=new ze(1/i,1/n),i=Math.round(i/2),n=Math.round(n/2)}render(e,t,i,n,s){e.getClearColor(this._oldClearColor),this._oldClearAlpha=e.getClearAlpha();const a=e.autoClear;e.autoClear=!1,e.setClearColor(this.clearColor,0),s&&e.state.buffers.stencil.setTest(!1),this.renderToScreen&&(this._fsQuad.material=this._basic,this._basic.map=i.texture,e.setRenderTarget(null),e.clear(),this._fsQuad.render(e)),this.highPassUniforms.tDiffuse.value=i.texture,this.highPassUniforms.luminosityThreshold.value=this.threshold,this._fsQuad.material=this.materialHighPassFilter,e.setRenderTarget(this.renderTargetBright),e.clear(),this._fsQuad.render(e);let o=this.renderTargetBright;for(let l=0;l<this.nMips;l++)this._fsQuad.material=this.separableBlurMaterials[l],this.separableBlurMaterials[l].uniforms.colorTexture.value=o.texture,this.separableBlurMaterials[l].uniforms.direction.value=is.BlurDirectionX,e.setRenderTarget(this.renderTargetsHorizontal[l]),e.clear(),this._fsQuad.render(e),this.separableBlurMaterials[l].uniforms.colorTexture.value=this.renderTargetsHorizontal[l].texture,this.separableBlurMaterials[l].uniforms.direction.value=is.BlurDirectionY,e.setRenderTarget(this.renderTargetsVertical[l]),e.clear(),this._fsQuad.render(e),o=this.renderTargetsVertical[l];this._fsQuad.material=this.compositeMaterial,this.compositeMaterial.uniforms.bloomStrength.value=this.strength,this.compositeMaterial.uniforms.bloomRadius.value=this.radius,this.compositeMaterial.uniforms.bloomTintColors.value=this.bloomTintColors,e.setRenderTarget(this.renderTargetsHorizontal[0]),e.clear(),this._fsQuad.render(e),this._fsQuad.material=this.blendMaterial,this.copyUniforms.tDiffuse.value=this.renderTargetsHorizontal[0].texture,s&&e.state.buffers.stencil.setTest(!0),this.renderToScreen?(e.setRenderTarget(null),this._fsQuad.render(e)):(e.setRenderTarget(i),this._fsQuad.render(e)),e.setClearColor(this._oldClearColor,this._oldClearAlpha),e.autoClear=a}_getSeparableBlurMaterial(e){const t=[],i=e/3;for(let a=0;a<e;a++)t.push(.39894*Math.exp(-.5*a*a/(i*i))/i);const n=[],s=[];for(let a=1;a<e;a+=2){const o=t[a],l=a+1<e?t[a+1]:0,c=o+l;n.push((a*o+(a+1)*l)/c),s.push(c)}return new xt({defines:{KERNEL_PAIRS:n.length},uniforms:{colorTexture:{value:null},invSize:{value:new ze(.5,.5)},direction:{value:new ze(.5,.5)},centerWeight:{value:t[0]},gaussianOffsets:{value:n},gaussianWeights:{value:s}},vertexShader:`

				varying vec2 vUv;

				void main() {

					vUv = uv;
					gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );

				}`,fragmentShader:`

				#include <common>

				varying vec2 vUv;

				uniform sampler2D colorTexture;
				uniform vec2 invSize;
				uniform vec2 direction;
				uniform float centerWeight;
				uniform float gaussianOffsets[KERNEL_PAIRS];
				uniform float gaussianWeights[KERNEL_PAIRS];

				void main() {

					vec3 diffuseSum = texture2D( colorTexture, vUv ).rgb * centerWeight;

					for ( int i = 0; i < KERNEL_PAIRS; i ++ ) {

						vec2 uvOffset = direction * invSize * gaussianOffsets[ i ];
						vec3 sample1 = texture2D( colorTexture, vUv + uvOffset ).rgb;
						vec3 sample2 = texture2D( colorTexture, vUv - uvOffset ).rgb;
						diffuseSum += ( sample1 + sample2 ) * gaussianWeights[ i ];

					}

					gl_FragColor = vec4( diffuseSum, 1.0 );

				}`})}_getCompositeMaterial(e){return new xt({defines:{NUM_MIPS:e},uniforms:{blurTexture1:{value:null},blurTexture2:{value:null},blurTexture3:{value:null},blurTexture4:{value:null},blurTexture5:{value:null},bloomStrength:{value:1},bloomFactors:{value:null},bloomTintColors:{value:null},bloomRadius:{value:0}},vertexShader:`

				varying vec2 vUv;

				void main() {

					vUv = uv;
					gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );

				}`,fragmentShader:`

				varying vec2 vUv;

				uniform sampler2D blurTexture1;
				uniform sampler2D blurTexture2;
				uniform sampler2D blurTexture3;
				uniform sampler2D blurTexture4;
				uniform sampler2D blurTexture5;
				uniform float bloomStrength;
				uniform float bloomRadius;
				uniform float bloomFactors[NUM_MIPS];
				uniform vec3 bloomTintColors[NUM_MIPS];

				float lerpBloomFactor( const in float factor ) {

					float mirrorFactor = 1.2 - factor;
					return mix( factor, mirrorFactor, bloomRadius );

				}

				void main() {

					// 3.0 for backwards compatibility with previous alpha-based intensity
					vec3 bloom = 3.0 * bloomStrength * (
						lerpBloomFactor( bloomFactors[ 0 ] ) * bloomTintColors[ 0 ] * texture2D( blurTexture1, vUv ).rgb +
						lerpBloomFactor( bloomFactors[ 1 ] ) * bloomTintColors[ 1 ] * texture2D( blurTexture2, vUv ).rgb +
						lerpBloomFactor( bloomFactors[ 2 ] ) * bloomTintColors[ 2 ] * texture2D( blurTexture3, vUv ).rgb +
						lerpBloomFactor( bloomFactors[ 3 ] ) * bloomTintColors[ 3 ] * texture2D( blurTexture4, vUv ).rgb +
						lerpBloomFactor( bloomFactors[ 4 ] ) * bloomTintColors[ 4 ] * texture2D( blurTexture5, vUv ).rgb
					);

					float bloomAlpha = max( bloom.r, max( bloom.g, bloom.b ) );
					gl_FragColor = vec4( bloom, bloomAlpha );

				}`})}}is.BlurDirectionX=new ze(1,0);is.BlurDirectionY=new ze(0,1);const Ha={name:"OutputShader",uniforms:{tDiffuse:{value:null},toneMappingExposure:{value:1}},vertexShader:`
		precision highp float;

		uniform mat4 modelViewMatrix;
		uniform mat4 projectionMatrix;

		attribute vec3 position;
		attribute vec2 uv;

		varying vec2 vUv;

		void main() {

			vUv = uv;
			gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );

		}`,fragmentShader:`

		precision highp float;

		uniform sampler2D tDiffuse;

		#include <tonemapping_pars_fragment>
		#include <colorspace_pars_fragment>

		varying vec2 vUv;

		void main() {

			gl_FragColor = texture2D( tDiffuse, vUv );

			// tone mapping

			#ifdef LINEAR_TONE_MAPPING

				gl_FragColor.rgb = LinearToneMapping( gl_FragColor.rgb );

			#elif defined( REINHARD_TONE_MAPPING )

				gl_FragColor.rgb = ReinhardToneMapping( gl_FragColor.rgb );

			#elif defined( CINEON_TONE_MAPPING )

				gl_FragColor.rgb = CineonToneMapping( gl_FragColor.rgb );

			#elif defined( ACES_FILMIC_TONE_MAPPING )

				gl_FragColor.rgb = ACESFilmicToneMapping( gl_FragColor.rgb );

			#elif defined( AGX_TONE_MAPPING )

				gl_FragColor.rgb = AgXToneMapping( gl_FragColor.rgb );

			#elif defined( NEUTRAL_TONE_MAPPING )

				gl_FragColor.rgb = NeutralToneMapping( gl_FragColor.rgb );

			#elif defined( CUSTOM_TONE_MAPPING )

				gl_FragColor.rgb = CustomToneMapping( gl_FragColor.rgb );

			#endif

			// color space

			#ifdef SRGB_TRANSFER

				gl_FragColor = sRGBTransferOETF( gl_FragColor );

			#endif

		}`};class ey extends fs{constructor(){super(),this.isOutputPass=!0,this.uniforms=Ys.clone(Ha.uniforms),this.material=new Ef({name:Ha.name,uniforms:this.uniforms,vertexShader:Ha.vertexShader,fragmentShader:Ha.fragmentShader}),this._fsQuad=new hu(this.material),this._outputColorSpace=null,this._toneMapping=null}render(e,t,i){this.uniforms.tDiffuse.value=i.texture,this.uniforms.toneMappingExposure.value=e.toneMappingExposure,(this._outputColorSpace!==e.outputColorSpace||this._toneMapping!==e.toneMapping)&&(this._outputColorSpace=e.outputColorSpace,this._toneMapping=e.toneMapping,this.material.defines={},lt.getTransfer(this._outputColorSpace)===vt&&(this.material.defines.SRGB_TRANSFER=""),this._toneMapping===Vc?this.material.defines.LINEAR_TONE_MAPPING="":this._toneMapping===Wc?this.material.defines.REINHARD_TONE_MAPPING="":this._toneMapping===Xc?this.material.defines.CINEON_TONE_MAPPING="":this._toneMapping===To?this.material.defines.ACES_FILMIC_TONE_MAPPING="":this._toneMapping===Yc?this.material.defines.AGX_TONE_MAPPING="":this._toneMapping===Kc?this.material.defines.NEUTRAL_TONE_MAPPING="":this._toneMapping===qc&&(this.material.defines.CUSTOM_TONE_MAPPING=""),this.material.needsUpdate=!0),this.renderToScreen===!0?(e.setRenderTarget(null),this._fsQuad.render(e)):(e.setRenderTarget(t),this.clear&&e.clear(e.autoClearColor,e.autoClearDepth,e.autoClearStencil),this._fsQuad.render(e))}dispose(){this.material.dispose(),this._fsQuad.dispose()}}function Sn(r){if(r===void 0)throw new ReferenceError("this hasn't been initialised - super() hasn't been called");return r}function kf(r,e){r.prototype=Object.create(e.prototype),r.prototype.constructor=r,r.__proto__=e}/*!
 * GSAP 3.15.1
 * https://gsap.com
 *
 * @license Copyright 2008-2026, GreenSock. All rights reserved.
 * Subject to the terms at https://gsap.com/standard-license
 * @author: Jack Doyle, jack@greensock.com
*/var Oi={autoSleep:120,force3D:"auto",nullTargetWarn:1,units:{lineHeight:""}},Ks={duration:.5,overwrite:!1,delay:0},du,ri,Ct,Xi=1e8,St=1/Xi,vc=Math.PI*2,ty=vc/4,iy=0,Gf=Math.sqrt,ny=Math.cos,ry=Math.sin,ei=function(e){return typeof e=="string"},zt=function(e){return typeof e=="function"},Cn=function(e){return typeof e=="number"},fu=function(e){return typeof e>"u"},fn=function(e){return typeof e=="object"},Ei=function(e){return e!==!1},pu=function(){return typeof window<"u"},Va=function(e){return zt(e)||ei(e)},Hf=typeof ArrayBuffer=="function"&&ArrayBuffer.isView||function(){},di=Array.isArray,sy=/random\([^)]+\)/g,ay=/,\s*/g,cd=/(?:-?\.?\d|\.)+/gi,Vf=/[-+=.]*\d+[.e\-+]*\d*[e\-+]*\d*/g,Gr=/[-+=.]*\d+[.e-]*\d*[a-z%]*/g,fl=/[-+=.]*\d+\.?\d*(?:e-|e\+)?\d*/gi,Wf=/[+-]=-?[.\d]+/,oy=/[^,'"\[\]\s]+/gi,ly=/^[+\-=e\s\d]*\d+[.\d]*([a-z]*|%)\s*$/i,It,rn,xc,mu,Fi={},po={},Xf,qf=function(e){return(po=ns(e,Fi))&&Ri},_u=function(e,t){return console.warn("Invalid property",e,"set to",t,"Missing plugin? gsap.registerPlugin()")},Zs=function(e,t){return!t&&console.warn(e)},Yf=function(e,t){return e&&(Fi[e]=t)&&po&&(po[e]=t)||Fi},Js=function(){return 0},cy={suppressEvents:!0,isStart:!0,kill:!1},eo={suppressEvents:!0,kill:!1},uy={suppressEvents:!0},gu={},Xn=[],Sc={},Kf,Di={},pl={},ud=30,to=[],vu="",xu=function(e){var t=e[0],i,n;if(fn(t)||zt(t)||(e=[e]),!(i=(t._gsap||{}).harness)){for(n=to.length;n--&&!to[n].targetTest(t););i=to[n]}for(n=e.length;n--;)e[n]&&(e[n]._gsap||(e[n]._gsap=new _p(e[n],i)))||e.splice(n,1);return e},_r=function(e){return e._gsap||xu(qi(e))[0]._gsap},Zf=function(e,t,i){return(i=e[t])&&zt(i)?e[t]():fu(i)&&e.getAttribute&&e.getAttribute(t)||i},Ti=function(e,t){return(e=e.split(",")).forEach(t)||e},Gt=function(e){return Math.round(e*1e5)/1e5||0},Nt=function(e){return Math.round(e*1e7)/1e7||0},Kr=function(e,t){var i=t.charAt(0),n=parseFloat(t.substr(2));return e=parseFloat(e),i==="+"?e+n:i==="-"?e-n:i==="*"?e*n:e/n},hy=function(e,t){for(var i=t.length,n=0;e.indexOf(t[n])<0&&++n<i;);return n<i},mo=function(){var e=Xn.length,t=Xn.slice(0),i,n;for(Sc={},Xn.length=0,i=0;i<e;i++)n=t[i],n&&n._lazy&&(n.render(n._lazy[0],n._lazy[1],!0)._lazy=0)},Su=function(e){return!!(e._initted||e._startAt||e.add)},Jf=function(e,t,i,n){Xn.length&&!ri&&mo(),e.render(t,i,!!(ri&&t<0&&Su(e))),Xn.length&&!ri&&mo()},Qf=function(e){var t=parseFloat(e);return(t||t===0)&&(e+"").match(oy).length<2?t:ei(e)?e.trim():e},$f=function(e){return e},Bi=function(e,t){for(var i in t)i in e||(e[i]=t[i]);return e},dy=function(e){return function(t,i){for(var n in i)n in t||n==="duration"&&e||n==="ease"||(t[n]=i[n])}},ns=function(e,t){for(var i in t)e[i]=t[i];return e},hd=function r(e,t){for(var i in t)i!=="__proto__"&&i!=="constructor"&&i!=="prototype"&&(e[i]=fn(t[i])?r(e[i]||(e[i]={}),t[i]):t[i]);return e},_o=function(e,t){var i={},n;for(n in e)n in t||(i[n]=e[n]);return i},Os=function(e){var t=e.parent||It,i=e.keyframes?dy(di(e.keyframes)):Bi;if(Ei(e.inherit))for(;t;)i(e,t.vars.defaults),t=t.parent||t._dp;return e},fy=function(e,t){for(var i=e.length,n=i===t.length;n&&i--&&e[i]===t[i];);return i<0},jf=function(e,t,i,n,s){var a=e[n],o;if(s)for(o=t[s];a&&a[s]>o;)a=a._prev;return a?(t._next=a._next,a._next=t):(t._next=e[i],e[i]=t),t._next?t._next._prev=t:e[n]=t,t._prev=a,t.parent=t._dp=e,t},Ro=function(e,t,i,n){i===void 0&&(i="_first"),n===void 0&&(n="_last");var s=t._prev,a=t._next;s?s._next=a:e[i]===t&&(e[i]=a),a?a._prev=s:e[n]===t&&(e[n]=s),t._next=t._prev=t.parent=null},$n=function(e,t){e.parent&&(!t||e.parent.autoRemoveChildren)&&e.parent.remove&&e.parent.remove(e),e._act=0},gr=function(e,t){if(e&&(!t||t._end>e._dur||t._start<0))for(var i=e;i;)i._dirty=1,i=i.parent;return e},py=function(e){for(var t=e.parent;t&&t.parent;)t._dirty=1,t.totalDuration(),t=t.parent;return e},Mc=function(e,t,i,n){return e._startAt&&(ri?e._startAt.revert(eo):e.vars.immediateRender&&!e.vars.autoRevert||e._startAt.render(t,!0,n))},my=function r(e){return!e||e._ts&&r(e.parent)},dd=function(e){return e._repeat?rs(e._tTime,e=e.duration()+e._rDelay)*e:0},rs=function(e,t){var i=Math.floor(e=Nt(e/t));return e&&i===e?i-1:i},go=function(e,t){return(e-t._start)*t._ts+(t._ts>=0?0:t._dirty?t.totalDuration():t._tDur)},Co=function(e){return e._end=Nt(e._start+(e._tDur/Math.abs(e._ts||e._rts||St)||0))},Po=function(e,t){var i=e._dp;return i&&i.smoothChildTiming&&e._ts&&(e._start=Nt(i._time-(e._ts>0?t/e._ts:((e._dirty?e.totalDuration():e._tDur)-t)/-e._ts)),Co(e),i._dirty||gr(i,e)),e},ep=function(e,t){var i;if((t._time||!t._dur&&t._initted||t._start<e._time&&(t._dur||!t.add))&&(i=go(e.rawTime(),t),(!t._dur||la(0,t.totalDuration(),i)-t._tTime>St)&&t.render(i,!0)),gr(e,t)._dp&&e._initted&&e._time>=e._dur&&e._ts){if(e._dur<e.duration())for(i=e;i._dp;)i.rawTime()>=0&&i.totalTime(i._tTime),i=i._dp;e._zTime=-St}},on=function(e,t,i,n){return t.parent&&$n(t),t._start=Nt((Cn(i)?i:!i&&vo(t)&&(!e._last||e._last._start>=e._time)?e._last?e._last._start:e._time:i||e!==It?ki(e,i,t):e._time)+t._delay),t._end=Nt(t._start+(t.totalDuration()/Math.abs(t.timeScale())||0)),jf(e,t,"_first","_last",e._sort?"_start":0),vo(t)||(e._recent=t),n||ep(e,t),e._ts<0&&Po(e,e._tTime),e},tp=function(e,t){return(Fi.ScrollTrigger||_u("scrollTrigger",t))&&Fi.ScrollTrigger.create(t,e)},ip=function(e,t,i,n,s){if(yu(e,t,s),!e._initted)return 1;if(!i&&e._pt&&!ri&&(e._dur&&e.vars.lazy!==!1||!e._dur&&e.vars.lazy)&&Kf!==Ni.frame)return Xn.push(e),e._lazy=[s,n],1},_y=function r(e){var t=e.parent;return t&&t._ts&&t._initted&&!t._lock&&(t.rawTime()<0||r(t))},vo=function(e){var t=e.data;return t==="isFromStart"||t==="isStart"},gy=function(e,t,i,n){var s=e.ratio,a=t<0||!t&&(!e._start&&_y(e)&&!(!e._initted&&vo(e))||(e._ts<0||e._dp._ts<0)&&!vo(e))?0:1,o=e._rDelay,l=0,c,u,d;if(o&&e._repeat&&(l=la(0,e._tDur,t),u=rs(l,o),e._yoyo&&u&1&&(a=1-a),u!==rs(e._tTime,o)&&(s=1-a,e.vars.repeatRefresh&&e._initted&&e.invalidate())),a!==s||ri||n||e._zTime===St||!t&&e._zTime){if(!e._initted&&ip(e,t,n,i,l))return;for(d=e._zTime,e._zTime=t||(i?St:0),i||(i=t&&!d),e.ratio=a,e._from&&(a=1-a),e._time=0,e._tTime=l,c=e._pt;c;)c.r(a,c.d),c=c._next;t<0&&Mc(e,t,i,!0),e._onUpdate&&!i&&Ii(e,"onUpdate"),l&&e._repeat&&!i&&e.parent&&Ii(e,"onRepeat"),(t>=e._tDur||t<0)&&e.ratio===a&&(a&&$n(e,1),!i&&!ri&&(Ii(e,a?"onComplete":"onReverseComplete",!0),e._prom&&e._prom()))}else e._zTime||(e._zTime=t)},vy=function(e,t,i){var n;if(i>t)for(n=e._first;n&&n._start<=i;){if(n.data==="isPause"&&n._start>t)return n;n=n._next}else for(n=e._last;n&&n._start>=i;){if(n.data==="isPause"&&n._start<t)return n;n=n._prev}},ss=function(e,t,i,n){var s=e._repeat,a=Nt(t)||0,o=e._tTime/e._tDur;return o&&!n&&(e._time*=a/e._dur),e._dur=a,e._tDur=s?s<0?1e10:Nt(a*(s+1)+e._rDelay*s):a,o>0&&!n&&Po(e,e._tTime=e._tDur*o),e.parent&&Co(e),i||gr(e.parent,e),e},fd=function(e){return e instanceof bi?gr(e):ss(e,e._dur)},xy={_start:0,endTime:Js,totalDuration:Js},ki=function r(e,t,i){var n=e.labels,s=e._recent||xy,a=e.duration()>=Xi?s.endTime(!1):e._dur,o,l,c;return ei(t)&&(isNaN(t)||t in n)?(l=t.charAt(0),c=t.substr(-1)==="%",o=t.indexOf("="),l==="<"||l===">"?(o>=0&&(t=t.replace(/=/,"")),(l==="<"?s._start:s.endTime(s._repeat>=0))+(parseFloat(t.substr(1))||0)*(c?(o<0?s:i).totalDuration()/100:1)):o<0?(t in n||(n[t]=a),n[t]):(l=parseFloat(t.charAt(o-1)+t.substr(o+1)),c&&i&&(l=l/100*(di(i)?i[0]:i).totalDuration()),o>1?r(e,t.substr(0,o-1),i)+l:a+l)):t==null?a:+t},Fs=function(e,t,i){var n=Cn(t[1]),s=(n?2:1)+(e<2?0:1),a=t[s],o,l;if(n&&(a.duration=t[1]),a.parent=i,e){for(o=a,l=i;l&&!("immediateRender"in o);)o=l.vars.defaults||{},l=Ei(l.vars.inherit)&&l.parent;a.immediateRender=Ei(o.immediateRender),e<2?a.runBackwards=1:a.startAt=t[s-1]}return new qt(t[0],a,t[s+1])},ir=function(e,t){return e||e===0?t(e):t},la=function(e,t,i){return i<e?e:i>t?t:i},ui=function(e,t){return!ei(e)||!(t=ly.exec(e))?"":t[1]},Sy=function(e,t,i){return ir(i,function(n){return la(e,t,n)})},yc=[].slice,np=function(e,t){return e&&fn(e)&&"length"in e&&(!t&&!e.length||e.length-1 in e&&fn(e[0]))&&!e.nodeType&&e!==rn},My=function(e,t,i){return i===void 0&&(i=[]),e.forEach(function(n){var s;return ei(n)&&!t||np(n,1)?(s=i).push.apply(s,qi(n)):i.push(n)})||i},qi=function(e,t,i){return Ct&&!t&&Ct.selector?Ct.selector(e):ei(e)&&!i&&(xc||!as())?yc.call((t||mu).querySelectorAll(e),0):di(e)?My(e,i):np(e)?yc.call(e,0):e?[e]:[]},bc=function(e){return e=qi(e)[0]||Zs("Invalid scope")||{},function(t){var i=e.current||e.nativeElement||e;return qi(t,i.querySelectorAll?i:i===e?Zs("Invalid scope")||mu.createElement("div"):e)}},rp=function(e){return e.sort(function(){return .5-Math.random()})},sp=function(e){if(zt(e))return e;var t=fn(e)?e:{each:e},i=vr(t.ease),n=t.from||0,s=parseFloat(t.base)||0,a={},o=n>0&&n<1,l=isNaN(n)||o,c=t.axis,u=n,d=n;return ei(n)?u=d={center:.5,edges:.5,end:1}[n]||0:!o&&l&&(u=n[0],d=n[1]),function(h,f,g){var _=(g||t).length,p=a[_],m,x,b,S,E,A,v,M,R;if(!p){if(R=t.grid==="auto"?0:(t.grid||[1,Xi])[1],!R){for(v=-Xi;v<(v=g[R++].getBoundingClientRect().left)&&R<_;);R<_&&R--}for(p=a[_]=[],m=l?Math.min(R,_)*u-.5:n%R,x=R===Xi?0:l?_*d/R-.5:n/R|0,v=0,M=Xi,A=0;A<_;A++)b=A%R-m,S=x-(A/R|0),p[A]=E=c?Math.abs(c==="y"?S:b):Gf(b*b+S*S),E>v&&(v=E),E<M&&(M=E);n==="random"&&rp(p),p.max=v-M,p.min=M,p.v=_=(parseFloat(t.amount)||parseFloat(t.each)*(R>_?_-1:c?c==="y"?_/R:R:Math.max(R,_/R))||0)*(n==="edges"?-1:1),p.b=_<0?s-_:s,p.u=ui(t.amount||t.each)||0,i=i&&_<0?Iy(i):i}return _=(p[h]-p.min)/p.max||0,Nt(p.b+(i?i(_):_)*p.v)+p.u}},Ec=function(e){var t=Math.pow(10,((e+"").split(".")[1]||"").length);return function(i){var n=Nt(Math.round(parseFloat(i)/e)*e*t);return(n-n%1)/t+(Cn(i)?0:ui(i))}},ap=function(e,t){var i=di(e),n,s;return!i&&fn(e)&&(n=i=e.radius||Xi,e.values?(e=qi(e.values),(s=!Cn(e[0]))&&(n*=n)):e=Ec(e.increment)),ir(t,i?zt(e)?function(a){return s=e(a),Math.abs(s-a)<=n?s:a}:function(a){for(var o=parseFloat(s?a.x:a),l=parseFloat(s?a.y:0),c=Xi,u=0,d=e.length,h,f;d--;)s?(h=e[d].x-o,f=e[d].y-l,h=h*h+f*f):h=Math.abs(e[d]-o),h<c&&(c=h,u=d);return u=!n||c<=n?e[u]:a,s||u===a||Cn(a)?u:u+ui(a)}:Ec(e))},op=function(e,t,i,n){return ir(di(e)?!t:i===!0?!!(i=0):!n,function(){return di(e)?e[~~(Math.random()*e.length)]:(i=i||1e-5)&&(n=i<1?Math.pow(10,(i+"").length-2):1)&&Math.floor(Math.round((e-i/2+Math.random()*(t-e+i*.99))/i)*i*n)/n})},yy=function(){for(var e=arguments.length,t=new Array(e),i=0;i<e;i++)t[i]=arguments[i];return function(n){return t.reduce(function(s,a){return a(s)},n)}},by=function(e,t){return function(i){return e(parseFloat(i))+(t||ui(i))}},Ey=function(e,t,i){return cp(e,t,0,1,i)},lp=function(e,t,i){return ir(i,function(n){return e[~~t(n)]})},Ty=function r(e,t,i){var n=t-e;return di(e)?lp(e,r(0,e.length),t):ir(i,function(s){return(n+(s-e)%n)%n+e})},Ay=function r(e,t,i){var n=t-e,s=n*2;return di(e)?lp(e,r(0,e.length-1),t):ir(i,function(a){return a=(s+(a-e)%s)%s||0,e+(a>n?s-a:a)})},Qs=function(e){return e.replace(sy,function(t){var i=t.indexOf("[")+1,n=t.substring(i||7,i?t.indexOf("]"):t.length-1).split(ay);return op(i?n:+n[0],i?0:+n[1],+n[2]||1e-5)})},cp=function(e,t,i,n,s){var a=t-e,o=n-i;return ir(s,function(l){return i+((l-e)/a*o||0)})},wy=function r(e,t,i,n){var s=isNaN(e+t)?0:function(f){return(1-f)*e+f*t};if(!s){var a=ei(e),o={},l,c,u,d,h;if(i===!0&&(n=1)&&(i=null),a)e={p:e},t={p:t};else if(di(e)&&!di(t)){for(u=[],d=e.length,h=d-2,c=1;c<d;c++)u.push(r(e[c-1],e[c]));d--,s=function(g){g*=d;var _=Math.min(h,~~g);return u[_](g-_)},i=t}else n||(e=ns(di(e)?[]:{},e));if(!u){for(l in t)Mu.call(o,e,l,"get",t[l]);s=function(g){return Tu(g,o)||(a?e.p:e)}}}return ir(i,s)},pd=function(e,t,i){var n=e.labels,s=Xi,a,o,l;for(a in n)o=n[a]-t,o<0==!!i&&o&&s>(o=Math.abs(o))&&(l=a,s=o);return l},Ii=function(e,t,i){var n=e.vars,s=n[t],a=Ct,o=e._ctx,l,c,u;if(s)return l=n[t+"Params"],c=n.callbackScope||e,i&&Xn.length&&mo(),o&&(Ct=o),u=l?s.apply(c,l):s.call(c),Ct=a,u},Rs=function(e){return $n(e),e.scrollTrigger&&e.scrollTrigger.kill(!!ri),e.progress()<1&&Ii(e,"onInterrupt"),e},Hr,up=[],hp=function(e){if(e)if(e=!e.name&&e.default||e,pu()||e.headless){var t=e.name,i=zt(e),n=t&&!i&&e.init?function(){this._props=[]}:e,s={init:Js,render:Tu,add:Mu,kill:Wy,modifier:Vy,rawVars:0},a={targetTest:0,get:0,getSetter:Eu,aliases:{},register:0};if(as(),e!==n){if(Di[t])return;Bi(n,Bi(_o(e,s),a)),ns(n.prototype,ns(s,_o(e,a))),Di[n.prop=t]=n,e.targetTest&&(to.push(n),gu[t]=1),t=(t==="css"?"CSS":t.charAt(0).toUpperCase()+t.substr(1))+"Plugin"}Yf(t,n),e.register&&e.register(Ri,n,Ai)}else up.push(e)},bt=255,Cs={aqua:[0,bt,bt],lime:[0,bt,0],silver:[192,192,192],black:[0,0,0],maroon:[128,0,0],teal:[0,128,128],blue:[0,0,bt],navy:[0,0,128],white:[bt,bt,bt],olive:[128,128,0],yellow:[bt,bt,0],orange:[bt,165,0],gray:[128,128,128],purple:[128,0,128],green:[0,128,0],red:[bt,0,0],pink:[bt,192,203],cyan:[0,bt,bt],transparent:[bt,bt,bt,0]},ml=function(e,t,i){return e+=e<0?1:e>1?-1:0,(e*6<1?t+(i-t)*e*6:e<.5?i:e*3<2?t+(i-t)*(2/3-e)*6:t)*bt+.5|0},dp=function(e,t,i){var n=e?Cn(e)?[e>>16,e>>8&bt,e&bt]:0:Cs.black,s,a,o,l,c,u,d,h,f,g;if(!n){if(e.substr(-1)===","&&(e=e.substr(0,e.length-1)),Cs[e])n=Cs[e];else if(e.charAt(0)==="#"){if(e.length<6&&(s=e.charAt(1),a=e.charAt(2),o=e.charAt(3),e="#"+s+s+a+a+o+o+(e.length===5?e.charAt(4)+e.charAt(4):"")),e.length===9)return n=parseInt(e.substr(1,6),16),[n>>16,n>>8&bt,n&bt,parseInt(e.substr(7),16)/255];e=parseInt(e.substr(1),16),n=[e>>16,e>>8&bt,e&bt]}else if(e.substr(0,3)==="hsl"){if(n=g=e.match(cd),!t)l=+n[0]%360/360,c=+n[1]/100,u=+n[2]/100,a=u<=.5?u*(c+1):u+c-u*c,s=u*2-a,n.length>3&&(n[3]*=1),n[0]=ml(l+1/3,s,a),n[1]=ml(l,s,a),n[2]=ml(l-1/3,s,a);else if(~e.indexOf("="))return n=e.match(Vf),i&&n.length<4&&(n[3]=1),n}else n=e.match(cd)||Cs.transparent;n=n.map(Number)}return t&&!g&&(s=n[0]/bt,a=n[1]/bt,o=n[2]/bt,d=Math.max(s,a,o),h=Math.min(s,a,o),u=(d+h)/2,d===h?l=c=0:(f=d-h,c=u>.5?f/(2-d-h):f/(d+h),l=d===s?(a-o)/f+(a<o?6:0):d===a?(o-s)/f+2:(s-a)/f+4,l*=60),n[0]=~~(l+.5),n[1]=~~(c*100+.5),n[2]=~~(u*100+.5)),i&&n.length<4&&(n[3]=1),n},fp=function(e){var t=[],i=[],n=-1;return e.split(qn).forEach(function(s){var a=s.match(Gr)||[];t.push.apply(t,a),i.push(n+=a.length+1)}),t.c=i,t},md=function(e,t,i){var n="",s=(e+n).match(qn),a=t?"hsla(":"rgba(",o=0,l,c,u,d;if(!s)return e;if(s=s.map(function(h){return(h=dp(h,t,1))&&a+(t?h[0]+","+h[1]+"%,"+h[2]+"%,"+h[3]:h.join(","))+")"}),i&&(u=fp(e),l=i.c,l.join(n)!==u.c.join(n)))for(c=e.replace(qn,"1").split(Gr),d=c.length-1;o<d;o++)n+=c[o]+(~l.indexOf(o)?s.shift()||a+"0,0,0,0)":(u.length?u:s.length?s:i).shift());if(!c)for(c=e.split(qn),d=c.length-1;o<d;o++)n+=c[o]+s[o];return n+c[d]},qn=(function(){var r="(?:\\b(?:(?:rgb|rgba|hsl|hsla)\\(.+?\\))|\\B#(?:[0-9a-f]{3,4}){1,2}\\b",e;for(e in Cs)r+="|"+e+"\\b";return new RegExp(r+")","gi")})(),Ry=/hsl[a]?\(/,pp=function(e){var t=e.join(" "),i;if(qn.lastIndex=0,qn.test(t))return i=Ry.test(t),e[1]=md(e[1],i),e[0]=md(e[0],i,fp(e[1])),!0},$s,Ni=(function(){var r=Date.now,e=500,t=33,i=r(),n=i,s=1e3/240,a=s,o=[],l,c,u,d,h,f,g=function _(p){var m=r()-n,x=p===!0,b,S,E,A;if((m>e||m<0)&&(i+=m-t),n+=m,E=n-i,b=E-a,(b>0||x)&&(A=++d.frame,h=E-d.time*1e3,d.time=E=E/1e3,a+=b+(b>=s?0:s-b),S=1),x||(l=c(_)),S)for(f=0;f<o.length;f++)o[f](E,h,A,p)};return d={time:0,frame:0,tick:function(){g(!0)},deltaRatio:function(p){return h/(1e3/(p||60))},wake:function(){Xf&&(!xc&&pu()&&(rn=xc=window,mu=rn.document||{},Fi.gsap=Ri,(rn.gsapVersions||(rn.gsapVersions=[])).push(Ri.version),qf(po||rn.GreenSockGlobals||!rn.gsap&&rn||{}),up.forEach(hp)),u=typeof requestAnimationFrame<"u"&&requestAnimationFrame,l&&d.sleep(),c=u||function(p){return setTimeout(p,a-d.time*1e3+1|0)},$s=1,g(2))},sleep:function(){(u?cancelAnimationFrame:clearTimeout)(l),$s=0,c=Js},lagSmoothing:function(p,m){e=p||1/0,t=Math.min(m||33,e)},fps:function(p){s=1e3/(p||240),a=d.time*1e3+s},add:function(p,m,x){var b=m?function(S,E,A,v){p(S,E,A,v),d.remove(b)}:p;return d.remove(p),o[x?"unshift":"push"](b),as(),b},remove:function(p,m){~(m=o.indexOf(p))&&o.splice(m,1)&&f>=m&&f--},_listeners:o},d})(),as=function(){return!$s&&Ni.wake()},ut={},Cy=/^[\d.\-M][\d.\-,\s]/,Py=/["']/g,Dy=function(e){for(var t={},i=e.substr(1,e.length-3).split(":"),n=i[0],s=1,a=i.length,o,l,c;s<a;s++)l=i[s],o=s!==a-1?l.lastIndexOf(","):l.length,c=l.substr(0,o),t[n]=isNaN(c)?c.replace(Py,"").trim():+c,n=l.substr(o+1).trim();return t},Ly=function(e){var t=e.indexOf("(")+1,i=e.indexOf(")"),n=e.indexOf("(",t);return e.substring(t,~n&&n<i?e.indexOf(")",i+1):i)},Ny=function(e){var t=(e+"").split("("),i=ut[t[0]];return i&&t.length>1&&i.config?i.config.apply(null,~e.indexOf("{")?[Dy(t[1])]:Ly(e).split(",").map(Qf)):ut._CE&&Cy.test(e)?ut._CE("",e):i},Iy=function(e){return function(t){return 1-e(1-t)}},vr=function(e,t){return e&&(zt(e)?e:ut[e]||Ny(e))||t},yr=function(e,t,i,n){i===void 0&&(i=function(l){return 1-t(1-l)}),n===void 0&&(n=function(l){return l<.5?t(l*2)/2:1-t((1-l)*2)/2});var s={easeIn:t,easeOut:i,easeInOut:n},a;return Ti(e,function(o){ut[o]=Fi[o]=s,ut[a=o.toLowerCase()]=i;for(var l in s)ut[a+(l==="easeIn"?".in":l==="easeOut"?".out":".inOut")]=ut[o+"."+l]=s[l]}),s},mp=function(e){return function(t){return t<.5?(1-e(1-t*2))/2:.5+e((t-.5)*2)/2}},_l=function r(e,t,i){var n=t>=1?t:1,s=(i||(e?.3:.45))/(t<1?t:1),a=s/vc*(Math.asin(1/n)||0),o=function(u){return u===1?1:n*Math.pow(2,-10*u)*ry((u-a)*s)+1},l=e==="out"?o:e==="in"?function(c){return 1-o(1-c)}:mp(o);return s=vc/s,l.config=function(c,u){return r(e,c,u)},l},gl=function r(e,t){t===void 0&&(t=1.70158);var i=function(a){return a?--a*a*((t+1)*a+t)+1:0},n=e==="out"?i:e==="in"?function(s){return 1-i(1-s)}:mp(i);return n.config=function(s){return r(e,s)},n};Ti("Linear,Quad,Cubic,Quart,Quint,Strong",function(r,e){var t=e<5?e+1:e;yr(r+",Power"+(t-1),e?function(i){return Math.pow(i,t)}:function(i){return i},function(i){return 1-Math.pow(1-i,t)},function(i){return i<.5?Math.pow(i*2,t)/2:1-Math.pow((1-i)*2,t)/2})});ut.Linear.easeNone=ut.none=ut.Linear.easeIn;yr("Elastic",_l("in"),_l("out"),_l());(function(r,e){var t=1/e,i=2*t,n=2.5*t,s=function(o){return o<t?r*o*o:o<i?r*Math.pow(o-1.5/e,2)+.75:o<n?r*(o-=2.25/e)*o+.9375:r*Math.pow(o-2.625/e,2)+.984375};yr("Bounce",function(a){return 1-s(1-a)},s)})(7.5625,2.75);yr("Expo",function(r){return Math.pow(2,10*(r-1))*r+r*r*r*r*r*r*(1-r)});yr("Circ",function(r){return-(Gf(1-r*r)-1)});yr("Sine",function(r){return r===1?1:-ny(r*ty)+1});yr("Back",gl("in"),gl("out"),gl());ut.SteppedEase=ut.steps=Fi.SteppedEase={config:function(e,t){e===void 0&&(e=1);var i=1/e,n=e+(t?0:1),s=t?1:0,a=1-St;return function(o){return((n*la(0,a,o)|0)+s)*i}}};Ks.ease=ut["quad.out"];Ti("onComplete,onUpdate,onStart,onRepeat,onReverseComplete,onInterrupt",function(r){return vu+=r+","+r+"Params,"});var _p=function(e,t){this.id=iy++,e._gsap=this,this.target=e,this.harness=t,this.get=t?t.get:Zf,this.set=t?t.getSetter:Eu},js=(function(){function r(t){this.vars=t,this._delay=+t.delay||0,(this._repeat=t.repeat===1/0?-2:t.repeat||0)&&(this._rDelay=t.repeatDelay||0,this._yoyo=!!t.yoyo||!!t.yoyoEase),this._ts=1,ss(this,+t.duration,1,1),this.data=t.data,Ct&&(this._ctx=Ct,Ct.data.push(this)),$s||Ni.wake()}var e=r.prototype;return e.delay=function(i){return i||i===0?(this.parent&&this.parent.smoothChildTiming&&this.startTime(this._start+i-this._delay),this._delay=i,this):this._delay},e.duration=function(i){return arguments.length?this.totalDuration(this._repeat>0?i+(i+this._rDelay)*this._repeat:i):this.totalDuration()&&this._dur},e.totalDuration=function(i){return arguments.length?(this._dirty=0,ss(this,this._repeat<0?i:(i-this._repeat*this._rDelay)/(this._repeat+1))):this._tDur},e.totalTime=function(i,n){if(as(),!arguments.length)return this._tTime;var s=this._dp;if(s&&s.smoothChildTiming&&this._ts){for(Po(this,i),!s._dp||s.parent||ep(s,this);s&&s.parent;)s.parent._time!==s._start+(s._ts>=0?s._tTime/s._ts:(s.totalDuration()-s._tTime)/-s._ts)&&s.totalTime(s._tTime,!0),s=s.parent;!this.parent&&this._dp.autoRemoveChildren&&(this._ts>0&&i<this._tDur||this._ts<0&&i>0||!this._tDur&&!i)&&on(this._dp,this,this._start-this._delay)}return(this._tTime!==i||!this._dur&&!n||this._initted&&Math.abs(this._zTime)===St||!this._initted&&this._dur&&i||!i&&!this._initted&&(this.add||this._ptLookup))&&(this._ts||(this._pTime=i),Jf(this,i,n)),this},e.time=function(i,n){return arguments.length?this.totalTime(Math.min(this.totalDuration(),i+dd(this))%(this._dur+this._rDelay)||(i?this._dur:0),n):this._time},e.totalProgress=function(i,n){return arguments.length?this.totalTime(this.totalDuration()*i,n):this.totalDuration()?Math.min(1,this._tTime/this._tDur):this.rawTime()>=0&&this._initted?1:0},e.progress=function(i,n){return arguments.length?this.totalTime(this.duration()*(this._yoyo&&!(this.iteration()&1)?1-i:i)+dd(this),n):this.duration()?Math.min(1,this._time/this._dur):this.rawTime()>0?1:0},e.iteration=function(i,n){var s=this.duration()+this._rDelay;return arguments.length?this.totalTime(this._time+(i-1)*s,n):this._repeat?rs(this._tTime,s)+1:1},e.timeScale=function(i,n){if(!arguments.length)return this._rts===-St?0:this._rts;if(this._rts===i)return this;var s=this.parent&&this._ts?go(this.parent._time,this):this._tTime,a=this._rts<0;this._rts=+i||0,this._ts=this._ps||i===-St?0:this._rts;var o=this.totalDuration();return(a!==this._rts<0||s>0&&s<o)&&this.totalTime(la(-Math.abs(this._delay),o,s),n!==!1),Co(this),py(this)},e.paused=function(i){if(!arguments.length)return this._ps;if(this._ps!==i)if(this._ps=i,i)this._pTime=this._tTime||Math.max(-this._delay,this.rawTime()),this._ts=this._act=0;else{as(),this._ts=this._rts;var n=this.parent&&!this.parent.smoothChildTiming?this.rawTime():this._tTime||this._pTime,s=this.progress()===1&&Math.abs(this._zTime)!==St,a;if(s)for(this._tTime-=St,a=this._first;a;){if(!a._dur&&a._zTime<0&&a._ts&&a._start<=n+St){s=!1;break}a=a._next}this.totalTime(n,s)}return this},e.startTime=function(i){if(arguments.length){this._start=Nt(i);var n=this.parent||this._dp;return n&&(n._sort||!this.parent)&&on(n,this,this._start-this._delay),this}return this._start},e.endTime=function(i){return this._start+(Ei(i)?this.totalDuration():this.duration())/Math.abs(this._ts||1)},e.rawTime=function(i){var n=this.parent||this._dp;return n?i&&(!this._ts||this._repeat&&this._time&&this.totalProgress()<1)?this._tTime%(this._dur+this._rDelay):this._ts?go(n.rawTime(i),this):this._tTime:this._tTime},e.revert=function(i){i===void 0&&(i=uy);var n=ri;return ri=i,Su(this)&&(this.timeline&&this.timeline.revert(i),this.totalTime(-.01,i.suppressEvents)),this.data!=="nested"&&i.kill!==!1&&this.kill(),ri=n,this},e.globalTime=function(i){for(var n=this,s=arguments.length?i:n.rawTime();n;)s=n._start+s/(Math.abs(n._ts)||1),n=n._dp;return!this.parent&&this._sat?this._sat.globalTime(i):s},e.repeat=function(i){return arguments.length?(this._repeat=i===1/0?-2:i,fd(this)):this._repeat===-2?1/0:this._repeat},e.repeatDelay=function(i){if(arguments.length){var n=this._time;return this._rDelay=i,fd(this),n?this.time(n):this}return this._rDelay},e.yoyo=function(i){return arguments.length?(this._yoyo=i,this):this._yoyo},e.seek=function(i,n){return this.totalTime(ki(this,i),Ei(n))},e.restart=function(i,n){return this.play().totalTime(i?-this._delay:0,Ei(n)),this._dur||(this._zTime=-St),this},e.play=function(i,n){return i!=null&&this.seek(i,n),this.reversed(!1).paused(!1)},e.reverse=function(i,n){return i!=null&&this.seek(i||this.totalDuration(),n),this.reversed(!0).paused(!1)},e.pause=function(i,n){return i!=null&&this.seek(i,n),this.paused(!0)},e.resume=function(){return this.paused(!1)},e.reversed=function(i){return arguments.length?(!!i!==this.reversed()&&this.timeScale(-this._rts||(i?-St:0)),this):this._rts<0},e.invalidate=function(){return this._initted=this._act=0,this._zTime=-St,this},e.isActive=function(){var i=this.parent||this._dp,n=this._start,s;return!!(!i||this._ts&&this._initted&&i.isActive()&&(s=i.rawTime(!0))>=n&&s<this.endTime(!0)-St)},e.eventCallback=function(i,n,s){var a=this.vars;return arguments.length>1?(n?(a[i]=n,s&&(a[i+"Params"]=s),i==="onUpdate"&&(this._onUpdate=n)):delete a[i],this):a[i]},e.then=function(i){var n=this,s=n._prom;return new Promise(function(a){var o=zt(i)?i:$f,l=function(){var u=n.then;n.then=null,s&&s(),zt(o)&&(o=o(n))&&(o.then||o===n)&&(n.then=u),a(o),n.then=u};n._initted&&n.totalProgress()===1&&n._ts>=0||!n._tTime&&n._ts<0?l():n._prom=l})},e.kill=function(){Rs(this)},r})();Bi(js.prototype,{_time:0,_start:0,_end:0,_tTime:0,_tDur:0,_dirty:0,_repeat:0,_yoyo:!1,parent:null,_initted:!1,_rDelay:0,_ts:1,_dp:0,ratio:0,_zTime:-St,_prom:0,_ps:!1,_rts:1});var bi=(function(r){kf(e,r);function e(i,n){var s;return i===void 0&&(i={}),s=r.call(this,i)||this,s.labels={},s.smoothChildTiming=!!i.smoothChildTiming,s.autoRemoveChildren=!!i.autoRemoveChildren,s._sort=Ei(i.sortChildren),It&&on(i.parent||It,Sn(s),n),i.reversed&&s.reverse(),i.paused&&s.paused(!0),i.scrollTrigger&&tp(Sn(s),i.scrollTrigger),s}var t=e.prototype;return t.to=function(n,s,a){return Fs(0,arguments,this),this},t.from=function(n,s,a){return Fs(1,arguments,this),this},t.fromTo=function(n,s,a,o){return Fs(2,arguments,this),this},t.set=function(n,s,a){return s.duration=0,s.parent=this,Os(s).repeatDelay||(s.repeat=0),s.immediateRender=!!s.immediateRender,new qt(n,s,ki(this,a),1),this},t.call=function(n,s,a){return on(this,qt.delayedCall(0,n,s),a)},t.staggerTo=function(n,s,a,o,l,c,u){return a.duration=s,a.stagger=a.stagger||o,a.onComplete=c,a.onCompleteParams=u,a.parent=this,new qt(n,a,ki(this,l)),this},t.staggerFrom=function(n,s,a,o,l,c,u){return a.runBackwards=1,Os(a).immediateRender=Ei(a.immediateRender),this.staggerTo(n,s,a,o,l,c,u)},t.staggerFromTo=function(n,s,a,o,l,c,u,d){return o.startAt=a,Os(o).immediateRender=Ei(o.immediateRender),this.staggerTo(n,s,o,l,c,u,d)},t.render=function(n,s,a){var o=this._time,l=this._dirty?this.totalDuration():this._tDur,c=this._dur,u=n<=0?0:Nt(n),d=this._zTime<0!=n<0&&(this._initted||!c),h,f,g,_,p,m,x,b,S,E,A,v;if(this!==It&&u>l&&n>=0&&(u=l),u!==this._tTime||a||d){if(o!==this._time&&c&&(u+=this._time-o,n+=this._time-o),h=u,S=this._start,b=this._ts,m=!b,d&&(c||(o=this._zTime),(n||!s)&&(this._zTime=n)),this._repeat){if(A=this._yoyo,p=c+this._rDelay,this._repeat<-1&&n<0)return this.totalTime(p*100+n,s,a);if(h=Nt(u%p),u===l?(_=this._repeat,h=c):(E=Nt(u/p),_=~~E,_&&_===E&&(h=c,_--),h>c&&(h=c)),E=rs(this._tTime,p),!o&&this._tTime&&E!==_&&this._tTime-E*p-this._dur<=0&&(E=_),A&&_&1&&(h=c-h,v=1),_!==E&&!this._lock){var M=A&&E&1,R=M===(A&&_&1);if(_<E&&(M=!M),o=M?0:u%c?c:u,this._lock=1,this.render(o||(v?0:Nt(_*p)),s,!c)._lock=0,this._tTime=u,!s&&this.parent&&Ii(this,"onRepeat"),this.vars.repeatRefresh&&!v&&(this.invalidate()._lock=1,E=_),o&&o!==this._time||m!==!this._ts||this.vars.onRepeat&&!this.parent&&!this._act)return this;if(c=this._dur,l=this._tDur,R&&(this._lock=2,o=M?c:-1e-4,this.render(o,!0),this.vars.repeatRefresh&&!v&&this.invalidate()),this._lock=0,!this._ts&&!m)return this}}if(this._hasPause&&!this._forcing&&this._lock<2&&(x=vy(this,Nt(o),Nt(h)),x&&(u-=h-(h=x._start))),this._tTime=u,this._time=h,this._act=!!b,this._initted||(this._onUpdate=this.vars.onUpdate,this._initted=1,this._zTime=n,o=0),!o&&u&&c&&!s&&!E&&(Ii(this,"onStart"),this._tTime!==u))return this;if(h>=o&&n>=0)for(f=this._first;f;){if(g=f._next,(f._act||h>=f._start)&&f._ts&&x!==f){if(f.parent!==this)return this.render(n,s,a);if(f.render(f._ts>0?(h-f._start)*f._ts:(f._dirty?f.totalDuration():f._tDur)+(h-f._start)*f._ts,s,a),h!==this._time||!this._ts&&!m){x=0,g&&(u+=this._zTime=-St);break}}f=g}else{f=this._last;for(var C=n<0?n:h;f;){if(g=f._prev,(f._act||C<=f._end)&&f._ts&&x!==f){if(f.parent!==this)return this.render(n,s,a);if(f.render(f._ts>0?(C-f._start)*f._ts:(f._dirty?f.totalDuration():f._tDur)+(C-f._start)*f._ts,s,a||ri&&Su(f)),h!==this._time||!this._ts&&!m){x=0,g&&(u+=this._zTime=C?-St:St);break}}f=g}}if(x&&!s&&(this.pause(),x.render(h>=o?0:-St)._zTime=h>=o?1:-1,this._ts))return this._start=S,Co(this),this.render(n,s,a);this._onUpdate&&!s&&Ii(this,"onUpdate",!0),(u===l&&this._tTime>=this.totalDuration()||!u&&o)&&(S===this._start||Math.abs(b)!==Math.abs(this._ts))&&(this._lock||((n||!c)&&(u===l&&this._ts>0||!u&&this._ts<0)&&$n(this,1),!s&&!(n<0&&!o)&&(u||o||!l)&&(Ii(this,u===l&&n>=0?"onComplete":"onReverseComplete",!0),this._prom&&!(u<l&&this.timeScale()>0)&&this._prom())))}return this},t.add=function(n,s){var a=this;if(Cn(s)||(s=ki(this,s,n)),!(n instanceof js)){if(di(n))return n.forEach(function(o){return a.add(o,s)}),this;if(ei(n))return this.addLabel(n,s);if(zt(n))n=qt.delayedCall(0,n);else return this}return this!==n?on(this,n,s):this},t.getChildren=function(n,s,a,o){n===void 0&&(n=!0),s===void 0&&(s=!0),a===void 0&&(a=!0),o===void 0&&(o=-Xi);for(var l=[],c=this._first;c;)c._start>=o&&(c instanceof qt?s&&l.push(c):(a&&l.push(c),n&&l.push.apply(l,c.getChildren(!0,s,a)))),c=c._next;return l},t.getById=function(n){for(var s=this.getChildren(1,1,1),a=s.length;a--;)if(s[a].vars.id===n)return s[a]},t.remove=function(n){return ei(n)?this.removeLabel(n):zt(n)?this.killTweensOf(n):(n.parent===this&&Ro(this,n),n===this._recent&&(this._recent=this._last),gr(this))},t.totalTime=function(n,s){return arguments.length?(this._forcing=1,!this._dp&&this._ts&&(this._start=Nt(Ni.time-(this._ts>0?n/this._ts:(this.totalDuration()-n)/-this._ts))),r.prototype.totalTime.call(this,n,s),this._forcing=0,this):this._tTime},t.addLabel=function(n,s){return this.labels[n]=ki(this,s),this},t.removeLabel=function(n){return delete this.labels[n],this},t.addPause=function(n,s,a){var o=qt.delayedCall(0,s||Js,a);return o.data="isPause",this._hasPause=1,on(this,o,ki(this,n))},t.removePause=function(n){var s=this._first;for(n=ki(this,n);s;)s._start===n&&s.data==="isPause"&&$n(s),s=s._next},t.killTweensOf=function(n,s,a){for(var o=this.getTweensOf(n,a),l=o.length;l--;)kn!==o[l]&&o[l].kill(n,s);return this},t.getTweensOf=function(n,s){for(var a=[],o=qi(n),l=this._first,c=Cn(s),u;l;)l instanceof qt?hy(l._targets,o)&&(c?(!kn||l._initted&&l._ts)&&l.globalTime(0)<=s&&l.globalTime(l.totalDuration())>s:!s||l.isActive())&&a.push(l):(u=l.getTweensOf(o,s)).length&&a.push.apply(a,u),l=l._next;return a},t.tweenTo=function(n,s){s=s||{};var a=this,o=ki(a,n),l=s,c=l.startAt,u=l.onStart,d=l.onStartParams,h=l.immediateRender,f,g=qt.to(a,Bi({ease:s.ease||"none",lazy:!1,immediateRender:!1,time:o,overwrite:"auto",duration:s.duration||Math.abs((o-(c&&"time"in c?c.time:a._time))/a.timeScale())||St,onStart:function(){if(a.pause(),!f){var p=s.duration||Math.abs((o-(c&&"time"in c?c.time:a._time))/a.timeScale());g._dur!==p&&ss(g,p,0,1).render(g._time,!0,!0),f=1}u&&u.apply(g,d||[])}},s));return h?g.render(0):g},t.tweenFromTo=function(n,s,a){return this.tweenTo(s,Bi({startAt:{time:ki(this,n)}},a))},t.recent=function(){return this._recent},t.nextLabel=function(n){return n===void 0&&(n=this._time),pd(this,ki(this,n))},t.previousLabel=function(n){return n===void 0&&(n=this._time),pd(this,ki(this,n),1)},t.currentLabel=function(n){return arguments.length?this.seek(n,!0):this.previousLabel(this._time+St)},t.shiftChildren=function(n,s,a){a===void 0&&(a=0);var o=this._first,l=this.labels,c;for(n=Nt(n);o;)o._start>=a&&(o._start+=n,o._end+=n),o=o._next;if(s)for(c in l)l[c]>=a&&(l[c]+=n);return gr(this)},t.invalidate=function(n){var s=this._first;for(this._lock=0;s;)s.invalidate(n),s=s._next;return r.prototype.invalidate.call(this,n)},t.clear=function(n){n===void 0&&(n=!0);for(var s=this._first,a;s;)a=s._next,this.remove(s),s=a;return this._dp&&(this._time=this._tTime=this._pTime=0),n&&(this.labels={}),gr(this)},t.totalDuration=function(n){var s=0,a=this,o=a._last,l=Xi,c,u,d;if(arguments.length)return a.timeScale((a._repeat<0?a.duration():a.totalDuration())/(a.reversed()?-n:n));if(a._dirty){for(d=a.parent;o;)c=o._prev,o._dirty&&o.totalDuration(),u=o._start,u>l&&a._sort&&o._ts&&!a._lock?(a._lock=1,on(a,o,u-o._delay,1)._lock=0):l=u,u<0&&o._ts&&(s-=u,(!d&&!a._dp||d&&d.smoothChildTiming)&&(a._start+=Nt(u/a._ts),a._time-=u,a._tTime-=u),a.shiftChildren(-u,!1,-1/0),l=0),o._end>s&&o._ts&&(s=o._end),o=c;ss(a,a===It&&a._time>s?a._time:s,1,1),a._dirty=0}return a._tDur},e.updateRoot=function(n){if(It._ts&&(Jf(It,go(n,It)),Kf=Ni.frame),Ni.frame>=ud){ud+=Oi.autoSleep||120;var s=It._first;if((!s||!s._ts)&&Oi.autoSleep&&Ni._listeners.length<2){for(;s&&!s._ts;)s=s._next;s||Ni.sleep()}}},e})(js);Bi(bi.prototype,{_lock:0,_hasPause:0,_forcing:0});var Uy=function(e,t,i,n,s,a,o){var l=new Ai(this._pt,e,t,0,1,Mp,null,s),c=0,u=0,d,h,f,g,_,p,m,x;for(l.b=i,l.e=n,i+="",n+="",(m=~n.indexOf("random("))&&(n=Qs(n)),a&&(x=[i,n],a(x,e,t),i=x[0],n=x[1]),h=i.match(fl)||[];d=fl.exec(n);)g=d[0],_=n.substring(c,d.index),f?f=(f+1)%5:_.substr(-5)==="rgba("&&(f=1),g!==h[u++]&&(p=parseFloat(h[u-1])||0,l._pt={_next:l._pt,p:_||u===1?_:",",s:p,c:g.charAt(1)==="="?Kr(p,g)-p:parseFloat(g)-p,m:f&&f<4?Math.round:0},c=fl.lastIndex);return l.c=c<n.length?n.substring(c,n.length):"",l.fp=o,(Wf.test(n)||m)&&(l.e=0),this._pt=l,l},Mu=function(e,t,i,n,s,a,o,l,c,u){zt(n)&&(n=n(s||0,e,a));var d=e[t],h=i!=="get"?i:zt(d)?c?e[t.indexOf("set")||!zt(e["get"+t.substr(3)])?t:"get"+t.substr(3)](c):e[t]():d,f=zt(d)?c?ky:xp:bu,g;if(ei(n)&&(~n.indexOf("random(")&&(n=Qs(n)),n.charAt(1)==="="&&(g=Kr(h,n)+(ui(h)||0),(g||g===0)&&(n=g))),!u||h!==n||Tc)return!isNaN(h*n)&&n!==""?(g=new Ai(this._pt,e,t,+h||0,n-(h||0),typeof d=="boolean"?Hy:Sp,0,f),c&&(g.fp=c),o&&g.modifier(o,this,e),this._pt=g):(!d&&!(t in e)&&_u(t,n),Uy.call(this,e,t,h,n,f,l||Oi.stringFilter,c))},Oy=function(e,t,i,n,s){if(zt(e)&&(e=Bs(e,s,t,i,n)),!fn(e)||e.style&&e.nodeType||di(e)||Hf(e))return ei(e)?Bs(e,s,t,i,n):e;var a={},o;for(o in e)a[o]=Bs(e[o],s,t,i,n);return a},gp=function(e,t,i,n,s,a){var o,l,c,u;if(Di[e]&&(o=new Di[e]).init(s,o.rawVars?t[e]:Oy(t[e],n,s,a,i),i,n,a)!==!1&&(i._pt=l=new Ai(i._pt,s,e,0,1,o.render,o,0,o.priority),i!==Hr))for(c=i._ptLookup[i._targets.indexOf(s)],u=o._props.length;u--;)c[o._props[u]]=l;return o},kn,Tc,yu=function r(e,t,i){var n=e.vars,s=n.ease,a=n.startAt,o=n.immediateRender,l=n.lazy,c=n.onUpdate,u=n.runBackwards,d=n.yoyoEase,h=n.keyframes,f=n.autoRevert,g=e._dur,_=e._startAt,p=e._targets,m=e.parent,x=m&&m.data==="nested"?m.vars.targets:p,b=e._overwrite==="auto"&&!du,S=e.timeline,E=n.easeReverse||d,A,v,M,R,C,L,B,O,P,k,G,z,ee;if(S&&(!h||!s)&&(s="none"),e._ease=vr(s,Ks.ease),e._rEase=E&&(vr(E)||e._ease),e._from=!S&&!!n.runBackwards,e._from&&(e.ratio=1),!S||h&&!n.stagger){if(O=p[0]?_r(p[0]).harness:0,z=O&&n[O.prop],A=_o(n,gu),_&&(_._zTime<0&&_.progress(1),t<0&&u&&o&&!f?_.render(-1,!0):_.revert(u&&g?eo:cy),_._lazy=0),a){if($n(e._startAt=qt.set(p,Bi({data:"isStart",overwrite:!1,parent:m,immediateRender:!0,lazy:!_&&Ei(l),startAt:null,delay:0,onUpdate:c&&function(){return Ii(e,"onUpdate")},stagger:0},a))),e._startAt._dp=0,e._startAt._sat=e,t<0&&(ri||!o&&!f)&&e._startAt.revert(eo),o&&g&&t<=0&&i<=0){t&&(e._zTime=t);return}}else if(u&&g&&!_){if(t&&(o=!1),M=Bi({overwrite:!1,data:"isFromStart",lazy:o&&!_&&Ei(l),immediateRender:o,stagger:0,parent:m},A),z&&(M[O.prop]=z),$n(e._startAt=qt.set(p,M)),e._startAt._dp=0,e._startAt._sat=e,t<0&&(ri?e._startAt.revert(eo):e._startAt.render(-1,!0)),e._zTime=t,!o)r(e._startAt,St,St);else if(!t)return}for(e._pt=e._ptCache=0,l=g&&Ei(l)||l&&!g,v=0;v<p.length;v++){if(C=p[v],B=C._gsap||xu(p)[v]._gsap,e._ptLookup[v]=k={},Sc[B.id]&&Xn.length&&mo(),G=x===p?v:x.indexOf(C),O&&(P=new O).init(C,z||A,e,G,x)!==!1&&(e._pt=R=new Ai(e._pt,C,P.name,0,1,P.render,P,0,P.priority),P._props.forEach(function(W){k[W]=R}),P.priority&&(L=1)),!O||z)for(M in A)Di[M]&&(P=gp(M,A,e,G,C,x))?P.priority&&(L=1):k[M]=R=Mu.call(e,C,M,"get",A[M],G,x,0,n.stringFilter);e._op&&e._op[v]&&e.kill(C,e._op[v]),b&&e._pt&&(kn=e,It.killTweensOf(C,k,e.globalTime(t)),ee=!e.parent,kn=0),e._pt&&l&&(Sc[B.id]=1)}L&&yp(e),e._onInit&&e._onInit(e)}e._onUpdate=c,e._initted=(!e._op||e._pt)&&!ee,h&&t<=0&&S.render(Xi,!0,!0)},Fy=function(e,t,i,n,s,a,o,l){var c=(e._pt&&e._ptCache||(e._ptCache={}))[t],u,d,h,f;if(!c)for(c=e._ptCache[t]=[],h=e._ptLookup,f=e._targets.length;f--;){if(u=h[f][t],u&&u.d&&u.d._pt)for(u=u.d._pt;u&&u.p!==t&&u.fp!==t;)u=u._next;if(!u)return Tc=1,e.vars[t]="+=0",yu(e,o),Tc=0,l?Zs(t+" not eligible for reset. Try splitting into individual properties"):1;c.push(u)}for(f=c.length;f--;)d=c[f],u=d._pt||d,u.s=(n||n===0)&&!s?n:u.s+(n||0)+a*u.c,u.c=i-u.s,d.e&&(d.e=Gt(i)+ui(d.e)),d.b&&(d.b=u.s+ui(d.b))},By=function(e,t){var i=e[0]?_r(e[0]).harness:0,n=i&&i.aliases,s,a,o,l;if(!n)return t;s=ns({},t);for(a in n)if(a in s)for(l=n[a].split(","),o=l.length;o--;)s[l[o]]=s[a];return s},zy=function(e,t,i,n){var s=t.ease||n||"power1.inOut",a,o;if(di(t))o=i[e]||(i[e]=[]),t.forEach(function(l,c){return o.push({t:c/(t.length-1)*100,v:l,e:s})});else for(a in t)o=i[a]||(i[a]=[]),a==="ease"||o.push({t:parseFloat(e),v:t[a],e:s})},Bs=function(e,t,i,n,s){return zt(e)?e.call(t,i,n,s):ei(e)&&~e.indexOf("random(")?Qs(e):e},xo=vu+"repeat,repeatDelay,yoyo,repeatRefresh,yoyoEase,easeReverse,autoRevert",vp={};Ti(xo+",id,stagger,delay,duration,paused,scrollTrigger",function(r){return vp[r]=1});xo=xo.split(",");var qt=(function(r){kf(e,r);function e(i,n,s,a){var o;typeof n=="number"&&(s.duration=n,n=s,s=null),o=r.call(this,a?n:Os(n))||this;var l=o.vars,c=l.duration,u=l.delay,d=l.immediateRender,h=l.stagger,f=l.overwrite,g=l.keyframes,_=l.defaults,p=l.scrollTrigger,m=n.parent||It,x=(di(i)||Hf(i)?Cn(i[0]):"length"in n)?[i]:qi(i),b,S,E,A,v,M,R,C;if(o._targets=x.length?xu(x):Zs("GSAP target "+i+" not found. https://gsap.com",!Oi.nullTargetWarn)||[],o._ptLookup=[],o._overwrite=f,g||h||Va(c)||Va(u)){n=o.vars;var L=n.easeReverse||n.yoyoEase;if(b=o.timeline=new bi({data:"nested",defaults:_||{},targets:m&&m.data==="nested"?m.vars.targets:x}),b.kill(),b.parent=b._dp=Sn(o),b._start=0,h||Va(c)||Va(u)){if(A=x.length,R=h&&sp(h),fn(h))for(v in h)~xo.indexOf(v)&&(C||(C={}),C[v]=h[v]);for(S=0;S<A;S++)E=_o(n,vp),E.stagger=0,L&&(E.easeReverse=L),C&&ns(E,C),M=x[S],E.duration=+Bs(c,Sn(o),S,M,x),E.delay=(+Bs(u,Sn(o),S,M,x)||0)-o._delay,!h&&A===1&&E.delay&&(o._delay=u=E.delay,o._start+=u,E.delay=0),b.to(M,E,R?R(S,M,x):0),b._ease=ut.none;b.duration()?c=u=0:o.timeline=0}else if(g){Os(Bi(b.vars.defaults,{ease:"none"})),b._ease=vr(g.ease||n.ease||"none");var B=0,O,P,k;if(di(g))g.forEach(function(G){return b.to(x,G,">")}),b.duration();else{E={};for(v in g)v==="ease"||v==="easeEach"||zy(v,g[v],E,g.easeEach);for(v in E)for(O=E[v].sort(function(G,z){return G.t-z.t}),B=0,S=0;S<O.length;S++)P=O[S],k={ease:P.e,duration:(P.t-(S?O[S-1].t:0))/100*c},k[v]=P.v,b.to(x,k,B),B+=k.duration;b.duration()<c&&b.to({},{duration:c-b.duration()})}}c||o.duration(c=b.duration())}else o.timeline=0;return f===!0&&!du&&(kn=Sn(o),It.killTweensOf(x),kn=0),on(m,Sn(o),s),n.reversed&&o.reverse(),n.paused&&o.paused(!0),(d||!c&&!g&&o._start===Nt(m._time)&&Ei(d)&&my(Sn(o))&&m.data!=="nested")&&(o._tTime=-St,o.render(Math.max(0,-u)||0)),p&&tp(Sn(o),p),o}var t=e.prototype;return t.render=function(n,s,a){var o=this._time,l=this._tDur,c=this._dur,u=n<0,d=n>l-St&&!u?l:n<St?0:n,h,f,g,_,p,m,x,b;if(!c)gy(this,n,s,a);else if(d!==this._tTime||!n||a||!this._initted&&this._tTime||this._startAt&&this._zTime<0!==u||this._lazy){if(h=d,b=this.timeline,this._repeat){if(_=c+this._rDelay,this._repeat<-1&&u)return this.totalTime(_*100+n,s,a);if(h=Nt(d%_),d===l?(g=this._repeat,h=c):(p=Nt(d/_),g=~~p,g&&g===p?(h=c,g--):h>c&&(h=c)),m=this._yoyo&&g&1,m&&(h=c-h),p=rs(this._tTime,_),h===o&&!a&&this._initted&&g===p)return this._tTime=d,this;g!==p&&this.vars.repeatRefresh&&!m&&!this._lock&&h!==_&&this._initted&&(this._lock=a=1,this.render(Nt(_*g),!0).invalidate()._lock=0)}if(!this._initted){if(ip(this,u?n:h,a,s,d))return this._tTime=0,this;if(o!==this._time&&!(a&&this.vars.repeatRefresh&&g!==p))return this;if(c!==this._dur)return this.render(n,s,a)}if(this._rEase){var S=h<o;if(S!==this._inv){var E=S?o:c-o;this._inv=S,this._from&&(this.ratio=1-this.ratio),this._invRatio=this.ratio,this._invTime=o,this._invRecip=E?(S?-1:1)/E:0,this._invScale=S?-this.ratio:1-this.ratio,this._invEase=S?this._rEase:this._ease}this.ratio=x=this._invRatio+this._invScale*this._invEase((h-this._invTime)*this._invRecip)}else this.ratio=x=this._ease(h/c);if(this._from&&(this.ratio=x=1-x),this._tTime=d,this._time=h,!this._act&&this._ts&&(this._act=1,this._lazy=0),!o&&d&&!s&&!p&&(Ii(this,"onStart"),this._tTime!==d))return this;for(f=this._pt;f;)f.r(x,f.d),f=f._next;b&&b.render(n<0?n:b._dur*b._ease(h/this._dur),s,a)||this._startAt&&(this._zTime=n),this._onUpdate&&!s&&(u&&Mc(this,n,s,a),Ii(this,"onUpdate")),this._repeat&&g!==p&&this.vars.onRepeat&&!s&&this.parent&&Ii(this,"onRepeat"),(d===this._tDur||!d)&&this._tTime===d&&(u&&!this._onUpdate&&Mc(this,n,!0,!0),(n||!c)&&(d===this._tDur&&this._ts>0||!d&&this._ts<0)&&$n(this,1),!s&&!(u&&!o)&&(d||o||m)&&(Ii(this,d===l?"onComplete":"onReverseComplete",!0),this._prom&&!(d<l&&this.timeScale()>0)&&this._prom()))}return this},t.targets=function(){return this._targets},t.invalidate=function(n){return(!n||!this.vars.runBackwards)&&(this._startAt=0),this._pt=this._op=this._onUpdate=this._lazy=this.ratio=0,this._ptLookup=[],this.timeline&&this.timeline.invalidate(n),r.prototype.invalidate.call(this,n)},t.resetTo=function(n,s,a,o,l){$s||Ni.wake(),this._ts||this.play();var c=Math.min(this._dur,(this._dp._time-this._start)*this._ts),u;return this._initted||yu(this,c),u=this._ease(c/this._dur),Fy(this,n,s,a,o,u,c,l)?this.resetTo(n,s,a,o,1):(Po(this,0),this.parent||jf(this._dp,this,"_first","_last",this._dp._sort?"_start":0),this.render(0))},t.kill=function(n,s){if(s===void 0&&(s="all"),!n&&(!s||s==="all"))return this._lazy=this._pt=0,this.parent?Rs(this):this.scrollTrigger&&this.scrollTrigger.kill(!!ri),this;if(this.timeline){var a=this.timeline.totalDuration();return this.timeline.killTweensOf(n,s,kn&&kn.vars.overwrite!==!0)._first||Rs(this),this.parent&&a!==this.timeline.totalDuration()&&ss(this,this._dur*this.timeline._tDur/a,0,1),this}var o=this._targets,l=n?qi(n):o,c=this._ptLookup,u=this._pt,d,h,f,g,_,p,m;if((!s||s==="all")&&fy(o,l))return s==="all"&&(this._pt=0),Rs(this);for(d=this._op=this._op||[],s!=="all"&&(ei(s)&&(_={},Ti(s,function(x){return _[x]=1}),s=_),s=By(o,s)),m=o.length;m--;)if(~l.indexOf(o[m])){h=c[m],s==="all"?(d[m]=s,g=h,f={}):(f=d[m]=d[m]||{},g=s);for(_ in g)p=h&&h[_],p&&((!("kill"in p.d)||p.d.kill(_)===!0)&&Ro(this,p,"_pt"),delete h[_]),f!=="all"&&(f[_]=1)}return this._initted&&!this._pt&&u&&Rs(this),this},e.to=function(n,s){return new e(n,s,arguments[2])},e.from=function(n,s){return Fs(1,arguments)},e.delayedCall=function(n,s,a,o){return new e(s,0,{immediateRender:!1,lazy:!1,overwrite:!1,delay:n,onComplete:s,onReverseComplete:s,onCompleteParams:a,onReverseCompleteParams:a,callbackScope:o})},e.fromTo=function(n,s,a){return Fs(2,arguments)},e.set=function(n,s){return s.duration=0,s.repeatDelay||(s.repeat=0),new e(n,s)},e.killTweensOf=function(n,s,a){return It.killTweensOf(n,s,a)},e})(js);Bi(qt.prototype,{_targets:[],_lazy:0,_startAt:0,_op:0,_onInit:0});Ti("staggerTo,staggerFrom,staggerFromTo",function(r){qt[r]=function(){var e=new bi,t=yc.call(arguments,0);return t.splice(r==="staggerFromTo"?5:4,0,0),e[r].apply(e,t)}});var bu=function(e,t,i){return e[t]=i},xp=function(e,t,i){return e[t](i)},ky=function(e,t,i,n){return e[t](n.fp,i)},Gy=function(e,t,i){return e.setAttribute(t,i)},Eu=function(e,t){return zt(e[t])?xp:fu(e[t])&&e.setAttribute?Gy:bu},Sp=function(e,t){return t.set(t.t,t.p,Math.round((t.s+t.c*e)*1e6)/1e6,t)},Hy=function(e,t){return t.set(t.t,t.p,!!(t.s+t.c*e),t)},Mp=function(e,t){var i=t._pt,n="";if(!e&&t.b)n=t.b;else if(e===1&&t.e)n=t.e;else{for(;i;)n=i.p+(i.m?i.m(i.s+i.c*e):Math.round((i.s+i.c*e)*1e4)/1e4)+n,i=i._next;n+=t.c}t.set(t.t,t.p,n,t)},Tu=function(e,t){for(var i=t._pt;i;)i.r(e,i.d),i=i._next},Vy=function(e,t,i,n){for(var s=this._pt,a;s;)a=s._next,s.p===n&&s.modifier(e,t,i),s=a},Wy=function(e){for(var t=this._pt,i,n;t;)n=t._next,t.p===e&&!t.op||t.op===e?Ro(this,t,"_pt"):t.dep||(i=1),t=n;return!i},Xy=function(e,t,i,n){n.mSet(e,t,n.m.call(n.tween,i,n.mt),n)},yp=function(e){for(var t=e._pt,i,n,s,a;t;){for(i=t._next,n=s;n&&n.pr>t.pr;)n=n._next;(t._prev=n?n._prev:a)?t._prev._next=t:s=t,(t._next=n)?n._prev=t:a=t,t=i}e._pt=s},Ai=(function(){function r(t,i,n,s,a,o,l,c,u){this.t=i,this.s=s,this.c=a,this.p=n,this.r=o||Sp,this.d=l||this,this.set=c||bu,this.pr=u||0,this._next=t,t&&(t._prev=this)}var e=r.prototype;return e.modifier=function(i,n,s){this.mSet=this.mSet||this.set,this.set=Xy,this.m=i,this.mt=s,this.tween=n},r})();Ti(vu+"parent,duration,ease,delay,overwrite,runBackwards,startAt,yoyo,immediateRender,repeat,repeatDelay,data,paused,reversed,lazy,callbackScope,stringFilter,id,yoyoEase,stagger,inherit,repeatRefresh,keyframes,autoRevert,scrollTrigger,easeReverse",function(r){return gu[r]=1});Fi.TweenMax=Fi.TweenLite=qt;Fi.TimelineLite=Fi.TimelineMax=bi;It=new bi({sortChildren:!1,defaults:Ks,autoRemoveChildren:!0,id:"root",smoothChildTiming:!0});Oi.stringFilter=pp;var xr=[],io={},qy=[],_d=0,Yy=0,vl=function(e){return(io[e]||qy).map(function(t){return t()})},ea=function(){var e=Date.now(),t=[];e-_d>2&&(vl("matchMediaInit"),xr.forEach(function(i){var n=i.queries,s=i.conditions,a,o,l,c;for(o in n)a=rn.matchMedia(n[o]).matches,a&&(l=1),a!==s[o]&&(s[o]=a,c=1);c&&(i.revert(),l&&t.push(i))}),vl("matchMediaRevert"),t.forEach(function(i){return i.onMatch(i,function(n){return i.add(null,n)})}),_d=e,vl("matchMedia"))},bp=(function(){function r(t,i){this.selector=i&&bc(i),this.data=[],this._r=[],this.isReverted=!1,this.id=Yy++,t&&this.add(t)}var e=r.prototype;return e.add=function(i,n,s){zt(i)&&(s=n,n=i,i=zt);var a=this,o=function(){var c=Ct,u=a.selector,d;return c&&c!==a&&c.data.push(a),s&&(a.selector=bc(s)),Ct=a,d=n.apply(a,arguments),zt(d)&&a._r.push(d),Ct=c,a.selector=u,a.isReverted=!1,d};return a.last=o,i===zt?o(a,function(l){return a.add(null,l)}):i?a[i]=o:o},e.ignore=function(i){var n=Ct;Ct=null,i(this),Ct=n},e.getTweens=function(){var i=[];return this.data.forEach(function(n){return n instanceof r?i.push.apply(i,n.getTweens()):n instanceof qt&&!(n.parent&&n.parent.data==="nested")&&i.push(n)}),i},e.clear=function(){this._r.length=this.data.length=0},e.kill=function(i,n){var s=this;if(i?(function(){for(var o=s.getTweens(),l=s.data.length,c;l--;)c=s.data[l],c.data==="isFlip"&&(c.revert(),c.getChildren(!0,!0,!1).forEach(function(u){return o.splice(o.indexOf(u),1)}));for(o.map(function(u){return{g:u._dur||u._delay||u._sat&&!u._sat.vars.immediateRender?u.globalTime(0):-1/0,t:u}}).sort(function(u,d){return d.g-u.g||-1/0}).forEach(function(u){return u.t.revert(i)}),l=s.data.length;l--;)c=s.data[l],c instanceof bi?c.data!=="nested"&&(c.scrollTrigger&&c.scrollTrigger.revert(),c.kill()):!(c instanceof qt)&&c.revert&&c.revert(i);s._r.forEach(function(u){return u(i,s)}),s.isReverted=!0})():this.data.forEach(function(o){return o.kill&&o.kill()}),this.clear(),n){for(var a=xr.length;a--;)xr[a].id===this.id&&xr.splice(a,1);this._mqs&&this._mqs.forEach(function(o){return o.removeListener?o.removeListener(ea):o.removeEventListener("change",ea)}),this._mqs=null}},e.revert=function(i){this.kill(i||{})},r})(),Ky=(function(){function r(t){this.contexts=[],this.scope=t,Ct&&Ct.data.push(this)}var e=r.prototype;return e.add=function(i,n,s){fn(i)||(i={matches:i});var a=new bp(0,s||this.scope),o=a.conditions={},l,c,u;Ct&&!a.selector&&(a.selector=Ct.selector),this.contexts.push(a),n=a.add("onMatch",n),a.queries=i;for(c in i)c==="all"?u=1:(l=rn.matchMedia(i[c]),l&&(xr.indexOf(a)<0&&xr.push(a),(o[c]=l.matches)&&(u=1),l.addListener?l.addListener(ea):l.addEventListener("change",ea),(a._mqs||(a._mqs=[])).push(l)));return u&&n(a,function(d){return a.add(null,d)}),this},e.revert=function(i){this.kill(i||{})},e.kill=function(i){this.contexts.forEach(function(n){return n.kill(i,!0)})},r})(),So={registerPlugin:function(){for(var e=arguments.length,t=new Array(e),i=0;i<e;i++)t[i]=arguments[i];t.forEach(function(n){return hp(n)})},timeline:function(e){return new bi(e)},getTweensOf:function(e,t){return It.getTweensOf(e,t)},getProperty:function(e,t,i,n){ei(e)&&(e=qi(e)[0]);var s=_r(e||{}).get,a=i?$f:Qf;return i==="native"&&(i=""),e&&(t?a((Di[t]&&Di[t].get||s)(e,t,i,n)):function(o,l,c){return a((Di[o]&&Di[o].get||s)(e,o,l,c))})},quickSetter:function(e,t,i){if(e=qi(e),e.length>1){var n=e.map(function(u){return Ri.quickSetter(u,t,i)}),s=n.length;return function(u){for(var d=s;d--;)n[d](u)}}e=e[0]||{};var a=Di[t],o=_r(e),l=o.harness&&(o.harness.aliases||{})[t]||t,c=a?function(u){var d=new a;Hr._pt=0,d.init(e,i?u+i:u,Hr,0,[e]),d.render(1,d),Hr._pt&&Tu(1,Hr)}:o.set(e,l);return a?c:function(u){return c(e,l,i?u+i:u,o,1)}},quickTo:function(e,t,i){var n,s=Ri.to(e,Bi((n={},n[t]="+=0.1",n.paused=!0,n.stagger=0,n),i||{})),a=function(l,c,u){return s.resetTo(t,l,c,u)};return a.tween=s,a},isTweening:function(e){return It.getTweensOf(e,!0).length>0},defaults:function(e){return e&&e.ease&&(e.ease=vr(e.ease,Ks.ease)),hd(Ks,e||{})},config:function(e){return hd(Oi,e||{})},registerEffect:function(e){var t=e.name,i=e.effect,n=e.plugins,s=e.defaults,a=e.extendTimeline;(n||"").split(",").forEach(function(o){return o&&!Di[o]&&!Fi[o]&&Zs(t+" effect requires "+o+" plugin.")}),pl[t]=function(o,l,c){return i(qi(o),Bi(l||{},s),c)},a&&(bi.prototype[t]=function(o,l,c){return this.add(pl[t](o,fn(l)?l:(c=l)&&{},this),c)})},registerEase:function(e,t){ut[e]=vr(t)},parseEase:function(e,t){return arguments.length?vr(e,t):ut},getById:function(e){return It.getById(e)},exportRoot:function(e,t){e===void 0&&(e={});var i=new bi(e),n,s;for(i.smoothChildTiming=Ei(e.smoothChildTiming),It.remove(i),i._dp=0,i._time=i._tTime=It._time,n=It._first;n;)s=n._next,(t||!(!n._dur&&n instanceof qt&&n.vars.onComplete===n._targets[0]))&&on(i,n,n._start-n._delay),n=s;return on(It,i,0),i},context:function(e,t){return e?new bp(e,t):Ct},matchMedia:function(e){return new Ky(e)},matchMediaRefresh:function(){return xr.forEach(function(e){var t=e.conditions,i,n;for(n in t)t[n]&&(t[n]=!1,i=1);i&&e.revert()})||ea()},addEventListener:function(e,t){var i=io[e]||(io[e]=[]);~i.indexOf(t)||i.push(t)},removeEventListener:function(e,t){var i=io[e],n=i&&i.indexOf(t);n>=0&&i.splice(n,1)},utils:{wrap:Ty,wrapYoyo:Ay,distribute:sp,random:op,snap:ap,normalize:Ey,getUnit:ui,clamp:Sy,splitColor:dp,toArray:qi,selector:bc,mapRange:cp,pipe:yy,unitize:by,interpolate:wy,shuffle:rp},install:qf,effects:pl,ticker:Ni,updateRoot:bi.updateRoot,plugins:Di,globalTimeline:It,core:{PropTween:Ai,globals:Yf,Tween:qt,Timeline:bi,Animation:js,getCache:_r,_removeLinkedListItem:Ro,reverting:function(){return ri},context:function(e){return e&&Ct&&(Ct.data.push(e),e._ctx=Ct),Ct},suppressOverwrites:function(e){return du=e}}};Ti("to,from,fromTo,delayedCall,set,killTweensOf",function(r){return So[r]=qt[r]});Ni.add(bi.updateRoot);Hr=So.to({},{duration:0});var Zy=function(e,t){for(var i=e._pt;i&&i.p!==t&&i.op!==t&&i.fp!==t;)i=i._next;return i},Jy=function(e,t){var i=e._targets,n,s,a;for(n in t)for(s=i.length;s--;)a=e._ptLookup[s][n],a&&(a=a.d)&&(a._pt&&(a=Zy(a,n)),a&&a.modifier&&a.modifier(t[n],e,i[s],n))},xl=function(e,t){return{name:e,headless:1,rawVars:1,init:function(n,s,a){a._onInit=function(o){var l,c;if(ei(s)&&(l={},Ti(s,function(u){return l[u]=1}),s=l),t){l={};for(c in s)l[c]=t(s[c]);s=l}Jy(o,s)}}}},Ri=So.registerPlugin({name:"attr",init:function(e,t,i,n,s){var a,o,l;this.tween=i;for(a in t)l=e.getAttribute(a)||"",o=this.add(e,"setAttribute",(l||0)+"",t[a],n,s,0,0,a),o.op=a,o.b=l,this._props.push(a)},render:function(e,t){for(var i=t._pt;i;)ri?i.set(i.t,i.p,i.b,i):i.r(e,i.d),i=i._next}},{name:"endArray",headless:1,init:function(e,t){for(var i=t.length;i--;)this.add(e,i,e[i]||0,t[i],0,0,0,0,0,1)}},xl("roundProps",Ec),xl("modifiers"),xl("snap",ap))||So;qt.version=bi.version=Ri.version="3.15.1";Xf=1;pu()&&as();ut.Power0;ut.Power1;ut.Power2;ut.Power3;ut.Power4;ut.Linear;ut.Quad;ut.Cubic;ut.Quart;ut.Quint;ut.Strong;ut.Elastic;ut.Back;ut.SteppedEase;ut.Bounce;ut.Sine;ut.Expo;ut.Circ;/*!
 * CSSPlugin 3.15.1
 * https://gsap.com
 *
 * Copyright 2008-2026, GreenSock. All rights reserved.
 * Subject to the terms at https://gsap.com/standard-license
 * @author: Jack Doyle, jack@greensock.com
*/var gd,Gn,Zr,Au,pr,vd,wu,Qy=function(){return typeof window<"u"},Pn={},fr=180/Math.PI,Jr=Math.PI/180,Or=Math.atan2,xd=1e8,Ru=/([A-Z])/g,$y=/(left|right|width|margin|padding|x)/i,jy=/[\s,\(]\S/,hn={autoAlpha:"opacity,visibility",scale:"scaleX,scaleY",alpha:"opacity"},Ac=function(e,t){return t.set(t.t,t.p,Math.round((t.s+t.c*e)*1e4)/1e4+t.u,t)},eb=function(e,t){return t.set(t.t,t.p,e===1?t.e:Math.round((t.s+t.c*e)*1e4)/1e4+t.u,t)},tb=function(e,t){return t.set(t.t,t.p,e?Math.round((t.s+t.c*e)*1e4)/1e4+t.u:t.b,t)},ib=function(e,t){return t.set(t.t,t.p,e===1?t.e:e?Math.round((t.s+t.c*e)*1e4)/1e4+t.u:t.b,t)},nb=function(e,t){var i=t.s+t.c*e;t.set(t.t,t.p,~~(i+(i<0?-.5:.5))+t.u,t)},Ep=function(e,t){return t.set(t.t,t.p,e?t.e:t.b,t)},Tp=function(e,t){return t.set(t.t,t.p,e!==1?t.b:t.e,t)},rb=function(e,t,i){return e.style[t]=i},sb=function(e,t,i){return e.style.setProperty(t,i)},ab=function(e,t,i){return e._gsap[t]=i},ob=function(e,t,i){return e._gsap.scaleX=e._gsap.scaleY=i},lb=function(e,t,i,n,s){var a=e._gsap;a.scaleX=a.scaleY=i,a.renderTransform(s,a)},cb=function(e,t,i,n,s){var a=e._gsap;a[t]=i,a.renderTransform(s,a)},Ut="transform",wi=Ut+"Origin",ub=function r(e,t){var i=this,n=this.target,s=n.style,a=n._gsap;if(e in Pn&&s){if(this.tfm=this.tfm||{},e!=="transform")e=hn[e]||e,~e.indexOf(",")?e.split(",").forEach(function(o){return i.tfm[o]=bn(n,o)}):this.tfm[e]=a.x?a[e]:bn(n,e),e===wi&&(this.tfm.zOrigin=a.zOrigin);else return hn.transform.split(",").forEach(function(o){return r.call(i,o,t)});if(this.props.indexOf(Ut)>=0)return;a.svg&&(this.svgo=n.getAttribute("data-svg-origin"),this.props.push(wi,t,"")),e=Ut}(s||t)&&this.props.push(e,t,s[e])},Ap=function(e){e.translate&&(e.removeProperty("translate"),e.removeProperty("scale"),e.removeProperty("rotate"))},hb=function(){var e=this.props,t=this.target,i=t.style,n=t._gsap,s,a;for(s=0;s<e.length;s+=3)e[s+1]?e[s+1]===2?t[e[s]](e[s+2]):t[e[s]]=e[s+2]:e[s+2]?i[e[s]]=e[s+2]:i.removeProperty(e[s].substr(0,2)==="--"?e[s]:e[s].replace(Ru,"-$1").toLowerCase());if(this.tfm){for(a in this.tfm)n[a]=this.tfm[a];n.svg&&(n.renderTransform(),t.setAttribute("data-svg-origin",this.svgo||"")),s=wu(),(!s||!s.isStart)&&!i[Ut]&&(Ap(i),n.zOrigin&&i[wi]&&(i[wi]+=" "+n.zOrigin+"px",n.zOrigin=0,n.renderTransform()),n.uncache=1)}},wp=function(e,t){var i={target:e,props:[],revert:hb,save:ub};return e._gsap||Ri.core.getCache(e),t&&e.style&&e.nodeType&&t.split(",").forEach(function(n){return i.save(n)}),i},Rp,wc=function(e,t){var i=Gn.createElementNS?Gn.createElementNS((t||"http://www.w3.org/1999/xhtml").replace(/^https/,"http"),e):Gn.createElement(e);return i&&i.style?i:Gn.createElement(e)},Ui=function r(e,t,i){var n=getComputedStyle(e);return n[t]||n.getPropertyValue(t.replace(Ru,"-$1").toLowerCase())||n.getPropertyValue(t)||!i&&r(e,os(t)||t,1)||""},Sd="O,Moz,ms,Ms,Webkit".split(","),os=function(e,t,i){var n=t||pr,s=n.style,a=5;if(e in s&&!i)return e;for(e=e.charAt(0).toUpperCase()+e.substr(1);a--&&!(Sd[a]+e in s););return a<0?null:(a===3?"ms":a>=0?Sd[a]:"")+e},Rc=function(){Qy()&&window.document&&(gd=window,Gn=gd.document,Zr=Gn.documentElement,pr=wc("div")||{style:{}},wc("div"),Ut=os(Ut),wi=Ut+"Origin",pr.style.cssText="border-width:0;line-height:0;position:absolute;padding:0",Rp=!!os("perspective"),wu=Ri.core.reverting,Au=1)},Md=function(e){var t=e.ownerSVGElement,i=wc("svg",t&&t.getAttribute("xmlns")||"http://www.w3.org/2000/svg"),n=e.cloneNode(!0),s;n.style.display="block",i.appendChild(n),Zr.appendChild(i);try{s=n.getBBox()}catch{}return i.removeChild(n),Zr.removeChild(i),s},yd=function(e,t){for(var i=t.length;i--;)if(e.hasAttribute(t[i]))return e.getAttribute(t[i])},Cp=function(e){var t,i;try{t=e.getBBox()}catch{t=Md(e),i=1}return t&&(t.width||t.height)||i||(t=Md(e)),t&&!t.width&&!t.x&&!t.y?{x:+yd(e,["x","cx","x1"])||0,y:+yd(e,["y","cy","y1"])||0,width:0,height:0}:t},Pp=function(e){return!!(e.getCTM&&(!e.parentNode||e.ownerSVGElement)&&Cp(e))},jn=function(e,t){if(t){var i=e.style,n;t in Pn&&t!==wi&&(t=Ut),i.removeProperty?(n=t.substr(0,2),(n==="ms"||t.substr(0,6)==="webkit")&&(t="-"+t),i.removeProperty(n==="--"?t:t.replace(Ru,"-$1").toLowerCase())):i.removeAttribute(t)}},Hn=function(e,t,i,n,s,a){var o=new Ai(e._pt,t,i,0,1,a?Tp:Ep);return e._pt=o,o.b=n,o.e=s,e._props.push(i),o},bd={deg:1,rad:1,turn:1},db={grid:1,flex:1},er=function r(e,t,i,n){var s=parseFloat(i)||0,a=(i+"").trim().substr((s+"").length)||"px",o=pr.style,l=$y.test(t),c=e.tagName.toLowerCase()==="svg",u=(c?"client":"offset")+(l?"Width":"Height"),d=100,h=n==="px",f=n==="%",g,_,p,m;if(n===a||!s||bd[n]||bd[a])return s;if(a!=="px"&&!h&&(s=r(e,t,i,"px")),m=e.getCTM&&Pp(e),(f||a==="%")&&(Pn[t]||~t.indexOf("adius")))return g=m?e.getBBox()[l?"width":"height"]:e[u],Gt(f?s/g*d:s/100*g);if(o[l?"width":"height"]=d+(h?a:n),_=n!=="rem"&&~t.indexOf("adius")||n==="em"&&e.appendChild&&!c?e:e.parentNode,m&&(_=(e.ownerSVGElement||{}).parentNode),(!_||_===Gn||!_.appendChild)&&(_=Gn.body),p=_._gsap,p&&f&&p.width&&l&&p.time===Ni.time&&!p.uncache)return Gt(s/p.width*d);if(f&&(t==="height"||t==="width")){var x=e.style[t];e.style[t]=d+n,g=e[u],x?e.style[t]=x:jn(e,t)}else(f||a==="%")&&!db[Ui(_,"display")]&&(o.position=Ui(e,"position")),_===e&&(o.position="static"),_.appendChild(pr),g=pr[u],_.removeChild(pr),o.position="absolute";return l&&f&&(p=_r(_),p.time=Ni.time,p.width=_[u]),Gt(h?g*s/d:g&&s?d/g*s:0)},bn=function(e,t,i,n){var s;return Au||Rc(),t in hn&&t!=="transform"&&(t=hn[t],~t.indexOf(",")&&(t=t.split(",")[0])),Pn[t]&&t!=="transform"?(s=ia(e,n),s=t!=="transformOrigin"?s[t]:s.svg?s.origin:yo(Ui(e,wi))+" "+s.zOrigin+"px"):(s=e.style[t],(!s||s==="auto"||n||~(s+"").indexOf("calc("))&&(s=Mo[t]&&Mo[t](e,t,i)||Ui(e,t)||Zf(e,t)||(t==="opacity"?1:0))),i&&!~(s+"").trim().indexOf(" ")?er(e,t,s,i)+i:s},fb=function(e,t,i,n){if(!i||i==="none"){var s=os(t,e,1),a=s&&Ui(e,s,1);a&&a!==i?(t=s,i=a):t==="borderColor"&&(i=Ui(e,"borderTopColor"))}var o=new Ai(this._pt,e.style,t,0,1,Mp),l=0,c=0,u,d,h,f,g,_,p,m,x,b,S,E;if(o.b=i,o.e=n,i+="",n+="",n.substring(0,6)==="var(--"&&(n=Ui(e,n.substring(4,n.indexOf(")")))),n==="auto"&&(_=e.style[t],e.style[t]=n,n=Ui(e,t)||n,_?e.style[t]=_:jn(e,t)),u=[i,n],pp(u),i=u[0],n=u[1],h=i.match(Gr)||[],E=n.match(Gr)||[],E.length){for(;d=Gr.exec(n);)p=d[0],x=n.substring(l,d.index),g?g=(g+1)%5:(x.substr(-5)==="rgba("||x.substr(-5)==="hsla(")&&(g=1),p!==(_=h[c++]||"")&&(f=parseFloat(_)||0,S=_.substr((f+"").length),p.charAt(1)==="="&&(p=Kr(f,p)+S),m=parseFloat(p),b=p.substr((m+"").length),l=Gr.lastIndex-b.length,b||(b=b||Oi.units[t]||S,l===n.length&&(n+=b,o.e+=b)),S!==b&&(f=er(e,t,_,b)||0),o._pt={_next:o._pt,p:x||c===1?x:",",s:f,c:m-f,m:g&&g<4||t==="zIndex"?Math.round:0});o.c=l<n.length?n.substring(l,n.length):""}else o.r=t==="display"&&n==="none"?Tp:Ep;return Wf.test(n)&&(o.e=0),this._pt=o,o},Ed={top:"0%",bottom:"100%",left:"0%",right:"100%",center:"50%"},pb=function(e){var t=e.split(" "),i=t[0],n=t[1]||"50%";return(i==="top"||i==="bottom"||n==="left"||n==="right")&&(e=i,i=n,n=e),t[0]=Ed[i]||i,t[1]=Ed[n]||n,t.join(" ")},mb=function(e,t){if(t.tween&&t.tween._time===t.tween._dur){var i=t.t,n=i.style,s=t.u,a=i._gsap,o,l,c;if(s==="all"||s===!0)n.cssText="",l=1;else for(s=s.split(","),c=s.length;--c>-1;)o=s[c],Pn[o]&&(l=1,o=o==="transformOrigin"?wi:Ut),jn(i,o);l&&(jn(i,Ut),a&&(a.svg&&i.removeAttribute("transform"),n.scale=n.rotate=n.translate="none",ia(i,1),a.uncache=1,Ap(n)))}},Mo={clearProps:function(e,t,i,n,s){if(s.data!=="isFromStart"){var a=e._pt=new Ai(e._pt,t,i,0,0,mb);return a.u=n,a.pr=-10,a.tween=s,e._props.push(i),1}}},ta=[1,0,0,1,0,0],Dp={},Lp=function(e){return e==="matrix(1, 0, 0, 1, 0, 0)"||e==="none"||!e},Td=function(e){var t=Ui(e,Ut);return Lp(t)?ta:t.substr(7).match(Vf).map(Gt)},Cu=function(e,t){var i=e._gsap||_r(e),n=e.style,s=Td(e),a,o,l,c;return i.svg&&e.getAttribute("transform")?(l=e.transform.baseVal.consolidate().matrix,s=[l.a,l.b,l.c,l.d,l.e,l.f],s.join(",")==="1,0,0,1,0,0"?ta:s):(s===ta&&!e.offsetParent&&e!==Zr&&!i.svg&&(l=n.display,n.display="block",a=e.parentNode,(!a||!e.offsetParent&&!e.getBoundingClientRect().width)&&(c=1,o=e.nextElementSibling,Zr.appendChild(e)),s=Td(e),l?n.display=l:jn(e,"display"),c&&(o?a.insertBefore(e,o):a?a.appendChild(e):Zr.removeChild(e))),t&&s.length>6?[s[0],s[1],s[4],s[5],s[12],s[13]]:s)},Cc=function(e,t,i,n,s,a){var o=e._gsap,l=s||Cu(e,!0),c=o.xOrigin||0,u=o.yOrigin||0,d=o.xOffset||0,h=o.yOffset||0,f=l[0],g=l[1],_=l[2],p=l[3],m=l[4],x=l[5],b=t.split(" "),S=parseFloat(b[0])||0,E=parseFloat(b[1])||0,A,v,M,R;i?l!==ta&&(v=f*p-g*_)&&(M=S*(p/v)+E*(-_/v)+(_*x-p*m)/v,R=S*(-g/v)+E*(f/v)-(f*x-g*m)/v,S=M,E=R):(A=Cp(e),S=A.x+(~b[0].indexOf("%")?S/100*A.width:S),E=A.y+(~(b[1]||b[0]).indexOf("%")?E/100*A.height:E)),n||n!==!1&&o.smooth?(m=S-c,x=E-u,o.xOffset=d+(m*f+x*_)-m,o.yOffset=h+(m*g+x*p)-x):o.xOffset=o.yOffset=0,o.xOrigin=S,o.yOrigin=E,o.smooth=!!n,o.origin=t,o.originIsAbsolute=!!i,e.style[wi]="0px 0px",a&&(Hn(a,o,"xOrigin",c,S),Hn(a,o,"yOrigin",u,E),Hn(a,o,"xOffset",d,o.xOffset),Hn(a,o,"yOffset",h,o.yOffset)),e.setAttribute("data-svg-origin",S+" "+E)},ia=function(e,t){var i=e._gsap||new _p(e);if("x"in i&&!t&&!i.uncache)return i;var n=e.style,s=i.scaleX<0,a="px",o="deg",l=getComputedStyle(e),c=Ui(e,wi)||"0",u,d,h,f,g,_,p,m,x,b,S,E,A,v,M,R,C,L,B,O,P,k,G,z,ee,W,Z,te,me,Pe,q,ie;return u=d=h=_=p=m=x=b=S=0,f=g=1,i.svg=!!(e.getCTM&&Pp(e)),l.translate&&((l.translate!=="none"||l.scale!=="none"||l.rotate!=="none")&&(n[Ut]=(l.translate!=="none"?"translate3d("+(l.translate+" 0 0").split(" ").slice(0,3).join(", ")+") ":"")+(l.rotate!=="none"?"rotate("+l.rotate+") ":"")+(l.scale!=="none"?"scale("+l.scale.split(" ").join(",")+") ":"")+(l[Ut]!=="none"?l[Ut]:"")),n.scale=n.rotate=n.translate="none"),v=Cu(e,i.svg),i.svg&&(i.uncache?(ee=e.getBBox(),c=i.xOrigin-ee.x+"px "+(i.yOrigin-ee.y)+"px",z=""):z=!t&&e.getAttribute("data-svg-origin"),Cc(e,z||c,!!z||i.originIsAbsolute,i.smooth!==!1,v)),E=i.xOrigin||0,A=i.yOrigin||0,v!==ta&&(L=v[0],B=v[1],O=v[2],P=v[3],u=k=v[4],d=G=v[5],v.length===6?(f=Math.sqrt(L*L+B*B),g=Math.sqrt(P*P+O*O),_=L||B?Or(B,L)*fr:0,x=O||P?Or(O,P)*fr+_:0,x&&(g*=Math.abs(Math.cos(x*Jr))),i.svg&&(u-=E-(E*L+A*O),d-=A-(E*B+A*P))):(ie=v[6],Pe=v[7],Z=v[8],te=v[9],me=v[10],q=v[11],u=v[12],d=v[13],h=v[14],M=Or(ie,me),p=M*fr,M&&(R=Math.cos(-M),C=Math.sin(-M),z=k*R+Z*C,ee=G*R+te*C,W=ie*R+me*C,Z=k*-C+Z*R,te=G*-C+te*R,me=ie*-C+me*R,q=Pe*-C+q*R,k=z,G=ee,ie=W),M=Or(-O,me),m=M*fr,M&&(R=Math.cos(-M),C=Math.sin(-M),z=L*R-Z*C,ee=B*R-te*C,W=O*R-me*C,q=P*C+q*R,L=z,B=ee,O=W),M=Or(B,L),_=M*fr,M&&(R=Math.cos(M),C=Math.sin(M),z=L*R+B*C,ee=k*R+G*C,B=B*R-L*C,G=G*R-k*C,L=z,k=ee),p&&Math.abs(p)+Math.abs(_)>359.9&&(p=_=0,m=180-m),f=Gt(Math.sqrt(L*L+B*B+O*O)),g=Gt(Math.sqrt(G*G+ie*ie)),M=Or(k,G),x=Math.abs(M)>2e-4?M*fr:0,S=q?1/(q<0?-q:q):0),i.svg&&(z=e.getAttribute("transform"),i.forceCSS=e.setAttribute("transform","")||!Lp(Ui(e,Ut)),z&&e.setAttribute("transform",z))),Math.abs(x)>90&&Math.abs(x)<270&&(s?(f*=-1,x+=_<=0?180:-180,_+=_<=0?180:-180):(g*=-1,x+=x<=0?180:-180)),t=t||i.uncache,i.x=u-((i.xPercent=u&&(!t&&i.xPercent||(Math.round(e.offsetWidth/2)===Math.round(-u)?-50:0)))?e.offsetWidth*i.xPercent/100:0)+a,i.y=d-((i.yPercent=d&&(!t&&i.yPercent||(Math.round(e.offsetHeight/2)===Math.round(-d)?-50:0)))?e.offsetHeight*i.yPercent/100:0)+a,i.z=h+a,i.scaleX=Gt(f),i.scaleY=Gt(g),i.rotation=Gt(_)+o,i.rotationX=Gt(p)+o,i.rotationY=Gt(m)+o,i.skewX=x+o,i.skewY=b+o,i.transformPerspective=S+a,(i.zOrigin=parseFloat(c.split(" ")[2])||!t&&i.zOrigin||0)&&(n[wi]=yo(c)),i.xOffset=i.yOffset=0,i.force3D=Oi.force3D,i.renderTransform=i.svg?gb:Rp?Np:_b,i.uncache=0,i},yo=function(e){return(e=e.split(" "))[0]+" "+e[1]},Sl=function(e,t,i){var n=ui(t);return Gt(parseFloat(t)+parseFloat(er(e,"x",i+"px",n)))+n},_b=function(e,t){t.z="0px",t.rotationY=t.rotationX="0deg",t.force3D=0,Np(e,t)},hr="0deg",Es="0px",dr=") ",Np=function(e,t){var i=t||this,n=i.xPercent,s=i.yPercent,a=i.x,o=i.y,l=i.z,c=i.rotation,u=i.rotationY,d=i.rotationX,h=i.skewX,f=i.skewY,g=i.scaleX,_=i.scaleY,p=i.transformPerspective,m=i.force3D,x=i.target,b=i.zOrigin,S="",E=m==="auto"&&e&&e!==1||m===!0;if(b&&(d!==hr||u!==hr)){var A=parseFloat(u)*Jr,v=Math.sin(A),M=Math.cos(A),R;A=parseFloat(d)*Jr,R=Math.cos(A),a=Sl(x,a,v*R*-b),o=Sl(x,o,-Math.sin(A)*-b),l=Sl(x,l,M*R*-b+b)}p!==Es&&(S+="perspective("+p+dr),(n||s)&&(S+="translate("+n+"%, "+s+"%) "),(E||a!==Es||o!==Es||l!==Es)&&(S+=l!==Es||E?"translate3d("+a+", "+o+", "+l+") ":"translate("+a+", "+o+dr),c!==hr&&(S+="rotate("+c+dr),u!==hr&&(S+="rotateY("+u+dr),d!==hr&&(S+="rotateX("+d+dr),(h!==hr||f!==hr)&&(S+="skew("+h+", "+f+dr),(g!==1||_!==1)&&(S+="scale("+g+", "+_+dr),x.style[Ut]=S||"translate(0, 0)"},gb=function(e,t){var i=t||this,n=i.xPercent,s=i.yPercent,a=i.x,o=i.y,l=i.rotation,c=i.skewX,u=i.skewY,d=i.scaleX,h=i.scaleY,f=i.target,g=i.xOrigin,_=i.yOrigin,p=i.xOffset,m=i.yOffset,x=i.forceCSS,b=parseFloat(a),S=parseFloat(o),E,A,v,M,R;l=parseFloat(l),c=parseFloat(c),u=parseFloat(u),u&&(u=parseFloat(u),c+=u,l+=u),l||c?(l*=Jr,c*=Jr,E=Math.cos(l)*d,A=Math.sin(l)*d,v=Math.sin(l-c)*-h,M=Math.cos(l-c)*h,c&&(u*=Jr,R=Math.tan(c-u),R=Math.sqrt(1+R*R),v*=R,M*=R,u&&(R=Math.tan(u),R=Math.sqrt(1+R*R),E*=R,A*=R)),E=Gt(E),A=Gt(A),v=Gt(v),M=Gt(M)):(E=d,M=h,A=v=0),(b&&!~(a+"").indexOf("px")||S&&!~(o+"").indexOf("px"))&&(b=er(f,"x",a,"px"),S=er(f,"y",o,"px")),(g||_||p||m)&&(b=Gt(b+g-(g*E+_*v)+p),S=Gt(S+_-(g*A+_*M)+m)),(n||s)&&(R=f.getBBox(),b=Gt(b+n/100*R.width),S=Gt(S+s/100*R.height)),R="matrix("+E+","+A+","+v+","+M+","+b+","+S+")",f.setAttribute("transform",R),x&&(f.style[Ut]=R)},vb=function(e,t,i,n,s){var a=360,o=ei(s),l=parseFloat(s)*(o&&~s.indexOf("rad")?fr:1),c=l-n,u=n+c+"deg",d,h;return o&&(d=s.split("_")[1],d==="short"&&(c%=a,c!==c%(a/2)&&(c+=c<0?a:-a)),d==="cw"&&c<0?c=(c+a*xd)%a-~~(c/a)*a:d==="ccw"&&c>0&&(c=(c-a*xd)%a-~~(c/a)*a)),e._pt=h=new Ai(e._pt,t,i,n,c,eb),h.e=u,h.u="deg",e._props.push(i),h},Ad=function(e,t){for(var i in t)e[i]=t[i];return e},xb=function(e,t,i){var n=Ad({},i._gsap),s="perspective,force3D,transformOrigin,svgOrigin",a=i.style,o,l,c,u,d,h,f,g;n.svg?(c=i.getAttribute("transform"),i.setAttribute("transform",""),a[Ut]=t,o=ia(i,1),jn(i,Ut),i.setAttribute("transform",c)):(c=getComputedStyle(i)[Ut],a[Ut]=t,o=ia(i,1),a[Ut]=c);for(l in Pn)c=n[l],u=o[l],c!==u&&s.indexOf(l)<0&&(f=ui(c),g=ui(u),d=f!==g?er(i,l,c,g):parseFloat(c),h=parseFloat(u),e._pt=new Ai(e._pt,o,l,d,h-d,Ac),e._pt.u=g||0,e._props.push(l));Ad(o,n)};Ti("padding,margin,Width,Radius",function(r,e){var t="Top",i="Right",n="Bottom",s="Left",a=(e<3?[t,i,n,s]:[t+s,t+i,n+i,n+s]).map(function(o){return e<2?r+o:"border"+o+r});Mo[e>1?"border"+r:r]=function(o,l,c,u,d){var h,f;if(arguments.length<4)return h=a.map(function(g){return bn(o,g,c)}),f=h.join(" "),f.split(h[0]).length===5?h[0]:f;h=(u+"").split(" "),f={},a.forEach(function(g,_){return f[g]=h[_]=h[_]||h[(_-1)/2|0]}),o.init(l,f,d)}});var Ip={name:"css",register:Rc,targetTest:function(e){return e.style&&e.nodeType},init:function(e,t,i,n,s){var a=this._props,o=e.style,l=i.vars.startAt,c,u,d,h,f,g,_,p,m,x,b,S,E,A,v,M,R;Au||Rc(),this.styles=this.styles||wp(e),M=this.styles.props,this.tween=i;for(_ in t)if(_!=="autoRound"&&(u=t[_],!(Di[_]&&gp(_,t,i,n,e,s)))){if(f=typeof u,g=Mo[_],f==="function"&&(u=u.call(i,n,e,s),f=typeof u),f==="string"&&~u.indexOf("random(")&&(u=Qs(u)),g)g(this,e,_,u,i)&&(v=1);else if(_.substr(0,2)==="--")c=(getComputedStyle(e).getPropertyValue(_)+"").trim(),u+="",qn.lastIndex=0,qn.test(c)||(p=ui(c),m=ui(u),m?p!==m&&(c=er(e,_,c,m)+m):p&&(u+=p)),this.add(o,"setProperty",c,u,n,s,0,0,_),a.push(_),M.push(_,0,o[_]);else if(f!=="undefined"){if(l&&_ in l?(c=typeof l[_]=="function"?l[_].call(i,n,e,s):l[_],ei(c)&&~c.indexOf("random(")&&(c=Qs(c)),ui(c+"")||c==="auto"||(c+=Oi.units[_]||ui(bn(e,_))||""),(c+"").charAt(1)==="="&&(c=bn(e,_))):c=bn(e,_),h=parseFloat(c),x=f==="string"&&u.charAt(1)==="="&&u.substr(0,2),x&&(u=u.substr(2)),d=parseFloat(u),_ in hn&&(_==="autoAlpha"&&(h===1&&bn(e,"visibility")==="hidden"&&d&&(h=0),M.push("visibility",0,o.visibility),Hn(this,o,"visibility",h?"inherit":"hidden",d?"inherit":"hidden",!d)),_!=="scale"&&_!=="transform"&&(_=hn[_],~_.indexOf(",")&&(_=_.split(",")[0]))),b=_ in Pn,b){if(this.styles.save(_),R=u,f==="string"&&u.substring(0,6)==="var(--"){if(u=Ui(e,u.substring(4,u.indexOf(")"))),u.substring(0,5)==="calc("){var C=e.style.perspective;e.style.perspective=u,u=Ui(e,"perspective"),C?e.style.perspective=C:jn(e,"perspective")}d=parseFloat(u)}if(S||(E=e._gsap,E.renderTransform&&!t.parseTransform||ia(e,t.parseTransform),A=t.smoothOrigin!==!1&&E.smooth,S=this._pt=new Ai(this._pt,o,Ut,0,1,E.renderTransform,E,0,-1),S.dep=1),_==="scale")this._pt=new Ai(this._pt,E,"scaleY",E.scaleY,(x?Kr(E.scaleY,x+d):d)-E.scaleY||0,Ac),this._pt.u=0,a.push("scaleY",_),_+="X";else if(_==="transformOrigin"){M.push(wi,0,o[wi]),u=pb(u),E.svg?Cc(e,u,0,A,0,this):(m=parseFloat(u.split(" ")[2])||0,m!==E.zOrigin&&Hn(this,E,"zOrigin",E.zOrigin,m),Hn(this,o,_,yo(c),yo(u)));continue}else if(_==="svgOrigin"){Cc(e,u,1,A,0,this);continue}else if(_ in Dp){vb(this,E,_,h,x?Kr(h,x+u):u);continue}else if(_==="smoothOrigin"){Hn(this,E,"smooth",E.smooth,u);continue}else if(_==="force3D"){E[_]=u;continue}else if(_==="transform"){xb(this,u,e);continue}}else _ in o||(_=os(_)||_);if(b||(d||d===0)&&(h||h===0)&&!jy.test(u)&&_ in o)p=(c+"").substr((h+"").length),d||(d=0),m=ui(u)||(_ in Oi.units?Oi.units[_]:p),p!==m&&(h=er(e,_,c,m)),this._pt=new Ai(this._pt,b?E:o,_,h,(x?Kr(h,x+d):d)-h,!b&&(m==="px"||_==="zIndex")&&t.autoRound!==!1?nb:Ac),this._pt.u=m||0,b&&R!==u?(this._pt.b=c,this._pt.e=R,this._pt.r=ib):p!==m&&m!=="%"&&(this._pt.b=c,this._pt.r=tb);else if(_ in o)fb.call(this,e,_,c,x?x+u:u);else if(_ in e)this.add(e,_,c||e[_],x?x+u:u,n,s);else if(_!=="parseTransform"){_u(_,u);continue}b||(_ in o?M.push(_,0,o[_]):typeof e[_]=="function"?M.push(_,2,e[_]()):M.push(_,1,c||e[_])),a.push(_)}}v&&yp(this)},render:function(e,t){if(t.tween._time||!wu())for(var i=t._pt;i;)i.r(e,i.d),i=i._next;else t.styles.revert()},get:bn,aliases:hn,getSetter:function(e,t,i){var n=hn[t];return n&&n.indexOf(",")<0&&(t=n),t in Pn&&t!==wi&&(e._gsap.x||bn(e,"x"))?i&&vd===i?t==="scale"?ob:ab:(vd=i||{})&&(t==="scale"?lb:cb):e.style&&!fu(e.style[t])?rb:~t.indexOf("-")?sb:Eu(e,t)},core:{_removeProperty:jn,_getMatrix:Cu}};Ri.utils.checkPrefix=os;Ri.core.getStyleSaver=wp;(function(r,e,t,i){var n=Ti(r+","+e+","+t,function(s){Pn[s]=1});Ti(e,function(s){Oi.units[s]="deg",Dp[s]=1}),hn[n[13]]=r+","+e,Ti(i,function(s){var a=s.split(":");hn[a[1]]=n[a[0]]})})("x,y,z,scale,scaleX,scaleY,xPercent,yPercent","rotation,rotationX,rotationY,skewX,skewY","transform,transformOrigin,svgOrigin,force3D,smoothOrigin,transformPerspective","0:translateX,1:translateY,2:translateZ,8:rotate,8:rotationZ,8:rotateZ,9:rotateX,10:rotateY");Ti("x,y,z,top,right,bottom,left,width,height,fontSize,padding,margin,perspective",function(r){Oi.units[r]="px"});Ri.registerPlugin(Ip);var Rt=Ri.registerPlugin(Ip)||Ri;Rt.core.Tween;async function Up(r){const e=await fetch(r);if(!e.ok)throw new Error(`HTTP ${e.status} for ${r}`);const t=await e.arrayBuffer(),i=new Uint8Array(t);if(i.length>=2&&i[0]===31&&i[1]===139){const n=new DecompressionStream("gzip"),s=new Blob([t]).stream().pipeThrough(n);return await new Response(s).arrayBuffer()}return t}async function Sb(r){const e=await fetch(`${r}data/catalog_manifest.json`);if(!e.ok)throw new Error(`Manifest HTTP ${e.status}`);return await e.json()}async function Mb(r,e){const t=await Up(`${r}data/${e}`),i=new DataView(t),n=String.fromCharCode(i.getUint8(0),i.getUint8(1),i.getUint8(2),i.getUint8(3));if(n!=="AETG")throw new Error(`Invalid Gaia chunk magic "${n}" in ${e}`);const s=i.getUint32(8,!0),a=i.getUint32(12,!0),o=i.getFloat32(16,!0),l=i.getFloat32(20,!0);let c=32;const u=s*3*2,d=new Int16Array(t,c,s*3);c+=u;const h=s*3,f=new Int8Array(t,c,s*3);c+=h;const g=new Uint8Array(t,c,s*4);return{tier:a,count:s,maxPc:o,velMax:l,pos:d,vel:f,props:g}}async function yb(r){const e=await Up(`${r}data/wide_binaries.bin.gz`),i=new DataView(e).getUint32(0,!0);return new Float32Array(e,4,i*6)}async function bb(r){const e=await fetch(`${r}data/sparc_galaxies.json`);return e.ok?await e.json():[]}async function Eb(r){const e=await fetch(`${r}data/searchable_stars.json`);return e.ok?await e.json():[]}class Tb{exports=null;readyPromise=null;isWasmActive=!1;async init(e){return this.readyPromise?this.readyPromise:(this.readyPromise=(async()=>{try{const t=`${e}wasm/aeterna_cosmos_wasm.wasm`,i=await fetch(t);if(!i.ok)throw new Error(`WASM HTTP ${i.status}`);let n;if(typeof WebAssembly.instantiateStreaming=="function")try{n=(await WebAssembly.instantiateStreaming(i.clone(),{})).instance}catch{const s=await i.arrayBuffer();n=(await WebAssembly.instantiate(s,{})).instance}else{const s=await i.arrayBuffer();n=(await WebAssembly.instantiate(s,{})).instance}return this.exports=n.exports,this.isWasmActive=!0,!0}catch(t){return console.warn("[AETERNA WASM] Falling back to JS mirror:",t),this.isWasmActive=!1,!1}})(),this.readyPromise)}readOut(e){if(!this.exports)return new Float64Array(e);const t=this.exports.get_out_ptr();return new Float64Array(this.exports.memory.buffer,t,e)}evalTon618(e,t){if(this.exports){const n=this.exports.compute_ton618(e,t),s=this.readOut(n);return{rsAu:s[0],rsKm:s[1],tidalG:s[2],freeFallRsDays:s[3],freeFallInfDays:s[4],hawkingTempK:s[5],lqgAreaGapM2:s[6],lqgBounceM:s[7],log10BoussoQubits:s[8],mssScramblingDays:s[9],gjwDeltaV:s[10]}}const i=e*19.73;return{rsAu:i,rsKm:i*1496e5,tidalG:114e-14*Math.pow(40.7/e,2)/Math.pow(Math.max(1.001,t),3),freeFallRsDays:7.29*(e/40.7),freeFallInfDays:3.09*(e/40.7),hawkingTempK:152e-20*(40.7/e),lqgAreaGapM2:135056081e-77,lqgBounceM:209e-21*Math.cbrt(e/40.7),log10BoussoQubits:98.4+2*Math.log10(e/40.7),mssScramblingDays:2099.39*(e/40.7),gjwDeltaV:-3.133285}}evalWideBinary(e,t=1.6){if(this.exports){const a=this.exports.compute_wide_binary_gravity(e,t),o=this.readOut(a);return{aNewton:o[0],aOverA0:o[1],vCircKms:o[2],mondBoost:o[3],gaiaDr4ObservedRatio:o[4]}}const i=Math.max(1,e)*149597870700,n=66743e-15*t*198847e25/(i*i),s=n/12e-11;return{aNewton:n,aOverA0:s,vCircKms:Math.sqrt(887.128*t/Math.max(1,e)),mondBoost:s<1?1.196:1+.196/(1+s),gaiaDr4ObservedRatio:s<1?1.054:1.002}}evalStarPhysics(e,t,i){if(this.exports){const o=this.exports.compute_star_physics(e,t,i),l=this.readOut(o);return{tEffK:l[0],luminositySolar:l[1],radiusSolar:l[2],parallaxMas:l[3]}}const n=Math.max(-.4,Math.min(4.5,e)),s=4600*(1/(.92*n+1.7)+1/(.92*n+.62)),a=Math.pow(10,.4*(4.67-t));return{tEffK:s,luminositySolar:a,radiusSolar:Math.sqrt(a)*Math.pow(5772/s,2),parallaxMas:1e3/Math.max(.1,i)}}evalSparcRar(e){if(this.exports){const n=this.exports.compute_sparc_rar(e),s=this.readOut(n);return{gObs:s[0],boostRatio:s[1]}}const t=Math.max(1e-14,e),i=t/Math.max(1e-12,1-Math.exp(-Math.sqrt(t/12e-11)));return{gObs:i,boostRatio:i/t}}}const Pc=new Tb,Ab=`
precision highp float;

attribute vec3 aPos;    // Normalized Int16 [-1, 1] (signed-sqrt packed)
attribute vec3 aVel;    // Normalized Int8  [-1, 1] (km/s / 120)
attribute vec4 aProps;  // Normalized Uint8 [0, 1]: x=bp_rp, y=abs_mg, z=app_g, w=flags

uniform float uMaxPc;
uniform float uVelMax;
uniform float uTimeYears;
uniform float uPixelRatio;
uniform float uOpacity;
uniform float uBrightness;
uniform float uSpectralFilter; // -1.0 = all, 0..7 = spectral class, 9.0 = wide binaries only

varying vec3 vColor;
varying float vAlpha;
varying float vSpike;

vec3 planckColorFromBpRp(float bpRp) {
  // Accurate Gaia BP-RP -> Planckian blackbody RGB
  float t = clamp((bpRp + 0.45) / 4.25, 0.0, 1.0);
  vec3 cOB = vec3(0.56, 0.74, 1.00); // Electric sapphire O/B
  vec3 cA  = vec3(0.86, 0.92, 1.00); // Diamond white A
  vec3 cF  = vec3(1.00, 0.97, 0.91); // Crisp warm white F
  vec3 cG  = vec3(1.00, 0.88, 0.65); // Solar gold G
  vec3 cK  = vec3(1.00, 0.67, 0.36); // Amber K
  vec3 cM  = vec3(1.00, 0.40, 0.24); // Ruby M-dwarf

  if (t < 0.14) return mix(cOB, cA, t / 0.14);
  if (t < 0.28) return mix(cA, cF, (t - 0.14) / 0.14);
  if (t < 0.42) return mix(cF, cG, (t - 0.28) / 0.14);
  if (t < 0.64) return mix(cG, cK, (t - 0.42) / 0.22);
  return mix(cK, cM, (t - 0.64) / 0.36);
}

void main() {
  float flagsRaw = floor(aProps.w * 255.0 + 0.5);
  float specClass = floor(flagsRaw / 16.0);
  float isBinary = mod(floor(flagsRaw / 4.0), 2.0);

  // Spectral / Wide-binary filter
  if (uSpectralFilter >= 0.0) {
    if (uSpectralFilter > 8.5) {
      if (isBinary < 0.5) {
        gl_Position = vec4(2.0, 2.0, 2.0, 1.0);
        gl_PointSize = 0.0;
        return;
      }
    } else if (abs(specClass - uSpectralFilter) > 0.25) {
      gl_Position = vec4(2.0, 2.0, 2.0, 1.0);
      gl_PointSize = 0.0;
      return;
    }
  }

  // Unpack signed-sqrt galactic Cartesian position (parsecs)
  vec3 posPc = sign(aPos) * aPos * aPos * uMaxPc;

  // Apply real 3D proper motion time-warp (1 km/s = 1.022712e-6 pc/yr)
  vec3 velKms = aVel * uVelMax;
  posPc += velKms * uTimeYears * 1.022712e-6;

  vec4 mvPosition = modelViewMatrix * vec4(posPc, 1.0);
  float camDist = max(0.05, -mvPosition.z);

  float bpRp = aProps.x * 5.6 - 0.6;
  float absMg = aProps.y * 22.0 - 6.0;

  // Physical luminosity scaling — crisp jewel-like optical stars without additive whiteout
  float lumFactor = clamp((11.5 - absMg) / 14.0, 0.04, 1.25);
  float size = (0.85 + lumFactor * 3.4) * (24.0 / pow(camDist + 5.0, 0.72));

  // Highlight wide binaries slightly when filtered
  if (uSpectralFilter > 8.5) {
    size *= 1.85;
  }

  gl_PointSize = clamp(size * uPixelRatio, 0.85 * uPixelRatio, 26.0 * uPixelRatio);
  gl_Position = projectionMatrix * mvPosition;

  vColor = planckColorFromBpRp(bpRp);
  float hotBoost = smoothstep(2.0, -2.5, absMg);
  vColor = mix(vColor, vec3(1.0), hotBoost * 0.22);

  float distFade = clamp(1.05 - camDist / 1100.0, 0.10, 1.0);
  vAlpha = clamp((0.04 + pow(lumFactor, 1.65) * 0.58) * distFade * uOpacity * uBrightness, 0.0, 0.85);
  vSpike = smoothstep(8.0 * uPixelRatio, 18.0 * uPixelRatio, gl_PointSize) * smoothstep(3.5, -1.5, absMg);
}
`,wb=`
precision highp float;

varying vec3 vColor;
varying float vAlpha;
varying float vSpike;

void main() {
  vec2 uv = gl_PointCoord - vec2(0.5);
  float r = length(uv);
  if (r > 0.5) discard;

  // Optical Airy-disk core + controlled atmospheric/bloom halo
  float core = exp(-r * r * 68.0);
  float halo = exp(-r * 8.5) * 0.24;

  // Subtle 4-point JWST/Hubble optical diffraction spikes on luminous giants
  float spike = 0.0;
  if (vSpike > 0.02) {
    float sx = exp(-abs(uv.y) * 48.0) * exp(-abs(uv.x) * 4.5);
    float sy = exp(-abs(uv.x) * 48.0) * exp(-abs(uv.y) * 4.5);
    spike = (sx + sy) * 0.36 * vSpike;
  }

  float intensity = core + halo + spike;
  vec3 col = mix(vColor, vec3(1.0, 0.99, 0.96), clamp(core * 0.72, 0.0, 1.0));
  gl_FragColor = vec4(col * intensity, clamp(intensity * vAlpha, 0.0, 1.0));
}
`,Rb=`
varying vec2 vUv;
varying vec3 vNormalWorld;
varying vec3 vPosWorld;

void main() {
  vUv = uv;
  vec4 wp = modelMatrix * vec4(position, 1.0);
  vPosWorld = wp.xyz;
  vNormalWorld = normalize(mat3(modelMatrix) * normal);
  gl_Position = projectionMatrix * viewMatrix * wp;
}
`,Cb=`
precision highp float;

uniform sampler2D uDayMap;
uniform sampler2D uNightMap;
uniform sampler2D uCloudsMap;
uniform sampler2D uNormalMap;
uniform vec3 uSunDir;
uniform float uTime;

varying vec2 vUv;
varying vec3 vNormalWorld;
varying vec3 vPosWorld;

// Screen-space derivative cotangent frame (Schueler) for seam-free tangent-space normal mapping
mat3 cotangentFrame(vec3 N, vec3 p, vec2 uv) {
  vec3 dp1 = dFdx(p);
  vec3 dp2 = dFdy(p);
  vec2 duv1 = dFdx(uv);
  vec2 duv2 = dFdy(uv);

  vec3 dp2perp = cross(dp2, N);
  vec3 dp1perp = cross(N, dp1);
  vec3 T = dp2perp * duv1.x + dp1perp * duv2.x;
  vec3 B = dp2perp * duv1.y + dp1perp * duv2.y;

  float invmax = inversesqrt(max(dot(T, T), dot(B, B)) + 1e-8);
  return mat3(T * invmax, B * invmax, N);
}

void main() {
  vec3 N = normalize(vNormalWorld);
  vec3 L = normalize(uSunDir);
  vec3 V = normalize(cameraPosition - vPosWorld);

  vec3 dayCol = texture2D(uDayMap, vUv).rgb;
  vec3 nightCol = texture2D(uNightMap, vUv).rgb;

  // Mask mirror-flat oceans vs continental terrain
  float oceanMask = smoothstep(0.06, 0.28, dayCol.b - dayCol.r * 0.86) * step(dayCol.r, 0.52);

  // Tangent-space 4K Sobel mountain relief applied ONLY on continents (oceans stay mirror-flat!)
  mat3 TBN = cotangentFrame(N, vPosWorld, vUv);
  vec3 mapN = texture2D(uNormalMap, vUv).xyz * 2.0 - 1.0;
  mapN.xy *= (1.0 - oceanMask) * 1.15;
  vec3 Nland = normalize(TBN * normalize(mapN));
  vec3 Nsurf = normalize(mix(Nland, N, oceanMask));

  float ndotlGeom = dot(N, L);
  float ndotlRelief = dot(Nsurf, L);
  float dayMix = smoothstep(-0.16, 0.22, ndotlGeom);
  float twilight = exp(-pow((ndotlGeom + 0.015) * 7.4, 2.0));

  // Moving 8K clouds + real sun-projected cloud shadows onto Earth surface
  vec2 cloudUv = vec2(fract(vUv.x + uTime * 0.0018), vUv.y);
  float clouds = texture2D(uCloudsMap, cloudUv).r;

  // Project L into local UV tangent space for realistic cloud-cast shadow offset
  vec3 Tdir = normalize(TBN[0]);
  vec3 Bdir = normalize(TBN[1]);
  vec2 sunUvOffset = vec2(dot(L, Tdir), dot(L, Bdir)) * 0.00135;
  vec2 shadowUv = vec2(fract(cloudUv.x - sunUvOffset.x), clamp(cloudUv.y - sunUvOffset.y, 0.002, 0.998));
  float cloudShadowSample = texture2D(uCloudsMap, shadowUv).r;
  float cloudShadow = 1.0 - cloudShadowSample * smoothstep(0.02, 0.45, ndotlGeom) * 0.42;

  // Crisp ocean specular glint (strictly unperturbed flat N on water!)
  vec3 H = normalize(L + V);
  float spec = pow(max(dot(N, H), 0.0), 64.0) * oceanMask * dayMix * (1.0 - clouds * 0.82) * 0.56;

  // Compose sunlit terrain + real Sobel relief + cloud shadows + bright sunlit cloud layer
  float diffuse = max(ndotlRelief, 0.0);
  vec3 litGround = dayCol * (0.08 + diffuse * 1.24) * cloudShadow + vec3(spec);

  // Clouds lit softly by geometric normal + warm sunset tint near terminator
  float cloudDiff = max(ndotlGeom, 0.0);
  vec3 cloudColor = mix(vec3(0.96, 0.98, 1.0), vec3(1.0, 0.64, 0.38), twilight * 0.55);
  vec3 litClouds = cloudColor * (0.12 + cloudDiff * 1.12);
  vec3 litDay = mix(litGround, litClouds, smoothstep(0.10, 0.92, clouds) * 0.84);

  // Glowing golden NASA Black Marble city lights on night hemisphere (occluded by thick clouds)
  vec3 litNight = nightCol * vec3(1.28, 0.92, 0.50) * (1.0 - clouds * 0.62) * 1.42;

  vec3 color = mix(litNight, litDay, dayMix);

  // Golden-amber Rayleigh-Mie twilight band + cobalt atmospheric limb
  color += vec3(0.96, 0.40, 0.14) * twilight * 0.24;
  float fresnel = pow(1.0 - max(dot(N, V), 0.0), 3.8);
  color += vec3(0.24, 0.60, 1.0) * fresnel * (0.22 + 0.78 * dayMix) * 0.88;

  gl_FragColor = vec4(color, 1.0);
}
`,wd=`
varying vec2 vUv;
varying vec3 vNormalWorld;
varying vec3 vPosWorld;

void main() {
  vUv = uv;
  vec4 wp = modelMatrix * vec4(position, 1.0);
  vPosWorld = wp.xyz;
  vNormalWorld = normalize(mat3(modelMatrix) * normal);
  gl_Position = projectionMatrix * viewMatrix * wp;
}
`,Rd=`
precision highp float;

uniform sampler2D uAlbedoMap;
uniform sampler2D uNormalMap;
uniform vec3 uSunDir;
uniform vec3 uAtmoColor;
uniform float uAtmoStrength;
uniform float uNormalScale;

varying vec2 vUv;
varying vec3 vNormalWorld;
varying vec3 vPosWorld;

mat3 cotangentFrame(vec3 N, vec3 p, vec2 uv) {
  vec3 dp1 = dFdx(p);
  vec3 dp2 = dFdy(p);
  vec2 duv1 = dFdx(uv);
  vec2 duv2 = dFdy(uv);

  vec3 dp2perp = cross(dp2, N);
  vec3 dp1perp = cross(N, dp1);
  vec3 T = dp2perp * duv1.x + dp1perp * duv2.x;
  vec3 B = dp2perp * duv1.y + dp1perp * duv2.y;

  float invmax = inversesqrt(max(dot(T, T), dot(B, B)) + 1e-8);
  return mat3(T * invmax, B * invmax, N);
}

void main() {
  vec3 N = normalize(vNormalWorld);
  vec3 L = normalize(uSunDir);
  vec3 V = normalize(cameraPosition - vPosWorld);

  vec3 albedo = texture2D(uAlbedoMap, vUv).rgb;
  mat3 TBN = cotangentFrame(N, vPosWorld, vUv);
  vec3 mapN = texture2D(uNormalMap, vUv).xyz * 2.0 - 1.0;
  mapN.xy *= uNormalScale;
  vec3 Nsurf = normalize(TBN * normalize(mapN));

  // Self-shadow horizon mask prevents relief normals from lighting the night hemisphere
  float horizon = smoothstep(-0.08, 0.14, dot(N, L));
  float diff = max(dot(Nsurf, L), 0.0) * horizon;

  // Subtle dusty Oren-Nayar rim lift on lit side (regolith back-scattering)
  float ndotv = max(dot(N, V), 0.0);
  float regolith = pow(1.0 - ndotv, 1.8) * max(dot(N, L), 0.0) * 0.12;

  vec3 col = albedo * (0.035 + diff * 1.32 + regolith);

  // Optional thin atmospheric haze (e.g. Mars salmon dust limb)
  if (uAtmoStrength > 0.001) {
    float rim = pow(1.0 - ndotv, 3.6);
    float dayRim = smoothstep(-0.25, 0.55, dot(N, L));
    col += uAtmoColor * rim * dayRim * uAtmoStrength;
  }

  gl_FragColor = vec4(col, 1.0);
}
`,Pb=`
varying vec2 vUv;
varying vec3 vPosWorld;

void main() {
  vUv = uv;
  vec4 wp = modelMatrix * vec4(position, 1.0);
  vPosWorld = wp.xyz;
  gl_Position = projectionMatrix * viewMatrix * wp;
}
`,Db=`
precision highp float;

uniform sampler2D uRingMap;
uniform vec3 uPlanetCenter;
uniform float uPlanetRadius;
uniform vec3 uSunDir;

varying vec2 vUv;
varying vec3 vPosWorld;

void main() {
  vec4 tex = texture2D(uRingMap, vUv);
  if (tex.a < 0.015) discard;

  // Analytic ray-sphere intersection from ring fragment toward the Sun
  vec3 L = normalize(uSunDir);
  vec3 oc = vPosWorld - uPlanetCenter;
  float proj = dot(oc, L);
  float shadow = 1.0;

  // Only fragments on the anti-solar side of Saturn can fall in Saturn's umbra
  if (proj < 0.0) {
    vec3 closest = oc - L * proj;
    float d = length(closest);
    // Crisp Cassini umbra with realistic penumbra transition
    shadow = smoothstep(uPlanetRadius * 0.96, uPlanetRadius * 1.03, d);
  }

  // Subtle ice-particle phase illumination
  vec3 V = normalize(cameraPosition - vPosWorld);
  float phase = 0.88 + 0.16 * max(dot(V, L), 0.0);
  vec3 lit = tex.rgb * vec3(1.06, 0.99, 0.90) * phase * (0.055 + 0.945 * shadow);

  gl_FragColor = vec4(lit, tex.a * 0.95);
}
`,Lb=`
varying vec3 vNormalWorld;
varying vec3 vPosWorld;

void main() {
  vec4 wp = modelMatrix * vec4(position, 1.0);
  vPosWorld = wp.xyz;
  vNormalWorld = normalize(mat3(modelMatrix) * normal);
  gl_Position = projectionMatrix * viewMatrix * wp;
}
`,Nb=`
precision highp float;
uniform vec3 uSunDir;
uniform vec3 uGlowColor;
varying vec3 vNormalWorld;
varying vec3 vPosWorld;

void main() {
  vec3 N = normalize(vNormalWorld);
  vec3 V = normalize(cameraPosition - vPosWorld);
  float rim = pow(1.0 - max(dot(N, V), 0.0), 3.3);
  float sunSide = smoothstep(-0.42, 0.65, dot(N, normalize(uSunDir)));
  float alpha = rim * (0.24 + 0.76 * sunSide) * 0.78;
  gl_FragColor = vec4(uGlowColor * 1.35, alpha);
}
`,Ib=`
varying vec2 vUv;
varying vec3 vNormalWorld;
varying vec3 vPosWorld;

void main() {
  vUv = uv;
  vec4 wp = modelMatrix * vec4(position, 1.0);
  vPosWorld = wp.xyz;
  vNormalWorld = normalize(mat3(modelMatrix) * normal);
  gl_Position = projectionMatrix * viewMatrix * wp;
}
`,Ub=`
precision highp float;
uniform sampler2D uSunMap;
uniform float uTime;
varying vec2 vUv;
varying vec3 vNormalWorld;
varying vec3 vPosWorld;

void main() {
  vec2 uv1 = vec2(fract(vUv.x + uTime * 0.008), vUv.y);
  vec2 uv2 = vec2(fract(vUv.x - uTime * 0.005), fract(vUv.y + 0.03 * sin(uTime * 0.4 + vUv.x * 12.0)));
  vec3 tex = texture2D(uSunMap, uv1).rgb * 0.72 + texture2D(uSunMap, uv2).rgb * 0.42;

  vec3 N = normalize(vNormalWorld);
  vec3 V = normalize(cameraPosition - vPosWorld);
  float fresnel = pow(1.0 - max(dot(N, V), 0.0), 2.4);

  vec3 core = tex * vec3(1.38, 1.04, 0.62);
  vec3 limb = vec3(1.0, 0.42, 0.08) * fresnel * 1.1;
  gl_FragColor = vec4(core + limb, 1.0);
}
`,Cd=`
varying vec3 vObjPos;
varying vec3 vNormalWorld;
varying vec3 vPosWorld;

void main() {
  vObjPos = normalize(position);
  vec4 wp = modelMatrix * vec4(position, 1.0);
  vPosWorld = wp.xyz;
  vNormalWorld = normalize(mat3(modelMatrix) * normal);
  gl_Position = projectionMatrix * viewMatrix * wp;
}
`,Pd=`
precision highp float;

uniform float uTime;
uniform vec3 uBaseColor;
uniform float uSeed;

varying vec3 vObjPos;
varying vec3 vNormalWorld;
varying vec3 vPosWorld;

float hash31(vec3 p) {
  p = fract(p * vec3(443.897, 441.423, 437.195));
  p += dot(p, p.yzx + 19.19);
  return fract((p.x + p.y) * p.z);
}

float noise3(vec3 p) {
  vec3 i = floor(p);
  vec3 f = fract(p);
  f = f * f * (3.0 - 2.0 * f);
  return mix(
    mix(
      mix(hash31(i + vec3(0,0,0)), hash31(i + vec3(1,0,0)), f.x),
      mix(hash31(i + vec3(0,1,0)), hash31(i + vec3(1,1,0)), f.x),
      f.y
    ),
    mix(
      mix(hash31(i + vec3(0,0,1)), hash31(i + vec3(1,0,1)), f.x),
      mix(hash31(i + vec3(0,1,1)), hash31(i + vec3(1,1,1)), f.x),
      f.y
    ),
    f.z
  );
}

float fbm3(vec3 p) {
  float v = 0.0;
  float amp = 0.5;
  for (int i = 0; i < 5; i++) {
    v += amp * noise3(p);
    p = p * 2.08 + vec3(11.3, 7.1, 5.7);
    amp *= 0.5;
  }
  return v;
}

void main() {
  vec3 p = vObjPos * 5.2 + vec3(uSeed * 13.7);
  float t = uTime * 0.14;

  // Multi-scale boiling plasma convection cells + granulation
  float warp = fbm3(p * 0.75 + vec3(t, -t * 0.6, t * 0.4));
  float gran = fbm3(p * 2.4 + vec3(warp * 2.2) + vec3(-t * 0.8, t * 0.5, 0.0));
  float fine = fbm3(p * 6.5 + vec3(gran * 1.4, -t * 1.2, 0.0));

  // Magnetized starspots (dark umbra) & incandescent flare faculae
  float spotField = fbm3(p * 0.85 - vec3(t * 0.12));
  float sunspot = smoothstep(0.31, 0.20, spotField);
  float facula = smoothstep(0.68, 0.86, gran * 0.65 + fine * 0.45);

  vec3 N = normalize(vNormalWorld);
  vec3 V = normalize(cameraPosition - vPosWorld);
  float mu = max(dot(N, V), 0.0);
  // Physical Eddington limb darkening
  float limb = 0.24 + 0.76 * pow(mu, 0.52);
  float rimFlare = pow(1.0 - mu, 3.2) * (0.45 + 0.55 * gran);

  float hotBlue = smoothstep(0.58, 0.90, uBaseColor.b);
  vec3 coolDark = uBaseColor * vec3(0.38, 0.22, 0.14);
  vec3 hotDark = uBaseColor * vec3(0.56, 0.68, 0.92);
  vec3 darkPlasma = mix(coolDark, hotDark, hotBlue);
  vec3 hotPlasma = mix(uBaseColor * 1.28, vec3(1.0, 0.99, 0.98), 0.64);

  vec3 col = mix(darkPlasma, uBaseColor * 1.14, smoothstep(0.26, 0.74, gran));
  col = mix(col, hotPlasma, facula * 0.80);
  col = mix(col, darkPlasma * mix(0.28, 0.68, hotBlue), sunspot * (0.76 - hotBlue * 0.42));

  col = col * limb + uBaseColor * rimFlare * 0.85;
  gl_FragColor = vec4(col, 1.0);
}
`,Dc=`
varying vec2 vUv;
void main() {
  vUv = uv;
  gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0);
}
`,Lc=`
precision highp float;

uniform float uTime;
uniform vec3 uColor;
uniform float uIntensity;

varying vec2 vUv;

float hash21(vec2 p) {
  p = fract(p * vec2(123.34, 456.21));
  p += dot(p, p + 45.32);
  return fract(p.x * p.y);
}

float noise2(vec2 p) {
  vec2 i = floor(p);
  vec2 f = fract(p);
  f = f * f * (3.0 - 2.0 * f);
  return mix(
    mix(hash21(i), hash21(i + vec2(1.0, 0.0)), f.x),
    mix(hash21(i + vec2(0.0, 1.0)), hash21(i + vec2(1.0, 1.0)), f.x),
    f.y
  );
}

void main() {
  vec2 p = (vUv - 0.5) * 2.0;
  float r = length(p);
  if (r >= 1.0) discard;

  float edge = pow(max(0.0, 1.0 - r), 2.4);
  float ang = atan(p.y, p.x);

  float rays = 0.68 + 0.32 * noise2(vec2(ang * 7.0, r * 3.2 - uTime * 0.25))
             + 0.22 * noise2(vec2(ang * 15.0 + 3.1, r * 5.0 - uTime * 0.42));

  float innerGlow = exp(-r * 5.4) * 1.35;
  float outerCorona = exp(-r * 2.8) * rays * 0.46;
  float streak = exp(-abs(p.y) * 44.0) * exp(-abs(p.x) * 2.4) * 0.48;

  float total = (innerGlow + outerCorona + streak) * edge * uIntensity;
  vec3 col = mix(uColor, vec3(1.0, 0.98, 0.95), clamp(innerGlow * 0.65, 0.0, 1.0));
  gl_FragColor = vec4(col * total, clamp(total, 0.0, 1.0));
}
`,Ob=`
varying vec3 vObjPos;
varying vec3 vNormalWorld;
varying vec3 vPosWorld;

void main() {
  vObjPos = normalize(position);
  vec4 wp = modelMatrix * vec4(position, 1.0);
  vPosWorld = wp.xyz;
  vNormalWorld = normalize(mat3(modelMatrix) * normal);
  gl_Position = projectionMatrix * viewMatrix * wp;
}
`,Fb=`
precision highp float;

uniform vec3 uStarPos;
uniform vec3 uStarColor;
uniform float uTime;
uniform float uSeed;
uniform float uTeqK;
uniform float uIsGasGiant;

varying vec3 vObjPos;
varying vec3 vNormalWorld;
varying vec3 vPosWorld;

float hash31(vec3 p) {
  p = fract(p * vec3(443.897, 441.423, 437.195));
  p += dot(p, p.yzx + 19.19);
  return fract((p.x + p.y) * p.z);
}

float noise3(vec3 p) {
  vec3 i = floor(p);
  vec3 f = fract(p);
  f = f * f * (3.0 - 2.0 * f);
  return mix(
    mix(
      mix(hash31(i + vec3(0,0,0)), hash31(i + vec3(1,0,0)), f.x),
      mix(hash31(i + vec3(0,1,0)), hash31(i + vec3(1,1,0)), f.x),
      f.y
    ),
    mix(
      mix(hash31(i + vec3(0,0,1)), hash31(i + vec3(1,0,1)), f.x),
      mix(hash31(i + vec3(0,1,1)), hash31(i + vec3(1,1,1)), f.x),
      f.y
    ),
    f.z
  );
}

float fbm3(vec3 p) {
  float v = 0.0;
  float amp = 0.5;
  for (int i = 0; i < 5; i++) {
    v += amp * noise3(p);
    p = p * 2.04 + vec3(9.2, 4.7, 6.3);
    amp *= 0.5;
  }
  return v;
}

void main() {
  vec3 N = normalize(vNormalWorld);
  vec3 L = normalize(uStarPos - vPosWorld);
  vec3 V = normalize(cameraPosition - vPosWorld);
  float ndotl = dot(N, L);
  float day = smoothstep(-0.14, 0.22, ndotl);
  float fresnel = pow(1.0 - max(dot(N, V), 0.0), 3.4);

  vec3 p = vObjPos * 3.4 + vec3(uSeed * 17.3);
  vec3 surf = vec3(0.45);
  vec3 emissive = vec3(0.0);
  vec3 atmoCol = vec3(0.32, 0.58, 0.92);
  float atmoStrength = 0.45;
  float specMask = 0.0;

  if (uIsGasGiant > 0.5) {
    // Confirmed Gas Giant: banded atmosphere parameterized by NASA T_eq (Sudarsky class)
    float turb = fbm3(p * 1.6 + vec3(uTime * 0.015, 0.0, 0.0));
    float lat = vObjPos.y * 9.5 + turb * 2.2;
    float bands = 0.5 + 0.5 * sin(lat);
    float hotFactor = clamp((uTeqK - 120.0) / 650.0, 0.0, 1.0);
    vec3 cold1 = vec3(0.56, 0.72, 0.88);
    vec3 cold2 = vec3(0.24, 0.36, 0.54);
    vec3 warm1 = vec3(0.84, 0.68, 0.48);
    vec3 warm2 = vec3(0.42, 0.28, 0.20);
    vec3 b1 = mix(cold1, warm1, hotFactor);
    vec3 b2 = mix(cold2, warm2, hotFactor);
    surf = mix(b2, b1, bands) * (0.86 + 0.28 * turb);
    atmoCol = mix(vec3(0.42, 0.72, 1.0), vec3(0.92, 0.74, 0.46), hotFactor);
    atmoStrength = 0.55;
  } else if (uTeqK >= 1000.0) {
    // Ultra-hot molten magma super-Earth (e.g. 55 Cancri e at 1958 K, JWST 2024)
    float h = fbm3(p * 1.5);
    float cracks = smoothstep(0.54, 0.42, abs(fbm3(p * 2.7) - 0.5) * 2.0);
    float dayHeat = 0.45 + 0.55 * day;
    surf = mix(vec3(0.08, 0.06, 0.06), vec3(0.22, 0.14, 0.11), h);
    emissive = vec3(1.55, 0.38, 0.05) * pow(cracks, 2.0) * dayHeat * (0.78 + 0.22 * sin(uTime * 1.2 + h * 8.0));
    atmoCol = vec3(1.0, 0.44, 0.14);
    atmoStrength = 0.62;
  } else if (uTeqK >= 320.0) {
    // Hot bare / arid rocky exoplanet (e.g. TRAPPIST-1 b 400 K, c 342 K, Proxima d 360 K, LHS 1140 c 422 K)
    float rego = fbm3(p * 2.1);
    float crater = fbm3(p * 5.2);
    surf = mix(vec3(0.24, 0.18, 0.15), vec3(0.56, 0.44, 0.34), rego * 0.7 + crater * 0.3);
    atmoCol = vec3(0.85, 0.56, 0.35);
    atmoStrength = 0.14;
  } else if (uTeqK >= 220.0) {
    // Temperate habitable-zone rocky / icy-ocean candidate (e.g. TRAPPIST-1 d/e, Proxima b 234 K, LHS 1140 b 226 K)
    float cont = fbm3(p * 1.2);
    float detail = fbm3(p * 3.8);
    float ocean = smoothstep(0.52, 0.46, cont);
    // Ice fraction increases physically as T_eq approaches 220 K (e.g. LHS 1140 b snowball with substellar liquid eye)
    float coldFrac = clamp((270.0 - uTeqK) / 55.0, 0.0, 1.0);
    float iceLat = smoothstep(0.78 - coldFrac * 0.42, 0.92 - coldFrac * 0.32, abs(vObjPos.y) + detail * 0.16);
    vec3 rockCol = mix(vec3(0.28, 0.25, 0.21), vec3(0.48, 0.42, 0.34), detail);
    vec3 seaCol = mix(vec3(0.03, 0.14, 0.30), vec3(0.07, 0.28, 0.48), detail);
    surf = mix(rockCol, seaCol, ocean);
    surf = mix(surf, vec3(0.86, 0.92, 0.98), iceLat);
    float clouds = smoothstep(0.54, 0.78, fbm3(vObjPos * 3.8 + vec3(uTime * 0.02, uSeed * 5.0, 0.0)));
    surf = mix(surf, vec3(0.95, 0.97, 1.0), clouds * 0.58);
    specMask = ocean * (1.0 - iceLat) * (1.0 - clouds * 0.8);
    atmoCol = vec3(0.28, 0.62, 1.0);
    atmoStrength = 0.64;
  } else {
    // Cold cryogenic ice/rock world (e.g. TRAPPIST-1 f 219 K, g 199 K, h 173 K)
    float ice = fbm3(p * 2.2);
    float ridges = smoothstep(0.45, 0.56, abs(fbm3(p * 4.6) - 0.5) * 2.0);
    surf = mix(vec3(0.26, 0.34, 0.44), vec3(0.80, 0.88, 0.95), ice * 0.72 + ridges * 0.28);
    specMask = 0.28;
    atmoCol = vec3(0.42, 0.76, 0.96);
    atmoStrength = 0.24;
  }

  vec3 H = normalize(L + V);
  float spec = pow(max(dot(N, H), 0.0), 46.0) * specMask * day * 0.52;
  vec3 lit = surf * uStarColor * (0.04 + max(ndotl, 0.0) * 1.25) + uStarColor * spec + emissive;
  lit += atmoCol * fresnel * (0.18 + 0.82 * day) * atmoStrength;

  gl_FragColor = vec4(lit, 1.0);
}
`,Bb=`
varying vec2 vUv;
void main() {
  vUv = uv;
  gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0);
}
`,zb=`
precision highp float;

uniform float uTime;
uniform float uOpacity;
uniform float uTilt;

varying vec2 vUv;

float hash21(vec2 p) {
  p = fract(p * vec2(123.34, 456.21));
  p += dot(p, p + 45.32);
  return fract(p.x * p.y);
}

float noise(vec2 p) {
  vec2 i = floor(p);
  vec2 f = fract(p);
  f = f * f * (3.0 - 2.0 * f);
  float a = hash21(i);
  float b = hash21(i + vec2(1.0, 0.0));
  float c = hash21(i + vec2(0.0, 1.0));
  float d = hash21(i + vec2(1.0, 1.0));
  return mix(mix(a, b, f.x), mix(c, d, f.x), f.y);
}

float fbm(vec2 p) {
  float v = 0.0;
  float amp = 0.5;
  for (int i = 0; i < 5; i++) {
    v += amp * noise(p);
    p = p * 2.06 + vec2(13.1, 7.7);
    amp *= 0.5;
  }
  return v;
}

void main() {
  vec2 p = (vUv - 0.5) * 2.25;
  float r = length(p);
  if (r > 1.12 || uOpacity <= 0.005) discard;

  float shadowR = 0.215;

  // 1. Photon ring & secondary Einstein gravitational lensing halo
  float photonRing = exp(-pow((r - shadowR * 1.06) * 44.0, 2.0)) * 2.1;
  float einsteinHalo = exp(-pow((r - shadowR * 1.48) * 11.0, 2.0)) * 0.42;

  // 2. Relativistic Doppler-beamed main accretion disk (tilted ellipse)
  vec2 dUv = vec2(p.x, p.y / max(0.14, uTilt));
  float rd = length(dUv);
  float ang = atan(dUv.y, dUv.x);
  float spiral = fbm(vec2(rd * 7.5 - uTime * 0.35, ang * 2.5 + rd * 5.2 - uTime * 0.72));
  float bands = 0.55 + 0.45 * sin(rd * 34.0 - uTime * 1.6 + spiral * 4.5);

  float diskMask = smoothstep(shadowR * 1.02, shadowR * 1.28, rd) * smoothstep(1.04, 0.38, rd);
  // Thin vertical thickness profile
  float diskThick = exp(-abs(p.y) * (8.0 + rd * 7.0));
  float diskIntensity = diskMask * (0.45 + 0.75 * spiral) * bands * (0.55 + 0.85 * diskThick);

  // 3. Gravitationally-lensed upper & lower back-of-disk arcs (Gargantua warp)
  float lensedArc = exp(-pow((r - shadowR * 1.16) * 14.5, 2.0))
                  * smoothstep(0.02, 0.32, abs(p.y))
                  * (0.65 + 0.55 * fbm(vec2(ang * 4.0 - uTime * 0.6, r * 14.0)));

  // 4. Relativistic Doppler beaming (left side approaching = hotter blue-white, right = amber-crimson)
  float doppler = clamp(0.5 - p.x * 0.72, 0.0, 1.0);
  vec3 hotPlasma = vec3(1.00, 0.96, 0.88);
  vec3 goldPlasma = vec3(1.00, 0.72, 0.34);
  vec3 deepAmber = vec3(0.88, 0.32, 0.10);
  vec3 blueShift = vec3(0.76, 0.89, 1.00);

  vec3 diskCol = mix(deepAmber, goldPlasma, smoothstep(0.15, 0.7, doppler));
  diskCol = mix(diskCol, mix(hotPlasma, blueShift, 0.35), smoothstep(0.55, 1.0, doppler) * smoothstep(0.75, 0.25, rd));
  float beamingGain = 0.58 + 1.05 * doppler;

  // 5. Twin collimated relativistic polar jets (vertical axis)
  float jetWidth = 0.032 + abs(p.y) * 0.095;
  float jetCore = exp(-pow(p.x / jetWidth, 2.0)) * smoothstep(shadowR * 0.92, shadowR * 1.6, abs(p.y)) * smoothstep(1.08, 0.32, abs(p.y));
  float jetTurb = 0.6 + 0.4 * fbm(vec2(p.x * 16.0, abs(p.y) * 8.0 - uTime * 1.8));
  vec3 jetCol = mix(vec3(0.96, 0.78, 0.62), vec3(0.68, 0.84, 1.0), smoothstep(0.3, 0.95, abs(p.y))) * jetCore * jetTurb * 1.15;

  // Combine all physical components with cinema HDR contrast
  vec3 col = diskCol * diskIntensity * beamingGain * 1.15;
  col += mix(goldPlasma, hotPlasma, 0.45) * lensedArc * (0.65 + 0.4 * doppler) * 1.05;
  col += vec3(1.0, 0.92, 0.74) * photonRing * 0.72;
  col += vec3(0.55, 0.74, 1.0) * einsteinHalo * 0.65;
  col += jetCol * 0.78;

  // Carve pitch-black event horizon shadow (front disk still passes across bottom-front)
  float frontDiskOcclusion = smoothstep(0.0, -0.07, p.y) * diskMask * 0.72;
  float horizonMask = smoothstep(shadowR * 0.96, shadowR * 1.04, r);
  col *= max(horizonMask, frontDiskOcclusion);

  // Outer radial vignette for seamless blend into deep cosmos
  float edgeFade = smoothstep(1.10, 0.62, r);
  float alpha = clamp((length(col) * 1.15 + (1.0 - horizonMask) * 0.96) * edgeFade * uOpacity, 0.0, 1.0);

  gl_FragColor = vec4(col * edgeFade, alpha);
}
`,kb=`
precision highp float;

attribute vec3 aColor;
attribute float aSize;

uniform float uPixelRatio;
uniform float uOpacity;

varying vec3 vColor;
varying float vAlpha;

void main() {
  vec4 mvPos = modelViewMatrix * vec4(position, 1.0);
  float dist = max(50.0, -mvPos.z);
  gl_PointSize = clamp((aSize * 4200.0 / dist) * uPixelRatio, 1.1 * uPixelRatio, 22.0 * uPixelRatio);
  gl_Position = projectionMatrix * mvPos;
  vColor = aColor;
  vAlpha = uOpacity;
}
`,Gb=`
precision highp float;

varying vec3 vColor;
varying float vAlpha;

void main() {
  vec2 uv = gl_PointCoord - vec2(0.5);
  float r = length(uv);
  if (r > 0.5 || vAlpha <= 0.005) discard;
  float core = exp(-r * r * 22.0);
  float halo = exp(-r * 5.2) * 0.42;
  float intensity = core + halo;
  gl_FragColor = vec4(vColor * intensity, clamp(intensity * vAlpha * 0.65, 0.0, 1.0));
}
`,Hb=`
precision highp float;

attribute float aSize;
attribute float aHubble;
attribute float aVflat;

uniform float uPixelRatio;
uniform float uOpacity;

varying vec3 vColor;
varying float vAlpha;
varying float vTilt;

void main() {
  vec4 mvPos = modelViewMatrix * vec4(position, 1.0);
  float dist = max(1.0, -mvPos.z);

  gl_PointSize = clamp((aSize * 460.0 / dist) * uPixelRatio, 6.0 * uPixelRatio, 64.0 * uPixelRatio);
  gl_Position = projectionMatrix * mvPos;

  float t = clamp(aHubble / 11.0, 0.0, 1.0);
  vec3 cEarly = vec3(1.00, 0.82, 0.54);
  vec3 cSpiral = vec3(0.46, 0.80, 1.00);
  vec3 cDwarf = vec3(0.76, 0.56, 1.00);
  vColor = t < 0.55 ? mix(cEarly, cSpiral, t / 0.55) : mix(cSpiral, cDwarf, (t - 0.55) / 0.45);
  vAlpha = uOpacity * clamp(0.55 + aVflat / 280.0, 0.55, 1.0);
  vTilt = 0.45 + 0.55 * fract(aHubble * 0.37 + aSize * 0.71);
}
`,Vb=`
precision highp float;

varying vec3 vColor;
varying float vAlpha;
varying float vTilt;

void main() {
  vec2 uv = gl_PointCoord - vec2(0.5);
  vec2 e = vec2(uv.x, uv.y / max(0.35, vTilt));
  float r = length(e);
  if (r > 0.5 || vAlpha <= 0.005) discard;

  float ang = atan(e.y, e.x);
  float arms = 0.52 + 0.48 * cos(ang * 2.0 + r * 18.0);
  float bulge = exp(-r * r * 52.0) * 1.4;
  float disk = exp(-r * 6.2) * arms * 0.85;

  float intensity = bulge + disk;
  vec3 col = mix(vColor, vec3(1.0, 0.95, 0.84), clamp(bulge * 0.85, 0.0, 1.0));
  gl_FragColor = vec4(col * intensity * 1.28, clamp(intensity * vAlpha, 0.0, 1.0));
}
`,Wb="Confirmed NASA Exoplanet (visual sphere scaled to NASA radius/T_eq; no direct surface photo exists)",Xb="Потвърдена екзопланета от NASA (визуална сфера по радиус и T_eq от NASA; директна снимка на повърхността не съществува)",Ps={"proxima-centauri":{id:"proxima-centauri",hostName:"Proxima Centauri",hostNameBg:"Проксима Кентавър",distPc:1.301,spectral:"M5.5V",bpRp:3.8,absMg:13.41,coordsPc:[.9,-.04,.93],sourceNoteEn:"NASA Exoplanet Archive (Anglada-Escudé et al. 2016; Faria et al. 2022) — 2 confirmed planets only.",sourceNoteBg:"NASA Exoplanet Archive (2016 / 2022) — точно 2 потвърдени планети.",planets:[{name:"Proxima Centauri d",radiusEarth:.81,massEarth:.26,periodDays:5.122,semiMajorAu:.02885,eqTempK:360,discoveryYear:2022,isGasGiant:!1,classificationEn:"Sub-Earth Rocky",classificationBg:"Подземен скалист свят"},{name:"Proxima Centauri b",radiusEarth:1.07,massEarth:1.07,periodDays:11.186,semiMajorAu:.04856,eqTempK:234,discoveryYear:2016,isGasGiant:!1,classificationEn:"Habitable-Zone Terrestrial",classificationBg:"Земеподобна в обитаемата зона"}]},"trappist-1":{id:"trappist-1",hostName:"TRAPPIST-1",hostNameBg:"TRAPPIST-1",distPc:12.47,spectral:"M8V",bpRp:4.86,absMg:15.17,coordsPc:[4.31,-9.85,-6.34],sourceNoteEn:"NASA Exoplanet Archive (Gillon et al. 2017; Agol et al. 2021; JWST 2023–2024) — all 7 confirmed worlds.",sourceNoteBg:"NASA Exoplanet Archive (2017 / Agol 2021 / JWST) — всички 7 потвърдени планети.",planets:[{name:"TRAPPIST-1 b",radiusEarth:1.116,massEarth:1.374,periodDays:1.511,semiMajorAu:.01154,eqTempK:400,discoveryYear:2016,isGasGiant:!1,classificationEn:"Bare Rocky World (JWST)",classificationBg:"Скалист свят без атмосфера (JWST)"},{name:"TRAPPIST-1 c",radiusEarth:1.097,massEarth:1.308,periodDays:2.422,semiMajorAu:.0158,eqTempK:342,discoveryYear:2016,isGasGiant:!1,classificationEn:"Warm Rocky World (JWST)",classificationBg:"Топъл скалист свят (JWST)"},{name:"TRAPPIST-1 d",radiusEarth:.788,massEarth:.388,periodDays:4.05,semiMajorAu:.02227,eqTempK:288,discoveryYear:2016,isGasGiant:!1,classificationEn:"Sub-Earth Inner-HZ",classificationBg:"Подземен свят (вътрешна ОЗ)"},{name:"TRAPPIST-1 e",radiusEarth:.92,massEarth:.692,periodDays:6.101,semiMajorAu:.02925,eqTempK:251,discoveryYear:2017,isGasGiant:!1,classificationEn:"Habitable-Zone Rocky/Ocean",classificationBg:"Обитаема зона (скалист/океански)"},{name:"TRAPPIST-1 f",radiusEarth:1.045,massEarth:1.039,periodDays:9.208,semiMajorAu:.03849,eqTempK:219,discoveryYear:2017,isGasGiant:!1,classificationEn:"Temperate Ice-Rock",classificationBg:"Умерено-леден свят"},{name:"TRAPPIST-1 g",radiusEarth:1.129,massEarth:1.321,periodDays:12.352,semiMajorAu:.04683,eqTempK:199,discoveryYear:2017,isGasGiant:!1,classificationEn:"Outer-HZ Ice-Rock",classificationBg:"Външна ОЗ · Лед и скала"},{name:"TRAPPIST-1 h",radiusEarth:.755,massEarth:.326,periodDays:18.768,semiMajorAu:.06189,eqTempK:173,discoveryYear:2017,isGasGiant:!1,classificationEn:"Cryo-Rocky Sub-Earth",classificationBg:"Крио-скалист свят"}]},"55-cancri":{id:"55-cancri",hostName:"55 Cancri A (Copernicus)",hostNameBg:"55 Рак A (Коперник)",distPc:12.59,spectral:"K0IV-V",bpRp:1.01,absMg:5.47,coordsPc:[-9.54,7.7,2.88],sourceNoteEn:"NASA Exoplanet Archive (Bourrier et al. 2018; Hu et al. 2024 JWST) — 5 confirmed planets.",sourceNoteBg:"NASA Exoplanet Archive (2018 / Hu et al. 2024 JWST) — 5 потвърдени планети.",planets:[{name:"55 Cancri e",radiusEarth:1.88,massEarth:7.99,periodDays:.7365,semiMajorAu:.01544,eqTempK:1958,discoveryYear:2004,isGasGiant:!1,classificationEn:"Lava Super-Earth (JWST 2024)",classificationBg:"Лавова супер-Земя (JWST 2024)"},{name:"55 Cancri b",radiusEarth:13.9,massEarth:263.9,periodDays:14.652,semiMajorAu:.1134,eqTempK:700,discoveryYear:1996,isGasGiant:!0,classificationEn:"Warm Gas Giant",classificationBg:"Топъл газов гигант"},{name:"55 Cancri c",radiusEarth:8.5,massEarth:54.5,periodDays:44.399,semiMajorAu:.2373,eqTempK:485,discoveryYear:2004,isGasGiant:!0,classificationEn:"Warm Saturn-Class Giant",classificationBg:"Топъл газов гигант"},{name:"55 Cancri f",radiusEarth:7.6,massEarth:47.8,periodDays:259.88,semiMajorAu:.7708,eqTempK:270,discoveryYear:2007,isGasGiant:!0,classificationEn:"Temperate Gas Giant",classificationBg:"Умерен газов гигант"},{name:"55 Cancri d",radiusEarth:13.4,massEarth:991.6,periodDays:5574.2,semiMajorAu:5.957,eqTempK:100,discoveryYear:2002,isGasGiant:!0,classificationEn:"Cold Super-Jupiter",classificationBg:"Студен супер-Юпитер"}]},"lhs-1140":{id:"lhs-1140",hostName:"LHS 1140",hostNameBg:"LHS 1140",distPc:14.99,spectral:"M4.5V",bpRp:3.18,absMg:12.69,coordsPc:[-1.48,-14.65,-2.81],sourceNoteEn:"NASA Exoplanet Archive (Dittmann et al. 2017; Cadieux et al. 2024 JWST) — 2 confirmed planets.",sourceNoteBg:"NASA Exoplanet Archive (2017 / Cadieux et al. 2024 JWST) — 2 потвърдени планети.",planets:[{name:"LHS 1140 c",radiusEarth:1.27,massEarth:1.91,periodDays:3.778,semiMajorAu:.027,eqTempK:422,discoveryYear:2018,isGasGiant:!1,classificationEn:"Warm Rocky Super-Earth",classificationBg:"Топла скалиста супер-Земя"},{name:"LHS 1140 b",radiusEarth:1.73,massEarth:5.6,periodDays:24.737,semiMajorAu:.0946,eqTempK:226,discoveryYear:2017,isGasGiant:!1,classificationEn:"Ice/Ocean Candidate (JWST 2024)",classificationBg:"Леден/океански кандидат (JWST 2024)"}]}};function qb(r){const e=r.trim().toLowerCase();return e.includes("proxima")?Ps["proxima-centauri"]:e.includes("trappist-1")||e.includes("trappist 1")?Ps["trappist-1"]:e.includes("55 cancri")||e.includes("55 cnc")||e.includes("copernicus")?Ps["55-cancri"]:e.includes("lhs 1140")||e.includes("lhs-1140")?Ps["lhs-1140"]:null}function Dd(r){const e=Math.max(0,Math.min(1,(r+.45)/4.25)),t=new Ve;return e<.14?t.setRGB(.62,.78,1):e<.28?t.setRGB(.88,.94,1):e<.42?t.setRGB(1,.97,.9):e<.64?t.setRGB(1,.86,.58):e<.82?t.setRGB(1,.62,.32):t.setRGB(1,.36,.2),t}class Yb{group=new Hi;starRadius=.0045;planets=[];confirmedSystemSourceEn=null;confirmedSystemSourceBg=null;starMat=null;coronaMat=null;coronaMesh=null;companionPivot=null;companionCorona=null;constructor(e){this.group.visible=!1}materialize(e){this.clear(),this.group.position.set(e.x,e.y,e.z),this.group.visible=!0;const t=Math.abs(e.x*13.7+e.y*29.3+e.z*47.1+e.bpRp*7.3)+1,i=Dd(e.bpRp),n=Math.max(.65,Math.min(1.65,(8-e.absMg)/8+.6));this.starRadius=.0042*n,this.starMat=new xt({vertexShader:Cd,fragmentShader:Pd,uniforms:{uTime:{value:0},uBaseColor:{value:i},uSeed:{value:t%100}}});const s=new Lt(new Vi(this.starRadius,96,96),this.starMat);if(this.group.add(s),this.coronaMat=new xt({vertexShader:Dc,fragmentShader:Lc,uniforms:{uTime:{value:0},uColor:{value:i},uIntensity:{value:1.12}},transparent:!0,depthWrite:!1,blending:Gi}),this.coronaMesh=new Lt(new Qn(this.starRadius*6.2,this.starRadius*6.2),this.coronaMat),this.group.add(this.coronaMesh),e.isBinary){this.companionPivot=new Kt,this.companionPivot.rotation.y=.85;const d=e.name.toLowerCase().includes("sirius"),h=d?new Ve(.76,.88,1):Dd(e.bpRp>.8?.15:1.85),f=d?this.starRadius*.24:this.starRadius*.44,g=new xt({vertexShader:Cd,fragmentShader:Pd,uniforms:{uTime:{value:0},uBaseColor:{value:h},uSeed:{value:(t+41)%100}}}),_=new Lt(new Vi(f,64,64),g);_.position.set(this.starRadius*3.8,this.starRadius*.32,0),this.companionPivot.add(_),this.companionCorona=new Lt(new Qn(f*5.8,f*5.8),new xt({vertexShader:Dc,fragmentShader:Lc,uniforms:{uTime:{value:0},uColor:{value:h},uIntensity:{value:.95}},transparent:!0,depthWrite:!1,blending:Gi})),this.companionCorona.position.copy(_.position),this.companionPivot.add(this.companionCorona),this.group.add(this.companionPivot)}const a=(e.confirmedSystemId?Ps[e.confirmedSystemId]:null)??qb(e.name);if(!a){this.planets=[];return}this.confirmedSystemSourceEn=a.sourceNoteEn,this.confirmedSystemSourceBg=a.sourceNoteBg;const o=a.planets,l=Math.min(...o.map(d=>d.semiMajorAu)),c=Math.max(...o.map(d=>d.semiMajorAu)),u=Math.max(.01,Math.log10(c/Math.max(1e-5,l)));for(let d=0;d<o.length;d++){const h=o[d],f=o.length>1?Math.log10(h.semiMajorAu/Math.max(1e-5,l))/u:0,g=this.starRadius*(2.65+f*(2.2+o.length*1.15)+d*.45),_=Math.min(.46,Math.max(.14,.16+Math.log2(Math.max(.5,h.radiusEarth)+.4)*.085)),p=this.starRadius*_,m=[];for(let v=0;v<=96;v++){const M=v/96*Math.PI*2;m.push(new F(Math.cos(M)*g,0,Math.sin(M)*g))}const x=new Us(new Bt().setFromPoints(m),new Bn({color:h.eqTempK>=220&&h.eqTempK<=310?3718648:15253872,transparent:!0,opacity:.24}));this.group.add(x);const b=new Kt;b.rotation.y=d*1.38+.45,this.group.add(b);const S=new xt({vertexShader:Ob,fragmentShader:Fb,uniforms:{uStarPos:{value:new F(e.x,e.y,e.z)},uStarColor:{value:i},uTime:{value:0},uSeed:{value:t+d*19.7},uTeqK:{value:h.eqTempK},uIsGasGiant:{value:h.isGasGiant?1:0}}}),E=new Lt(new Vi(p,64,64),S);E.position.set(g,0,0),b.add(E);const A=Math.min(.48,Math.max(.015,.85/Math.pow(Math.max(.5,h.periodDays),.55)));this.planets.push({index:d,name:h.name,archetypeName:h.classificationEn,archetypeNameBg:h.classificationBg,radius:p,radiusEarth:h.radiusEarth,massEarth:h.massEarth,periodDays:h.periodDays,semiMajorAu:h.semiMajorAu,eqTempK:h.eqTempK,discoveryYear:h.discoveryYear,captionEn:Wb,captionBg:Xb,mesh:E,pivot:b,speed:A,spinSpeed:.24,mat:S})}}update(e,t,i){if(this.group.visible){this.starMat&&(this.starMat.uniforms.uTime.value=t),this.coronaMat&&(this.coronaMat.uniforms.uTime.value=t),this.coronaMesh&&this.coronaMesh.quaternion.copy(i),this.companionPivot&&(this.companionPivot.rotation.y+=e*.04),this.companionCorona&&this.companionCorona.quaternion.copy(i);for(const n of this.planets)n.pivot.rotation.y+=n.speed*e*.14,n.mesh.rotation.y+=n.spinSpeed*e*.35,n.mat.uniforms.uTime.value=t}}clear(){for(;this.group.children.length>0;){const e=this.group.children[0];this.group.remove(e)}this.planets=[],this.confirmedSystemSourceEn=null,this.confirmedSystemSourceBg=null,this.starMat=null,this.coronaMat=null,this.coronaMesh=null,this.companionPivot=null,this.companionCorona=null,this.group.visible=!1}}const Op=["O/B","A","F","G","K","M","WD","RG"],Fp=new Float32Array(65536);for(let r=0;r<65536;r++){const t=(r-32768)/32767;Fp[r]=Math.sign(t)*t*t*320}function Qr(r){return Fp[r+32768]}function Ld(r,e,t,i,n=4,s=.016){const a=e.x,o=e.y,l=e.z,c=t.x,u=t.y,d=t.z,h=s*s,f=i*1022712e-12;let g=1/0,_=null;const p=Math.min(r.length,n);for(let m=0;m<p;m++){const x=r[m],b=x.pos,S=x.vel,E=x.props,A=x.count,v=x.velMax/127*f;for(let M=0;M<A;M++){const R=M*3;let C=Qr(b[R]),L=Qr(b[R+1]),B=Qr(b[R+2]);i!==0&&(C+=S[R]*v,L+=S[R+1]*v,B+=S[R+2]*v);const O=C-a,P=L-o,k=B-l,G=O*c+P*u+k*d;if(G<=.02)continue;const W=(O*O+P*P+k*k-G*G)/(G*G);if(W<h){const Z=M*4,te=E[Z+1]/255*22-6,me=W*(1+Math.max(0,te+2)*.08);if(me<g){g=me;const Pe=E[Z]/255*5.6-.6,q=E[Z+2]/255*19-2,ie=E[Z+3],fe=ie>>4&7,be=Math.sqrt(C*C+L*L+B*B);_={name:`Gaia DR4 #${x.tier}-${M}`,tier:x.tier,index:M,x:C,y:L,z:B,distPc:be,bpRp:Pe,absMg:te,appG:q,flags:ie,spectral:Op[fe]??"G",isBinary:(ie&4)!==0}}}}}return _}function Kb(r){if(!r.length)return null;const e=r[Math.floor(Math.random()*r.length)],t=Math.floor(Math.random()*e.count),i=t*3,n=t*4,s=Qr(e.pos[i]),a=Qr(e.pos[i+1]),o=Qr(e.pos[i+2]),l=e.props[n]/255*5.6-.6,c=e.props[n+1]/255*22-6,u=e.props[n+2]/255*19-2,d=e.props[n+3],h=d>>4&7,f=Math.sqrt(s*s+a*a+o*o);return{name:`Gaia DR4 #${e.tier}-${t}`,tier:e.tier,index:t,x:s,y:a,z:o,distPc:f,bpRp:l,absMg:c,appG:u,flags:d,spectral:Op[h]??"G",isBinary:(d&4)!==0}}const Vn=[{id:"solar-earth",keyNum:"1",scaleMode:"solar",nameEn:"Earth 8K Ultra-HD",nameBg:"Земята · 8K Ultra-HD",subtitleEn:"True 8192×4096 NASA Blue/Black Marble · Sobel Relief & Cloud Shadows",subtitleBg:"Реална 8192×4096 NASA карта · Sobel релеф и сенки на облаци",distanceLabelEn:"12,000 km (LEO)",distanceLabelBg:"12,000 км (Орбита)",camPos:[.036,.0022,-.024],target:[.0274,0,-.0332],descriptionEn:"True 8K Ultra-HD Earth (8192×4096) with NASA Black Marble night cities, deterministic Sobel mountain relief over continents, mirror-flat specular oceans, cloud-cast shadows, and 100% real astronomical data only.",descriptionBg:"Истинска 8K Ultra-HD Земя (8192×4096) с нощни градове NASA Black Marble, реален Sobel планински релеф, огледални океани, сенки от облаците и 100% реални астрономически данни без измислени обекти.",badge:"8K ULTRA-HD",telemetry:{bpRp:.82,absMg:4.67,distPc:48e-7,spectral:"G2V"}},{id:"saturn-rings",keyNum:"2",scaleMode:"solar",nameEn:"Saturn 8K Rings",nameBg:"Сатурн · 8K Пръстени",subtitleEn:"8192×500 Lossless Cassini Rings & Real Planetary Shadow",subtitleBg:"8192×500 Касини пръстени с реална планетарна сянка",distanceLabelEn:"9.58 AU",distanceLabelBg:"9.58 AU",camPos:[-.095,.011,-.056],target:[-.078,0,-.068],descriptionEn:"Close-up orbital view of Saturn and its lossless 8K (8192×500) Cassini-division ring plane with real analytic ray-sphere planetary umbra shadow against 1.85M real ESA Gaia DR4 stars.",descriptionBg:"Близък орбитален полет около Сатурн и 8K (8192×500) пръстените с реална аналитична сянка на планетата на фона на 1.85 млн. реални ESA Gaia DR4 звезди.",badge:"8K RINGS",telemetry:{bpRp:.82,absMg:4.67,distPc:46e-6,spectral:"Planet"}},{id:"proxima-centauri",keyNum:"3",scaleMode:"gaia",nameEn:"Proxima Centauri",nameBg:"Проксима Кентавър",subtitleEn:"M5.5V Red Dwarf · 2 Confirmed NASA Exoplanets (d, b)",subtitleBg:"Червено джудже M5.5V · 2 потвърдени NASA планети (d, b)",distanceLabelEn:"1.30 pc (4.24 ly)",distanceLabelBg:"1.30 pc (4.24 св. г.)",camPos:[.916,.004,.946],target:[.9,-.04,.93],descriptionEn:"Nearest star to the Sun (4.24 ly) hosting ONLY its 2 NASA-confirmed exoplanets: Proxima Centauri d (0.81 R⊕, 360 K, 2022) and habitable-zone Proxima Centauri b (1.07 R⊕, 234 K, 2016). Zero invented planets.",descriptionBg:"Най-близката до Слънцето звезда (4.24 св. г.) с ТОЧНО 2-те потвърдени от NASA екзопланети: Проксима d (0.81 R⊕, 360 K) и обитаемата Проксима b (1.07 R⊕, 234 K). Нула измислени обекти.",badge:"2 NASA WORLDS",materializeStar:!0,isBinary:!1,confirmedSystemId:"proxima-centauri",planetCount:2,telemetry:{bpRp:3.8,absMg:13.41,distPc:1.3,spectral:"M5.5V"}},{id:"sirius-ab",keyNum:"4",scaleMode:"gaia",nameEn:"Sirius A/B Binary",nameBg:"Сириус A/B (Двойна)",subtitleEn:"A1V Primary + DA2 White Dwarf · 0 Confirmed Planets",subtitleBg:"Звезда A1V + Бяло джудже DA2 · 0 потвърдени планети",distanceLabelEn:"2.64 pc (8.60 ly)",distanceLabelBg:"2.64 pc (8.60 св. г.)",camPos:[-1.59,-.405,2.07],target:[-1.61,-.41,2.05],descriptionEn:"Real binary system Sirius A (A1V, 25.4 L☉) and dense white dwarf Sirius B (DA2) inside ESA Gaia DR4. No confirmed exoplanets exist around Sirius A/B — strictly zero fictional planets rendered.",descriptionBg:"Реалната двойна система Сириус A (A1V, 25.4 L☉) и бялото джудже Сириус B (DA2) в ESA Gaia DR4. Няма потвърдени планети — строго нула измислени обекти.",badge:"REAL BINARY",materializeStar:!0,isBinary:!0,planetCount:0,telemetry:{bpRp:.01,absMg:1.43,distPc:2.64,spectral:"A1V+DA2"}},{id:"trappist-1",keyNum:"5",scaleMode:"gaia",nameEn:"TRAPPIST-1 (7 Worlds)",nameBg:"TRAPPIST-1 (7 Планети)",subtitleEn:"M8V Dwarf · All 7 NASA-Confirmed Terrestrial Worlds (b–h)",subtitleBg:"M8V джудже · Всички 7 потвърдени от NASA планети (b–h)",distanceLabelEn:"12.47 pc (40.66 ly)",distanceLabelBg:"12.47 pc (40.66 св. г.)",camPos:[4.325,-9.845,-6.322],target:[4.31,-9.85,-6.34],descriptionEn:"Ultracool M8V dwarf with ALL 7 real NASA Exoplanet Archive worlds (TRAPPIST-1 b, c, d, e, f, g, h; 2016–2017) scaled to exact NASA radii, orbital periods, and equilibrium temperatures (400 K → 173 K).",descriptionBg:"Свръххладно M8V джудже с ВСИЧКИ 7 реални потвърдени от NASA планети (TRAPPIST-1 b, c, d, e, f, g, h), мащабирани по точни NASA радиуси, орбити и температури (400 K → 173 K).",badge:"7 NASA WORLDS",materializeStar:!0,isBinary:!1,confirmedSystemId:"trappist-1",planetCount:7,telemetry:{bpRp:4.86,absMg:15.17,distPc:12.47,spectral:"M8V"}},{id:"55-cancri",keyNum:"C",scaleMode:"gaia",nameEn:"55 Cancri (JWST Lava)",nameBg:"55 Рак · Лавова e",subtitleEn:"K0IV-V Star · 5 Confirmed NASA Worlds (e, b, c, f, d)",subtitleBg:"Звезда K0IV-V · 5 потвърдени NASA планети (e, b, c, f, d)",distanceLabelEn:"12.59 pc (41.06 ly)",distanceLabelBg:"12.59 pc (41.06 св. г.)",camPos:[-9.52,7.71,2.9],target:[-9.54,7.7,2.88],descriptionEn:"Confirmed 5-planet NASA system anchored by ultra-short-period lava super-Earth 55 Cancri e (1.88 R⊕, 0.74 d, 1958 K; JWST 2024 volatile atmosphere detection) plus confirmed giants b, c, f, and d.",descriptionBg:"Потвърдена 5-планетна система от NASA с лавовата супер-Земя 55 Cancri e (1.88 R⊕, 0.74 d, 1958 K; JWST 2024) и потвърдените газови гиганти b, c, f и d.",badge:"5 NASA WORLDS",materializeStar:!0,isBinary:!1,confirmedSystemId:"55-cancri",planetCount:5,telemetry:{bpRp:1.01,absMg:5.47,distPc:12.59,spectral:"K0IV-V"}},{id:"lhs-1140",keyNum:"L",scaleMode:"gaia",nameEn:"LHS 1140 b (JWST Ocean)",nameBg:"LHS 1140 b (JWST Океан)",subtitleEn:"M4.5V Dwarf · 2 Confirmed NASA Worlds (c, b)",subtitleBg:"M4.5V джудже · 2 потвърдени NASA планети (c, b)",distanceLabelEn:"14.99 pc (48.9 ly)",distanceLabelBg:"14.99 pc (48.9 св. г.)",camPos:[-1.46,-14.64,-2.79],target:[-1.48,-14.65,-2.81],descriptionEn:"M4.5V red dwarf hosting 2 confirmed NASA exoplanets: warm rocky LHS 1140 c (1.27 R⊕, 422 K) and JWST 2024 ice/ocean super-Earth candidate LHS 1140 b (1.73 R⊕, 24.74 d, 226 K).",descriptionBg:"Червено джудже M4.5V с 2 потвърдени от NASA планети: скалистата LHS 1140 c (1.27 R⊕, 422 K) и океанско-ледения кандидат на JWST 2024 LHS 1140 b (1.73 R⊕, 226 K).",badge:"2 NASA WORLDS",materializeStar:!0,isBinary:!1,confirmedSystemId:"lhs-1140",planetCount:2,telemetry:{bpRp:3.18,absMg:12.69,distPc:14.99,spectral:"M4.5V"}},{id:"pleiades-m45",keyNum:"6",scaleMode:"gaia",nameEn:"Pleiades (Alcyone)",nameBg:"Плеяди (Алкиона)",subtitleEn:"Real B7III Blue Giant in M45 · 0 Confirmed Planets",subtitleBg:"Реален син гигант B7III в M45 · 0 потвърдени планети",distanceLabelEn:"136 pc (444 ly)",distanceLabelBg:"136 pc (444 св. г.)",camPos:[-120.47,-54.19,-28.77],target:[-120.5,-54.2,-28.8],descriptionEn:"Real sapphire-blue B7III giant Alcyone surrounded by the verified ESA Gaia DR4 Pleiades (M45) open cluster. Zero invented exoplanets — strictly verified stellar astrometry.",descriptionBg:"Реалният сапфирено-син гигант Алкиона, заобиколен от верифицирания ESA Gaia DR4 звезден куп Плеяди (M45). Нула измислени планети — само реални астрометрични данни.",badge:"B7III REAL",materializeStar:!0,isBinary:!1,planetCount:0,telemetry:{bpRp:-.1,absMg:-2.8,distPc:136,spectral:"B7III"}},{id:"gaia-dr4-sphere",keyNum:"7",scaleMode:"gaia",nameEn:"Gaia DR4 1.85M Ocean",nameBg:"Gaia DR4 1.85M Сфера",subtitleEn:"100% Real 0–300 pc Shell + M52 Wide Binaries",subtitleBg:"100% Реална сфера 0–300 pc + M52 двойни звезди",distanceLabelEn:"300 pc (978 ly)",distanceLabelBg:"300 pc (978 св. г.)",camPos:[315,165,340],target:[0,0,0],descriptionEn:"100% of all 96 ESA Gaia DR4 HEALPix tiles (1,850,384 real stars) with verified M52 v5.1 Wide-Binary gravitational bonds (Zenodo 25443409).",descriptionBg:"100% от всички 96 ESA Gaia DR4 HEALPix сектора (1,850,384 реални звезди) с верифицирани гравитационни връзки (M52 v5.1, Zenodo 25443409).",badge:"1.85M REAL",telemetry:{bpRp:.95,absMg:5.1,distPc:300,spectral:"DR4"}},{id:"milky-way-galaxy",keyNum:"8",scaleMode:"milkyway",nameEn:"Milky Way Galaxy",nameBg:"Млечният път (100K ly)",subtitleEn:"4-Arm Spiral Galaxy Model · Real R = 8.178 kpc Orion Beacon",subtitleBg:"Спирална галактика · Реален Орионов маяк R = 8.178 kpc",distanceLabelEn:"100,000 ly (31 kpc)",distanceLabelBg:"100,000 св. г. (31 kpc)",camPos:[16500,12800,19500],target:[0,0,0],descriptionEn:"Pull back to 100,000 light-years: our entire 1.85-million-star ESA Gaia DR4 sphere sits inside the cyan Orion Spur beacon at 8.178 kpc from Sgr A*.",descriptionBg:"Изглед от 100,000 светлинни години: цялата ни 1.85-милионна сфера на Gaia DR4 е маркирана в Орионовия ръкав на 8.178 kpc от Sgr A*.",badge:"100K LY",telemetry:{distPc:31e3,spectral:"SBbc"}},{id:"sparc-dark-sector",keyNum:"9",scaleMode:"sparc",nameEn:"SPARC 175 Galaxies",nameBg:"SPARC 175 Галактики",subtitleEn:"Real Spitzer 3.6 µm Extragalactic Catalog (3–130 Mpc)",subtitleBg:"Реален Spitzer 3.6 µm извънгалактичен каталог (3–130 Mpc)",distanceLabelEn:"3–130 Mpc",distanceLabelBg:"3–130 Mpc",camPos:[92,58,118],target:[0,0,0],descriptionEn:"175 real Spitzer-photometry SPARC disk galaxies (Lelli, McGaugh & Schombert 2016; AETERNA M52 v3.0 Zenodo 25386539) at verified distances and rotation velocities.",descriptionBg:"175 реални SPARC спирални галактики с точни ротационни криви и разстояния (Zenodo 25386539).",badge:"175 REAL",telemetry:{distPc:18e6,spectral:"SPARC"}},{id:"ton-618-quasar",keyNum:"0",scaleMode:"ton618",nameEn:"TON 618 Quasar",nameBg:"Квазарът TON 618",subtitleEn:"SDSS Verified Ultramassive Black Hole (40.7–66B M☉)",subtitleBg:"SDSS верифицирана ултрамасивна черна дупка (40.7–66B M☉)",distanceLabelEn:"z = 2.219 (10.4 Gly)",distanceLabelBg:"z = 2.219 (10.4 млрд. св. г.)",camPos:[0,.52,4.4],target:[0,0,0],descriptionEn:"SDSS hyperluminous quasar powered by an ultramassive black hole (40.7–66.0 × 10⁹ M☉). Relativistic Doppler-beamed accretion disk, Einstein lensing ring, polar jets & Rust/WASM 5-Theorem Proof Engine.",descriptionBg:"SDSS свръхярък квазар (40.7–66.0 × 10⁹ M☉) с Доплеров акреционен диск, Айнщайнов пръстен, полярни джетове и жив Rust/WASM 5-теоремно физичен калкулатор.",badge:"SDSS 66B M☉",telemetry:{isTon618:!0}}];class Zb{container;baseUrl;callbacks;renderer;scene;camera;controls;composer;bloomPass;lastFrameMs=performance.now();startMs=performance.now();rafId=0;disposed=!1;skyboxMesh;solarGroup=new Hi;gaiaGroup=new Hi;milkyWayGroup=new Hi;sparcGroup=new Hi;ton618Group=new Hi;proceduralSystem;gaiaChunks=[];gaiaTierMeshes=[];gaiaMaterials=[];wideBinaryLines=null;shellRingsGroup=new Hi;galacticGridHelper=null;solarOrbitsGroup=new Hi;planets=[];rockyLightTargets=[];earthMesh=null;saturnMesh=null;earthMat=null;earthAtmoMat=null;saturnRingMat=null;sunMat=null;sunCoronaMat=null;sunCoronaMesh=null;milkyWayMat=null;sparcMat=null;ton618Mat=null;ton618Mesh=null;tmpVec=new F;followTargetMesh=null;lastFollowPos=new F;pointerDownPos={x:0,y:0};lastHoverMs=0;raycaster=new Ug;ndc=new ze;currentScaleMode="solar";quality="ultra";timeYears=0;spectralFilter=-1;showWideBinaries=!0;showShells=!1;showGrid=!1;showOrbits=!1;megaZoomU=0;megaZoomTween=null;autoVoyageTimer=null;autoVoyageIndex=0;fpsFrames=0;fpsAccum=0;currentFps=60;loadedStarsTotal=0;constructor(e,t,i){this.container=e,this.baseUrl=t.endsWith("/")?t:`${t}/`,this.callbacks=i,this.initRenderer(),this.initSkybox(),this.initSolarSystem(),this.initGaiaGuides(),this.initMilkyWayGalaxy(),this.initTon618(),this.proceduralSystem=new Yb,this.scene.add(this.solarGroup),this.scene.add(this.gaiaGroup),this.scene.add(this.proceduralSystem.group),this.scene.add(this.milkyWayGroup),this.scene.add(this.sparcGroup),this.scene.add(this.ton618Group),this.setScaleVisibility("solar"),this.focusEarthLowOrbit(0),window.addEventListener("resize",this.handleResize),this.renderer.domElement.addEventListener("pointerdown",this.onPointerDown),this.renderer.domElement.addEventListener("pointerup",this.onPointerUp),this.renderer.domElement.addEventListener("pointermove",this.onPointerMove),this.animate(),this.bootDataPipeline()}getTargetPixelRatio(){return Math.min(window.devicePixelRatio||1,this.quality==="ultra"?3:2)}configure8kTex(e,t){return e.anisotropy=this.renderer.capabilities.getMaxAnisotropy(),e.generateMipmaps=!0,e.minFilter=An,e.magFilter=_i,e.colorSpace=t?yi:En,e.needsUpdate=!0,e}initRenderer(){const e=this.container.clientWidth||window.innerWidth,t=this.container.clientHeight||window.innerHeight,i=this.getTargetPixelRatio();this.renderer=new DM({antialias:!0,powerPreference:"high-performance",logarithmicDepthBuffer:!0}),this.renderer.setSize(e,t),this.renderer.setPixelRatio(i),this.renderer.toneMapping=To,this.renderer.toneMappingExposure=1.12,this.renderer.outputColorSpace=yi,this.container.appendChild(this.renderer.domElement),this.scene=new ag,this.scene.background=new Ve(132106),this.camera=new Wi(48,e/t,15e-6,16e4),this.controls=new NM(this.camera,this.renderer.domElement),this.controls.enableDamping=!0,this.controls.dampingFactor=.06,this.controls.rotateSpeed=.6,this.controls.zoomSpeed=1.18,this.controls.minDistance=12e-5,this.controls.maxDistance=65e3;const n=new xi(e,t,{type:vi,samples:4});this.composer=new QM(this.renderer,n),this.composer.setPixelRatio(i),this.composer.setSize(e,t),this.composer.addPass(new $M(this.scene,this.camera)),this.bloomPass=new is(new ze(e,t),.28,.36,.78),this.composer.addPass(this.bloomPass),this.composer.addPass(new ey)}initSkybox(){const e=new Ph,t=this.configure8kTex(e.load(`${this.baseUrl}textures/8k_stars_milky_way.webp`),!0),i=new Vi(95e3,64,48),n=new su({map:t,side:gi,color:new Ve(7110560),depthWrite:!1,transparent:!0,opacity:.42});this.skyboxMesh=new Lt(i,n),this.scene.add(this.skyboxMesh)}initSolarSystem(){const e=new Ph,t=l=>this.configure8kTex(e.load(`${this.baseUrl}textures/${l}`),!0),i=l=>this.configure8kTex(e.load(`${this.baseUrl}textures/${l}`),!1),n=new Pg(16774628,3.4,0,0);this.solarGroup.add(n),this.solarGroup.add(new Dg(1779780,.36));const s=t("4k_sun.webp");this.sunMat=new xt({vertexShader:Ib,fragmentShader:Ub,uniforms:{uSunMap:{value:s},uTime:{value:0}}});const a=new Lt(new Vi(.011,128,128),this.sunMat);this.solarGroup.add(a),this.sunCoronaMat=new xt({vertexShader:Dc,fragmentShader:Lc,uniforms:{uTime:{value:0},uColor:{value:new Ve(1,.78,.42)},uIntensity:{value:1.12}},transparent:!0,depthWrite:!1,blending:Gi}),this.sunCoronaMesh=new Lt(new Qn(.072,.072),this.sunCoronaMat),this.solarGroup.add(this.sunCoronaMesh);const o=[{name:"Mercury",radius:.0018,orbit:.021,speed:.28,spin:.08,tex:"8k_mercury.webp",normalTex:"4k_mercury_normal.webp",normalScale:1.35,angle0:.6},{name:"Venus",radius:.0031,orbit:.03,speed:.2,spin:-.04,tex:"4k_venus.webp",angle0:2.1},{name:"Earth",radius:.0038,orbit:.043,speed:.14,spin:.22,tex:"8k_earth_day.webp",isEarth:!0,angle0:.88},{name:"Mars",radius:.0024,orbit:.056,speed:.1,spin:.22,tex:"8k_mars.webp",normalTex:"4k_mars_normal.webp",normalScale:1.25,atmoColor:[.92,.46,.26],atmoStrength:.34,angle0:3.7},{name:"Jupiter",radius:.0078,orbit:.078,speed:.055,spin:.45,tex:"4k_jupiter.webp",angle0:5.1},{name:"Saturn",radius:.0064,orbit:.104,speed:.038,spin:.38,tex:"4k_saturn.webp",hasRings:!0,angle0:2.42},{name:"Uranus",radius:.0044,orbit:.128,speed:.024,spin:.28,tex:"2k_uranus.webp",angle0:4.5},{name:"Neptune",radius:.0042,orbit:.15,speed:.018,spin:.26,tex:"2k_neptune.webp",angle0:1.2}];for(const l of o){const c=[];for(let g=0;g<=128;g++){const _=g/128*Math.PI*2;c.push(new F(Math.cos(_)*l.orbit,0,Math.sin(_)*l.orbit))}const u=new Bt().setFromPoints(c),d=new Bn({color:l.isEarth?3718648:15253872,transparent:!0,opacity:l.isEarth?.28:.14});this.solarOrbitsGroup.add(new Us(u,d));const h=new Kt;h.rotation.y=l.angle0,this.solarGroup.add(h);let f;if(l.isEarth){const g=t("8k_earth_day.webp"),_=t("8k_earth_night.webp"),p=t("8k_earth_clouds.webp"),m=i("4k_earth_normal.webp");this.earthMat=new xt({vertexShader:Rb,fragmentShader:Cb,uniforms:{uDayMap:{value:g},uNightMap:{value:_},uCloudsMap:{value:p},uNormalMap:{value:m},uSunDir:{value:new F(-1,0,0)},uTime:{value:0}}}),f=new Lt(new Vi(l.radius,128,128),this.earthMat),f.position.set(l.orbit,0,0),this.earthMesh=f,this.earthAtmoMat=new xt({vertexShader:Lb,fragmentShader:Nb,uniforms:{uSunDir:{value:new F(-1,0,0)},uGlowColor:{value:new Ve(.28,.64,1)}},transparent:!0,blending:Gi,depthWrite:!1,side:Yn});const x=new Lt(new Vi(l.radius*1.035,128,128),this.earthAtmoMat);f.add(x);const b=new xt({vertexShader:wd,fragmentShader:Rd,uniforms:{uAlbedoMap:{value:t("8k_moon.webp")},uNormalMap:{value:i("4k_moon_normal.webp")},uSunDir:{value:new F(-1,0,0)},uAtmoColor:{value:new Ve(0,0,0)},uAtmoStrength:{value:0},uNormalScale:{value:1.45}}}),S=new Lt(new Vi(l.radius*.27,128,128),b);S.position.set(l.radius*2.8,l.radius*.35,-l.radius*.9),f.add(S),this.rockyLightTargets.push({mesh:S,mat:b})}else if(l.normalTex){const g=new xt({vertexShader:wd,fragmentShader:Rd,uniforms:{uAlbedoMap:{value:t(l.tex)},uNormalMap:{value:i(l.normalTex)},uSunDir:{value:new F(-1,0,0)},uAtmoColor:{value:l.atmoColor?new Ve(l.atmoColor[0],l.atmoColor[1],l.atmoColor[2]):new Ve(0,0,0)},uAtmoStrength:{value:l.atmoStrength??0},uNormalScale:{value:l.normalScale??1.25}}});f=new Lt(new Vi(l.radius,128,128),g),f.position.set(l.orbit,0,0),this.rockyLightTargets.push({mesh:f,mat:g})}else{const g=new yg({map:t(l.tex),roughness:.8,metalness:.04});if(f=new Lt(new Vi(l.radius,128,128),g),f.position.set(l.orbit,0,0),l.hasRings){this.saturnMesh=f;const _=new ou(l.radius*1.32,l.radius*2.45,192),p=_.attributes.position,m=_.attributes.uv;for(let S=0;S<p.count;S++){const E=Math.hypot(p.getX(S),p.getY(S));m.setXY(S,(E-l.radius*1.32)/(l.radius*(2.45-1.32)),.5)}const x=t("8k_saturn_ring_alpha.png");this.saturnRingMat=new xt({vertexShader:Pb,fragmentShader:Db,uniforms:{uRingMap:{value:x},uPlanetCenter:{value:new F},uPlanetRadius:{value:l.radius},uSunDir:{value:new F(1,0,0)}},side:an,transparent:!0,depthWrite:!1});const b=new Lt(_,this.saturnRingMat);b.rotation.x=Math.PI*.5-.42,f.add(b)}}h.add(f),this.planets.push({name:l.name,mesh:f,pivot:h,orbitRadius:l.orbit,radius:l.radius,speed:l.speed,spinSpeed:l.spin})}this.solarOrbitsGroup.visible=this.showOrbits,this.solarGroup.add(this.solarOrbitsGroup)}initGaiaGuides(){const e=[50,100,200,300];for(const n of e){const s=[];for(let c=0;c<=180;c++){const u=c/180*Math.PI*2;s.push(new F(Math.cos(u)*n,0,Math.sin(u)*n))}const a=new Bt().setFromPoints(s),o=n===200||n===300,l=new Bn({color:o?15253872:3718648,transparent:!0,opacity:o?.28:.14});this.shellRingsGroup.add(new Us(a,l))}this.shellRingsGroup.visible=this.showShells,this.gaiaGroup.add(this.shellRingsGroup);const t=new Og(300,12,6,96,3718648,1976635),i=t.material;i.transparent=!0,i.opacity=.22,t.visible=this.showGrid,this.galacticGridHelper=t,this.gaiaGroup.add(t)}initMilkyWayGalaxy(){const t=new Float32Array(27e4),i=new Float32Array(9e4*3),n=new Float32Array(9e4);let s=424242;const a=()=>(s=s*1664525+1013904223>>>0,s/4294967296),o=4;for(let h=0;h<9e4;h++){const f=h<18e3;let g=0,_=0,p=0,m=0;if(f){const x=Math.pow(a(),1.8)*3400,b=a()*Math.PI*2,S=(a()-.5)*Math.PI;g=x*Math.cos(S)*Math.cos(b)*1.45,_=x*Math.sin(S)*.42,p=x*Math.cos(S)*Math.sin(b)*.85,m=x/16e3}else{const x=h%o,b=1200+Math.pow(a(),.92)*14800;m=b/16e3;const S=Math.log(b/900)*2.55,E=(a()-.5)*(.42+m*.55),A=x/o*Math.PI*2+S+E;g=Math.cos(A)*b+(a()-.5)*650,p=Math.sin(A)*b+(a()-.5)*650,_=(a()-.5)*(950*Math.exp(-m*1.8)+220)}if(t[h*3]=g,t[h*3+1]=_,t[h*3+2]=p,f||m<.22)i[h*3]=1,i[h*3+1]=.86,i[h*3+2]=.62;else{const x=a();i[h*3]=x>.65?.56:.84,i[h*3+1]=x>.65?.78:.88,i[h*3+2]=1}n[h]=f?1.8+a()*2.2:1+a()*2.4}const l=new Bt;l.setAttribute("position",new jt(t,3)),l.setAttribute("aColor",new jt(i,3)),l.setAttribute("aSize",new jt(n,1)),this.milkyWayMat=new xt({vertexShader:kb,fragmentShader:Gb,uniforms:{uPixelRatio:{value:this.getTargetPixelRatio()},uOpacity:{value:1}},transparent:!0,depthWrite:!1,blending:Gi}),this.milkyWayGroup.add(new ol(l,this.milkyWayMat));const c=[];for(let h=0;h<=64;h++){const f=h/64*Math.PI*2;c.push(new F(8178+Math.cos(f)*520,0,Math.sin(f)*520))}const u=new Bt().setFromPoints(c),d=new Bn({color:3718648,transparent:!0,opacity:.9});this.milkyWayGroup.add(new Us(u,d))}initTon618(){this.ton618Mat=new xt({vertexShader:Bb,fragmentShader:zb,uniforms:{uTime:{value:0},uOpacity:{value:1},uTilt:{value:.24}},transparent:!0,depthWrite:!1,blending:qr}),this.ton618Mesh=new Lt(new Qn(5.6,5.6),this.ton618Mat),this.ton618Group.add(this.ton618Mesh)}focusEarthLowOrbit(e=1.6){if(!this.earthMesh)return;this.solarGroup.updateMatrixWorld(!0);const t=new F;this.earthMesh.getWorldPosition(t),this.followTargetMesh=this.earthMesh,this.lastFollowPos.copy(t);const i=t.clone().negate().normalize(),n=new F(-i.z,.24,i.x).normalize(),s=t.clone().addScaledVector(n,.0084).addScaledVector(i,.0056);e<=0?(this.camera.position.copy(s),this.controls.target.copy(t),this.controls.update()):(Rt.killTweensOf(this.camera.position),Rt.killTweensOf(this.controls.target),Rt.to(this.camera.position,{x:s.x,y:s.y,z:s.z,duration:e,ease:"power3.inOut"}),Rt.to(this.controls.target,{x:t.x,y:t.y,z:t.z,duration:e,ease:"power3.inOut"}))}focusSaturnRings(e=1.8){if(!this.saturnMesh)return;this.solarGroup.updateMatrixWorld(!0);const t=new F;this.saturnMesh.getWorldPosition(t),this.followTargetMesh=this.saturnMesh,this.lastFollowPos.copy(t);const i=t.clone().negate().normalize(),n=new F(-i.z,.36,i.x).normalize(),s=t.clone().addScaledVector(n,.022).addScaledVector(i,.011);e<=0?(this.camera.position.copy(s),this.controls.target.copy(t),this.controls.update()):(Rt.killTweensOf(this.camera.position),Rt.killTweensOf(this.controls.target),Rt.to(this.camera.position,{x:s.x,y:s.y,z:s.z,duration:e,ease:"power3.inOut"}),Rt.to(this.controls.target,{x:t.x,y:t.y,z:t.z,duration:e,ease:"power3.inOut"}))}async bootDataPipeline(){try{await Pc.init(this.baseUrl);const e=await Sb(this.baseUrl);this.callbacks.onManifest?.(e);const[t,i,n]=await Promise.all([Eb(this.baseUrl),bb(this.baseUrl),yb(this.baseUrl).catch(()=>new Float32Array(0))]);this.callbacks.onSearchableReady?.(t,i),this.buildSparcField(i),this.buildWideBinaries(n);for(const s of e.tiers){if(this.disposed)return;const a=await Mb(this.baseUrl,s.file);if(this.disposed)return;this.gaiaChunks.push(a),this.mountGaiaChunk(a),this.loadedStarsTotal+=a.count,this.callbacks.onProgress?.(this.loadedStarsTotal,e.total_stars,a.tier),a.tier===0&&this.callbacks.onTier0Ready?.()}this.applyQualityBudget()}catch(e){console.error("[AETERNA COSMOS] Data pipeline error:",e),this.callbacks.onTier0Ready?.()}}mountGaiaChunk(e){const t=new Bt;t.setAttribute("position",new gh(e.pos,3,!0)),t.setAttribute("aPos",new gh(e.pos,3,!0)),t.setAttribute("aVel",new lg(e.vel,3,!0)),t.setAttribute("aProps",new cg(e.props,4,!0)),t.boundingSphere=new hs(new F(0,0,0),e.maxPc+40);const i=new xt({vertexShader:Ab,fragmentShader:wb,uniforms:{uMaxPc:{value:e.maxPc},uVelMax:{value:e.velMax},uTimeYears:{value:this.timeYears},uPixelRatio:{value:this.getTargetPixelRatio()},uOpacity:{value:1},uBrightness:{value:e.tier===0?.62:e.tier===1?.28:.16},uSpectralFilter:{value:this.spectralFilter}},transparent:!0,depthWrite:!1,blending:Gi}),n=new ol(t,i);n.frustumCulled=!1,n.userData.tier=e.tier,this.gaiaGroup.add(n),this.gaiaTierMeshes.push(n),this.gaiaMaterials.push(i)}buildWideBinaries(e){if(e.length<6)return;const t=new Bt;t.setAttribute("position",new jt(e,3));const i=new Bn({color:16172115,transparent:!0,opacity:.45,blending:Gi,depthWrite:!1});this.wideBinaryLines=new fc(t,i),this.wideBinaryLines.visible=this.showWideBinaries,this.gaiaGroup.add(this.wideBinaryLines)}buildSparcField(e){if(!e.length)return;const t=e.length,i=new Float32Array(t*3),n=new Float32Array(t),s=new Float32Array(t),a=new Float32Array(t);for(let c=0;c<t;c++){const u=e[c];i[c*3]=u.x,i[c*3+1]=u.y,i[c*3+2]=u.z,n[c]=Math.max(1.4,Math.min(7.5,Math.log10(u.lum_1e9+1.5)*3.4+u.rdisk_kpc*.28)),s[c]=u.hubble_type,a[c]=u.vflat_kms||110}const o=new Bt;o.setAttribute("position",new jt(i,3)),o.setAttribute("aSize",new jt(n,1)),o.setAttribute("aHubble",new jt(s,1)),o.setAttribute("aVflat",new jt(a,1)),this.sparcMat=new xt({vertexShader:Hb,fragmentShader:Vb,uniforms:{uPixelRatio:{value:this.getTargetPixelRatio()},uOpacity:{value:1}},transparent:!0,depthWrite:!1,blending:Gi}),this.sparcGroup.add(new ol(o,this.sparcMat));const l=[];for(let c=0;c<t;c++){const u=e[c];let d=0;for(let h=c+1;h<t&&d<2;h++){const f=e[h];Math.hypot(u.x-f.x,u.y-f.y,u.z-f.z)<16&&(l.push(u.x,u.y,u.z,f.x,f.y,f.z),d++)}}if(l.length>0){const c=new Bt;c.setAttribute("position",new kt(l,3));const u=new Bn({color:9133302,transparent:!0,opacity:.22,blending:Gi,depthWrite:!1});this.sparcGroup.add(new fc(c,u))}}setScaleVisibility(e){this.currentScaleMode=e,this.solarGroup.visible=e==="solar"||e==="gaia",this.gaiaGroup.visible=e==="solar"||e==="gaia",this.milkyWayGroup.visible=e==="milkyway",this.sparcGroup.visible=e==="sparc",this.ton618Group.visible=e==="ton618",e!=="gaia"&&(this.proceduralSystem.group.visible=!1),e==="solar"||e==="gaia"?(this.controls.minDistance=12e-5,this.controls.maxDistance=1600):e==="milkyway"?(this.controls.minDistance=1200,this.controls.maxDistance=65e3):e==="sparc"?(this.controls.minDistance=4,this.controls.maxDistance=420):(this.controls.minDistance=2,this.controls.maxDistance=11)}materializeAndFlyToStar(e,t,i=2){this.stopViralMegaZoom(),this.followTargetMesh=null,this.setScaleVisibility("gaia"),this.proceduralSystem.materialize(e);const n=this.proceduralSystem.starRadius,s=this.proceduralSystem.planets.length>=5?6.6:this.proceduralSystem.planets.length>0?5.2:4.2,a=new F(e.x+n*s,e.y+n*(s*.44),e.z+n*(s*1.08));i<=0?(this.camera.position.copy(a),this.controls.target.set(e.x,e.y,e.z),this.controls.update()):(Rt.killTweensOf(this.camera.position),Rt.killTweensOf(this.controls.target),Rt.to(this.camera.position,{x:a.x,y:a.y,z:a.z,duration:i,ease:"power3.inOut"}),Rt.to(this.controls.target,{x:e.x,y:e.y,z:e.z,duration:i,ease:"power3.inOut"}));const o=t??{name:e.name,tier:0,index:0,x:e.x,y:e.y,z:e.z,distPc:e.distPc,bpRp:e.bpRp,absMg:e.absMg,appG:e.absMg,flags:e.isBinary?4:0,spectral:"Star",isBinary:!!e.isBinary};this.callbacks.onStarSelected?.(o,this.proceduralSystem.planets)}flyToMaterializedPlanet(e,t=1.6){const i=this.proceduralSystem.planets[e];if(!i)return;this.proceduralSystem.group.updateMatrixWorld(!0);const n=new F;i.mesh.getWorldPosition(n),this.followTargetMesh=i.mesh,this.lastFollowPos.copy(n);const s=i.radius*3.4,a=n.clone().add(new F(s,s*.4,s));Rt.killTweensOf(this.camera.position),Rt.killTweensOf(this.controls.target),Rt.to(this.camera.position,{x:a.x,y:a.y,z:a.z,duration:t,ease:"power3.inOut"}),Rt.to(this.controls.target,{x:n.x,y:n.y,z:n.z,duration:t,ease:"power3.inOut"})}flyToRandomRealStar(){const e=Kb(this.gaiaChunks);e&&this.materializeAndFlyToStar({name:e.name,x:e.x,y:e.y,z:e.z,bpRp:e.bpRp,absMg:e.absMg,distPc:e.distPc,isBinary:e.isBinary},e,1.9)}flyToWaypoint(e,t=2){if(this.stopViralMegaZoom(),this.followTargetMesh=null,this.callbacks.onWaypointChange?.(e),e.id==="solar-earth"){this.setScaleVisibility("solar"),this.focusEarthLowOrbit(t);return}if(e.id==="saturn-rings"){this.setScaleVisibility("solar"),this.focusSaturnRings(t);return}if(e.materializeStar){this.materializeAndFlyToStar({name:e.nameEn,x:e.target[0],y:e.target[1],z:e.target[2],bpRp:e.telemetry.bpRp??.8,absMg:e.telemetry.absMg??4.5,distPc:e.telemetry.distPc??5,isBinary:e.isBinary,confirmedSystemId:e.confirmedSystemId},void 0,t);return}this.setScaleVisibility(e.scaleMode),t<=0?(this.camera.position.set(e.camPos[0],e.camPos[1],e.camPos[2]),this.controls.target.set(e.target[0],e.target[1],e.target[2]),this.controls.update()):(Rt.killTweensOf(this.camera.position),Rt.killTweensOf(this.controls.target),Rt.to(this.camera.position,{x:e.camPos[0],y:e.camPos[1],z:e.camPos[2],duration:t,ease:"power3.inOut"}),Rt.to(this.controls.target,{x:e.target[0],y:e.target[1],z:e.target[2],duration:t,ease:"power3.inOut"}))}setMegaZoomLog(e){const t=Math.max(0,Math.min(1,e));if(this.megaZoomU=t,Rt.killTweensOf(this.camera.position),Rt.killTweensOf(this.controls.target),t<.14){if(this.setScaleVisibility("solar"),this.earthMesh){this.solarGroup.updateMatrixWorld(!0);const i=new F;this.earthMesh.getWorldPosition(i);const n=t/.14,s=.0105*Math.pow(18,n),a=i.clone().lerp(new F(0,0,0),n);this.followTargetMesh=n<.25?this.earthMesh:null,this.lastFollowPos.copy(i),this.controls.target.copy(a),this.camera.position.set(a.x+s*.72,a.y+s*.36,a.z+s*.72)}}else if(t<.56){this.followTargetMesh=null,this.setScaleVisibility("gaia");const i=(t-.14)/.42,n=.22*Math.pow(2400,i);this.controls.target.set(0,0,0),this.camera.position.set(n*.65,n*.38,n*.68)}else if(t<.78){this.followTargetMesh=null,this.setScaleVisibility("milkyway");const i=(t-.56)/.22,n=6e3*Math.pow(5.5,i);this.controls.target.set(0,0,0),this.camera.position.set(n*.62,n*.48,n*.68)}else if(t<.92){this.followTargetMesh=null,this.setScaleVisibility("sparc");const i=(t-.78)/.14,n=35*Math.pow(5.2,i);this.controls.target.set(0,0,0),this.camera.position.set(n*.62,n*.42,n*.72)}else{this.followTargetMesh=null,this.setScaleVisibility("ton618");const n=7.5-(t-.92)/.08*3.3;this.controls.target.set(0,0,0),this.camera.position.set(0,.55,n)}this.controls.update()}startViralMegaZoom(){this.stopAutoVoyage(),this.stopViralMegaZoom();const e={u:this.megaZoomU>=.98?0:this.megaZoomU};this.megaZoomTween=Rt.to(e,{u:1,duration:24*(1-e.u)+1.5,ease:"none",onUpdate:()=>this.setMegaZoomLog(e.u),onComplete:()=>{this.megaZoomTween=null}})}stopViralMegaZoom(){this.megaZoomTween&&(this.megaZoomTween.kill(),this.megaZoomTween=null)}startAutoVoyage(){this.stopViralMegaZoom(),this.stopAutoVoyage(),this.autoVoyageIndex=0,this.flyToWaypoint(Vn[0],1.8),this.autoVoyageTimer=window.setInterval(()=>{this.autoVoyageIndex=(this.autoVoyageIndex+1)%Vn.length,this.flyToWaypoint(Vn[this.autoVoyageIndex],2.4)},6500)}stopAutoVoyage(){this.autoVoyageTimer!==null&&(clearInterval(this.autoVoyageTimer),this.autoVoyageTimer=null)}onPointerDown=e=>{this.pointerDownPos={x:e.clientX,y:e.clientY}};onPointerUp=e=>{if(Math.hypot(e.clientX-this.pointerDownPos.x,e.clientY-this.pointerDownPos.y)>5||this.currentScaleMode!=="solar"&&this.currentScaleMode!=="gaia")return;const t=this.renderer.domElement.getBoundingClientRect();if(this.ndc.x=(e.clientX-t.left)/t.width*2-1,this.ndc.y=-((e.clientY-t.top)/t.height)*2+1,this.raycaster.setFromCamera(this.ndc,this.camera),this.proceduralSystem.group.visible&&this.proceduralSystem.planets.length>0){const n=this.proceduralSystem.planets.map(a=>a.mesh),s=this.raycaster.intersectObjects(n,!1);if(s.length>0){const a=n.indexOf(s[0].object);if(a>=0){this.flyToMaterializedPlanet(a);return}}}const i=Ld(this.gaiaChunks,this.raycaster.ray.origin,this.raycaster.ray.direction,this.timeYears,4,.018);i&&this.materializeAndFlyToStar({name:i.name,x:i.x,y:i.y,z:i.z,bpRp:i.bpRp,absMg:i.absMg,distPc:i.distPc,isBinary:i.isBinary},i,1.8)};onPointerMove=e=>{const t=performance.now();if(t-this.lastHoverMs<85)return;if(this.lastHoverMs=t,this.currentScaleMode!=="gaia"&&this.currentScaleMode!=="solar"){this.callbacks.onStarHovered?.(null,0,0);return}const i=this.renderer.domElement.getBoundingClientRect();this.ndc.x=(e.clientX-i.left)/i.width*2-1,this.ndc.y=-((e.clientY-i.top)/i.height)*2+1,this.raycaster.setFromCamera(this.ndc,this.camera);const n=Ld(this.gaiaChunks,this.raycaster.ray.origin,this.raycaster.ray.direction,this.timeYears,2,.014);this.callbacks.onStarHovered?.(n,e.clientX,e.clientY)};setQuality(e){this.quality=e;const t=this.getTargetPixelRatio();this.renderer.setPixelRatio(t),this.composer.setPixelRatio(t);for(const i of this.gaiaMaterials)i.uniforms.uPixelRatio.value=t;this.milkyWayMat&&(this.milkyWayMat.uniforms.uPixelRatio.value=t),this.sparcMat&&(this.sparcMat.uniforms.uPixelRatio.value=t),this.applyQualityBudget()}applyQualityBudget(){const e=this.quality==="ultra"?3:this.quality==="high"?1:0;for(const t of this.gaiaTierMeshes)t.visible=t.userData.tier<=e}setTimeYears(e){this.timeYears=e;for(const t of this.gaiaMaterials)t.uniforms.uTimeYears.value=e}setSpectralFilter(e){this.spectralFilter=e;for(const t of this.gaiaMaterials)t.uniforms.uSpectralFilter.value=e}setWideBinariesVisible(e){this.showWideBinaries=e,this.wideBinaryLines&&(this.wideBinaryLines.visible=e)}setShellsVisible(e){this.showShells=e,this.shellRingsGroup.visible=e}setGridVisible(e){this.showGrid=e,this.galacticGridHelper&&(this.galacticGridHelper.visible=e)}setOrbitsVisible(e){this.showOrbits=e,this.solarOrbitsGroup.visible=e}setBloomStrength(e){this.bloomPass.strength=e}handleResize=()=>{if(this.disposed)return;const e=this.container.clientWidth||window.innerWidth,t=this.container.clientHeight||window.innerHeight,i=this.getTargetPixelRatio();this.camera.aspect=e/t,this.camera.updateProjectionMatrix(),this.renderer.setPixelRatio(i),this.renderer.setSize(e,t),this.composer.setPixelRatio(i),this.composer.setSize(e,t);for(const n of this.gaiaMaterials)n.uniforms.uPixelRatio.value=i;this.milkyWayMat&&(this.milkyWayMat.uniforms.uPixelRatio.value=i),this.sparcMat&&(this.sparcMat.uniforms.uPixelRatio.value=i)};animate=()=>{if(this.disposed)return;this.rafId=requestAnimationFrame(this.animate);const e=performance.now(),t=Math.min((e-this.lastFrameMs)*.001,.05);this.lastFrameMs=e;const i=(e-this.startMs)*.001;if(this.solarGroup.visible){this.sunMat&&(this.sunMat.uniforms.uTime.value=i),this.sunCoronaMat&&(this.sunCoronaMat.uniforms.uTime.value=i),this.sunCoronaMesh&&this.sunCoronaMesh.quaternion.copy(this.camera.quaternion),this.earthMat&&(this.earthMat.uniforms.uTime.value=i);for(const n of this.planets)n.pivot.rotation.y+=n.speed*t*.04,n.mesh.rotation.y+=n.spinSpeed*t*.35;if(this.solarGroup.updateMatrixWorld(!0),this.earthMesh&&this.earthMat&&this.earthAtmoMat){this.earthMesh.getWorldPosition(this.tmpVec);const n=this.tmpVec.negate().normalize();this.earthMat.uniforms.uSunDir.value.copy(n),this.earthAtmoMat.uniforms.uSunDir.value.copy(n)}for(const n of this.rockyLightTargets)n.mesh.getWorldPosition(this.tmpVec),n.mat.uniforms.uSunDir.value.copy(this.tmpVec).negate().normalize();this.saturnMesh&&this.saturnRingMat&&(this.saturnMesh.getWorldPosition(this.tmpVec),this.saturnRingMat.uniforms.uPlanetCenter.value.copy(this.tmpVec),this.saturnRingMat.uniforms.uSunDir.value.copy(this.tmpVec).negate().normalize())}if(this.proceduralSystem.update(t,i,this.camera.quaternion),this.followTargetMesh){this.scene.updateMatrixWorld(!0);const n=new F;this.followTargetMesh.getWorldPosition(n);const s=n.clone().sub(this.lastFollowPos);this.camera.position.add(s),this.controls.target.add(s),this.lastFollowPos.copy(n)}if(this.milkyWayGroup.visible&&(this.milkyWayGroup.rotation.y+=t*.012),this.ton618Group.visible&&this.ton618Mat&&this.ton618Mesh){this.ton618Mat.uniforms.uTime.value=i,this.ton618Mesh.quaternion.copy(this.camera.quaternion);const n=mf.clamp(.16+Math.abs(this.camera.position.y)*.09,.14,.55);this.ton618Mat.uniforms.uTilt.value=n}if(this.sparcGroup.visible&&(this.sparcGroup.rotation.y+=t*.014),this.controls.update(),this.composer.render(),this.fpsFrames++,this.fpsAccum+=t,this.fpsAccum>=.45){this.currentFps=Math.round(this.fpsFrames/this.fpsAccum),this.fpsFrames=0,this.fpsAccum=0;const n=this.camera.position.distanceTo(this.controls.target);this.callbacks.onTelemetry?.(this.currentFps,n,this.currentScaleMode,this.megaZoomU)}};dispose(){this.disposed=!0,this.stopAutoVoyage(),this.stopViralMegaZoom(),cancelAnimationFrame(this.rafId),window.removeEventListener("resize",this.handleResize),this.renderer.domElement.removeEventListener("pointerdown",this.onPointerDown),this.renderer.domElement.removeEventListener("pointerup",this.onPointerUp),this.renderer.domElement.removeEventListener("pointermove",this.onPointerMove),this.controls.dispose(),this.renderer.dispose(),this.renderer.domElement.parentNode&&this.renderer.domElement.parentNode.removeChild(this.renderer.domElement)}}const ca={en:{brandTitle:"AETERNA COSMOS",brandSub:"8K ULTRA-HD · 100% REAL DATA · ESA Gaia DR4 (1.85M)",searchPlaceholder:"Search real star, NASA exoplanet, galaxy, TON 618…  ( / )",autoVoyage:"Auto-Voyage",stopVoyage:"Stop Tour",controls:"Observatory",provenance:"Science & DOIs",hideHud:"Hide HUD (H)",showHud:"Show HUD (H)",starsLoaded:"ESA Gaia DR4 Stars",quality:"GPU Star Budget",timeWarp:"3D Proper Motion Time-Warp",resetEpoch:"Reset J2016.0",layers:"Observatory Layers",wideBinaries:"M52 Wide-Binary Bonds",distanceShells:"Distance Shells (50–300 pc)",galacticGrid:"Galactic Disk Grid",planetOrbits:"Solar System Orbits",bloomStrength:"HDR Optical Bloom",spectralFilter:"Spectral Filter",allStars:"All",binariesOnly:"Binaries",hrTitle:"Live 1.85M-Star Hertzsprung–Russell Diagram",hrSub:"Color Index (BP − RP) vs Absolute Magnitude M_G",wasmEngine:"Rust/WASM Physics Kernel",ton618Title:"TON 618 · 5-Theorem Relativistic Engine",probeRadius:"Probe Orbital Radius",massModel:"Mass Estimate",rsLabel:"Schwarzschild Radius",tidalLabel:"Tidal Force (1.8 m)",ffLabel:"Horizon → Core Free-Fall",hawkingLabel:"Hawking Temperature",lqgLabel:"LQG Quantum Bounce",boussoLabel:"Holographic Capacity",scrLabel:"MSS Fast Scrambling",gjwLabel:"GJW Wormhole Shift",noConfirmedPlanets:"0 confirmed exoplanets in NASA Archive · Real stellar astrometry only (zero fictional worlds)",loadingTitle:"Initializing AETERNA COSMOS · 8K ULTRA-HD",loadingSub:"Streaming 1.85M real ESA Gaia DR4 stars & 8K NASA maps to WebGL2 GPU…",close:"Close"},bg:{brandTitle:"AETERNA COSMOS",brandSub:"8K ULTRA-HD · 100% РЕАЛНИ ДАННИ · ESA Gaia DR4 (1.85M)",searchPlaceholder:"Търси реална звезда, NASA екзопланета, галактика, TON 618…  ( / )",autoVoyage:"Авто-Пътешествие",stopVoyage:"Спри Тура",controls:"Обсерватория",provenance:"Наука и DOI",hideHud:"Скрий HUD (H)",showHud:"Покажи HUD (H)",starsLoaded:"ESA Gaia DR4 Звезди",quality:"GPU Звезден Бюджет",timeWarp:"3D Собствено Движение (Time-Warp)",resetEpoch:"Епоха J2016.0",layers:"Слоеве на Обсерваторията",wideBinaries:"M52 Двойни Звезди (Връзки)",distanceShells:"Дистанционни Сфери (50–300 pc)",galacticGrid:"Галактическа Координатна Мрежа",planetOrbits:"Орбитите в Слънчевата Система",bloomStrength:"HDR Оптичен Блум",spectralFilter:"Спектрален Филтър",allStars:"Всички",binariesOnly:"Двойни",hrTitle:"Реална Диаграма на Херцшпрунг–Ръсел (1.85M)",hrSub:"Цветен индекс (BP − RP) срещу Абсолютна величина M_G",wasmEngine:"Rust/WASM Физично Ядро",ton618Title:"TON 618 · 5-Теоремно Релативистично Ядро",probeRadius:"Орбитален радиус на сондата",massModel:"Модел на масата",rsLabel:"Радиус на Шварцшилд",tidalLabel:"Приливна сила (1.8 м)",ffLabel:"Свободно падане R_s → 0",hawkingLabel:"Температура на Хокинг",lqgLabel:"LQG Квантов отскок",boussoLabel:"Холографски капацитет",scrLabel:"MSS Бързо разбъркване",gjwLabel:"GJW Червейна дупка ΔV",noConfirmedPlanets:"0 потвърдени екзопланети в NASA Archive · Само реална звездна астрометрия (без измислени планети)",loadingTitle:"Зареждане на AETERNA COSMOS · 8K ULTRA-HD",loadingSub:"Стрийминг на 1.85 млн. реални ESA Gaia DR4 звезди и 8K NASA карти към WebGL2 GPU…",close:"Затвори"}};var Jb=Vt('<p class="ins-desc"> </p>'),Qb=Vt('<button type="button"> </button>'),$b=Vt('<div class="exo-detail-box"><div class="exo-detail-title"> </div> <div class="exo-detail-stats"><span> </span> <span> </span> <span> </span> <span> </span> <span> </span> <span> </span></div> <div class="exo-honest-note"> </div></div>'),jb=Vt('<div class="exo-honest-note" style="margin-top:0.35rem;"> </div>'),eE=Vt(`<div style="margin-bottom:0.65rem;"><div class="m-label" style="margin-bottom:0.3rem; font-size:0.64rem; color:#e8c170; font-family:'JetBrains Mono',monospace;"> </div> <div class="pill-row"><button type="button"> </button> <!></div> <!></div>`),tE=Vt('<div class="real-data-badge"> </div>'),iE=Vt(`<div style="margin-bottom:0.65rem;"><div class="row-between" style="margin-bottom:0.3rem; font-size:0.72rem;"><span> </span> <div style="display:flex; gap:0.3rem;"><button type="button">40.7B (Ge)</button> <button type="button">66.0B (Shemmer)</button></div></div> <div class="row-between" style="font-size:0.72rem; margin-bottom:0.2rem;"><span> </span> <b style="font-family:'JetBrains Mono',monospace; color:#38bdf8;"> </b></div> <input type="range" min="1.01" max="20" step="0.05" style="width:100%;"/></div> <div class="metrics-grid"><div class="metric-box"><div class="m-label"> </div> <div class="m-val"> </div></div> <div class="metric-box"><div class="m-label"> </div> <div class="m-val"> </div></div> <div class="metric-box"><div class="m-label"> </div> <div class="m-val"> </div></div> <div class="metric-box"><div class="m-label"> </div> <div class="m-val"> </div></div> <div class="metric-box"><div class="m-label"> </div> <div class="m-val"> </div></div> <div class="metric-box"><div class="m-label"> </div> <div class="m-val"> </div></div> <div class="metric-box"><div class="m-label"> </div> <div class="m-val"> </div></div> <div class="metric-box"><div class="m-label"> </div> <div class="m-val"> </div></div></div>`,1),nE=Vt('<div class="metrics-grid"><div class="metric-box"><div class="m-label">T_eff (WASM)</div> <div class="m-val"> </div></div> <div class="metric-box"><div class="m-label">Luminosity</div> <div class="m-val"> </div></div> <div class="metric-box"><div class="m-label">Radius</div> <div class="m-val"> </div></div> <div class="metric-box"><div class="m-label">Distance</div> <div class="m-val"> </div></div></div>'),rE=Vt('<aside class="inspector-card" aria-label="Astrophysics Telemetry"><div class="ins-head"><div><span class="ins-badge"> </span> <h2> </h2> <div class="ins-sub"> </div></div></div> <!> <!> <!></aside>');function sE(r,e){ls(e,!0);let t=rt(66),i=rt(1.05),n=rt(null);Oc(()=>{e.selectedName,e.waypoint.id,Te(n,null)});const s=Mi(()=>ca[e.lang]),a=Mi(()=>!!e.selectedName&&e.selectedName!==e.waypoint.nameEn),o=Mi(()=>!!e.waypoint.telemetry.isTon618&&!I(a)),l=Mi(()=>!I(o)&&(!!e.selectedName||!!e.waypoint.materializeStar)),c=Mi(()=>I(n)!==null?e.systemPlanets[I(n)]??null:null),u=Mi(()=>Pc.evalTon618(I(t),I(i))),d=Mi(()=>{const O=e.selectedMeta??e.waypoint.telemetry;return O.bpRp===void 0||O.absMg===void 0||O.distPc===void 0?null:Pc.evalStarPhysics(O.bpRp,O.absMg,Math.max(.5,O.distPc))});var h=rE(),f=Re(h),g=Re(f),_=Re(g),p=xe(_,!0),m=ne(_,2),x=xe(m,!0),b=ne(m,2),S=xe(b,!0);Ae(g),Ae(f);var E=ne(f,2);{var A=O=>{var P=Jb(),k=xe(P,!0);Ft(()=>Se(k,e.lang==="en"?e.waypoint.descriptionEn:e.waypoint.descriptionBg)),wt(O,P)};ln(E,O=>{I(a)||O(A)})}var v=ne(E,2);{var M=O=>{var P=eE(),k=Re(P),G=xe(k,!0),z=ne(k,2),ee=Re(z);let W;var Z=xe(ee),te=ne(ee,2);Wr(te,17,()=>e.systemPlanets,Vr,(ie,fe)=>{var be=Qb();let de;var Oe=xe(be);Ft(()=>{de=ji(be,1,"mini-pill",null,de,{active:I(n)===I(fe).index}),Se(Oe,`🪐 ${I(fe).name??""} · ${I(fe).eqTempK??""}K`)}),ht("click",be,()=>{Te(n,I(fe).index,!0),e.onFocusPlanet(I(fe).index)}),wt(ie,be)}),Ae(z);var me=ne(z,2);{var Pe=ie=>{var fe=$b(),be=Re(fe),de=xe(be),Oe=ne(be,2),ft=Re(Oe),Ne=xe(ft),$e=ne(ft,2),st=xe($e),qe=ne($e,2),Mt=xe(qe),we=ne(qe,2),je=xe(we),_e=ne(we,2),it=xe(_e),Ke=ne(_e,2),ct=xe(Ke,!0);Ae(Oe);var Et=ne(Oe,2),Pt=xe(Et,!0);Ae(fe),Ft((U,Ot,Ge,tt)=>{Se(de,`${I(c).name??""} · ${(e.lang==="en"?I(c).archetypeName:I(c).archetypeNameBg)??""}`),Se(Ne,`${U??""} R⊕`),Se(st,`${Ot??""} M⊕`),Se(Mt,`P = ${Ge??""} d`),Se(je,`a = ${tt??""} AU`),Se(it,`T_eq = ${I(c).eqTempK??""} K`),Se(ct,I(c).discoveryYear),Se(Pt,e.lang==="en"?I(c).captionEn:I(c).captionBg)},[()=>I(c).radiusEarth.toFixed(2),()=>I(c).massEarth.toFixed(2),()=>I(c).periodDays.toFixed(2),()=>I(c).semiMajorAu.toFixed(4)]),wt(ie,fe)},q=ie=>{var fe=jb(),be=xe(fe,!0);Ft(()=>Se(be,e.lang==="en"?e.systemPlanets[0].captionEn:e.systemPlanets[0].captionBg)),wt(ie,fe)};ln(me,ie=>{I(c)?ie(Pe):ie(q,-1)})}Ae(P),Ft(()=>{Se(G,e.lang==="en"?`NASA CONFIRMED EXOPLANETS (${e.systemPlanets.length} REAL)`:`ПОТВЪРДЕНИ ОТ NASA ЕКЗОПЛАНЕТИ (${e.systemPlanets.length} РЕАЛНИ)`),W=ji(ee,1,"mini-pill",null,W,{active:I(n)===null}),Se(Z,`☀ ${e.lang==="en"?"Host Star":"Звезда"}`)}),ht("click",ee,()=>{Te(n,null),e.onFocusStar()}),wt(O,P)},R=O=>{var P=tE(),k=xe(P);Ft(()=>Se(k,`✓ ${I(s).noConfirmedPlanets??""}`)),wt(O,P)};ln(v,O=>{e.systemPlanets.length>0&&!I(o)?O(M):I(l)&&O(R,1)})}var C=ne(v,2);{var L=O=>{var P=iE(),k=Eo(P),G=Re(k),z=Re(G),ee=xe(z,!0),W=ne(z,2),Z=Re(W);let te;var me=ne(Z,2);let Pe;Ae(W),Ae(G);var q=ne(G,2),ie=Re(q),fe=xe(ie,!0),be=ne(ie,2),de=xe(be);Ae(q);var Oe=ne(q,2);Mn(Oe),Ae(k);var ft=ne(k,2),Ne=Re(ft),$e=Re(Ne),st=xe($e,!0),qe=ne($e,2),Mt=xe(qe);Ae(Ne);var we=ne(Ne,2),je=Re(we),_e=xe(je,!0),it=ne(je,2),Ke=xe(it);Ae(we);var ct=ne(we,2),Et=Re(ct),Pt=xe(Et,!0),U=ne(Et,2),Ot=xe(U);Ae(ct);var Ge=ne(ct,2),tt=Re(Ge),ce=xe(tt,!0),gt=ne(tt,2),Be=xe(gt);Ae(Ge);var ke=ne(Ge,2),w=Re(ke),y=xe(w,!0),H=ne(w,2),re=xe(H);Ae(ke);var $=ne(ke,2),le=Re($),pe=xe(le,!0),J=ne(le,2),Q=xe(J);Ae($);var oe=ne($,2),D=Re(oe),j=xe(D,!0),K=ne(D,2),ue=xe(K);Ae(oe);var ae=ne(oe,2),he=Re(ae),Ie=xe(he,!0),Ye=ne(he,2),se=xe(Ye,!0);Ae(ae),Ae(ft),Ft((Ue,Xe,Me,Je,He,si,nr,Dn,ps)=>{Se(ee,I(s).massModel),te=ji(Z,1,"mini-pill",null,te,{active:I(t)===40.7}),Pe=ji(me,1,"mini-pill",null,Pe,{active:I(t)===66}),Se(fe,I(s).probeRadius),Se(de,`${Ue??""} R_s`),Se(st,I(s).rsLabel),Se(Mt,`${Xe??""} AU`),Se(_e,I(s).tidalLabel),Se(Ke,`${Me??""} g`),Se(Pt,I(s).ffLabel),Se(Ot,`${Je??""} d`),Se(ce,I(s).hawkingLabel),Se(Be,`${He??""} K`),Se(y,I(s).lqgLabel),Se(re,`${si??""} m`),Se(pe,I(s).boussoLabel),Se(Q,`10^${nr??""} q`),Se(j,I(s).scrLabel),Se(ue,`${Dn??""} d`),Se(Ie,I(s).gjwLabel),Se(se,ps)},[()=>I(i).toFixed(2),()=>I(u).rsAu.toFixed(1),()=>I(u).tidalG.toExponential(2),()=>I(u).freeFallRsDays.toFixed(2),()=>I(u).hawkingTempK.toExponential(2),()=>I(u).lqgBounceM.toExponential(2),()=>I(u).log10BoussoQubits.toFixed(2),()=>I(u).mssScramblingDays.toFixed(1),()=>I(u).gjwDeltaV.toFixed(4)]),ht("click",Z,()=>Te(t,40.7)),ht("click",me,()=>Te(t,66)),Kd(Oe,()=>I(i),Ue=>Te(i,Ue)),wt(O,P)},B=O=>{var P=nE(),k=Re(P),G=ne(Re(k),2),z=xe(G);Ae(k);var ee=ne(k,2),W=ne(Re(ee),2),Z=xe(W);Ae(ee);var te=ne(ee,2),me=ne(Re(te),2),Pe=xe(me);Ae(te);var q=ne(te,2),ie=ne(Re(q),2),fe=xe(ie,!0);Ae(q),Ae(P),Ft((be,de,Oe,ft)=>{Se(z,`${be??""} K`),Se(Z,`${de??""} L☉`),Se(Pe,`${Oe??""} R☉`),Se(fe,ft)},[()=>Math.round(I(d).tEffK).toLocaleString(),()=>I(d).luminositySolar>=100?I(d).luminositySolar.toFixed(0):I(d).luminositySolar.toFixed(2),()=>I(d).radiusSolar.toFixed(2),()=>e.selectedName?`${(e.selectedMeta?.distPc??0).toFixed(2)} pc`:e.lang==="en"?e.waypoint.distanceLabelEn:e.waypoint.distanceLabelBg]),wt(O,P)};ln(C,O=>{I(o)?O(L):I(d)&&O(B,1)})}Ae(h),Ft(()=>{Se(p,I(a)?"GAIA DR4 · 100% REAL DATA":e.waypoint.badge),Se(x,I(a)?e.selectedName:e.lang==="en"?e.waypoint.nameEn:e.waypoint.nameBg),Se(S,I(a)?`${e.selectedMeta?.spectral??"Star"}${e.selectedMeta?.isBinary?" · Binary":""}`:e.lang==="en"?e.waypoint.subtitleEn:e.waypoint.subtitleBg)}),wt(r,h),cs()}na(["click"]);var aE=Vt('<div class="hr-canvas-wrap"><canvas width="280" height="168"></canvas> <div class="hr-caption"> </div></div>');function oE(r,e){ls(e,!0);let t=rt(void 0);Oc(()=>{if(!I(t)||!e.manifest||!e.manifest.hr_grid.length)return;const o=I(t).getContext("2d");if(!o)return;const l=e.manifest.hr_grid_size,c=I(t).width,u=I(t).height;o.fillStyle="#03060f",o.fillRect(0,0,c,u);let d=1;for(let g=0;g<e.manifest.hr_grid.length;g++){const _=e.manifest.hr_grid[g];_>0&&(d=Math.max(d,Math.log1p(_)))}const h=c/l,f=u/l;for(let g=0;g<l;g++)for(let _=0;_<l;_++){const p=e.manifest.hr_grid[g*l+_];if(p===0)continue;const m=Math.log1p(p)/d,x=_/l,b=Math.round(x<.35?120+x*380:255),S=Math.round(x<.35?185+x*180:250-(x-.35)*230),E=Math.round(x<.4?255-x*120:Math.max(50,210-(x-.4)*280));o.fillStyle=`rgba(${b},${S},${E},${.16+m*.84})`,o.fillRect(_*h,g*f,h+.6,f+.6)}o.font='600 9px "JetBrains Mono", monospace',o.fillStyle="rgba(232, 193, 112, 0.85)",o.fillText("Red Giants",c*.56,u*.24),o.fillStyle="rgba(138, 180, 255, 0.85)",o.fillText("Main Sequence",c*.14,u*.45),o.fillStyle="rgba(200, 225, 255, 0.8)",o.fillText("White Dwarfs",c*.08,u*.86)});var i=aE(),n=Re(i);Zd(n,o=>Te(t,o),()=>I(t));var s=ne(n,2),a=xe(s,!0);Ae(i),Ft(()=>Se(a,e.caption)),wt(r,i),cs()}var lE=Vt('<button type="button"> </button>'),cE=Vt(`<aside class="control-drawer" aria-label="Observatory Controls"><div class="drawer-sec"><h3> </h3> <div class="row-between" style="margin-bottom:0.45rem;"><span> </span> <b style="font-family:'JetBrains Mono',monospace; color:#34d399;"> </b></div> <div class="pill-row"><button type="button">ULTRA (1.85M)</button> <button type="button">HIGH (600K)</button> <button type="button">LITE (120K)</button></div></div> <div class="drawer-sec"><h3> </h3> <div class="row-between" style="margin-bottom:0.35rem;"><b style="font-family:'JetBrains Mono',monospace; color:#ffd98a;"> </b> <button type="button" class="mini-pill"> </button></div> <input type="range" min="-100000" max="100000" step="1000"/></div> <div class="drawer-sec"><h3> </h3> <div class="pill-row"></div></div> <div class="drawer-sec"><h3> </h3> <label class="toggle-row"><span> </span> <input type="checkbox"/></label> <label class="toggle-row"><span> </span> <input type="checkbox"/></label> <label class="toggle-row"><span> </span> <input type="checkbox"/></label> <label class="toggle-row"><span> </span> <input type="checkbox"/></label> <div class="row-between" style="margin-top:0.45rem;"><span> </span> <b style="font-family:'JetBrains Mono',monospace;"> </b></div> <input type="range" min="0" max="1.25" step="0.05"/></div> <div class="drawer-sec"><h3> </h3> <!></div></aside>`);function uE(r,e){ls(e,!0);const t=Mi(()=>ca[e.lang]),i=[{code:-1,label:"All"},{code:0,label:"O/B"},{code:1,label:"A"},{code:2,label:"F"},{code:3,label:"G"},{code:4,label:"K"},{code:5,label:"M"},{code:6,label:"WD"},{code:7,label:"RG"},{code:9,label:"Binaries"}];var n=cE(),s=Re(n),a=Re(s),o=xe(a,!0),l=ne(a,2),c=Re(l),u=xe(c,!0),d=ne(c,2),h=xe(d);Ae(l);var f=ne(l,2),g=Re(f);let _;var p=ne(g,2);let m;var x=ne(p,2);let b;Ae(f),Ae(s);var S=ne(s,2),E=Re(S),A=xe(E,!0),v=ne(E,2),M=Re(v),R=xe(M,!0),C=ne(M,2),L=xe(C,!0);Ae(v);var B=ne(v,2);Mn(B),Ae(S);var O=ne(S,2),P=Re(O),k=xe(P,!0),G=ne(P,2);Wr(G,21,()=>i,Vr,(Ge,tt)=>{var ce=lE();let gt;var Be=xe(ce,!0);Ft(()=>{gt=ji(ce,1,"mini-pill",null,gt,{active:e.spectralFilter===I(tt).code}),Se(Be,I(tt).code===-1?I(t).allStars:I(tt).code===9?I(t).binariesOnly:I(tt).label)}),ht("click",ce,()=>e.onSpectralFilter(I(tt).code)),wt(Ge,ce)}),Ae(G),Ae(O);var z=ne(O,2),ee=Re(z),W=xe(ee,!0),Z=ne(ee,2),te=Re(Z),me=xe(te,!0),Pe=ne(te,2);Mn(Pe),Ae(Z);var q=ne(Z,2),ie=Re(q),fe=xe(ie,!0),be=ne(ie,2);Mn(be),Ae(q);var de=ne(q,2),Oe=Re(de),ft=xe(Oe,!0),Ne=ne(Oe,2);Mn(Ne),Ae(de);var $e=ne(de,2),st=Re($e),qe=xe(st,!0),Mt=ne(st,2);Mn(Mt),Ae($e);var we=ne($e,2),je=Re(we),_e=xe(je,!0),it=ne(je,2),Ke=xe(it,!0);Ae(we);var ct=ne(we,2);Mn(ct),Ae(z);var Et=ne(z,2),Pt=Re(Et),U=xe(Pt,!0),Ot=ne(Pt,2);oE(Ot,{get manifest(){return e.manifest},get caption(){return I(t).hrSub}}),Ae(Et),Ae(n),Ft((Ge,tt,ce,gt)=>{Se(o,I(t).quality),Se(u,I(t).starsLoaded),Se(h,`${Ge??""} / ${tt??""}`),_=ji(g,1,"mini-pill",null,_,{active:e.quality==="ultra"}),m=ji(p,1,"mini-pill",null,m,{active:e.quality==="high"}),b=ji(x,1,"mini-pill",null,b,{active:e.quality==="lite"}),Se(A,I(t).timeWarp),Se(R,ce),Se(L,I(t).resetEpoch),Tl(B,e.timeYears),Se(k,I(t).spectralFilter),Se(W,I(t).layers),Se(me,I(t).wideBinaries),pa(Pe,e.showWideBinaries),Se(fe,I(t).distanceShells),pa(be,e.showShells),Se(ft,I(t).galacticGrid),pa(Ne,e.showGrid),Se(qe,I(t).planetOrbits),pa(Mt,e.showOrbits),Se(_e,I(t).bloomStrength),Se(Ke,gt),Tl(ct,e.bloomStrength),Se(U,I(t).hrTitle)},[()=>e.loadedStars.toLocaleString(),()=>(e.manifest?.total_stars??1850384).toLocaleString(),()=>e.timeYears===0?"J2016.0":`${e.timeYears>0?"+":""}${e.timeYears.toLocaleString()} yr`,()=>e.bloomStrength.toFixed(2)]),ht("click",g,()=>e.onQuality("ultra")),ht("click",p,()=>e.onQuality("high")),ht("click",x,()=>e.onQuality("lite")),ht("click",C,()=>e.onTimeYears(0)),ht("input",B,Ge=>e.onTimeYears(Number(Ge.currentTarget.value))),ht("change",Pe,Ge=>e.onWideBinaries(Ge.currentTarget.checked)),ht("change",be,Ge=>e.onShells(Ge.currentTarget.checked)),ht("change",Ne,Ge=>e.onGrid(Ge.currentTarget.checked)),ht("change",Mt,Ge=>e.onOrbits(Ge.currentTarget.checked)),ht("input",ct,Ge=>e.onBloom(Number(Ge.currentTarget.value))),wt(r,n),cs()}na(["click","input","change"]);var Ml=Vt('<button type="button" class="search-item"><span> </span> <span class="si-meta"> </span></button>'),hE=Vt('<div class="modal-backdrop"><div class="modal-card"><div class="modal-head"><h2>COSMIC CATALOG SEARCH</h2> <button type="button" class="hud-btn"> </button></div> <input class="search-input" type="search"/> <div class="search-results"><!> <!> <!></div></div></div>');function dE(r,e){ls(e,!0);let t=rt("");const i=Mi(()=>ca[e.lang]),n=Mi(()=>{const l=I(t).trim().toLowerCase(),c=Vn.filter(h=>!l||h.nameEn.toLowerCase().includes(l)||h.nameBg.toLowerCase().includes(l)).slice(0,6),u=e.stars.filter(h=>l?h.name.toLowerCase().includes(l)||h.source_id.includes(l):h.is_named).slice(0,14),d=e.galaxies.filter(h=>l&&h.name.toLowerCase().includes(l)).slice(0,8);return{wpHits:c,starHits:u,galHits:d}});var s=Xd(),a=Eo(s);{var o=l=>{var c=hE(),u=Re(c),d=Re(u),h=ne(Re(d),2),f=xe(h,!0);Ae(d);var g=ne(d,2);Mn(g),Lm(g);var _=ne(g,2),p=Re(_);Wr(p,17,()=>I(n).wpHits,Vr,(b,S)=>{var E=Ml(),A=Re(E),v=xe(A,!0),M=ne(A,2),R=xe(M,!0);Ae(E),Ft(()=>{Se(v,e.lang==="en"?I(S).nameEn:I(S).nameBg),Se(R,I(S).badge)}),ht("click",E,()=>{e.onSelectWaypoint(I(S)),e.onClose()}),wt(b,E)});var m=ne(p,2);Wr(m,17,()=>I(n).starHits,Vr,(b,S)=>{var E=Ml(),A=Re(E),v=xe(A,!0),M=ne(A,2),R=xe(M);Ae(E),Ft((C,L)=>{Se(v,I(S).name),Se(R,`${C??""} pc · ${I(S).spectral??""} · G=${L??""}`)},[()=>I(S).dist_pc.toFixed(1),()=>I(S).g_mag.toFixed(1)]),ht("click",E,()=>{e.onSelectStar(I(S)),e.onClose()}),wt(b,E)});var x=ne(m,2);Wr(x,17,()=>I(n).galHits,Vr,(b,S)=>{var E=Ml(),A=Re(E),v=xe(A),M=ne(A,2),R=xe(M);Ae(E),Ft((C,L)=>{Se(v,`SPARC Galaxy ${I(S).name??""}`),Se(R,`${C??""} Mpc · V_flat=${L??""} km/s`)},[()=>I(S).dist_mpc.toFixed(1),()=>I(S).vflat_kms.toFixed(0)]),ht("click",E,()=>{e.onSelectGalaxy(I(S)),e.onClose()}),wt(b,E)}),Ae(_),Ae(u),Ae(c),Ft(()=>{Se(f,I(i).close),Al(g,"placeholder",I(i).searchPlaceholder)}),ht("click",c,function(...b){e.onClose?.apply(this,b)}),ht("click",u,b=>b.stopPropagation()),ht("click",h,function(...b){e.onClose?.apply(this,b)}),Kd(g,()=>I(t),b=>Te(t,b)),wt(l,c)};ln(a,l=>{e.open&&l(o)})}wt(r,s),cs()}na(["click"]);var fE=Vt(`<div class="modal-backdrop"><div class="modal-card"><div class="modal-head"><h2>SCIENTIFIC PROVENANCE &amp; ZENODO DOIs</h2> <button type="button" class="hud-btn"> </button></div> <div class="doi-list"><p><strong>Architect:</strong> Dimitar Stavrev Prodromov · <a href="https://orcid.org/0009-0004-8070-1348" target="_blank" rel="noopener noreferrer">ORCID 0009-0004-8070-1348</a></p> <p><strong>Live ESA Gaia DR4 Dataset:</strong> </p> <p><strong>M52 v5.1 Gaia DR4 Wide-Binary Gravity Audit:</strong> <a href="https://doi.org/10.5281/zenodo.25443409" target="_blank" rel="noopener noreferrer">10.5281/zenodo.25443409</a> (Residual 1.050–1.059 · Newton/GR favored &gt;3σ over AQUAL).</p> <p><strong>M52 v3.0 SPARC 175 Dark Sector Galaxies:</strong> <a href="https://doi.org/10.5281/zenodo.25386539" target="_blank" rel="noopener noreferrer">10.5281/zenodo.25386539</a> (Lelli, McGaugh &amp; Schombert 2016 Spitzer 3.6 µm photometry).</p> <p><strong>M49 Quantum Foam &amp; Spin Networks (LQG Bounce):</strong> <a href="https://doi.org/10.5281/zenodo.24310842" target="_blank" rel="noopener noreferrer">10.5281/zenodo.24310842</a> (Exact SU(2) Meissner γ = 0.23753295796592, Δ_LQG = 1.35056×10⁻⁶⁹ m²).</p> <p><strong>100% Real-Data-Only Policy (v3.0):</strong> Zero fictional or procedural exoplanets are ever
          invented. Confirmed exoplanets are rendered exclusively from the peer-reviewed NASA Exoplanet Archive
          (Proxima Centauri d/b, TRAPPIST-1 b–h, 55 Cancri e/b/c/f/d, LHS 1140 c/b) using real radii, periods, and
          equilibrium temperatures. All Solar System textures are true 8K Ultra-HD (8192×4096) NASA/ESA maps with
          deterministic Rust Sobel normal relief.</p> <p><strong>Stack:</strong> Astro 5 + Svelte 5 Runes + Modular SCSS + Rust/WASM (\`wasm32-unknown-unknown\`) +
          WebGL2 4× MSAA Half-Float Composer + 16× Anisotropy + ACES Filmic Bloom.</p></div></div></div>`);function pE(r,e){ls(e,!0);const t=Mi(()=>ca[e.lang]);var i=Xd(),n=Eo(i);{var s=a=>{var o=fE(),l=Re(o),c=Re(l),u=ne(Re(c),2),d=xe(u,!0);Ae(c);var h=ne(c,2),f=ne(Re(h),2),g=ne(Re(f));Ae(f),Xa(10),Ae(h),Ae(l),Ae(o),Ft((_,p,m,x)=>{Se(d,I(t).close),Se(g,` ${_??""} real stars
          across 96 COUNT(*)-verified HEALPix tiles (0–200 pc: ${p??""},
          200–300 pc: ${m??""}), zero dropped rows, plus
          ${x??""} resolved wide-binary gravitational filaments.`)},[()=>(e.manifest?.total_stars??1850384).toLocaleString(),()=>(e.manifest?.shell_0_200pc??826967).toLocaleString(),()=>(e.manifest?.shell_200_300pc??1023417).toLocaleString(),()=>(e.manifest?.wide_binary_pairs??0).toLocaleString()]),ht("click",o,function(..._){e.onClose?.apply(this,_)}),ht("click",l,_=>_.stopPropagation()),ht("click",u,function(..._){e.onClose?.apply(this,_)}),wt(a,o)};ln(n,a=>{e.open&&a(s)})}wt(r,i),cs()}na(["click"]);var mE=Vt('<div class="star-hover-reticle"><strong> </strong> <span> </span></div>'),_E=Vt('<div class="boot-curtain"><h1> </h1> <p> </p> <div class="boot-bar"><span></span></div></div>'),gE=Vt('<button type="button"><span class="wp-num"> </span> <span> </span></button>'),vE=Vt('<header class="hud-top"><div class="brand-pill"><span class="brand-orb"></span> <div class="brand-text"><strong> </strong> <span> </span></div></div> <div class="telemetry-chip"><span><b> </b> STARS</span> <span class="sep">|</span> <span><b> </b></span> <span class="sep">|</span> <span><b> </b> FPS</span></div> <div class="top-actions"><button type="button"> </button> <button type="button" class="hud-btn">🎲 Random Star</button> <button type="button" class="hud-btn">🔍 Search</button> <button type="button"> </button> <button type="button" class="hud-btn">DOI</button> <button type="button" class="hud-btn"> </button> <button type="button" class="hud-btn">H</button></div></header> <!> <!> <div class="megazoom-bar" aria-label="Continuous Cosmic Mega-Zoom"><span class="mz-label">🌍 10⁴ km</span> <input type="range" min="0" max="1" step="0.002"/> <span class="mz-label">🕳️ 10.4 Gly</span></div> <nav class="voyage-dock" aria-label="Cosmic Voyage Waypoints"></nav>',1),xE=Vt('<button type="button" class="hud-restore-btn"> </button>'),SE=Vt('<div class="cosmos-root"><div class="cosmos-canvas"></div> <!> <!> <!> <!> <!></div>');function bE(r,e){ls(e,!0);let t=rt(void 0),i=null,n=rt("en"),s=rt(!1),a=rt(!0),o=rt(!1),l=rt(!1),c=rt(!1),u=rt(!1),d=rt(null),h=rt(_s([])),f=rt(_s([])),g=rt(0),_=rt(1850384),p=rt(60),m=rt(.01),x=rt("solar"),b=rt(0),S=rt(_s(Vn[0])),E=rt(null),A=rt(null),v=rt(null),M=rt(_s([])),R=rt(null),C=rt(_s({x:0,y:0})),L=rt("ultra"),B=rt(0),O=rt(-1),P=rt(!0),k=rt(!1),G=rt(!1),z=rt(!1),ee=rt(.28);const W=Mi(()=>ca[I(n)]),Z=Mi(()=>Math.min(100,Math.round(I(g)/Math.max(1,I(_))*100))),te=Mi(()=>I(x)==="ton618"?"z = 2.219 (10.4 Gly)":I(x)==="sparc"?`${I(m).toFixed(1)} Mpc`:I(x)==="milkyway"?`${(I(m)/1e3).toFixed(1)} kpc (${Math.round(I(m)*3.26156).toLocaleString()} ly)`:I(m)<.02?`${Math.round(I(m)*3086e10/1e6).toLocaleString()} M km`:I(m)<.25?`${(I(m)*206264.8).toFixed(0)} AU`:`${I(m).toFixed(1)} pc (${(I(m)*3.26156).toFixed(0)} ly)`);function me(we){Te(u,!1),Te(E,null),Te(A,null),Te(v,null),we.materializeStar||Te(M,[],!0),Te(S,we,!0),i?.flyToWaypoint(we)}function Pe(){I(u)?(i?.stopViralMegaZoom(),Te(u,!1)):(Te(E,null),Te(A,null),Te(M,[],!0),i?.startViralMegaZoom(),Te(u,!0))}function q(){Te(u,!1),i?.flyToRandomRealStar()}Fm(()=>{if(!I(t))return;const we=window.innerWidth<768;we&&Te(L,"high"),i=new Zb(I(t),e.baseUrl,{onManifest:_e=>{Te(d,_e,!0),Te(_,_e.total_stars,!0)},onSearchableReady:(_e,it)=>{Te(h,_e,!0),Te(f,it,!0)},onProgress:(_e,it)=>{Te(g,_e,!0),Te(_,it,!0)},onTelemetry:(_e,it,Ke,ct)=>{Te(p,_e,!0),Te(m,it,!0),Te(x,Ke,!0),Te(b,ct,!0)},onWaypointChange:_e=>{Te(S,_e,!0)},onStarSelected:(_e,it)=>{Te(v,_e,!0),Te(E,_e.name,!0),Te(A,{bpRp:_e.bpRp,absMg:_e.absMg,distPc:_e.distPc,spectral:_e.spectral,isBinary:_e.isBinary},!0),Te(M,it,!0)},onStarHovered:(_e,it,Ke)=>{Te(R,_e,!0),Te(C,{x:it,y:Ke},!0)},onTier0Ready:()=>{Te(s,!0)}}),we&&i.setQuality("high"),window.__AETERNA_COSMOS__={flyTo:(_e,it=!1)=>{const Ke=Vn.find(ct=>ct.id===_e);Ke&&(Te(u,!1),Te(E,null),Te(A,null),Te(v,null),Ke.materializeStar||Te(M,[],!0),Te(S,Ke,!0),i?.flyToWaypoint(Ke,it?0:2))},setMegaZoom:_e=>{Te(u,!1),i?.setMegaZoomLog(_e)},flyToRandomStar:()=>q(),flyToPlanetIndex:_e=>i?.flyToMaterializedPlanet(_e,.8),getStats:()=>({loadedStars:I(g),totalStars:I(_),fps:I(p),scaleMode:I(x),bootDone:I(s),activeWaypointId:I(S).id,materializedPlanets:I(M).length,planetNames:I(M).map(_e=>_e.name)})};const je=_e=>{if(!(_e.target instanceof HTMLInputElement||_e.target instanceof HTMLTextAreaElement))if(_e.key==="h"||_e.key==="H")Te(a,!I(a));else if(_e.key==="r"||_e.key==="R")q();else if(_e.key==="/")_e.preventDefault(),Te(l,!0);else if(_e.key==="Escape")Te(l,!1),Te(c,!1);else if(_e.key===" ")_e.preventDefault(),Pe();else{const it=_e.key.toUpperCase(),Ke=Vn.find(ct=>ct.keyNum.toUpperCase()===it);Ke&&me(Ke)}};return window.addEventListener("keydown",je),()=>{window.removeEventListener("keydown",je),i?.dispose(),i=null}});var ie=SE(),fe=Re(ie);Zd(fe,we=>Te(t,we),()=>I(t));var be=ne(fe,2);{var de=we=>{var je=mE(),_e=Re(je),it=xe(_e,!0),Ke=ne(_e,2),ct=xe(Ke);Ae(je),Ft(Et=>{Qu(je,`left:${I(C).x+16}px; top:${I(C).y-12}px;`),Se(it,I(R).name),Se(ct,`${Et??""} pc · ${I(R).spectral??""} · Click to Hyper-Zoom`)},[()=>I(R).distPc.toFixed(1)]),wt(we,je)};ln(be,we=>{I(R)&&I(a)&&we(de)})}var Oe=ne(be,2);{var ft=we=>{var je=_E(),_e=Re(je),it=xe(_e,!0),Ke=ne(_e,2),ct=xe(Ke,!0),Et=ne(Ke,2),Pt=xe(Et);Ae(je),Ft(U=>{Se(it,I(W).loadingTitle),Se(ct,I(W).loadingSub),Qu(Pt,U)},[()=>`width:${Math.max(12,I(Z))}%`]),wt(we,je)};ln(Oe,we=>{I(s)||we(ft)})}var Ne=ne(Oe,2);{var $e=we=>{var je=vE(),_e=Eo(je),it=Re(_e),Ke=ne(Re(it),2),ct=Re(Ke),Et=xe(ct,!0),Pt=ne(ct,2),U=xe(Pt,!0);Ae(Ke),Ae(it);var Ot=ne(it,2),Ge=Re(Ot),tt=Re(Ge),ce=xe(tt,!0);Xa(),Ae(Ge);var gt=ne(Ge,4),Be=Re(gt),ke=xe(Be,!0);Ae(gt);var w=ne(gt,4),y=Re(w),H=xe(y,!0);Xa(),Ae(w),Ae(Ot);var re=ne(Ot,2),$=Re(re);let le;var pe=xe($,!0),J=ne($,2),Q=ne(J,2),oe=ne(Q,2);let D;var j=xe(oe),K=ne(oe,2),ue=ne(K,2),ae=xe(ue,!0),he=ne(ue,2);Ae(re),Ae(_e);var Ie=ne(_e,2);sE(Ie,{get waypoint(){return I(S)},get lang(){return I(n)},get selectedName(){return I(E)},get selectedMeta(){return I(A)},get systemPlanets(){return I(M)},onFocusStar:()=>{I(v)&&i?.materializeAndFlyToStar({name:I(v).name,x:I(v).x,y:I(v).y,z:I(v).z,bpRp:I(v).bpRp,absMg:I(v).absMg,distPc:I(v).distPc,isBinary:I(v).isBinary},I(v),1.4)},onFocusPlanet:Je=>i?.flyToMaterializedPlanet(Je)});var Ye=ne(Ie,2);{var se=Je=>{uE(Je,{get lang(){return I(n)},get manifest(){return I(d)},get loadedStars(){return I(g)},get quality(){return I(L)},get timeYears(){return I(B)},get spectralFilter(){return I(O)},get showWideBinaries(){return I(P)},get showShells(){return I(k)},get showGrid(){return I(G)},get showOrbits(){return I(z)},get bloomStrength(){return I(ee)},onQuality:He=>{Te(L,He,!0),i?.setQuality(He)},onTimeYears:He=>{Te(B,He,!0),i?.setTimeYears(He)},onSpectralFilter:He=>{Te(O,He,!0),i?.setSpectralFilter(He)},onWideBinaries:He=>{Te(P,He,!0),i?.setWideBinariesVisible(He)},onShells:He=>{Te(k,He,!0),i?.setShellsVisible(He)},onGrid:He=>{Te(G,He,!0),i?.setGridVisible(He)},onOrbits:He=>{Te(z,He,!0),i?.setOrbitsVisible(He)},onBloom:He=>{Te(ee,He,!0),i?.setBloomStrength(He)}})};ln(Ye,Je=>{I(o)&&Je(se)})}var Ue=ne(Ye,2),Xe=ne(Re(Ue),2);Mn(Xe),Xa(2),Ae(Ue);var Me=ne(Ue,2);Wr(Me,21,()=>Vn,Vr,(Je,He)=>{var si=gE();let nr;var Dn=Re(si),ps=xe(Dn,!0),ua=ne(Dn,2),ha=xe(ua,!0);Ae(si),Ft(()=>{nr=ji(si,1,"wp-btn",null,nr,{active:I(S).id===I(He).id&&!I(E)}),Se(ps,I(He).keyNum),Se(ha,I(n)==="en"?I(He).nameEn:I(He).nameBg)}),ht("click",si,()=>me(I(He))),wt(Je,si)}),Ae(Me),Ft(Je=>{Se(Et,I(W).brandTitle),Se(U,I(W).brandSub),Se(ce,Je),Se(ke,I(te)),Se(H,I(p)),le=ji($,1,"hud-btn-gold",null,le,{active:I(u)}),Se(pe,I(u)?"■ STOP MEGA-ZOOM":"🚀 MEGA-ZOOM"),D=ji(oe,1,"hud-btn",null,D,{active:I(o)}),Se(j,`⚙ ${I(W).controls??""}`),Se(ae,I(n)==="en"?"BG":"EN"),Tl(Xe,I(b))},[()=>I(g).toLocaleString()]),ht("click",$,Pe),ht("click",J,q),ht("click",Q,()=>Te(l,!0)),ht("click",oe,()=>Te(o,!I(o))),ht("click",K,()=>Te(c,!0)),ht("click",ue,()=>Te(n,I(n)==="en"?"bg":"en",!0)),ht("click",he,()=>Te(a,!1)),ht("input",Xe,Je=>{Te(u,!1),i?.stopViralMegaZoom(),i?.setMegaZoomLog(Number(Je.currentTarget.value))}),wt(we,je)},st=we=>{var je=xE(),_e=xe(je,!0);Ft(()=>Se(_e,I(W).showHud)),ht("click",je,()=>Te(a,!0)),wt(we,je)};ln(Ne,we=>{I(a)?we($e):we(st,-1)})}var qe=ne(Ne,2);dE(qe,{get open(){return I(l)},get lang(){return I(n)},get stars(){return I(h)},get galaxies(){return I(f)},onClose:()=>Te(l,!1),onSelectWaypoint:me,onSelectStar:we=>{i?.materializeAndFlyToStar({name:we.name,x:we.x,y:we.y,z:we.z,bpRp:we.bp_rp,absMg:we.abs_mg,distPc:we.dist_pc})},onSelectGalaxy:we=>{Te(E,`SPARC ${we.name}`),Te(A,{distPc:we.dist_mpc*1e6,spectral:`Vflat ${we.vflat_kms} km/s`},!0),Te(M,[],!0),i?.setMegaZoomLog(.84)}});var Mt=ne(qe,2);pE(Mt,{get open(){return I(c)},get lang(){return I(n)},get manifest(){return I(d)},onClose:()=>Te(c,!1)}),Ae(ie),wt(r,ie),cs()}na(["click","input"]);export{bE as default};
