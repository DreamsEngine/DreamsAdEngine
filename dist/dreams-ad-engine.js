var yt = (n) => {
  throw TypeError(n);
};
var bt = (n, t, e) => t.has(n) || yt("Cannot " + e);
var rt = (n, t, e) => (bt(n, t, "read from private field"), e ? e.call(n) : t.get(n)), ot = (n, t, e) => t.has(n) ? yt("Cannot add the same private member more than once") : t instanceof WeakSet ? t.add(n) : t.set(n, e);
var C = (n, t, e) => (bt(n, t, "access private method"), e);
const J = globalThis, ht = J.ShadowRoot && (J.ShadyCSS === void 0 || J.ShadyCSS.nativeShadow) && "adoptedStyleSheets" in Document.prototype && "replace" in CSSStyleSheet.prototype, jt = /* @__PURE__ */ Symbol(), vt = /* @__PURE__ */ new WeakMap();
let se = class {
  constructor(t, e, i) {
    if (this._$cssResult$ = !0, i !== jt) throw Error("CSSResult is not constructable. Use `unsafeCSS` or `css` instead.");
    this.cssText = t, this.t = e;
  }
  get styleSheet() {
    let t = this.o;
    const e = this.t;
    if (ht && t === void 0) {
      const i = e !== void 0 && e.length === 1;
      i && (t = vt.get(e)), t === void 0 && ((this.o = t = new CSSStyleSheet()).replaceSync(this.cssText), i && vt.set(e, t));
    }
    return t;
  }
  toString() {
    return this.cssText;
  }
};
const ne = (n) => new se(typeof n == "string" ? n : n + "", void 0, jt), re = (n, t) => {
  if (ht) n.adoptedStyleSheets = t.map((e) => e instanceof CSSStyleSheet ? e : e.styleSheet);
  else for (const e of t) {
    const i = document.createElement("style"), s = J.litNonce;
    s !== void 0 && i.setAttribute("nonce", s), i.textContent = e.cssText, n.appendChild(i);
  }
}, $t = ht ? (n) => n : (n) => n instanceof CSSStyleSheet ? ((t) => {
  let e = "";
  for (const i of t.cssRules) e += i.cssText;
  return ne(e);
})(n) : n;
const { is: oe, defineProperty: ae, getOwnPropertyDescriptor: le, getOwnPropertyNames: de, getOwnPropertySymbols: ce, getPrototypeOf: he } = Object, it = globalThis, St = it.trustedTypes, pe = St ? St.emptyScript : "", ue = it.reactiveElementPolyfillSupport, B = (n, t) => n, X = { toAttribute(n, t) {
  switch (t) {
    case Boolean:
      n = n ? pe : null;
      break;
    case Object:
    case Array:
      n = n == null ? n : JSON.stringify(n);
  }
  return n;
}, fromAttribute(n, t) {
  let e = n;
  switch (t) {
    case Boolean:
      e = n !== null;
      break;
    case Number:
      e = n === null ? null : Number(n);
      break;
    case Object:
    case Array:
      try {
        e = JSON.parse(n);
      } catch {
        e = null;
      }
  }
  return e;
} }, pt = (n, t) => !oe(n, t), At = { attribute: !0, type: String, converter: X, reflect: !1, useDefault: !1, hasChanged: pt };
Symbol.metadata ??= /* @__PURE__ */ Symbol("metadata"), it.litPropertyMetadata ??= /* @__PURE__ */ new WeakMap();
let U = class extends HTMLElement {
  static addInitializer(t) {
    this._$Ei(), (this.l ??= []).push(t);
  }
  static get observedAttributes() {
    return this.finalize(), this._$Eh && [...this._$Eh.keys()];
  }
  static createProperty(t, e = At) {
    if (e.state && (e.attribute = !1), this._$Ei(), this.prototype.hasOwnProperty(t) && ((e = Object.create(e)).wrapped = !0), this.elementProperties.set(t, e), !e.noAccessor) {
      const i = /* @__PURE__ */ Symbol(), s = this.getPropertyDescriptor(t, i, e);
      s !== void 0 && ae(this.prototype, t, s);
    }
  }
  static getPropertyDescriptor(t, e, i) {
    const { get: s, set: r } = le(this.prototype, t) ?? { get() {
      return this[e];
    }, set(o) {
      this[e] = o;
    } };
    return { get: s, set(o) {
      const d = s?.call(this);
      r?.call(this, o), this.requestUpdate(t, d, i);
    }, configurable: !0, enumerable: !0 };
  }
  static getPropertyOptions(t) {
    return this.elementProperties.get(t) ?? At;
  }
  static _$Ei() {
    if (this.hasOwnProperty(B("elementProperties"))) return;
    const t = he(this);
    t.finalize(), t.l !== void 0 && (this.l = [...t.l]), this.elementProperties = new Map(t.elementProperties);
  }
  static finalize() {
    if (this.hasOwnProperty(B("finalized"))) return;
    if (this.finalized = !0, this._$Ei(), this.hasOwnProperty(B("properties"))) {
      const e = this.properties, i = [...de(e), ...ce(e)];
      for (const s of i) this.createProperty(s, e[s]);
    }
    const t = this[Symbol.metadata];
    if (t !== null) {
      const e = litPropertyMetadata.get(t);
      if (e !== void 0) for (const [i, s] of e) this.elementProperties.set(i, s);
    }
    this._$Eh = /* @__PURE__ */ new Map();
    for (const [e, i] of this.elementProperties) {
      const s = this._$Eu(e, i);
      s !== void 0 && this._$Eh.set(s, e);
    }
    this.elementStyles = this.finalizeStyles(this.styles);
  }
  static finalizeStyles(t) {
    const e = [];
    if (Array.isArray(t)) {
      const i = new Set(t.flat(1 / 0).reverse());
      for (const s of i) e.unshift($t(s));
    } else t !== void 0 && e.push($t(t));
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
    return re(t, this.constructor.elementStyles), t;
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
    const i = this.constructor.elementProperties.get(t), s = this.constructor._$Eu(t, i);
    if (s !== void 0 && i.reflect === !0) {
      const r = (i.converter?.toAttribute !== void 0 ? i.converter : X).toAttribute(e, i.type);
      this._$Em = t, r == null ? this.removeAttribute(s) : this.setAttribute(s, r), this._$Em = null;
    }
  }
  _$AK(t, e) {
    const i = this.constructor, s = i._$Eh.get(t);
    if (s !== void 0 && this._$Em !== s) {
      const r = i.getPropertyOptions(s), o = typeof r.converter == "function" ? { fromAttribute: r.converter } : r.converter?.fromAttribute !== void 0 ? r.converter : X;
      this._$Em = s;
      const d = o.fromAttribute(e, r.type);
      this[s] = d ?? this._$Ej?.get(s) ?? d, this._$Em = null;
    }
  }
  requestUpdate(t, e, i, s = !1, r) {
    if (t !== void 0) {
      const o = this.constructor;
      if (s === !1 && (r = this[t]), i ??= o.getPropertyOptions(t), !((i.hasChanged ?? pt)(r, e) || i.useDefault && i.reflect && r === this._$Ej?.get(t) && !this.hasAttribute(o._$Eu(t, i)))) return;
      this.C(t, e, i);
    }
    this.isUpdatePending === !1 && (this._$ES = this._$EP());
  }
  C(t, e, { useDefault: i, reflect: s, wrapped: r }, o) {
    i && !(this._$Ej ??= /* @__PURE__ */ new Map()).has(t) && (this._$Ej.set(t, o ?? e ?? this[t]), r !== !0 || o !== void 0) || (this._$AL.has(t) || (this.hasUpdated || i || (e = void 0), this._$AL.set(t, e)), s === !0 && this._$Em !== t && (this._$Eq ??= /* @__PURE__ */ new Set()).add(t));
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
        for (const [s, r] of this._$Ep) this[s] = r;
        this._$Ep = void 0;
      }
      const i = this.constructor.elementProperties;
      if (i.size > 0) for (const [s, r] of i) {
        const { wrapped: o } = r, d = this[s];
        o !== !0 || this._$AL.has(s) || d === void 0 || this.C(s, void 0, r, d);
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
U.elementStyles = [], U.shadowRootOptions = { mode: "open" }, U[B("elementProperties")] = /* @__PURE__ */ new Map(), U[B("finalized")] = /* @__PURE__ */ new Map(), ue?.({ ReactiveElement: U }), (it.reactiveElementVersions ??= []).push("2.1.2");
const ut = globalThis, Et = (n) => n, Z = ut.trustedTypes, kt = Z ? Z.createPolicy("lit-html", { createHTML: (n) => n }) : void 0, Dt = "$lit$", k = `lit$${Math.random().toFixed(9).slice(2)}$`, qt = "?" + k, ge = `<${qt}>`, T = document, D = () => T.createComment(""), q = (n) => n === null || typeof n != "object" && typeof n != "function", gt = Array.isArray, fe = (n) => gt(n) || typeof n?.[Symbol.iterator] == "function", at = `[ 	
\f\r]`, V = /<(?:(!--|\/[^a-zA-Z])|(\/?[a-zA-Z][^>\s]*)|(\/?$))/g, _t = /-->/g, zt = />/g, z = RegExp(`>|${at}(?:([^\\s"'>=/]+)(${at}*=${at}*(?:[^ 	
\f\r"'\`<>=]|("|')|))|$)`, "g"), xt = /'/g, Pt = /"/g, Ft = /^(?:script|style|textarea|title)$/i, me = (n) => (t, ...e) => ({ _$litType$: n, strings: t, values: e }), x = me(1), H = /* @__PURE__ */ Symbol.for("lit-noChange"), w = /* @__PURE__ */ Symbol.for("lit-nothing"), Tt = /* @__PURE__ */ new WeakMap(), P = T.createTreeWalker(T, 129);
function Gt(n, t) {
  if (!gt(n) || !n.hasOwnProperty("raw")) throw Error("invalid template strings array");
  return kt !== void 0 ? kt.createHTML(t) : t;
}
const we = (n, t) => {
  const e = n.length - 1, i = [];
  let s, r = t === 2 ? "<svg>" : t === 3 ? "<math>" : "", o = V;
  for (let d = 0; d < e; d++) {
    const a = n[d];
    let h, c, p = -1, v = 0;
    for (; v < a.length && (o.lastIndex = v, c = o.exec(a), c !== null); ) v = o.lastIndex, o === V ? c[1] === "!--" ? o = _t : c[1] !== void 0 ? o = zt : c[2] !== void 0 ? (Ft.test(c[2]) && (s = RegExp("</" + c[2], "g")), o = z) : c[3] !== void 0 && (o = z) : o === z ? c[0] === ">" ? (o = s ?? V, p = -1) : c[1] === void 0 ? p = -2 : (p = o.lastIndex - c[2].length, h = c[1], o = c[3] === void 0 ? z : c[3] === '"' ? Pt : xt) : o === Pt || o === xt ? o = z : o === _t || o === zt ? o = V : (o = z, s = void 0);
    const S = o === z && n[d + 1].startsWith("/>") ? " " : "";
    r += o === V ? a + ge : p >= 0 ? (i.push(h), a.slice(0, p) + Dt + a.slice(p) + k + S) : a + k + (p === -2 ? d : S);
  }
  return [Gt(n, r + (n[e] || "<?>") + (t === 2 ? "</svg>" : t === 3 ? "</math>" : "")), i];
};
class F {
  constructor({ strings: t, _$litType$: e }, i) {
    let s;
    this.parts = [];
    let r = 0, o = 0;
    const d = t.length - 1, a = this.parts, [h, c] = we(t, e);
    if (this.el = F.createElement(h, i), P.currentNode = this.el.content, e === 2 || e === 3) {
      const p = this.el.content.firstChild;
      p.replaceWith(...p.childNodes);
    }
    for (; (s = P.nextNode()) !== null && a.length < d; ) {
      if (s.nodeType === 1) {
        if (s.hasAttributes()) for (const p of s.getAttributeNames()) if (p.endsWith(Dt)) {
          const v = c[o++], S = s.getAttribute(p).split(k), _ = /([.?@])?(.*)/.exec(v);
          a.push({ type: 1, index: r, name: _[2], strings: S, ctor: _[1] === "." ? be : _[1] === "?" ? ve : _[1] === "@" ? $e : st }), s.removeAttribute(p);
        } else p.startsWith(k) && (a.push({ type: 6, index: r }), s.removeAttribute(p));
        if (Ft.test(s.tagName)) {
          const p = s.textContent.split(k), v = p.length - 1;
          if (v > 0) {
            s.textContent = Z ? Z.emptyScript : "";
            for (let S = 0; S < v; S++) s.append(p[S], D()), P.nextNode(), a.push({ type: 2, index: ++r });
            s.append(p[v], D());
          }
        }
      } else if (s.nodeType === 8) if (s.data === qt) a.push({ type: 2, index: r });
      else {
        let p = -1;
        for (; (p = s.data.indexOf(k, p + 1)) !== -1; ) a.push({ type: 7, index: r }), p += k.length - 1;
      }
      r++;
    }
  }
  static createElement(t, e) {
    const i = T.createElement("template");
    return i.innerHTML = t, i;
  }
}
function L(n, t, e = n, i) {
  if (t === H) return t;
  let s = i !== void 0 ? e._$Co?.[i] : e._$Cl;
  const r = q(t) ? void 0 : t._$litDirective$;
  return s?.constructor !== r && (s?._$AO?.(!1), r === void 0 ? s = void 0 : (s = new r(n), s._$AT(n, e, i)), i !== void 0 ? (e._$Co ??= [])[i] = s : e._$Cl = s), s !== void 0 && (t = L(n, s._$AS(n, t.values), s, i)), t;
}
class ye {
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
    const { el: { content: e }, parts: i } = this._$AD, s = (t?.creationScope ?? T).importNode(e, !0);
    P.currentNode = s;
    let r = P.nextNode(), o = 0, d = 0, a = i[0];
    for (; a !== void 0; ) {
      if (o === a.index) {
        let h;
        a.type === 2 ? h = new K(r, r.nextSibling, this, t) : a.type === 1 ? h = new a.ctor(r, a.name, a.strings, this, t) : a.type === 6 && (h = new Se(r, this, t)), this._$AV.push(h), a = i[++d];
      }
      o !== a?.index && (r = P.nextNode(), o++);
    }
    return P.currentNode = T, s;
  }
  p(t) {
    let e = 0;
    for (const i of this._$AV) i !== void 0 && (i.strings !== void 0 ? (i._$AI(t, i, e), e += i.strings.length - 2) : i._$AI(t[e])), e++;
  }
}
class K {
  get _$AU() {
    return this._$AM?._$AU ?? this._$Cv;
  }
  constructor(t, e, i, s) {
    this.type = 2, this._$AH = w, this._$AN = void 0, this._$AA = t, this._$AB = e, this._$AM = i, this.options = s, this._$Cv = s?.isConnected ?? !0;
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
    t = L(this, t, e), q(t) ? t === w || t == null || t === "" ? (this._$AH !== w && this._$AR(), this._$AH = w) : t !== this._$AH && t !== H && this._(t) : t._$litType$ !== void 0 ? this.$(t) : t.nodeType !== void 0 ? this.T(t) : fe(t) ? this.k(t) : this._(t);
  }
  O(t) {
    return this._$AA.parentNode.insertBefore(t, this._$AB);
  }
  T(t) {
    this._$AH !== t && (this._$AR(), this._$AH = this.O(t));
  }
  _(t) {
    this._$AH !== w && q(this._$AH) ? this._$AA.nextSibling.data = t : this.T(T.createTextNode(t)), this._$AH = t;
  }
  $(t) {
    const { values: e, _$litType$: i } = t, s = typeof i == "number" ? this._$AC(t) : (i.el === void 0 && (i.el = F.createElement(Gt(i.h, i.h[0]), this.options)), i);
    if (this._$AH?._$AD === s) this._$AH.p(e);
    else {
      const r = new ye(s, this), o = r.u(this.options);
      r.p(e), this.T(o), this._$AH = r;
    }
  }
  _$AC(t) {
    let e = Tt.get(t.strings);
    return e === void 0 && Tt.set(t.strings, e = new F(t)), e;
  }
  k(t) {
    gt(this._$AH) || (this._$AH = [], this._$AR());
    const e = this._$AH;
    let i, s = 0;
    for (const r of t) s === e.length ? e.push(i = new K(this.O(D()), this.O(D()), this, this.options)) : i = e[s], i._$AI(r), s++;
    s < e.length && (this._$AR(i && i._$AB.nextSibling, s), e.length = s);
  }
  _$AR(t = this._$AA.nextSibling, e) {
    for (this._$AP?.(!1, !0, e); t !== this._$AB; ) {
      const i = Et(t).nextSibling;
      Et(t).remove(), t = i;
    }
  }
  setConnected(t) {
    this._$AM === void 0 && (this._$Cv = t, this._$AP?.(t));
  }
}
class st {
  get tagName() {
    return this.element.tagName;
  }
  get _$AU() {
    return this._$AM._$AU;
  }
  constructor(t, e, i, s, r) {
    this.type = 1, this._$AH = w, this._$AN = void 0, this.element = t, this.name = e, this._$AM = s, this.options = r, i.length > 2 || i[0] !== "" || i[1] !== "" ? (this._$AH = Array(i.length - 1).fill(new String()), this.strings = i) : this._$AH = w;
  }
  _$AI(t, e = this, i, s) {
    const r = this.strings;
    let o = !1;
    if (r === void 0) t = L(this, t, e, 0), o = !q(t) || t !== this._$AH && t !== H, o && (this._$AH = t);
    else {
      const d = t;
      let a, h;
      for (t = r[0], a = 0; a < r.length - 1; a++) h = L(this, d[i + a], e, a), h === H && (h = this._$AH[a]), o ||= !q(h) || h !== this._$AH[a], h === w ? t = w : t !== w && (t += (h ?? "") + r[a + 1]), this._$AH[a] = h;
    }
    o && !s && this.j(t);
  }
  j(t) {
    t === w ? this.element.removeAttribute(this.name) : this.element.setAttribute(this.name, t ?? "");
  }
}
class be extends st {
  constructor() {
    super(...arguments), this.type = 3;
  }
  j(t) {
    this.element[this.name] = t === w ? void 0 : t;
  }
}
class ve extends st {
  constructor() {
    super(...arguments), this.type = 4;
  }
  j(t) {
    this.element.toggleAttribute(this.name, !!t && t !== w);
  }
}
class $e extends st {
  constructor(t, e, i, s, r) {
    super(t, e, i, s, r), this.type = 5;
  }
  _$AI(t, e = this) {
    if ((t = L(this, t, e, 0) ?? w) === H) return;
    const i = this._$AH, s = t === w && i !== w || t.capture !== i.capture || t.once !== i.once || t.passive !== i.passive, r = t !== w && (i === w || s);
    s && this.element.removeEventListener(this.name, this, i), r && this.element.addEventListener(this.name, this, t), this._$AH = t;
  }
  handleEvent(t) {
    typeof this._$AH == "function" ? this._$AH.call(this.options?.host ?? this.element, t) : this._$AH.handleEvent(t);
  }
}
class Se {
  constructor(t, e, i) {
    this.element = t, this.type = 6, this._$AN = void 0, this._$AM = e, this.options = i;
  }
  get _$AU() {
    return this._$AM._$AU;
  }
  _$AI(t) {
    L(this, t);
  }
}
const Ae = ut.litHtmlPolyfillSupport;
Ae?.(F, K), (ut.litHtmlVersions ??= []).push("3.3.2");
const Ee = (n, t, e) => {
  const i = e?.renderBefore ?? t;
  let s = i._$litPart$;
  if (s === void 0) {
    const r = e?.renderBefore ?? null;
    i._$litPart$ = s = new K(t.insertBefore(D(), r), r, void 0, e ?? {});
  }
  return s._$AI(n), s;
};
const ft = globalThis;
class I extends U {
  constructor() {
    super(...arguments), this.renderOptions = { host: this }, this._$Do = void 0;
  }
  createRenderRoot() {
    const t = super.createRenderRoot();
    return this.renderOptions.renderBefore ??= t.firstChild, t;
  }
  update(t) {
    const e = this.render();
    this.hasUpdated || (this.renderOptions.isConnected = this.isConnected), super.update(t), this._$Do = Ee(e, this.renderRoot, this.renderOptions);
  }
  connectedCallback() {
    super.connectedCallback(), this._$Do?.setConnected(!0);
  }
  disconnectedCallback() {
    super.disconnectedCallback(), this._$Do?.setConnected(!1);
  }
  render() {
    return H;
  }
}
I._$litElement$ = !0, I.finalized = !0, ft.litElementHydrateSupport?.({ LitElement: I });
const ke = ft.litElementPolyfillSupport;
ke?.({ LitElement: I });
(ft.litElementVersions ??= []).push("4.2.2");
const Wt = (n) => (t, e) => {
  e !== void 0 ? e.addInitializer(() => {
    customElements.define(n, t);
  }) : customElements.define(n, t);
};
const _e = { attribute: !0, type: String, converter: X, reflect: !1, hasChanged: pt }, ze = (n = _e, t, e) => {
  const { kind: i, metadata: s } = e;
  let r = globalThis.litPropertyMetadata.get(s);
  if (r === void 0 && globalThis.litPropertyMetadata.set(s, r = /* @__PURE__ */ new Map()), i === "setter" && ((n = Object.create(n)).wrapped = !0), r.set(e.name, n), i === "accessor") {
    const { name: o } = e;
    return { set(d) {
      const a = t.get.call(this);
      t.set.call(this, d), this.requestUpdate(o, a, n, !0, d);
    }, init(d) {
      return d !== void 0 && this.C(o, void 0, n, d), d;
    } };
  }
  if (i === "setter") {
    const { name: o } = e;
    return function(d) {
      const a = this[o];
      t.call(this, d), this.requestUpdate(o, a, n, !0, d);
    };
  }
  throw Error("Unsupported decorator location: " + i);
};
function f(n) {
  return (t, e) => typeof e == "object" ? ze(n, t, e) : ((i, s, r) => {
    const o = s.hasOwnProperty(r);
    return s.constructor.createProperty(r, i), o ? Object.getOwnPropertyDescriptor(s, r) : void 0;
  })(n, t, e);
}
function Kt(n) {
  return f({ ...n, state: !0, attribute: !1 });
}
const xe = `dreams-ad-engine {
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
`, Ct = {
  enabled: "auto",
  prefix: "[DreamsAdEngine]",
  verbose: !1
}, tt = class tt {
  /**
   * Configure the logger
   */
  static configure(t) {
    this.config = { ...Ct, ...t };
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
    })), tt.error(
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
tt.config = Ct;
let u = tt;
const Pe = {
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
}, Te = {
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
var A, Yt, dt, W, ct;
const b = class b {
  static createReadyPromise() {
    return new Promise((t) => {
      b.readyResolve = t;
    });
  }
  static init(t) {
    var s;
    if (C(s = b, A, Yt).call(s, t.debug), this.instance && !t.force) {
      u.warn(
        "Already initialized. Use { force: true } to override."
      );
      return;
    }
    const e = this.instance !== null;
    let i = !1;
    t.lazyLoad !== void 0 ? i = t.lazyLoad : t.defaultLazyLoad && (i = t.defaultLazyLoad), this.instance = {
      networkId: t.networkId,
      sitePrefix: t.sitePrefix,
      pubId: t.pubId || "",
      bidTimeout: t.bidTimeout || 2e3,
      lazyLoad: i,
      centering: t.centering ?? !1,
      slots: {
        ...Pe,
        ...t.slots
      },
      privacy: this.instance?.privacy ?? null,
      interstitial: t.interstitial || null,
      anchor: t.anchor || null,
      threadYield: t.threadYield ?? !1,
      collapseEmptyDivs: t.collapseEmptyDivs ?? "DISABLED",
      keepEmptyReserve: t.keepEmptyReserve ?? !1,
      navigationScope: t.navigationScope ?? "href",
      ipEndpoint: t.ipEndpoint || null,
      targeting: t.targeting || null
    }, t.privacy && C(this, A, dt).call(this, t.privacy, e), this.readyResolve && (this.readyResolve(), this.readyResolve = null), C(this, A, ct).call(this);
  }
  /**
   * Open the GPT Console overlay for ad debugging. Safe to call even
   * when GPT hasn't fully booted — queued onto `googletag.cmd`.
   *
   * https://developers.google.com/publisher-tag/reference#googletag.openConsole
   */
  static openConsole(t) {
    if (typeof window > "u" || !window.googletag) {
      u.warn("openConsole called but googletag is not available");
      return;
    }
    const e = window.googletag;
    window.googletag.cmd.push(() => {
      try {
        typeof e.openConsole == "function" ? e.openConsole(t) : u.warn("googletag.openConsole is not available in this build");
      } catch (i) {
        u.error("openConsole failed", i);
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
      new Promise((i, s) => {
        e = setTimeout(
          () => s(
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
    return this.assertInitialized(), this.instance.lazyLoad || Te;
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
  /**
   * Update privacy settings at runtime. Keys merge with the current ones,
   * as in GPT: keys not passed keep their value, `false` turns a flag off
   * and `null` clears `childDirectedTreatment` or `underAgeOfConsent`.
   */
  static setPrivacy(t) {
    this.assertInitialized(), C(this, A, dt).call(this, t, !0), C(this, A, ct).call(this);
  }
  /**
   * Call `fn` after every `init()` and `setPrivacy()`, so services that
   * depend on the endpoint or privacy flags can react at once.
   */
  static onChange(t) {
    rt(this, W).add(t);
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
    const e = this.instance.sitePrefix, s = {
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
    return s ? `${e}-${s}` : `${e}-${t}`;
  }
  static registerSlot(t, e) {
    this.assertInitialized(), this.instance.slots[t] = e;
  }
  static reset() {
    this.instance = null, this.pendingReady = null, this.readyPromise = b.createReadyPromise();
  }
  static assertInitialized() {
    if (!this.instance)
      throw new Error(
        "DreamsAdConfig not initialized. Call DreamsAdConfig.init() first."
      );
  }
};
A = new WeakSet(), Yt = function(t) {
  if (t === !0 || t === !1) {
    u.configure({
      enabled: t,
      verbose: t
    });
    return;
  }
  if (Ce) {
    u.configure({ enabled: !0, verbose: !0 });
    return;
  }
}, dt = function(t, e) {
  const i = Object.fromEntries(
    Object.entries(t).filter(([, s]) => s !== void 0)
  );
  this.instance.privacy = { ...this.instance.privacy, ...i }, e && typeof window < "u" && window.googletag && window.googletag.cmd.push(() => {
    window.googletag.pubads().setPrivacySettings(i);
  });
}, W = new WeakMap(), ct = function() {
  for (const t of rt(this, W))
    try {
      t();
    } catch (e) {
      u.error("config listener failed", e);
    }
}, ot(b, A), b.instance = null, b.readyResolve = null, b.readyPromise = b.createReadyPromise(), b.pendingReady = null, ot(b, W, /* @__PURE__ */ new Set());
let g = b;
const Ut = {
  contextKey: "@context",
  maxRetries: 20,
  retryInterval: 100,
  includeUrl: !0,
  customSegmentFn: "_rl_gen_sg"
}, M = class M {
  static async getTargeting(t) {
    const e = { ...Ut, ...t }, i = typeof window < "u" ? window.location.href : "";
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
    return new Promise((i, s) => {
      let r = 0, o = null;
      const d = () => {
        if (typeof window > "u") return null;
        const h = window.dfp;
        if (!h?.[t.contextKey]) return null;
        try {
          const c = h[t.contextKey], p = this.buildFromContext(c, t);
          return this.cache = p, this.cacheUrl = e, { targeting: p, source: "context" };
        } catch (c) {
          return s(c), null;
        }
      }, a = d();
      if (a) {
        i(a);
        return;
      }
      o = setInterval(() => {
        r++;
        const h = d();
        if (h) {
          o && clearInterval(o), i(h);
          return;
        }
        r >= t.maxRetries && (o && clearInterval(o), i({ targeting: [], source: "timeout" }));
      }, t.retryInterval);
    });
  }
  static buildFromContext(t, e) {
    const i = { ...Ut, ...e }, s = [];
    if (i.includeUrl && typeof window < "u" && s.push({ key: "url", value: window.location.pathname }), t.dataSection?.catName && s.push({ key: "catName", value: t.dataSection.catName }), t.postId && s.push({ key: "postId", value: t.postId }), t.catId && s.push({ key: "catId", value: t.catId }), t.tagId && s.push({ key: "tag", value: t.tagId }), t.typeId && s.push({ key: "type", value: t.typeId }), t.taxId && s.push({ key: "taxId", value: t.taxId }), t.dataSection?.author && s.push({ key: "author", value: t.dataSection.author }), typeof window < "u" && i.customSegmentFn) {
      const r = window[i.customSegmentFn];
      if (typeof r == "function") {
        const o = r();
        o && s.push({ key: "_rl", value: o });
      }
    }
    return s;
  }
  static clearCache() {
    this.cache = null, this.cacheUrl = "", this.pendingPromise = null;
  }
  static getTargetingSync() {
    const t = typeof window < "u" ? window.location.href : "";
    return this.cache && this.cacheUrl === t ? this.cache : null;
  }
};
M.cache = null, M.cacheUrl = "", M.pendingPromise = null;
let N = M;
const It = {
  threshold: 0.5,
  // IAB: 50% visible
  duration: 2e3,
  // IAB: 2 seconds
  debug: !1
}, et = class et {
  /**
   * Configure the viewability service
   */
  static configure(t) {
    this.config = { ...It, ...t };
  }
  /**
   * Start tracking an ad element for viewability
   * @deprecated Use GPT native `impressionViewable` event via `ad:viewable` CustomEvent. Will be removed in v1.0.
   */
  static track(t, e, i) {
    if (this.trackedAds.has(e))
      return;
    const s = {
      adId: e,
      position: i,
      isViewable: !1,
      viewableTime: 0,
      totalTime: 0,
      viewabilityRate: 0
    }, r = new IntersectionObserver(
      (d) => this.handleIntersection(d, e),
      {
        threshold: [0, 0.25, 0.5, 0.75, 1],
        rootMargin: "0px"
      }
    ), o = {
      element: t,
      metrics: s,
      observer: r,
      viewabilityTimer: null,
      trackingInterval: null,
      startTime: Date.now(),
      isCurrentlyVisible: !1
    };
    this.trackedAds.set(e, o), r.observe(t), this.dispatchEvent("impression", e, s), this.config.debug && console.log(`[Viewability] Tracking started: ${e}`);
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
      for (const s of t) {
        const r = s.intersectionRatio >= this.config.threshold;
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
    const s = new CustomEvent("ad:viewability", {
      detail: {
        type: t,
        adId: e,
        metrics: { ...i },
        timestamp: Date.now()
      }
    });
    window.dispatchEvent(s);
  }
};
et.config = It, et.trackedAds = /* @__PURE__ */ new Map();
let Q = et;
const lt = 3e4, Ht = {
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
    this.config = { ...Ht, ...t }, this.config.interval < lt && (this.config.interval = lt);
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
    if (e - i < lt)
      return !1;
    window.lastAdRefresh = e;
    let r = t || window.dreamsSlotsToUpdate || [];
    this.config.viewabilityGated && !t && (r = r.filter((a) => {
      try {
        return this.viewableSlots.has(a.getSlotElementId());
      } catch {
        return !1;
      }
    })), this.config.backfillOnly && (r = r.filter((a) => {
      try {
        return this.lastRenderBackfill.get(a.getSlotElementId()) === !0;
      } catch {
        return !1;
      }
    }));
    const o = this.config.maxRefreshes;
    o > 0 && (r = r.filter((a) => {
      try {
        const h = a.getSlotElementId();
        return (this.refreshCounts.get(h) || 0) < o;
      } catch {
        return !1;
      }
    }));
    const d = r.length;
    if (d === 0)
      return !1;
    for (const a of r)
      try {
        const h = a.getSlotElementId(), c = (this.refreshCounts.get(h) || 0) + 1;
        this.refreshCounts.set(h, c), a.setConfig({ targeting: { refresh_count: String(c) } });
      } catch {
      }
    try {
      return window.googletag.pubads().refresh(r, {
        changeCorrelator: !1
      }), this.dispatchEvent("refresh", void 0, d), !0;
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
E.config = Ht, E.refreshTimer = null, E.running = !1, E.viewableSlots = /* @__PURE__ */ new Set(), E.refreshCounts = /* @__PURE__ */ new Map(), E.lastRenderBackfill = /* @__PURE__ */ new Map();
let G = E;
const Ue = 300, Ie = /^[A-Za-z0-9_-]{67,124}$/, He = [
  "restrictDataProcessing",
  "childDirectedTreatment",
  "underAgeOfConsent",
  "nonPersonalizedAds",
  "limitedAds"
];
class nt {
  static #e = null;
  static #i = !1;
  static #t = null;
  static #o = [];
  static #s = 0;
  static #a = !1;
  static #l = !1;
  /**
   * Run `fn` now when no endpoint is configured; otherwise once the current
   * pageview's IP has been set or skipped, in the order `run()` was called.
   * Never throws or rejects.
   */
  static run(t) {
    this.#u();
    const e = this.#r();
    if (!e) {
      this.#c(), t();
      return;
    }
    this.#o.push(t), this.#i ? this.#n() : this.#e ??= this.#h(e, this.#s);
  }
  /**
   * Start a new pageview; called on SPA navigation. Aborts the request in
   * flight, and callbacks still waiting move to a fresh request.
   */
  static reset() {
    this.#d();
    const t = this.#r();
    this.#o.length && (t ? this.#e = this.#h(t, this.#s) : this.#n());
  }
  static #u() {
    this.#l || (this.#l = !0, g.onChange(() => {
      this.#r() || this.#c();
    }));
  }
  static #d() {
    this.#s++, this.#t?.abort(), this.#t = null, this.#e = null, this.#i = !1;
  }
  static #c() {
    (this.#e || this.#i) && this.#d(), this.#a && this.#p(null), this.#n();
  }
  static #n() {
    for (const t of this.#o.splice(0))
      try {
        t();
      } catch (e) {
        u.error("ad callback failed", e);
      }
  }
  static #r() {
    if (!g.isInitialized()) return null;
    const t = g.getIpEndpoint();
    if (!t) return null;
    const e = g.getPrivacy();
    return He.some((i) => e?.[i]) ? null : t;
  }
  static async #h(t, e) {
    let i = null;
    try {
      i = await this.#g(t);
    } catch (s) {
      u.error("ipAddress request failed", s);
    }
    e === this.#s && (this.#i = !0, this.#p(this.#r() ? i : null), this.#n());
  }
  static #p(t) {
    try {
      window.googletag = window.googletag || { cmd: [] }, window.googletag.cmd.push(() => {
        try {
          window.googletag.setConfig({ ipAddress: t });
        } catch (e) {
          u.warn("setConfig({ ipAddress }) failed", e);
        }
      }), this.#a = t !== null;
    } catch (e) {
      u.warn("googletag.cmd.push failed", e);
    }
  }
  static async #g(t) {
    if (typeof fetch != "function" || typeof AbortController != "function")
      return null;
    const e = new AbortController();
    this.#t = e;
    let i;
    const s = new Promise((r) => {
      i = setTimeout(() => {
        e.abort(), r(null);
      }, Ue);
    });
    try {
      return await Promise.race([this.#f(t, e.signal), s]);
    } finally {
      clearTimeout(i), this.#t === e && (this.#t = null);
    }
  }
  static async #f(t, e) {
    try {
      const i = await fetch(t, {
        mode: "same-origin",
        credentials: "same-origin",
        cache: "no-store",
        signal: e
      });
      if (i.status !== 200) return null;
      const r = (await i.json())?.ip;
      return typeof r == "string" && Ie.test(r) ? r : null;
    } catch {
      return null;
    }
  }
}
var Le = Object.defineProperty, Re = Object.getOwnPropertyDescriptor, Y = (n, t, e, i) => {
  for (var s = i > 1 ? void 0 : i ? Re(t, e) : t, r = n.length - 1, o; r >= 0; r--)
    (o = n[r]) && (s = (i ? o(t, e, s) : o(s)) || s);
  return i && s && Le(t, e, s), s;
};
const Ve = `
dreams-ad-skeleton { display: block; }
.dae-skeleton { position: relative; overflow: hidden; background: var(--dreams-skeleton-bg, #f0f0f0); border-radius: var(--dreams-skeleton-radius, 4px); max-width: 100%; }
.dae-skeleton::after { content: ""; position: absolute; top: 0; left: 0; right: 0; bottom: 0; background: linear-gradient(90deg, transparent 0%, var(--dreams-skeleton-shine, rgba(255,255,255,0.6)) 50%, transparent 100%); animation: dae-shimmer 1.5s infinite; }
@keyframes dae-shimmer { 0% { transform: translateX(-100%); } 100% { transform: translateX(100%); } }
.dae-skeleton-label { position: absolute; bottom: 8px; left: 50%; transform: translateX(-50%); font-size: 10px; color: var(--dreams-skeleton-label-color, #999); font-family: system-ui, -apple-system, sans-serif; }
`;
let Lt = !1;
function Be() {
  if (Lt || typeof document > "u") return;
  const n = document.createElement("style");
  n.textContent = Ve, document.head.appendChild(n), Lt = !0;
}
let R = class extends I {
  constructor() {
    super(...arguments), this.width = 300, this.height = 250, this.showLabel = !1, this.label = "Ad";
  }
  createRenderRoot() {
    return this;
  }
  connectedCallback() {
    super.connectedCallback(), Be();
  }
  render() {
    return x`
      <div
        class="dae-skeleton"
        style="width: ${this.width}px; height: ${this.height}px;"
      >
        ${this.showLabel ? x`<span class="dae-skeleton-label">${this.label}</span>` : ""}
      </div>
    `;
  }
};
Y([
  f({ type: Number })
], R.prototype, "width", 2);
Y([
  f({ type: Number })
], R.prototype, "height", 2);
Y([
  f({ type: Boolean })
], R.prototype, "showLabel", 2);
Y([
  f({ type: String })
], R.prototype, "label", 2);
R = Y([
  Wt("dreams-ad-skeleton")
], R);
function Ye(n, t) {
  const e = t >= 1280, i = t >= 728;
  switch (n) {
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
var Me = Object.defineProperty, Oe = Object.getOwnPropertyDescriptor, Jt = (n) => {
  throw TypeError(n);
}, m = (n, t, e, i) => {
  for (var s = i > 1 ? void 0 : i ? Oe(t, e) : t, r = n.length - 1, o; r >= 0; r--)
    (o = n[r]) && (s = (i ? o(t, e, s) : o(s)) || s);
  return i && s && Me(t, e, s), s;
}, je = (n, t, e) => t.has(n) || Jt("Cannot " + e), De = (n, t, e) => t.has(n) ? Jt("Cannot add the same private member more than once") : t instanceof WeakSet ? t.add(n) : t.set(n, e), $ = (n, t, e) => (je(n, t, "access private method"), e), y, Xt, Zt, Nt, mt, wt, Qt, te, ee, ie;
let Rt = !1;
const qe = "#google_vignette";
function Fe() {
  if (Rt || typeof document > "u") return;
  const n = document.createElement("style");
  n.textContent = xe, document.head.appendChild(n), Rt = !0;
}
let l = class extends I {
  constructor() {
    super(...arguments), De(this, y), this.gptSlot = null, this.slotRenderHandler = null, this.impressionViewableHandler = null, this.slotVisibilityHandler = null, this.slotRequestedHandler = null, this.slotResponseHandler = null, this.slotOnloadHandler = null, this.pendingBidsTimeout = null, this.lastVisibilityPct = -1, this.networkId = "", this.adUnit = "", this.divId = "", this.adSlot = "", this.mapping = [], this.sizing = [], this.targeting = [], this.autoTargeting = !1, this.resolvedTargeting = [], this.refresh = !1, this.enableTitle = !1, this.apstag = !1, this.pubId = "", this.bidTimeout = 2e3, this.prebid = !1, this.prebidConfig = "", this.bidders = [], this.title = "Publicidad", this.trackViewability = !1, this.showSkeleton = !1, this.ready = !1;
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
    const n = g.isInitialized() ? g.getNavigationScope() : "href", t = location.origin + location.pathname;
    if (n === "path") return t;
    if (n === "path+search") return t + location.search;
    const e = location.hash === qe ? "" : location.hash;
    return t + location.search + e;
  }
  /**
   * Set up global navigation listeners for SPA support
   */
  static _setupNavigationListeners() {
    if (l.navigationListenersAttached || typeof window > "u") return;
    window.addEventListener("popstate", l._handleNavigation), window.addEventListener("hashchange", l._handleNavigation);
    const n = history.pushState.bind(history), t = history.replaceState.bind(history);
    history.pushState = (...e) => {
      n(...e), l._handleNavigation();
    }, history.replaceState = (...e) => {
      t(...e), l._handleNavigation();
    }, l.navigationListenersAttached = !0;
  }
  connectedCallback() {
    super.connectedCallback(), Fe(), l.initialized ? (l._handleNavigation(), l.configApplied && nt.run(
      () => window.googletag.cmd.push(() => $(this, y, mt).call(this))
    )) : ($(this, y, Xt).call(this), l.initialized = !0, l.old_url = l._navigationKey());
  }
  disconnectedCallback() {
    if (super.disconnectedCallback(), this.trackViewability && this.divId && Q.untrack(this.divId), this.pendingBidsTimeout && (clearTimeout(this.pendingBidsTimeout), this.pendingBidsTimeout = null), window.googletag?.pubads) {
      const n = window.googletag.pubads();
      this.slotRenderHandler && (n.removeEventListener("slotRenderEnded", this.slotRenderHandler), this.slotRenderHandler = null), this.impressionViewableHandler && (n.removeEventListener(
        "impressionViewable",
        this.impressionViewableHandler
      ), this.impressionViewableHandler = null), this.slotVisibilityHandler && (n.removeEventListener(
        "slotVisibilityChanged",
        this.slotVisibilityHandler
      ), this.slotVisibilityHandler = null), this.slotRequestedHandler && (n.removeEventListener(
        "slotRequested",
        this.slotRequestedHandler
      ), this.slotRequestedHandler = null), this.slotResponseHandler && (n.removeEventListener(
        "slotResponseReceived",
        this.slotResponseHandler
      ), this.slotResponseHandler = null), this.slotOnloadHandler && (n.removeEventListener("slotOnload", this.slotOnloadHandler), this.slotOnloadHandler = null);
    }
    if (this.gptSlot) {
      if (window.dreamsAllSlots) {
        const n = window.dreamsAllSlots.indexOf(this.gptSlot);
        n > -1 && window.dreamsAllSlots.splice(n, 1);
      }
      if (window.dreamsSlotsToUpdate) {
        const n = window.dreamsSlotsToUpdate.indexOf(this.gptSlot);
        n > -1 && window.dreamsSlotsToUpdate.splice(n, 1);
      }
      window.googletag?.destroySlots && window.googletag.destroySlots([this.gptSlot]), this.gptSlot = null;
    }
  }
  async firstUpdated() {
    if (await $(this, y, Zt).call(this), !this.divId) {
      const n = typeof crypto < "u" && crypto.randomUUID ? crypto.randomUUID() : Math.random().toString(36).slice(2) + Date.now().toString(36);
      this.divId = `div-gpt-ad-${this.adUnit}-${n}`;
    }
    if (await $(this, y, Nt).call(this), this.apstag && this.pubId && !l.initialized_aps)
      if (typeof window.apstag?.init == "function")
        try {
          window.apstag.init({
            pubID: this.pubId,
            adServer: "googletag",
            bidTimeout: this.bidTimeout
          }), l.initialized_aps = !0;
        } catch (n) {
          this.apstag = !1, u.dispatchAdError(this, {
            slotId: this.divId,
            adUnit: this.adUnit,
            phase: "apstag-init",
            error: n instanceof Error ? n : String(n),
            recoverable: !0
          });
        }
      else
        this.apstag = !1;
    if (this.prebid && !l.initialized_prebid)
      if (typeof window.pbjs?.que?.push == "function")
        try {
          window.pbjs.que.push(() => {
            try {
              if (this.prebidConfig) {
                const n = typeof this.prebidConfig == "string" ? JSON.parse(this.prebidConfig) : this.prebidConfig;
                window.pbjs.setConfig(n);
              }
              window.pbjs.onEvent("bidWon", (n) => {
                window.dataLayer = window.dataLayer || [], window.dataLayer.push({
                  event: "prebid_bid_won",
                  bidder: n.bidderCode,
                  cpm: n.cpm,
                  currency: n.currency,
                  ad_unit: n.adUnitCode,
                  size: n.size
                });
              });
            } catch (n) {
              u.dispatchAdError(this, {
                slotId: this.divId,
                adUnit: this.adUnit,
                phase: "prebid-init",
                error: n instanceof Error ? n : String(n),
                recoverable: !0
              });
            }
          }), l.initialized_prebid = !0;
        } catch (n) {
          this.prebid = !1, u.dispatchAdError(this, {
            slotId: this.divId,
            adUnit: this.adUnit,
            phase: "prebid-init",
            error: n instanceof Error ? n : String(n),
            recoverable: !0
          });
        }
      else
        this.prebid = !1;
    this.ready = !0, await this.updateComplete, $(this, y, Qt).call(this);
  }
  render() {
    return this.ready ? x`
			<div class="dae-container">
				${this.enableTitle ? x`<span class="dae-label">${this.title}</span>` : ""}
				${this.showSkeleton ? x`<dreams-ad-skeleton
              width="${$(this, y, ee).call(this)}"
              height="${$(this, y, ie).call(this)}"
            ></dreams-ad-skeleton>` : x`<div class="dae-loader" data-ad-loader="${this.divId}"></div>`}
				<div
					class="dae-serving"
					data-post-id="${this.divId}"
					data-tag="${this.adUnit}"
					data-refresh="${this.refresh ? "true" : "false"}"
				>
				</div>
			</div>
		` : x``;
  }
};
y = /* @__PURE__ */ new WeakSet();
Xt = function() {
  window.googletag = window.googletag || { cmd: [] };
  const n = () => {
    window.googletag.cmd.push(() => {
      if (window.dreamsAllSlots = window.dreamsAllSlots || [], window.dreamsSlotsToUpdate = window.dreamsSlotsToUpdate || [], window.googletag.pubadsReady === !0) return;
      g.isInitialized() && g.getLazyLoad() || window.googletag.pubads().disableInitialLoad(), typeof window.googletag.setConfig == "function" ? window.googletag.setConfig({ singleRequest: !0 }) : window.googletag.pubads().enableSingleRequest(), window.googletag.enableServices();
    });
  }, t = () => {
    g.isInitialized() && (l.configApplied || (l.configApplied = !0, window.googletag.cmd.push(() => {
      const e = {}, i = g.getLazyLoad();
      i && (e.lazyLoad = i), g.getThreadYield() && (e.threadYield = "ENABLED_ALL_SLOTS");
      const s = g.getCollapseEmptyDivs();
      s !== "DISABLED" && (e.collapseDiv = s);
      const r = g.getTargeting();
      r && (e.targeting = r), Object.keys(e).length > 0 && (typeof window.googletag.setConfig == "function" ? window.googletag.setConfig(e) : i && window.googletag.pubads().enableLazyLoad(i)), g.getCentering() && window.googletag.pubads().setCentering(!0);
      const o = g.getPrivacy();
      o && window.googletag.pubads().setPrivacySettings(o);
    }), nt.run(
      () => window.googletag.cmd.push(() => $(this, y, mt).call(this))
    )));
  };
  n(), g.isInitialized() ? t() : g.whenReady().then(t).catch(() => {
  }), l._setupNavigationListeners();
};
Zt = async function() {
  if (this.adSlot === "interstitial") {
    u.warn(
      '<dreams-ad-engine ad-slot="interstitial"> is deprecated. Configure interstitials via DreamsAdConfig.init({ interstitial: { enabled: true } }).'
    );
    return;
  }
  if (this.adSlot) {
    await g.whenReady();
    const n = g.getSlot(this.adSlot);
    n && (this.networkId || (this.networkId = g.getNetworkId()), this.adUnit || (this.adUnit = g.buildAdUnit(this.adSlot)), (!this.mapping || this.mapping.length === 0) && (this.mapping = n.mapping), (!this.sizing || this.sizing.length === 0) && (this.sizing = n.sizing), this.pubId || (this.pubId = g.getPubId() || ""), this.pubId && (this.apstag = !0));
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
Nt = async function() {
  if (this.autoTargeting)
    try {
      const n = await N.getTargeting();
      this.resolvedTargeting = n.targeting, n.source === "timeout" && u.dispatchAdError(this, {
        slotId: this.divId,
        adUnit: this.adUnit,
        phase: "targeting-resolution",
        error: "window.dfp[@context] not present after retry budget",
        recoverable: !0
      });
    } catch (n) {
      this.resolvedTargeting = [], u.dispatchAdError(this, {
        slotId: this.divId,
        adUnit: this.adUnit,
        phase: "targeting-resolution",
        error: n instanceof Error ? n : String(n),
        recoverable: !0
      });
    }
  else this.targeting && this.targeting.length > 0 && (this.resolvedTargeting = this.targeting);
};
mt = function() {
  if (l.outOfPageRegistered) return;
  l.outOfPageRegistered = !0;
  const n = g.getNetworkId(), t = g.getSitePrefix(), e = `/${n}/${t}-is-i`, i = (o, d) => {
    try {
      const a = window.googletag.defineOutOfPageSlot(o, d);
      a && (a.addService(window.googletag.pubads()), window.dreamsAllSlots.push(a));
    } catch (a) {
      u.dispatchAdError(this, {
        slotId: "",
        adUnit: o,
        phase: "out-of-page-define",
        error: a instanceof Error ? a : String(a),
        recoverable: !1
      });
    }
  }, s = g.getInterstitial();
  s?.enabled && i(
    s.adUnit ? `/${n}/${s.adUnit}` : e,
    window.googletag.enums.OutOfPageFormat.INTERSTITIAL
  );
  const r = g.getAnchor();
  if (r?.enabled) {
    const o = r.adUnit ? `/${n}/${r.adUnit}` : `/${n}/${t}-is-a`;
    (r.position === "top" || r.position === "both") && i(o, window.googletag.enums.OutOfPageFormat.TOP_ANCHOR), (r.position === "bottom" || r.position === "both") && i(
      o,
      window.googletag.enums.OutOfPageFormat.BOTTOM_ANCHOR
    );
  }
};
wt = function() {
  const n = (t) => {
    let e = 0;
    for (const i of t) {
      const s = i[1];
      typeof s == "number" && s > 1 && (e = Math.max(e, s));
    }
    return e;
  };
  if (this.mapping && this.mapping.length > 0) {
    const t = typeof window < "u" ? window.innerWidth : 0;
    let e = null;
    for (const i of this.mapping)
      i.viewport[0] <= t && (!e || i.viewport[0] > e.viewport[0]) && (e = i);
    if (e) {
      const i = n(e.sizing);
      if (i > 0) return i;
    }
  }
  if (this.sizing && this.sizing.length > 0) {
    const t = n(this.sizing);
    if (t > 0) return t;
  }
  return 2;
};
Qt = function() {
  const n = `/${this.networkId}/${this.adUnit}`, t = this.divId, e = document.createElement("div");
  e.id = t, e.setAttribute("data-ad", this.divId), e.setAttribute("role", "complementary"), e.setAttribute("aria-label", "Advertisement"), e.classList.add("dae-slot"), e.style.cssText = "width:100%";
  const i = $(this, y, wt).call(this), s = this.querySelector(".dae-serving");
  s instanceof HTMLElement ? (s.style.minHeight = `${i}px`, s.appendChild(e)) : this.appendChild(e);
  let r = !1;
  nt.run(() => {
    r && !this.isConnected || $(this, y, te).call(this, n, t);
  }), r = !0;
};
te = function(n, t) {
  setTimeout(() => {
    try {
      if (!window.googletag?.cmd?.push) {
        u.dispatchAdError(this, {
          slotId: t,
          adUnit: n,
          phase: "slot-define",
          error: "googletag.cmd not available",
          recoverable: !1
        });
        return;
      }
      window.googletag.cmd.push(() => {
        if (!document.getElementById(t)) {
          u.dispatchAdError(this, {
            slotId: t,
            adUnit: n,
            phase: "slot-display",
            error: `Slot div ${t} not in DOM, aborting`,
            recoverable: !1
          });
          return;
        }
        let e;
        try {
          e = window.googletag.defineSlot(n, this.sizing, t).addService(window.googletag.pubads());
        } catch (s) {
          u.dispatchAdError(this, {
            slotId: t,
            adUnit: n,
            phase: "slot-define",
            error: s instanceof Error ? s : String(s),
            recoverable: !1
          });
          return;
        }
        if (this.resolvedTargeting.length > 0) {
          const s = {};
          for (const r of this.resolvedTargeting)
            s[r.key] = r.value;
          try {
            e.setConfig({ targeting: s });
          } catch (r) {
            u.dispatchAdError(this, {
              slotId: t,
              adUnit: n,
              phase: "targeting-resolution",
              error: r instanceof Error ? r : String(r),
              recoverable: !0
            });
          }
        }
        this.slotRenderHandler = (s) => {
          if (s.slot.getSlotElementId() !== t) return;
          const r = this.querySelector(".dae-loader");
          r instanceof HTMLElement && (r.style.display = "none");
          const o = this.querySelector("dreams-ad-skeleton");
          o instanceof HTMLElement && (o.style.display = "none");
          const d = document.getElementById(t), a = s.size?.length === 2 && s.size[0] <= 1 && s.size[1] <= 1;
          if (s.isEmpty || a) {
            if (!(g.isInitialized() && g.getKeepEmptyReserve())) {
              d instanceof HTMLElement && (d.style.minHeight = "0");
              const c = this.querySelector(".dae-serving");
              c instanceof HTMLElement && (c.style.minHeight = "0");
            }
          } else if (d instanceof HTMLElement) {
            if (s.size?.length === 2) {
              const [h, c] = s.size;
              if (h > 1 && c > 1) {
                d.style.minHeight = `${c}px`;
                const p = d.querySelector("iframe");
                p && (p.style.width = `${h}px`, p.style.height = `${c}px`);
              }
            }
            typeof ResizeObserver < "u" && requestAnimationFrame(() => {
              const h = d.querySelector("iframe");
              if (h) {
                const c = new ResizeObserver((p) => {
                  for (const v of p) {
                    const { width: S, height: _ } = v.contentRect;
                    S > 1 && _ > 1 && (d.style.minHeight = `${_}px`, c.disconnect());
                  }
                });
                c.observe(h), setTimeout(() => c.disconnect(), 1e4);
              }
            });
          }
          if (G.markRendered(
            t,
            s.isBackfill === !0
          ), this.dispatchEvent(
            new CustomEvent("ad:rendered", {
              bubbles: !0,
              detail: {
                isEmpty: s.isEmpty,
                size: s.size ?? null,
                advertiserId: s.advertiserId ?? null,
                creativeId: s.creativeId ?? null,
                lineItemId: s.lineItemId ?? null,
                isBackfill: s.isBackfill ?? !1,
                slotId: t,
                adUnit: n
              }
            })
          ), this.trackViewability && !s.isEmpty) {
            const h = document.getElementById(t);
            h instanceof HTMLElement && Q.track(
              h,
              t,
              this.adSlot || this.adUnit
            );
          }
        }, window.googletag.pubads().addEventListener("slotRenderEnded", this.slotRenderHandler), this.impressionViewableHandler = (s) => {
          s.slot.getSlotElementId() === t && (G.markViewable(t), this.dispatchEvent(
            new CustomEvent("ad:viewable", {
              bubbles: !0,
              detail: { slotId: t, adUnit: n }
            })
          ));
        }, window.googletag.pubads().addEventListener(
          "impressionViewable",
          this.impressionViewableHandler
        ), this.slotVisibilityHandler = (s) => {
          if (s.slot.getSlotElementId() !== t) return;
          const r = s.inViewPercentage, o = Math.floor(r / 25) * 25, d = Math.floor(this.lastVisibilityPct / 25) * 25;
          o === d && this.lastVisibilityPct >= 0 || (this.lastVisibilityPct = r, this.dispatchEvent(
            new CustomEvent("ad:visibility", {
              bubbles: !0,
              detail: {
                slotId: t,
                adUnit: n,
                inViewPercentage: r
              }
            })
          ));
        }, window.googletag.pubads().addEventListener(
          "slotVisibilityChanged",
          this.slotVisibilityHandler
        ), this.slotRequestedHandler = (s) => {
          s.slot.getSlotElementId() === t && this.dispatchEvent(
            new CustomEvent("ad:requested", {
              bubbles: !0,
              detail: { slotId: t, adUnit: n }
            })
          );
        }, window.googletag.pubads().addEventListener("slotRequested", this.slotRequestedHandler), this.slotResponseHandler = (s) => {
          s.slot.getSlotElementId() === t && this.dispatchEvent(
            new CustomEvent("ad:response", {
              bubbles: !0,
              detail: { slotId: t, adUnit: n }
            })
          );
        }, window.googletag.pubads().addEventListener(
          "slotResponseReceived",
          this.slotResponseHandler
        ), this.slotOnloadHandler = (s) => {
          s.slot.getSlotElementId() === t && this.dispatchEvent(
            new CustomEvent("ad:loaded", {
              bubbles: !0,
              detail: { slotId: t, adUnit: n }
            })
          );
        }, window.googletag.pubads().addEventListener("slotOnload", this.slotOnloadHandler);
        try {
          const s = window.googletag.sizeMapping();
          this.mapping.forEach((r) => {
            s.addSize(r.viewport, r.sizing);
          }), e.defineSizeMapping(s.build());
        } catch (s) {
          u.dispatchAdError(this, {
            slotId: t,
            adUnit: n,
            phase: "size-mapping",
            error: s instanceof Error ? s : String(s),
            recoverable: !0
          });
        }
        this.gptSlot = e, this.refresh && window.dreamsSlotsToUpdate.push(e), window.dreamsAllSlots.push(e);
        try {
          window.googletag.display(t);
        } catch (s) {
          u.dispatchAdError(this, {
            slotId: t,
            adUnit: n,
            phase: "slot-display",
            error: s instanceof Error ? s : String(s),
            recoverable: !1
          });
          return;
        }
        if (!(g.isInitialized() && !!g.getLazyLoad())) {
          const s = this.apstag && this.pubId && typeof window.apstag?.fetchBids == "function", r = this.prebid && Array.isArray(this.bidders) && this.bidders.length > 0 && typeof window.pbjs?.requestBids == "function";
          if (!s && !r)
            try {
              window.googletag.pubads().refresh([e]);
            } catch (o) {
              u.dispatchAdError(this, {
                slotId: t,
                adUnit: n,
                phase: "slot-refresh",
                error: o instanceof Error ? o : String(o),
                recoverable: !1
              });
            }
          else {
            const o = this.bidTimeout || 2e3;
            let d = !1;
            const a = () => {
              d || (d = !0, this.pendingBidsTimeout && (clearTimeout(this.pendingBidsTimeout), this.pendingBidsTimeout = null), window.googletag.cmd.push(() => {
                if (r)
                  try {
                    window.pbjs.setTargetingForGPTAsync([t]);
                  } catch (c) {
                    u.dispatchAdError(this, {
                      slotId: t,
                      adUnit: n,
                      phase: "prebid-init",
                      error: c instanceof Error ? c : String(c),
                      recoverable: !0
                    });
                  }
                if (s)
                  try {
                    window.apstag.setDisplayBids();
                  } catch (c) {
                    u.dispatchAdError(this, {
                      slotId: t,
                      adUnit: n,
                      phase: "apstag-init",
                      error: c instanceof Error ? c : String(c),
                      recoverable: !0
                    });
                  }
                try {
                  window.googletag.pubads().refresh([e]);
                } catch (c) {
                  u.dispatchAdError(this, {
                    slotId: t,
                    adUnit: n,
                    phase: "slot-refresh",
                    error: c instanceof Error ? c : String(c),
                    recoverable: !1
                  });
                }
              }));
            };
            this.pendingBidsTimeout = setTimeout(
              a,
              o + 500
            );
            const h = [];
            s && h.push(
              new Promise((c) => {
                window.apstag.fetchBids(
                  {
                    slots: [
                      {
                        slotID: t,
                        slotName: n,
                        sizes: this.sizing
                      }
                    ]
                  },
                  () => c()
                );
              })
            ), r && h.push(
              new Promise((c) => {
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
                      bidsBackHandler: () => c()
                    });
                  } catch (p) {
                    u.dispatchAdError(this, {
                      slotId: t,
                      adUnit: n,
                      phase: "prebid-init",
                      error: p instanceof Error ? p : String(p),
                      recoverable: !0
                    }), c();
                  }
                });
              })
            ), Promise.all(h).then(a);
          }
        }
      });
    } catch (e) {
      u.dispatchAdError(this, {
        slotId: t,
        adUnit: n,
        phase: "slot-define",
        error: e instanceof Error ? e : String(e),
        recoverable: !1
      });
    }
  }, 0);
};
ee = function() {
  const n = typeof window < "u" ? window.innerWidth : 320;
  return n >= 1280 ? 970 : n >= 728 ? 728 : 320;
};
ie = function() {
  return $(this, y, wt).call(this);
};
l.initialized = !1;
l.old_url = "";
l.initialized_aps = !1;
l.initialized_prebid = !1;
l.configApplied = !1;
l.navigationListenersAttached = !1;
l.outOfPageRegistered = !1;
l._handleNavigation = () => {
  const n = l._navigationKey();
  l.old_url !== n && (window.googletag?.destroySlots && window.dreamsAllSlots?.length > 0 && (window.googletag.destroySlots(window.dreamsAllSlots), window.googletag.pubads().updateCorrelator()), l.old_url = n, window.dreamsAllSlots = [], window.dreamsSlotsToUpdate = [], l.outOfPageRegistered = !1, N.clearCache(), G.resetPageview(), nt.reset());
};
m([
  f({ type: String })
], l.prototype, "networkId", 2);
m([
  f({ type: String })
], l.prototype, "adUnit", 2);
m([
  f({ type: String })
], l.prototype, "divId", 2);
m([
  f({ type: String, attribute: "ad-slot" })
], l.prototype, "adSlot", 2);
m([
  f({ type: Array })
], l.prototype, "mapping", 2);
m([
  f({ type: Array })
], l.prototype, "sizing", 2);
m([
  f({ type: Array })
], l.prototype, "targeting", 2);
m([
  f({ type: Boolean, reflect: !0 })
], l.prototype, "autoTargeting", 2);
m([
  Kt()
], l.prototype, "resolvedTargeting", 2);
m([
  f({ type: Boolean, reflect: !0 })
], l.prototype, "refresh", 2);
m([
  f({ type: Boolean, reflect: !0 })
], l.prototype, "enableTitle", 2);
m([
  f({ type: Boolean, reflect: !0 })
], l.prototype, "apstag", 2);
m([
  f({ type: String })
], l.prototype, "pubId", 2);
m([
  f({ type: Number })
], l.prototype, "bidTimeout", 2);
m([
  f({ type: Boolean, reflect: !0 })
], l.prototype, "prebid", 2);
m([
  f({ type: String })
], l.prototype, "prebidConfig", 2);
m([
  f({ type: Array })
], l.prototype, "bidders", 2);
m([
  f({ type: String })
], l.prototype, "title", 2);
m([
  f({ type: Boolean, reflect: !0 })
], l.prototype, "trackViewability", 2);
m([
  f({ type: Boolean, reflect: !0 })
], l.prototype, "showSkeleton", 2);
m([
  Kt()
], l.prototype, "ready", 2);
l = m([
  Wt("dreams-ad-engine")
], l);
const Vt = {
  enabled: !0,
  addBodyClass: !0,
  bodyClass: "ad-blocker-detected",
  timeout: 1e3
}, O = class O {
  /**
   * Configure the ad block detector
   */
  static configure(t) {
    this.config = { ...Vt, ...t };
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
O.config = Vt, O.detected = null, O.detecting = null;
let Bt = O;
const Mt = {
  enabled: !1,
  positions: [],
  minViewportHeight: 768,
  topOffset: 80,
  headerSelector: null,
  smoothTransition: !0,
  transitionDuration: 150
}, j = class j {
  /**
   * Configure the sticky manager
   */
  static configure(t) {
    this.config = { ...Mt, ...t };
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
    const s = t.querySelector(
      '[class*="ad-serving"]'
    );
    if (!s) return !1;
    const r = this.getTopOffset();
    this.config.smoothTransition && (s.style.transition = `top ${this.config.transitionDuration}ms ease-out`), s.style.position = "sticky", s.style.top = `${r}px`, s.style.alignSelf = "flex-start", s.style.zIndex = "10";
    const o = {
      adId: e,
      position: i,
      stickyTime: 0,
      totalTime: 0,
      isCurrentlySticky: !1
    }, d = () => this.handleScroll(e, r), a = {
      element: s,
      container: t,
      metrics: o,
      startTime: Date.now(),
      stickyStartTime: null,
      scrollHandler: d
    };
    return this.stickyAds.set(e, a), window.addEventListener("scroll", d, { passive: !0 }), !0;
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
j.config = Mt, j.stickyAds = /* @__PURE__ */ new Map(), j.lastScrollTime = 0;
let Ot = j;
export {
  Bt as AdBlockDetector,
  Pe as DEFAULT_SLOTS,
  l as DreamsAdComponent,
  g as DreamsAdConfig,
  R as DreamsAdSkeleton,
  N as DreamsTargetingService,
  nt as IpAddressService,
  u as Logger,
  G as RefreshManager,
  Ot as StickyManager,
  Q as ViewabilityService,
  Ye as getSkeletonDimensions
};
