'use strict'
// Deterministic, idempotent presentation patch. The clinical data and view renderers are untouched.
const fs=require('node:fs'),path=require('node:path'),{root}=require('./catalog.cjs')
const source=fs.readFileSync(path.join(__dirname,'product-nav.js'),'utf8')
const style=String.raw`/* atlas-product-style-start */
.productHeader{background:#112d42;color:#f5fafc;border-bottom:1px solid #355364}
.productHeader .productHeaderInner{max-width:1380px;margin:auto;padding:14px 4%;display:flex;align-items:center;gap:16px;justify-content:space-between}
.productBrand{display:flex;align-items:center;gap:9px;white-space:nowrap;min-width:0}.productBrand strong{font-size:20px;letter-spacing:-.45px;font-weight:700}.productBrand small{font-size:11px;color:#a5e5db;letter-spacing:1px;font-weight:600}
.productHeader #nav{display:flex;align-items:center;gap:6px;flex-wrap:wrap;min-width:0;justify-content:flex-end}
.productHeader #nav>button,.productHeader .productMenu>summary{display:flex;align-items:center;justify-content:center;min-height:40px;padding:8px 13px;font:600 14px/1.3 system-ui;color:#e6f0f4;border:1px solid transparent;border-radius:8px;background:transparent;white-space:normal;text-align:center;cursor:pointer}
.productHeader #nav>button:hover,.productHeader .productMenu>summary:hover{background:#2b485b}.productHeader #nav>button.on,.productHeader .productMenu>summary.on{background:#dbf1ee;color:#103d43;border-color:#bbe0d9}
.productHeader .productMenu{position:relative;margin:0;flex:0 1 auto;min-width:0}.productHeader .productMenu>summary{list-style:none;gap:7px}.productHeader .productMenu>summary::-webkit-details-marker{display:none}.productHeader .productMenu>summary::after{content:'▾';font-size:12px;flex:none}.productHeader .productMenu[open]>summary::after{content:'▴'}
.productHeader .productMenuPanel{position:absolute;right:0;top:calc(100% + 8px);width:min(260px,80vw);z-index:60;padding:8px;background:#fff;color:#17394a;border:1px solid #d0e0e7;border-radius:12px;box-shadow:0 12px 28px #0c223533}
.productHeader .productMenuPanel button{display:block;text-align:left;width:100%;color:#183c4b;background:transparent;border:0;border-radius:7px;padding:11px 12px;margin:1px 0;font-size:14px;font-weight:600;white-space:normal}.productHeader .productMenuPanel button:hover{background:#edf5f5}.productHeader .productMenuPanel button.on{background:#d9eee9;color:#124f48}
.productHeader button:focus-visible,.productHeader summary:focus-visible{outline:3px solid #f0bf6b;outline-offset:2px}
#atlasContext{justify-content:flex-end;margin-bottom:12px}#atlasContext[hidden]{display:none!important}#atlasContext label{font-size:13px;color:#48616d}
@media(max-width:850px){.productHeader .productHeaderInner{align-items:flex-start;flex-direction:column;gap:10px;padding:13px 4%}.productHeader #nav{width:100%;justify-content:flex-start}.productHeader #nav>button,.productHeader .productMenu{flex:1 1 auto}.productHeader .productMenu>summary{width:100%}.productHeader .productMenuPanel{right:0}}
@media(max-width:480px){.productHeader #nav{gap:5px;align-items:stretch}.productHeader #nav>button,.productHeader .productMenu>summary{padding:8px 9px;font-size:13px;min-height:44px}.productHeader .productMenu[open]{flex:1 1 100%}.productHeader .productMenuPanel{position:static;width:100%;margin-top:6px;box-shadow:none}.productBrand strong{font-size:19px}}
/* atlas-product-style-end */`
const begin='/* atlas-product-navigation-start */',end='/* atlas-product-navigation-end */',block=begin+'\n'+source.trimEnd()+'\n'+end+'\n'
const oldHeader='<header><div><strong>✚ &nbsp;Clinical Atlas &nbsp;<small>India</small></strong><nav id=nav></nav></div></header>'
const header='<header class="productHeader"><div class="productHeaderInner"><div class="productBrand"><strong>Clinical Atlas</strong><small>India</small></div><nav id="nav" aria-label="Main navigation"></nav></div></header>'
const oldContext='<main><div class=row><small>Medical education &nbsp; / &nbsp; Edition 05</small><label>Surveillance &nbsp;<select id=region></select></label></div>'
const context='<main><div class="row" id="atlasContext"><label>Surveillance region &nbsp;<select id=region></select></label></div>'
for(const name of ['index.html','standalone.html']){
 const file=path.join(root,name);let h=fs.readFileSync(file,'utf8')
 if(h.includes(oldHeader))h=h.replace(oldHeader,header);else if(!h.includes(header))throw Error('Unknown header in '+name)
 if(h.includes(oldContext))h=h.replace(oldContext,context);else if(!h.includes(context))throw Error('Unknown context in '+name)
 const styleRE=/\/\* atlas-product-style-start \*\/[\s\S]*?\/\* atlas-product-style-end \*\//
 if(styleRE.test(h))h=h.replace(styleRE,()=>style);else h=h.replace(header,'<style>'+style+'</style>\n'+header)
 const markerRE=/\/\* atlas-product-navigation-start \*\/[\s\S]*?\/\* atlas-product-navigation-end \*\/\n?/
 if(markerRE.test(h))h=h.replace(markerRE,()=>block);else h=h.replace('function desktop(i){',()=>block+'function desktop(i){')
 const pos=h.lastIndexOf('function desktop(i){');if(pos<0)throw Error('Unknown variant bootstrap')
 let tail=h.slice(pos)
 if(!tail.includes('renderProductNav(i);')){const start=tail.indexOf("$('nav').innerHTML=tabs.map("),stop=tail.indexOf(';[atlas,',start);if(start<0||stop<0)throw Error('Unknown nav renderer');tail=tail.slice(0,start)+'renderProductNav(i)'+tail.slice(stop)}
 h=h.slice(0,pos)+tail
 new Function(h.match(/<script>([\s\S]*?)<\/script>/)[1]);fs.writeFileSync(file,h)
}
console.log('Applied product navigation to both variants; existing view destinations preserved')
