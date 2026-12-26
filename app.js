(()=>{var z,_e,Ie,I,se,Q,we,Z,ke,ae,oe,Re,K=Symbol.for("pv"),Y={},ee=[],We=/^m(i|n|o|s|text|space)$/,Ue=Array.isArray,re=ee.slice,W=Object.assign;function R(n){n&&n.parentNode&&n.remove()}function j(n,e,t){var a,l,i,d={},o=arguments.length;for(i in e)i=="key"?a=e[i]:i=="ref"&&typeof n!="function"?l=e[i]:d[i]=e[i];return o>2&&(d.children=o>3?re.call(arguments,2):t),H(n,d,a,l,null)}function H(n,e,t,a,l){var i={type:n,props:e,key:t,ref:a,__k:null,__:null,__b:0,__e:null,__c:null,constructor:K,__v:l||++_e,__i:-1,__u:0};return!l&&z.vnode&&z.vnode(i),i}function ne(n){return n.children}function q(n,e){this.props=n,this.context=e,this.__g=0}function L(n,e){if(e!=null){for(var t;e<n.__k.length;e++)if((t=n.__k[e])&&t.__e)return t.__e;if(typeof n.type!="function"||n.props.__P)return null}return n.__&&L(n.__,n.__i+1)}function be(n){(8&n.__g||(n.__g|=8,I.push(n),Q++))&&se==z.debounceRendering||((se=z.debounceRendering)||queueMicrotask)(Ae)}function Ae(){try{for(var n,e,t,a,l,i,d,o=1;I.length;)if(z.__k&&z.__k(),I.length>o&&I.sort(we),n=I.shift(),o=I.length,n&&8&n.__g&&(l=n.__P)&&(a=(e=n.__v).__e,i=[],d=[],(t=W({constructor:K},e)).__v=e.__v+1,z.vnode&&z.vnode(t),le(l,t,e,n.__n,l.namespaceURI,32&e.__u?[a]:null,i,a||L(e),32&e.__u,d),t.__v=e.__v,t.__.__k[t.__i]=t,Fe(i,t,d),e.__=e.__e=null,t.__e!=a))for(;(t=t.__)&&t.__c&&!t.props.__P;)t.__e=null,t.__k.some(function(c){return c&&(t.__e=c.__e)})}finally{(Q=I.length)&&(se||queueMicrotask)(Ae)}}function ze(n,e,t,a,l,i,d,o,c,h,r){var b,m,s,g,v,_,w,k=a.__k||ee;for(Ue(e)||(e=[e]),c=Le(t,e,k,c,_=e.length),b=0;b<_;b++)(s=t.__k[b])!=null&&(m=~s.__i&&k[s.__i]||Y,s.__i=b,w=le(n,s,m,l,i,d,o,c,h,r),g=s.__e,(m.ref!=s.ref||8&m.__u)&&(m.ref&&de(m.ref,null,s,m),s.ref&&r.push(s.ref,s.__c||g,s)),v=v||g,!(4&s.__u)||s.__v&&c&&c==m.__e&&typeof s.type=="function"?typeof s.type=="function"&&w!==void 0?c=w:g&&(c=g.nextSibling):c=Ce(s,c,n,!m.__v),m.__&&(m.__=m.__e=null),s.__u&=-21);return t.__e=v,c}function Le(n,e,t,a,l){var i,d,o,c,h,r,b,m,s,g=t.length,v=g,_=0,w=0,k=n.__k=Array(l);for(i=0;i<l;i++)(d=e[i])!=null&&typeof d!="boolean"&&typeof d!="function"?(typeof d!="object"||d.constructor===String?d=k[i]=H(null,d):Ue(d)?d=k[i]=H(ne,{children:d}):d.constructor===K&&d.__b?d=k[i]=H(d.type,d.props,d.key,d.ref,d.__v):k[i]=d,c=i+_,d.__=n,d.__b=n.__b+1,o=null,~(h=d.__i=qe(d,t,c,v))&&(v--,(o=t[h])&&(o.__u|=2)),o&&o.__v?(d.__u|=16,h==c-1?_--:h==c+1?_++:h!=c&&(h>c?_--:_++,w=1)):(~h||(l>g?_--:l<g&&_++),typeof d.type!="function"&&(d.__u|=4))):k[i]=null;if(w){for(r=[],b=[],i=0;i<l;i++)if((d=k[i])&&16&d.__u){for(_=0,m=r.length;_<m;)r[s=_+m>>1]<d.__i?_=s+1:m=s;r[_]=d.__i,b[i]=_+1}for(_=r.length;i--;)b[i]&&(b[i]==_?_--:k[i].__u|=4)}if(v)for(i=0;i<g;i++)!(o=t[i])||2&o.__u||(o.__e==a&&(a=L(o)),ce(o,o));return a}function Ce(n,e,t,a){var l,i,d,o,c;if(typeof n.type=="function"){if(n.props.__P)return e;if(l=n.__k)for(i=0;i<l.length;i++)(d=l[i])&&(d.__=n,e=Ce(d,e,t,!1));return e}for(e&&!e.parentNode&&(e=L(n))&&!e.parentNode&&(e=null),o=n.__e,c=e;c&&c.nodeType==8;)c=c.nextSibling;for(o!=c&&(!a&&t.moveBefore&&o.parentNode?t.moveBefore(o,e):t.insertBefore(o,e||null)),e=o;(e=e&&e.nextSibling)&&e.nodeType==8&&!e.data.startsWith("$s"););return e}function qe(n,e,t,a){var l,i=n.key,d=n.type,o=e[t],c=o&&!(2&o.__u);if(o===null&&i==null||c&&i==o.key&&d==o.type)return t;if(a>(c?1:0)){for(l=t-1;l>=0;l--)if((o=e[l])&&!(2&o.__u)&&i==o.key&&d==o.type)return l;for(l=t+1;l<e.length;l++)if((o=e[l])&&!(2&o.__u)&&i==o.key&&d==o.type)return l}return-1}function ye(n,e,t){t==null&&(t=""),e[0]=="-"?n.setProperty(e,t):n[e]=t}function O(n,e,t,a,l){var i,d;if(e=="style")if(typeof t=="string")n.style.cssText=t;else{if(typeof a=="string"&&(n.style.cssText=a=""),a)for(e in a)t&&e in t||ye(n.style,e);if(t)for(e in t)a&&t[e]===a[e]||ye(n.style,e,t[e])}else if(e[0]=="o"&&e[1]=="n")typeof t!="function"&&(t=null),(n.__e||(n.__e={}))[e]=t,t&&typeof a=="function"||(d=oe[e]||(oe[e]=je(e)),(n.__a||(n.__a={}))[e]=ae,i=e!=(e=e.replace(ke,"$1")),(e=e.slice(2))[0]<"a"&&(e=e.toLowerCase()),t?n.addEventListener(e,d,i):n.removeEventListener(e,d,i));else{if(l=="http://www.w3.org/2000/svg")e=e.replace(/xlink(H|:h)/,"h").replace(/sName$/,"s");else if(e!="width"&&e!="height"&&e!="href"&&e!="list"&&e!="form"&&e!="tabIndex"&&e!="download"&&e!="rowSpan"&&e!="colSpan"&&e!="role"&&e!="popover"&&e in n)try{return void(n[e]=t??"")}catch{}if(typeof t=="function")return;t==null||t===!1&&e[4]!="-"?n.removeAttribute(e):n.setAttribute(e,e=="popover"&&t==1?"":t)}}function je(n){return function(e){var t=this.__e;if(t){if(t=t[n],e[Z]==null)e[Z]=ae++;else if(e[Z]<this.__a[n])return;return t(z.event?z.event(e):e)}}}function le(n,e,t,a,l,i,d,o,c,h){var r,b,m,s,g,v,_,w,k,F,C,U,f,u,x,P,y,S,D=e.type;if(e.constructor!==K)return null;128&t.__u&&(c=32&t.__u,r=t.__c.__z)&&(e.__u|=c,b=i=[],r.nodeType==8?o=X(r,i):i.push(r),o=i[0]||o),(r=z.__b)&&r(e);e:if(typeof D=="function"){m=d.length;try{if(w=e.props,k=(r=D.prototype)&&r.render,F=(r=D.contextType)&&a[r.__c],C=r?F?F.props.value:r.__:a,(s=t.__c)?(e.__c=s,2&s.__g&&(s.__g|=1)):(k?e.__c=s=new D(w,C):(e.__c=s=new q(w,C),s.constructor=D,s.render=Ne),F&&F.sub(s),s.state||(s.state={}),s.__n=a,s.__g|=8,s.__h=[],s.__k=[]),k&&(s.__s||(s.__s=s.state),D.getDerivedStateFromProps&&(s.__s==s.state&&(s.__s=W({},s.__s)),W(s.__s,D.getDerivedStateFromProps(w,s.__s)))),g=s.props,v=s.state,s.__v=e,t.__c){if(w!==g&&k&&!D.getDerivedStateFromProps&&s.componentWillReceiveProps&&s.componentWillReceiveProps(w,C),e.__v==t.__v&&!(8&s.__g)||!(4&s.__g)&&s.shouldComponentUpdate&&s.shouldComponentUpdate(w,s.__s,C)===!1){e.__v!=t.__v&&(s.props=w,s.state=s.__s,s.__g&=-9),e.__e=t.__e,e.__k=t.__k,e.__k.some(function(G){G&&(G.__=e)}),ee.push.apply(s.__h,s.__k),s.__k=[],s.__h.length&&d.push(s),o=L(t);break e}s.componentWillUpdate&&s.componentWillUpdate(w,s.__s,C),k&&s.componentDidUpdate&&s.__h.push(function(){s.componentDidUpdate(g,v,_)})}else k&&!D.getDerivedStateFromProps&&s.componentWillMount&&s.componentWillMount(),k&&s.componentDidMount&&s.__h.push(s.componentDidMount);s.context=C,s.props=w,s.__P=n,s.__g&=-5,U=z.__r,f=k?1:25;do s.__g&=-9,U&&U(e),r=s.render(s.props,s.state=s.__s,s.context);while(8&s.__g&&--f);k&&(ee.push.apply(s.__h,s.__k),s.__k=[]),s.state=s.__s,s.getChildContext&&(a=W({},a,s.getChildContext())),k&&t.__c&&s.getSnapshotBeforeUpdate&&(_=s.getSnapshotBeforeUpdate(g,v)),u=r&&r.type===ne&&r.key==null?r.props.children:r,w.__P&&(r=o,l=(n=w.__P).namespaceURI,c=i=null,t.props&&t.props.__P!=n&&(t.__k.some(function(G){G&&ce(G,G)}),t.__k=null),o=t.__k&&L(t,0)),o=ze(n,u,e,t,a,l,i,d,o,c,h),w.__P&&(e.__e=null,o=r),e.__u&=-161,b&&b.some(R),s.__h.length&&d.push(s),1&s.__g&&(s.__g&=-4)}catch(G){if(d.length=m,e.__v=null,c||i)if(G&&G.then){if(e.__u|=128|c,i){for(~(y=i.indexOf(o||void 0))||(y=i.length);(S=i[y-1])&&S.nodeType==8;)y--;for(;y<i.length;y++)if(S=i[y])if(i[y]=null,x){if(S==P)break}else{if(S.nodeType!=8)break;S.data.startsWith("$s")&&(P=X(x=S))}}if(!x){for(;o&&o.nodeType==8&&o.nextSibling;)o=o.nextSibling;x=o}(r=X(x=e.__c.__z||(e.__c.__z=x)))?(e.__e=x,o=r):e.__e=o,o=o&&o.nextSibling}else i&&i.some(R);else e.__e=t.__e;e.__k||(e.__k=t.__k||[]),e.__k.some(function(B){B&&(B.__=e)}),G&&G.then||Ge(e),(r=t.__c)&&r.__v!=e&&((e.__c=r).__v=e),z.__e(G,e,t)}}else o=e.__e=Je(t.__e,e,t,a,l,i,d,c,h,n);return(r=z.diffed)&&r(e),o}function X(n,e){if(n&&n.nodeType==8&&n.data.startsWith("$s"))for(var t=1;n=n.nextSibling;){if(n.nodeType==8){if(n.data.startsWith("$s"))t++;else if(n.data.startsWith("/$s")&&!--t)return n}e&&e.push(n)}}function Ge(n){n&&(n.__c&&(n.__c.__g|=4),n.__k&&n.__k.some(Ge))}function Fe(n,e,t){for(var a=0;a<t.length;)de(t[a++],t[a++],t[a++]);z.__c&&z.__c(e,n),n.some(function(l){try{n=l.__h,l.__h=[],n.some(function(i){i.call(l)})}catch(i){z.__e(i,l.__v)}})}function Je(n,e,t,a,l,i,d,o,c,h){var r,b,m,s,g,v,_,w,k=t.props||Y,F=e.props,C=e.type;if(C=="svg"?l="http://www.w3.org/2000/svg":C=="math"?l="http://www.w3.org/1998/Math/MathML":l||(l="http://www.w3.org/1999/xhtml"),i){for(r=0;r<i.length;r++)if((g=i[r])&&(C?g.localName==C:g.nodeType==3)){n=g,i[r]=null;break}}if(!n){if(w=h.ownerDocument||document,!C)return w.createTextNode(F);n=w.createElementNS(l,C,F.is?F:h),o&&(z.__m&&z.__m(e,i),o=!1),i=null}if(C){if(h=C=="template"&&n.content||n,i=C=="textarea"&&F.defaultValue!=null?null:i&&re.call(h.childNodes),!o&&i)for(k={},r=0;r<n.attributes.length;r++)k[(g=n.attributes[r]).name]=g.value;for(r in k)g=k[r],r=="dangerouslySetInnerHTML"?m=g:r=="children"||r in F||r=="value"&&"defaultValue"in F||r=="checked"&&"defaultChecked"in F||O(n,r,null,g,l);for(r in F)g=F[r],r=="children"?s=g:r=="dangerouslySetInnerHTML"?b=g:r=="value"?v=g:r=="checked"?_=g:o&&typeof g!="function"||k[r]===g||O(n,r,g,k[r],l);b?(o||m&&(b.__html==m.__html||b.__html==n.innerHTML)||(n.innerHTML=b.__html),e.__k=[]):(m&&(n.textContent=""),(C=="foreignObject"||l=="http://www.w3.org/1998/Math/MathML"&&We.test(C))&&(l="http://www.w3.org/1999/xhtml"),ze(h,s,e,t,a,l,i,d,i?i[0]:t.__k&&L(t,0),o,c),i&&i.some(R)),o&&C!="textarea"||(r="value",C=="progress"&&v==null?n.removeAttribute(r):v==null||v===n[r]&&(C!="progress"||v)||O(n,r,v,k[r],l),r="checked",_!=null&&_!=n[r]&&O(n,r,_,k[r],l))}else k===F||o&&n.data==F||(n.data=F);return n}function de(n,e,t,a){try{typeof n=="function"?e?e.__x=n(e)||1:a&&(a=a.__c||a.__e)&&(e=a.__x)&&(a.__x=null,typeof e=="function"?e():n(null)):n.current=e}catch(l){z.__e(l,t)}}function ce(n,e,t){var a,l,i,d;if(z.unmount&&z.unmount(n),!(a=n.ref)||a.current&&a.current!=n.__e||de(a,null,e,n),a=n.__c){if(a.componentWillUnmount)try{a.componentWillUnmount()}catch(o){z.__e(o,e)}a.__P=a.__n=null}if(a=n.__k)for(d=0;d<a.length;d++)a[d]&&ce(a[d],e,typeof n.type!="function"||t&&!n.props.__P);t||((a=n.__c)&&(a=a.__z)&&(l=X(a,i=[]))&&(a==n.__e&&i.some(R),R(l),R(a)),R(n.__e)),n.__e=n.__c=n.__=null}function Ne(n,e,t){return this.constructor(n,t)}function Ee(n,e){var t,a,l,i;z.__&&z.__(n,e),e.nodeType==9&&(e=e.documentElement),a=(t=n&&32&n.__u)?null:e.__k,e.__k=H(ne,{children:[n]}),l=[],i=[],le(e,e.__k,a||Y,Y,e.namespaceURI,a?null:e.firstChild?re.call(e.childNodes):null,l,a?a.__e:e.firstChild,t,i),Fe(l,e.__k,i),e.__k.props.children=null}z={__e:function(n,e,t,a){for(var l,i,d;e=e.__;)if((l=e.__c)&&(e=l.__v)&&!(1&l.__g)){l.__g|=4;try{if((d=(i=l.constructor)&&i.getDerivedStateFromError)&&l.setState(i.getDerivedStateFromError(n)),l.componentDidCatch&&(l.componentDidCatch(n,a||{}),d=1),d&&8&l.__g)return void(l.__g|=2)}catch(o){n=o}}throw Q=0,n}},_e=0,Ie=function(n){return n!=null&&n.constructor===K},q.prototype.setState=function(n,e){var t=this.__s;t&&t!=this.state||(t=this.__s=W({},this.state)),typeof n=="function"&&(n=n(W({},t),this.props)),n&&(W(t,n),this.__v&&(e&&this.__k.push(e),be(this)))},q.prototype.forceUpdate=function(n){this.__v&&(this.__g|=4,n&&this.__h.push(n),be(this))},q.prototype.render=ne,I=[],Q=0,we=function(n,e){return n.__v.__b-e.__v.__b},Z=Symbol(),ke=/(PointerCapture)$|Capture$/i,ae=0,oe={},Re=0;var J={};J.Main={css:`
body{margin:0}
.rl{--bg:#fff;--ink:#1c1a22;--mut:#625d6b;--line:#e3dfe6;--acc:#6a1b4d;--tint:#f6e4ee;--panel:#f7f5f8;--on:#fff}
.rl.night{--bg:#17131a;--ink:#eee8ef;--mut:#b0a6b4;--line:#3a323f;--acc:#f2a9d0;--tint:#4a2039;--panel:#221c26;--on:#2a0e1f}
.rl button{font:inherit;color:inherit;background:none;border:0;padding:0;cursor:pointer}
.rl a{color:inherit;text-decoration:none}
.rl button:focus-visible,.rl a:focus-visible{outline:2px solid var(--acc);outline-offset:2px}
.rl .w{margin:0 .25em 0 0;padding:2px 0 0;border-bottom:2px solid transparent;border-radius:3px 3px 0 0;line-height:1.3}
.rl .rare{border-bottom:2px dotted var(--acc)}
.rl .sc{scrollbar-width:none}
.rl .q{font-weight:700}
.rl .on{background:var(--acc);color:var(--on);border-bottom-color:var(--acc)}
.rl .seg{flex:1;min-height:44px;border-radius:8px;font-weight:500}
.rl .sel{background:var(--acc);color:var(--on)}
`,html:`
<div class="{{rootClass}}" lang="de" style="width: 100%; height: 100vh; height: 100dvh; box-sizing: border-box; display: flex; flex-direction: column; background: var(--bg); color: var(--ink); font-family: Commissioner, system-ui, sans-serif; font-size: 16px; line-height: 1.4; overflow: hidden">
  <div style="flex: none; display: flex; align-items: center; justify-content: space-between; padding: calc(6px + env(safe-area-inset-top)) 12px 6px 24px">
    <a href="#inhalt" style="display: flex; align-items: center; gap: 6px; min-height: 44px; font-size: 18px; font-weight: 600">Römer 1
      <svg width="14" height="14" viewBox="0 0 14 14" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" aria-hidden="true"><path d="M3 5l4 4 4-4"></path></svg>
    </a>
    <button type="button" aria-label="Anzeige einstellen" onClick="{{toggleAa}}" style="width: 48px; height: 44px; font-size: 20px; font-weight: 600">Aa</button>
  </div>

  <div class="sc" style="flex: 1; min-height: 0; overflow-y: auto; padding: 4px 24px 28px">
    <sc-for list="{{sections}}" as="s" hint-placeholder-count="3">
      <div style="margin-bottom: 26px">
        <h2 style="margin: 0 0 8px; font-size: 16px; font-weight: 700; color: var(--acc)">{{s.title}}</h2>
        <div lang="grc" style="font-family: 'Gentium Plus', 'Times New Roman', serif; font-size: {{size}}; line-height: 1.62; scroll-padding: 12px">
          <sc-for list="{{s.words}}" as="w" hint-placeholder-count="20"><span style="white-space: nowrap"><sc-if value="{{w.v}}" hint-placeholder-val="{{ false }}"><span style="font-family: Commissioner, sans-serif; font-size: 13px; font-weight: 700; color: var(--mut); margin-right: 5px">{{w.v}}</span></sc-if><sc-if value="{{w.t}}" hint-placeholder-val="{{ true }}"><button type="button" class="{{w.cls}}" onClick="{{w.pick}}">{{w.t}}</button></sc-if><sc-if value="{{w.ref}}" hint-placeholder-val="{{ false }}"><button type="button" onClick="{{w.pick}}" style="font-family: Commissioner, sans-serif; font-size: 14px; font-weight: 600; line-height: 1; color: var(--acc); background: var(--tint); padding: 8px 10px; border-radius: 8px">{{w.ref}}</button></sc-if></span></sc-for>
        </div>
        <sc-if value="{{s.list}}" hint-placeholder-val="{{ false }}">
          <div style="margin-top: 14px; padding-top: 12px; border-top: 1px solid var(--line); display: flex; flex-direction: column; gap: 6px; font-size: 14px">
            <sc-for list="{{s.list}}" as="g" hint-placeholder-count="6">
              <div><span lang="grc" style="font-family: 'Gentium Plus', serif; font-size: 17px">{{g.lemma}}</span> <span style="color: var(--mut)">{{g.form}}</span> {{g.de}}</div>
            </sc-for>
          </div>
        </sc-if>
      </div>
    </sc-for>
  </div>

  <sc-if value="{{word}}" hint-placeholder-val="{{ true }}">
    <div style="flex: none; background: var(--panel); border-top: 1px solid var(--line); border-radius: 20px 20px 0 0; padding: 14px 24px 16px">
      <div style="display: flex; align-items: flex-start; justify-content: space-between; gap: 12px">
        <div lang="grc" style="font-family: 'Gentium Plus', serif; font-size: 27px; line-height: 1.25; padding-top: 4px">{{word.lemma}}</div>
        <button type="button" aria-label="Schliessen" onClick="{{close}}" style="flex: none; width: 44px; height: 44px; margin-right: -12px">
          <svg width="18" height="18" viewBox="0 0 18 18" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" aria-hidden="true"><path d="M3 3l12 12M15 3L3 15"></path></svg>
        </button>
      </div>
      <div style="font-size: 19px; font-weight: 600; margin-top: 2px">{{word.de}}</div>
      <div style="font-size: 15px; color: var(--mut); margin-top: 6px"><span>Im Text: </span><span lang="grc" style="font-family: 'Gentium Plus', serif; font-size: 18px; color: var(--ink)">{{word.t}}</span> <span>{{word.long}}</span></div>
      <div style="display: flex; gap: 10px; margin-top: 14px">
        <button type="button" onClick="{{save}}" style="flex: 1; min-height: 48px; border-radius: 12px; background: var(--acc); color: var(--on); font-weight: 600">{{saveLabel}}</button>
        <sc-if value="{{word.more}}" hint-placeholder-val="{{ true }}">
          <a href="#wort" style="flex: 1; min-height: 48px; border-radius: 12px; background: var(--tint); color: var(--acc); font-weight: 600; display: flex; align-items: center; justify-content: center">6 Stellen</a>
        </sc-if>
      </div>
    </div>
  </sc-if>

  <sc-if value="{{quote}}" hint-placeholder-val="{{ false }}">
    <div style="flex: none; background: var(--panel); border-top: 1px solid var(--line); border-radius: 20px 20px 0 0; padding: 14px 24px 16px">
      <div style="display: flex; align-items: center; justify-content: space-between">
        <div style="font-size: 22px; font-weight: 700">Habakuk 2,4</div>
        <button type="button" aria-label="Schliessen" onClick="{{close}}" style="width: 44px; height: 44px; margin-right: -12px">
          <svg width="18" height="18" viewBox="0 0 18 18" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" aria-hidden="true"><path d="M3 3l12 12M15 3L3 15"></path></svg>
        </button>
      </div>
      <div style="font-size: 15px; color: var(--mut)">zitiert in Römer 1,17</div>
      <div lang="grc" style="font-family: 'Gentium Plus', serif; font-weight: 700; font-size: 22px; line-height: 1.4; margin: 12px 0">Ὁ δὲ δίκαιος ἐκ πίστεως ζήσεται.</div>
      <div style="font-size: 15px">Paulus zitiert meist nach der Septuaginta, oft frei oder mit Abweichungen.</div>
      <a href="#inhalt" style="margin-top: 14px; min-height: 48px; border-radius: 12px; background: var(--tint); color: var(--acc); font-weight: 600; display: flex; align-items: center; justify-content: center">Alle Zitate im Römerbrief</a>
    </div>
  </sc-if>

  <sc-if value="{{aa}}" hint-placeholder-val="{{ false }}">
    <div style="flex: none; background: var(--panel); border-top: 1px solid var(--line); border-radius: 20px 20px 0 0; padding: 14px 24px 20px; display: flex; flex-direction: column; gap: 16px">
      <div style="display: flex; align-items: center; justify-content: space-between">
        <div style="font-size: 20px; font-weight: 700">Anzeige</div>
        <button type="button" aria-label="Schliessen" onClick="{{close}}" style="width: 44px; height: 44px; margin-right: -12px">
          <svg width="18" height="18" viewBox="0 0 18 18" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" aria-hidden="true"><path d="M3 3l12 12M15 3L3 15"></path></svg>
        </button>
      </div>
      <div>
        <div style="font-size: 15px; font-weight: 600; margin-bottom: 6px">Worterklärungen</div>
        <div style="display: flex; gap: 4px; padding: 4px; border-radius: 12px; background: var(--bg); border: 1px solid var(--line)">
          <sc-for list="{{modes}}" as="m" hint-placeholder-count="3"><button type="button" class="{{m.cls}}" aria-pressed="{{m.on}}" onClick="{{m.pick}}">{{m.label}}</button></sc-for>
        </div>
      </div>
      <div style="display: flex; align-items: center; justify-content: space-between">
        <div style="font-size: 15px; font-weight: 600">Schriftgrösse</div>
        <div style="display: flex; gap: 8px">
          <button type="button" aria-label="Kleiner" onClick="{{smaller}}" style="width: 56px; height: 44px; border-radius: 12px; background: var(--tint); color: var(--acc); font-size: 16px; font-weight: 600">A</button>
          <button type="button" aria-label="Grösser" onClick="{{larger}}" style="width: 56px; height: 44px; border-radius: 12px; background: var(--tint); color: var(--acc); font-size: 24px; font-weight: 600">A</button>
        </div>
      </div>
      <div style="display: flex; align-items: center; justify-content: space-between; gap: 24px">
        <div style="font-size: 15px; font-weight: 600">Farben</div>
        <div style="width: 200px; display: flex; gap: 4px; padding: 4px; border-radius: 12px; background: var(--bg); border: 1px solid var(--line)">
          <sc-for list="{{themes}}" as="m" hint-placeholder-count="2"><button type="button" class="{{m.cls}}" aria-pressed="{{m.on}}" onClick="{{m.pick}}">{{m.label}}</button></sc-for>
        </div>
      </div>
    </div>
  </sc-if>

  <nav style="flex: none; display: flex; border-top: 1px solid var(--line); padding: 4px 16px calc(4px + env(safe-area-inset-bottom)); background: var(--bg); font-size: 14px; font-weight: 500">
    <a href="#" aria-current="page" style="flex: 1; min-height: 48px; display: flex; align-items: center; justify-content: center; color: var(--acc); font-weight: 700">Lesen</a>
    <a href="#inhalt" style="flex: 1; min-height: 48px; display: flex; align-items: center; justify-content: center; color: var(--mut)">Inhalt</a>
    <a href="#woerter" style="flex: 1; min-height: 48px; display: flex; align-items: center; justify-content: center; color: var(--mut)">Wörter</a>
  </nav>
</div>
`,make:n=>{let e=`κλητός, -ή, -όν||berufen
ἀφορίζω|Perf Pass Ptz Nom Sg m|aussondern, absondern
προεπαγγέλλομαι|Aor Med Ind 3Sg|im Voraus verheissen
γίνομαι|Aor Med Ptz Gen Sg m|werden, geschehen, sein
ὁρίζω|Aor Pass Ptz Gen Sg m|bestimmen, einsetzen
ἁγιωσύνη, -ης f||Heiligkeit
λαμβάνω|Aor Akt Ind 1Pl|nehmen, empfangen
ἀποστολή, -ῆς f||Apostelamt, Sendung
ὑπακοή, -ῆς f||Gehorsam
καταγγέλλω|Präs Pass Ind 3Sg|verkündigen
λατρεύω|Präs Akt Ind 1Sg|(Gott) dienen, verehren
ἀδιαλείπτως|Adv|unablässig
μνεία, -ας f||Erinnerung (μ. ποιέομαι jds gedenken, jdn erwähnen)
δέομαι|Präs Med Ptz Nom Sg m|bitten
πώς|Adv|irgendwie (εἴ πως ob vielleicht)
ποτέ|Adv|einmal (ἤδη ποτέ endlich einmal)
εὐοδόομαι|Fut Pass Ind 1Sg|guten Weg haben, gelingen
ἐπιποθέω|Präs Akt Ind 1Sg|sich sehnen, sehnlich verlangen
μεταδίδωμι|Aor Akt Konj 1Sg|mitteilen, Anteil geben
χάρισμα, -ατος n||Gnadengabe
πνευματικός, -ή, -όν||geistlich, vom Geist gewirkt
στηρίζω|Aor Pass Inf|stärken, festigen
συμπαρακαλέομαι|Aor Pass Inf|miteinander ermutigt/getröstet werden
ἀγνοέω|Präs Akt Inf|nicht wissen, nicht kennen
πολλάκις|Adv|oft
προτίθεμαι|Aor Med Ind 1Sg|sich vornehmen
κωλύω|Aor Pass Ind 1Sg|hindern
δεῦρο|Adv|hierher (ἄχρι τοῦ δεῦρο bis jetzt)
ἔχω|Aor Akt Konj 1Sg|haben
Ἕλλην, -ηνος m||Grieche; (im Gegensatz zum Juden) Heide
βάρβαρος, -ον||Nichtgrieche, Barbar
σοφός, -ή, -όν||weise, gebildet
ἀνόητος, -ον||unverständig, ungebildet
ὀφειλέτης, -ου m||Schuldner, (zu etw.) verpflichtet
πρόθυμος, -ον||bereitwillig (τὸ κατ’ ἐμὲ πρόθυμον was mich betrifft, die Bereitschaft)
ἐπαισχύνομαι|Präs Med Ind 1Sg|sich schämen
ἀποκαλύπτω|Präs Pass Ind 3Sg|offenbaren, enthüllen`.split(`
`).map(o=>{let[c,h,r]=o.split("|");return{lemma:c,form:h,de:r}}),t=`Παῦλος|Παῦλος|Paulus
Δαυὶδ|Δαυίδ|David
Ῥώμῃ|Ῥώμη|Rom
δοῦλος|δοῦλος, -ου m|Sklave, Knecht
Χριστοῦ|Χριστός, -οῦ m|Christus, Gesalbter
Ἰησοῦ|Ἰησοῦς, -οῦ m|Jesus
ἀπόστολος|ἀπόστολος, -ου m|Apostel, Gesandter
εἰς|εἰς|in, zu (+ Akk)
εὐαγγέλιον εὐαγγελίῳ|εὐαγγέλιον, -ου n|Evangelium, gute Botschaft
θεοῦ θεῷ θεός|θεός, -οῦ m|Gott
ὃ οὗ οἷς ᾧ|ὅς, ἥ, ὅ|der, welcher (Relativpronomen)
διὰ δι’|διά|durch (+ Gen); wegen (+ Akk)
τῶν τοῦ τοῖς τῷ ἡ ὁ τὸ τῆς τὴν Ὁ|ὁ, ἡ, τό|der, die, das
προφητῶν|προφήτης, -ου m|Prophet
αὐτοῦ αὐτῷ|αὐτός, -ή, -ό|er, sie, es; selbst; derselbe
ἐν|ἐν|in, durch, bei (+ Dat)
γραφαῖς|γραφή, -ῆς f|Schrift
ἁγίαις ἁγίοις|ἅγιος, -α, -ον|heilig
περὶ|περί|über, für (+ Gen); um (+ Akk)
υἱοῦ|υἱός, -οῦ m|Sohn
ἐκ ἐξ|ἐκ|aus, von (+ Gen)
σπέρματος|σπέρμα, -ατος n|Same, Nachkommenschaft
κατὰ κατ’|κατά|gemäss (+ Akk); gegen (+ Gen)
σάρκα|σάρξ, σαρκός f|Fleisch
δυνάμει δύναμις|δύναμις, -εως f|Kraft, Macht
πνεῦμα πνεύματί|πνεῦμα, -ατος n|Geist
ἀναστάσεως|ἀνάστασις, -εως f|Auferstehung
νεκρῶν|νεκρός, -ά, -όν|tot
κυρίου|κύριος, -ου m|Herr
ἡμῶν μου μού ἐμοῦ ἐμὲ|ἐγώ|ich
χάριν χάρις|χάρις, -ιτος f|Gnade; Dank
καὶ|καί|und, auch
πίστεως πίστις πίστιν|πίστις, -εως f|Glaube, Treue
πᾶσιν πάντων παντὶ|πᾶς, πᾶσα, πᾶν|jeder, ganz, alle
ἔθνεσιν|ἔθνος, -ους n|Volk; Pl Völker, Heiden
ὑπὲρ|ὑπέρ|für (+ Gen); über … hinaus (+ Akk)
ὀνόματος|ὄνομα, -ατος n|Name
ἐστε οὖσιν ἐστιν εἰμί|εἰμί|sein
ὑμεῖς ὑμῖν ὑμῶν ὑμᾶς|σύ|du
ἀγαπητοῖς|ἀγαπητός, -ή, -όν|geliebt
εἰρήνη|εἰρήνη, -ης f|Friede
ἀπὸ|ἀπό|von, von … her (+ Gen)
πατρὸς|πατήρ, πατρός m|Vater
Πρῶτον πρῶτον|πρῶτος, -η, -ον|erster; πρῶτον zuerst
μὲν|μέν|zwar (μέν … δέ einerseits … andererseits)
εὐχαριστῶ|εὐχαριστέω|danken
ὅτι|ὅτι|dass, weil
ὅλῳ|ὅλος, -η, -ον|ganz
κόσμῳ|κόσμος, -ου m|Welt
μάρτυς|μάρτυς, -υρος m|Zeuge
γάρ γὰρ|γάρ|denn, nämlich
ὡς|ὡς|wie, als
ποιοῦμαι|ποιέω|tun, machen
πάντοτε|πάντοτε|immer
ἐπὶ|ἐπί|auf, über, bei (+ Gen/Dat/Akk)
προσευχῶν|προσευχή, -ῆς f|Gebet
εἴ|εἰ|wenn, ob
ἤδη|ἤδη|schon
θελήματι|θέλημα, -ατος n|Wille
ἐλθεῖν|ἔρχομαι|kommen, gehen
πρὸς|πρός|zu, gegen, bei (+ Akk)
ἰδεῖν|ὁράω|sehen
ἵνα|ἵνα|damit, dass
τι τινὰ|τις, τι|jemand, etwas
τοῦτο|οὗτος, αὕτη, τοῦτο|dieser
δέ δὲ|δέ|aber, und
ἀλλήλοις|ἀλλήλων|einander
τε|τέ|und (τε … καί sowohl … als auch)
οὐ Οὐ|οὐ|nicht
θέλω|θέλω|wollen
ἀδελφοί|ἀδελφός, -οῦ m|Bruder
ἄχρι|ἄχρι|bis (+ Gen)
καρπὸν|καρπός, -οῦ m|Frucht
καθὼς|καθώς|wie
λοιποῖς|λοιπός, -ή, -όν|übrig
οὕτως|οὕτω(ς)|so
εὐαγγελίσασθαι|εὐαγγελίζω|(gute Botschaft) verkünden
σωτηρίαν|σωτηρία, -ας f|Rettung, Heil
πιστεύοντι|πιστεύω|glauben, vertrauen; anvertrauen
Ἰουδαίῳ|Ἰουδαῖος, -α, -ον|jüdisch, Jude
δικαιοσύνη|δικαιοσύνη, -ης f|Gerechtigkeit
γέγραπται|γράφω|schreiben
δίκαιος|δίκαιος, -α, -ον|gerecht
ζήσεται|ζάω|leben`,a={};t.split(`
`).forEach(o=>{let[c,h,r]=o.split("|");c.split(" ").forEach(b=>{a[b.normalize("NFC")]={lemma:h,de:r,form:""}})});let i=[{title:"Absender und Gruss",txt:"@1 Παῦλος δοῦλος Χριστοῦ Ἰησοῦ, κλητὸς#1 ἀπόστολος, ἀφωρισμένος#2 εἰς εὐαγγέλιον θεοῦ @2 ὃ προεπηγγείλατο#3 διὰ τῶν προφητῶν αὐτοῦ ἐν γραφαῖς ἁγίαις @3 περὶ τοῦ υἱοῦ αὐτοῦ, τοῦ γενομένου#4 ἐκ σπέρματος Δαυὶδ κατὰ σάρκα, @4 τοῦ ὁρισθέντος#5 υἱοῦ θεοῦ ἐν δυνάμει κατὰ πνεῦμα ἁγιωσύνης#6 ἐξ ἀναστάσεως νεκρῶν, Ἰησοῦ Χριστοῦ τοῦ κυρίου ἡμῶν, @5 δι’ οὗ ἐλάβομεν#7 χάριν καὶ ἀποστολὴν#8 εἰς ὑπακοὴν#9 πίστεως ἐν πᾶσιν τοῖς ἔθνεσιν ὑπὲρ τοῦ ὀνόματος αὐτοῦ, @6 ἐν οἷς ἐστε καὶ ὑμεῖς κλητοὶ#1 Ἰησοῦ Χριστοῦ, @7 πᾶσιν τοῖς οὖσιν ἐν Ῥώμῃ ἀγαπητοῖς θεοῦ, κλητοῖς#1 ἁγίοις· χάρις ὑμῖν καὶ εἰρήνη ἀπὸ θεοῦ πατρὸς ἡμῶν καὶ κυρίου Ἰησοῦ Χριστοῦ."},{title:"Dank und Reisepläne",txt:"@8 Πρῶτον μὲν εὐχαριστῶ τῷ θεῷ μου διὰ Ἰησοῦ Χριστοῦ περὶ πάντων ὑμῶν, ὅτι ἡ πίστις ὑμῶν καταγγέλλεται#10 ἐν ὅλῳ τῷ κόσμῳ. @9 μάρτυς γάρ μού ἐστιν ὁ θεός, ᾧ λατρεύω#11 ἐν τῷ πνεύματί μου ἐν τῷ εὐαγγελίῳ τοῦ υἱοῦ αὐτοῦ, ὡς ἀδιαλείπτως#12 μνείαν#13 ὑμῶν ποιοῦμαι @10 πάντοτε ἐπὶ τῶν προσευχῶν μου, δεόμενος#14 εἴ πως#15 ἤδη ποτὲ#16 εὐοδωθήσομαι#17 ἐν τῷ θελήματι τοῦ θεοῦ ἐλθεῖν πρὸς ὑμᾶς. @11 ἐπιποθῶ#18 γὰρ ἰδεῖν ὑμᾶς, ἵνα τι μεταδῶ#19 χάρισμα#20 ὑμῖν πνευματικὸν#21 εἰς τὸ στηριχθῆναι#22 ὑμᾶς, @12 τοῦτο δέ ἐστιν συμπαρακληθῆναι#23 ἐν ὑμῖν διὰ τῆς ἐν ἀλλήλοις πίστεως ὑμῶν τε καὶ ἐμοῦ. @13 οὐ θέλω δὲ ὑμᾶς ἀγνοεῖν#24, ἀδελφοί, ὅτι πολλάκις#25 προεθέμην#26 ἐλθεῖν πρὸς ὑμᾶς, καὶ ἐκωλύθην#27 ἄχρι τοῦ δεῦρο#28, ἵνα τινὰ καρπὸν σχῶ#29 καὶ ἐν ὑμῖν καθὼς καὶ ἐν τοῖς λοιποῖς ἔθνεσιν. @14 Ἕλλησίν#30 τε καὶ βαρβάροις#31, σοφοῖς#32 τε καὶ ἀνοήτοις#33 ὀφειλέτης#34 εἰμί· @15 οὕτως τὸ κατ’ ἐμὲ πρόθυμον#35 καὶ ὑμῖν τοῖς ἐν Ῥώμῃ εὐαγγελίσασθαι."},{title:"Das Evangelium als Kraft Gottes",txt:"@16 Οὐ γὰρ ἐπαισχύνομαι#36 τὸ εὐαγγέλιον, δύναμις γὰρ θεοῦ ἐστιν εἰς σωτηρίαν παντὶ τῷ πιστεύοντι, Ἰουδαίῳ τε πρῶτον καὶ Ἕλληνι#30· @17 δικαιοσύνη γὰρ θεοῦ ἐν αὐτῷ ἀποκαλύπτεται#37 ἐκ πίστεως εἰς πίστιν, καθὼς γέγραπται· *Ὁ *δὲ *δίκαιος *ἐκ *πίστεως *ζήσεται. $"}].map((o,c)=>{let h=[],r="";o.txt.split(" ").forEach((m,s)=>{if(m[0]==="@"){r=m.slice(1);return}if(m==="$"){h.push({ref:"Hab 2,4",id:"ref"});return}let g=m[0]==="*",v=m.replace("*","").match(/^([^#]+?)(?:#(\d+))?([,.·;]?)$/),_=v[1].replace(/[,.·;]$/,"").normalize("NFC"),w=v[2]?+v[2]:0;h.push({v:r,t:v[1]+v[3],bare:_,q:g,n:w,id:c+"-"+s,g:w?e[w-1]:a[_]}),r=""});let b={};return{title:o.title,words:h,gl:h.filter(m=>m.n&&!b[m.n]&&(b[m.n]=1)).map(m=>m.g)}});class d extends n{constructor(c){super(c);let h=c.start??"wort",r=i[0].words.find(b=>b.n===2);this.state={word:h==="wort"?r:null,panel:h==="zitat"?"q":h==="anzeige"?"aa":"",saved:{},mode:"tap",px:23,night:null}}renderVals(){let c=this.state,h=g=>this.setState(g),r=c.night??(this.props.night===!0||this.props.night==="true"),b=this.props.start==="zitat"?i.slice(2):i,m=g=>"seg"+(g?" sel":""),s=c.word;return{rootClass:"rl"+(r?" night":""),size:c.px+"px",sections:b.map(g=>({title:g.title,list:c.mode==="list"?g.gl:null,words:g.words.map(v=>v.ref?{ref:v.ref,pick:()=>h({panel:"q",word:null})}:{v:v.v,t:v.t,cls:"w"+(v.n&&c.mode==="tap"?" rare":"")+(v.q?" q":"")+(s&&s.id===v.id?" on":""),pick:_=>{let w=_&&_.currentTarget;h({word:v,panel:""}),w&&setTimeout(()=>w.scrollIntoView({block:"nearest"}),60)}})})),word:s?{lemma:s.g.lemma,de:s.g.de,t:s.bare,long:s.g.form,more:s.n===9}:null,saveLabel:s&&c.saved[s.g.lemma]?"Gemerkt":"Merken",save:()=>h({saved:{...c.saved,[s.g.lemma]:!c.saved[s.g.lemma]}}),quote:c.panel==="q",aa:c.panel==="aa",close:()=>h({word:null,panel:""}),toggleAa:()=>h({panel:c.panel==="aa"?"":"aa",word:null}),modes:[["tap","Antippen"],["list","Unter Text"],["off","Aus"]].map(([g,v])=>({label:v,on:c.mode===g,cls:m(c.mode===g),pick:()=>h({mode:g})})),themes:[[!1,"Hell"],[!0,"Nacht"]].map(([g,v])=>({label:v,on:r===g,cls:m(r===g),pick:()=>h({night:g})})),smaller:()=>h({px:Math.max(19,c.px-2)}),larger:()=>h({px:Math.min(31,c.px+2)})}}}return d}};J.Inhalt={css:`
body{margin:0}
a{color:#6a1b4d;text-decoration:none}a:hover{color:#4a1236}
button{font:inherit;color:inherit;background:none;border:0;padding:0;cursor:pointer}
button:focus-visible,a:focus-visible{outline:2px solid #6a1b4d;outline-offset:2px}
.seg{flex:1;min-height:44px;border-radius:8px;font-weight:600}
.ch{height:44px;border-radius:10px;font-size:17px;font-weight:600;background:#f7f5f8}
.sel{background:#6a1b4d;color:#fff}
`,html:`
<div style="width: 100%; height: 100vh; height: 100dvh; box-sizing: border-box; display: flex; flex-direction: column; background: #ffffff; color: #1c1a22; font-family: Commissioner, system-ui, sans-serif; font-size: 16px; line-height: 1.4; overflow: hidden">
  <div style="flex: none; padding: calc(20px + env(safe-area-inset-top)) 24px 16px; display: flex; flex-direction: column; gap: 16px">
    <h1 style="margin: 0; font-size: 28px; line-height: 1.2; font-weight: 700">Der Römerbrief</h1>
    <div style="display: flex; gap: 4px; padding: 4px; border-radius: 12px; border: 1px solid #e3dfe6">
      <sc-for list="{{tabs}}" as="t" hint-placeholder-count="2"><button type="button" class="{{t.cls}}" aria-pressed="{{t.on}}" onClick="{{t.pick}}">{{t.label}}</button></sc-for>
    </div>
    <div style="display: grid; grid-template-columns: repeat(8, minmax(0, 1fr)); gap: 6px">
      <sc-for list="{{chapters}}" as="c" hint-placeholder-count="16"><button type="button" class="{{c.cls}}" aria-label="{{c.aria}}" aria-pressed="{{c.on}}" onClick="{{c.pick}}">{{c.n}}</button></sc-for>
    </div>
  </div>
  <div style="flex: 1; min-height: 0; overflow-y: auto; padding: 4px 24px 24px">
    <h2 style="margin: 0 0 4px; font-size: 16px; font-weight: 700; color: #6a1b4d">{{heading}}</h2>
    <sc-for list="{{rows}}" as="r" hint-placeholder-count="4">
      <a href="{{r.href}}" style="display: flex; align-items: baseline; gap: 14px; padding: 15px 0; border-bottom: 1px solid #e3dfe6; color: #1c1a22">
        <span style="flex: none; width: 66px; font-weight: 600; color: #625d6b">{{r.ref}}</span>
        <span style="flex: 1; font-size: 17px; font-weight: 500">{{r.label}}</span>
      </a>
    </sc-for>
    <sc-if value="{{empty}}" hint-placeholder-val="{{ false }}"><p style="margin: 12px 0; font-size: 17px; color: #625d6b">In diesem Kapitel steht kein wörtliches Zitat.</p></sc-if>
    <sc-if value="{{isQuotes}}" hint-placeholder-val="{{ false }}"><p style="margin: 16px 0 0; font-size: 14px; color: #625d6b">Zählung der Psalmen und Kapitel nach dem hebräischen Text.</p></sc-if>
    <p style="margin: 24px 0 0; font-size: 14px; color: #625d6b">Lesbar ist zurzeit 1,1–17. <a href="lizenzen.html" style="text-decoration: underline">Quellen und Lizenzen</a></p>
  </div>
  <nav style="flex: none; display: flex; border-top: 1px solid #e3dfe6; padding: 4px 16px calc(4px + env(safe-area-inset-bottom)); font-size: 14px; font-weight: 500">
    <a href="#" style="flex: 1; min-height: 48px; display: flex; align-items: center; justify-content: center; color: #625d6b">Lesen</a>
    <a href="#inhalt" aria-current="page" style="flex: 1; min-height: 48px; display: flex; align-items: center; justify-content: center; font-weight: 700">Inhalt</a>
    <a href="#woerter" style="flex: 1; min-height: 48px; display: flex; align-items: center; justify-content: center; color: #625d6b">Wörter</a>
  </nav>
</div>
`,make:n=>{let e=`1,1 Absender und Gruss
1,8 Dank und Reisepläne
1,16 Das Evangelium als Kraft Gottes
1,18 Gottes Zorn über die Gottlosigkeit
2,1 Gottes gerechtes Gericht
2,17 Die Juden und das Gesetz
3,1 Gottes Treue
3,9 Keiner ist gerecht
3,21 Gerechtigkeit durch Glauben
4,1 Abraham, Vater der Glaubenden
5,1 Friede mit Gott
5,12 Adam und Christus
6,1 Mit Christus gestorben und lebendig
6,15 Im Dienst der Gerechtigkeit
7,1 Frei vom Gesetz
7,7 Das Gesetz und die Sünde
8,1 Leben im Geist
8,18 Die Hoffnung der Schöpfung
8,31 Gottes Liebe in Christus
9,1 Paulus und sein Volk Israel
9,6 Gottes freie Erwählung
9,30 Israel und die Gerechtigkeit aus Glauben
10,1 Eifer ohne Erkenntnis
10,5 Das Wort des Glaubens
11,1 Der Rest Israels
11,11 Das Bild vom Ölbaum
11,25 Die Rettung ganz Israels
11,33 Lobpreis der Weisheit Gottes
12,1 Leben als Gottesdienst
12,3 Ein Leib, viele Gaben
12,9 Weisungen für das Zusammenleben
13,1 Das Verhältnis zur staatlichen Gewalt
13,8 Die Liebe als Erfüllung des Gesetzes
13,11 Der nahende Tag
14,1 Starke und Schwache in der Gemeinde
14,13 Kein Anstoss für die Geschwister
15,1 Einander annehmen
15,14 Der Auftrag des Paulus
15,22 Reisepläne
16,1 Empfehlung der Phöbe und Grüsse
16,17 Warnung vor Spaltungen
16,21 Grüsse der Mitarbeiter`,t=`1,17 Hab 2,4
2,24 Jes 52,5 (LXX)
3,4 Ps 51,6
3,10–12 Ps 14,1–3; 53,2–4
3,13 Ps 5,10; 140,4
3,14 Ps 10,7
3,15–17 Jes 59,7–8
3,18 Ps 36,2
4,3 Gen 15,6
4,7–8 Ps 32,1–2
4,9 Gen 15,6
4,17 Gen 17,5
4,18 Gen 17,5; 15,5
4,22 Gen 15,6
7,7 Ex 20,17; Dtn 5,21
8,36 Ps 44,23
9,7 Gen 21,12
9,9 Gen 18,10.14
9,12 Gen 25,23
9,13 Mal 1,2–3
9,15 Ex 33,19
9,17 Ex 9,16
9,25 Hos 2,25
9,26 Hos 2,1
9,27–28 Jes 10,22–23
9,29 Jes 1,9
9,33 Jes 28,16; 8,14
10,5 Lev 18,5
10,6–8 Dtn 30,12–14
10,11 Jes 28,16
10,13 Joel 3,5
10,15 Jes 52,7
10,16 Jes 53,1
10,18 Ps 19,5
10,19 Dtn 32,21
10,20 Jes 65,1
10,21 Jes 65,2
11,3 1 Kön 19,10.14
11,4 1 Kön 19,18
11,8 Dtn 29,3; Jes 29,10
11,9–10 Ps 69,23–24
11,26–27 Jes 59,20–21; 27,9
11,34 Jes 40,13
11,35 Hiob 41,3
12,19 Dtn 32,35
12,20 Spr 25,21–22
13,9 Ex 20,13–17; Dtn 5,17–21; Lev 19,18
14,11 Jes 49,18; 45,23
15,3 Ps 69,10
15,9 Ps 18,50
15,10 Dtn 32,43
15,11 Ps 117,1
15,12 Jes 11,10
15,21 Jes 52,15`,a=d=>d.split(`
`).map(o=>{let c=o.indexOf(" ");return{ref:o.slice(0,c),label:o.slice(c+1),ch:parseInt(o,10)}}),l={a:a(e),z:a(t)};class i extends n{state={tab:"a",ch:1};renderVals(){let{tab:o,ch:c}=this.state,h=l[o].filter(r=>r.ch===c).map(r=>({...r,href:r.ref==="1,16"||r.ref==="1,17"?"#zitat":c===1&&r.ref!=="1,18"?"#":"#inhalt"}));return{rows:h,empty:h.length===0,isQuotes:o==="z"&&h.length>0,heading:"Kapitel "+c,tabs:[["a","Abschnitte"],["z","AT-Zitate"]].map(([r,b])=>({label:b,on:o===r,cls:"seg"+(o===r?" sel":""),pick:()=>this.setState({tab:r})})),chapters:Array.from({length:16},(r,b)=>({n:String(b+1),aria:"Kapitel "+(b+1),on:c===b+1,cls:"ch"+(c===b+1?" sel":""),pick:()=>this.setState({ch:b+1})}))}}}return i}};J.Woerter={css:`
body{margin:0}
a{color:#6a1b4d;text-decoration:none}a:hover{color:#4a1236}
button{font:inherit;color:inherit;background:none;border:0;padding:0;cursor:pointer}
button:focus-visible,a:focus-visible{outline:2px solid #6a1b4d;outline-offset:2px}
`,html:`
<div style="width: 100%; height: 100vh; height: 100dvh; box-sizing: border-box; display: flex; flex-direction: column; background: #ffffff; color: #1c1a22; font-family: Commissioner, system-ui, sans-serif; font-size: 16px; line-height: 1.4; overflow: hidden">
  <div style="flex: 1; min-height: 0; padding: calc(20px + env(safe-area-inset-top)) 24px 20px; display: flex; flex-direction: column; gap: 18px">
    <div>
      <h1 style="margin: 0; font-size: 28px; line-height: 1.2; font-weight: 700">Wörter zu 1,1–7</h1>
      <div style="margin-top: 6px; color: #625d6b">{{status}}</div>
    </div>
    <div aria-hidden="true" style="display: flex; gap: 4px">
      <sc-for list="{{dots}}" as="d" hint-placeholder-count="9"><div style="flex: 1; height: 6px; border-radius: 3px; background: {{d.c}}"></div></sc-for>
    </div>

    <sc-if value="{{card}}" hint-placeholder-val="{{ true }}">
      <button type="button" onClick="{{flip}}" style="flex: 1; min-height: 0; border-radius: 24px; background: #6a1b4d; color: #ffffff; padding: 28px 24px; display: flex; flex-direction: column; align-items: center; justify-content: center; gap: 18px; text-align: center">
        <span lang="grc" style="font-family: 'Gentium Plus', serif; font-size: 40px; line-height: 1.2">{{card.t}}</span>
        <span lang="grc" style="font-family: 'Gentium Plus', serif; font-size: 20px; line-height: 1.5; color: #f3d9e7">{{card.ctx}}</span>
        <sc-if value="{{open}}" hint-placeholder-val="{{ true }}">
          <span style="display: flex; flex-direction: column; gap: 6px; border-top: 1px solid #a56a8c; padding-top: 20px; width: 100%">
            <span style="font-size: 24px; line-height: 1.25; font-weight: 700">{{card.de}}</span>
            <span lang="grc" style="font-family: 'Gentium Plus', serif; font-size: 20px">{{card.lemma}}</span>
            <span style="font-size: 15px; color: #f3d9e7">{{card.form}}</span>
          </span>
        </sc-if>
        <sc-if value="{{closed}}" hint-placeholder-val="{{ false }}"><span style="font-size: 15px; font-weight: 500">Antippen zum Aufdecken</span></sc-if>
      </button>
      <div style="flex: none; display: flex; gap: 10px">
        <button type="button" onClick="{{again}}" style="flex: 1; min-height: 52px; border-radius: 14px; background: #f6e4ee; color: #6a1b4d; font-weight: 600">Nochmals</button>
        <button type="button" onClick="{{know}}" style="flex: 1; min-height: 52px; border-radius: 14px; background: #1c1a22; color: #ffffff; font-weight: 600">Kann ich</button>
      </div>
    </sc-if>

    <sc-if value="{{done}}" hint-placeholder-val="{{ false }}">
      <div style="flex: 1; display: flex; flex-direction: column; justify-content: center; gap: 14px">
        <div style="font-size: 26px; line-height: 1.25; font-weight: 700">Alle 9 Wörter sitzen.</div>
        <div style="font-size: 17px">Jetzt liest sich der Abschnitt ohne Nachschlagen.</div>
        <a href="#" style="min-height: 52px; border-radius: 14px; background: #6a1b4d; color: #ffffff; font-weight: 600; display: flex; align-items: center; justify-content: center">1,1–7 lesen</a>
        <button type="button" onClick="{{restart}}" style="min-height: 52px; border-radius: 14px; background: #f6e4ee; color: #6a1b4d; font-weight: 600">Von vorn</button>
      </div>
    </sc-if>
  </div>
  <nav style="flex: none; display: flex; border-top: 1px solid #e3dfe6; padding: 4px 16px calc(4px + env(safe-area-inset-bottom)); font-size: 14px; font-weight: 500">
    <a href="#" style="flex: 1; min-height: 48px; display: flex; align-items: center; justify-content: center; color: #625d6b">Lesen</a>
    <a href="#inhalt" style="flex: 1; min-height: 48px; display: flex; align-items: center; justify-content: center; color: #625d6b">Inhalt</a>
    <a href="#woerter" aria-current="page" style="flex: 1; min-height: 48px; display: flex; align-items: center; justify-content: center; font-weight: 700">Wörter</a>
  </nav>
</div>
`,make:n=>{let e=`ἀφωρισμένος|ἀφωρισμένος εἰς εὐαγγέλιον θεοῦ|aussondern, absondern|ἀφορίζω|Perf Pass Ptz Nom Sg m
κλητός|κλητὸς ἀπόστολος|berufen|κλητός, -ή, -όν|
προεπηγγείλατο|ὃ προεπηγγείλατο διὰ τῶν προφητῶν|im Voraus verheissen|προεπαγγέλλομαι|Aor Med Ind 3Sg
γενομένου|τοῦ γενομένου ἐκ σπέρματος Δαυὶδ|werden, geschehen, sein|γίνομαι|Aor Med Ptz Gen Sg m
ὁρισθέντος|τοῦ ὁρισθέντος υἱοῦ θεοῦ|bestimmen, einsetzen|ὁρίζω|Aor Pass Ptz Gen Sg m
ἁγιωσύνης|κατὰ πνεῦμα ἁγιωσύνης|Heiligkeit|ἁγιωσύνη, -ης f|
ἐλάβομεν|δι’ οὗ ἐλάβομεν χάριν|nehmen, empfangen|λαμβάνω|Aor Akt Ind 1Pl
ἀποστολήν|χάριν καὶ ἀποστολὴν|Apostelamt, Sendung|ἀποστολή, -ῆς f|
ὑπακοήν|εἰς ὑπακοὴν πίστεως|Gehorsam|ὑπακοή, -ῆς f|`.split(`
`).map(l=>{let[i,d,o,c,h]=l.split("|");return{t:i,ctx:d,de:o,lemma:c,form:h}}),t=e.map((l,i)=>i);class a extends n{state={queue:t,open:!0};renderVals(){let{queue:i,open:d}=this.state,o=e.length-i.length;return{card:i.length?e[i[0]]:null,done:i.length===0,open:d,closed:!d,status:o+" von "+e.length+" gekonnt",dots:e.map((c,h)=>({c:h<o?"#6a1b4d":"#e3dfe6"})),flip:()=>this.setState({open:!d}),know:()=>this.setState({queue:i.slice(1),open:!1}),again:()=>this.setState({queue:[...i.slice(1),i[0]],open:!1}),restart:()=>this.setState({queue:t,open:!1})}}}return a}};J.Wort={css:`
body{margin:0}
a{color:#6a1b4d;text-decoration:none}a:hover{color:#4a1236}
a:focus-visible{outline:2px solid #6a1b4d;outline-offset:2px}
b{font-weight:400;background:#f6e4ee;color:#6a1b4d;border-radius:4px;padding:0 3px}
`,html:`
<div style="width: 100%; height: 100vh; height: 100dvh; box-sizing: border-box; display: flex; flex-direction: column; background: #ffffff; color: #1c1a22; font-family: Commissioner, system-ui, sans-serif; font-size: 16px; line-height: 1.4; overflow: hidden">
  <div style="flex: none; background: #6a1b4d; color: #ffffff; padding: calc(8px + env(safe-area-inset-top)) 24px 22px">
    <a href="#" style="display: inline-flex; align-items: center; gap: 8px; min-height: 44px; color: #ffffff; font-weight: 600">
      <svg width="10" height="16" viewBox="0 0 10 16" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M8 2L2 8l6 6"></path></svg>
      Römer 1,5
    </a>
    <h1 lang="grc" style="margin: 8px 0 0; font-family: 'Gentium Plus', serif; font-weight: 400; font-size: 42px; line-height: 1.2">ὑπακοή, -ῆς f</h1>
    <div style="font-size: 22px; font-weight: 600; margin-top: 4px">Gehorsam</div>
  </div>
  <div style="flex: 1; min-height: 0; overflow-y: auto; padding: 20px 24px 28px">
    <h2 style="margin: 0 0 4px; font-size: 16px; font-weight: 700; color: #6a1b4d">6 Stellen im Römerbrief</h2>
    <div lang="grc" style="font-family: 'Gentium Plus', serif; font-size: 20px; line-height: 1.5">
      <a href="#" style="display: flex; gap: 12px; padding: 11px 0; border-bottom: 1px solid #e3dfe6; color: #1c1a22"><span style="flex: none; width: 50px; font-family: Commissioner, sans-serif; font-size: 15px; line-height: 30px; font-weight: 600; color: #625d6b">1,5</span><span>εἰς <b>ὑπακοὴν</b> πίστεως</span></a>
      <div style="display: flex; gap: 12px; padding: 11px 0; border-bottom: 1px solid #e3dfe6"><span style="flex: none; width: 50px; font-family: Commissioner, sans-serif; font-size: 15px; line-height: 30px; font-weight: 600; color: #625d6b">5,19</span><span>διὰ τῆς <b>ὑπακοῆς</b> τοῦ ἑνὸς</span></div>
      <div style="display: flex; gap: 12px; padding: 11px 0; border-bottom: 1px solid #e3dfe6"><span style="flex: none; width: 50px; font-family: Commissioner, sans-serif; font-size: 15px; line-height: 30px; font-weight: 600; color: #625d6b">6,16</span><span>δούλους εἰς <b>ὑπακοήν</b> … ἢ <b>ὑπακοῆς</b> εἰς δικαιοσύνην</span></div>
      <div style="display: flex; gap: 12px; padding: 11px 0; border-bottom: 1px solid #e3dfe6"><span style="flex: none; width: 50px; font-family: Commissioner, sans-serif; font-size: 15px; line-height: 30px; font-weight: 600; color: #625d6b">15,18</span><span>εἰς <b>ὑπακοὴν</b> ἐθνῶν</span></div>
      <div style="display: flex; gap: 12px; padding: 11px 0"><span style="flex: none; width: 50px; font-family: Commissioner, sans-serif; font-size: 15px; line-height: 30px; font-weight: 600; color: #625d6b">16,19</span><span>ἡ γὰρ ὑμῶν <b>ὑπακοὴ</b></span></div>
    </div>
    <h2 style="margin: 20px 0 8px; font-size: 16px; font-weight: 700; color: #6a1b4d">Verwandte Wörter</h2>
    <div style="display: grid; grid-template-columns: 110px minmax(0, 1fr); gap: 8px 12px; align-items: baseline">
      <span lang="grc" style="font-family: 'Gentium Plus', serif; font-size: 20px">ὑπακούω</span><span>gehorchen</span>
      <span lang="grc" style="font-family: 'Gentium Plus', serif; font-size: 20px">παρακοή</span><span>Ungehorsam</span>
      <span lang="grc" style="font-family: 'Gentium Plus', serif; font-size: 20px">ἀκοή</span><span>Gehörtes, Botschaft, Predigt</span>
      <span lang="grc" style="font-family: 'Gentium Plus', serif; font-size: 20px">ἀκούω</span><span>hören</span>
    </div>
  </div>
</div>
`,make:n=>{class e extends n{renderVals(){return{}}}return e}};J.Desktop={css:`
body{margin:0}
.dk{--bg:#fff;--ink:#1c1a22;--mut:#625d6b;--line:#e3dfe6;--acc:#6a1b4d;--tint:#f6e4ee;--panel:#f7f5f8;--on:#fff;--side:#6a1b4d;--sideon:#fff;--sidemut:#f0d3e2;--sidesel:#87386a}
.dk.night{--bg:#17131a;--ink:#eee8ef;--mut:#b0a6b4;--line:#3a323f;--acc:#f2a9d0;--tint:#4a2039;--panel:#1e1922;--on:#2a0e1f;--side:#2a1322;--sideon:#f7e9f1;--sidemut:#d3b0c3;--sidesel:#552842}
.dk button,.dk input{font:inherit;color:inherit}
.dk button{background:none;border:0;padding:0;cursor:pointer;text-align:inherit}
.dk button:focus-visible,.dk input:focus-visible{outline:2px solid var(--acc);outline-offset:2px}
.dk aside button:focus-visible{outline-color:var(--sideon)}
.dk .sc{scrollbar-width:thin;scrollbar-color:var(--line) transparent}.dk aside .sc{scrollbar-color:var(--sidesel) transparent}
.dk .w{margin:0 .25em 0 0;padding:2px 0 0;border-bottom:2px solid transparent;border-radius:3px 3px 0 0;line-height:1.3}
.dk .w:hover{background:var(--tint)}.dk .rare{border-bottom:2px dotted var(--acc)}.dk .q{font-weight:700}
.dk .on,.dk .on:hover{background:var(--acc);color:var(--on);border-bottom-color:var(--acc)}
.dk .seg{flex:1;min-height:40px;padding:0 10px;border-radius:8px;font-weight:600;text-align:center;white-space:nowrap}
.dk .sel{background:var(--acc);color:var(--on)}
.dk .row{display:flex;gap:12px;width:100%;box-sizing:border-box;padding:9px 12px;border-radius:8px;align-items:baseline}
.dk aside .row:hover,.dk aside .cur{background:var(--sidesel)}.dk section .row:hover{background:var(--tint)}.dk section .cur{background:var(--tint)}
@media(max-width:1000px){.dk{height:auto!important;flex-wrap:wrap;overflow:visible!important}.dk aside,.dk main,.dk section{width:100%!important;flex:1 1 100%!important}.dk aside .sc{max-height:240px}}
`,html:`
<div class="{{rootClass}}" onKeyDown="{{keys}}" style="position: relative; height: 100vh; min-height: 640px; display: flex; background: var(--bg); color: var(--ink); font-family: Commissioner, system-ui, sans-serif; font-size: 16px; line-height: 1.4; overflow: hidden">

  <aside style="flex: none; width: 300px; box-sizing: border-box; background: var(--side); color: var(--sideon); display: flex; flex-direction: column; padding: 28px 16px 16px">
    <h1 style="margin: 0 12px 20px; font-size: 25px; line-height: 1.2; font-weight: 700">Der Römerbrief</h1>
    <sc-if value="{{reading}}" hint-placeholder-val="{{ true }}">
      <div style="display: flex; gap: 4px; margin-bottom: 12px">
        <sc-for list="{{tabs}}" as="t" hint-placeholder-count="2"><button type="button" class="{{t.cls}}" aria-pressed="{{t.on}}" onClick="{{t.pick}}">{{t.label}}</button></sc-for>
      </div>
      <div class="sc" style="flex: 1; min-height: 0; overflow-y: auto">
        <sc-for list="{{toc}}" as="r" hint-placeholder-count="14"><button type="button" class="{{r.cls}}" onClick="{{r.pick}}"><span style="flex: none; width: {{r.w}}; font-size: 15px; font-weight: 600; color: var(--sidemut)">{{r.ref}}</span><span style="font-size: 15px">{{r.label}}</span></button></sc-for>
      </div>
    </sc-if>
    <sc-if value="{{training}}" hint-placeholder-val="{{ false }}">
      <div style="margin: 0 12px 10px; font-weight: 600">Was möchtest du üben?</div>
      <sc-for list="{{decks}}" as="d" hint-placeholder-count="4"><button type="button" class="{{d.cls}}" onClick="{{d.pick}}"><span style="flex: 1">{{d.label}}</span><span style="font-weight: 600; color: var(--sidemut)">{{d.count}}</span></button></sc-for>
    </sc-if>
  <div style="flex: none; margin-top: auto; padding: 14px 12px 0; font-size: 14px"><a href="lizenzen.html" style="color: var(--sideon)">Quellen und Lizenzen</a></div></aside>

  <div style="flex: 1; min-width: 0; display: flex; flex-direction: column">
    <header style="flex: none; position: relative; display: flex; flex-wrap: wrap; align-items: center; gap: 12px 20px; padding: 12px 28px; border-bottom: 1px solid var(--line)">
      <div style="display: flex; gap: 4px">
        <sc-for list="{{views}}" as="v" hint-placeholder-count="2"><button type="button" class="{{v.cls}}" style="padding: 0 18px" aria-pressed="{{v.on}}" onClick="{{v.pick}}">{{v.label}}</button></sc-for>
      </div>
      <div style="flex: 1 1 260px; max-width: 420px; margin-left: auto; position: relative">
        <input type="search" aria-label="Wort suchen" placeholder="Griechisch oder Deutsch suchen" value="{{query}}" onChange="{{search}}" onInput="{{search}}" style="width: 100%; box-sizing: border-box; height: 44px; padding: 0 16px; border-radius: 10px; border: 1px solid var(--line); background: var(--panel)">
        <sc-if value="{{hits}}" hint-placeholder-val="{{ false }}">
          <section style="position: absolute; z-index: 3; top: 50px; left: 0; right: 0; padding: 6px; border-radius: 12px; background: var(--bg); border: 1px solid var(--line); box-shadow: 0 12px 32px rgba(28,10,22,.18)">
            <sc-for list="{{hits}}" as="h" hint-placeholder-count="4"><button type="button" class="row" onClick="{{h.pick}}"><span lang="grc" style="flex: none; font-family: 'Gentium Plus', serif; font-size: 19px">{{h.lemma}}</span><span style="flex: 1; color: var(--mut)">{{h.de}}</span><span style="font-size: 14px; font-weight: 600">{{h.ref}}</span></button></sc-for>
            <sc-if value="{{noHits}}" hint-placeholder-val="{{ false }}"><div style="padding: 10px 12px; color: var(--mut)">Kein Wort in 1,1–17 gefunden.</div></sc-if>
          </section>
        </sc-if>
      </div>
      <button type="button" aria-label="Anzeige einstellen" aria-expanded="{{aa}}" onClick="{{toggleAa}}" style="width: 48px; height: 44px; font-size: 20px; font-weight: 600; text-align: center">Aa</button>
      <sc-if value="{{aa}}" hint-placeholder-val="{{ false }}">
        <div style="position: absolute; z-index: 2; top: 62px; right: 24px; width: 372px; box-sizing: border-box; padding: 20px; border-radius: 16px; background: var(--panel); border: 1px solid var(--line); box-shadow: 0 16px 40px rgba(28,10,22,.22); display: flex; flex-direction: column; gap: 18px">
          <div>
            <div style="font-weight: 600; margin-bottom: 8px">Worterklärungen</div>
            <div style="display: flex; gap: 4px; padding: 4px; border-radius: 12px; background: var(--bg); border: 1px solid var(--line)"><sc-for list="{{modes}}" as="m" hint-placeholder-count="3"><button type="button" class="{{m.cls}}" aria-pressed="{{m.on}}" onClick="{{m.pick}}">{{m.label}}</button></sc-for></div>
          </div>
          <div style="display: flex; align-items: center; justify-content: space-between">
            <div style="font-weight: 600">Schriftgrösse</div>
            <div style="display: flex; gap: 8px">
              <button type="button" aria-label="Kleiner" onClick="{{smaller}}" style="width: 56px; height: 44px; border-radius: 10px; background: var(--tint); color: var(--acc); font-size: 16px; font-weight: 600; text-align: center">A</button>
              <button type="button" aria-label="Grösser" onClick="{{larger}}" style="width: 56px; height: 44px; border-radius: 10px; background: var(--tint); color: var(--acc); font-size: 24px; font-weight: 600; text-align: center">A</button>
            </div>
          </div>
          <div style="display: flex; align-items: center; justify-content: space-between">
            <div style="font-weight: 600">Farben</div>
            <div style="width: 190px; display: flex; gap: 4px; padding: 4px; border-radius: 12px; background: var(--bg); border: 1px solid var(--line)"><sc-for list="{{themes}}" as="m" hint-placeholder-count="2"><button type="button" class="{{m.cls}}" aria-pressed="{{m.on}}" onClick="{{m.pick}}">{{m.label}}</button></sc-for></div>
          </div>
        </div>
      </sc-if>
    </header>

    <sc-if value="{{reading}}" hint-placeholder-val="{{ true }}">
      <div style="flex: 1; min-height: 0; display: flex; flex-wrap: inherit">
        <main class="sc" ref="{{mainRef}}" style="flex: 1; min-width: 0; box-sizing: border-box; overflow-y: auto; padding: 32px 40px 220px">
          <div style="max-width: 660px; margin: 0 auto">
            <sc-if value="{{note}}" hint-placeholder-val="{{ false }}"><div style="margin-bottom: 24px; padding: 12px 16px; border-radius: 10px; background: var(--tint)">{{note}}</div></sc-if>
            <sc-for list="{{sections}}" as="s" hint-placeholder-count="3">
              <div data-sec="{{s.i}}" style="margin-bottom: 36px; scroll-margin-top: 32px">
                <h2 style="margin: 0 0 10px; font-size: 18px; font-weight: 700; color: var(--acc)">{{s.title}}</h2>
                <div lang="grc" style="font-family: 'Gentium Plus', 'Times New Roman', serif; font-size: {{size}}; line-height: 1.7">
                  <sc-for list="{{s.words}}" as="w" hint-placeholder-count="20"><span style="white-space: nowrap"><sc-if value="{{w.v}}" hint-placeholder-val="{{ false }}"><span style="font-family: Commissioner, sans-serif; font-size: 14px; font-weight: 700; color: var(--mut); margin-right: 6px">{{w.v}}</span></sc-if><sc-if value="{{w.t}}" hint-placeholder-val="{{ true }}"><button type="button" class="{{w.cls}}" title="{{w.tip}}" data-w="{{w.id}}" onClick="{{w.pick}}">{{w.t}}</button></sc-if><sc-if value="{{w.ref}}" hint-placeholder-val="{{ false }}"><button type="button" onClick="{{w.pick}}" style="font-family: Commissioner, sans-serif; font-size: 15px; font-weight: 600; line-height: 1; color: var(--acc); background: var(--tint); padding: 8px 10px; border-radius: 8px; vertical-align: 3px">{{w.ref}}</button></sc-if></span></sc-for>
                </div>
              </div>
            </sc-for>
          </div>
        </main>

        <sc-if value="{{side}}" hint-placeholder-val="{{ true }}">
          <section class="sc" aria-label="Worterklärung" style="flex: none; width: 372px; box-sizing: border-box; overflow-y: auto; background: var(--panel); border-left: 1px solid var(--line); padding: 28px 16px 28px">
            <sc-if value="{{word}}" hint-placeholder-val="{{ true }}">
              <div style="padding: 0 12px 22px">
                <div lang="grc" style="font-family: 'Gentium Plus', serif; font-size: 34px; line-height: 1.2">{{word.lemma}}</div>
                <div style="font-size: 20px; line-height: 1.3; font-weight: 600; margin-top: 6px">{{word.de}}</div>
                <div style="color: var(--mut); margin-top: 10px"><span>Im Text: </span><span lang="grc" style="font-family: 'Gentium Plus', serif; font-size: 19px; color: var(--ink)">{{word.t}}</span> <span>{{word.long}}</span></div>
                <button type="button" onClick="{{save}}" style="margin-top: 16px; width: 100%; min-height: 46px; border-radius: 10px; background: var(--acc); color: var(--on); font-weight: 600; text-align: center">{{saveLabel}}</button>
                <h3 style="margin: 24px 0 4px; font-size: 16px; font-weight: 700; color: var(--acc)">{{word.occTitle}}</h3>
                <sc-for list="{{word.occ}}" as="o" hint-placeholder-count="3">
                  <div style="display: flex; gap: 10px; padding: 7px 0; border-bottom: 1px solid var(--line); align-items: baseline"><span style="flex: none; width: 48px; font-size: 14px; font-weight: 600; color: var(--mut)">{{o.ref}}</span><span lang="grc" style="font-family: 'Gentium Plus', serif; font-size: 18px">{{o.a}} <span style="background: var(--tint); color: var(--acc); border-radius: 4px; padding: 0 3px">{{o.hit}}</span> {{o.b}}</span></div>
                </sc-for>
              </div>
            </sc-if>
            <sc-if value="{{quote}}" hint-placeholder-val="{{ false }}">
              <div style="padding: 0 12px 26px">
                <div style="font-size: 26px; line-height: 1.2; font-weight: 700">Habakuk 2,4</div>
                <div style="color: var(--mut); margin-top: 4px">zitiert in Römer 1,17</div>
                <div lang="grc" style="font-family: 'Gentium Plus', serif; font-weight: 700; font-size: 23px; line-height: 1.45; margin: 16px 0">Ὁ δὲ δίκαιος ἐκ πίστεως ζήσεται.</div>
                <div>Paulus zitiert meist nach der Septuaginta, oft frei oder mit Abweichungen.</div>
              </div>
            </sc-if>
            <sc-if value="{{margin}}" hint-placeholder-val="{{ true }}">
              <h3 style="margin: 0 12px 6px; font-size: 16px; font-weight: 700; color: var(--acc)">{{marginTitle}}</h3>
              <sc-for list="{{margin}}" as="g" hint-placeholder-count="8"><button type="button" class="{{g.cls}}" style="display: block; padding: 7px 12px" onClick="{{g.pick}}"><span lang="grc" style="font-family: 'Gentium Plus', serif; font-size: 18px">{{g.lemma}}</span> <span style="font-size: 14px; color: var(--mut)">{{g.form}}</span> <span style="font-size: 15px">{{g.de}}</span></button></sc-for>
            </sc-if>
          </section>
        </sc-if>
      </div>
    </sc-if>

    <sc-if value="{{training}}" hint-placeholder-val="{{ false }}">
      <div style="flex: 1; min-height: 0; display: flex; flex-wrap: inherit">
        <main style="flex: 1; min-width: 0; box-sizing: border-box; padding: 32px 40px 40px; display: flex; flex-direction: column; gap: 18px">
          <div style="display: flex; align-items: baseline; justify-content: space-between; gap: 16px"><h2 style="margin: 0; font-size: 28px; line-height: 1.2; font-weight: 700">{{deckTitle}}</h2><div style="color: var(--mut)">{{status}}</div></div>
          <sc-if value="{{card}}" hint-placeholder-val="{{ true }}">
            <button type="button" onClick="{{flip}}" style="flex: 1; min-height: 380px; border-radius: 24px; background: var(--side); color: var(--sideon); padding: 32px; display: flex; flex-direction: column; align-items: center; justify-content: center; gap: 20px; text-align: center">
              <span lang="grc" style="font-family: 'Gentium Plus', serif; font-size: 60px; line-height: 1.15">{{card.t}}</span>
              <span lang="grc" style="font-family: 'Gentium Plus', serif; font-size: 24px; color: var(--sidemut)">{{card.ctx}}</span>
              <sc-if value="{{open}}" hint-placeholder-val="{{ true }}"><span style="display: flex; flex-direction: column; gap: 8px; border-top: 1px solid var(--sidemut); padding-top: 24px; min-width: 320px; max-width: 520px"><span style="font-size: 30px; line-height: 1.25; font-weight: 700">{{card.de}}</span><span lang="grc" style="font-family: 'Gentium Plus', serif; font-size: 24px">{{card.lemma}}</span><span style="color: var(--sidemut)">{{card.form}}</span></span></sc-if>
              <sc-if value="{{closed}}" hint-placeholder-val="{{ false }}"><span style="font-weight: 500">Klicken zum Aufdecken</span></sc-if>
            </button>
            <div style="flex: none; display: flex; gap: 12px">
              <button type="button" onClick="{{again}}" style="flex: 1; min-height: 52px; border-radius: 12px; background: var(--tint); color: var(--acc); font-weight: 600; text-align: center">Nochmals</button>
              <button type="button" onClick="{{know}}" style="flex: 1; min-height: 52px; border-radius: 12px; background: var(--ink); color: var(--bg); font-weight: 600; text-align: center">Kann ich</button>
            </div>
          </sc-if>
          <sc-if value="{{done}}" hint-placeholder-val="{{ false }}">
            <div style="margin: auto; max-width: 420px; display: flex; flex-direction: column; gap: 14px">
              <div style="font-size: 30px; line-height: 1.25; font-weight: 700">{{doneTitle}}</div>
              <div style="font-size: 18px">{{doneText}}</div>
              <button type="button" onClick="{{toRead}}" style="min-height: 52px; border-radius: 12px; background: var(--acc); color: var(--on); font-weight: 600; text-align: center">Zum Text</button>
              <sc-if value="{{canRestart}}" hint-placeholder-val="{{ true }}"><button type="button" onClick="{{restart}}" style="min-height: 52px; border-radius: 12px; background: var(--tint); color: var(--acc); font-weight: 600; text-align: center">Von vorn</button></sc-if>
            </div>
          </sc-if>
        </main>
        <section class="sc" aria-label="Wortliste" style="flex: none; width: 372px; box-sizing: border-box; overflow-y: auto; background: var(--panel); border-left: 1px solid var(--line); padding: 28px 28px">
          <h3 style="margin: 0 0 8px; font-size: 16px; font-weight: 700; color: var(--acc)">Wortliste</h3>
          <sc-for list="{{deckList}}" as="g" hint-placeholder-count="9">
            <div style="padding: 9px 0; border-bottom: 1px solid var(--line)"><div style="display: flex; justify-content: space-between; align-items: baseline; gap: 10px"><span lang="grc" style="font-family: 'Gentium Plus', serif; font-size: 20px">{{g.lemma}}</span><span style="font-size: 14px; font-weight: 600; color: var(--acc)">{{g.mark}}</span></div><sc-if value="{{g.de}}" hint-placeholder-val="{{ false }}"><div style="font-size: 15px; color: var(--mut)">{{g.de}}</div></sc-if></div>
          </sc-for>
        </section>
      </div>
    </sc-if>
  </div>
</div>
`,make:n=>{let e=`κλητός, -ή, -όν||berufen
ἀφορίζω|Perf Pass Ptz Nom Sg m|aussondern, absondern
προεπαγγέλλομαι|Aor Med Ind 3Sg|im Voraus verheissen
γίνομαι|Aor Med Ptz Gen Sg m|werden, geschehen, sein
ὁρίζω|Aor Pass Ptz Gen Sg m|bestimmen, einsetzen
ἁγιωσύνη, -ης f||Heiligkeit
λαμβάνω|Aor Akt Ind 1Pl|nehmen, empfangen
ἀποστολή, -ῆς f||Apostelamt, Sendung
ὑπακοή, -ῆς f||Gehorsam
καταγγέλλω|Präs Pass Ind 3Sg|verkündigen
λατρεύω|Präs Akt Ind 1Sg|(Gott) dienen, verehren
ἀδιαλείπτως|Adv|unablässig
μνεία, -ας f||Erinnerung (μ. ποιέομαι jds gedenken, jdn erwähnen)
δέομαι|Präs Med Ptz Nom Sg m|bitten
πώς|Adv|irgendwie (εἴ πως ob vielleicht)
ποτέ|Adv|einmal (ἤδη ποτέ endlich einmal)
εὐοδόομαι|Fut Pass Ind 1Sg|guten Weg haben, gelingen
ἐπιποθέω|Präs Akt Ind 1Sg|sich sehnen, sehnlich verlangen
μεταδίδωμι|Aor Akt Konj 1Sg|mitteilen, Anteil geben
χάρισμα, -ατος n||Gnadengabe
πνευματικός, -ή, -όν||geistlich, vom Geist gewirkt
στηρίζω|Aor Pass Inf|stärken, festigen
συμπαρακαλέομαι|Aor Pass Inf|miteinander ermutigt/getröstet werden
ἀγνοέω|Präs Akt Inf|nicht wissen, nicht kennen
πολλάκις|Adv|oft
προτίθεμαι|Aor Med Ind 1Sg|sich vornehmen
κωλύω|Aor Pass Ind 1Sg|hindern
δεῦρο|Adv|hierher (ἄχρι τοῦ δεῦρο bis jetzt)
ἔχω|Aor Akt Konj 1Sg|haben
Ἕλλην, -ηνος m||Grieche; (im Gegensatz zum Juden) Heide
βάρβαρος, -ον||Nichtgrieche, Barbar
σοφός, -ή, -όν||weise, gebildet
ἀνόητος, -ον||unverständig, ungebildet
ὀφειλέτης, -ου m||Schuldner, (zu etw.) verpflichtet
πρόθυμος, -ον||bereitwillig (τὸ κατ’ ἐμὲ πρόθυμον was mich betrifft, die Bereitschaft)
ἐπαισχύνομαι|Präs Med Ind 1Sg|sich schämen
ἀποκαλύπτω|Präs Pass Ind 3Sg|offenbaren, enthüllen`.split(`
`).map(U=>{let[f,u,x]=U.split("|");return{lemma:f,form:u,de:x}}),t=`Παῦλος|Παῦλος|Paulus
Δαυὶδ|Δαυίδ|David
Ῥώμῃ|Ῥώμη|Rom
δοῦλος|δοῦλος, -ου m|Sklave, Knecht
Χριστοῦ|Χριστός, -οῦ m|Christus, Gesalbter
Ἰησοῦ|Ἰησοῦς, -οῦ m|Jesus
ἀπόστολος|ἀπόστολος, -ου m|Apostel, Gesandter
εἰς|εἰς|in, zu (+ Akk)
εὐαγγέλιον εὐαγγελίῳ|εὐαγγέλιον, -ου n|Evangelium, gute Botschaft
θεοῦ θεῷ θεός|θεός, -οῦ m|Gott
ὃ οὗ οἷς ᾧ|ὅς, ἥ, ὅ|der, welcher (Relativpronomen)
διὰ δι’|διά|durch (+ Gen); wegen (+ Akk)
τῶν τοῦ τοῖς τῷ ἡ ὁ τὸ τῆς τὴν Ὁ|ὁ, ἡ, τό|der, die, das
προφητῶν|προφήτης, -ου m|Prophet
αὐτοῦ αὐτῷ|αὐτός, -ή, -ό|er, sie, es; selbst; derselbe
ἐν|ἐν|in, durch, bei (+ Dat)
γραφαῖς|γραφή, -ῆς f|Schrift
ἁγίαις ἁγίοις|ἅγιος, -α, -ον|heilig
περὶ|περί|über, für (+ Gen); um (+ Akk)
υἱοῦ|υἱός, -οῦ m|Sohn
ἐκ ἐξ|ἐκ|aus, von (+ Gen)
σπέρματος|σπέρμα, -ατος n|Same, Nachkommenschaft
κατὰ κατ’|κατά|gemäss (+ Akk); gegen (+ Gen)
σάρκα|σάρξ, σαρκός f|Fleisch
δυνάμει δύναμις|δύναμις, -εως f|Kraft, Macht
πνεῦμα πνεύματί|πνεῦμα, -ατος n|Geist
ἀναστάσεως|ἀνάστασις, -εως f|Auferstehung
νεκρῶν|νεκρός, -ά, -όν|tot
κυρίου|κύριος, -ου m|Herr
ἡμῶν μου μού ἐμοῦ ἐμὲ|ἐγώ|ich
χάριν χάρις|χάρις, -ιτος f|Gnade; Dank
καὶ|καί|und, auch
πίστεως πίστις πίστιν|πίστις, -εως f|Glaube, Treue
πᾶσιν πάντων παντὶ|πᾶς, πᾶσα, πᾶν|jeder, ganz, alle
ἔθνεσιν|ἔθνος, -ους n|Volk; Pl Völker, Heiden
ὑπὲρ|ὑπέρ|für (+ Gen); über … hinaus (+ Akk)
ὀνόματος|ὄνομα, -ατος n|Name
ἐστε οὖσιν ἐστιν εἰμί|εἰμί|sein
ὑμεῖς ὑμῖν ὑμῶν ὑμᾶς|σύ|du
ἀγαπητοῖς|ἀγαπητός, -ή, -όν|geliebt
εἰρήνη|εἰρήνη, -ης f|Friede
ἀπὸ|ἀπό|von, von … her (+ Gen)
πατρὸς|πατήρ, πατρός m|Vater
Πρῶτον πρῶτον|πρῶτος, -η, -ον|erster; πρῶτον zuerst
μὲν|μέν|zwar (μέν … δέ einerseits … andererseits)
εὐχαριστῶ|εὐχαριστέω|danken
ὅτι|ὅτι|dass, weil
ὅλῳ|ὅλος, -η, -ον|ganz
κόσμῳ|κόσμος, -ου m|Welt
μάρτυς|μάρτυς, -υρος m|Zeuge
γάρ γὰρ|γάρ|denn, nämlich
ὡς|ὡς|wie, als
ποιοῦμαι|ποιέω|tun, machen
πάντοτε|πάντοτε|immer
ἐπὶ|ἐπί|auf, über, bei (+ Gen/Dat/Akk)
προσευχῶν|προσευχή, -ῆς f|Gebet
εἴ|εἰ|wenn, ob
ἤδη|ἤδη|schon
θελήματι|θέλημα, -ατος n|Wille
ἐλθεῖν|ἔρχομαι|kommen, gehen
πρὸς|πρός|zu, gegen, bei (+ Akk)
ἰδεῖν|ὁράω|sehen
ἵνα|ἵνα|damit, dass
τι τινὰ|τις, τι|jemand, etwas
τοῦτο|οὗτος, αὕτη, τοῦτο|dieser
δέ δὲ|δέ|aber, und
ἀλλήλοις|ἀλλήλων|einander
τε|τέ|und (τε … καί sowohl … als auch)
οὐ Οὐ|οὐ|nicht
θέλω|θέλω|wollen
ἀδελφοί|ἀδελφός, -οῦ m|Bruder
ἄχρι|ἄχρι|bis (+ Gen)
καρπὸν|καρπός, -οῦ m|Frucht
καθὼς|καθώς|wie
λοιποῖς|λοιπός, -ή, -όν|übrig
οὕτως|οὕτω(ς)|so
εὐαγγελίσασθαι|εὐαγγελίζω|(gute Botschaft) verkünden
σωτηρίαν|σωτηρία, -ας f|Rettung, Heil
πιστεύοντι|πιστεύω|glauben, vertrauen; anvertrauen
Ἰουδαίῳ|Ἰουδαῖος, -α, -ον|jüdisch, Jude
δικαιοσύνη|δικαιοσύνη, -ης f|Gerechtigkeit
γέγραπται|γράφω|schreiben
δίκαιος|δίκαιος, -α, -ον|gerecht
ζήσεται|ζάω|leben`,a={};t.split(`
`).forEach(U=>{let[f,u,x]=U.split("|");f.split(" ").forEach(P=>{a[P.normalize("NFC")]={lemma:u,de:x,form:""}})});let i=[{title:"Absender und Gruss",txt:"@1 Παῦλος δοῦλος Χριστοῦ Ἰησοῦ, κλητὸς#1 ἀπόστολος, ἀφωρισμένος#2 εἰς εὐαγγέλιον θεοῦ @2 ὃ προεπηγγείλατο#3 διὰ τῶν προφητῶν αὐτοῦ ἐν γραφαῖς ἁγίαις @3 περὶ τοῦ υἱοῦ αὐτοῦ, τοῦ γενομένου#4 ἐκ σπέρματος Δαυὶδ κατὰ σάρκα, @4 τοῦ ὁρισθέντος#5 υἱοῦ θεοῦ ἐν δυνάμει κατὰ πνεῦμα ἁγιωσύνης#6 ἐξ ἀναστάσεως νεκρῶν, Ἰησοῦ Χριστοῦ τοῦ κυρίου ἡμῶν, @5 δι’ οὗ ἐλάβομεν#7 χάριν καὶ ἀποστολὴν#8 εἰς ὑπακοὴν#9 πίστεως ἐν πᾶσιν τοῖς ἔθνεσιν ὑπὲρ τοῦ ὀνόματος αὐτοῦ, @6 ἐν οἷς ἐστε καὶ ὑμεῖς κλητοὶ#1 Ἰησοῦ Χριστοῦ, @7 πᾶσιν τοῖς οὖσιν ἐν Ῥώμῃ ἀγαπητοῖς θεοῦ, κλητοῖς#1 ἁγίοις· χάρις ὑμῖν καὶ εἰρήνη ἀπὸ θεοῦ πατρὸς ἡμῶν καὶ κυρίου Ἰησοῦ Χριστοῦ."},{title:"Dank und Reisepläne",txt:"@8 Πρῶτον μὲν εὐχαριστῶ τῷ θεῷ μου διὰ Ἰησοῦ Χριστοῦ περὶ πάντων ὑμῶν, ὅτι ἡ πίστις ὑμῶν καταγγέλλεται#10 ἐν ὅλῳ τῷ κόσμῳ. @9 μάρτυς γάρ μού ἐστιν ὁ θεός, ᾧ λατρεύω#11 ἐν τῷ πνεύματί μου ἐν τῷ εὐαγγελίῳ τοῦ υἱοῦ αὐτοῦ, ὡς ἀδιαλείπτως#12 μνείαν#13 ὑμῶν ποιοῦμαι @10 πάντοτε ἐπὶ τῶν προσευχῶν μου, δεόμενος#14 εἴ πως#15 ἤδη ποτὲ#16 εὐοδωθήσομαι#17 ἐν τῷ θελήματι τοῦ θεοῦ ἐλθεῖν πρὸς ὑμᾶς. @11 ἐπιποθῶ#18 γὰρ ἰδεῖν ὑμᾶς, ἵνα τι μεταδῶ#19 χάρισμα#20 ὑμῖν πνευματικὸν#21 εἰς τὸ στηριχθῆναι#22 ὑμᾶς, @12 τοῦτο δέ ἐστιν συμπαρακληθῆναι#23 ἐν ὑμῖν διὰ τῆς ἐν ἀλλήλοις πίστεως ὑμῶν τε καὶ ἐμοῦ. @13 οὐ θέλω δὲ ὑμᾶς ἀγνοεῖν#24, ἀδελφοί, ὅτι πολλάκις#25 προεθέμην#26 ἐλθεῖν πρὸς ὑμᾶς, καὶ ἐκωλύθην#27 ἄχρι τοῦ δεῦρο#28, ἵνα τινὰ καρπὸν σχῶ#29 καὶ ἐν ὑμῖν καθὼς καὶ ἐν τοῖς λοιποῖς ἔθνεσιν. @14 Ἕλλησίν#30 τε καὶ βαρβάροις#31, σοφοῖς#32 τε καὶ ἀνοήτοις#33 ὀφειλέτης#34 εἰμί· @15 οὕτως τὸ κατ’ ἐμὲ πρόθυμον#35 καὶ ὑμῖν τοῖς ἐν Ῥώμῃ εὐαγγελίσασθαι."},{title:"Das Evangelium als Kraft Gottes",txt:"@16 Οὐ γὰρ ἐπαισχύνομαι#36 τὸ εὐαγγέλιον, δύναμις γὰρ θεοῦ ἐστιν εἰς σωτηρίαν παντὶ τῷ πιστεύοντι, Ἰουδαίῳ τε πρῶτον καὶ Ἕλληνι#30· @17 δικαιοσύνη γὰρ θεοῦ ἐν αὐτῷ ἀποκαλύπτεται#37 ἐκ πίστεως εἰς πίστιν, καθὼς γέγραπται· *Ὁ *δὲ *δίκαιος *ἐκ *πίστεως *ζήσεται. $"}].map((U,f)=>{let u=[],x="";U.txt.split(" ").forEach((y,S)=>{if(y[0]==="@"){x=y.slice(1);return}if(y==="$"){u.push({ref:"Hab 2,4",id:"ref"});return}let D=y[0]==="*",G=y.replace("*","").match(/^([^#]+?)(?:#(\d+))?([,.·;]?)$/),B=G[1].replace(/[,.·;]$/,"").normalize("NFC"),T=G[2]?+G[2]:0;u.push({v:x,t:G[1]+G[3],bare:B,q:D,n:T,id:f+"-"+S,g:T?e[T-1]:a[B]}),x=""});let P={};return{title:U.title,words:u,gl:u.filter(y=>y.n&&!P[y.n]&&(P[y.n]=1)).map(y=>y.g)}}),d=`1,1 Absender und Gruss
1,8 Dank und Reisepläne
1,16 Das Evangelium als Kraft Gottes
1,18 Gottes Zorn über die Gottlosigkeit
2,1 Gottes gerechtes Gericht
2,17 Die Juden und das Gesetz
3,1 Gottes Treue
3,9 Keiner ist gerecht
3,21 Gerechtigkeit durch Glauben
4,1 Abraham, Vater der Glaubenden
5,1 Friede mit Gott
5,12 Adam und Christus
6,1 Mit Christus gestorben und lebendig
6,15 Im Dienst der Gerechtigkeit
7,1 Frei vom Gesetz
7,7 Das Gesetz und die Sünde
8,1 Leben im Geist
8,18 Die Hoffnung der Schöpfung
8,31 Gottes Liebe in Christus
9,1 Paulus und sein Volk Israel
9,6 Gottes freie Erwählung
9,30 Israel und die Gerechtigkeit aus Glauben
10,1 Eifer ohne Erkenntnis
10,5 Das Wort des Glaubens
11,1 Der Rest Israels
11,11 Das Bild vom Ölbaum
11,25 Die Rettung ganz Israels
11,33 Lobpreis der Weisheit Gottes
12,1 Leben als Gottesdienst
12,3 Ein Leib, viele Gaben
12,9 Weisungen für das Zusammenleben
13,1 Das Verhältnis zur staatlichen Gewalt
13,8 Die Liebe als Erfüllung des Gesetzes
13,11 Der nahende Tag
14,1 Starke und Schwache in der Gemeinde
14,13 Kein Anstoss für die Geschwister
15,1 Einander annehmen
15,14 Der Auftrag des Paulus
15,22 Reisepläne
16,1 Empfehlung der Phöbe und Grüsse
16,17 Warnung vor Spaltungen
16,21 Grüsse der Mitarbeiter`,o=`1,17 Hab 2,4
2,24 Jes 52,5 (LXX)
3,4 Ps 51,6
3,10–12 Ps 14,1–3; 53,2–4
3,13 Ps 5,10; 140,4
3,14 Ps 10,7
3,15–17 Jes 59,7–8
3,18 Ps 36,2
4,3 Gen 15,6
4,7–8 Ps 32,1–2
4,9 Gen 15,6
4,17 Gen 17,5
4,18 Gen 17,5; 15,5
4,22 Gen 15,6
7,7 Ex 20,17; Dtn 5,21
8,36 Ps 44,23
9,7 Gen 21,12
9,9 Gen 18,10.14
9,12 Gen 25,23
9,13 Mal 1,2–3
9,15 Ex 33,19
9,17 Ex 9,16
9,25 Hos 2,25
9,26 Hos 2,1
9,27–28 Jes 10,22–23
9,29 Jes 1,9
9,33 Jes 28,16; 8,14
10,5 Lev 18,5
10,6–8 Dtn 30,12–14
10,11 Jes 28,16
10,13 Joel 3,5
10,15 Jes 52,7
10,16 Jes 53,1
10,18 Ps 19,5
10,19 Dtn 32,21
10,20 Jes 65,1
10,21 Jes 65,2
11,3 1 Kön 19,10.14
11,4 1 Kön 19,18
11,8 Dtn 29,3; Jes 29,10
11,9–10 Ps 69,23–24
11,26–27 Jes 59,20–21; 27,9
11,34 Jes 40,13
11,35 Hiob 41,3
12,19 Dtn 32,35
12,20 Spr 25,21–22
13,9 Ex 20,13–17; Dtn 5,17–21; Lev 19,18
14,11 Jes 49,18; 45,23
15,3 Ps 69,10
15,9 Ps 18,50
15,10 Dtn 32,43
15,11 Ps 117,1
15,12 Jes 11,10
15,21 Jes 52,15`,c=U=>U.split(`
`).map(f=>{let u=f.indexOf(" ");return{ref:f.slice(0,u),label:f.slice(u+1),ch:parseInt(f,10)}}),h={a:c(d),z:c(o)},r=["1,1–7","1,8–15","1,16–17"],b={"1,1":0,"1,8":1,"1,16":2},m=[];i.forEach((U,f)=>{let u="";U.words.forEach((x,P)=>{x.v&&(u=x.v),x.cv="1,"+u,x.si=f,x.i=P,x.ref||m.push(x)})});let s=(U,f,u)=>i[U.si].words.slice(Math.max(0,U.i+f),Math.max(0,U.i+u)).filter(x=>x.t).map(x=>x.t).join(" "),g=U=>m.find(f=>f.g===U),v=i.map(U=>U.gl.map(g)),_={"ὑπακοή, -ῆς f":[["1,5","εἰς","ὑπακοὴν","πίστεως"],["5,19","διὰ τῆς","ὑπακοῆς","τοῦ ἑνὸς"],["6,16","δούλους εἰς","ὑπακοήν",""],["6,16","ἢ","ὑπακοῆς","εἰς δικαιοσύνην"],["15,18","εἰς","ὑπακοὴν","ἐθνῶν"],["16,19","ἡ γὰρ ὑμῶν","ὑπακοὴ",""]].map(([U,f,u,x])=>({ref:U,a:f,hit:u,b:x}))},w=U=>U.normalize("NFD").replace(/[\u0300-\u036f]/g,"").toLowerCase().replace(/ς/g,"σ"),k=[];{let U=new Set;m.forEach(f=>{U.has(f.g.lemma)||(U.add(f.g.lemma),k.push(f))})}let F="Dieser Prototyp enthält den Text von 1,1–17. Weitere Abschnitte folgen in der fertigen App.";class C extends n{constructor(f){super(f);let u=f.start??"wort";this.state={view:u==="ueben"?"u":"l",word:u==="wort"?m.find(x=>x.n===9):u==="anzeige"?m.find(x=>x.n===2):null,quote:u==="zitat",aa:u==="anzeige",tab:u==="zitat"?"z":"a",sec:u==="zitat"?2:0,saved:[],mode:"rand",px:27,night:null,query:"",note:"",deck:0,queue:v[0],open:!0}}componentDidMount(){if(this.props.start!=="zitat")return;let f=()=>{let u=this.mainEl,x=u&&u.querySelector('[data-sec="2"]');x&&(u.scrollTop=x.getBoundingClientRect().top-u.getBoundingClientRect().top+u.scrollTop-32)};setTimeout(f,80),document.fonts&&document.fonts.ready&&document.fonts.ready.then(()=>setTimeout(f,80))}go(f,u){let x=f&&f.currentTarget&&f.currentTarget.closest(".dk");x&&setTimeout(()=>{let P=x.querySelector(u);P&&P.scrollIntoView({block:u.includes("sec")?"start":"nearest"})},60)}renderVals(){let f=this.state,u=p=>this.setState(p),x=f.night??(this.props.night===!0||this.props.night==="true"),P=p=>"seg"+(p?" sel":""),y=f.word,S=y&&f.saved.some(p=>p.g.lemma===y.g.lemma),D=p=>u({word:p,quote:!1,sec:p.si,note:"",query:"",view:"l"}),G=()=>u({quote:!0,word:null,sec:2,note:""}),B=p=>p===3?f.saved:v[p],T=B(f.deck),me=T.filter(p=>!f.queue.includes(p)),M=f.queue[0],ie=w(f.query.trim()),xe=ie?k.filter(p=>w(p.g.lemma+" "+p.bare+" "+p.g.de).includes(ie)).slice(0,7):[],ve=y?_[y.g.lemma]||m.filter(p=>p.g.lemma===y.g.lemma).map(p=>({ref:p.cv,a:s(p,-2,0),hit:p.bare,b:s(p,1,2)})):[],Me=p=>p+(p===1?" Stelle":" Stellen");return{mainRef:this.setMain||(this.setMain=p=>{this.mainEl=p}),rootClass:"dk"+(x?" night":""),size:f.px+"px",reading:f.view==="l",training:f.view==="u",views:[["l","Lesen"],["u","Wörter üben"]].map(([p,A])=>({label:A,on:f.view===p,cls:P(f.view===p),pick:()=>u({view:p,aa:!1})})),tabs:[["a","Abschnitte"],["z","AT-Zitate"]].map(([p,A])=>({label:A,on:f.tab===p,cls:"seg"+(f.tab===p?" cur":""),pick:()=>u({tab:p})})),toc:h[f.tab].map(p=>{let A=b[p.ref],E=f.tab==="z"&&p.ref==="1,17",$=f.tab==="a"?A===f.sec&&A!==void 0:E&&f.quote;return{w:f.tab==="a"?"40px":"66px",ref:p.ref,label:p.label,cls:"row"+($?" cur":""),pick:N=>{E?(G(),this.go(N,'[data-sec="2"]')):f.tab==="a"&&A!==void 0?(u({sec:A,note:"",word:null,quote:!1}),this.go(N,'[data-sec="'+A+'"]')):(u({note:F}),this.go(N,"main > div"))}}}),note:f.note,sections:i.map((p,A)=>({i:String(A),title:p.title,words:p.words.map(E=>E.ref?{ref:E.ref,pick:G}:{v:E.v,t:E.t,id:E.id,tip:f.mode==="off"?"":E.g.de,cls:"w"+(E.n&&f.mode!=="off"?" rare":"")+(E.q?" q":"")+(y&&y.id===E.id?" on":""),pick:()=>D(E)})})),word:y?{lemma:y.g.lemma,de:y.g.de,t:y.bare,long:y.g.form,occ:ve,occTitle:Me(ve.length)+(_[y.g.lemma]?" im Römerbrief":" in 1,1–17")}:null,quote:f.quote,side:!!y||f.quote||f.mode==="rand",margin:f.mode==="rand"?v[f.sec].map(p=>({lemma:p.g.lemma,form:p.g.form,de:p.g.de,cls:"row"+(y&&y.g.lemma===p.g.lemma?" cur":""),pick:A=>{D(p),this.go(A,'[data-w="'+p.id+'"]')}})):null,marginTitle:"Worterklärungen zu "+r[f.sec],save:()=>u({saved:S?f.saved.filter(p=>p.g.lemma!==y.g.lemma):[...f.saved,y],...f.deck===3?{deck:0,queue:v[0]}:{}}),saveLabel:S?"Gemerkt":"Merken",keys:p=>{if(p.key==="Escape"){u({aa:!1,query:""});return}let A=p.target&&p.target.getAttribute&&p.target.getAttribute("data-w");if(!A||p.key!=="ArrowRight"&&p.key!=="ArrowLeft")return;let E=m[m.findIndex(N=>N.id===A)+(p.key==="ArrowRight"?1:-1)];if(!E)return;p.preventDefault(),D(E);let $=p.currentTarget.querySelector('[data-w="'+E.id+'"]');$&&$.focus()},query:f.query,search:p=>u({query:p.target.value}),hits:ie?xe.map(p=>({lemma:p.g.lemma,de:p.g.de,ref:p.cv,pick:A=>{D(p),this.go(A,'[data-w="'+p.id+'"]')}})):null,noHits:xe.length===0,aa:f.aa,toggleAa:()=>u({aa:!f.aa}),modes:[["rand","Am Rand"],["klick","Bei Klick"],["off","Aus"]].map(([p,A])=>({label:A,on:f.mode===p,cls:P(f.mode===p),pick:()=>u({mode:p})})),themes:[[!1,"Hell"],[!0,"Nacht"]].map(([p,A])=>({label:A,on:x===p,cls:P(x===p),pick:()=>u({night:p})})),smaller:()=>u({px:Math.max(21,f.px-2)}),larger:()=>u({px:Math.min(37,f.px+2)}),decks:[...r,"Gemerkte Wörter"].map((p,A)=>({label:p,count:String(B(A).length),cls:"row"+(f.deck===A?" cur":""),pick:()=>u({deck:A,queue:B(A),open:!1})})),deckTitle:f.deck===3?"Gemerkte Wörter":"Wörter zu "+r[f.deck],status:me.length+" von "+T.length+" gekonnt",card:M?{t:M.bare,ctx:(s(M,-1,3)||"").replace(/[,.·;]$/,""),de:M.g.de,lemma:M.g.lemma,form:M.g.form}:null,open:f.open,closed:!f.open,done:!M,canRestart:T.length>0,doneTitle:T.length?"Alle Wörter sitzen.":"Noch keine Wörter gemerkt.",doneText:T.length?"Jetzt liest sich der Abschnitt ohne Nachschlagen.":"Klicke im Text auf ein Wort und dann auf «Merken».",deckList:T.map(p=>{let A=me.includes(p);return{lemma:p.g.lemma,de:A?p.g.de:"",mark:A?"Gekonnt":""}}),flip:()=>u({open:!f.open}),know:()=>u({queue:f.queue.slice(1),open:!1}),again:()=>u({queue:[...f.queue.slice(1),M],open:!1}),restart:()=>u({queue:T,open:!1}),toRead:()=>u({view:"l"})}}}return C}};var Pe=J;var ue=class extends q{render(){return te(this.constructor.nodes,this.renderVals(),0)}},he=(n,e)=>n==="true"?!0:n==="false"?!1:n.split(".").reduce((t,a)=>t==null?t:t[a],e),He=/^\{\{\s*([^}]+?)\s*\}\}$/,Te=/\{\{\s*([^}]+?)\s*\}\}/g,pe=(n,e)=>{let t=n.match(He);return t?he(t[1],e):n.replace(Te,(a,l)=>he(l,e)??"")};function te(n,e){let t=[];return n.forEach(a=>{if(a.nodeType===3){(/\S/.test(a.data)||!a.data.includes(`
`))&&t.push(a.data.replace(Te,(o,c)=>he(c,e)??""));return}if(a.nodeType!==1)return;let l=a.localName,i=[...a.childNodes];if(l==="sc-if"){t.push(pe(a.getAttribute("value"),e)?j(fe,null,te(i,e)):null);return}if(l==="sc-for"){let o=a.getAttribute("as");t.push(j(fe,null,(pe(a.getAttribute("list"),e)||[]).map((c,h)=>j(fe,{key:h},te(i,{...e,[o]:c,$index:h})))));return}let d={};for(let{name:o,value:c}of a.attributes){let h=pe(c,e);d[o]=o.startsWith("aria-")&&typeof h=="boolean"?String(h):h}t.push(j(l,d,...te(i,e)))}),t}var fe=n=>n.children,V={};for(let[n,e]of Object.entries(Pe)){let t=document.createElement("template");t.innerHTML=e.html,V[n]=e.make(ue),V[n].nodes=[...t.content.childNodes],V[n].css=e.css}var Be=matchMedia("(min-width: 900px)"),Ke=document.head.appendChild(document.createElement("style")),Ve=document.getElementById("app"),De={"":["Main",{}],inhalt:["Inhalt",{}],woerter:["Woerter",{}],wort:["Wort",{}],zitat:["Main",{start:"zitat"}]},Se="";function ge(){let n=location.hash.slice(1),[e,t]=Be.matches?["Desktop",{}]:De[n]||De[""],a=e+(t.start||"");a!==Se&&(Se=a,Ke.textContent=V[e].css,Ee(j(V[e],{key:a,...t}),Ve))}addEventListener("hashchange",ge);Be.addEventListener("change",ge);ge();})();
