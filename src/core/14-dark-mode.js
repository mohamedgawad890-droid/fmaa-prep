// ═══ Dark mode ═══
// The screens write colours directly into their markup, so dark mode recolours them at run time:
// light surfaces get darker, dark text gets lighter, brand buttons and gradients stay. When it is
// off, nothing here touches the page. Preference is per device.
(function(){
  'use strict';
  var KEY='fmaa-theme-v1';
  function isDark(){try{return localStorage.getItem(KEY)==='dark';}catch(_){return false;}}

  window.toggleTheme=function(){
    try{localStorage.setItem(KEY,isDark()?'light':'dark');}
    catch(_){showToast('Could not save the setting. The device storage is full.','error');return;}
    location.reload();
  };
  var subNav=window.renderSubNav;
  window.renderSubNav=function(items){
    var out=subNav.apply(this,arguments);
    if(items!==SUB_ME)return out;
    return out.replace(/<\/div>$/,'<button type="button" class="sub-nav-btn theme-sub" onclick="toggleTheme()" aria-pressed="'+isDark()+'">'+(isDark()?'☀️ Light':'🌙 Dark')+'</button></div>');
  };
  // Phones: the tab row scrolls sideways and hides its last button, so the switch sits in the
  // top bar instead. Desktop has no top bar and keeps the one in the tab row.
  var place=document.createElement('style');
  place.textContent='@media(max-width:899px){.theme-sub{display:none}}';
  document.head.appendChild(place);
  var bar=document.getElementById('mobile-brand');
  if(bar)bar.insertAdjacentHTML('beforeend','<button type="button" onclick="toggleTheme()" aria-label="'+(isDark()?'Switch to light mode':'Switch to dark mode')+'" style="margin-left:auto;width:36px;height:36px;border-radius:10px;border:1px solid #d0d0d8;background:#fff;cursor:pointer;font-size:17px;flex-shrink:0">'+(isDark()?'☀️':'🌙')+'</button>');
  if(!isDark())return;

  var root=getComputedStyle(document.documentElement);
  function hsl(r,g,b){
    r/=255;g/=255;b/=255;
    var max=Math.max(r,g,b),min=Math.min(r,g,b),d=max-min,l=(max+min)/2,h=0,s=0;
    if(d){
      s=d/(1-Math.abs(2*l-1));
      h=max===r?((g-b)/d+6)%6:max===g?(b-r)/d+2:(r-g)/d+4;
      h*=60;
    }
    return [h,s,l];
  }
  function out(h,s,l,a){
    return 'hsla('+Math.round(h)+', '+Math.round(s*100)+'%, '+Math.round(l*100)+'%, '+a+')';
  }
  // kind: 'bg' | 'text' | 'border'. Applying it twice gives the same result, because the browser
  // rewrites hsla() as rgb() and the observer sees the element again.
  function shade(kind,r,g,b,a){
    var c=hsl(r,g,b),h=c[0],s=c[1],l=c[2];
    if(kind==='bg'){
      if(a<0.9&&l>0.9)return null;                       // glass effects on coloured cards
      if(l>0.6)return out(h,s*0.4,Math.min(0.30,0.13+(1-l)*0.9),a);
      if(l<0.35&&s>0.3)return out(h,s,0.39,a);           // keep navy fills visible
      return null;
    }
    if(kind==='text')return l<0.55?out(h,s*0.75,0.92-l*0.5,a):null;
    return l>0.6?out(h,s*0.3,0.27+(1-l)*0.3,a):null;
  }
  var COLOR=/#[0-9a-fA-F]{3,8}\b|rgba?\([^)]*\)|\bwhite\b|\bblack\b/g;
  function parse(c){
    if(c==='white')return [255,255,255,1];
    if(c==='black')return [0,0,0,1];
    if(c[0]==='#'){
      var x=c.slice(1);
      if(x.length<5)x=x.split('').map(function(ch){return ch+ch;}).join('');
      if(x.length!==6&&x.length!==8)return null;
      return [0,2,4].map(function(i){return parseInt(x.substr(i,2),16);}).concat(x.length===8?parseInt(x.substr(6),16)/255:1);
    }
    var n=(c.match(/[\d.]+/g)||[]).map(Number);
    return n.length<3?null:[n[0],n[1],n[2],n.length>3?n[3]:1];
  }
  function kindOf(prop){
    if(prop==='color'||prop==='-webkit-text-fill-color')return 'text';
    if(prop.indexOf('background')===0)return 'bg';
    if(prop.indexOf('border')===0||prop.indexOf('outline')===0)return 'border';
    return null;
  }
  function recolor(css){
    return css.replace(/(^|;)(\s*)([-a-z]+)(\s*:\s*)([^;]+)/gi,function(all,sep,space,prop,colon,value){
      var kind=kindOf(prop.toLowerCase());if(!kind)return all;
      var v=value.replace(/var\((--[\w-]+)[^)]*\)/g,function(m,name){return root.getPropertyValue(name).trim()||m;});
      var changed=false;
      v=v.replace(COLOR,function(c){
        var p=parse(c),next=p&&shade(kind,p[0],p[1],p[2],p[3]);
        if(!next)return c;
        changed=true;return next;
      });
      return changed?sep+space+prop+colon+v:all;
    });
  }

  // ── Style sheets (reverted while printing, so printouts stay light) ──
  var rules=[];
  function walk(list){
    for(var i=0;i<list.length;i++){
      var r=list[i];
      if(r.media&&/print/.test(r.media.mediaText))continue;
      if(r.cssRules&&!r.style){walk(r.cssRules);continue;}
      if(!r.style)continue;
      var before=r.style.cssText,after=recolor(before);
      if(after!==before)rules.push([r,before,after]);
    }
  }
  for(var i=0;i<document.styleSheets.length;i++){
    try{walk(document.styleSheets[i].cssRules);}catch(e){console.warn('[dark]',e);}
  }
  function apply(which){rules.forEach(function(x){x[0].style.cssText=x[which];});}
  apply(2);
  var extra=document.createElement('style');
  extra.textContent='@media screen{:root{color-scheme:dark}html,body{background:#121316;color:#e6e6e3}#app{background:#1a1c1f}}';
  document.head.appendChild(extra);
  window.addEventListener('beforeprint',function(){apply(1);});
  window.addEventListener('afterprint',function(){apply(2);});
  var meta=document.querySelector('meta[name="theme-color"]');if(meta)meta.content='#1a1c1f';

  // ── Inline styles, now and as screens are drawn ──
  function fix(el){
    if(!el.getAttribute||el.closest('#print-lesson-area'))return;
    var css=el.getAttribute('style');if(!css)return;
    var next=recolor(css);
    if(next!==css)el.setAttribute('style',next);
  }
  function fixTree(node){
    if(node.nodeType!==1)return;
    fix(node);
    var all=node.querySelectorAll('[style]');
    for(var i=0;i<all.length;i++)fix(all[i]);
  }
  new MutationObserver(function(changes){
    changes.forEach(function(m){
      if(m.type==='attributes')fix(m.target);
      else m.addedNodes.forEach(fixTree);
    });
  }).observe(document.documentElement,{subtree:true,childList:true,attributes:true,attributeFilter:['style']});
  fixTree(document.body);
})();
