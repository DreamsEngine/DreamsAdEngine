var ut = (s) => {
  throw TypeError(s);
};
var te = (s, t, e) => t.has(s) || ut("Cannot " + e);
var gt = (s, t, e) => t.has(s) ? ut("Cannot add the same private member more than once") : t instanceof WeakSet ? t.add(s) : t.set(s, e);
var ft = (s, t, e) => (te(s, t, "access private method"), e);
const G = globalThis, rt = G.ShadowRoot && (G.ShadyCSS === void 0 || G.ShadyCSS.nativeShadow) && "adoptedStyleSheets" in Document.prototype && "replace" in CSSStyleSheet.prototype, Ht = /* @__PURE__ */ Symbol(), mt = /* @__PURE__ */ new WeakMap();
let ee = class {
  constructor(t, e, i) {
    if (this._$cssResult$ = !0, i !== Ht) throw Error("CSSResult is not constructable. Use `unsafeCSS` or `css` instead.");
    this.cssText = t, this.t = e;
  }
  get styleSheet() {
    let t = this.o;
    const e = this.t;
    if (rt && t === void 0) {
      const i = e !== void 0 && e.length === 1;
      i && (t = mt.get(e)), t === void 0 && ((this.o = t = new CSSStyleSheet()).replaceSync(this.cssText), i && mt.set(e, t));
    }
    return t;
  }
  toString() {
    return this.cssText;
  }
};
const ie = (s) => new ee(typeof s == "string" ? s : s + "", void 0, Ht), se = (s, t) => {
  if (rt) s.adoptedStyleSheets = t.map((e) => e instanceof CSSStyleSheet ? e : e.styleSheet);
  else for (const e of t) {
    const i = document.createElement("style"), n = G.litNonce;
    n !== void 0 && i.setAttribute("nonce", n), i.textContent = e.cssText, s.appendChild(i);
  }
}, wt = rt ? (s) => s : (s) => s instanceof CSSStyleSheet ? ((t) => {
  let e = "";
  for (const i of t.cssRules) e += i.cssText;
  return ie(e);
})(s) : s;
const { is: ne, defineProperty: re, getOwnPropertyDescriptor: oe, getOwnPropertyNames: ae, getOwnPropertySymbols: le, getPrototypeOf: de } = Object, et = globalThis, yt = et.trustedTypes, ce = yt ? yt.emptyScript : "", he = et.reactiveElementPolyfillSupport, O = (s, t) => s, W = { toAttribute(s, t) {
  switch (t) {
    case Boolean:
      s = s ? ce : null;
      break;
    case Object:
    case Array:
      s = s == null ? s : JSON.stringify(s);
  }
  return s;
}, fromAttribute(s, t) {
  let e = s;
  switch (t) {
    case Boolean:
      e = s !== null;
      break;
    case Number:
      e = s === null ? null : Number(s);
      break;
    case Object:
    case Array:
      try {
        e = JSON.parse(s);
      } catch {
        e = null;
      }
  }
  return e;
} }, ot = (s, t) => !ne(s, t), bt = { attribute: !0, type: String, converter: W, reflect: !1, useDefault: !1, hasChanged: ot };
Symbol.metadata ??= /* @__PURE__ */ Symbol("metadata"), et.litPropertyMetadata ??= /* @__PURE__ */ new WeakMap();
let z = class extends HTMLElement {
  static addInitializer(t) {
    this._$Ei(), (this.l ??= []).push(t);
  }
  static get observedAttributes() {
    return this.finalize(), this._$Eh && [...this._$Eh.keys()];
  }
  static createProperty(t, e = bt) {
    if (e.state && (e.attribute = !1), this._$Ei(), this.prototype.hasOwnProperty(t) && ((e = Object.create(e)).wrapped = !0), this.elementProperties.set(t, e), !e.noAccessor) {
      const i = /* @__PURE__ */ Symbol(), n = this.getPropertyDescriptor(t, i, e);
      n !== void 0 && re(this.prototype, t, n);
    }
  }
  static getPropertyDescriptor(t, e, i) {
    const { get: n, set: r } = oe(this.prototype, t) ?? { get() {
      return this[e];
    }, set(o) {
      this[e] = o;
    } };
    return { get: n, set(o) {
      const a = n?.call(this);
      r?.call(this, o), this.requestUpdate(t, a, i);
    }, configurable: !0, enumerable: !0 };
  }
  static getPropertyOptions(t) {
    return this.elementProperties.get(t) ?? bt;
  }
  static _$Ei() {
    if (this.hasOwnProperty(O("elementProperties"))) return;
    const t = de(this);
    t.finalize(), t.l !== void 0 && (this.l = [...t.l]), this.elementProperties = new Map(t.elementProperties);
  }
  static finalize() {
    if (this.hasOwnProperty(O("finalized"))) return;
    if (this.finalized = !0, this._$Ei(), this.hasOwnProperty(O("properties"))) {
      const e = this.properties, i = [...ae(e), ...le(e)];
      for (const n of i) this.createProperty(n, e[n]);
    }
    const t = this[Symbol.metadata];
    if (t !== null) {
      const e = litPropertyMetadata.get(t);
      if (e !== void 0) for (const [i, n] of e) this.elementProperties.set(i, n);
    }
    this._$Eh = /* @__PURE__ */ new Map();
    for (const [e, i] of this.elementProperties) {
      const n = this._$Eu(e, i);
      n !== void 0 && this._$Eh.set(n, e);
    }
    this.elementStyles = this.finalizeStyles(this.styles);
  }
  static finalizeStyles(t) {
    const e = [];
    if (Array.isArray(t)) {
      const i = new Set(t.flat(1 / 0).reverse());
      for (const n of i) e.unshift(wt(n));
    } else t !== void 0 && e.push(wt(t));
    return e;
  }
  static _$Eu(t, e) {
    const i = e.attribute;
    return i === !1 ? void 0 : typeof i == "string" ? i : typeof t == "string" ? t.toLowerCase() : void 0;
  }
  constructor() {
    super(), this._$Ep = void 0, this.isUpdatePending = !1, this.hasUpdated = !1, this._$Em = null, this._$Ev();
  }
  _$Ev() {
    this._$ES = new Promise((t) => this.enableUpdating = t), this._$AL = /* @__PURE__ */ new Map(), this._$E_(), this.requestUpdate(), this.constructor.l?.forEach((t) => t(this));
  }
  addController(t) {
    (this._$EO ??= /* @__PURE__ */ new Set()).add(t), this.renderRoot !== void 0 && this.isConnected && t.hostConnected?.();
  }
  removeController(t) {
    this._$EO?.delete(t);
  }
  _$E_() {
    const t = /* @__PURE__ */ new Map(), e = this.constructor.elementProperties;
    for (const i of e.keys()) this.hasOwnProperty(i) && (t.set(i, this[i]), delete this[i]);
    t.size > 0 && (this._$Ep = t);
  }
  createRenderRoot() {
    const t = this.shadowRoot ?? this.attachShadow(this.constructor.shadowRootOptions);
    return se(t, this.constructor.elementStyles), t;
  }
  connectedCallback() {
    this.renderRoot ??= this.createRenderRoot(), this.enableUpdating(!0), this._$EO?.forEach((t) => t.hostConnected?.());
  }
  enableUpdating(t) {
  }
  disconnectedCallback() {
    this._$EO?.forEach((t) => t.hostDisconnected?.());
  }
  attributeChangedCallback(t, e, i) {
    this._$AK(t, i);
  }
  _$ET(t, e) {
    const i = this.constructor.elementProperties.get(t), n = this.constructor._$Eu(t, i);
    if (n !== void 0 && i.reflect === !0) {
      const r = (i.converter?.toAttribute !== void 0 ? i.converter : W).toAttribute(e, i.type);
      this._$Em = t, r == null ? this.removeAttribute(n) : this.setAttribute(n, r), this._$Em = null;
    }
  }
  _$AK(t, e) {
    const i = this.constructor, n = i._$Eh.get(t);
    if (n !== void 0 && this._$Em !== n) {
      const r = i.getPropertyOptions(n), o = typeof r.converter == "function" ? { fromAttribute: r.converter } : r.converter?.fromAttribute !== void 0 ? r.converter : W;
      this._$Em = n;
      const a = o.fromAttribute(e, r.type);
      this[n] = a ?? this._$Ej?.get(n) ?? a, this._$Em = null;
    }
  }
  requestUpdate(t, e, i, n = !1, r) {
    if (t !== void 0) {
      const o = this.constructor;
      if (n === !1 && (r = this[t]), i ??= o.getPropertyOptions(t), !((i.hasChanged ?? ot)(r, e) || i.useDefault && i.reflect && r === this._$Ej?.get(t) && !this.hasAttribute(o._$Eu(t, i)))) return;
      this.C(t, e, i);
    }
    this.isUpdatePending === !1 && (this._$ES = this._$EP());
  }
  C(t, e, { useDefault: i, reflect: n, wrapped: r }, o) {
    i && !(this._$Ej ??= /* @__PURE__ */ new Map()).has(t) && (this._$Ej.set(t, o ?? e ?? this[t]), r !== !0 || o !== void 0) || (this._$AL.has(t) || (this.hasUpdated || i || (e = void 0), this._$AL.set(t, e)), n === !0 && this._$Em !== t && (this._$Eq ??= /* @__PURE__ */ new Set()).add(t));
  }
  async _$EP() {
    this.isUpdatePending = !0;
    try {
      await this._$ES;
    } catch (e) {
      Promise.reject(e);
    }
    const t = this.scheduleUpdate();
    return t != null && await t, !this.isUpdatePending;
  }
  scheduleUpdate() {
    return this.performUpdate();
  }
  performUpdate() {
    if (!this.isUpdatePending) return;
    if (!this.hasUpdated) {
      if (this.renderRoot ??= this.createRenderRoot(), this._$Ep) {
        for (const [n, r] of this._$Ep) this[n] = r;
        this._$Ep = void 0;
      }
      const i = this.constructor.elementProperties;
      if (i.size > 0) for (const [n, r] of i) {
        const { wrapped: o } = r, a = this[n];
        o !== !0 || this._$AL.has(n) || a === void 0 || this.C(n, void 0, r, a);
      }
    }
    let t = !1;
    const e = this._$AL;
    try {
      t = this.shouldUpdate(e), t ? (this.willUpdate(e), this._$EO?.forEach((i) => i.hostUpdate?.()), this.update(e)) : this._$EM();
    } catch (i) {
      throw t = !1, this._$EM(), i;
    }
    t && this._$AE(e);
  }
  willUpdate(t) {
  }
  _$AE(t) {
    this._$EO?.forEach((e) => e.hostUpdated?.()), this.hasUpdated || (this.hasUpdated = !0, this.firstUpdated(t)), this.updated(t);
  }
  _$EM() {
    this._$AL = /* @__PURE__ */ new Map(), this.isUpdatePending = !1;
  }
  get updateComplete() {
    return this.getUpdateComplete();
  }
  getUpdateComplete() {
    return this._$ES;
  }
  shouldUpdate(t) {
    return !0;
  }
  update(t) {
    this._$Eq &&= this._$Eq.forEach((e) => this._$ET(e, this[e])), this._$EM();
  }
  updated(t) {
  }
  firstUpdated(t) {
  }
};
z.elementStyles = [], z.shadowRootOptions = { mode: "open" }, z[O("elementProperties")] = /* @__PURE__ */ new Map(), z[O("finalized")] = /* @__PURE__ */ new Map(), he?.({ ReactiveElement: z }), (et.reactiveElementVersions ??= []).push("2.1.2");
const at = globalThis, vt = (s) => s, K = at.trustedTypes, $t = K ? K.createPolicy("lit-html", { createHTML: (s) => s }) : void 0, Dt = "$lit$", _ = `lit$${Math.random().toFixed(9).slice(2)}$`, Nt = "?" + _, pe = `<${Nt}>`, C = document, V = () => C.createComment(""), B = (s) => s === null || typeof s != "object" && typeof s != "function", lt = Array.isArray, ue = (s) => lt(s) || typeof s?.[Symbol.iterator] == "function", st = `[ 	
\f\r]`, L = /<(?:(!--|\/[^a-zA-Z])|(\/?[a-zA-Z][^>\s]*)|(\/?$))/g, St = /-->/g, At = />/g, k = RegExp(`>|${st}(?:([^\\s"'>=/]+)(${st}*=${st}*(?:[^ 	
\f\r"'\`<>=]|("|')|))|$)`, "g"), Et = /'/g, _t = /"/g, Vt = /^(?:script|style|textarea|title)$/i, ge = (s) => (t, ...e) => ({ _$litType$: s, strings: t, values: e }), T = ge(1), P = /* @__PURE__ */ Symbol.for("lit-noChange"), b = /* @__PURE__ */ Symbol.for("lit-nothing"), kt = /* @__PURE__ */ new WeakMap(), I = C.createTreeWalker(C, 129);
function Bt(s, t) {
  if (!lt(s) || !s.hasOwnProperty("raw")) throw Error("invalid template strings array");
  return $t !== void 0 ? $t.createHTML(t) : t;
}
const fe = (s, t) => {
  const e = s.length - 1, i = [];
  let n, r = t === 2 ? "<svg>" : t === 3 ? "<math>" : "", o = L;
  for (let a = 0; a < e; a++) {
    const l = s[a];
    let c, h, u = -1, w = 0;
    for (; w < l.length && (o.lastIndex = w, h = o.exec(l), h !== null); ) w = o.lastIndex, o === L ? h[1] === "!--" ? o = St : h[1] !== void 0 ? o = At : h[2] !== void 0 ? (Vt.test(h[2]) && (n = RegExp("</" + h[2], "g")), o = k) : h[3] !== void 0 && (o = k) : o === k ? h[0] === ">" ? (o = n ?? L, u = -1) : h[1] === void 0 ? u = -2 : (u = o.lastIndex - h[2].length, c = h[1], o = h[3] === void 0 ? k : h[3] === '"' ? _t : Et) : o === _t || o === Et ? o = k : o === St || o === At ? o = L : (o = k, n = void 0);
    const p = o === k && s[a + 1].startsWith("/>") ? " " : "";
    r += o === L ? l + pe : u >= 0 ? (i.push(c), l.slice(0, u) + Dt + l.slice(u) + _ + p) : l + _ + (u === -2 ? a : p);
  }
  return [Bt(s, r + (s[e] || "<?>") + (t === 2 ? "</svg>" : t === 3 ? "</math>" : "")), i];
};
class M {
  constructor({ strings: t, _$litType$: e }, i) {
    let n;
    this.parts = [];
    let r = 0, o = 0;
    const a = t.length - 1, l = this.parts, [c, h] = fe(t, e);
    if (this.el = M.createElement(c, i), I.currentNode = this.el.content, e === 2 || e === 3) {
      const u = this.el.content.firstChild;
      u.replaceWith(...u.childNodes);
    }
    for (; (n = I.nextNode()) !== null && l.length < a; ) {
      if (n.nodeType === 1) {
        if (n.hasAttributes()) for (const u of n.getAttributeNames()) if (u.endsWith(Dt)) {
          const w = h[o++], p = n.getAttribute(u).split(_), v = /([.?@])?(.*)/.exec(w);
          l.push({ type: 1, index: r, name: v[2], strings: p, ctor: v[1] === "." ? we : v[1] === "?" ? ye : v[1] === "@" ? be : it }), n.removeAttribute(u);
        } else u.startsWith(_) && (l.push({ type: 6, index: r }), n.removeAttribute(u));
        if (Vt.test(n.tagName)) {
          const u = n.textContent.split(_), w = u.length - 1;
          if (w > 0) {
            n.textContent = K ? K.emptyScript : "";
            for (let p = 0; p < w; p++) n.append(u[p], V()), I.nextNode(), l.push({ type: 2, index: ++r });
            n.append(u[w], V());
          }
        }
      } else if (n.nodeType === 8) if (n.data === Nt) l.push({ type: 2, index: r });
      else {
        let u = -1;
        for (; (u = n.data.indexOf(_, u + 1)) !== -1; ) l.push({ type: 7, index: r }), u += _.length - 1;
      }
      r++;
    }
  }
  static createElement(t, e) {
    const i = C.createElement("template");
    return i.innerHTML = t, i;
  }
}
function R(s, t, e = s, i) {
  if (t === P) return t;
  let n = i !== void 0 ? e._$Co?.[i] : e._$Cl;
  const r = B(t) ? void 0 : t._$litDirective$;
  return n?.constructor !== r && (n?._$AO?.(!1), r === void 0 ? n = void 0 : (n = new r(s), n._$AT(s, e, i)), i !== void 0 ? (e._$Co ??= [])[i] = n : e._$Cl = n), n !== void 0 && (t = R(s, n._$AS(s, t.values), n, i)), t;
}
class me {
  constructor(t, e) {
    this._$AV = [], this._$AN = void 0, this._$AD = t, this._$AM = e;
  }
  get parentNode() {
    return this._$AM.parentNode;
  }
  get _$AU() {
    return this._$AM._$AU;
  }
  u(t) {
    const { el: { content: e }, parts: i } = this._$AD, n = (t?.creationScope ?? C).importNode(e, !0);
    I.currentNode = n;
    let r = I.nextNode(), o = 0, a = 0, l = i[0];
    for (; l !== void 0; ) {
      if (o === l.index) {
        let c;
        l.type === 2 ? c = new F(r, r.nextSibling, this, t) : l.type === 1 ? c = new l.ctor(r, l.name, l.strings, this, t) : l.type === 6 && (c = new ve(r, this, t)), this._$AV.push(c), l = i[++a];
      }
      o !== l?.index && (r = I.nextNode(), o++);
    }
    return I.currentNode = C, n;
  }
  p(t) {
    let e = 0;
    for (const i of this._$AV) i !== void 0 && (i.strings !== void 0 ? (i._$AI(t, i, e), e += i.strings.length - 2) : i._$AI(t[e])), e++;
  }
}
class F {
  get _$AU() {
    return this._$AM?._$AU ?? this._$Cv;
  }
  constructor(t, e, i, n) {
    this.type = 2, this._$AH = b, this._$AN = void 0, this._$AA = t, this._$AB = e, this._$AM = i, this.options = n, this._$Cv = n?.isConnected ?? !0;
  }
  get parentNode() {
    let t = this._$AA.parentNode;
    const e = this._$AM;
    return e !== void 0 && t?.nodeType === 11 && (t = e.parentNode), t;
  }
  get startNode() {
    return this._$AA;
  }
  get endNode() {
    return this._$AB;
  }
  _$AI(t, e = this) {
    t = R(this, t, e), B(t) ? t === b || t == null || t === "" ? (this._$AH !== b && this._$AR(), this._$AH = b) : t !== this._$AH && t !== P && this._(t) : t._$litType$ !== void 0 ? this.$(t) : t.nodeType !== void 0 ? this.T(t) : ue(t) ? this.k(t) : this._(t);
  }
  O(t) {
    return this._$AA.parentNode.insertBefore(t, this._$AB);
  }
  T(t) {
    this._$AH !== t && (this._$AR(), this._$AH = this.O(t));
  }
  _(t) {
    this._$AH !== b && B(this._$AH) ? this._$AA.nextSibling.data = t : this.T(C.createTextNode(t)), this._$AH = t;
  }
  $(t) {
    const { values: e, _$litType$: i } = t, n = typeof i == "number" ? this._$AC(t) : (i.el === void 0 && (i.el = M.createElement(Bt(i.h, i.h[0]), this.options)), i);
    if (this._$AH?._$AD === n) this._$AH.p(e);
    else {
      const r = new me(n, this), o = r.u(this.options);
      r.p(e), this.T(o), this._$AH = r;
    }
  }
  _$AC(t) {
    let e = kt.get(t.strings);
    return e === void 0 && kt.set(t.strings, e = new M(t)), e;
  }
  k(t) {
    lt(this._$AH) || (this._$AH = [], this._$AR());
    const e = this._$AH;
    let i, n = 0;
    for (const r of t) n === e.length ? e.push(i = new F(this.O(V()), this.O(V()), this, this.options)) : i = e[n], i._$AI(r), n++;
    n < e.length && (this._$AR(i && i._$AB.nextSibling, n), e.length = n);
  }
  _$AR(t = this._$AA.nextSibling, e) {
    for (this._$AP?.(!1, !0, e); t !== this._$AB; ) {
      const i = vt(t).nextSibling;
      vt(t).remove(), t = i;
    }
  }
  setConnected(t) {
    this._$AM === void 0 && (this._$Cv = t, this._$AP?.(t));
  }
}
class it {
  get tagName() {
    return this.element.tagName;
  }
  get _$AU() {
    return this._$AM._$AU;
  }
  constructor(t, e, i, n, r) {
    this.type = 1, this._$AH = b, this._$AN = void 0, this.element = t, this.name = e, this._$AM = n, this.options = r, i.length > 2 || i[0] !== "" || i[1] !== "" ? (this._$AH = Array(i.length - 1).fill(new String()), this.strings = i) : this._$AH = b;
  }
  _$AI(t, e = this, i, n) {
    const r = this.strings;
    let o = !1;
    if (r === void 0) t = R(this, t, e, 0), o = !B(t) || t !== this._$AH && t !== P, o && (this._$AH = t);
    else {
      const a = t;
      let l, c;
      for (t = r[0], l = 0; l < r.length - 1; l++) c = R(this, a[i + l], e, l), c === P && (c = this._$AH[l]), o ||= !B(c) || c !== this._$AH[l], c === b ? t = b : t !== b && (t += (c ?? "") + r[l + 1]), this._$AH[l] = c;
    }
    o && !n && this.j(t);
  }
  j(t) {
    t === b ? this.element.removeAttribute(this.name) : this.element.setAttribute(this.name, t ?? "");
  }
}
class we extends it {
  constructor() {
    super(...arguments), this.type = 3;
  }
  j(t) {
    this.element[this.name] = t === b ? void 0 : t;
  }
}
class ye extends it {
  constructor() {
    super(...arguments), this.type = 4;
  }
  j(t) {
    this.element.toggleAttribute(this.name, !!t && t !== b);
  }
}
class be extends it {
  constructor(t, e, i, n, r) {
    super(t, e, i, n, r), this.type = 5;
  }
  _$AI(t, e = this) {
    if ((t = R(this, t, e, 0) ?? b) === P) return;
    const i = this._$AH, n = t === b && i !== b || t.capture !== i.capture || t.once !== i.once || t.passive !== i.passive, r = t !== b && (i === b || n);
    n && this.element.removeEventListener(this.name, this, i), r && this.element.addEventListener(this.name, this, t), this._$AH = t;
  }
  handleEvent(t) {
    typeof this._$AH == "function" ? this._$AH.call(this.options?.host ?? this.element, t) : this._$AH.handleEvent(t);
  }
}
class ve {
  constructor(t, e, i) {
    this.element = t, this.type = 6, this._$AN = void 0, this._$AM = e, this.options = i;
  }
  get _$AU() {
    return this._$AM._$AU;
  }
  _$AI(t) {
    R(this, t);
  }
}
const $e = at.litHtmlPolyfillSupport;
$e?.(M, F), (at.litHtmlVersions ??= []).push("3.3.2");
const Se = (s, t, e) => {
  const i = e?.renderBefore ?? t;
  let n = i._$litPart$;
  if (n === void 0) {
    const r = e?.renderBefore ?? null;
    i._$litPart$ = n = new F(t.insertBefore(V(), r), r, void 0, e ?? {});
  }
  return n._$AI(s), n;
};
const dt = globalThis;
class x extends z {
  constructor() {
    super(...arguments), this.renderOptions = { host: this }, this._$Do = void 0;
  }
  createRenderRoot() {
    const t = super.createRenderRoot();
    return this.renderOptions.renderBefore ??= t.firstChild, t;
  }
  update(t) {
    const e = this.render();
    this.hasUpdated || (this.renderOptions.isConnected = this.isConnected), super.update(t), this._$Do = Se(e, this.renderRoot, this.renderOptions);
  }
  connectedCallback() {
    super.connectedCallback(), this._$Do?.setConnected(!0);
  }
  disconnectedCallback() {
    super.disconnectedCallback(), this._$Do?.setConnected(!1);
  }
  render() {
    return P;
  }
}
x._$litElement$ = !0, x.finalized = !0, dt.litElementHydrateSupport?.({ LitElement: x });
const Ae = dt.litElementPolyfillSupport;
Ae?.({ LitElement: x });
(dt.litElementVersions ??= []).push("4.2.2");
const Mt = (s) => (t, e) => {
  e !== void 0 ? e.addInitializer(() => {
    customElements.define(s, t);
  }) : customElements.define(s, t);
};
const Ee = { attribute: !0, type: String, converter: W, reflect: !1, hasChanged: ot }, _e = (s = Ee, t, e) => {
  const { kind: i, metadata: n } = e;
  let r = globalThis.litPropertyMetadata.get(n);
  if (r === void 0 && globalThis.litPropertyMetadata.set(n, r = /* @__PURE__ */ new Map()), i === "setter" && ((s = Object.create(s)).wrapped = !0), r.set(e.name, s), i === "accessor") {
    const { name: o } = e;
    return { set(a) {
      const l = t.get.call(this);
      t.set.call(this, a), this.requestUpdate(o, l, s, !0, a);
    }, init(a) {
      return a !== void 0 && this.C(o, void 0, s, a), a;
    } };
  }
  if (i === "setter") {
    const { name: o } = e;
    return function(a) {
      const l = this[o];
      t.call(this, a), this.requestUpdate(o, l, s, !0, a);
    };
  }
  throw Error("Unsupported decorator location: " + i);
};
function m(s) {
  return (t, e) => typeof e == "object" ? _e(s, t, e) : ((i, n, r) => {
    const o = n.hasOwnProperty(r);
    return n.constructor.createProperty(r, i), o ? Object.getOwnPropertyDescriptor(n, r) : void 0;
  })(s, t, e);
}
function jt(s) {
  return m({ ...s, state: !0, attribute: !1 });
}
const ke = `dreams-ad-engine {
  display: var(--dae-display, block);
  contain: var(--dae-contain, layout style);
  min-height: var(--dae-min-height, 100px);
}
dreams-ad-engine > .dae-slot {
  display: var(--dae-slotted-display, block);
  z-index: var(--dae-slotted-z-index, 9);
}

.dae-slot {
  position: var(--dae-ad-serving-rendered-position, sticky);
  z-index: var(--dae-ad-serving-rendered-z-index, 2);
  top: var(--dae-ad-serving-rendered-top, 1rem);
}

.dae-container {
  position: var(--dae-ad-container-position, relative);
}
.dae-label {
  display: var(--dae-ad-label-display, block);
  font-size: var(--dae-ad-label-font-size, 9px);
  font-weight: var(--dae-ad-label-font-weight, 400);
  letter-spacing: var(--dae-ad-label-letter-spacing, 0.2em);
  margin-bottom: var(--dae-ad-label-margin-bottom, 4px);
  line-height: var(--dae-ad-label-line-height, 1);
  position: var(--dae-ad-label-position, relative);
  text-align: var(--dae-ad-label-text-align, center);
  text-transform: var(--dae-ad-label-text-transform, uppercase);
  color: var(--dae-ad-label-color, #999999);
}
.dae-label + .dae-loader {
  top: var(--dae-ad-loader-top, 13px);
  height: var(--dae-ad-loader-height, calc(100% - 13px));
}
.dae-loader {
  position: var(--dae-ad-loader-position, absolute);
  top: var(--dae-ad-loader-top, 0);
  left: var(--dae-ad-loader-left, 0);
  width: var(--dae-ad-loader-width, 100%);
  height: var(--dae-ad-loader-height, 100%);
  background-color: var(--dae-ad-loader-background-color, #eee);
  overflow: hidden;
  z-index: var(--dae-ad-loader-z-index, 2);
}
.dae-loader::after {
  content: "";
  position: absolute;
  top: 0;
  left: 0;
  width: 100%;
  height: 100%;
  background: var(
    --dae-ad-loader-background-image,
    linear-gradient(
      90deg,
      rgba(255, 255, 255, 0),
      rgba(255, 255, 255, 0.5),
      rgba(255, 255, 255, 0)
    )
  );
  animation: var(
    --dae-ad-loader-animation,
    dae-loader-shimmer 2s ease infinite
  );
}
.dae-serving {
  position: var(--dae-ad-serving-position, relative);
  display: var(--dae-ad-serving-display, flex);
  flex-wrap: var(--dae-ad-serving-flex-wrap, wrap);
  align-items: var(--dae-ad-serving-align-items, flex-start);
  justify-content: var(--dae-ad-serving-justify-content, center);
  padding-block: var(--dae-ad-serving-padding-block, 1rem);
  margin-block: var(--dae-ad-serving-margin-block, 1rem);
  min-height: var(--dae-ad-serving-min-height, 100px);
}
.dae-serving::before {
  content: var(--dae-ad-serving-before-content, "");
  position: var(--dae-ad-serving-before-position, absolute);
  top: var(--dae-ad-serving-before-top, 0);
  left: var(--dae-ad-serving-before-left, 0);
  width: var(--dae-ad-serving-before-width, 100%);
  height: var(--dae-ad-serving-before-height, 100%);
  display: var(--dae-ad-serving-before-display, flex);
  align-items: var(--dae-ad-serving-before-align-items, center);
  justify-content: var(--dae-ad-serving-before-justify-content, center);
  color: var(--dae-ad-serving-before-color, #ccc);
  z-index: var(--dae-ad-serving-before-z-index, 1);
}

@keyframes dae-loader-shimmer {
  0% {
    transform: translateX(-100%);
  }
  100% {
    transform: translateX(100%);
  }
}

@media (prefers-reduced-motion: reduce) {
  .dae-loader::after {
    animation: none;
  }
}
`, Tt = {
  enabled: "auto",
  prefix: "[DreamsAdEngine]",
  verbose: !1
}, Z = class Z {
  /**
   * Configure the logger
   */
  static configure(t) {
    this.config = { ...Tt, ...t };
  }
  /**
   * Log info message
   */
  static log(t, ...e) {
    this.shouldLog() && console.log(`${this.config.prefix} ${t}`, ...e);
  }
  /**
   * Log warning message
   */
  static warn(t, ...e) {
    this.shouldLog() && console.warn(`${this.config.prefix} ${t}`, ...e);
  }
  /**
   * Log error message (always logs in production, but less verbose)
   */
  static error(t, ...e) {
    this.isProduction() ? console.error(`${this.config.prefix} Error: ${t}`) : console.error(`${this.config.prefix} ${t}`, ...e);
  }
  /**
   * Log verbose/debug message (only when verbose is enabled or runtime forced)
   */
  static debug(t, ...e) {
    this.shouldLog() && (!this.config.verbose && !this.isRuntimeForced() || console.debug(`${this.config.prefix} ${t}`, ...e));
  }
  /**
   * Log a table (useful for metrics)
   */
  static table(t) {
    this.shouldLog() && console.table(t);
  }
  /**
   * Group logs together
   */
  static group(t) {
    this.shouldLog() && console.group(`${this.config.prefix} ${t}`);
  }
  /**
   * End log group
   */
  static groupEnd() {
    this.shouldLog() && console.groupEnd();
  }
  /**
   * Time a operation
   */
  static time(t) {
    this.shouldLog() && console.time(`${this.config.prefix} ${t}`);
  }
  /**
   * End timing
   */
  static timeEnd(t) {
    this.shouldLog() && console.timeEnd(`${this.config.prefix} ${t}`);
  }
  /**
   * Dispatch a structured `ad:error` CustomEvent on the host element and
   * mirror it to `window.dataLayer` for GTM consumers. Also logs the error
   * via Logger.error so it surfaces in console regardless of debug mode.
   *
   * Consumers wire vendor-specific tracking (Sentry, Datadog, etc.) by
   * listening for `ad:error` — the library stays vendor-agnostic.
   */
  static dispatchAdError(t, e) {
    t.dispatchEvent(
      new CustomEvent("ad:error", {
        bubbles: !0,
        composed: !0,
        detail: e
      })
    ), typeof window < "u" && (window.dataLayer = window.dataLayer || [], window.dataLayer.push({
      event: "dreams_ad_error",
      phase: e.phase,
      slotId: e.slotId,
      adUnit: e.adUnit,
      error_message: e.error instanceof Error ? e.error.message : String(e.error)
    })), Z.error(
      `[${e.phase}] ${e.slotId || e.adUnit}: ${e.error instanceof Error ? e.error.message : String(e.error)}`
    );
  }
  static shouldLog() {
    return this.config.enabled === !0 ? !0 : this.config.enabled === !1 ? !1 : this.isRuntimeForced() ? !0 : !this.isProduction();
  }
  static isRuntimeForced() {
    return typeof window < "u" && window.__dreamsDebug === !0;
  }
  static isProduction() {
    if (typeof window > "u") return !0;
    const t = window.location.hostname;
    return t !== "localhost" && !t.includes(".local") && !t.includes("127.0.0.1") && !t.includes("192.168.") && !t.includes("0.0.0.0");
  }
};
Z.config = Tt;
let f = Z;
const Te = {
  "top-1": {
    mapping: [
      {
        viewport: [320, 0],
        sizing: [
          [320, 50],
          [320, 100]
        ]
      },
      { viewport: [720, 0], sizing: [[728, 90]] },
      {
        viewport: [970, 0],
        sizing: [
          [920, 250],
          [970, 90],
          [728, 90]
        ]
      },
      {
        viewport: [1280, 0],
        sizing: [
          [920, 250],
          [970, 250],
          [970, 90],
          [728, 90]
        ]
      }
    ],
    sizing: [
      [320, 50],
      [320, 100],
      [728, 90],
      [970, 90],
      [920, 250],
      [970, 250]
    ],
    position: "top"
  },
  "top-2": {
    mapping: [
      {
        viewport: [320, 0],
        sizing: [
          [300, 250],
          [320, 50]
        ]
      },
      { viewport: [760, 0], sizing: [[728, 90]] },
      {
        viewport: [970, 0],
        sizing: [
          [970, 90],
          [728, 90]
        ]
      }
    ],
    sizing: [
      [300, 250],
      [320, 50],
      [728, 90],
      [970, 90]
    ],
    position: "top"
  },
  "top-3": {
    mapping: [
      {
        viewport: [320, 0],
        sizing: [
          [300, 250],
          [320, 50]
        ]
      },
      { viewport: [760, 0], sizing: [[728, 90]] },
      {
        viewport: [970, 0],
        sizing: [
          [970, 90],
          [728, 90]
        ]
      }
    ],
    sizing: [
      [300, 250],
      [320, 50],
      [728, 90],
      [970, 90]
    ],
    position: "top"
  },
  "top-4": {
    mapping: [
      {
        viewport: [320, 0],
        sizing: [
          [300, 250],
          [320, 50]
        ]
      },
      { viewport: [760, 0], sizing: [[728, 90]] },
      {
        viewport: [970, 0],
        sizing: [
          [970, 90],
          [728, 90]
        ]
      }
    ],
    sizing: [
      [300, 250],
      [320, 50],
      [728, 90],
      [970, 90]
    ],
    position: "top"
  },
  "top-5": {
    mapping: [
      { viewport: [320, 0], sizing: [[300, 250]] },
      { viewport: [760, 0], sizing: [[728, 90]] }
    ],
    sizing: [
      [300, 250],
      [320, 50],
      [728, 90]
    ],
    position: "top"
  },
  "box-1": {
    mapping: [{ viewport: [320, 0], sizing: [[300, 250]] }],
    sizing: [
      [300, 250],
      [300, 600]
    ],
    position: "box"
  },
  "box-2": {
    mapping: [
      {
        viewport: [320, 0],
        sizing: [
          [1, 1],
          [300, 250],
          [300, 600]
        ]
      }
    ],
    sizing: [
      [300, 250],
      [300, 600],
      [1, 1]
    ],
    position: "box"
  },
  "box-3": {
    mapping: [
      {
        viewport: [320, 0],
        sizing: [
          [1, 1],
          [300, 250],
          [300, 600]
        ]
      }
    ],
    sizing: [
      [300, 250],
      [300, 600],
      [1, 1]
    ],
    position: "box"
  },
  "box-4": {
    mapping: [
      {
        viewport: [320, 0],
        sizing: [
          [1, 1],
          [300, 250],
          [300, 600]
        ]
      }
    ],
    sizing: [
      [300, 250],
      [300, 600],
      [1, 1]
    ],
    position: "box"
  },
  "box-5": {
    mapping: [
      {
        viewport: [320, 0],
        sizing: [
          [1, 1],
          [300, 250],
          [300, 600]
        ]
      }
    ],
    sizing: [
      [1, 1],
      [300, 250],
      [300, 600]
    ],
    position: "box"
  },
  footer: {
    mapping: [
      {
        viewport: [0, 0],
        sizing: [
          [320, 50],
          [320, 100]
        ]
      }
    ],
    sizing: [
      [320, 50],
      [320, 100]
    ],
    position: "footer"
  }
}, Ie = {
  fetchMarginPercent: 500,
  renderMarginPercent: 200,
  mobileScaling: 2
}, Ce = (() => {
  if (typeof window > "u") return !1;
  try {
    return new URLSearchParams(window.location.search).get("dae-debug") === "1";
  } catch {
    return !1;
  }
})();
var Q, Ft;
const S = class S {
  static createReadyPromise() {
    return new Promise((t) => {
      S.readyResolve = t;
    });
  }
  static init(t) {
    var i;
    if (ft(i = S, Q, Ft).call(i, t.debug), this.instance && !t.force) {
      f.warn(
        "Already initialized. Use { force: true } to override."
      );
      return;
    }
    let e = !1;
    t.lazyLoad !== void 0 ? e = t.lazyLoad : t.defaultLazyLoad && (e = t.defaultLazyLoad), this.instance = {
      networkId: t.networkId,
      sitePrefix: t.sitePrefix,
      pubId: t.pubId || "",
      bidTimeout: t.bidTimeout || 2e3,
      lazyLoad: e,
      centering: t.centering ?? !1,
      slots: {
        ...Te,
        ...t.slots
      },
      privacy: t.privacy || null,
      interstitial: t.interstitial || null,
      anchor: t.anchor || null,
      threadYield: t.threadYield ?? !1,
      collapseEmptyDivs: t.collapseEmptyDivs ?? "DISABLED",
      keepEmptyReserve: t.keepEmptyReserve ?? !1,
      navigationScope: t.navigationScope ?? "href",
      ipEndpoint: t.ipEndpoint || null,
      targeting: t.targeting || null
    }, this.readyResolve && (this.readyResolve(), this.readyResolve = null);
  }
  /**
   * Open the GPT Console overlay for ad debugging. Safe to call even
   * when GPT hasn't fully booted — queued onto `googletag.cmd`.
   *
   * https://developers.google.com/publisher-tag/reference#googletag.openConsole
   */
  static openConsole(t) {
    if (typeof window > "u" || !window.googletag) {
      f.warn("openConsole called but googletag is not available");
      return;
    }
    const e = window.googletag;
    window.googletag.cmd.push(() => {
      try {
        typeof e.openConsole == "function" ? e.openConsole(t) : f.warn("googletag.openConsole is not available in this build");
      } catch (i) {
        f.error("openConsole failed", i);
      }
    });
  }
  /** Resolves when init() has been called. Immediate if already initialized. */
  static whenReady(t = 5e3) {
    if (this.instance) return Promise.resolve();
    if (this.pendingReady) return this.pendingReady;
    let e;
    return this.pendingReady = Promise.race([
      this.readyPromise,
      new Promise((i, n) => {
        e = setTimeout(
          () => n(
            new Error(
              "[DreamsAdConfig] init() not called within timeout. Ensure DreamsAdConfig.init() runs before <dreams-ad-engine> elements mount."
            )
          ),
          t
        );
      })
    ]).finally(() => {
      clearTimeout(e), this.pendingReady = null;
    }), this.pendingReady;
  }
  static isInitialized() {
    return this.instance !== null;
  }
  static getNetworkId() {
    return this.assertInitialized(), this.instance.networkId;
  }
  static getSitePrefix() {
    return this.assertInitialized(), this.instance.sitePrefix;
  }
  static getPubId() {
    return this.assertInitialized(), this.instance.pubId || void 0;
  }
  static getBidTimeout() {
    return this.assertInitialized(), this.instance.bidTimeout;
  }
  /** @deprecated Use `getLazyLoad()` instead */
  static getDefaultLazyLoad() {
    return this.assertInitialized(), this.instance.lazyLoad || Ie;
  }
  static getLazyLoad() {
    return this.assertInitialized(), this.instance.lazyLoad;
  }
  static getCentering() {
    return this.assertInitialized(), this.instance.centering;
  }
  static getPrivacy() {
    return this.assertInitialized(), this.instance.privacy;
  }
  static getInterstitial() {
    return this.assertInitialized(), this.instance.interstitial;
  }
  static getAnchor() {
    return this.assertInitialized(), this.instance.anchor;
  }
  static getThreadYield() {
    return this.assertInitialized(), this.instance.threadYield;
  }
  static getCollapseEmptyDivs() {
    return this.assertInitialized(), this.instance.collapseEmptyDivs;
  }
  static getKeepEmptyReserve() {
    return this.assertInitialized(), this.instance.keepEmptyReserve;
  }
  static getNavigationScope() {
    return this.assertInitialized(), this.instance.navigationScope;
  }
  static getIpEndpoint() {
    return this.assertInitialized(), this.instance.ipEndpoint;
  }
  static getTargeting() {
    return this.assertInitialized(), this.instance.targeting;
  }
  /**
   * Update page-level targeting at runtime (e.g. on SPA route changes).
   * Keys merge with the existing page targeting; keys not passed keep
   * their previous value.
   */
  static setPageTargeting(t) {
    this.assertInitialized(), this.instance.targeting = { ...this.instance.targeting, ...t }, typeof window < "u" && window.googletag && window.googletag.cmd.push(() => {
      window.googletag.setConfig({ targeting: t });
    });
  }
  static setPrivacy(t) {
    this.assertInitialized(), this.instance.privacy = t, typeof window < "u" && window.googletag && window.googletag.cmd.push(() => {
      window.googletag.pubads().setPrivacySettings(t);
    });
  }
  static getSlot(t) {
    return this.assertInitialized(), this.instance.slots[t];
  }
  static getSlotMapping(t) {
    const e = this.getSlot(t);
    if (!e)
      throw new Error(`Unknown ad slot: ${t}`);
    return e.mapping;
  }
  static getSlotSizing(t) {
    const e = this.getSlot(t);
    if (!e)
      throw new Error(`Unknown ad slot: ${t}`);
    return e.sizing;
  }
  static getSlotPosition(t) {
    return this.getSlot(t)?.position || "top";
  }
  static buildAdUnit(t) {
    this.assertInitialized();
    const e = this.instance.sitePrefix, n = {
      "top-1": "is-t-01",
      "top-2": "is-t-02",
      "top-3": "is-t-03",
      "top-4": "is-t-04",
      "top-5": "is-t-05",
      "box-1": "is-b-01",
      "box-2": "is-b-02",
      "box-3": "is-b-03",
      "box-4": "is-b-04",
      "box-5": "is-b-05",
      footer: "is-f-01",
      interstitial: "is-i"
    }[t];
    return n ? `${e}-${n}` : `${e}-${t}`;
  }
  static registerSlot(t, e) {
    this.assertInitialized(), this.instance.slots[t] = e;
  }
  static reset() {
    this.instance = null, this.pendingReady = null, this.readyPromise = S.createReadyPromise();
  }
  static assertInitialized() {
    if (!this.instance)
      throw new Error(
        "DreamsAdConfig not initialized. Call DreamsAdConfig.init() first."
      );
  }
};
Q = new WeakSet(), Ft = function(t) {
  if (t === !0 || t === !1) {
    f.configure({
      enabled: t,
      verbose: t
    });
    return;
  }
  if (Ce) {
    f.configure({ enabled: !0, verbose: !0 });
    return;
  }
}, gt(S, Q), S.instance = null, S.readyResolve = null, S.readyPromise = S.createReadyPromise(), S.pendingReady = null;
let g = S;
const It = {
  contextKey: "@context",
  maxRetries: 20,
  retryInterval: 100,
  includeUrl: !0,
  customSegmentFn: "_rl_gen_sg"
}, H = class H {
  static async getTargeting(t) {
    const e = { ...It, ...t }, i = typeof window < "u" ? window.location.href : "";
    if (this.cache && this.cacheUrl === i)
      return { targeting: this.cache, source: "cache" };
    if (this.pendingPromise)
      return this.pendingPromise;
    try {
      return this.pendingPromise = this.pollForContext(e, i), await this.pendingPromise;
    } finally {
      this.pendingPromise = null;
    }
  }
  static pollForContext(t, e) {
    return new Promise((i, n) => {
      let r = 0, o = null;
      const a = () => {
        if (typeof window > "u") return null;
        const c = window.dfp;
        if (!c?.[t.contextKey]) return null;
        try {
          const h = c[t.contextKey], u = this.buildFromContext(h, t);
          return this.cache = u, this.cacheUrl = e, { targeting: u, source: "context" };
        } catch (h) {
          return n(h), null;
        }
      }, l = a();
      if (l) {
        i(l);
        return;
      }
      o = setInterval(() => {
        r++;
        const c = a();
        if (c) {
          o && clearInterval(o), i(c);
          return;
        }
        r >= t.maxRetries && (o && clearInterval(o), i({ targeting: [], source: "timeout" }));
      }, t.retryInterval);
    });
  }
  static buildFromContext(t, e) {
    const i = { ...It, ...e }, n = [];
    if (i.includeUrl && typeof window < "u" && n.push({ key: "url", value: window.location.pathname }), t.dataSection?.catName && n.push({ key: "catName", value: t.dataSection.catName }), t.postId && n.push({ key: "postId", value: t.postId }), t.catId && n.push({ key: "catId", value: t.catId }), t.tagId && n.push({ key: "tag", value: t.tagId }), t.typeId && n.push({ key: "type", value: t.typeId }), t.taxId && n.push({ key: "taxId", value: t.taxId }), t.dataSection?.author && n.push({ key: "author", value: t.dataSection.author }), typeof window < "u" && i.customSegmentFn) {
      const r = window[i.customSegmentFn];
      if (typeof r == "function") {
        const o = r();
        o && n.push({ key: "_rl", value: o });
      }
    }
    return n;
  }
  static clearCache() {
    this.cache = null, this.cacheUrl = "", this.pendingPromise = null;
  }
  static getTargetingSync() {
    const t = typeof window < "u" ? window.location.href : "";
    return this.cache && this.cacheUrl === t ? this.cache : null;
  }
};
H.cache = null, H.cacheUrl = "", H.pendingPromise = null;
let Y = H;
const Ct = {
  threshold: 0.5,
  // IAB: 50% visible
  duration: 2e3,
  // IAB: 2 seconds
  debug: !1
}, tt = class tt {
  /**
   * Configure the viewability service
   */
  static configure(t) {
    this.config = { ...Ct, ...t };
  }
  /**
   * Start tracking an ad element for viewability
   * @deprecated Use GPT native `impressionViewable` event via `ad:viewable` CustomEvent. Will be removed in v1.0.
   */
  static track(t, e, i) {
    if (this.trackedAds.has(e))
      return;
    const n = {
      adId: e,
      position: i,
      isViewable: !1,
      viewableTime: 0,
      totalTime: 0,
      viewabilityRate: 0
    }, r = new IntersectionObserver(
      (a) => this.handleIntersection(a, e),
      {
        threshold: [0, 0.25, 0.5, 0.75, 1],
        rootMargin: "0px"
      }
    ), o = {
      element: t,
      metrics: n,
      observer: r,
      viewabilityTimer: null,
      trackingInterval: null,
      startTime: Date.now(),
      isCurrentlyVisible: !1
    };
    this.trackedAds.set(e, o), r.observe(t), this.dispatchEvent("impression", e, n), this.config.debug && console.log(`[Viewability] Tracking started: ${e}`);
  }
  /**
   * Stop tracking an ad element
   */
  static untrack(t) {
    const e = this.trackedAds.get(t);
    e && (e.observer.disconnect(), e.viewabilityTimer && clearTimeout(e.viewabilityTimer), e.trackingInterval && clearInterval(e.trackingInterval), this.trackedAds.delete(t), this.config.debug && console.log(`[Viewability] Tracking stopped: ${t}`));
  }
  /**
   * Get metrics for a specific ad
   */
  static getMetrics(t) {
    const e = this.trackedAds.get(t);
    return e ? { ...e.metrics } : null;
  }
  /**
   * Get all tracked metrics
   */
  static getAllMetrics() {
    return Array.from(this.trackedAds.values()).map((t) => ({ ...t.metrics }));
  }
  /**
   * Show metrics summary in console
   */
  static showMetrics() {
    const t = this.getAllMetrics();
    if (t.length === 0) {
      console.log("[Viewability] No ads being tracked");
      return;
    }
    console.table(
      t.map((e) => ({
        "Ad ID": e.adId,
        Position: e.position,
        Viewable: e.isViewable ? "✓" : "✗",
        "Viewable Time": `${(e.viewableTime / 1e3).toFixed(1)}s`,
        "Total Time": `${(e.totalTime / 1e3).toFixed(1)}s`,
        "Viewability %": `${e.viewabilityRate.toFixed(1)}%`
      }))
    );
  }
  /**
   * Clear all tracking
   */
  static reset() {
    for (const t of this.trackedAds.keys())
      this.untrack(t);
  }
  static handleIntersection(t, e) {
    const i = this.trackedAds.get(e);
    if (i)
      for (const n of t) {
        const r = n.intersectionRatio >= this.config.threshold;
        r && !i.isCurrentlyVisible ? (i.isCurrentlyVisible = !0, this.startViewabilityTimer(e)) : !r && i.isCurrentlyVisible && (i.isCurrentlyVisible = !1, this.stopViewabilityTimer(e), this.dispatchEvent("hidden", e, i.metrics));
      }
  }
  static startViewabilityTimer(t) {
    const e = this.trackedAds.get(t);
    e && (e.viewabilityTimer = setTimeout(() => {
      e.metrics.isViewable || (e.metrics.isViewable = !0, this.dispatchEvent("viewable", t, e.metrics), this.config.debug && console.log(`[Viewability] Ad viewable: ${t}`));
    }, this.config.duration), e.trackingInterval = setInterval(() => {
      this.updateMetrics(t);
    }, 500));
  }
  static stopViewabilityTimer(t) {
    const e = this.trackedAds.get(t);
    e && (e.viewabilityTimer && (clearTimeout(e.viewabilityTimer), e.viewabilityTimer = null), e.trackingInterval && (clearInterval(e.trackingInterval), e.trackingInterval = null));
  }
  static updateMetrics(t) {
    const e = this.trackedAds.get(t);
    if (!e) return;
    const i = Date.now();
    e.metrics.totalTime = i - e.startTime, e.isCurrentlyVisible && (e.metrics.viewableTime += 500), e.metrics.totalTime > 0 && (e.metrics.viewabilityRate = e.metrics.viewableTime / e.metrics.totalTime * 100);
  }
  static dispatchEvent(t, e, i) {
    const n = new CustomEvent("ad:viewability", {
      detail: {
        type: t,
        adId: e,
        metrics: { ...i },
        timestamp: Date.now()
      }
    });
    window.dispatchEvent(n);
  }
};
tt.config = Ct, tt.trackedAds = /* @__PURE__ */ new Map();
let J = tt;
const nt = 3e4, zt = {
  enabled: !1,
  interval: 6e4,
  checkVisibility: !0,
  disableOnSinglePost: !0,
  singlePostSelector: "body.single",
  viewabilityGated: !0,
  maxRefreshes: 0,
  backfillOnly: !1,
  pauseWhenHidden: !1
}, E = class E {
  /**
   * Configure the refresh manager
   */
  static configure(t) {
    this.config = { ...zt, ...t }, this.config.interval < nt && (this.config.interval = nt);
  }
  /**
   * Start auto-refresh loop
   */
  static start() {
    !this.config.enabled || this.running || this.config.disableOnSinglePost && document.querySelector(this.config.singlePostSelector) || (this.running = !0, this.setupVisibilityTracking(), this.scheduleRefresh());
  }
  /**
   * Stop auto-refresh loop
   */
  static stop() {
    this.running = !1, this.refreshTimer && (clearTimeout(this.refreshTimer), this.refreshTimer = null);
  }
  /**
   * Manually trigger a refresh (respects safeguards)
   */
  static refresh(t) {
    return this.safeRefresh(t);
  }
  /**
   * Block refresh (e.g., during user interaction)
   */
  static block() {
    window.DreamsBlockedRefresh = !0;
  }
  /**
   * Unblock refresh
   */
  static unblock() {
    window.DreamsBlockedRefresh = !1;
  }
  /**
   * Mark a slot as viewable (called from GPT impressionViewable handler)
   */
  static markViewable(t) {
    this.viewableSlots.add(t);
  }
  /**
   * Record whether a slot's last render was backfill (called from GPT
   * slotRenderEnded handler)
   */
  static markRendered(t, e) {
    this.lastRenderBackfill.set(t, e);
  }
  /**
   * Reset per-pageview state: refresh counts, backfill flags and the
   * viewability gate (called on SPA navigation)
   */
  static resetPageview() {
    this.refreshCounts.clear(), this.lastRenderBackfill.clear(), this.viewableSlots.clear();
  }
  /**
   * Check if refresh is currently blocked
   */
  static isBlocked() {
    return window.DreamsBlockedRefresh === !0;
  }
  static setupVisibilityTracking() {
    typeof window > "u" || (window.isTabVisible = !document.hidden, document.addEventListener("visibilitychange", () => {
      window.isTabVisible = !document.hidden;
    }));
  }
  static scheduleRefresh() {
    this.running && (this.refreshTimer = setTimeout(() => {
      this.executeRefresh(), this.scheduleRefresh();
    }, this.config.interval));
  }
  static executeRefresh() {
    if (this.config.checkVisibility && !window.isTabVisible) {
      this.dispatchEvent("skipped", "hidden");
      return;
    }
    if (this.config.pauseWhenHidden && document.hidden) {
      this.dispatchEvent("skipped", "hidden");
      return;
    }
    if (window.DreamsBlockedRefresh) {
      this.dispatchEvent("skipped", "blocked");
      return;
    }
    this.safeRefresh() || this.dispatchEvent("skipped", "throttled");
  }
  static safeRefresh(t) {
    if (!window.googletag?.pubads)
      return !1;
    const e = Date.now(), i = window.lastAdRefresh || 0;
    if (e - i < nt)
      return !1;
    window.lastAdRefresh = e;
    let r = t || window.dreamsSlotsToUpdate || [];
    this.config.viewabilityGated && !t && (r = r.filter((l) => {
      try {
        return this.viewableSlots.has(l.getSlotElementId());
      } catch {
        return !1;
      }
    })), this.config.backfillOnly && (r = r.filter((l) => {
      try {
        return this.lastRenderBackfill.get(l.getSlotElementId()) === !0;
      } catch {
        return !1;
      }
    }));
    const o = this.config.maxRefreshes;
    o > 0 && (r = r.filter((l) => {
      try {
        const c = l.getSlotElementId();
        return (this.refreshCounts.get(c) || 0) < o;
      } catch {
        return !1;
      }
    }));
    const a = r.length;
    if (a === 0)
      return !1;
    for (const l of r)
      try {
        const c = l.getSlotElementId(), h = (this.refreshCounts.get(c) || 0) + 1;
        this.refreshCounts.set(c, h), l.setConfig({ targeting: { refresh_count: String(h) } });
      } catch {
      }
    try {
      return window.googletag.pubads().refresh(r, {
        changeCorrelator: !1
      }), this.dispatchEvent("refresh", void 0, a), !0;
    } catch {
      return !1;
    }
  }
  static dispatchEvent(t, e, i = 0) {
    window.dispatchEvent(
      new CustomEvent("ad:refresh", {
        detail: {
          type: t,
          reason: e,
          slots: i,
          timestamp: Date.now()
        }
      })
    );
  }
};
E.config = zt, E.refreshTimer = null, E.running = !1, E.viewableSlots = /* @__PURE__ */ new Set(), E.refreshCounts = /* @__PURE__ */ new Map(), E.lastRenderBackfill = /* @__PURE__ */ new Map();
let j = E;
const ze = 300, xe = /^[A-Za-z0-9_-]{67,124}$/;
class X {
  static #i = null;
  static #t = null;
  static #e = 0;
  static #s = !1;
  /**
   * Run `fn` now when no endpoint is configured; otherwise once the current
   * pageview's IP has been set or skipped. Never throws or rejects.
   */
  static run(t) {
    const e = this.#r();
    if (!e) {
      this.#s && this.#n(null), t();
      return;
    }
    const i = this.#e;
    this.#i ??= this.#o(e, i), this.#i.then(() => {
      if (i !== this.#e) {
        this.run(t);
        return;
      }
      try {
        t();
      } catch (n) {
        f.error("ad callback failed", n);
      }
    });
  }
  /** Start a new pageview: abort the request in flight; called on SPA navigation. */
  static reset() {
    this.#e++, this.#t?.abort(), this.#t = null, this.#i = null;
  }
  static #r() {
    if (!g.isInitialized()) return null;
    const t = g.getIpEndpoint();
    if (!t) return null;
    const e = g.getPrivacy();
    return e?.restrictDataProcessing || e?.childDirectedTreatment || e?.underAgeOfConsent ? null : t;
  }
  static async #o(t, e) {
    try {
      const i = await this.#a(t);
      e === this.#e && this.#n(i);
    } catch (i) {
      f.error("ipAddress setup failed", i);
    }
  }
  static #n(t) {
    this.#s = t !== null, window.googletag = window.googletag || { cmd: [] }, window.googletag.cmd.push(() => {
      try {
        window.googletag.setConfig({ ipAddress: t });
      } catch (e) {
        f.warn("setConfig({ ipAddress }) failed", e);
      }
    });
  }
  static async #a(t) {
    if (typeof fetch != "function" || typeof AbortController != "function")
      return null;
    const e = new AbortController();
    this.#t = e;
    const i = setTimeout(() => e.abort(), ze);
    try {
      const n = await fetch(t, {
        mode: "same-origin",
        credentials: "same-origin",
        cache: "no-store",
        signal: e.signal
      });
      if (n.status !== 200) return null;
      const o = (await n.json())?.ip;
      return typeof o == "string" && xe.test(o) ? o : null;
    } catch {
      return null;
    } finally {
      clearTimeout(i), this.#t === e && (this.#t = null);
    }
  }
}
var Pe = Object.defineProperty, Re = Object.getOwnPropertyDescriptor, q = (s, t, e, i) => {
  for (var n = i > 1 ? void 0 : i ? Re(t, e) : t, r = s.length - 1, o; r >= 0; r--)
    (o = s[r]) && (n = (i ? o(t, e, n) : o(n)) || n);
  return i && n && Pe(t, e, n), n;
};
const Ue = `
dreams-ad-skeleton { display: block; }
.dae-skeleton { position: relative; overflow: hidden; background: var(--dreams-skeleton-bg, #f0f0f0); border-radius: var(--dreams-skeleton-radius, 4px); max-width: 100%; }
.dae-skeleton::after { content: ""; position: absolute; top: 0; left: 0; right: 0; bottom: 0; background: linear-gradient(90deg, transparent 0%, var(--dreams-skeleton-shine, rgba(255,255,255,0.6)) 50%, transparent 100%); animation: dae-shimmer 1.5s infinite; }
@keyframes dae-shimmer { 0% { transform: translateX(-100%); } 100% { transform: translateX(100%); } }
.dae-skeleton-label { position: absolute; bottom: 8px; left: 50%; transform: translateX(-50%); font-size: 10px; color: var(--dreams-skeleton-label-color, #999); font-family: system-ui, -apple-system, sans-serif; }
`;
let xt = !1;
function Le() {
  if (xt || typeof document > "u") return;
  const s = document.createElement("style");
  s.textContent = Ue, document.head.appendChild(s), xt = !0;
}
let U = class extends x {
  constructor() {
    super(...arguments), this.width = 300, this.height = 250, this.showLabel = !1, this.label = "Ad";
  }
  createRenderRoot() {
    return this;
  }
  connectedCallback() {
    super.connectedCallback(), Le();
  }
  render() {
    return T`
      <div
        class="dae-skeleton"
        style="width: ${this.width}px; height: ${this.height}px;"
      >
        ${this.showLabel ? T`<span class="dae-skeleton-label">${this.label}</span>` : ""}
      </div>
    `;
  }
};
q([
  m({ type: Number })
], U.prototype, "width", 2);
q([
  m({ type: Number })
], U.prototype, "height", 2);
q([
  m({ type: Boolean })
], U.prototype, "showLabel", 2);
q([
  m({ type: String })
], U.prototype, "label", 2);
U = q([
  Mt("dreams-ad-skeleton")
], U);
function qe(s, t) {
  const e = t >= 1280, i = t >= 728;
  switch (s) {
    case "top-1":
      return e ? { width: 970, height: 250 } : i ? { width: 728, height: 90 } : { width: 320, height: 100 };
    case "top-2":
    case "top-3":
    case "top-4":
    case "top-5":
      return e ? { width: 970, height: 90 } : i ? { width: 728, height: 90 } : { width: 320, height: 50 };
    case "box-1":
    case "box-2":
    case "box-3":
    case "box-4":
    case "box-5":
      return { width: 300, height: 250 };
    case "footer":
      return { width: 320, height: 50 };
    default:
      return { width: 300, height: 250 };
  }
}
var Oe = Object.defineProperty, He = Object.getOwnPropertyDescriptor, qt = (s) => {
  throw TypeError(s);
}, y = (s, t, e, i) => {
  for (var n = i > 1 ? void 0 : i ? He(t, e) : t, r = s.length - 1, o; r >= 0; r--)
    (o = s[r]) && (n = (i ? o(t, e, n) : o(n)) || n);
  return i && n && Oe(t, e, n), n;
}, De = (s, t, e) => t.has(s) || qt("Cannot " + e), Ne = (s, t, e) => t.has(s) ? qt("Cannot add the same private member more than once") : t instanceof WeakSet ? t.add(s) : t.set(s, e), A = (s, t, e) => (De(s, t, "access private method"), e), $, Gt, Wt, Kt, ct, ht, Yt, Jt, Xt;
let Pt = !1;
const Ve = "#google_vignette";
function Be() {
  if (Pt || typeof document > "u") return;
  const s = document.createElement("style");
  s.textContent = ke, document.head.appendChild(s), Pt = !0;
}
let d = class extends x {
  constructor() {
    super(...arguments), Ne(this, $), this.gptSlot = null, this.slotRenderHandler = null, this.impressionViewableHandler = null, this.slotVisibilityHandler = null, this.slotRequestedHandler = null, this.slotResponseHandler = null, this.slotOnloadHandler = null, this.pendingBidsTimeout = null, this.lastVisibilityPct = -1, this.networkId = "", this.adUnit = "", this.divId = "", this.adSlot = "", this.mapping = [], this.sizing = [], this.targeting = [], this.autoTargeting = !1, this.resolvedTargeting = [], this.refresh = !1, this.enableTitle = !1, this.apstag = !1, this.pubId = "", this.bidTimeout = 2e3, this.prebid = !1, this.prebidConfig = "", this.bidders = [], this.title = "Publicidad", this.trackViewability = !1, this.showSkeleton = !1, this.ready = !1;
  }
  createRenderRoot() {
    return this;
  }
  /**
   * The part of the current URL that identifies a pageview, per the
   * `navigationScope` config. Google's vignette hash is dropped, because
   * GPT adds it while the vignette covers the page, not on navigation.
   */
  static _navigationKey() {
    const s = g.isInitialized() ? g.getNavigationScope() : "href", t = location.origin + location.pathname;
    if (s === "path") return t;
    if (s === "path+search") return t + location.search;
    const e = location.hash === Ve ? "" : location.hash;
    return t + location.search + e;
  }
  /**
   * Set up global navigation listeners for SPA support
   */
  static _setupNavigationListeners() {
    if (d.navigationListenersAttached || typeof window > "u") return;
    window.addEventListener("popstate", d._handleNavigation), window.addEventListener("hashchange", d._handleNavigation);
    const s = history.pushState.bind(history), t = history.replaceState.bind(history);
    history.pushState = (...e) => {
      s(...e), d._handleNavigation();
    }, history.replaceState = (...e) => {
      t(...e), d._handleNavigation();
    }, d.navigationListenersAttached = !0;
  }
  connectedCallback() {
    super.connectedCallback(), Be(), d.initialized ? (d._handleNavigation(), d.configApplied && X.run(
      () => window.googletag.cmd.push(() => A(this, $, ct).call(this))
    )) : (A(this, $, Gt).call(this), d.initialized = !0, d.old_url = d._navigationKey());
  }
  disconnectedCallback() {
    if (super.disconnectedCallback(), this.trackViewability && this.divId && J.untrack(this.divId), this.pendingBidsTimeout && (clearTimeout(this.pendingBidsTimeout), this.pendingBidsTimeout = null), window.googletag?.pubads) {
      const s = window.googletag.pubads();
      this.slotRenderHandler && (s.removeEventListener("slotRenderEnded", this.slotRenderHandler), this.slotRenderHandler = null), this.impressionViewableHandler && (s.removeEventListener(
        "impressionViewable",
        this.impressionViewableHandler
      ), this.impressionViewableHandler = null), this.slotVisibilityHandler && (s.removeEventListener(
        "slotVisibilityChanged",
        this.slotVisibilityHandler
      ), this.slotVisibilityHandler = null), this.slotRequestedHandler && (s.removeEventListener(
        "slotRequested",
        this.slotRequestedHandler
      ), this.slotRequestedHandler = null), this.slotResponseHandler && (s.removeEventListener(
        "slotResponseReceived",
        this.slotResponseHandler
      ), this.slotResponseHandler = null), this.slotOnloadHandler && (s.removeEventListener("slotOnload", this.slotOnloadHandler), this.slotOnloadHandler = null);
    }
    if (this.gptSlot) {
      if (window.dreamsAllSlots) {
        const s = window.dreamsAllSlots.indexOf(this.gptSlot);
        s > -1 && window.dreamsAllSlots.splice(s, 1);
      }
      if (window.dreamsSlotsToUpdate) {
        const s = window.dreamsSlotsToUpdate.indexOf(this.gptSlot);
        s > -1 && window.dreamsSlotsToUpdate.splice(s, 1);
      }
      window.googletag?.destroySlots && window.googletag.destroySlots([this.gptSlot]), this.gptSlot = null;
    }
  }
  async firstUpdated() {
    if (await A(this, $, Wt).call(this), !this.divId) {
      const s = typeof crypto < "u" && crypto.randomUUID ? crypto.randomUUID() : Math.random().toString(36).slice(2) + Date.now().toString(36);
      this.divId = `div-gpt-ad-${this.adUnit}-${s}`;
    }
    if (await A(this, $, Kt).call(this), this.apstag && this.pubId && !d.initialized_aps)
      if (typeof window.apstag?.init == "function")
        try {
          window.apstag.init({
            pubID: this.pubId,
            adServer: "googletag",
            bidTimeout: this.bidTimeout
          }), d.initialized_aps = !0;
        } catch (s) {
          this.apstag = !1, f.dispatchAdError(this, {
            slotId: this.divId,
            adUnit: this.adUnit,
            phase: "apstag-init",
            error: s instanceof Error ? s : String(s),
            recoverable: !0
          });
        }
      else
        this.apstag = !1;
    if (this.prebid && !d.initialized_prebid)
      if (typeof window.pbjs?.que?.push == "function")
        try {
          window.pbjs.que.push(() => {
            try {
              if (this.prebidConfig) {
                const s = typeof this.prebidConfig == "string" ? JSON.parse(this.prebidConfig) : this.prebidConfig;
                window.pbjs.setConfig(s);
              }
              window.pbjs.onEvent("bidWon", (s) => {
                window.dataLayer = window.dataLayer || [], window.dataLayer.push({
                  event: "prebid_bid_won",
                  bidder: s.bidderCode,
                  cpm: s.cpm,
                  currency: s.currency,
                  ad_unit: s.adUnitCode,
                  size: s.size
                });
              });
            } catch (s) {
              f.dispatchAdError(this, {
                slotId: this.divId,
                adUnit: this.adUnit,
                phase: "prebid-init",
                error: s instanceof Error ? s : String(s),
                recoverable: !0
              });
            }
          }), d.initialized_prebid = !0;
        } catch (s) {
          this.prebid = !1, f.dispatchAdError(this, {
            slotId: this.divId,
            adUnit: this.adUnit,
            phase: "prebid-init",
            error: s instanceof Error ? s : String(s),
            recoverable: !0
          });
        }
      else
        this.prebid = !1;
    this.ready = !0, await this.updateComplete, X.run(() => A(this, $, Yt).call(this));
  }
  render() {
    return this.ready ? T`
			<div class="dae-container">
				${this.enableTitle ? T`<span class="dae-label">${this.title}</span>` : ""}
				${this.showSkeleton ? T`<dreams-ad-skeleton
              width="${A(this, $, Jt).call(this)}"
              height="${A(this, $, Xt).call(this)}"
            ></dreams-ad-skeleton>` : T`<div class="dae-loader" data-ad-loader="${this.divId}"></div>`}
				<div
					class="dae-serving"
					data-post-id="${this.divId}"
					data-tag="${this.adUnit}"
					data-refresh="${this.refresh ? "true" : "false"}"
				>
				</div>
			</div>
		` : T``;
  }
};
$ = /* @__PURE__ */ new WeakSet();
Gt = function() {
  window.googletag = window.googletag || { cmd: [] };
  const s = () => {
    window.googletag.cmd.push(() => {
      if (window.dreamsAllSlots = window.dreamsAllSlots || [], window.dreamsSlotsToUpdate = window.dreamsSlotsToUpdate || [], window.googletag.pubadsReady === !0) return;
      g.isInitialized() && g.getLazyLoad() || window.googletag.pubads().disableInitialLoad(), typeof window.googletag.setConfig == "function" ? window.googletag.setConfig({ singleRequest: !0 }) : window.googletag.pubads().enableSingleRequest(), window.googletag.enableServices();
    });
  }, t = () => {
    g.isInitialized() && (d.configApplied || (d.configApplied = !0, window.googletag.cmd.push(() => {
      const e = {}, i = g.getLazyLoad();
      i && (e.lazyLoad = i), g.getThreadYield() && (e.threadYield = "ENABLED_ALL_SLOTS");
      const n = g.getCollapseEmptyDivs();
      n !== "DISABLED" && (e.collapseDiv = n);
      const r = g.getTargeting();
      r && (e.targeting = r), Object.keys(e).length > 0 && (typeof window.googletag.setConfig == "function" ? window.googletag.setConfig(e) : i && window.googletag.pubads().enableLazyLoad(i)), g.getCentering() && window.googletag.pubads().setCentering(!0);
      const o = g.getPrivacy();
      o && window.googletag.pubads().setPrivacySettings(o);
    }), X.run(
      () => window.googletag.cmd.push(() => A(this, $, ct).call(this))
    )));
  };
  s(), g.isInitialized() ? t() : g.whenReady().then(t).catch(() => {
  }), d._setupNavigationListeners();
};
Wt = async function() {
  if (this.adSlot === "interstitial") {
    f.warn(
      '<dreams-ad-engine ad-slot="interstitial"> is deprecated. Configure interstitials via DreamsAdConfig.init({ interstitial: { enabled: true } }).'
    );
    return;
  }
  if (this.adSlot) {
    await g.whenReady();
    const s = g.getSlot(this.adSlot);
    s && (this.networkId || (this.networkId = g.getNetworkId()), this.adUnit || (this.adUnit = g.buildAdUnit(this.adSlot)), (!this.mapping || this.mapping.length === 0) && (this.mapping = s.mapping), (!this.sizing || this.sizing.length === 0) && (this.sizing = s.sizing), this.pubId || (this.pubId = g.getPubId() || ""), this.pubId && (this.apstag = !0));
  }
  if (typeof this.mapping == "string")
    try {
      this.mapping = JSON.parse(this.mapping);
    } catch {
      this.mapping = [];
    }
  if (typeof this.sizing == "string")
    try {
      this.sizing = JSON.parse(this.sizing);
    } catch {
      this.sizing = [];
    }
  if (this.targeting && typeof this.targeting == "string")
    try {
      this.targeting = JSON.parse(this.targeting);
    } catch {
      this.targeting = [];
    }
  if (this.bidders && typeof this.bidders == "string")
    try {
      this.bidders = JSON.parse(this.bidders);
    } catch {
      this.bidders = [];
    }
};
Kt = async function() {
  if (this.autoTargeting)
    try {
      const s = await Y.getTargeting();
      this.resolvedTargeting = s.targeting, s.source === "timeout" && f.dispatchAdError(this, {
        slotId: this.divId,
        adUnit: this.adUnit,
        phase: "targeting-resolution",
        error: "window.dfp[@context] not present after retry budget",
        recoverable: !0
      });
    } catch (s) {
      this.resolvedTargeting = [], f.dispatchAdError(this, {
        slotId: this.divId,
        adUnit: this.adUnit,
        phase: "targeting-resolution",
        error: s instanceof Error ? s : String(s),
        recoverable: !0
      });
    }
  else this.targeting && this.targeting.length > 0 && (this.resolvedTargeting = this.targeting);
};
ct = function() {
  if (d.outOfPageRegistered) return;
  d.outOfPageRegistered = !0;
  const s = g.getNetworkId(), t = g.getSitePrefix(), e = `/${s}/${t}-is-i`, i = (o, a) => {
    try {
      const l = window.googletag.defineOutOfPageSlot(o, a);
      l && (l.addService(window.googletag.pubads()), window.dreamsAllSlots.push(l));
    } catch (l) {
      f.dispatchAdError(this, {
        slotId: "",
        adUnit: o,
        phase: "out-of-page-define",
        error: l instanceof Error ? l : String(l),
        recoverable: !1
      });
    }
  }, n = g.getInterstitial();
  n?.enabled && i(
    n.adUnit ? `/${s}/${n.adUnit}` : e,
    window.googletag.enums.OutOfPageFormat.INTERSTITIAL
  );
  const r = g.getAnchor();
  if (r?.enabled) {
    const o = r.adUnit ? `/${s}/${r.adUnit}` : `/${s}/${t}-is-a`;
    (r.position === "top" || r.position === "both") && i(o, window.googletag.enums.OutOfPageFormat.TOP_ANCHOR), (r.position === "bottom" || r.position === "both") && i(
      o,
      window.googletag.enums.OutOfPageFormat.BOTTOM_ANCHOR
    );
  }
};
ht = function() {
  const s = (t) => {
    let e = 0;
    for (const i of t) {
      const n = i[1];
      typeof n == "number" && n > 1 && (e = Math.max(e, n));
    }
    return e;
  };
  if (this.mapping && this.mapping.length > 0) {
    const t = typeof window < "u" ? window.innerWidth : 0;
    let e = null;
    for (const i of this.mapping)
      i.viewport[0] <= t && (!e || i.viewport[0] > e.viewport[0]) && (e = i);
    if (e) {
      const i = s(e.sizing);
      if (i > 0) return i;
    }
  }
  if (this.sizing && this.sizing.length > 0) {
    const t = s(this.sizing);
    if (t > 0) return t;
  }
  return 2;
};
Yt = function() {
  const s = `/${this.networkId}/${this.adUnit}`, t = this.divId, e = document.createElement("div");
  e.id = t, e.setAttribute("data-ad", this.divId), e.setAttribute("role", "complementary"), e.setAttribute("aria-label", "Advertisement"), e.classList.add("dae-slot"), e.style.cssText = "width:100%";
  const i = A(this, $, ht).call(this), n = this.querySelector(".dae-serving");
  n instanceof HTMLElement ? (n.style.minHeight = `${i}px`, n.appendChild(e)) : this.appendChild(e), setTimeout(() => {
    try {
      if (!window.googletag?.cmd?.push) {
        f.dispatchAdError(this, {
          slotId: t,
          adUnit: s,
          phase: "slot-define",
          error: "googletag.cmd not available",
          recoverable: !1
        });
        return;
      }
      window.googletag.cmd.push(() => {
        if (!document.getElementById(t)) {
          f.dispatchAdError(this, {
            slotId: t,
            adUnit: s,
            phase: "slot-display",
            error: `Slot div ${t} not in DOM, aborting`,
            recoverable: !1
          });
          return;
        }
        let r;
        try {
          r = window.googletag.defineSlot(s, this.sizing, t).addService(window.googletag.pubads());
        } catch (a) {
          f.dispatchAdError(this, {
            slotId: t,
            adUnit: s,
            phase: "slot-define",
            error: a instanceof Error ? a : String(a),
            recoverable: !1
          });
          return;
        }
        if (this.resolvedTargeting.length > 0) {
          const a = {};
          for (const l of this.resolvedTargeting)
            a[l.key] = l.value;
          try {
            r.setConfig({ targeting: a });
          } catch (l) {
            f.dispatchAdError(this, {
              slotId: t,
              adUnit: s,
              phase: "targeting-resolution",
              error: l instanceof Error ? l : String(l),
              recoverable: !0
            });
          }
        }
        this.slotRenderHandler = (a) => {
          if (a.slot.getSlotElementId() !== t) return;
          const l = this.querySelector(".dae-loader");
          l instanceof HTMLElement && (l.style.display = "none");
          const c = this.querySelector("dreams-ad-skeleton");
          c instanceof HTMLElement && (c.style.display = "none");
          const h = document.getElementById(t), u = a.size?.length === 2 && a.size[0] <= 1 && a.size[1] <= 1;
          if (a.isEmpty || u) {
            if (!(g.isInitialized() && g.getKeepEmptyReserve())) {
              h instanceof HTMLElement && (h.style.minHeight = "0");
              const p = this.querySelector(".dae-serving");
              p instanceof HTMLElement && (p.style.minHeight = "0");
            }
          } else if (h instanceof HTMLElement) {
            if (a.size?.length === 2) {
              const [w, p] = a.size;
              if (w > 1 && p > 1) {
                h.style.minHeight = `${p}px`;
                const v = h.querySelector("iframe");
                v && (v.style.width = `${w}px`, v.style.height = `${p}px`);
              }
            }
            typeof ResizeObserver < "u" && requestAnimationFrame(() => {
              const w = h.querySelector("iframe");
              if (w) {
                const p = new ResizeObserver((v) => {
                  for (const Zt of v) {
                    const { width: Qt, height: pt } = Zt.contentRect;
                    Qt > 1 && pt > 1 && (h.style.minHeight = `${pt}px`, p.disconnect());
                  }
                });
                p.observe(w), setTimeout(() => p.disconnect(), 1e4);
              }
            });
          }
          if (j.markRendered(
            t,
            a.isBackfill === !0
          ), this.dispatchEvent(
            new CustomEvent("ad:rendered", {
              bubbles: !0,
              detail: {
                isEmpty: a.isEmpty,
                size: a.size ?? null,
                advertiserId: a.advertiserId ?? null,
                creativeId: a.creativeId ?? null,
                lineItemId: a.lineItemId ?? null,
                isBackfill: a.isBackfill ?? !1,
                slotId: t,
                adUnit: s
              }
            })
          ), this.trackViewability && !a.isEmpty) {
            const w = document.getElementById(t);
            w instanceof HTMLElement && J.track(
              w,
              t,
              this.adSlot || this.adUnit
            );
          }
        }, window.googletag.pubads().addEventListener("slotRenderEnded", this.slotRenderHandler), this.impressionViewableHandler = (a) => {
          a.slot.getSlotElementId() === t && (j.markViewable(t), this.dispatchEvent(
            new CustomEvent("ad:viewable", {
              bubbles: !0,
              detail: { slotId: t, adUnit: s }
            })
          ));
        }, window.googletag.pubads().addEventListener(
          "impressionViewable",
          this.impressionViewableHandler
        ), this.slotVisibilityHandler = (a) => {
          if (a.slot.getSlotElementId() !== t) return;
          const l = a.inViewPercentage, c = Math.floor(l / 25) * 25, h = Math.floor(this.lastVisibilityPct / 25) * 25;
          c === h && this.lastVisibilityPct >= 0 || (this.lastVisibilityPct = l, this.dispatchEvent(
            new CustomEvent("ad:visibility", {
              bubbles: !0,
              detail: {
                slotId: t,
                adUnit: s,
                inViewPercentage: l
              }
            })
          ));
        }, window.googletag.pubads().addEventListener(
          "slotVisibilityChanged",
          this.slotVisibilityHandler
        ), this.slotRequestedHandler = (a) => {
          a.slot.getSlotElementId() === t && this.dispatchEvent(
            new CustomEvent("ad:requested", {
              bubbles: !0,
              detail: { slotId: t, adUnit: s }
            })
          );
        }, window.googletag.pubads().addEventListener("slotRequested", this.slotRequestedHandler), this.slotResponseHandler = (a) => {
          a.slot.getSlotElementId() === t && this.dispatchEvent(
            new CustomEvent("ad:response", {
              bubbles: !0,
              detail: { slotId: t, adUnit: s }
            })
          );
        }, window.googletag.pubads().addEventListener(
          "slotResponseReceived",
          this.slotResponseHandler
        ), this.slotOnloadHandler = (a) => {
          a.slot.getSlotElementId() === t && this.dispatchEvent(
            new CustomEvent("ad:loaded", {
              bubbles: !0,
              detail: { slotId: t, adUnit: s }
            })
          );
        }, window.googletag.pubads().addEventListener("slotOnload", this.slotOnloadHandler);
        try {
          const a = window.googletag.sizeMapping();
          this.mapping.forEach((l) => {
            a.addSize(l.viewport, l.sizing);
          }), r.defineSizeMapping(a.build());
        } catch (a) {
          f.dispatchAdError(this, {
            slotId: t,
            adUnit: s,
            phase: "size-mapping",
            error: a instanceof Error ? a : String(a),
            recoverable: !0
          });
        }
        this.gptSlot = r, this.refresh && window.dreamsSlotsToUpdate.push(r), window.dreamsAllSlots.push(r);
        try {
          window.googletag.display(t);
        } catch (a) {
          f.dispatchAdError(this, {
            slotId: t,
            adUnit: s,
            phase: "slot-display",
            error: a instanceof Error ? a : String(a),
            recoverable: !1
          });
          return;
        }
        if (!(g.isInitialized() && !!g.getLazyLoad())) {
          const a = this.apstag && this.pubId && typeof window.apstag?.fetchBids == "function", l = this.prebid && Array.isArray(this.bidders) && this.bidders.length > 0 && typeof window.pbjs?.requestBids == "function";
          if (!a && !l)
            try {
              window.googletag.pubads().refresh([r]);
            } catch (c) {
              f.dispatchAdError(this, {
                slotId: t,
                adUnit: s,
                phase: "slot-refresh",
                error: c instanceof Error ? c : String(c),
                recoverable: !1
              });
            }
          else {
            const c = this.bidTimeout || 2e3;
            let h = !1;
            const u = () => {
              h || (h = !0, this.pendingBidsTimeout && (clearTimeout(this.pendingBidsTimeout), this.pendingBidsTimeout = null), window.googletag.cmd.push(() => {
                if (l)
                  try {
                    window.pbjs.setTargetingForGPTAsync([t]);
                  } catch (p) {
                    f.dispatchAdError(this, {
                      slotId: t,
                      adUnit: s,
                      phase: "prebid-init",
                      error: p instanceof Error ? p : String(p),
                      recoverable: !0
                    });
                  }
                if (a)
                  try {
                    window.apstag.setDisplayBids();
                  } catch (p) {
                    f.dispatchAdError(this, {
                      slotId: t,
                      adUnit: s,
                      phase: "apstag-init",
                      error: p instanceof Error ? p : String(p),
                      recoverable: !0
                    });
                  }
                try {
                  window.googletag.pubads().refresh([r]);
                } catch (p) {
                  f.dispatchAdError(this, {
                    slotId: t,
                    adUnit: s,
                    phase: "slot-refresh",
                    error: p instanceof Error ? p : String(p),
                    recoverable: !1
                  });
                }
              }));
            };
            this.pendingBidsTimeout = setTimeout(
              u,
              c + 500
            );
            const w = [];
            a && w.push(
              new Promise((p) => {
                window.apstag.fetchBids(
                  {
                    slots: [
                      {
                        slotID: t,
                        slotName: s,
                        sizes: this.sizing
                      }
                    ]
                  },
                  () => p()
                );
              })
            ), l && w.push(
              new Promise((p) => {
                window.pbjs.que.push(() => {
                  try {
                    window.pbjs.addAdUnits([
                      {
                        code: t,
                        mediaTypes: { banner: { sizes: this.sizing } },
                        bids: this.bidders
                      }
                    ]), window.pbjs.requestBids({
                      adUnitCodes: [t],
                      bidsBackHandler: () => p()
                    });
                  } catch (v) {
                    f.dispatchAdError(this, {
                      slotId: t,
                      adUnit: s,
                      phase: "prebid-init",
                      error: v instanceof Error ? v : String(v),
                      recoverable: !0
                    }), p();
                  }
                });
              })
            ), Promise.all(w).then(u);
          }
        }
      });
    } catch (r) {
      f.dispatchAdError(this, {
        slotId: t,
        adUnit: s,
        phase: "slot-define",
        error: r instanceof Error ? r : String(r),
        recoverable: !1
      });
    }
  }, 0);
};
Jt = function() {
  const s = typeof window < "u" ? window.innerWidth : 320;
  return s >= 1280 ? 970 : s >= 728 ? 728 : 320;
};
Xt = function() {
  return A(this, $, ht).call(this);
};
d.initialized = !1;
d.old_url = "";
d.initialized_aps = !1;
d.initialized_prebid = !1;
d.configApplied = !1;
d.navigationListenersAttached = !1;
d.outOfPageRegistered = !1;
d._handleNavigation = () => {
  const s = d._navigationKey();
  d.old_url !== s && (window.googletag?.destroySlots && window.dreamsAllSlots?.length > 0 && (window.googletag.destroySlots(window.dreamsAllSlots), window.googletag.pubads().updateCorrelator()), d.old_url = s, window.dreamsAllSlots = [], window.dreamsSlotsToUpdate = [], d.outOfPageRegistered = !1, Y.clearCache(), j.resetPageview(), X.reset());
};
y([
  m({ type: String })
], d.prototype, "networkId", 2);
y([
  m({ type: String })
], d.prototype, "adUnit", 2);
y([
  m({ type: String })
], d.prototype, "divId", 2);
y([
  m({ type: String, attribute: "ad-slot" })
], d.prototype, "adSlot", 2);
y([
  m({ type: Array })
], d.prototype, "mapping", 2);
y([
  m({ type: Array })
], d.prototype, "sizing", 2);
y([
  m({ type: Array })
], d.prototype, "targeting", 2);
y([
  m({ type: Boolean, reflect: !0 })
], d.prototype, "autoTargeting", 2);
y([
  jt()
], d.prototype, "resolvedTargeting", 2);
y([
  m({ type: Boolean, reflect: !0 })
], d.prototype, "refresh", 2);
y([
  m({ type: Boolean, reflect: !0 })
], d.prototype, "enableTitle", 2);
y([
  m({ type: Boolean, reflect: !0 })
], d.prototype, "apstag", 2);
y([
  m({ type: String })
], d.prototype, "pubId", 2);
y([
  m({ type: Number })
], d.prototype, "bidTimeout", 2);
y([
  m({ type: Boolean, reflect: !0 })
], d.prototype, "prebid", 2);
y([
  m({ type: String })
], d.prototype, "prebidConfig", 2);
y([
  m({ type: Array })
], d.prototype, "bidders", 2);
y([
  m({ type: String })
], d.prototype, "title", 2);
y([
  m({ type: Boolean, reflect: !0 })
], d.prototype, "trackViewability", 2);
y([
  m({ type: Boolean, reflect: !0 })
], d.prototype, "showSkeleton", 2);
y([
  jt()
], d.prototype, "ready", 2);
d = y([
  Mt("dreams-ad-engine")
], d);
const Rt = {
  enabled: !0,
  addBodyClass: !0,
  bodyClass: "ad-blocker-detected",
  timeout: 1e3
}, D = class D {
  /**
   * Configure the ad block detector
   */
  static configure(t) {
    this.config = { ...Rt, ...t };
  }
  /**
   * Check if ad blocker is detected (cached result)
   */
  static isBlocked() {
    return this.detected === !0;
  }
  /**
   * Run ad blocker detection
   */
  static async detect() {
    if (this.detected !== null)
      return {
        blocked: this.detected,
        method: this.detected ? "googletag" : "none"
      };
    if (this.detecting)
      return this.detecting;
    this.detecting = this.runDetection();
    const t = await this.detecting;
    return this.detecting = null, t;
  }
  /**
   * Initialize detection and apply body class if blocked
   */
  static async init() {
    if (!this.config.enabled)
      return !1;
    const t = await this.detect();
    return t.blocked && this.config.addBodyClass && document.body.classList.add(this.config.bodyClass), window.dispatchEvent(
      new CustomEvent("adblock:detected", {
        detail: t
      })
    ), t.blocked;
  }
  /**
   * Reset detection state
   */
  static reset() {
    this.detected = null, this.detecting = null, window.adBlockDetected = void 0, this.config.addBodyClass && document.body.classList.remove(this.config.bodyClass);
  }
  static async runDetection() {
    const t = [
      () => this.testGoogleTag(),
      () => this.testBaitElement(),
      () => this.testFetch()
    ];
    for (const e of t)
      try {
        const i = await e();
        if (i?.blocked)
          return this.detected = !0, window.adBlockDetected = !0, i;
      } catch {
      }
    return this.detected = !1, window.adBlockDetected = !1, { blocked: !1, method: "none" };
  }
  /**
   * Method 1: Check if googletag loaded properly
   */
  static testGoogleTag() {
    return new Promise((t) => {
      setTimeout(() => {
        const e = typeof window.googletag > "u" || typeof window.googletag.pubads != "function";
        t(e ? { blocked: !0, method: "googletag" } : null);
      }, 100);
    });
  }
  /**
   * Method 2: Bait element detection
   * Ad blockers often hide elements with common ad class names
   */
  static testBaitElement() {
    return new Promise((t) => {
      const e = document.createElement("div");
      e.className = "adsbox ad-placement pub_300x250 pub_728x90 text-ad textAd text_ad", e.style.cssText = "position: absolute; top: -10px; left: -10px; width: 1px; height: 1px;", e.innerHTML = "&nbsp;", document.body.appendChild(e), requestAnimationFrame(() => {
        const i = e.offsetHeight === 0 || e.offsetParent === null || window.getComputedStyle(e).display === "none" || window.getComputedStyle(e).visibility === "hidden";
        e.remove(), t(i ? { blocked: !0, method: "bait" } : null);
      });
    });
  }
  /**
   * Method 3: Fetch a known ad resource
   */
  static testFetch() {
    return new Promise((t) => {
      const e = new AbortController(), i = setTimeout(
        () => e.abort(),
        this.config.timeout
      );
      fetch("https://pagead2.googlesyndication.com/pagead/js/adsbygoogle.js", {
        method: "HEAD",
        mode: "no-cors",
        signal: e.signal
      }).then(() => {
        clearTimeout(i), t(null);
      }).catch(() => {
        clearTimeout(i), t({ blocked: !0, method: "fetch" });
      });
    });
  }
};
D.config = Rt, D.detected = null, D.detecting = null;
let Ut = D;
const Lt = {
  enabled: !1,
  positions: [],
  minViewportHeight: 768,
  topOffset: 80,
  headerSelector: null,
  smoothTransition: !0,
  transitionDuration: 150
}, N = class N {
  /**
   * Configure the sticky manager
   */
  static configure(t) {
    this.config = { ...Lt, ...t };
  }
  /**
   * Check if a position supports sticky
   */
  static isStickyPosition(t) {
    return this.config.positions.includes(t);
  }
  /**
   * Enable sticky behavior for an ad element
   */
  static enable(t, e, i) {
    if (!this.config.enabled || !this.isStickyPosition(i) || this.stickyAds.has(e) || window.innerHeight < this.config.minViewportHeight)
      return !1;
    const n = t.querySelector(
      '[class*="ad-serving"]'
    );
    if (!n) return !1;
    const r = this.getTopOffset();
    this.config.smoothTransition && (n.style.transition = `top ${this.config.transitionDuration}ms ease-out`), n.style.position = "sticky", n.style.top = `${r}px`, n.style.alignSelf = "flex-start", n.style.zIndex = "10";
    const o = {
      adId: e,
      position: i,
      stickyTime: 0,
      totalTime: 0,
      isCurrentlySticky: !1
    }, a = () => this.handleScroll(e, r), l = {
      element: n,
      container: t,
      metrics: o,
      startTime: Date.now(),
      stickyStartTime: null,
      scrollHandler: a
    };
    return this.stickyAds.set(e, l), window.addEventListener("scroll", a, { passive: !0 }), !0;
  }
  /**
   * Disable sticky behavior for an ad
   */
  static disable(t) {
    const e = this.stickyAds.get(t);
    e && (e.element.style.position = "", e.element.style.top = "", e.element.style.alignSelf = "", e.element.style.zIndex = "", e.element.style.transition = "", window.removeEventListener("scroll", e.scrollHandler), this.stickyAds.delete(t));
  }
  /**
   * Get metrics for a sticky ad
   */
  static getMetrics(t) {
    const e = this.stickyAds.get(t);
    return e ? (e.metrics.totalTime = Date.now() - e.startTime, { ...e.metrics }) : null;
  }
  /**
   * Get all sticky metrics
   */
  static getAllMetrics() {
    return Array.from(this.stickyAds.values()).map((t) => (t.metrics.totalTime = Date.now() - t.startTime, { ...t.metrics }));
  }
  /**
   * Reset all sticky ads
   */
  static reset() {
    for (const t of this.stickyAds.keys())
      this.disable(t);
  }
  static getTopOffset() {
    if (this.config.headerSelector) {
      const t = document.querySelector(
        this.config.headerSelector
      );
      if (t)
        return t.offsetHeight + 10;
    }
    return this.config.topOffset;
  }
  static handleScroll(t, e) {
    const i = Date.now();
    i - this.lastScrollTime < 100 || (this.lastScrollTime = i, requestAnimationFrame(() => this.checkSticky(t, e)));
  }
  static checkSticky(t, e) {
    const i = this.stickyAds.get(t);
    if (!i) return;
    const r = i.element.getBoundingClientRect().top <= e + 5;
    r && !i.stickyStartTime ? (i.stickyStartTime = Date.now(), i.metrics.isCurrentlySticky = !0, this.dispatchEvent("sticky:start", t, i.metrics)) : !r && i.stickyStartTime && (i.metrics.stickyTime += Date.now() - i.stickyStartTime, i.stickyStartTime = null, i.metrics.isCurrentlySticky = !1, this.dispatchEvent("sticky:end", t, i.metrics));
  }
  static dispatchEvent(t, e, i) {
    window.dispatchEvent(
      new CustomEvent(t, {
        detail: {
          adId: e,
          metrics: { ...i },
          timestamp: Date.now()
        }
      })
    );
  }
};
N.config = Lt, N.stickyAds = /* @__PURE__ */ new Map(), N.lastScrollTime = 0;
let Ot = N;
export {
  Ut as AdBlockDetector,
  Te as DEFAULT_SLOTS,
  d as DreamsAdComponent,
  g as DreamsAdConfig,
  U as DreamsAdSkeleton,
  Y as DreamsTargetingService,
  X as IpAddressService,
  f as Logger,
  j as RefreshManager,
  Ot as StickyManager,
  J as ViewabilityService,
  qe as getSkeletonDimensions
};
