/* RiverMarket · Estilos visuales que el dueño elige (capa de diseño, no cambia datos ni pedidos).
   Se guarda en la columna existente tiendas.estilo: 'clasico' | 'editorial' | 'moderno'.
   Valores antiguos ('clasica','moderna','minimal') o vacío = diseño actual, sin cambios. */
const RM_ESTILOS={
 clasico:{n:'Clásico limpio',d:'Blanco, ordenado y fácil de leer. Va con todo.'},
 editorial:{n:'Editorial',d:'Elegante, con letras finas y fotos grandes. Ideal para moda y belleza.'},
 moderno:{n:'Marca moderna',d:'Colores cálidos, botones redondos y mucha energía.'}};
function rmEstiloVisual(T){const e=T&&T.estilo;return RM_ESTILOS[e]?e:null}
/* Mini vista para las tarjetas del selector (panel y registro). Solo estilos en línea. */
function rmEstiloMini(k,col){col=col||'#0aad0a';const bar=(w,c,h)=>`<div style="height:${h||5}px;width:${w};background:${c};border-radius:2px;margin:3px 0"></div>`;
 if(k=='editorial')return `<div style="background:#f6f1ea;height:86px;padding:8px;text-align:left;overflow:hidden"><div style="font-family:'Cormorant Garamond',Georgia,serif;font-size:17px;color:#14110f;line-height:1">Nueva <i>colección</i></div>${bar('40%','#a8845a',3)}<div style="display:flex;gap:4px;margin-top:6px">${[0,1,2].map(()=>'<div style="flex:1;height:34px;background:#e9dfd1"></div>').join('')}</div></div>`;
 if(k=='moderno')return `<div style="background:#fbf7f0;height:86px;padding:7px;overflow:hidden"><div style="background:#ffe9db;border-radius:14px;padding:7px;display:flex;gap:6px;align-items:center"><div style="flex:1;text-align:left"><div style="font-weight:800;font-size:12px;color:#1f2a24;line-height:1.1">Hecho para ti</div><div style="display:inline-block;margin-top:5px;background:${col};color:#fff;border-radius:20px;font-size:9px;font-weight:700;padding:3px 8px">Comprar</div></div><div style="width:34px;height:34px;border-radius:10px;background:${col}55"></div></div><div style="display:flex;gap:4px;margin-top:5px">${[0,1,2].map(()=>'<div style="flex:1;height:18px;background:#fff;border-radius:8px"></div>').join('')}</div></div>`;
 return `<div style="background:#fff;height:86px;padding:8px;overflow:hidden;border-bottom:1px solid #eee"><div style="background:#e5e7eb;height:30px;border-radius:3px;display:flex;align-items:center;padding-left:6px"><div style="background:#121212;width:30px;height:9px;border-radius:2px"></div></div><div style="display:flex;gap:4px;margin-top:6px">${[0,1,2,3].map(()=>`<div style="flex:1"><div style="height:24px;background:#f3f4f6;border-radius:3px"></div>${bar('70%','#d1d5db',3)}</div>`).join('')}</div></div>`}
function rmEstiloFuentes(){return '<link rel="stylesheet" href="https://fonts.googleapis.com/css2?family=Assistant:wght@400;600;700&family=Cormorant+Garamond:ital,wght@0,400;0,500;1,400&family=Jost:wght@300;400;500&family=DM+Sans:wght@400;500;700&display=swap">'}
/* Tarjetas del selector: html listo para un contenedor grid. on(k) devuelve si está elegido; fn = nombre de la función a llamar. */
function rmEstiloTarjetas(sel,col,fn){return Object.entries(RM_ESTILOS).map(([k,e])=>`<button type="button" data-estilo="${k}" onclick="${fn}('${k}')" aria-pressed="${sel==k}" style="text-align:left;border:2px solid ${sel==k?'#16a34a':'#e5e7eb'};background:${sel==k?'#f0fdf4':'#fff'};border-radius:12px;overflow:hidden;padding:0;cursor:pointer;min-width:0">${rmEstiloMini(k,col)}<div style="padding:8px 10px"><div style="font-weight:700;color:#1f2937;font-size:14px;display:flex;justify-content:space-between;gap:4px">${e.n}${sel==k?'<i class="ti ti-circle-check-filled" style="color:#16a34a"></i>':''}</div><div style="font-size:12px;line-height:1.35;color:#6b7280;margin-top:2px">${e.d}</div></div></button>`).join('')}
function rmEstiloCSS(k){const S={
clasico:`body.est-clasico{background:#fff}
.pl.est-clasico{font-family:Assistant,Inter,system-ui,sans-serif;color:#3d3d3d;font-size:16px}
.est-clasico h1,.est-clasico h2,.est-clasico h3,.est-clasico .pl-d,.est-clasico .pt-nav b,.est-clasico .pt-pc .pr,.est-clasico .pl-price{font-family:Assistant,Inter,sans-serif!important;letter-spacing:-.01em}.est-clasico .pl-h2,.est-clasico .pl-sec h3,.est-clasico .pt-nav b{color:#121212}
.est-clasico .pl-eyb{color:#6b6b6b;letter-spacing:.12em}
.est-clasico .pl-btn{border-radius:4px}.est-clasico .pl-btn.c{background:#121212}.est-clasico .pl-btn.c:hover{background:#333}
.est-clasico .pl-hero .ov{background:linear-gradient(90deg,rgba(0,0,0,.62),rgba(0,0,0,.25) 70%,rgba(0,0,0,.15))}
.est-clasico .pl-hero h1{font-weight:700;letter-spacing:-.02em}.est-clasico .pl-chip{border-radius:4px}
.est-clasico .pl-trust{margin-top:0;padding:18px 0;border-bottom:1px solid #e6e6e6}.est-clasico .pl-trust div{box-shadow:none;background:transparent;border-radius:0;padding:6px 0}
.est-clasico .pl-ic{border-radius:6px;background:#f5f5f3;color:#121212}
.est-clasico .pt-nav{border-bottom:1px solid #e6e6e6}.est-clasico .pt-links a{font-weight:500;color:#555}.est-clasico .pt-cartb{background:transparent;color:#121212;border-radius:6px}.est-clasico .pt-cartb span{background:#121212}
.est-clasico .pt-tabs button{border-radius:0;background:transparent;border-bottom:2px solid transparent;padding:8px 6px;margin-right:10px;color:#6b6b6b}.est-clasico .pt-tabs button.on{background:transparent;color:#121212;border-bottom-color:#121212}
.est-clasico .pt-q input{border-radius:4px;background:#fff}
.est-clasico .pt-pc,.est-clasico .pl-card{border:0;border-radius:6px;box-shadow:none!important;transform:none!important}.est-clasico .pt-pc .im{border-radius:6px;aspect-ratio:1/1;background:#f5f5f3}
.est-clasico .pt-pc .bd{padding:10px 2px}.est-clasico .pt-pc .nm{font-size:15px;font-weight:600}.est-clasico .pt-qa{border-radius:4px;background:#121212}
.est-clasico .pt-off{border-radius:4px;background:#121212}
.est-clasico .pl-box,.est-clasico .pt-rv{border-radius:6px;border-color:#e6e6e6}.est-clasico .pl-soft{background:#f5f5f3}.est-clasico .pt-ab img,.est-clasico .pl-gal img{border-radius:6px}
.est-clasico .pl-tag,.est-clasico .pl-quote{border-radius:4px}.est-clasico .pl-tabs a{border-radius:4px}
.est-clasico .pl-ft{background:#f5f5f3;color:#555}.est-clasico .pl-ft h3{color:#121212}.est-clasico .pt-soc a{background:#fff;color:#121212;border:1px solid #e6e6e6}.est-clasico .pl-ft .pl-btn.gl{background:#fff;color:#121212;border-color:#d4d4d4}
.est-clasico .pt-fl.cr{border-radius:6px;background:#121212}.est-clasico .pl-m .bx{border-radius:12px 12px 0 0}@media(min-width:768px){.est-clasico .pl-m .bx{border-radius:12px}}`,
editorial:`body.est-editorial{background:#f6f1ea}
.pl.est-editorial{font-family:Jost,system-ui,sans-serif;font-weight:300;color:#3d3731;background:#f6f1ea}
.est-editorial h1,.est-editorial h2,.est-editorial h3,.est-editorial .pl-d{font-family:'Cormorant Garamond',Georgia,serif!important;font-weight:400!important;letter-spacing:0}.est-editorial .pl-h2,.est-editorial .pl-sec h3{color:#14110f}
.est-editorial .pl-h2{font-size:34px;font-weight:400}@media(min-width:768px){.est-editorial .pl-h2{font-size:44px}}
.est-editorial .pt-nav b{font-family:'Cormorant Garamond',serif;font-weight:500;font-size:22px;color:#14110f;letter-spacing:.02em}
.est-editorial .pt-pc .pr,.est-editorial .pl-price{font-family:Jost,sans-serif!important;font-weight:400;color:#14110f}
.est-editorial .pl-eyb{color:#a8845a;font-weight:400;letter-spacing:.26em;font-size:11px}
.est-editorial .pl-btn{border-radius:0;text-transform:uppercase;letter-spacing:.2em;font-size:12px;font-weight:400;padding:15px 26px}.est-editorial .pl-btn.c{background:#14110f;color:#f6f1ea}.est-editorial .pl-btn.ol{background:transparent;border-color:#14110f}
.est-editorial .pl-btn.wa{border-radius:0}.est-editorial .pl-btn.sm{padding:10px 16px;font-size:11px}
.est-editorial .pl-hero .ov{background:linear-gradient(180deg,rgba(20,17,15,.15),rgba(20,17,15,.35) 50%,rgba(20,17,15,.82))}
.est-editorial .pl-hero h1{font-size:46px;line-height:1}@media(min-width:768px){.est-editorial .pl-hero h1{font-size:76px}}
.est-editorial .pl-hero p.lead{font-size:16px;line-height:1.8}.est-editorial .pl-chip{border-radius:0;font-weight:400;letter-spacing:.06em}.est-editorial .pl-logo{border-radius:50%}
.est-editorial .pl-trust{margin-top:0;padding:22px 0;border-bottom:1px solid #e0d5c6}.est-editorial .pl-trust div{box-shadow:none;background:transparent;border-radius:0;padding:4px 0;font-weight:400;color:#3d3731}
.est-editorial .pl-ic{background:transparent;color:#a8845a;border:1px solid #d9cbb7;border-radius:50%}
.est-editorial .pt-nav{background:rgba(246,241,234,.95);border-bottom:1px solid #e0d5c6}.est-editorial .pt-links a{font-weight:400;text-transform:uppercase;letter-spacing:.16em;font-size:12px;color:#5d544b}.est-editorial .pt-tools{background:#f6f1ea;border-bottom:1px solid #e0d5c6}
.est-editorial .pt-cartb{background:transparent;color:#14110f;border-radius:0}.est-editorial .pt-cartb span{background:#14110f}
.est-editorial .pt-tabs button{border-radius:0;background:transparent;font-weight:400;text-transform:uppercase;letter-spacing:.16em;font-size:12px;color:#7d746b;border-bottom:1px solid transparent;padding:8px 4px;margin-right:14px}.est-editorial .pt-tabs button.on{background:transparent;color:#14110f;border-bottom-color:#14110f}
.est-editorial .pt-q input{border-radius:0;background:transparent;border-color:#d9cbb7}
.est-editorial .pt-pc,.est-editorial .pl-card{background:transparent;border:0;border-radius:0;box-shadow:none!important;transform:none!important}.est-editorial .pt-pc .im{aspect-ratio:3/4;background:#e9dfd1}
.est-editorial .pt-pc .bd{padding:12px 0;text-align:left}.est-editorial .pt-pc .ct{color:#a8845a;font-weight:400;letter-spacing:.2em}.est-editorial .pt-pc .nm{font-weight:400;font-size:15px;color:#14110f}
.est-editorial .pt-qa{border-radius:0;background:transparent;color:#14110f;border:1px solid #14110f}.est-editorial .pt-off{border-radius:0;background:#14110f;font-weight:400;letter-spacing:.08em}.est-editorial .pt-few{border-radius:0}
.est-editorial .pl-box,.est-editorial .pt-rv{border-radius:0;background:#fbf8f3;border-color:#e0d5c6}.est-editorial .pl-soft{background:#efe7dc}.est-editorial .pt-ab img,.est-editorial .pl-gal img,.est-editorial .pl-svc img,.est-editorial .pl-dish img{border-radius:0}
.est-editorial .pl-tag,.est-editorial .pl-quote{border-radius:0;background:transparent;border:1px solid #d9cbb7;color:#5d544b;font-weight:400}
.est-editorial .pl-tabs{background:rgba(246,241,234,.95)}.est-editorial .pl-tabs a{border-radius:0;background:transparent;text-transform:uppercase;letter-spacing:.14em;font-weight:400;font-size:12px}.est-editorial .pl-tabs a.on{background:#14110f}
.est-editorial .pl-ft{background:#14110f;color:#bfb5a8}.est-editorial .pt-soc a{border-radius:50%}
.est-editorial .pt-fl.cr{border-radius:0;background:#14110f;letter-spacing:.08em;font-weight:400}.est-editorial .pl-in{border-radius:0}.est-editorial .pl-m .bx{border-radius:0;background:#fbf8f3}`,
moderno:`body.est-moderno{background:#fbf7f0}
.pl.est-moderno{font-family:'DM Sans',system-ui,sans-serif;color:#4a5a51;background:#fbf7f0}
.est-moderno h1,.est-moderno h2,.est-moderno h3,.est-moderno .pl-d,.est-moderno .pt-nav b,.est-moderno .pt-pc .pr,.est-moderno .pl-price{font-family:'DM Sans',sans-serif!important;letter-spacing:-.03em}.est-moderno .pl-h2,.est-moderno .pl-sec h3,.est-moderno .pt-nav b{color:#1f2a24}
.est-moderno .pl-h2{font-weight:700}.est-moderno .pl-eyb{letter-spacing:.08em}
.est-moderno .pl-btn{border-radius:40px;font-weight:700}.est-moderno .pl-btn.c{box-shadow:0 10px 24px var(--c2)}
.est-moderno .pl-hero{margin:10px;border-radius:28px}@media(min-width:768px){.est-moderno .pl-hero{margin:14px auto;max-width:1240px;border-radius:36px}}
.est-moderno .pl-hero .ov{background:linear-gradient(180deg,rgba(31,42,36,.1),rgba(31,42,36,.45) 50%,rgba(31,42,36,.9))}
.est-moderno .pl-hero h1{letter-spacing:-.035em;font-weight:700}.est-moderno .pl-logo{border-radius:50%}
.est-moderno .pl-trust{margin-top:4px}.est-moderno .pl-trust div{border-radius:22px;box-shadow:none;background:#fff}.est-moderno .pl-ic{border-radius:50%}
.est-moderno .pt-nav{background:rgba(251,247,240,.95);border-bottom:0}.est-moderno .pt-tools{background:#fbf7f0;border-bottom:0}
.est-moderno .pt-cartb{border-radius:50%}.est-moderno .pt-links a{font-weight:500;color:#1f2a24}.est-moderno .pt-tabs button{background:#fff;border:1px solid #ece5d8}.est-moderno .pt-tabs button.on{background:var(--c);color:#fff;border-color:var(--c)}
.est-moderno .pt-q input{border-radius:40px;background:#fff}
.est-moderno .pt-pc,.est-moderno .pl-card{border:0;border-radius:24px;box-shadow:0 2px 0 rgba(31,42,36,.04)}.est-moderno .pt-pc .im{background:var(--c1);margin:8px;border-radius:18px;aspect-ratio:1/1}
.est-moderno .pt-pc .bd{padding:6px 14px 14px}.est-moderno .pt-pc .nm{font-weight:700}.est-moderno .pt-qa{border-radius:50%;width:40px;height:40px}
.est-moderno .pt-off{border-radius:20px;background:#ff5b36}.est-moderno .pt-few{border-radius:20px}
.est-moderno .pl-box,.est-moderno .pt-rv{border:0;border-radius:24px}.est-moderno .pl-soft{background:var(--c1)}
.est-moderno .pt-ab img,.est-moderno .pl-gal img{border-radius:28px}.est-moderno .pl-svc img,.est-moderno .pl-dish img{border-radius:18px}
.est-moderno .pl-tabs{background:rgba(251,247,240,.95)}.est-moderno .pl-tabs a{background:#fff}.est-moderno .pl-tabs a.on{background:var(--c);color:#fff}
.est-moderno .pl-ft{background:#1f2a24;border-radius:28px 28px 0 0}
@media(max-width:767px){.est-moderno .pt-fl.cr{left:82px;right:16px;justify-content:center}}
.est-moderno .pl-in{border-radius:14px}.est-moderno .pl-m .bx{border-radius:28px 28px 0 0}@media(min-width:768px){.est-moderno .pl-m .bx{border-radius:28px}}`};
return S[k]?rmEstiloFuentes()+'<style id="rm-estilo">'+S[k]+'\n.pl.est-'+k+' .pl-mdd h3{color:#fff}'+rmEstiloCSSDesayunos()+'</style>':''}
function rmEstiloCSSDesayunos(){return `/* Desayunos (Koko Love): solo tipografía y formas. No cambia posición, grid, carrito, delivery ni el envío del pedido. */
.est-clasico .kd{font-family:Assistant,Inter,system-ui,sans-serif;color:#3d3d3d}
.est-clasico .kd h1,.est-clasico .kd h2,.est-clasico .kd h3,.est-clasico .kd .serif,.est-clasico .kd .h2,.est-clasico .kd-pr,.est-clasico .kd-nav .brand b,.est-clasico .kd-car .hd h3,.est-clasico .kd-sum .l.t,.est-clasico .kd-bar .tx b{font-family:Assistant,Inter,sans-serif!important;letter-spacing:-.01em}
.est-clasico .kd-ft{color:#f7ede2}.est-clasico .kd-ft h3,.est-clasico .kd-ft a{color:#fff}
.est-clasico .kd .eyb{color:#6b6b6b;letter-spacing:.12em}
.est-clasico .kd .btn,.est-clasico .kd-cb,.est-clasico .kd-code,.est-clasico .kd-ref,.est-clasico .kd-card,.est-clasico .kd-ad,.est-clasico .kd-box,.est-clasico .kd-trust div,.est-clasico .kd-steps div,.est-clasico .kd details,.est-clasico .kd-alert,.est-clasico .kd-dlg .c,.est-clasico .kd-yape .lg,.est-clasico .kd-li img,.est-clasico .kd input,.est-clasico .kd select,.est-clasico .kd textarea,.est-clasico .kd-q{border-radius:6px}
.est-clasico .kd-card,.est-clasico .kd-ad{box-shadow:none}.est-clasico .kd-card:hover{transform:none;box-shadow:none}
.est-clasico .kd-nav{border-bottom-color:#e6e6e6}
.est-editorial .kd{font-family:Jost,system-ui,sans-serif;font-weight:300;color:#3d3731;background:#f6f1ea}
.est-editorial .kd h1,.est-editorial .kd h2,.est-editorial .kd h3,.est-editorial .kd .serif,.est-editorial .kd .h2,.est-editorial .kd-pr,.est-editorial .kd-nav .brand b,.est-editorial .kd-car .hd h3{font-family:'Cormorant Garamond',Georgia,serif!important;font-weight:500!important;letter-spacing:0}
.est-editorial .kd-ft{color:#bfb5a8;background:#14110f}.est-editorial .kd-ft h3,.est-editorial .kd-ft a{color:#f6f1ea}
.est-editorial .kd .eyb{color:#a8845a;letter-spacing:.26em;font-weight:400}
.est-editorial .kd .btn,.est-editorial .kd-cb,.est-editorial .kd-code,.est-editorial .kd-ref,.est-editorial .kd-card,.est-editorial .kd-ad,.est-editorial .kd-box,.est-editorial .kd-trust div,.est-editorial .kd-steps div,.est-editorial .kd details,.est-editorial .kd-alert,.est-editorial .kd-dlg .c,.est-editorial .kd-yape .lg,.est-editorial .kd-li img,.est-editorial .kd input,.est-editorial .kd select,.est-editorial .kd textarea,.est-editorial .kd-q{border-radius:0}
.est-editorial .kd .btn{letter-spacing:.12em;text-transform:uppercase;font-weight:400;font-size:13px}
.est-editorial .kd .btn.wa{letter-spacing:.08em}
.est-editorial .kd-card,.est-editorial .kd-ad{box-shadow:none;background:transparent;border-color:#e0d5c6}.est-editorial .kd-card:hover{transform:none}
.est-editorial .kd-nav{background:rgba(246,241,234,.95);border-bottom-color:#e0d5c6}
.est-editorial .kd .cr{background:#efe7dc}.est-editorial .kd-hero{background:#efe7dc}
.est-moderno .kd{font-family:'DM Sans',system-ui,sans-serif;color:#4a5a51}
.est-moderno .kd h1,.est-moderno .kd h2,.est-moderno .kd h3,.est-moderno .kd .serif,.est-moderno .kd .h2,.est-moderno .kd-pr,.est-moderno .kd-nav .brand b,.est-moderno .kd-car .hd h3{font-family:'DM Sans',sans-serif!important;letter-spacing:-.03em}
.est-moderno .kd-ft h3,.est-moderno .kd-ft a{color:#fff}
.est-moderno .kd .btn,.est-moderno .kd-cb{border-radius:40px}
.est-moderno .kd-card,.est-moderno .kd-ad,.est-moderno .kd-box,.est-moderno .kd-trust div,.est-moderno .kd-steps div,.est-moderno .kd details,.est-moderno .kd-dlg .c{border-radius:24px;box-shadow:none}
.est-moderno .kd input,.est-moderno .kd select,.est-moderno .kd textarea{border-radius:14px}
.est-moderno .kd-nav{background:rgba(251,247,240,.95);border-bottom:0}`}
/* Aplica el estilo elegido al contenedor de la plantilla. Si no hay estilo nuevo, no hace nada. */
function rmAplicarEstilo(T,w){const k=rmEstiloVisual(T);if(!k||!w)return null;document.head.insertAdjacentHTML('beforeend',rmEstiloCSS(k));w.classList.add('est-'+k);document.body.classList.add('est-'+k);return k}
