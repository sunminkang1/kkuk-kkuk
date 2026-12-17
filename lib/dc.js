/* Renders a design-canvas board (HTML template + DCLogic class) with React. */
(function () {
  var h = React.createElement;
  var VOID = { img: 1, input: 1, br: 1, hr: 1, meta: 1, link: 1, source: 1, area: 1, col: 1, embed: 1, param: 1, track: 1, wbr: 1 };
  var FIX = { viewbox: 'viewBox', preserveaspectratio: 'preserveAspectRatio', tabindex: 'tabIndex', readonly: 'readOnly', inputmode: 'inputMode',
    autocomplete: 'autoComplete', autoplay: 'autoPlay', playsinline: 'playsInline', srcset: 'srcSet', crossorigin: 'crossOrigin',
    onclick: 'onClick', onchange: 'onChange', oninput: 'onInput', onkeydown: 'onKeyDown', onfocus: 'onFocus', onblur: 'onBlur' };
  var BOOL = { disabled: 1, hidden: 1, readOnly: 1, defaultChecked: 1, autoPlay: 1, muted: 1, loop: 1, playsInline: 1 };
  function camel(s) { return s.replace(/-([a-z])/g, function (m, c) { return c.toUpperCase(); }); }
  function get(vals, path) { return path.split('.').reduce(function (o, k) { return o == null ? undefined : o[k]; }, vals); }
  function interp(v, vals) {
    var m = v.match(/^\{\{([\w.]+)\}\}$/);
    if (m) return get(vals, m[1]);
    if (v.indexOf('{{') < 0) return v;
    return v.replace(/\{\{([\w.]+)\}\}/g, function (x, k) { var r = get(vals, k); return r == null ? '' : r; });
  }
  function parseStyle(s) {
    var o = {};
    String(s).split(';').forEach(function (d) {
      var i = d.indexOf(':'); if (i < 0) return;
      var k = d.slice(0, i).trim(), v = d.slice(i + 1).trim(); if (!k) return;
      if (k.indexOf('--') !== 0) k = camel(k);
      o[k] = v;
    });
    return o;
  }
  function kids(n, vals) {
    var out = [], i = 0;
    for (var c = n.firstChild; c; c = c.nextSibling) { var r = conv(c, vals, i++); if (r !== null && r !== undefined) out.push(r); }
    return out;
  }
  function conv(n, vals, key) {
    if (n.nodeType === 3) {
      var t = n.textContent;
      if (/^\s*$/.test(t) && t.indexOf('\n') >= 0) return null;
      return t.indexOf('{{') >= 0 ? String(interp(t, vals)) : t;
    }
    if (n.nodeType !== 1) return null;
    var tag = n.tagName.toLowerCase();
    if (tag === 'sc-for') {
      var list = interp(n.getAttribute('list') || '', vals) || [];
      var as = n.getAttribute('as') || 'item';
      return h(React.Fragment, { key: key }, list.map(function (item, i) {
        var v = Object.assign({}, vals); v[as] = item;
        return h(React.Fragment, { key: i }, kids(n, v));
      }));
    }
    if (tag === 'sc-if') {
      return interp(n.getAttribute('value') || '', vals) ? h(React.Fragment, { key: key }, kids(n, vals)) : null;
    }
    var svg = n.namespaceURI === 'http://www.w3.org/2000/svg';
    var props = { key: key };
    for (var j = 0; j < n.attributes.length; j++) {
      var a = n.attributes[j], v = interp(a.value, vals), name = a.name;
      if (name.indexOf('hint-') === 0) continue;
      if (name === 'style') { props.style = parseStyle(v); continue; }
      if (name === 'class') name = 'className';
      else if (name === 'for') name = 'htmlFor';
      else if (FIX[name]) name = FIX[name];
      else if (tag === 'x-import' || !(name.indexOf('aria-') === 0 || name.indexOf('data-') === 0)) name = camel(name);
      if (tag !== 'x-import' && !svg) { if (name === 'value') name = 'defaultValue'; if (name === 'checked') name = 'defaultChecked'; }
      if (v === '' && BOOL[name]) v = true;
      props[name] = v;
    }
    var ch = kids(n, vals);
    if (tag === 'x-import') {
      var path = props.componentFromGlobalScope; delete props.componentFromGlobalScope;
      var comp = get(window, path);
      var st = props.style; delete props.style; delete props.key;
      return h('div', { key: key, style: st ? Object.assign({ display: 'block' }, st) : { display: 'contents' } }, h.apply(null, [comp, props].concat(ch)));
    }
    if (VOID[tag]) return h(tag, props);
    return h.apply(null, [tag, props].concat(ch));
  }
  function DCLogic(props) { this.props = props || {}; this.state = {}; }
  DCLogic.prototype.setState = function (o) { Object.assign(this.state, o); };
  function makeLogic(js) {
    try { return new Function('DCLogic', js + '\n;return Component;')(DCLogic); }
    catch (e) { console.error(e); return function () { this.state = {}; this.renderVals = function () { return {}; }; }; }
  }
  class Board extends React.Component {
    constructor(p) {
      super(p);
      this.doc = new DOMParser().parseFromString('<body>' + p.data.body + '</body>', 'text/html');
      var Cls = p.logic ? p.logic(DCLogic) : makeLogic(p.data.js || '');
      var logic = new Cls({});
      var self = this;
      logic.setState = function (o) { Object.assign(logic.state, typeof o === 'function' ? o(logic.state) : o); self.forceUpdate(); };
      this.logic = logic;
    }
    componentDidMount() { if (this.props.onMount) this.props.onMount(); }
    render() {
      var vals = this.logic.renderVals ? this.logic.renderVals() : {};
      return h(React.Fragment, null, kids(this.doc.body, vals));
    }
  }
  window.DC = { Board: Board };
})();
