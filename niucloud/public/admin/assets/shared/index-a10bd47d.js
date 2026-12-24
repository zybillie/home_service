import { defineComponent as Bi, computed as Ui, ref as $t, onMounted as Vi, resolveComponent as Wi, openBlock as Fi, createElementBlock as Ki, Fragment as qi, createVNode as Xn, createElementVNode as zi } from "vue";
import { gN as Gi, gO as Zi, i as Yn } from "./core-shared-11da37b5.js";
import "@element-plus/icons-vue";
import "axios";
import "element-plus";
import "vue-i18n";
import "pinia";
import "vue-router";
var xt = {}, Ji = {
  get exports() {
    return xt;
  },
  set exports(it) {
    xt = it;
  }
};
/*!
 * Vditor v3.11.3 - A markdown editor written in TypeScript.
 *
 * MIT License
 *
 * Copyright (c) 2018-present B3log 开源, b3log.org
 *
 * Permission is hereby granted, free of charge, to any person obtaining a copy
 * of this software and associated documentation files (the "Software"), to deal
 * in the Software without restriction, including without limitation the rights
 * to use, copy, modify, merge, publish, distribute, sublicense, and/or sell
 * copies of the Software, and to permit persons to whom the Software is
 * furnished to do so, subject to the following conditions:
 *
 * The above copyright notice and this permission notice shall be included in all
 * copies or substantial portions of the Software.
 *
 * THE SOFTWARE IS PROVIDED "AS IS", WITHOUT WARRANTY OF ANY KIND, EXPRESS OR
 * IMPLIED, INCLUDING BUT NOT LIMITED TO THE WARRANTIES OF MERCHANTABILITY,
 * FITNESS FOR A PARTICULAR PURPOSE AND NONINFRINGEMENT. IN NO EVENT SHALL THE
 * AUTHORS OR COPYRIGHT HOLDERS BE LIABLE FOR ANY CLAIM, DAMAGES OR OTHER
 * LIABILITY, WHETHER IN AN ACTION OF CONTRACT, TORT OR OTHERWISE, ARISING FROM,
 * OUT OF OR IN CONNECTION WITH THE SOFTWARE OR THE USE OR OTHER DEALINGS IN THE
 * SOFTWARE.
 *
 */
(function(it, en) {
  (function(at, Y) {
    it.exports = Y();
  })(Zi, function() {
    return (
      /******/
      (() => {
        var Xe = {
          /***/
          132: (
            /***/
            (G) => {
              var E = function() {
                this.Diff_Timeout = 1, this.Diff_EditCost = 4, this.Match_Threshold = 0.5, this.Match_Distance = 1e3, this.Patch_DeleteThreshold = 0.5, this.Patch_Margin = 4, this.Match_MaxBits = 32;
              }, _ = -1, H = 1, A = 0;
              E.Diff = function(c, h) {
                return [c, h];
              }, E.prototype.diff_main = function(c, h, l, g) {
                typeof g > "u" && (this.Diff_Timeout <= 0 ? g = Number.MAX_VALUE : g = new Date().getTime() + this.Diff_Timeout * 1e3);
                var b = g;
                if (c == null || h == null)
                  throw new Error("Null input. (diff_main)");
                if (c == h)
                  return c ? [new E.Diff(A, c)] : [];
                typeof l > "u" && (l = !0);
                var m = l, w = this.diff_commonPrefix(c, h), C = c.substring(0, w);
                c = c.substring(w), h = h.substring(w), w = this.diff_commonSuffix(c, h);
                var v = c.substring(c.length - w);
                c = c.substring(0, c.length - w), h = h.substring(0, h.length - w);
                var d = this.diff_compute_(c, h, m, b);
                return C && d.unshift(new E.Diff(A, C)), v && d.push(new E.Diff(A, v)), this.diff_cleanupMerge(d), d;
              }, E.prototype.diff_compute_ = function(c, h, l, g) {
                var b;
                if (!c)
                  return [new E.Diff(H, h)];
                if (!h)
                  return [new E.Diff(_, c)];
                var m = c.length > h.length ? c : h, w = c.length > h.length ? h : c, C = m.indexOf(w);
                if (C != -1)
                  return b = [new E.Diff(H, m.substring(0, C)), new E.Diff(A, w), new E.Diff(H, m.substring(C + w.length))], c.length > h.length && (b[0][0] = b[2][0] = _), b;
                if (w.length == 1)
                  return [new E.Diff(_, c), new E.Diff(H, h)];
                var v = this.diff_halfMatch_(c, h);
                if (v) {
                  var d = v[0], u = v[1], s = v[2], k = v[3], x = v[4], L = this.diff_main(d, s, l, g), D = this.diff_main(u, k, l, g);
                  return L.concat([new E.Diff(A, x)], D);
                }
                return l && c.length > 100 && h.length > 100 ? this.diff_lineMode_(c, h, g) : this.diff_bisect_(c, h, g);
              }, E.prototype.diff_lineMode_ = function(c, h, l) {
                var g = this.diff_linesToChars_(c, h);
                c = g.chars1, h = g.chars2;
                var b = g.lineArray, m = this.diff_main(c, h, !1, l);
                this.diff_charsToLines_(m, b), this.diff_cleanupSemantic(m), m.push(new E.Diff(A, ""));
                for (var w = 0, C = 0, v = 0, d = "", u = ""; w < m.length; ) {
                  switch (m[w][0]) {
                    case H:
                      v++, u += m[w][1];
                      break;
                    case _:
                      C++, d += m[w][1];
                      break;
                    case A:
                      if (C >= 1 && v >= 1) {
                        m.splice(w - C - v, C + v), w = w - C - v;
                        for (var s = this.diff_main(d, u, !1, l), k = s.length - 1; k >= 0; k--)
                          m.splice(w, 0, s[k]);
                        w = w + s.length;
                      }
                      v = 0, C = 0, d = "", u = "";
                      break;
                  }
                  w++;
                }
                return m.pop(), m;
              }, E.prototype.diff_bisect_ = function(c, h, l) {
                for (var g = c.length, b = h.length, m = Math.ceil((g + b) / 2), w = m, C = 2 * m, v = new Array(C), d = new Array(C), u = 0; u < C; u++)
                  v[u] = -1, d[u] = -1;
                v[w + 1] = 0, d[w + 1] = 0;
                for (var s = g - b, k = s % 2 != 0, x = 0, L = 0, D = 0, B = 0, K = 0; K < m && !(new Date().getTime() > l); K++) {
                  for (var $ = -K + x; $ <= K - L; $ += 2) {
                    var ae = w + $, re;
                    $ == -K || $ != K && v[ae - 1] < v[ae + 1] ? re = v[ae + 1] : re = v[ae - 1] + 1;
                    for (var me = re - $; re < g && me < b && c.charAt(re) == h.charAt(me); )
                      re++, me++;
                    if (v[ae] = re, re > g)
                      L += 2;
                    else if (me > b)
                      x += 2;
                    else if (k) {
                      var fe = w + s - $;
                      if (fe >= 0 && fe < C && d[fe] != -1) {
                        var le = g - d[fe];
                        if (re >= le)
                          return this.diff_bisectSplit_(c, h, re, me, l);
                      }
                    }
                  }
                  for (var ge = -K + D; ge <= K - B; ge += 2) {
                    var fe = w + ge, le;
                    ge == -K || ge != K && d[fe - 1] < d[fe + 1] ? le = d[fe + 1] : le = d[fe - 1] + 1;
                    for (var ke = le - ge; le < g && ke < b && c.charAt(g - le - 1) == h.charAt(b - ke - 1); )
                      le++, ke++;
                    if (d[fe] = le, le > g)
                      B += 2;
                    else if (ke > b)
                      D += 2;
                    else if (!k) {
                      var ae = w + s - ge;
                      if (ae >= 0 && ae < C && v[ae] != -1) {
                        var re = v[ae], me = w + re - ae;
                        if (le = g - le, re >= le)
                          return this.diff_bisectSplit_(c, h, re, me, l);
                      }
                    }
                  }
                }
                return [new E.Diff(_, c), new E.Diff(H, h)];
              }, E.prototype.diff_bisectSplit_ = function(c, h, l, g, b) {
                var m = c.substring(0, l), w = h.substring(0, g), C = c.substring(l), v = h.substring(g), d = this.diff_main(m, w, !1, b), u = this.diff_main(C, v, !1, b);
                return d.concat(u);
              }, E.prototype.diff_linesToChars_ = function(c, h) {
                var l = [], g = {};
                l[0] = "";
                function b(v) {
                  for (var d = "", u = 0, s = -1, k = l.length; s < v.length - 1; ) {
                    s = v.indexOf(`
`, u), s == -1 && (s = v.length - 1);
                    var x = v.substring(u, s + 1);
                    (g.hasOwnProperty ? g.hasOwnProperty(x) : g[x] !== void 0) ? d += String.fromCharCode(g[x]) : (k == m && (x = v.substring(u), s = v.length), d += String.fromCharCode(k), g[x] = k, l[k++] = x), u = s + 1;
                  }
                  return d;
                }
                var m = 4e4, w = b(c);
                m = 65535;
                var C = b(h);
                return {
                  chars1: w,
                  chars2: C,
                  lineArray: l
                };
              }, E.prototype.diff_charsToLines_ = function(c, h) {
                for (var l = 0; l < c.length; l++) {
                  for (var g = c[l][1], b = [], m = 0; m < g.length; m++)
                    b[m] = h[g.charCodeAt(m)];
                  c[l][1] = b.join("");
                }
              }, E.prototype.diff_commonPrefix = function(c, h) {
                if (!c || !h || c.charAt(0) != h.charAt(0))
                  return 0;
                for (var l = 0, g = Math.min(c.length, h.length), b = g, m = 0; l < b; )
                  c.substring(m, b) == h.substring(m, b) ? (l = b, m = l) : g = b, b = Math.floor((g - l) / 2 + l);
                return b;
              }, E.prototype.diff_commonSuffix = function(c, h) {
                if (!c || !h || c.charAt(c.length - 1) != h.charAt(h.length - 1))
                  return 0;
                for (var l = 0, g = Math.min(c.length, h.length), b = g, m = 0; l < b; )
                  c.substring(c.length - b, c.length - m) == h.substring(h.length - b, h.length - m) ? (l = b, m = l) : g = b, b = Math.floor((g - l) / 2 + l);
                return b;
              }, E.prototype.diff_commonOverlap_ = function(c, h) {
                var l = c.length, g = h.length;
                if (l == 0 || g == 0)
                  return 0;
                l > g ? c = c.substring(l - g) : l < g && (h = h.substring(0, l));
                var b = Math.min(l, g);
                if (c == h)
                  return b;
                for (var m = 0, w = 1; ; ) {
                  var C = c.substring(b - w), v = h.indexOf(C);
                  if (v == -1)
                    return m;
                  w += v, (v == 0 || c.substring(b - w) == h.substring(0, w)) && (m = w, w++);
                }
              }, E.prototype.diff_halfMatch_ = function(c, h) {
                if (this.Diff_Timeout <= 0)
                  return null;
                var l = c.length > h.length ? c : h, g = c.length > h.length ? h : c;
                if (l.length < 4 || g.length * 2 < l.length)
                  return null;
                var b = this;
                function m(L, D, B) {
                  for (var K = L.substring(B, B + Math.floor(L.length / 4)), $ = -1, ae = "", re, me, fe, le; ($ = D.indexOf(K, $ + 1)) != -1; ) {
                    var ge = b.diff_commonPrefix(L.substring(B), D.substring($)), ke = b.diff_commonSuffix(L.substring(0, B), D.substring(0, $));
                    ae.length < ke + ge && (ae = D.substring($ - ke, $) + D.substring($, $ + ge), re = L.substring(0, B - ke), me = L.substring(B + ge), fe = D.substring(0, $ - ke), le = D.substring($ + ge));
                  }
                  return ae.length * 2 >= L.length ? [re, me, fe, le, ae] : null;
                }
                var w = m(l, g, Math.ceil(l.length / 4)), C = m(l, g, Math.ceil(l.length / 2)), v;
                if (!w && !C)
                  return null;
                C ? w ? v = w[4].length > C[4].length ? w : C : v = C : v = w;
                var d, u, s, k;
                c.length > h.length ? (d = v[0], u = v[1], s = v[2], k = v[3]) : (s = v[0], k = v[1], d = v[2], u = v[3]);
                var x = v[4];
                return [d, u, s, k, x];
              }, E.prototype.diff_cleanupSemantic = function(c) {
                for (var h = !1, l = [], g = 0, b = null, m = 0, w = 0, C = 0, v = 0, d = 0; m < c.length; )
                  c[m][0] == A ? (l[g++] = m, w = v, C = d, v = 0, d = 0, b = c[m][1]) : (c[m][0] == H ? v += c[m][1].length : d += c[m][1].length, b && b.length <= Math.max(w, C) && b.length <= Math.max(v, d) && (c.splice(l[g - 1], 0, new E.Diff(_, b)), c[l[g - 1] + 1][0] = H, g--, g--, m = g > 0 ? l[g - 1] : -1, w = 0, C = 0, v = 0, d = 0, b = null, h = !0)), m++;
                for (h && this.diff_cleanupMerge(c), this.diff_cleanupSemanticLossless(c), m = 1; m < c.length; ) {
                  if (c[m - 1][0] == _ && c[m][0] == H) {
                    var u = c[m - 1][1], s = c[m][1], k = this.diff_commonOverlap_(u, s), x = this.diff_commonOverlap_(s, u);
                    k >= x ? (k >= u.length / 2 || k >= s.length / 2) && (c.splice(m, 0, new E.Diff(A, s.substring(0, k))), c[m - 1][1] = u.substring(0, u.length - k), c[m + 1][1] = s.substring(k), m++) : (x >= u.length / 2 || x >= s.length / 2) && (c.splice(m, 0, new E.Diff(A, u.substring(0, x))), c[m - 1][0] = H, c[m - 1][1] = s.substring(0, s.length - x), c[m + 1][0] = _, c[m + 1][1] = u.substring(x), m++), m++;
                  }
                  m++;
                }
              }, E.prototype.diff_cleanupSemanticLossless = function(c) {
                function h(x, L) {
                  if (!x || !L)
                    return 6;
                  var D = x.charAt(x.length - 1), B = L.charAt(0), K = D.match(E.nonAlphaNumericRegex_), $ = B.match(E.nonAlphaNumericRegex_), ae = K && D.match(E.whitespaceRegex_), re = $ && B.match(E.whitespaceRegex_), me = ae && D.match(E.linebreakRegex_), fe = re && B.match(E.linebreakRegex_), le = me && x.match(E.blanklineEndRegex_), ge = fe && L.match(E.blanklineStartRegex_);
                  return le || ge ? 5 : me || fe ? 4 : K && !ae && re ? 3 : ae || re ? 2 : K || $ ? 1 : 0;
                }
                for (var l = 1; l < c.length - 1; ) {
                  if (c[l - 1][0] == A && c[l + 1][0] == A) {
                    var g = c[l - 1][1], b = c[l][1], m = c[l + 1][1], w = this.diff_commonSuffix(g, b);
                    if (w) {
                      var C = b.substring(b.length - w);
                      g = g.substring(0, g.length - w), b = C + b.substring(0, b.length - w), m = C + m;
                    }
                    for (var v = g, d = b, u = m, s = h(g, b) + h(b, m); b.charAt(0) === m.charAt(0); ) {
                      g += b.charAt(0), b = b.substring(1) + m.charAt(0), m = m.substring(1);
                      var k = h(g, b) + h(b, m);
                      k >= s && (s = k, v = g, d = b, u = m);
                    }
                    c[l - 1][1] != v && (v ? c[l - 1][1] = v : (c.splice(l - 1, 1), l--), c[l][1] = d, u ? c[l + 1][1] = u : (c.splice(l + 1, 1), l--));
                  }
                  l++;
                }
              }, E.nonAlphaNumericRegex_ = /[^a-zA-Z0-9]/, E.whitespaceRegex_ = /\s/, E.linebreakRegex_ = /[\r\n]/, E.blanklineEndRegex_ = /\n\r?\n$/, E.blanklineStartRegex_ = /^\r?\n\r?\n/, E.prototype.diff_cleanupEfficiency = function(c) {
                for (var h = !1, l = [], g = 0, b = null, m = 0, w = !1, C = !1, v = !1, d = !1; m < c.length; )
                  c[m][0] == A ? (c[m][1].length < this.Diff_EditCost && (v || d) ? (l[g++] = m, w = v, C = d, b = c[m][1]) : (g = 0, b = null), v = d = !1) : (c[m][0] == _ ? d = !0 : v = !0, b && (w && C && v && d || b.length < this.Diff_EditCost / 2 && w + C + v + d == 3) && (c.splice(l[g - 1], 0, new E.Diff(_, b)), c[l[g - 1] + 1][0] = H, g--, b = null, w && C ? (v = d = !0, g = 0) : (g--, m = g > 0 ? l[g - 1] : -1, v = d = !1), h = !0)), m++;
                h && this.diff_cleanupMerge(c);
              }, E.prototype.diff_cleanupMerge = function(c) {
                c.push(new E.Diff(A, ""));
                for (var h = 0, l = 0, g = 0, b = "", m = "", w; h < c.length; )
                  switch (c[h][0]) {
                    case H:
                      g++, m += c[h][1], h++;
                      break;
                    case _:
                      l++, b += c[h][1], h++;
                      break;
                    case A:
                      l + g > 1 ? (l !== 0 && g !== 0 && (w = this.diff_commonPrefix(m, b), w !== 0 && (h - l - g > 0 && c[h - l - g - 1][0] == A ? c[h - l - g - 1][1] += m.substring(0, w) : (c.splice(0, 0, new E.Diff(A, m.substring(0, w))), h++), m = m.substring(w), b = b.substring(w)), w = this.diff_commonSuffix(m, b), w !== 0 && (c[h][1] = m.substring(m.length - w) + c[h][1], m = m.substring(0, m.length - w), b = b.substring(0, b.length - w))), h -= l + g, c.splice(h, l + g), b.length && (c.splice(h, 0, new E.Diff(_, b)), h++), m.length && (c.splice(h, 0, new E.Diff(H, m)), h++), h++) : h !== 0 && c[h - 1][0] == A ? (c[h - 1][1] += c[h][1], c.splice(h, 1)) : h++, g = 0, l = 0, b = "", m = "";
                      break;
                  }
                c[c.length - 1][1] === "" && c.pop();
                var C = !1;
                for (h = 1; h < c.length - 1; )
                  c[h - 1][0] == A && c[h + 1][0] == A && (c[h][1].substring(c[h][1].length - c[h - 1][1].length) == c[h - 1][1] ? (c[h][1] = c[h - 1][1] + c[h][1].substring(0, c[h][1].length - c[h - 1][1].length), c[h + 1][1] = c[h - 1][1] + c[h + 1][1], c.splice(h - 1, 1), C = !0) : c[h][1].substring(0, c[h + 1][1].length) == c[h + 1][1] && (c[h - 1][1] += c[h + 1][1], c[h][1] = c[h][1].substring(c[h + 1][1].length) + c[h + 1][1], c.splice(h + 1, 1), C = !0)), h++;
                C && this.diff_cleanupMerge(c);
              }, E.prototype.diff_xIndex = function(c, h) {
                var l = 0, g = 0, b = 0, m = 0, w;
                for (w = 0; w < c.length && (c[w][0] !== H && (l += c[w][1].length), c[w][0] !== _ && (g += c[w][1].length), !(l > h)); w++)
                  b = l, m = g;
                return c.length != w && c[w][0] === _ ? m : m + (h - b);
              }, E.prototype.diff_prettyHtml = function(c) {
                for (var h = [], l = /&/g, g = /</g, b = />/g, m = /\n/g, w = 0; w < c.length; w++) {
                  var C = c[w][0], v = c[w][1], d = v.replace(l, "&amp;").replace(g, "&lt;").replace(b, "&gt;").replace(m, "&para;<br>");
                  switch (C) {
                    case H:
                      h[w] = '<ins style="background:#e6ffe6;">' + d + "</ins>";
                      break;
                    case _:
                      h[w] = '<del style="background:#ffe6e6;">' + d + "</del>";
                      break;
                    case A:
                      h[w] = "<span>" + d + "</span>";
                      break;
                  }
                }
                return h.join("");
              }, E.prototype.diff_text1 = function(c) {
                for (var h = [], l = 0; l < c.length; l++)
                  c[l][0] !== H && (h[l] = c[l][1]);
                return h.join("");
              }, E.prototype.diff_text2 = function(c) {
                for (var h = [], l = 0; l < c.length; l++)
                  c[l][0] !== _ && (h[l] = c[l][1]);
                return h.join("");
              }, E.prototype.diff_levenshtein = function(c) {
                for (var h = 0, l = 0, g = 0, b = 0; b < c.length; b++) {
                  var m = c[b][0], w = c[b][1];
                  switch (m) {
                    case H:
                      l += w.length;
                      break;
                    case _:
                      g += w.length;
                      break;
                    case A:
                      h += Math.max(l, g), l = 0, g = 0;
                      break;
                  }
                }
                return h += Math.max(l, g), h;
              }, E.prototype.diff_toDelta = function(c) {
                for (var h = [], l = 0; l < c.length; l++)
                  switch (c[l][0]) {
                    case H:
                      h[l] = "+" + encodeURI(c[l][1]);
                      break;
                    case _:
                      h[l] = "-" + c[l][1].length;
                      break;
                    case A:
                      h[l] = "=" + c[l][1].length;
                      break;
                  }
                return h.join("	").replace(/%20/g, " ");
              }, E.prototype.diff_fromDelta = function(c, h) {
                for (var l = [], g = 0, b = 0, m = h.split(/\t/g), w = 0; w < m.length; w++) {
                  var C = m[w].substring(1);
                  switch (m[w].charAt(0)) {
                    case "+":
                      try {
                        l[g++] = new E.Diff(H, decodeURI(C));
                      } catch {
                        throw new Error("Illegal escape in diff_fromDelta: " + C);
                      }
                      break;
                    case "-":
                    case "=":
                      var v = parseInt(C, 10);
                      if (isNaN(v) || v < 0)
                        throw new Error("Invalid number in diff_fromDelta: " + C);
                      var d = c.substring(b, b += v);
                      m[w].charAt(0) == "=" ? l[g++] = new E.Diff(A, d) : l[g++] = new E.Diff(_, d);
                      break;
                    default:
                      if (m[w])
                        throw new Error("Invalid diff operation in diff_fromDelta: " + m[w]);
                  }
                }
                if (b != c.length)
                  throw new Error("Delta length (" + b + ") does not equal source text length (" + c.length + ").");
                return l;
              }, E.prototype.match_main = function(c, h, l) {
                if (c == null || h == null || l == null)
                  throw new Error("Null input. (match_main)");
                return l = Math.max(0, Math.min(l, c.length)), c == h ? 0 : c.length ? c.substring(l, l + h.length) == h ? l : this.match_bitap_(c, h, l) : -1;
              }, E.prototype.match_bitap_ = function(c, h, l) {
                if (h.length > this.Match_MaxBits)
                  throw new Error("Pattern too long for this browser.");
                var g = this.match_alphabet_(h), b = this;
                function m(re, me) {
                  var fe = re / h.length, le = Math.abs(l - me);
                  return b.Match_Distance ? fe + le / b.Match_Distance : le ? 1 : fe;
                }
                var w = this.Match_Threshold, C = c.indexOf(h, l);
                C != -1 && (w = Math.min(m(0, C), w), C = c.lastIndexOf(h, l + h.length), C != -1 && (w = Math.min(m(0, C), w)));
                var v = 1 << h.length - 1;
                C = -1;
                for (var d, u, s = h.length + c.length, k, x = 0; x < h.length; x++) {
                  for (d = 0, u = s; d < u; )
                    m(x, l + u) <= w ? d = u : s = u, u = Math.floor((s - d) / 2 + d);
                  s = u;
                  var L = Math.max(1, l - u + 1), D = Math.min(l + u, c.length) + h.length, B = Array(D + 2);
                  B[D + 1] = (1 << x) - 1;
                  for (var K = D; K >= L; K--) {
                    var $ = g[c.charAt(K - 1)];
                    if (x === 0 ? B[K] = (B[K + 1] << 1 | 1) & $ : B[K] = (B[K + 1] << 1 | 1) & $ | ((k[K + 1] | k[K]) << 1 | 1) | k[K + 1], B[K] & v) {
                      var ae = m(x, K - 1);
                      if (ae <= w)
                        if (w = ae, C = K - 1, C > l)
                          L = Math.max(1, 2 * l - C);
                        else
                          break;
                    }
                  }
                  if (m(x + 1, l) > w)
                    break;
                  k = B;
                }
                return C;
              }, E.prototype.match_alphabet_ = function(c) {
                for (var h = {}, l = 0; l < c.length; l++)
                  h[c.charAt(l)] = 0;
                for (var l = 0; l < c.length; l++)
                  h[c.charAt(l)] |= 1 << c.length - l - 1;
                return h;
              }, E.prototype.patch_addContext_ = function(c, h) {
                if (h.length != 0) {
                  if (c.start2 === null)
                    throw Error("patch not initialized");
                  for (var l = h.substring(c.start2, c.start2 + c.length1), g = 0; h.indexOf(l) != h.lastIndexOf(l) && l.length < this.Match_MaxBits - this.Patch_Margin - this.Patch_Margin; )
                    g += this.Patch_Margin, l = h.substring(c.start2 - g, c.start2 + c.length1 + g);
                  g += this.Patch_Margin;
                  var b = h.substring(c.start2 - g, c.start2);
                  b && c.diffs.unshift(new E.Diff(A, b));
                  var m = h.substring(c.start2 + c.length1, c.start2 + c.length1 + g);
                  m && c.diffs.push(new E.Diff(A, m)), c.start1 -= b.length, c.start2 -= b.length, c.length1 += b.length + m.length, c.length2 += b.length + m.length;
                }
              }, E.prototype.patch_make = function(c, h, l) {
                var g, b;
                if (typeof c == "string" && typeof h == "string" && typeof l > "u")
                  g = /** @type {string} */
                  c, b = this.diff_main(
                    g,
                    /** @type {string} */
                    h,
                    !0
                  ), b.length > 2 && (this.diff_cleanupSemantic(b), this.diff_cleanupEfficiency(b));
                else if (c && typeof c == "object" && typeof h > "u" && typeof l > "u")
                  b = /** @type {!Array.<!diff_match_patch.Diff>} */
                  c, g = this.diff_text1(b);
                else if (typeof c == "string" && h && typeof h == "object" && typeof l > "u")
                  g = /** @type {string} */
                  c, b = /** @type {!Array.<!diff_match_patch.Diff>} */
                  h;
                else if (typeof c == "string" && typeof h == "string" && l && typeof l == "object")
                  g = /** @type {string} */
                  c, b = /** @type {!Array.<!diff_match_patch.Diff>} */
                  l;
                else
                  throw new Error("Unknown call format to patch_make.");
                if (b.length === 0)
                  return [];
                for (var m = [], w = new E.patch_obj(), C = 0, v = 0, d = 0, u = g, s = g, k = 0; k < b.length; k++) {
                  var x = b[k][0], L = b[k][1];
                  switch (!C && x !== A && (w.start1 = v, w.start2 = d), x) {
                    case H:
                      w.diffs[C++] = b[k], w.length2 += L.length, s = s.substring(0, d) + L + s.substring(d);
                      break;
                    case _:
                      w.length1 += L.length, w.diffs[C++] = b[k], s = s.substring(0, d) + s.substring(d + L.length);
                      break;
                    case A:
                      L.length <= 2 * this.Patch_Margin && C && b.length != k + 1 ? (w.diffs[C++] = b[k], w.length1 += L.length, w.length2 += L.length) : L.length >= 2 * this.Patch_Margin && C && (this.patch_addContext_(w, u), m.push(w), w = new E.patch_obj(), C = 0, u = s, v = d);
                      break;
                  }
                  x !== H && (v += L.length), x !== _ && (d += L.length);
                }
                return C && (this.patch_addContext_(w, u), m.push(w)), m;
              }, E.prototype.patch_deepCopy = function(c) {
                for (var h = [], l = 0; l < c.length; l++) {
                  var g = c[l], b = new E.patch_obj();
                  b.diffs = [];
                  for (var m = 0; m < g.diffs.length; m++)
                    b.diffs[m] = new E.Diff(g.diffs[m][0], g.diffs[m][1]);
                  b.start1 = g.start1, b.start2 = g.start2, b.length1 = g.length1, b.length2 = g.length2, h[l] = b;
                }
                return h;
              }, E.prototype.patch_apply = function(c, h) {
                if (c.length == 0)
                  return [h, []];
                c = this.patch_deepCopy(c);
                var l = this.patch_addPadding(c);
                h = l + h + l, this.patch_splitMax(c);
                for (var g = 0, b = [], m = 0; m < c.length; m++) {
                  var w = c[m].start2 + g, C = this.diff_text1(c[m].diffs), v, d = -1;
                  if (C.length > this.Match_MaxBits ? (v = this.match_main(h, C.substring(0, this.Match_MaxBits), w), v != -1 && (d = this.match_main(h, C.substring(C.length - this.Match_MaxBits), w + C.length - this.Match_MaxBits), (d == -1 || v >= d) && (v = -1))) : v = this.match_main(h, C, w), v == -1)
                    b[m] = !1, g -= c[m].length2 - c[m].length1;
                  else {
                    b[m] = !0, g = v - w;
                    var u;
                    if (d == -1 ? u = h.substring(v, v + C.length) : u = h.substring(v, d + this.Match_MaxBits), C == u)
                      h = h.substring(0, v) + this.diff_text2(c[m].diffs) + h.substring(v + C.length);
                    else {
                      var s = this.diff_main(C, u, !1);
                      if (C.length > this.Match_MaxBits && this.diff_levenshtein(s) / C.length > this.Patch_DeleteThreshold)
                        b[m] = !1;
                      else {
                        this.diff_cleanupSemanticLossless(s);
                        for (var k = 0, x, L = 0; L < c[m].diffs.length; L++) {
                          var D = c[m].diffs[L];
                          D[0] !== A && (x = this.diff_xIndex(s, k)), D[0] === H ? h = h.substring(0, v + x) + D[1] + h.substring(v + x) : D[0] === _ && (h = h.substring(0, v + x) + h.substring(v + this.diff_xIndex(s, k + D[1].length))), D[0] !== _ && (k += D[1].length);
                        }
                      }
                    }
                  }
                }
                return h = h.substring(l.length, h.length - l.length), [h, b];
              }, E.prototype.patch_addPadding = function(c) {
                for (var h = this.Patch_Margin, l = "", g = 1; g <= h; g++)
                  l += String.fromCharCode(g);
                for (var g = 0; g < c.length; g++)
                  c[g].start1 += h, c[g].start2 += h;
                var b = c[0], m = b.diffs;
                if (m.length == 0 || m[0][0] != A)
                  m.unshift(new E.Diff(A, l)), b.start1 -= h, b.start2 -= h, b.length1 += h, b.length2 += h;
                else if (h > m[0][1].length) {
                  var w = h - m[0][1].length;
                  m[0][1] = l.substring(m[0][1].length) + m[0][1], b.start1 -= w, b.start2 -= w, b.length1 += w, b.length2 += w;
                }
                if (b = c[c.length - 1], m = b.diffs, m.length == 0 || m[m.length - 1][0] != A)
                  m.push(new E.Diff(A, l)), b.length1 += h, b.length2 += h;
                else if (h > m[m.length - 1][1].length) {
                  var w = h - m[m.length - 1][1].length;
                  m[m.length - 1][1] += l.substring(0, w), b.length1 += w, b.length2 += w;
                }
                return l;
              }, E.prototype.patch_splitMax = function(c) {
                for (var h = this.Match_MaxBits, l = 0; l < c.length; l++)
                  if (!(c[l].length1 <= h)) {
                    var g = c[l];
                    c.splice(l--, 1);
                    for (var b = g.start1, m = g.start2, w = ""; g.diffs.length !== 0; ) {
                      var C = new E.patch_obj(), v = !0;
                      for (C.start1 = b - w.length, C.start2 = m - w.length, w !== "" && (C.length1 = C.length2 = w.length, C.diffs.push(new E.Diff(A, w))); g.diffs.length !== 0 && C.length1 < h - this.Patch_Margin; ) {
                        var d = g.diffs[0][0], u = g.diffs[0][1];
                        d === H ? (C.length2 += u.length, m += u.length, C.diffs.push(g.diffs.shift()), v = !1) : d === _ && C.diffs.length == 1 && C.diffs[0][0] == A && u.length > 2 * h ? (C.length1 += u.length, b += u.length, v = !1, C.diffs.push(new E.Diff(d, u)), g.diffs.shift()) : (u = u.substring(0, h - C.length1 - this.Patch_Margin), C.length1 += u.length, b += u.length, d === A ? (C.length2 += u.length, m += u.length) : v = !1, C.diffs.push(new E.Diff(d, u)), u == g.diffs[0][1] ? g.diffs.shift() : g.diffs[0][1] = g.diffs[0][1].substring(u.length));
                      }
                      w = this.diff_text2(C.diffs), w = w.substring(w.length - this.Patch_Margin);
                      var s = this.diff_text1(g.diffs).substring(0, this.Patch_Margin);
                      s !== "" && (C.length1 += s.length, C.length2 += s.length, C.diffs.length !== 0 && C.diffs[C.diffs.length - 1][0] === A ? C.diffs[C.diffs.length - 1][1] += s : C.diffs.push(new E.Diff(A, s))), v || c.splice(++l, 0, C);
                    }
                  }
              }, E.prototype.patch_toText = function(c) {
                for (var h = [], l = 0; l < c.length; l++)
                  h[l] = c[l];
                return h.join("");
              }, E.prototype.patch_fromText = function(c) {
                var h = [];
                if (!c)
                  return h;
                for (var l = c.split(`
`), g = 0, b = /^@@ -(\d+),?(\d*) \+(\d+),?(\d*) @@$/; g < l.length; ) {
                  var m = l[g].match(b);
                  if (!m)
                    throw new Error("Invalid patch string: " + l[g]);
                  var w = new E.patch_obj();
                  for (h.push(w), w.start1 = parseInt(m[1], 10), m[2] === "" ? (w.start1--, w.length1 = 1) : m[2] == "0" ? w.length1 = 0 : (w.start1--, w.length1 = parseInt(m[2], 10)), w.start2 = parseInt(m[3], 10), m[4] === "" ? (w.start2--, w.length2 = 1) : m[4] == "0" ? w.length2 = 0 : (w.start2--, w.length2 = parseInt(m[4], 10)), g++; g < l.length; ) {
                    var C = l[g].charAt(0);
                    try {
                      var v = decodeURI(l[g].substring(1));
                    } catch {
                      throw new Error("Illegal escape in patch_fromText: " + v);
                    }
                    if (C == "-")
                      w.diffs.push(new E.Diff(_, v));
                    else if (C == "+")
                      w.diffs.push(new E.Diff(H, v));
                    else if (C == " ")
                      w.diffs.push(new E.Diff(A, v));
                    else {
                      if (C == "@")
                        break;
                      if (C !== "")
                        throw new Error('Invalid patch mode "' + C + '" in: ' + v);
                    }
                    g++;
                  }
                }
                return h;
              }, E.patch_obj = function() {
                this.diffs = [], this.start1 = null, this.start2 = null, this.length1 = 0, this.length2 = 0;
              }, E.patch_obj.prototype.toString = function() {
                var c, h;
                this.length1 === 0 ? c = this.start1 + ",0" : this.length1 == 1 ? c = this.start1 + 1 : c = this.start1 + 1 + "," + this.length1, this.length2 === 0 ? h = this.start2 + ",0" : this.length2 == 1 ? h = this.start2 + 1 : h = this.start2 + 1 + "," + this.length2;
                for (var l = ["@@ -" + c + " +" + h + ` @@
`], g, b = 0; b < this.diffs.length; b++) {
                  switch (this.diffs[b][0]) {
                    case H:
                      g = "+";
                      break;
                    case _:
                      g = "-";
                      break;
                    case A:
                      g = " ";
                      break;
                  }
                  l[b + 1] = g + encodeURI(this.diffs[b][1]) + `
`;
                }
                return l.join("").replace(/%20/g, " ");
              }, G.exports = E, G.exports.diff_match_patch = E, G.exports.DIFF_DELETE = _, G.exports.DIFF_INSERT = H, G.exports.DIFF_EQUAL = A;
            }
          ),
          /***/
          408: (
            /***/
            (G, E, _) => {
              "use strict";
              _.d(E, {
                default: () => (
                  /* binding */
                  Ke
                )
              });
              var H = _(135), A = _(840), c = _(775), h = _(428), l = _(325), g = _(483), b = _(999), m = function(I) {
                I === void 0 && (I = document);
                var ie = function(F) {
                  var W = document.createElement("img");
                  W.src = F.getAttribute("data-src"), W.addEventListener("load", function() {
                    !F.getAttribute("style") && !F.getAttribute("class") && !F.getAttribute("width") && !F.getAttribute("height") && W.naturalHeight > W.naturalWidth && W.naturalWidth / W.naturalHeight < document.querySelector(".vditor-reset").clientWidth / (window.innerHeight - 40) && W.naturalHeight > window.innerHeight - 40 && (F.style.height = window.innerHeight - 40 + "px"), F.src = W.src;
                  }), F.removeAttribute("data-src");
                };
                if (!("IntersectionObserver" in window))
                  return I.querySelectorAll("img").forEach(function(F) {
                    F.getAttribute("data-src") && ie(F);
                  }), !1;
                window.vditorImageIntersectionObserver ? (window.vditorImageIntersectionObserver.disconnect(), I.querySelectorAll("img").forEach(function(F) {
                  window.vditorImageIntersectionObserver.observe(F);
                })) : (window.vditorImageIntersectionObserver = new IntersectionObserver(function(F) {
                  F.forEach(function(W) {
                    (typeof W.isIntersecting > "u" ? W.intersectionRatio !== 0 : W.isIntersecting) && W.target.getAttribute("data-src") && ie(W.target);
                  });
                }), I.querySelectorAll("img").forEach(function(F) {
                  window.vditorImageIntersectionObserver.observe(F);
                }));
              }, w = _(472), C = _(280), v = _(637), d = _(825), u = _(11), s = _(194), k = _(436), x = _(229), L = _(497), D = _(145), B = _(538), K = _(413), $ = _(106), ae = _(673), re = function(I) {
                document.querySelectorAll(".vditor-anchor").forEach(function(ie) {
                  I === 1 && ie.classList.add("vditor-anchor--left"), ie.onclick = function() {
                    var F = ie.getAttribute("href").substr(1), W = document.getElementById("vditorAnchor-" + F).offsetTop;
                    document.querySelector("html").scrollTop = W;
                  };
                }), window.onhashchange = function() {
                  var ie = document.getElementById("vditorAnchor-" + decodeURIComponent(window.location.hash.substr(1)));
                  ie && (document.querySelector("html").scrollTop = ie.offsetTop);
                };
              }, me = _(161), fe = _(214), le = _(810), ge = function(I, ie) {
                if (ie === void 0 && (ie = "zh_CN"), !(typeof speechSynthesis > "u" || typeof SpeechSynthesisUtterance > "u")) {
                  var F = function() {
                    var _e = speechSynthesis.getVoices(), J, de;
                    return _e.forEach(function(Ae) {
                      Ae.lang === ie.replace("_", "-") && (J = Ae), Ae.default && (de = Ae);
                    }), J || (J = de), J;
                  }, W = '<svg><use xlink:href="#vditor-icon-play"></use></svg>', pe = '<svg><use xlink:href="#vditor-icon-pause"></use></svg>';
                  document.getElementById("vditorIconScript") || (W = '<svg viewBox="0 0 32 32"><path d="M3.436 0l25.128 16-25.128 16v-32z"></path></svg>', pe = '<svg viewBox="0 0 32 32"><path d="M20.617 0h9.128v32h-9.128v-32zM2.255 32v-32h9.128v32h-9.128z"></path></svg>');
                  var z = document.querySelector(".vditor-speech");
                  z || (z = document.createElement("button"), z.className = "vditor-speech", I.insertAdjacentElement("beforeend", z), speechSynthesis.onvoiceschanged !== void 0 && (speechSynthesis.onvoiceschanged = F));
                  var ye = F(), oe = new SpeechSynthesisUtterance();
                  oe.voice = ye, oe.onend = oe.onerror = function() {
                    z.style.display = "none", speechSynthesis.cancel(), z.classList.remove("vditor-speech--current"), z.innerHTML = W;
                  }, I.addEventListener(window.ontouchstart !== void 0 ? "touchend" : "click", function(_e) {
                    var J = _e.target;
                    if (J.classList.contains("vditor-speech") || J.parentElement.classList.contains("vditor-speech")) {
                      z.classList.contains("vditor-speech--current") ? speechSynthesis.speaking && (speechSynthesis.paused ? (speechSynthesis.resume(), z.innerHTML = pe) : (speechSynthesis.pause(), z.innerHTML = W)) : (oe.text = z.getAttribute("data-text"), speechSynthesis.speak(oe), z.classList.add("vditor-speech--current"), z.innerHTML = pe), (0, le.Hc)(window.vditorSpeechRange), I.focus();
                      return;
                    }
                    if (z.style.display = "none", speechSynthesis.cancel(), z.classList.remove("vditor-speech--current"), z.innerHTML = W, getSelection().rangeCount !== 0) {
                      var de = getSelection().getRangeAt(0), Ae = de.toString().trim();
                      if (Ae) {
                        window.vditorSpeechRange = de.cloneRange();
                        var Ne = de.getBoundingClientRect();
                        z.innerHTML = W, z.style.display = "block", z.style.top = Ne.top + Ne.height + document.querySelector("html").scrollTop - 20 + "px", window.ontouchstart !== void 0 ? z.style.left = _e.changedTouches[_e.changedTouches.length - 1].pageX + 2 + "px" : z.style.left = _e.clientX + 2 + "px", z.setAttribute("data-text", Ae);
                      }
                    }
                  });
                }
              }, ke = function(I, ie, F, W) {
                function pe(z) {
                  return z instanceof F ? z : new F(function(ye) {
                    ye(z);
                  });
                }
                return new (F || (F = Promise))(function(z, ye) {
                  function oe(de) {
                    try {
                      J(W.next(de));
                    } catch (Ae) {
                      ye(Ae);
                    }
                  }
                  function _e(de) {
                    try {
                      J(W.throw(de));
                    } catch (Ae) {
                      ye(Ae);
                    }
                  }
                  function J(de) {
                    de.done ? z(de.value) : pe(de.value).then(oe, _e);
                  }
                  J((W = W.apply(I, ie || [])).next());
                });
              }, mt = function(I, ie) {
                var F = { label: 0, sent: function() {
                  if (z[0] & 1)
                    throw z[1];
                  return z[1];
                }, trys: [], ops: [] }, W, pe, z, ye;
                return ye = { next: oe(0), throw: oe(1), return: oe(2) }, typeof Symbol == "function" && (ye[Symbol.iterator] = function() {
                  return this;
                }), ye;
                function oe(J) {
                  return function(de) {
                    return _e([J, de]);
                  };
                }
                function _e(J) {
                  if (W)
                    throw new TypeError("Generator is already executing.");
                  for (; ye && (ye = 0, J[0] && (F = 0)), F; )
                    try {
                      if (W = 1, pe && (z = J[0] & 2 ? pe.return : J[0] ? pe.throw || ((z = pe.return) && z.call(pe), 0) : pe.next) && !(z = z.call(pe, J[1])).done)
                        return z;
                      switch (pe = 0, z && (J = [J[0] & 2, z.value]), J[0]) {
                        case 0:
                        case 1:
                          z = J;
                          break;
                        case 4:
                          return F.label++, { value: J[1], done: !1 };
                        case 5:
                          F.label++, pe = J[1], J = [0];
                          continue;
                        case 7:
                          J = F.ops.pop(), F.trys.pop();
                          continue;
                        default:
                          if (z = F.trys, !(z = z.length > 0 && z[z.length - 1]) && (J[0] === 6 || J[0] === 2)) {
                            F = 0;
                            continue;
                          }
                          if (J[0] === 3 && (!z || J[1] > z[0] && J[1] < z[3])) {
                            F.label = J[1];
                            break;
                          }
                          if (J[0] === 6 && F.label < z[1]) {
                            F.label = z[1], z = J;
                            break;
                          }
                          if (z && F.label < z[2]) {
                            F.label = z[2], F.ops.push(J);
                            break;
                          }
                          z[2] && F.ops.pop(), F.trys.pop();
                          continue;
                      }
                      J = ie.call(I, F);
                    } catch (de) {
                      J = [6, de], pe = 0;
                    } finally {
                      W = z = 0;
                    }
                  if (J[0] & 5)
                    throw J[1];
                  return { value: J[0] ? J[1] : void 0, done: !0 };
                }
              }, gt = function(I) {
                var ie, F = {
                  anchor: 0,
                  cdn: D.g.CDN,
                  customEmoji: {},
                  emojiPath: "".concat(D.g.CDN, "/dist/images/emoji"),
                  hljs: D.g.HLJS_OPTIONS,
                  icon: "ant",
                  lang: "zh_CN",
                  markdown: D.g.MARKDOWN_OPTIONS,
                  math: D.g.MATH_OPTIONS,
                  mode: "light",
                  speech: {
                    enable: !1
                  },
                  render: {
                    media: {
                      enable: !0
                    }
                  },
                  theme: D.g.THEME_OPTIONS
                };
                return I.cdn && (!((ie = I.theme) === null || ie === void 0) && ie.path || (F.theme.path = "".concat(I.cdn, "/dist/css/content-theme")), I.emojiPath || (F.emojiPath = "".concat(I.cdn, "/dist/images/emoji"))), (0, ae.T)(F, I);
              }, we = function(I, ie) {
                var F = gt(ie);
                return (0, K.G)("".concat(F.cdn, "/dist/js/lute/lute.min.js"), "vditorLuteScript").then(function() {
                  var W = (0, fe.X)({
                    autoSpace: F.markdown.autoSpace,
                    callout: F.markdown.callout,
                    gfmAutoLink: F.markdown.gfmAutoLink,
                    codeBlockPreview: F.markdown.codeBlockPreview,
                    emojiSite: F.emojiPath,
                    emojis: F.customEmoji,
                    fixTermTypo: F.markdown.fixTermTypo,
                    footnotes: F.markdown.footnotes,
                    headingAnchor: F.anchor !== 0,
                    inlineMathDigit: F.math.inlineDigit,
                    lazyLoadImage: F.lazyLoadImage,
                    linkBase: F.markdown.linkBase,
                    linkPrefix: F.markdown.linkPrefix,
                    listStyle: F.markdown.listStyle,
                    mark: F.markdown.mark,
                    mathBlockPreview: F.markdown.mathBlockPreview,
                    paragraphBeginningSpace: F.markdown.paragraphBeginningSpace,
                    sanitize: F.markdown.sanitize,
                    sub: F.markdown.sub,
                    sup: F.markdown.sup,
                    toc: F.markdown.toc
                  });
                  return ie != null && ie.renderers && W.SetJSRenderers({
                    renderers: {
                      Md2HTML: ie.renderers
                    }
                  }), W.SetHeadingID(!0), (0, me.V)(W.Md2HTML(I), F.markdown.imageCaption);
                });
              }, M = function(I, ie, F) {
                return ke(void 0, void 0, void 0, function() {
                  var W, pe, z, ye;
                  return mt(this, function(oe) {
                    switch (oe.label) {
                      case 0:
                        return W = gt(F), [4, we(ie, W)];
                      case 1:
                        if (pe = oe.sent(), W.transform && (pe = W.transform(pe)), I.innerHTML = pe, I.classList.add("vditor-reset"), W.i18n)
                          return [3, 5];
                        if (["de_DE", "en_US", "es_ES", "fr_FR", "ja_JP", "ko_KR", "pt_BR", "ru_RU", "sv_SE", "vi_VN", "zh_CN", "zh_TW"].includes(W.lang))
                          return [3, 2];
                        throw new Error("options.lang error, see https://ld246.com/article/1549638745630#options");
                      case 2:
                        return z = "vditorI18nScript", ye = z + W.lang, document.querySelectorAll('head script[id^="'.concat(z, '"]')).forEach(function(_e) {
                          _e.id !== ye && document.head.removeChild(_e);
                        }), [4, (0, K.G)("".concat(W.cdn, "/dist/js/i18n/").concat(W.lang, ".js"), ye)];
                      case 3:
                        oe.sent(), oe.label = 4;
                      case 4:
                        return [3, 6];
                      case 5:
                        window.VditorI18n = W.i18n, oe.label = 6;
                      case 6:
                        return W.icon ? [4, (0, K.G)("".concat(W.cdn, "/dist/js/icons/").concat(W.icon, ".js"), "vditorIconScript")] : [3, 8];
                      case 7:
                        oe.sent(), oe.label = 8;
                      case 8:
                        return (0, B.Z)(W.theme.current, W.theme.path), W.anchor === 1 && I.classList.add("vditor-reset--anchor"), (0, h.O)(I, W.hljs), (0, b.s)(W.hljs, I, W.cdn), (0, w.H)(I, {
                          cdn: W.cdn,
                          math: W.math
                        }), (0, v.i)(I, W.cdn, W.mode), (0, d.J)(I, W.cdn, W.mode), (0, u.K)(I, W.cdn), (0, l.P)(I, W.cdn), (0, g.v)(I, W.cdn), (0, L.F)(I, W.cdn), (0, c.p)(I, W.cdn, W.mode), (0, s.P)(I, W.cdn, W.mode), (0, x.B)(I, W.cdn), (0, H.Q)(I, W.cdn), W.render.media.enable && (0, C.Y)(I), W.speech.enable && ge(I), W.anchor !== 0 && re(W.anchor), W.after && W.after(), W.lazyLoadImage && m(I), I.addEventListener("click", function(_e) {
                          var J = (0, $.lG)(_e.target, "SPAN");
                          if (J && (0, $.fb)(J, "vditor-toc")) {
                            var de = I.querySelector("#" + J.getAttribute("data-target-id"));
                            de && window.scrollTo(window.scrollX, de.offsetTop);
                            return;
                          }
                        }), [
                          2
                          /*return*/
                        ];
                    }
                  });
                });
              }, je = _(190), yt = _(580), bt = (
                /** @class */
                function() {
                  function I() {
                  }
                  return I.adapterRender = A, I.previewImage = je.E, I.codeRender = h.O, I.graphvizRender = g.v, I.wavedromRender = L.F, I.highlightRender = b.s, I.mathRender = w.H, I.mermaidRender = v.i, I.SMILESRender = d.J, I.markmapRender = u.K, I.flowchartRender = l.P, I.chartRender = c.p, I.abcRender = H.Q, I.mindmapRender = s.P, I.plantumlRender = x.B, I.outlineRender = k.k, I.mediaRender = C.Y, I.speechRender = ge, I.lazyLoadImageRender = m, I.md2html = we, I.preview = M, I.setCodeTheme = yt.Y, I.setContentTheme = B.Z, I;
                }()
              );
              const Ke = bt;
            }
          ),
          /***/
          145: (
            /***/
            (G, E, _) => {
              "use strict";
              _.d(E, {
                /* harmony export */
                H: () => (
                  /* binding */
                  H
                ),
                /* harmony export */
                g: () => (
                  /* binding */
                  A
                )
                /* harmony export */
              });
              var H = "3.11.3", A = (
                /** @class */
                function() {
                  function c() {
                  }
                  return c.ZWSP = "​", c.DROP_EDITOR = "application/editor", c.MOBILE_WIDTH = 520, c.CLASS_MENU_DISABLED = "vditor-menu--disabled", c.EDIT_TOOLBARS = [
                    "emoji",
                    "headings",
                    "bold",
                    "italic",
                    "strike",
                    "link",
                    "list",
                    "ordered-list",
                    "outdent",
                    "indent",
                    "check",
                    "line",
                    "quote",
                    "code",
                    "inline-code",
                    "insert-after",
                    "insert-before",
                    "upload",
                    "record",
                    "table"
                  ], c.CODE_THEME = [
                    "a11y-dark",
                    "agate",
                    "an-old-hope",
                    "androidstudio",
                    "arta",
                    "atom-one-dark",
                    "atom-one-dark-reasonable",
                    "base16/3024",
                    "base16/apathy",
                    "base16/apprentice",
                    "base16/ashes",
                    "base16/atelier-cave",
                    "base16/atelier-dune",
                    "base16/atelier-estuary",
                    "base16/atelier-forest",
                    "base16/atelier-heath",
                    "base16/atelier-lakeside",
                    "base16/atelier-plateau",
                    "base16/atelier-savanna",
                    "base16/atelier-seaside",
                    "base16/atelier-sulphurpool",
                    "base16/atlas",
                    "base16/bespin",
                    "base16/black-metal",
                    "base16/black-metal-bathory",
                    "base16/black-metal-burzum",
                    "base16/black-metal-dark-funeral",
                    "base16/black-metal-gorgoroth",
                    "base16/black-metal-immortal",
                    "base16/black-metal-khold",
                    "base16/black-metal-marduk",
                    "base16/black-metal-mayhem",
                    "base16/black-metal-nile",
                    "base16/black-metal-venom",
                    "base16/brewer",
                    "base16/bright",
                    "base16/brogrammer",
                    "base16/brush-trees-dark",
                    "base16/chalk",
                    "base16/circus",
                    "base16/classic-dark",
                    "base16/codeschool",
                    "base16/colors",
                    "base16/danqing",
                    "base16/darcula",
                    "base16/dark-violet",
                    "base16/darkmoss",
                    "base16/darktooth",
                    "base16/decaf",
                    "base16/default-dark",
                    "base16/dracula",
                    "base16/edge-dark",
                    "base16/eighties",
                    "base16/embers",
                    "base16/equilibrium-dark",
                    "base16/equilibrium-gray-dark",
                    "base16/espresso",
                    "base16/eva",
                    "base16/eva-dim",
                    "base16/flat",
                    "base16/framer",
                    "base16/gigavolt",
                    "base16/google-dark",
                    "base16/grayscale-dark",
                    "base16/green-screen",
                    "base16/gruvbox-dark-hard",
                    "base16/gruvbox-dark-medium",
                    "base16/gruvbox-dark-pale",
                    "base16/gruvbox-dark-soft",
                    "base16/hardcore",
                    "base16/harmonic16-dark",
                    "base16/heetch-dark",
                    "base16/helios",
                    "base16/hopscotch",
                    "base16/horizon-dark",
                    "base16/humanoid-dark",
                    "base16/ia-dark",
                    "base16/icy-dark",
                    "base16/ir-black",
                    "base16/isotope",
                    "base16/kimber",
                    "base16/london-tube",
                    "base16/macintosh",
                    "base16/marrakesh",
                    "base16/materia",
                    "base16/material",
                    "base16/material-darker",
                    "base16/material-palenight",
                    "base16/material-vivid",
                    "base16/mellow-purple",
                    "base16/mocha",
                    "base16/monokai",
                    "base16/nebula",
                    "base16/nord",
                    "base16/nova",
                    "base16/ocean",
                    "base16/oceanicnext",
                    "base16/onedark",
                    "base16/outrun-dark",
                    "base16/papercolor-dark",
                    "base16/paraiso",
                    "base16/pasque",
                    "base16/phd",
                    "base16/pico",
                    "base16/pop",
                    "base16/porple",
                    "base16/qualia",
                    "base16/railscasts",
                    "base16/rebecca",
                    "base16/ros-pine",
                    "base16/ros-pine-moon",
                    "base16/sandcastle",
                    "base16/seti-ui",
                    "base16/silk-dark",
                    "base16/snazzy",
                    "base16/solar-flare",
                    "base16/solarized-dark",
                    "base16/spacemacs",
                    "base16/summercamp",
                    "base16/summerfruit-dark",
                    "base16/synth-midnight-terminal-dark",
                    "base16/tango",
                    "base16/tender",
                    "base16/tomorrow-night",
                    "base16/twilight",
                    "base16/unikitty-dark",
                    "base16/vulcan",
                    "base16/windows-10",
                    "base16/windows-95",
                    "base16/windows-high-contrast",
                    "base16/windows-nt",
                    "base16/woodland",
                    "base16/xcode-dusk",
                    "base16/zenburn",
                    "codepen-embed",
                    "dark",
                    "devibeans",
                    "far",
                    "felipec",
                    "github-dark",
                    "github-dark-dimmed",
                    "gml",
                    "gradient-dark",
                    "hybrid",
                    "ir-black",
                    "isbl-editor-dark",
                    "kimbie-dark",
                    "lioshi",
                    "monokai",
                    "monokai-sublime",
                    "night-owl",
                    "nnfx-dark",
                    "nord",
                    "obsidian",
                    "panda-syntax-dark",
                    "paraiso-dark",
                    "pojoaque",
                    "qtcreator-dark",
                    "rainbow",
                    "shades-of-purple",
                    "srcery",
                    "stackoverflow-dark",
                    "sunburst",
                    "tomorrow-night-blue",
                    "tomorrow-night-bright",
                    "tokyo-night-dark",
                    "vs2015",
                    "xt256",
                    "ant-design",
                    "a11y-light",
                    "arduino-light",
                    "ascetic",
                    "atom-one-light",
                    "base16/atelier-cave-light",
                    "base16/atelier-dune-light",
                    "base16/atelier-estuary-light",
                    "base16/atelier-forest-light",
                    "base16/atelier-heath-light",
                    "base16/atelier-lakeside-light",
                    "base16/atelier-plateau-light",
                    "base16/atelier-savanna-light",
                    "base16/atelier-seaside-light",
                    "base16/atelier-sulphurpool-light",
                    "base16/brush-trees",
                    "base16/classic-light",
                    "base16/cupcake",
                    "base16/cupertino",
                    "base16/default-light",
                    "base16/dirtysea",
                    "base16/edge-light",
                    "base16/equilibrium-gray-light",
                    "base16/equilibrium-light",
                    "base16/fruit-soda",
                    "base16/github",
                    "base16/google-light",
                    "base16/grayscale-light",
                    "base16/gruvbox-light-hard",
                    "base16/gruvbox-light-medium",
                    "base16/gruvbox-light-soft",
                    "base16/harmonic16-light",
                    "base16/heetch-light",
                    "base16/humanoid-light",
                    "base16/horizon-light",
                    "base16/ia-light",
                    "base16/material-lighter",
                    "base16/mexico-light",
                    "base16/one-light",
                    "base16/papercolor-light",
                    "base16/ros-pine-dawn",
                    "base16/sagelight",
                    "base16/shapeshifter",
                    "base16/silk-light",
                    "base16/solar-flare-light",
                    "base16/solarized-light",
                    "base16/summerfruit-light",
                    "base16/synth-midnight-terminal-light",
                    "base16/tomorrow",
                    "base16/unikitty-light",
                    "base16/windows-10-light",
                    "base16/windows-95-light",
                    "base16/windows-high-contrast-light",
                    "brown-paper",
                    "base16/windows-nt-light",
                    "color-brewer",
                    "docco",
                    "foundation",
                    "github",
                    "googlecode",
                    "gradient-light",
                    "grayscale",
                    "idea",
                    "intellij-light",
                    "isbl-editor-light",
                    "kimbie-light",
                    "lightfair",
                    "magula",
                    "mono-blue",
                    "nnfx-light",
                    "panda-syntax-light",
                    "paraiso-light",
                    "purebasic",
                    "qtcreator-light",
                    "routeros",
                    "school-book",
                    "stackoverflow-light",
                    "tokyo-night-light",
                    "vs",
                    "xcode",
                    "default"
                  ], c.ALIAS_CODE_LANGUAGES = [
                    // 自定义
                    "abc",
                    "plantuml",
                    "mermaid",
                    "flowchart",
                    "echarts",
                    "mindmap",
                    "graphviz",
                    "wavedrom",
                    "math",
                    "markmap",
                    "smiles",
                    // 别名
                    "js",
                    "ts",
                    "html",
                    "toml",
                    "c#",
                    "bat"
                  ], c.CDN = "https://unpkg.com/vditor@".concat("3.11.3"), c.MARKDOWN_OPTIONS = {
                    autoSpace: !1,
                    callout: !0,
                    gfmAutoLink: !0,
                    codeBlockPreview: !0,
                    fixTermTypo: !1,
                    footnotes: !0,
                    imageCaption: !1,
                    linkBase: "",
                    linkPrefix: "",
                    listStyle: !1,
                    mark: !1,
                    mathBlockPreview: !0,
                    paragraphBeginningSpace: !1,
                    sanitize: !0,
                    sub: !1,
                    sup: !1,
                    toc: !1
                  }, c.HLJS_OPTIONS = {
                    enable: !0,
                    lineNumber: !1,
                    defaultLang: "",
                    style: "github"
                  }, c.MATH_OPTIONS = {
                    engine: "KaTeX",
                    inlineDigit: !1,
                    macros: {}
                  }, c.THEME_OPTIONS = {
                    current: "light",
                    list: {
                      "ant-design": "Ant Design",
                      dark: "Dark",
                      light: "Light",
                      wechat: "WeChat"
                    },
                    path: "".concat(c.CDN, "/dist/css/content-theme")
                  }, c;
                }()
              );
            }
          ),
          /***/
          825: (
            /***/
            (G, E, _) => {
              "use strict";
              _.d(E, {
                /* harmony export */
                J: () => (
                  /* binding */
                  l
                )
                /* harmony export */
              });
              var H = _(145), A = _(413), c = _(840), h = _(494), l = function(g, b, m) {
                g === void 0 && (g = document), b === void 0 && (b = H.g.CDN);
                var w = c.SMILESRenderAdapter.getElements(g);
                w.length > 0 && (0, A.G)("".concat(b, "/dist/js/smiles-drawer/smiles-drawer.min.js?v=2.1.7"), "vditorAbcjsScript").then(function() {
                  var C = new SmiDrawer({}, {});
                  w.forEach(function(v) {
                    var d = c.SMILESRenderAdapter.getCode(v).trim();
                    if (!(v.getAttribute("data-processed") === "true" || d.trim() === "")) {
                      var u = "smiles" + (0, h.Wb)();
                      v.innerHTML = '<svg id="'.concat(u, '"></svg>'), C.draw(d, "#" + u, m === "dark" ? "dark" : void 0), v.setAttribute("data-processed", "true");
                    }
                  });
                });
              };
            }
          ),
          /***/
          135: (
            /***/
            (G, E, _) => {
              "use strict";
              _.d(E, {
                /* harmony export */
                Q: () => (
                  /* binding */
                  h
                )
                /* harmony export */
              });
              var H = _(145), A = _(413), c = _(840), h = function(l, g) {
                l === void 0 && (l = document), g === void 0 && (g = H.g.CDN);
                var b = c.abcRenderAdapter.getElements(l);
                b.length > 0 && (0, A.G)("".concat(g, "/dist/js/abcjs/abcjs_basic.min.js"), "vditorAbcjsScript").then(function() {
                  b.forEach(function(m) {
                    m.parentElement.classList.contains("vditor-wysiwyg__pre") || m.parentElement.classList.contains("vditor-ir__marker--pre") || m.getAttribute("data-processed") !== "true" && (ABCJS.renderAbc(m, c.abcRenderAdapter.getCode(m).trim()), m.style.overflowX = "auto", m.setAttribute("data-processed", "true"));
                  });
                });
              };
            }
          ),
          /***/
          840: (
            /***/
            (G, E, _) => {
              "use strict";
              _.r(E), _.d(E, {
                /* harmony export */
                mathRenderAdapter: () => (
                  /* binding */
                  H
                ),
                /* harmony export */
                SMILESRenderAdapter: () => (
                  /* binding */
                  A
                ),
                /* harmony export */
                mermaidRenderAdapter: () => (
                  /* binding */
                  c
                ),
                /* harmony export */
                markmapRenderAdapter: () => (
                  /* binding */
                  h
                ),
                /* harmony export */
                mindmapRenderAdapter: () => (
                  /* binding */
                  l
                ),
                /* harmony export */
                chartRenderAdapter: () => (
                  /* binding */
                  g
                ),
                /* harmony export */
                abcRenderAdapter: () => (
                  /* binding */
                  b
                ),
                /* harmony export */
                graphvizRenderAdapter: () => (
                  /* binding */
                  m
                ),
                /* harmony export */
                wavedromRenderAdapter: () => (
                  /* binding */
                  w
                ),
                /* harmony export */
                flowchartRenderAdapter: () => (
                  /* binding */
                  C
                ),
                /* harmony export */
                plantumlRenderAdapter: () => (
                  /* binding */
                  v
                )
                /* harmony export */
              });
              var H = {
                getCode: function(d) {
                  return d.textContent;
                },
                getElements: function(d) {
                  return d.querySelectorAll(".language-math");
                }
              }, A = {
                getCode: function(d) {
                  return d.textContent;
                },
                getElements: function(d) {
                  return d.querySelectorAll(".language-smiles");
                }
              }, c = {
                /** 不仅要返回code，并且需要将 code 设置为 el 的 innerHTML */
                getCode: function(d) {
                  return d.textContent;
                },
                getElements: function(d) {
                  return d.querySelectorAll(".language-mermaid");
                }
              }, h = {
                getCode: function(d) {
                  return d.textContent;
                },
                getElements: function(d) {
                  return d.querySelectorAll(".language-markmap");
                }
              }, l = {
                getCode: function(d) {
                  return d.getAttribute("data-code");
                },
                getElements: function(d) {
                  return d.querySelectorAll(".language-mindmap");
                }
              }, g = {
                getCode: function(d) {
                  return d.innerText;
                },
                getElements: function(d) {
                  return d.querySelectorAll(".language-echarts");
                }
              }, b = {
                getCode: function(d) {
                  return d.textContent;
                },
                getElements: function(d) {
                  return d.querySelectorAll(".language-abc");
                }
              }, m = {
                getCode: function(d) {
                  return d.textContent;
                },
                getElements: function(d) {
                  return d.querySelectorAll(".language-graphviz");
                }
              }, w = {
                getCode: function(d) {
                  return d.textContent;
                },
                getElements: function(d) {
                  return d.querySelectorAll(".language-wavedrom");
                }
              }, C = {
                getCode: function(d) {
                  return d.textContent;
                },
                getElements: function(d) {
                  return d.querySelectorAll(".language-flowchart");
                }
              }, v = {
                getCode: function(d) {
                  return d.textContent;
                },
                getElements: function(d) {
                  return d.querySelectorAll(".language-plantuml");
                }
              };
            }
          ),
          /***/
          775: (
            /***/
            (G, E, _) => {
              "use strict";
              _.d(E, {
                /* harmony export */
                p: () => (
                  /* binding */
                  b
                )
                /* harmony export */
              });
              var H = _(145), A = _(413), c = _(840), h = _(494), l = function(m, w, C, v) {
                function d(u) {
                  return u instanceof C ? u : new C(function(s) {
                    s(u);
                  });
                }
                return new (C || (C = Promise))(function(u, s) {
                  function k(D) {
                    try {
                      L(v.next(D));
                    } catch (B) {
                      s(B);
                    }
                  }
                  function x(D) {
                    try {
                      L(v.throw(D));
                    } catch (B) {
                      s(B);
                    }
                  }
                  function L(D) {
                    D.done ? u(D.value) : d(D.value).then(k, x);
                  }
                  L((v = v.apply(m, w || [])).next());
                });
              }, g = function(m, w) {
                var C = { label: 0, sent: function() {
                  if (u[0] & 1)
                    throw u[1];
                  return u[1];
                }, trys: [], ops: [] }, v, d, u, s;
                return s = { next: k(0), throw: k(1), return: k(2) }, typeof Symbol == "function" && (s[Symbol.iterator] = function() {
                  return this;
                }), s;
                function k(L) {
                  return function(D) {
                    return x([L, D]);
                  };
                }
                function x(L) {
                  if (v)
                    throw new TypeError("Generator is already executing.");
                  for (; s && (s = 0, L[0] && (C = 0)), C; )
                    try {
                      if (v = 1, d && (u = L[0] & 2 ? d.return : L[0] ? d.throw || ((u = d.return) && u.call(d), 0) : d.next) && !(u = u.call(d, L[1])).done)
                        return u;
                      switch (d = 0, u && (L = [L[0] & 2, u.value]), L[0]) {
                        case 0:
                        case 1:
                          u = L;
                          break;
                        case 4:
                          return C.label++, { value: L[1], done: !1 };
                        case 5:
                          C.label++, d = L[1], L = [0];
                          continue;
                        case 7:
                          L = C.ops.pop(), C.trys.pop();
                          continue;
                        default:
                          if (u = C.trys, !(u = u.length > 0 && u[u.length - 1]) && (L[0] === 6 || L[0] === 2)) {
                            C = 0;
                            continue;
                          }
                          if (L[0] === 3 && (!u || L[1] > u[0] && L[1] < u[3])) {
                            C.label = L[1];
                            break;
                          }
                          if (L[0] === 6 && C.label < u[1]) {
                            C.label = u[1], u = L;
                            break;
                          }
                          if (u && C.label < u[2]) {
                            C.label = u[2], C.ops.push(L);
                            break;
                          }
                          u[2] && C.ops.pop(), C.trys.pop();
                          continue;
                      }
                      L = w.call(m, C);
                    } catch (D) {
                      L = [6, D], d = 0;
                    } finally {
                      v = u = 0;
                    }
                  if (L[0] & 5)
                    throw L[1];
                  return { value: L[0] ? L[1] : void 0, done: !0 };
                }
              }, b = function(m, w, C) {
                m === void 0 && (m = document), w === void 0 && (w = H.g.CDN);
                var v = c.chartRenderAdapter.getElements(m);
                v.length > 0 && (0, A.G)("".concat(w, "/dist/js/echarts/echarts.min.js?v=5.5.1"), "vditorEchartsScript").then(function() {
                  v.forEach(function(d) {
                    return l(void 0, void 0, void 0, function() {
                      var u, s, k;
                      return g(this, function(x) {
                        switch (x.label) {
                          case 0:
                            if (d.parentElement.classList.contains("vditor-wysiwyg__pre") || d.parentElement.classList.contains("vditor-ir__marker--pre"))
                              return [
                                2
                                /*return*/
                              ];
                            if (u = c.chartRenderAdapter.getCode(d).trim(), !u)
                              return [
                                2
                                /*return*/
                              ];
                            x.label = 1;
                          case 1:
                            return x.trys.push([1, 3, , 4]), d.getAttribute("data-processed") === "true" ? [
                              2
                              /*return*/
                            ] : [4, (0, h.Qf)(u)];
                          case 2:
                            return s = x.sent(), echarts.init(d, C === "dark" ? "dark" : void 0).setOption(s), d.setAttribute("data-processed", "true"), [3, 4];
                          case 3:
                            return k = x.sent(), d.className = "vditor-reset--error", d.innerHTML = "echarts render error: <br>".concat(k), [3, 4];
                          case 4:
                            return [
                              2
                              /*return*/
                            ];
                        }
                      });
                    });
                  });
                });
              };
            }
          ),
          /***/
          428: (
            /***/
            (G, E, _) => {
              "use strict";
              _.d(E, {
                /* harmony export */
                O: () => (
                  /* binding */
                  c
                )
                /* harmony export */
              });
              var H = _(105), A = _(145), c = function(h, l) {
                Array.from(h.querySelectorAll("pre > code")).filter(function(g, b) {
                  return !(g.parentElement.classList.contains("vditor-wysiwyg__pre") || g.parentElement.classList.contains("vditor-ir__marker--pre") || g.classList.contains("language-mermaid") || g.classList.contains("language-flowchart") || g.classList.contains("language-echarts") || g.classList.contains("language-mindmap") || g.classList.contains("language-plantuml") || g.classList.contains("language-markmap") || g.classList.contains("language-abc") || g.classList.contains("language-graphviz") || g.classList.contains("language-math") || g.classList.contains("language-smiles") || g.style.maxHeight.indexOf("px") > -1 || h.classList.contains("vditor-preview") && b > 5);
                }).forEach(function(g) {
                  var b, m, w, C = g.innerText;
                  if (g.classList.contains("highlight-chroma")) {
                    var v = g.cloneNode(!0);
                    v.querySelectorAll(".highlight-ln").forEach(function(k) {
                      k.remove();
                    }), C = v.innerText;
                  } else
                    C.endsWith(`
`) && (C = C.substr(0, C.length - 1));
                  var d = '<svg><use xlink:href="#vditor-icon-copy"></use></svg>';
                  document.getElementById("vditorIconScript") || (d = '<svg viewBox="0 0 32 32"><path d="M22.545-0h-17.455c-1.6 0-2.909 1.309-2.909 2.909v20.364h2.909v-20.364h17.455v-2.909zM26.909 5.818h-16c-1.6 0-2.909 1.309-2.909 2.909v20.364c0 1.6 1.309 2.909 2.909 2.909h16c1.6 0 2.909-1.309 2.909-2.909v-20.364c0-1.6-1.309-2.909-2.909-2.909zM26.909 29.091h-16v-20.364h16v20.364z"></path></svg>');
                  var u = document.createElement("div");
                  u.className = "vditor-copy", u.innerHTML = '<span aria-label="'.concat(((b = window.VditorI18n) === null || b === void 0 ? void 0 : b.copy) || "复制", `"
onmouseover="this.setAttribute('aria-label', '`).concat(((m = window.VditorI18n) === null || m === void 0 ? void 0 : m.copy) || "复制", `')"
class="vditor-tooltipped vditor-tooltipped__w"
onclick="event.stopPropagation();this.previousElementSibling.select();document.execCommand('copy');this.setAttribute('aria-label', '`).concat(((w = window.VditorI18n) === null || w === void 0 ? void 0 : w.copied) || "已复制", `');this.previousElementSibling.blur()">`).concat(d, "</span>");
                  var s = document.createElement("textarea");
                  s.value = (0, H.X)(C), u.insertAdjacentElement("afterbegin", s), l && l.renderMenu && l.renderMenu(g, u), g.before(u), g.style.maxHeight = window.outerHeight - 40 + "px", g.insertAdjacentHTML("afterend", '<span style="position: absolute">'.concat(A.g.ZWSP, "</span>"));
                });
              };
            }
          ),
          /***/
          325: (
            /***/
            (G, E, _) => {
              "use strict";
              _.d(E, {
                /* harmony export */
                P: () => (
                  /* binding */
                  h
                )
                /* harmony export */
              });
              var H = _(145), A = _(413), c = _(840), h = function(l, g) {
                g === void 0 && (g = H.g.CDN);
                var b = c.flowchartRenderAdapter.getElements(l);
                b.length !== 0 && (0, A.G)("".concat(g, "/dist/js/flowchart.js/flowchart.min.js"), "vditorFlowchartScript").then(function() {
                  b.forEach(function(m) {
                    if (m.getAttribute("data-processed") !== "true") {
                      var w = flowchart.parse(c.flowchartRenderAdapter.getCode(m));
                      m.innerHTML = "", w.drawSVG(m), m.setAttribute("data-processed", "true");
                    }
                  });
                });
              };
            }
          ),
          /***/
          483: (
            /***/
            (G, E, _) => {
              "use strict";
              _.d(E, {
                /* harmony export */
                v: () => (
                  /* binding */
                  h
                )
                /* harmony export */
              });
              var H = _(145), A = _(413), c = _(840), h = function(l, g) {
                g === void 0 && (g = H.g.CDN);
                var b = c.graphvizRenderAdapter.getElements(l);
                b.length !== 0 && (0, A.G)("".concat(g, "/dist/js/graphviz/viz.js"), "vditorGraphVizScript").then(function() {
                  b.forEach(function(m) {
                    var w = c.graphvizRenderAdapter.getCode(m);
                    if (!(m.parentElement.classList.contains("vditor-wysiwyg__pre") || m.parentElement.classList.contains("vditor-ir__marker--pre")) && !(m.getAttribute("data-processed") === "true" || w.trim() === "")) {
                      try {
                        var C = new Blob(["importScripts('".concat(document.getElementById("vditorGraphVizScript").src.replace("viz.js", "full.render.js"), "');")], { type: "application/javascript" }), v = window.URL || window.webkitURL, d = v.createObjectURL(C), u = new Worker(d);
                        new Viz({ worker: u }).renderSVGElement(w).then(function(s) {
                          m.innerHTML = s.outerHTML;
                        }).catch(function(s) {
                          m.innerHTML = "graphviz render error: <br>".concat(s), m.className = "vditor-reset--error";
                        });
                      } catch (s) {
                        console.error("graphviz error", s);
                      }
                      m.setAttribute("data-processed", "true");
                    }
                  });
                });
              };
            }
          ),
          /***/
          999: (
            /***/
            (G, E, _) => {
              "use strict";
              _.d(E, {
                /* harmony export */
                s: () => (
                  /* binding */
                  h
                )
                /* harmony export */
              });
              var H = _(145), A = _(413), c = _(290), h = function(l, g, b) {
                g === void 0 && (g = document), b === void 0 && (b = H.g.CDN);
                var m = l.style;
                H.g.CODE_THEME.includes(m) || (m = "github");
                var w = document.getElementById("vditorHljsStyle"), C = "".concat(b, "/dist/js/highlight.js/styles/").concat(m, ".min.css");
                if (w && w.getAttribute("href") !== C && w.remove(), (0, c.c)("".concat(b, "/dist/js/highlight.js/styles/").concat(m, ".min.css"), "vditorHljsStyle"), l.enable !== !1) {
                  var v = g.querySelectorAll("pre > code");
                  v.length !== 0 && (0, A.G)("".concat(b, "/dist/js/highlight.js/highlight.min.js?v=11.7.0"), "vditorHljsScript").then(function() {
                    (0, A.G)("".concat(b, "/dist/js/highlight.js/third-languages.js?v=1.0.1"), "vditorHljsThirdScript").then(function() {
                      g.querySelectorAll("pre > code").forEach(function(d) {
                        if (!(d.parentElement.classList.contains("vditor-ir__marker--pre") || d.parentElement.classList.contains("vditor-wysiwyg__pre")) && !(d.classList.contains("language-mermaid") || d.classList.contains("language-flowchart") || d.classList.contains("language-echarts") || d.classList.contains("language-mindmap") || d.classList.contains("language-plantuml") || d.classList.contains("language-smiles") || d.classList.contains("language-abc") || d.classList.contains("language-graphviz") || d.classList.contains("language-math"))) {
                          l.defaultLang !== "" && d.className.indexOf("language-") === -1 && d.classList.add("language-" + l.defaultLang);
                          var u = d.className.replace("language-", "");
                          if (window.hljs.getLanguage(u) || (u = "plaintext"), d.innerHTML = window.hljs.highlight(d.textContent, {
                            language: u,
                            ignoreIllegals: !0
                          }).value, d.classList.add("hljs"), !!l.lineNumber) {
                            d.classList.add("vditor-linenumber");
                            var s = d.querySelector(".vditor-linenumber__temp");
                            s || (s = document.createElement("div"), s.className = "vditor-linenumber__temp", d.insertAdjacentElement("beforeend", s));
                            var k = getComputedStyle(d).whiteSpace, x = !1;
                            (k === "pre-wrap" || k === "pre-line") && (x = !0);
                            var L = "", D = d.textContent.split(/\r\n|\r|\n/g);
                            D.pop(), D.map(function(B) {
                              var K = "";
                              x && (s.textContent = B || `
`, K = ' style="height:'.concat(s.getBoundingClientRect().height, 'px"')), L += "<span".concat(K, "></span>");
                            }), s.style.display = "none", L = '<span class="vditor-linenumber__rows">'.concat(L, "</span>"), d.insertAdjacentHTML("beforeend", L);
                          }
                        }
                      });
                    });
                  });
                }
              };
            }
          ),
          /***/
          161: (
            /***/
            (G, E, _) => {
              "use strict";
              _.d(E, {
                /* harmony export */
                W: () => (
                  /* binding */
                  w
                ),
                /* harmony export */
                V: () => (
                  /* binding */
                  C
                )
                /* harmony export */
              });
              var H = function(v, d) {
                return d === void 0 && (d = !1), Array.from(v.childNodes).filter(function(u) {
                  return u.nodeType === Node.COMMENT_NODE ? !1 : u.nodeType === Node.TEXT_NODE ? u.textContent.replace(/\u200b/g, "").trim() !== "" : u instanceof HTMLElement ? u.tagName === "WBR" ? !1 : !d || !u.classList.contains("vditor-ir__marker") : !0;
                });
              }, A = function(v) {
                var d = H(v);
                if (!(d.length !== 1 || !(d[0] instanceof HTMLElement))) {
                  var u = d[0];
                  if (u instanceof HTMLImageElement)
                    return {
                      container: u,
                      image: u
                    };
                  if (u instanceof HTMLAnchorElement) {
                    var s = H(u);
                    if (s.length === 1 && s[0] instanceof HTMLImageElement)
                      return {
                        container: u,
                        image: s[0]
                      };
                  }
                }
              }, c = function(v) {
                var d = H(v);
                if (!(d.length !== 1 || !(d[0] instanceof HTMLElement))) {
                  var u = d[0];
                  if (u.getAttribute("data-type") === "a") {
                    var s = H(u, !0);
                    if (s.length !== 1 || !(s[0] instanceof HTMLElement))
                      return;
                    u = s[0];
                  }
                  if (u.getAttribute("data-type") === "img") {
                    var k = u.querySelector(":scope > img"), x = u.querySelector(":scope > .vditor-ir__marker--title");
                    if (!(!(k instanceof HTMLImageElement) || !x)) {
                      var L = x.textContent.trim(), D = L[0] === "(" ? ")" : L[0];
                      if (!(L.length < 2 || !['"', "'", "("].includes(L[0]) || L[L.length - 1] !== D))
                        return {
                          caption: L.slice(1, -1).trim(),
                          container: u,
                          image: k
                        };
                    }
                  }
                }
              }, h = function(v) {
                v.querySelectorAll("span.vditor-image[data-image-caption]").forEach(function(d) {
                  for (; d.firstChild; )
                    d.parentNode.insertBefore(d.firstChild, d);
                  d.remove();
                });
              }, l = function(v) {
                v.querySelectorAll(".vditor-image[data-image-caption]").forEach(function(d) {
                  d.classList.remove("vditor-image"), d.removeAttribute("data-image-caption");
                });
              }, g = function(v) {
                v.querySelectorAll("p").forEach(function(d) {
                  var u, s = A(d), k = (u = s == null ? void 0 : s.image.getAttribute("title")) === null || u === void 0 ? void 0 : u.trim();
                  if (!(!s || !k)) {
                    var x = document.createElement("figure");
                    Array.from(d.attributes).forEach(function(D) {
                      x.setAttribute(D.name, D.value);
                    }), x.classList.add("vditor-image");
                    var L = document.createElement("figcaption");
                    L.textContent = k, x.append(s.container, L), d.replaceWith(x);
                  }
                });
              }, b = function(v) {
                v.querySelectorAll("p").forEach(function(d) {
                  var u, s = A(d), k = (u = s == null ? void 0 : s.image.getAttribute("title")) === null || u === void 0 ? void 0 : u.trim();
                  if (!(!s || !k)) {
                    var x = document.createElement("span");
                    x.className = "vditor-image", x.setAttribute("data-image-caption", k), s.container.replaceWith(x), x.append(s.container);
                  }
                });
              }, m = function(v) {
                v.querySelectorAll("p").forEach(function(d) {
                  var u = c(d);
                  u != null && u.caption && (u.container.classList.add("vditor-image"), u.container.setAttribute("data-image-caption", u.caption));
                });
              }, w = function(v, d, u) {
                d === "wysiwyg" ? h(v) : d === "ir" && l(v), u && (d === "preview" ? g(v) : d === "wysiwyg" ? b(v) : m(v));
              }, C = function(v, d) {
                if (!d)
                  return v;
                var u = document.createElement("div");
                return u.innerHTML = v, w(u, "preview", !0), u.innerHTML;
              };
            }
          ),
          /***/
          11: (
            /***/
            (G, E, _) => {
              "use strict";
              _.d(E, {
                /* harmony export */
                K: () => (
                  /* binding */
                  b
                )
                /* harmony export */
              });
              var H = _(145), A = _(413), c = _(840), h = {}, l = function(m, w) {
                var C = m.transform(w), v = Object.keys(C.features).filter(function(x) {
                  return !h[x];
                });
                v.forEach(function(x) {
                  h[x] = !0;
                });
                var d = m.getAssets(v), u = d.styles, s = d.scripts, k = window.markmap;
                return u && k.loadCSS(u), s && k.loadJS(s), C;
              }, g = function(m, w) {
                var C = window.markmap, v = C.Transformer, d = C.Markmap, u = C.deriveOptions, s = C.globalCSS, k = new v();
                m.innerHTML = '<svg style="width:100%"></svg>';
                var x = m.firstChild, L = d.create(x, null), D = l(k, w), B = D.root, K = D.frontmatter, $ = K == null ? void 0 : K.markmap, ae = u($);
                L.setData(B, ae), L.fit();
              }, b = function(m, w) {
                m === void 0 && (m = document), w === void 0 && (w = H.g.CDN);
                var C = c.markmapRenderAdapter.getElements(m);
                C.length !== 0 && (0, A.G)("".concat(w, "/dist/js/markmap/markmap.min.js"), "vditorMarkerScript").then(function() {
                  C.forEach(function(v) {
                    var d = c.markmapRenderAdapter.getCode(v);
                    if (!(v.getAttribute("data-processed") === "true" || d.trim() === "")) {
                      var u = document.createElement("div");
                      u.className = "language-markmap", v.parentNode.appendChild(u), g(u, d), v.parentNode.childNodes[0].nodeName == "CODE" && v.parentNode.removeChild(v.parentNode.childNodes[0]);
                    }
                  });
                });
              };
            }
          ),
          /***/
          472: (
            /***/
            (G, E, _) => {
              "use strict";
              _.d(E, {
                /* harmony export */
                H: () => (
                  /* binding */
                  g
                )
                /* harmony export */
              });
              var H = _(145), A = _(413), c = _(290), h = _(105), l = _(840), g = function(b, m) {
                b === void 0 && (b = document);
                var w = l.mathRenderAdapter.getElements(b);
                if (w.length !== 0) {
                  var C = {
                    cdn: H.g.CDN,
                    math: {
                      engine: "KaTeX",
                      inlineDigit: !1,
                      macros: {}
                    }
                  };
                  if (m && m.math && (m.math = Object.assign({}, C.math, m.math)), m = Object.assign({}, C, m), m.math.engine === "KaTeX")
                    (0, c.c)("".concat(m.cdn, "/dist/js/katex/katex.min.css?v=0.16.9"), "vditorKatexStyle"), (0, A.G)("".concat(m.cdn, "/dist/js/katex/katex.min.js?v=0.16.9"), "vditorKatexScript").then(function() {
                      (0, A.G)("".concat(m.cdn, "/dist/js/katex/mhchem.min.js?v=0.16.9"), "vditorKatexChemScript").then(function() {
                        w.forEach(function(u) {
                          if (!(u.parentElement.classList.contains("vditor-wysiwyg__pre") || u.parentElement.classList.contains("vditor-ir__marker--pre")) && !u.getAttribute("data-math")) {
                            var s = (0, h.X)(l.mathRenderAdapter.getCode(u));
                            u.setAttribute("data-math", s);
                            try {
                              u.innerHTML = katex.renderToString(s, {
                                displayMode: u.tagName === "DIV",
                                output: "html",
                                macros: m.math.macros
                              });
                            } catch (k) {
                              u.innerHTML = k.message, u.className = "language-math vditor-reset--error";
                            }
                            u.addEventListener("copy", function(k) {
                              k.stopPropagation(), k.preventDefault();
                              var x = k.currentTarget.closest(".language-math");
                              k.clipboardData.setData("text/html", x.innerHTML), k.clipboardData.setData("text/plain", x.getAttribute("data-math"));
                            });
                          }
                        });
                      });
                    });
                  else if (m.math.engine === "MathJax") {
                    var v = function(u) {
                      if (u.length !== 0) {
                        var s = 0, k = u[u.length - 1], x = function() {
                          var L = u[s++];
                          L === k ? L() : L(x);
                        };
                        x();
                      }
                    };
                    window.MathJax || (window.MathJax = {
                      loader: {
                        paths: { mathjax: "".concat(m.cdn, "/dist/js/mathjax") }
                      },
                      startup: {
                        typeset: !1
                      },
                      tex: {
                        macros: m.math.macros
                      }
                    }, Object.assign(window.MathJax, m.math.mathJaxOptions)), (0, A.J)("".concat(m.cdn, "/dist/js/mathjax/tex-svg-full.js"), "protyleMathJaxScript");
                    var d = function(u, s) {
                      var k = (0, h.X)(u.textContent).trim(), x = window.MathJax.getMetricsFor(u);
                      x.display = u.tagName === "DIV", window.MathJax.tex2svgPromise(k, x).then(function(L) {
                        u.innerHTML = "", u.setAttribute("data-math", k), u.append(L), window.MathJax.startup.document.clear(), window.MathJax.startup.document.updateDocument();
                        var D = L.querySelector('[data-mml-node="merror"]');
                        D && D.textContent.trim() !== "" && (u.innerHTML = D.textContent.trim(), u.className = "vditor-reset--error"), s && s();
                      });
                    };
                    window.MathJax.startup.promise.then(function() {
                      for (var u = [], s = function(x) {
                        var L = w[x];
                        !L.parentElement.classList.contains("vditor-wysiwyg__pre") && !L.parentElement.classList.contains("vditor-ir__marker--pre") && !L.getAttribute("data-math") && (0, h.X)(L.textContent).trim() && u.push(function(D) {
                          x === w.length - 1 ? d(L) : d(L, D);
                        });
                      }, k = 0; k < w.length; k++)
                        s(k);
                      v(u);
                    });
                  }
                }
              };
            }
          ),
          /***/
          280: (
            /***/
            (G, E, _) => {
              "use strict";
              _.d(E, {
                /* harmony export */
                Y: () => (
                  /* binding */
                  l
                )
                /* harmony export */
              });
              var H = _(494), A = function(g, b) {
                g.insertAdjacentHTML("afterend", '<video controls="controls" src="'.concat(b, '"></video>')), g.remove();
              }, c = function(g, b) {
                g.insertAdjacentHTML("afterend", '<audio controls="controls" src="'.concat(b, '"></audio>')), g.remove();
              }, h = function(g, b) {
                var m = b.match(/\/\/(?:www\.)?(?:youtu\.be\/|youtube\.com\/(?:embed\/|v\/|watch\?v=|watch\?.+&v=))([\w|-]{11})(?:(?:[\?&]t=)(\S+))?/), w = b.match(/\/\/v\.youku\.com\/v_show\/id_(\w+)=*\.html/), C = b.match(/\/\/v\.qq\.com\/x\/cover\/.*\/([^\/]+)\.html\??.*/), v = b.match(/(?:www\.|\/\/)coub\.com\/view\/(\w+)/), d = b.match(/(?:www\.|\/\/)facebook\.com\/([^\/]+)\/videos\/([0-9]+)/), u = b.match(/.+dailymotion.com\/(video|hub)\/(\w+)\?/), s = b.match(/(?:www\.|\/\/)bilibili\.com\/video\/(\w+)/), k = b.match(/(?:www\.|\/\/)ted\.com\/talks\/(\w+)/);
                if (m && m[1].length === 11)
                  g.insertAdjacentHTML("afterend", '<iframe class="iframe__video" src="//www.youtube.com/embed/'.concat(m[1] + (m[2] ? "?start=" + m[2] : ""), '"></iframe>')), g.remove();
                else if (w && w[1])
                  g.insertAdjacentHTML("afterend", '<iframe class="iframe__video" src="//player.youku.com/embed/'.concat(w[1], '"></iframe>')), g.remove();
                else if (C && C[1])
                  g.insertAdjacentHTML("afterend", '<iframe class="iframe__video" src="https://v.qq.com/txp/iframe/player.html?vid='.concat(C[1], '"></iframe>')), g.remove();
                else if (v && v[1])
                  g.insertAdjacentHTML("afterend", `<iframe class="iframe__video"
 src="//coub.com/embed/`.concat(v[1], '?muted=false&autostart=false&originalSize=true&startWithHD=true"></iframe>')), g.remove();
                else if (d && d[0])
                  g.insertAdjacentHTML("afterend", `<iframe class="iframe__video"
 src="https://www.facebook.com/plugins/video.php?href=`.concat(encodeURIComponent(d[0]), '"></iframe>')), g.remove();
                else if (u && u[2])
                  g.insertAdjacentHTML("afterend", `<iframe class="iframe__video"
 src="https://www.dailymotion.com/embed/video/`.concat(u[2], '"></iframe>')), g.remove();
                else if (b.indexOf("bilibili.com") > -1 && (b.indexOf("bvid=") > -1 || s && s[1])) {
                  var x = {
                    bvid: (0, H.on)("bvid", b) || s && s[1],
                    page: "1",
                    high_quality: "1",
                    as_wide: "1",
                    allowfullscreen: "true",
                    autoplay: "0"
                  };
                  new URL(b.startsWith("http") ? b : "https:" + b).search.split("&").forEach(function(B, K) {
                    if (B) {
                      K === 0 && (B = B.substr(1));
                      var $ = B.split("=");
                      x[$[0]] = $[1];
                    }
                  });
                  var L = "https://player.bilibili.com/player.html?", D = Object.keys(x);
                  D.forEach(function(B, K) {
                    L += "".concat(B, "=").concat(x[B]), K < D.length - 1 && (L += "&");
                  }), g.insertAdjacentHTML("afterend", '<iframe class="iframe__video" src="'.concat(L, '"></iframe>')), g.remove();
                } else
                  k && k[1] && (g.insertAdjacentHTML("afterend", '<iframe class="iframe__video" src="//embed.ted.com/talks/'.concat(k[1], '"></iframe>')), g.remove());
              }, l = function(g) {
                g && g.querySelectorAll("a").forEach(function(b) {
                  var m = b.getAttribute("href");
                  m && (m.match(/^.+.(mp4|m4v|ogg|ogv|webm)$/) ? A(b, m) : m.match(/^.+.(mp3|wav|flac)$/) ? c(b, m) : h(b, m));
                });
              };
            }
          ),
          /***/
          637: (
            /***/
            (G, E, _) => {
              "use strict";
              _.d(E, {
                /* harmony export */
                i: () => (
                  /* binding */
                  b
                )
                /* harmony export */
              });
              var H = _(145), A = _(413), c = _(840), h = _(494), l = function(m, w, C, v) {
                function d(u) {
                  return u instanceof C ? u : new C(function(s) {
                    s(u);
                  });
                }
                return new (C || (C = Promise))(function(u, s) {
                  function k(D) {
                    try {
                      L(v.next(D));
                    } catch (B) {
                      s(B);
                    }
                  }
                  function x(D) {
                    try {
                      L(v.throw(D));
                    } catch (B) {
                      s(B);
                    }
                  }
                  function L(D) {
                    D.done ? u(D.value) : d(D.value).then(k, x);
                  }
                  L((v = v.apply(m, w || [])).next());
                });
              }, g = function(m, w) {
                var C = { label: 0, sent: function() {
                  if (u[0] & 1)
                    throw u[1];
                  return u[1];
                }, trys: [], ops: [] }, v, d, u, s;
                return s = { next: k(0), throw: k(1), return: k(2) }, typeof Symbol == "function" && (s[Symbol.iterator] = function() {
                  return this;
                }), s;
                function k(L) {
                  return function(D) {
                    return x([L, D]);
                  };
                }
                function x(L) {
                  if (v)
                    throw new TypeError("Generator is already executing.");
                  for (; s && (s = 0, L[0] && (C = 0)), C; )
                    try {
                      if (v = 1, d && (u = L[0] & 2 ? d.return : L[0] ? d.throw || ((u = d.return) && u.call(d), 0) : d.next) && !(u = u.call(d, L[1])).done)
                        return u;
                      switch (d = 0, u && (L = [L[0] & 2, u.value]), L[0]) {
                        case 0:
                        case 1:
                          u = L;
                          break;
                        case 4:
                          return C.label++, { value: L[1], done: !1 };
                        case 5:
                          C.label++, d = L[1], L = [0];
                          continue;
                        case 7:
                          L = C.ops.pop(), C.trys.pop();
                          continue;
                        default:
                          if (u = C.trys, !(u = u.length > 0 && u[u.length - 1]) && (L[0] === 6 || L[0] === 2)) {
                            C = 0;
                            continue;
                          }
                          if (L[0] === 3 && (!u || L[1] > u[0] && L[1] < u[3])) {
                            C.label = L[1];
                            break;
                          }
                          if (L[0] === 6 && C.label < u[1]) {
                            C.label = u[1], u = L;
                            break;
                          }
                          if (u && C.label < u[2]) {
                            C.label = u[2], C.ops.push(L);
                            break;
                          }
                          u[2] && C.ops.pop(), C.trys.pop();
                          continue;
                      }
                      L = w.call(m, C);
                    } catch (D) {
                      L = [6, D], d = 0;
                    } finally {
                      v = u = 0;
                    }
                  if (L[0] & 5)
                    throw L[1];
                  return { value: L[0] ? L[1] : void 0, done: !0 };
                }
              }, b = function(m, w, C) {
                m === void 0 && (m = document), w === void 0 && (w = H.g.CDN);
                var v = c.mermaidRenderAdapter.getElements(m);
                v.length !== 0 && (0, A.G)("".concat(w, "/dist/js/mermaid/mermaid.min.js?v=11.16.1"), "vditorMermaidScript").then(function() {
                  var d = {
                    securityLevel: "loose",
                    altFontFamily: "sans-serif",
                    fontFamily: "sans-serif",
                    startOnLoad: !1,
                    flowchart: {
                      htmlLabels: !0,
                      useMaxWidth: !0
                    },
                    sequence: {
                      useMaxWidth: !0,
                      diagramMarginX: 8,
                      diagramMarginY: 8,
                      boxMargin: 8,
                      showSequenceNumbers: !0
                      // Mermaid 时序图增加序号 https://github.com/siyuan-note/siyuan/pull/6992 https://mermaid.js.org/syntax/sequenceDiagram.html#sequencenumbers
                    },
                    gantt: {
                      leftPadding: 75,
                      rightPadding: 20
                    }
                  };
                  C === "dark" && (d.theme = "dark"), mermaid.initialize(d), v.forEach(function(u) {
                    return l(void 0, void 0, void 0, function() {
                      var s, k, x, L, D;
                      return g(this, function(B) {
                        switch (B.label) {
                          case 0:
                            if (s = c.mermaidRenderAdapter.getCode(u), u.getAttribute("data-processed") === "true" || s.trim() === "")
                              return [
                                2
                                /*return*/
                              ];
                            k = "mermaid" + (0, h.Wb)(), B.label = 1;
                          case 1:
                            return B.trys.push([1, 3, , 4]), [4, mermaid.render(k, u.textContent)];
                          case 2:
                            return x = B.sent(), u.innerHTML = x.svg, [3, 4];
                          case 3:
                            return L = B.sent(), D = document.querySelector("#" + k), u.innerHTML = "".concat(D.outerHTML, `<br>
<div style="text-align: left"><small>`).concat(L.message.replace(/\n/, "<br>"), "</small></div>"), D.parentElement.remove(), [3, 4];
                          case 4:
                            return u.setAttribute("data-processed", "true"), [
                              2
                              /*return*/
                            ];
                        }
                      });
                    });
                  });
                });
              };
            }
          ),
          /***/
          194: (
            /***/
            (G, E, _) => {
              "use strict";
              _.d(E, {
                /* harmony export */
                P: () => (
                  /* binding */
                  h
                )
                /* harmony export */
              });
              var H = _(145), A = _(413), c = _(840), h = function(l, g, b) {
                l === void 0 && (l = document), g === void 0 && (g = H.g.CDN);
                var m = c.mindmapRenderAdapter.getElements(l);
                m.length > 0 && (0, A.G)("".concat(g, "/dist/js/echarts/echarts.min.js?v=5.5.1"), "vditorEchartsScript").then(function() {
                  m.forEach(function(w) {
                    if (!(w.parentElement.classList.contains("vditor-wysiwyg__pre") || w.parentElement.classList.contains("vditor-ir__marker--pre"))) {
                      var C = c.mindmapRenderAdapter.getCode(w);
                      if (C)
                        try {
                          if (w.getAttribute("data-processed") === "true")
                            return;
                          echarts.init(w, b === "dark" ? "dark" : void 0).setOption({
                            series: [
                              {
                                data: [JSON.parse(decodeURIComponent(C))],
                                initialTreeDepth: -1,
                                itemStyle: {
                                  borderWidth: 0,
                                  color: "#4285f4"
                                },
                                label: {
                                  backgroundColor: "#f6f8fa",
                                  borderColor: "#d1d5da",
                                  borderRadius: 5,
                                  borderWidth: 0.5,
                                  color: "#586069",
                                  lineHeight: 20,
                                  offset: [-5, 0],
                                  padding: [0, 5],
                                  position: "insideRight"
                                },
                                lineStyle: {
                                  color: "#d1d5da",
                                  width: 1
                                },
                                roam: !0,
                                symbol: function(v, d) {
                                  var u;
                                  return !((u = d == null ? void 0 : d.data) === null || u === void 0) && u.children ? "circle" : "path://";
                                },
                                type: "tree"
                              }
                            ],
                            tooltip: {
                              trigger: "item",
                              triggerOn: "mousemove"
                            }
                          }), w.setAttribute("data-processed", "true");
                        } catch (v) {
                          w.className = "vditor-reset--error", w.innerHTML = "mindmap render error: <br>".concat(v);
                        }
                    }
                  });
                });
              };
            }
          ),
          /***/
          436: (
            /***/
            (G, E, _) => {
              "use strict";
              _.d(E, {
                /* harmony export */
                k: () => (
                  /* binding */
                  c
                )
                /* harmony export */
              });
              var H = _(771), A = _(472), c = function(h, l, g) {
                var b = "", m = [];
                if (Array.from(h.children).forEach(function(d, u) {
                  if ((0, H.W)(d)) {
                    if (g) {
                      var s = d.id.lastIndexOf("_");
                      d.id = d.id.substring(0, s === -1 ? void 0 : s) + "_" + u;
                    }
                    m.push(d.id), b += d.outerHTML.replace("<wbr>", "");
                  }
                }), b === "")
                  return l.innerHTML = "", "";
                var w = document.createElement("div");
                if (g)
                  g.lute.SetToC(!0), g.currentMode === "wysiwyg" && !g.preview.element.contains(h) ? w.innerHTML = g.lute.SpinVditorDOM("<p>[ToC]</p>" + b) : g.currentMode === "ir" && !g.preview.element.contains(h) ? w.innerHTML = g.lute.SpinVditorIRDOM("<p>[ToC]</p>" + b) : w.innerHTML = g.lute.HTML2VditorDOM("<p>[ToC]</p>" + b), g.lute.SetToC(g.options.preview.markdown.toc);
                else {
                  l.classList.add("vditor-outline");
                  var C = Lute.New();
                  C.SetToC(!0), w.innerHTML = C.HTML2VditorDOM("<p>[ToC]</p>" + b);
                }
                var v = w.firstElementChild.querySelectorAll("li > span[data-target-id]");
                return v.forEach(function(d, u) {
                  if (d.nextElementSibling && d.nextElementSibling.tagName === "UL") {
                    var s = "<svg class='vditor-outline__action'><use xlink:href='#vditor-icon-down'></use></svg>";
                    document.getElementById("vditorIconScript") || (s = '<svg class="vditor-outline__action" viewBox="0 0 32 32"><path d="M3.76 6.12l12.24 12.213 12.24-12.213 3.76 3.76-16 16-16-16 3.76-3.76z"></path></svg>'), d.innerHTML = "".concat(s, "<span>").concat(d.innerHTML, "</span>");
                  } else
                    d.innerHTML = "<svg></svg><span>".concat(d.innerHTML, "</span>");
                  d.setAttribute("data-target-id", m[u]);
                }), b = w.firstElementChild.innerHTML, v.length === 0 ? (l.innerHTML = "", b) : (l.innerHTML = b, g && (0, A.H)(l, {
                  cdn: g.options.cdn,
                  math: g.options.preview.math
                }), l.firstElementChild.addEventListener("click", function(d) {
                  for (var u = d.target; u && !u.isEqualNode(l); ) {
                    if (u.classList.contains("vditor-outline__action")) {
                      u.classList.contains("vditor-outline__action--close") ? (u.classList.remove("vditor-outline__action--close"), u.parentElement.nextElementSibling.setAttribute("style", "display:block")) : (u.classList.add("vditor-outline__action--close"), u.parentElement.nextElementSibling.setAttribute("style", "display:none")), d.preventDefault(), d.stopPropagation();
                      break;
                    } else if (u.getAttribute("data-target-id")) {
                      d.preventDefault(), d.stopPropagation();
                      var s = document.getElementById(u.getAttribute("data-target-id"));
                      if (!s)
                        return;
                      if (g)
                        if (g.options.height === "auto") {
                          var k = s.offsetTop + g.element.offsetTop;
                          g.options.toolbarConfig.pin || (k += g.toolbar.element.offsetHeight), window.scrollTo(window.scrollX, k);
                        } else
                          g.element.offsetTop < window.scrollY && window.scrollTo(window.scrollX, g.element.offsetTop), g.preview.element.contains(h) ? h.parentElement.scrollTop = s.offsetTop : h.scrollTop = s.offsetTop;
                      else
                        window.scrollTo(window.scrollX, s.offsetTop);
                      break;
                    }
                    u = u.parentElement;
                  }
                }), b);
              };
            }
          ),
          /***/
          229: (
            /***/
            (G, E, _) => {
              "use strict";
              _.d(E, {
                /* harmony export */
                B: () => (
                  /* binding */
                  h
                )
                /* harmony export */
              });
              var H = _(145), A = _(413), c = _(840), h = function(l, g) {
                l === void 0 && (l = document), g === void 0 && (g = H.g.CDN);
                var b = c.plantumlRenderAdapter.getElements(l);
                b.length !== 0 && (0, A.G)("".concat(g, "/dist/js/plantuml/plantuml-encoder.min.js"), "vditorPlantumlScript").then(function() {
                  b.forEach(function(m) {
                    if (!(m.parentElement.classList.contains("vditor-wysiwyg__pre") || m.parentElement.classList.contains("vditor-ir__marker--pre"))) {
                      var w = c.plantumlRenderAdapter.getCode(m).trim();
                      if (w)
                        try {
                          m.innerHTML = '<object type="image/svg+xml" data="https://www.plantuml.com/plantuml/svg/~1'.concat(plantumlEncoder.encode(w), '"/>');
                        } catch (C) {
                          m.className = "vditor-reset--error", m.innerHTML = "plantuml render error: <br>".concat(C);
                        }
                    }
                  });
                });
              };
            }
          ),
          /***/
          214: (
            /***/
            (G, E, _) => {
              "use strict";
              _.d(E, {
                /* harmony export */
                X: () => (
                  /* binding */
                  H
                )
                /* harmony export */
              });
              var H = function(A) {
                var c = Lute.New();
                return c.PutEmojis(A.emojis), c.SetEmojiSite(A.emojiSite), c.SetHeadingAnchor(A.headingAnchor), c.SetInlineMathAllowDigitAfterOpenMarker(A.inlineMathDigit), c.SetAutoSpace(A.autoSpace), c.SetCallout(A.callout), c.SetToC(A.toc), c.SetFootnotes(A.footnotes), c.SetFixTermTypo(A.fixTermTypo), c.SetVditorCodeBlockPreview(A.codeBlockPreview), c.SetVditorMathBlockPreview(A.mathBlockPreview), c.SetSanitize(A.sanitize), c.SetChineseParagraphBeginningSpace(A.paragraphBeginningSpace), c.SetRenderListStyle(A.listStyle), c.SetLinkBase(A.linkBase), c.SetLinkPrefix(A.linkPrefix), c.SetMark(A.mark), c.SetGFMAutoLink(A.gfmAutoLink), A.lazyLoadImage && c.SetImageLazyLoading(A.lazyLoadImage), c.SetSup(A.sup), c.SetSub(A.sub), c;
              };
            }
          ),
          /***/
          497: (
            /***/
            (G, E, _) => {
              "use strict";
              _.d(E, {
                /* harmony export */
                F: () => (
                  /* binding */
                  m
                )
                /* harmony export */
              });
              var H = _(145), A = _(413), c = _(494), h = _(840), l = function(w, C, v, d) {
                function u(s) {
                  return s instanceof v ? s : new v(function(k) {
                    k(s);
                  });
                }
                return new (v || (v = Promise))(function(s, k) {
                  function x(B) {
                    try {
                      D(d.next(B));
                    } catch (K) {
                      k(K);
                    }
                  }
                  function L(B) {
                    try {
                      D(d.throw(B));
                    } catch (K) {
                      k(K);
                    }
                  }
                  function D(B) {
                    B.done ? s(B.value) : u(B.value).then(x, L);
                  }
                  D((d = d.apply(w, C || [])).next());
                });
              }, g = function(w, C) {
                var v = { label: 0, sent: function() {
                  if (s[0] & 1)
                    throw s[1];
                  return s[1];
                }, trys: [], ops: [] }, d, u, s, k;
                return k = { next: x(0), throw: x(1), return: x(2) }, typeof Symbol == "function" && (k[Symbol.iterator] = function() {
                  return this;
                }), k;
                function x(D) {
                  return function(B) {
                    return L([D, B]);
                  };
                }
                function L(D) {
                  if (d)
                    throw new TypeError("Generator is already executing.");
                  for (; k && (k = 0, D[0] && (v = 0)), v; )
                    try {
                      if (d = 1, u && (s = D[0] & 2 ? u.return : D[0] ? u.throw || ((s = u.return) && s.call(u), 0) : u.next) && !(s = s.call(u, D[1])).done)
                        return s;
                      switch (u = 0, s && (D = [D[0] & 2, s.value]), D[0]) {
                        case 0:
                        case 1:
                          s = D;
                          break;
                        case 4:
                          return v.label++, { value: D[1], done: !1 };
                        case 5:
                          v.label++, u = D[1], D = [0];
                          continue;
                        case 7:
                          D = v.ops.pop(), v.trys.pop();
                          continue;
                        default:
                          if (s = v.trys, !(s = s.length > 0 && s[s.length - 1]) && (D[0] === 6 || D[0] === 2)) {
                            v = 0;
                            continue;
                          }
                          if (D[0] === 3 && (!s || D[1] > s[0] && D[1] < s[3])) {
                            v.label = D[1];
                            break;
                          }
                          if (D[0] === 6 && v.label < s[1]) {
                            v.label = s[1], s = D;
                            break;
                          }
                          if (s && v.label < s[2]) {
                            v.label = s[2], v.ops.push(D);
                            break;
                          }
                          s[2] && v.ops.pop(), v.trys.pop();
                          continue;
                      }
                      D = C.call(w, v);
                    } catch (B) {
                      D = [6, B], u = 0;
                    } finally {
                      d = s = 0;
                    }
                  if (D[0] & 5)
                    throw D[1];
                  return { value: D[0] ? D[1] : void 0, done: !0 };
                }
              }, b = 0, m = function(w, C) {
                w === void 0 && (w = document), C === void 0 && (C = H.g.CDN);
                var v = h.wavedromRenderAdapter.getElements(w);
                v.length !== 0 && (0, A.G)("".concat(C, "/dist/js/wavedrom/wavedrom.min.js?v=3.6.2"), "vditorWavedromScript").then(function() {
                  v.forEach(function(d) {
                    return l(void 0, void 0, void 0, function() {
                      var u, s, k, x, L, D;
                      return g(this, function(B) {
                        switch (B.label) {
                          case 0:
                            if (d.parentElement.classList.contains("vditor-wysiwyg__pre") || d.parentElement.classList.contains("vditor-ir__marker--pre"))
                              return [
                                2
                                /*return*/
                              ];
                            if (u = h.wavedromRenderAdapter.getCode(d), d.getAttribute("data-processed") === "true" || u.trim() === "")
                              return [
                                2
                                /*return*/
                              ];
                            s = d, d.tagName === "CODE" && (s = document.createElement("div"), Array.from(d.attributes).forEach(function(K) {
                              s.setAttribute(K.name, K.value);
                            }), d.replaceWith(s)), B.label = 1;
                          case 1:
                            return B.trys.push([1, 3, , 4]), [4, (0, c.Qf)(u)];
                          case 2:
                            return k = B.sent(), wavedrom.renderWaveElement(b, k, s, wavedrom.waveSkin, !1), b++, [3, 4];
                          case 3:
                            return x = B.sent(), L = x instanceof Error ? x.message : String(x), D = document.createElement("br"), s.replaceChildren(document.createTextNode("wavedrom render error:"), D, document.createTextNode(L)), s.classList.add("vditor-reset--error"), [3, 4];
                          case 4:
                            return s.setAttribute("data-processed", "true"), [
                              2
                              /*return*/
                            ];
                        }
                      });
                    });
                  });
                });
              };
            }
          ),
          /***/
          190: (
            /***/
            (G, E, _) => {
              "use strict";
              _.d(E, {
                /* harmony export */
                E: () => (
                  /* binding */
                  H
                )
                /* harmony export */
              });
              var H = function(A, c, h) {
                c === void 0 && (c = "zh_CN"), h === void 0 && (h = "classic");
                var l = A.getBoundingClientRect(), g = 36;
                document.body.insertAdjacentHTML("beforeend", '<div class="vditor vditor-img'.concat(h === "dark" ? " vditor--dark" : "", `">
    <div class="vditor-img__bar">
      <span class="vditor-img__btn" data-deg="0">
        <svg><use xlink:href="#vditor-icon-redo"></use></svg>
        `).concat(window.VditorI18n.spin, `
      </span>
      <span class="vditor-img__btn"  onclick="this.parentElement.parentElement.outerHTML = '';document.body.style.overflow = ''">
        X &nbsp;`).concat(window.VditorI18n.close, `
      </span>
    </div>
    <div class="vditor-img__img" onclick="this.parentElement.outerHTML = '';document.body.style.overflow = ''">
      <img style="width: `).concat(A.width, "px;height:").concat(A.height, "px;transform: translate3d(").concat(l.left, "px, ").concat(l.top - g, 'px, 0)" src="').concat(A.getAttribute("src"), `">
    </div>
</div>`)), document.body.style.overflow = "hidden";
                var b = document.querySelector(".vditor-img img"), m = "translate3d(".concat(Math.max(0, window.innerWidth - A.naturalWidth) / 2, "px, ").concat(Math.max(0, window.innerHeight - g - A.naturalHeight) / 2, "px, 0)");
                setTimeout(function() {
                  b.setAttribute("style", "transition: transform .3s ease-in-out;transform: ".concat(m)), setTimeout(function() {
                    b.parentElement.scrollTo((b.parentElement.scrollWidth - b.parentElement.clientWidth) / 2, (b.parentElement.scrollHeight - b.parentElement.clientHeight) / 2);
                  }, 400);
                });
                var w = document.querySelector(".vditor-img__btn");
                w.addEventListener("click", function() {
                  var C = parseInt(w.getAttribute("data-deg"), 10) + 90;
                  C / 90 % 2 === 1 && A.naturalWidth > b.parentElement.clientHeight ? b.style.transform = "translate3d(".concat(Math.max(0, window.innerWidth - A.naturalWidth) / 2, "px, ").concat(A.naturalWidth / 2 - A.naturalHeight / 2, "px, 0) rotateZ(").concat(C, "deg)") : b.style.transform = "".concat(m, " rotateZ(").concat(C, "deg)"), w.setAttribute("data-deg", C.toString()), setTimeout(function() {
                    b.parentElement.scrollTo((b.parentElement.scrollWidth - b.parentElement.clientWidth) / 2, (b.parentElement.scrollHeight - b.parentElement.clientHeight) / 2);
                  }, 400);
                });
              };
            }
          ),
          /***/
          580: (
            /***/
            (G, E, _) => {
              "use strict";
              _.d(E, {
                /* harmony export */
                Y: () => (
                  /* binding */
                  c
                )
                /* harmony export */
              });
              var H = _(145), A = _(290), c = function(h, l) {
                l === void 0 && (l = H.g.CDN), H.g.CODE_THEME.includes(h) || (h = "github");
                var g = document.getElementById("vditorHljsStyle"), b = "".concat(l, "/dist/js/highlight.js/styles/").concat(h, ".min.css");
                g ? g.getAttribute("href") !== b && (g.remove(), (0, A.c)(b, "vditorHljsStyle")) : (0, A.c)(b, "vditorHljsStyle");
              };
            }
          ),
          /***/
          538: (
            /***/
            (G, E, _) => {
              "use strict";
              _.d(E, {
                /* harmony export */
                Z: () => (
                  /* binding */
                  A
                )
                /* harmony export */
              });
              var H = _(290), A = function(c, h) {
                if (!(!c || !h)) {
                  var l = document.getElementById("vditorContentTheme"), g = "".concat(h, "/").concat(c, ".css");
                  l ? l.getAttribute("href") !== g && (l.remove(), (0, H.c)(g, "vditorContentTheme")) : (0, H.c)(g, "vditorContentTheme");
                }
              };
            }
          ),
          /***/
          413: (
            /***/
            (G, E, _) => {
              "use strict";
              _.d(E, {
                /* harmony export */
                J: () => (
                  /* binding */
                  H
                ),
                /* harmony export */
                G: () => (
                  /* binding */
                  A
                )
                /* harmony export */
              });
              var H = function(c, h) {
                if (document.getElementById(h))
                  return !1;
                var l = new XMLHttpRequest();
                l.open("GET", c, !1), l.setRequestHeader("Accept", "text/javascript, application/javascript, application/ecmascript, application/x-ecmascript, */*; q=0.01"), l.send("");
                var g = document.createElement("script");
                g.type = "text/javascript", g.text = l.responseText, g.id = h, document.head.appendChild(g);
              }, A = function(c, h) {
                return new Promise(function(l, g) {
                  if (document.getElementById(h))
                    return l(!0), !1;
                  var b = document.createElement("script");
                  b.src = c, b.async = !0, document.head.appendChild(b), b.onerror = function(m) {
                    g(m);
                  }, b.onload = function() {
                    if (document.getElementById(h))
                      return b.remove(), l(!0), !1;
                    b.id = h, l(!0);
                  };
                });
              };
            }
          ),
          /***/
          290: (
            /***/
            (G, E, _) => {
              "use strict";
              _.d(E, {
                /* harmony export */
                c: () => (
                  /* binding */
                  H
                )
                /* harmony export */
              });
              var H = function(A, c) {
                if (!document.getElementById(c)) {
                  var h = document.createElement("link");
                  h.id = c, h.rel = "stylesheet", h.type = "text/css", h.href = A, document.getElementsByTagName("head")[0].appendChild(h);
                }
              };
            }
          ),
          /***/
          105: (
            /***/
            (G, E, _) => {
              "use strict";
              _.d(E, {
                /* harmony export */
                X: () => (
                  /* binding */
                  H
                )
                /* harmony export */
              });
              var H = function(A) {
                return A.replace(/\u00a0/g, " ");
              };
            }
          ),
          /***/
          410: (
            /***/
            (G, E, _) => {
              "use strict";
              _.d(E, {
                /* harmony export */
                G6: () => (
                  /* binding */
                  H
                ),
                /* harmony export */
                vU: () => (
                  /* binding */
                  A
                ),
                /* harmony export */
                pK: () => (
                  /* binding */
                  c
                ),
                /* harmony export */
                Le: () => (
                  /* binding */
                  h
                ),
                /* harmony export */
                yl: () => (
                  /* binding */
                  l
                ),
                /* harmony export */
                ns: () => (
                  /* binding */
                  g
                ),
                /* harmony export */
                i7: () => (
                  /* binding */
                  b
                )
                /* harmony export */
              });
              var H = function() {
                return navigator.userAgent.indexOf("Safari") > -1 && navigator.userAgent.indexOf("Chrome") === -1;
              }, A = function() {
                return navigator.userAgent.toLowerCase().indexOf("firefox") > -1;
              }, c = function() {
                try {
                  return typeof localStorage < "u";
                } catch {
                  return !1;
                }
              }, h = function() {
                return navigator.userAgent.indexOf("iPhone") > -1 ? "touchstart" : "click";
              }, l = function(m) {
                return navigator.platform.toUpperCase().indexOf("MAC") >= 0 ? !!(m.metaKey && !m.ctrlKey) : !!(!m.metaKey && m.ctrlKey);
              }, g = function(m) {
                return /Mac/.test(navigator.platform) || navigator.platform === "iPhone" ? m.indexOf("⇧") > -1 && A() && (m = m.replace(";", ":").replace("=", "+").replace("-", "_")) : (m.startsWith("⌘") ? m = m.replace("⌘", "⌘+") : m.startsWith("⌥") && m.substr(1, 1) !== "⌘" ? m = m.replace("⌥", "⌥+") : m = m.replace("⇧⌘", "⌘+⇧+").replace("⌥⌘", "⌥+⌘+"), m = m.replace("⌘", "Ctrl").replace("⇧", "Shift").replace("⌥", "Alt"), m.indexOf("Shift") > -1 && (m = m.replace(";", ":").replace("=", "+").replace("-", "_"))), m;
              }, b = function() {
                return /Chrome/.test(navigator.userAgent) && /Google Inc/.test(navigator.vendor);
              };
            }
          ),
          /***/
          494: (
            /***/
            (G, E, _) => {
              "use strict";
              _.d(E, {
                /* harmony export */
                Wb: () => (
                  /* binding */
                  H
                ),
                /* harmony export */
                on: () => (
                  /* binding */
                  A
                ),
                /* harmony export */
                Qf: () => (
                  /* binding */
                  c
                )
                /* harmony export */
              });
              var H = function() {
                return ([1e7].toString() + -1e3 + -4e3 + -8e3 + -1e11).replace(/[018]/g, function(h) {
                  return (parseInt(h, 10) ^ window.crypto.getRandomValues(new Uint32Array(1))[0] & 15 >> parseInt(h, 10) / 4).toString(16);
                });
              }, A = function(h, l) {
                l === void 0 && (l = window.location.search);
                var g = l.substring(l.indexOf("?")), b = g.indexOf("#"), m = new URLSearchParams(g.substring(0, b >= 0 ? b : void 0));
                return m.get(h);
              }, c = function(h) {
                return Function('"use strict";return ('.concat(h, ")"))();
              };
            }
          ),
          /***/
          106: (
            /***/
            (G, E, _) => {
              "use strict";
              _.d(E, {
                /* harmony export */
                JQ: () => (
                  /* binding */
                  A
                ),
                /* harmony export */
                E2: () => (
                  /* binding */
                  h
                ),
                /* harmony export */
                O9: () => (
                  /* binding */
                  l
                ),
                /* harmony export */
                a1: () => (
                  /* binding */
                  g
                ),
                /* harmony export */
                F9: () => (
                  /* binding */
                  b
                ),
                /* harmony export */
                lG: () => (
                  /* binding */
                  m
                ),
                /* harmony export */
                fb: () => (
                  /* binding */
                  w
                ),
                /* harmony export */
                DX: () => (
                  /* binding */
                  C
                )
                /* harmony export */
              });
              var H = _(771), A = function(v, d) {
                for (var u = w(v, d), s = !1, k = !1; u && !u.classList.contains("vditor-reset") && !k; )
                  s = w(u.parentElement, d), s ? u = s : k = !0;
                return u || !1;
              }, c = function(v, d, u) {
                for (var s = g(v, d, u), k = !1, x = !1; s && !s.classList.contains("vditor-reset") && !x; )
                  k = g(s.parentElement, d, u), k ? s = k : x = !0;
                return s || !1;
              }, h = function(v, d) {
                for (var u = (0, H.S)(v, d), s = !1, k = !1; u && !u.classList.contains("vditor-reset") && !k; )
                  s = (0, H.S)(u.parentElement, d), s ? u = s : k = !0;
                return u || !1;
              }, l = function(v) {
                var d = h(v, "UL"), u = h(v, "OL"), s = d;
                return u && (!d || d && u.contains(d)) && (s = u), s;
              }, g = function(v, d, u) {
                if (!v)
                  return !1;
                v.nodeType === 3 && (v = v.parentElement);
                for (var s = v, k = !1; s && !k && !s.classList.contains("vditor-reset"); )
                  s.getAttribute(d) === u ? k = !0 : s = s.parentElement;
                return k && s;
              }, b = function(v) {
                if (!v)
                  return !1;
                v.nodeType === 3 && (v = v.parentElement);
                var d = v, u = !1, s = g(v, "data-block", "0");
                if (s)
                  return s;
                for (; d && !u && !d.classList.contains("vditor-reset"); )
                  d.tagName === "H1" || d.tagName === "H2" || d.tagName === "H3" || d.tagName === "H4" || d.tagName === "H5" || d.tagName === "H6" || d.tagName === "P" || d.tagName === "BLOCKQUOTE" || d.tagName === "OL" || d.tagName === "UL" ? u = !0 : d = d.parentElement;
                return u && d;
              }, m = function(v, d) {
                if (!v)
                  return !1;
                v.nodeType === 3 && (v = v.parentElement);
                for (var u = v, s = !1; u && !s && !u.classList.contains("vditor-reset"); )
                  u.nodeName === d ? s = !0 : u = u.parentElement;
                return s && u;
              }, w = function(v, d) {
                if (!v)
                  return !1;
                v.nodeType === 3 && (v = v.parentElement);
                for (var u = v, s = !1; u && !s && !u.classList.contains("vditor-reset"); )
                  u.classList.contains(d) ? s = !0 : u = u.parentElement;
                return s && u;
              }, C = function(v) {
                for (; v && v.lastChild; )
                  v = v.lastChild;
                return v;
              };
            }
          ),
          /***/
          771: (
            /***/
            (G, E, _) => {
              "use strict";
              _.d(E, {
                /* harmony export */
                S: () => (
                  /* binding */
                  H
                ),
                /* harmony export */
                W: () => (
                  /* binding */
                  A
                )
                /* harmony export */
              });
              var H = function(c, h) {
                if (!c)
                  return !1;
                c.nodeType === 3 && (c = c.parentElement);
                for (var l = c, g = !1; l && !g && !l.classList.contains("vditor-reset"); )
                  l.nodeName.indexOf(h) === 0 ? g = !0 : l = l.parentElement;
                return g && l;
              }, A = function(c) {
                var h = H(c, "H");
                return h && h.tagName.length === 2 && h.tagName !== "HR" ? h : !1;
              };
            }
          ),
          /***/
          673: (
            /***/
            (G, E, _) => {
              "use strict";
              _.d(E, {
                /* harmony export */
                T: () => (
                  /* binding */
                  H
                )
                /* harmony export */
              });
              var H = function() {
                for (var A = [], c = 0; c < arguments.length; c++)
                  A[c] = arguments[c];
                for (var h = {}, l = function(b) {
                  for (var m in b)
                    b.hasOwnProperty(m) && (Object.prototype.toString.call(b[m]) === "[object Object]" ? h[m] = H(h[m], b[m]) : h[m] = b[m]);
                }, g = 0; g < A.length; g++)
                  l(A[g]);
                return h;
              };
            }
          ),
          /***/
          810: (
            /***/
            (G, E, _) => {
              "use strict";
              _.d(E, {
                /* harmony export */
                zh: () => (
                  /* binding */
                  h
                ),
                /* harmony export */
                Ny: () => (
                  /* binding */
                  l
                ),
                /* harmony export */
                Gb: () => (
                  /* binding */
                  g
                ),
                /* harmony export */
                Hc: () => (
                  /* binding */
                  b
                ),
                /* harmony export */
                im: () => (
                  /* binding */
                  m
                ),
                /* harmony export */
                $j: () => (
                  /* binding */
                  w
                ),
                /* harmony export */
                ib: () => (
                  /* binding */
                  C
                ),
                /* harmony export */
                oC: () => (
                  /* binding */
                  v
                )
                /* harmony export */
              });
              var H = _(145), A = _(410), c = _(106), h = function(d) {
                var u, s = d[d.currentMode].element;
                return getSelection().rangeCount > 0 && (u = getSelection().getRangeAt(0), s.isEqualNode(u.startContainer) || s.contains(u.startContainer)) ? u : d[d.currentMode].range ? d[d.currentMode].range : (s.focus(), u = s.ownerDocument.createRange(), u.setStart(s, 0), u.collapse(!0), u);
              }, l = function(d) {
                var u = window.getSelection().getRangeAt(0);
                if (!d.contains(u.startContainer) && !(0, c.fb)(u.startContainer, "vditor-panel--none"))
                  return {
                    left: 0,
                    top: 0
                  };
                var s = d.parentElement.getBoundingClientRect(), k;
                if (u.getClientRects().length === 0)
                  if (u.startContainer.nodeType === 3) {
                    var x = u.startContainer.parentElement;
                    if (x && x.getClientRects().length > 0)
                      k = x.getClientRects()[0];
                    else
                      return {
                        left: 0,
                        top: 0
                      };
                  } else {
                    var L = u.startContainer.children;
                    if (L[u.startOffset] && L[u.startOffset].getClientRects().length > 0)
                      k = L[u.startOffset].getClientRects()[0];
                    else if (u.startContainer.childNodes.length > 0) {
                      var D = u.cloneRange();
                      u.selectNode(u.startContainer.childNodes[Math.max(0, u.startOffset - 1)]), k = u.getClientRects()[0], u.setEnd(D.endContainer, D.endOffset), u.setStart(D.startContainer, D.startOffset);
                    } else
                      k = u.startContainer.getClientRects()[0];
                    if (!k) {
                      for (var B = u.startContainer.childNodes[u.startOffset]; !B.getClientRects || B.getClientRects && B.getClientRects().length === 0; )
                        B = B.parentElement;
                      k = B.getClientRects()[0];
                    }
                  }
                else
                  k = u.getClientRects()[0];
                return {
                  left: k.left - s.left,
                  top: k.top - s.top
                };
              }, g = function(d, u) {
                if (!u) {
                  if (getSelection().rangeCount === 0)
                    return !1;
                  u = getSelection().getRangeAt(0);
                }
                var s = u.commonAncestorContainer;
                return d.isEqualNode(s) || d.contains(s);
              }, b = function(d) {
                var u = window.getSelection();
                u.removeAllRanges(), u.addRange(d);
              }, m = function(d, u, s) {
                var k = {
                  end: 0,
                  start: 0
                };
                if (!s) {
                  if (getSelection().rangeCount === 0)
                    return k;
                  s = window.getSelection().getRangeAt(0);
                }
                if (g(u, s)) {
                  var x = s.cloneRange();
                  d.childNodes[0] && d.childNodes[0].childNodes[0] ? x.setStart(d.childNodes[0].childNodes[0], 0) : x.selectNodeContents(d), x.setEnd(s.startContainer, s.startOffset), k.start = x.toString().length, k.end = k.start + s.toString().length;
                }
                return k;
              }, w = function(d, u, s) {
                var k = 0, x = 0, L = s.childNodes[x], D = !1, B = !1;
                d = Math.max(0, d), u = Math.max(0, u);
                var K = s.ownerDocument.createRange();
                for (K.setStart(L || s, 0), K.collapse(!0); !B && L; ) {
                  var $ = k + L.textContent.length;
                  if (!D && d >= k && d <= $ && (d === 0 ? K.setStart(L, 0) : L.childNodes[0].nodeType === 3 ? K.setStart(L.childNodes[0], d - k) : L.nextSibling ? K.setStartBefore(L.nextSibling) : K.setStartAfter(L), D = !0, d === u)) {
                    B = !0;
                    break;
                  }
                  D && u >= k && u <= $ && (u === 0 ? K.setEnd(L, 0) : L.childNodes[0].nodeType === 3 ? K.setEnd(L.childNodes[0], u - k) : L.nextSibling ? K.setEndBefore(L.nextSibling) : K.setEndAfter(L), B = !0), k = $, L = s.childNodes[++x];
                }
                return !B && s.childNodes[x - 1] && K.setStartBefore(s.childNodes[x - 1]), b(K), K;
              }, C = function(d, u) {
                var s = d.querySelector("wbr");
                if (s) {
                  if (!s.previousElementSibling)
                    s.previousSibling ? u.setStart(s.previousSibling, s.previousSibling.textContent.length) : s.nextSibling ? s.nextSibling.nodeType === 3 ? u.setStart(s.nextSibling, 0) : u.setStartBefore(s.nextSibling) : u.setStart(s.parentElement, 0);
                  else if (s.previousElementSibling.isSameNode(s.previousSibling))
                    if (s.previousElementSibling.lastChild) {
                      u.setStartBefore(s), u.collapse(!0), b(u), (0, A.i7)() && (s.previousElementSibling.tagName === "EM" || s.previousElementSibling.tagName === "STRONG" || s.previousElementSibling.tagName === "S") && (u.insertNode(document.createTextNode(H.g.ZWSP)), u.collapse(!1)), s.remove();
                      return;
                    } else
                      u.setStartAfter(s.previousElementSibling);
                  else
                    u.setStart(s.previousSibling, s.previousSibling.textContent.length);
                  u.collapse(!0), s.remove(), b(u);
                }
              }, v = function(d, u) {
                var s = document.createElement("div");
                s.innerHTML = d;
                var k = s.querySelectorAll("p");
                k.length === 1 && !k[0].previousSibling && !k[0].nextSibling && u[u.currentMode].element.children.length > 0 && s.firstElementChild.tagName === "P" && (d = k[0].innerHTML.trim());
                var x = document.createElement("div");
                x.innerHTML = d;
                var L = h(u);
                if (L.toString() !== "" && (u[u.currentMode].preventInput = !0, document.execCommand("delete", !1, "")), x.firstElementChild && x.firstElementChild.getAttribute("data-block") === "0") {
                  x.lastElementChild.insertAdjacentHTML("beforeend", "<wbr>");
                  var D = (0, c.F9)(L.startContainer);
                  if (!D)
                    u[u.currentMode].element.insertAdjacentHTML("beforeend", x.innerHTML);
                  else {
                    var B = (0, c.lG)(L.startContainer, "LI");
                    B && x.firstElementChild.tagName === "UL" ? B.insertAdjacentHTML("afterend", x.firstElementChild.innerHTML) : D.insertAdjacentHTML("afterend", x.innerHTML);
                  }
                  C(u[u.currentMode].element, L);
                } else {
                  var K = document.createElement("template");
                  K.innerHTML = d, L.insertNode(K.content.cloneNode(!0)), L.collapse(!1), b(L);
                }
              };
            }
          )
          /******/
        }, at = {};
        function Y(G) {
          var E = at[G];
          if (E !== void 0)
            return E.exports;
          var _ = at[G] = {
            /******/
            // no module.id needed
            /******/
            // no module.loaded needed
            /******/
            exports: {}
            /******/
          };
          return Xe[G](_, _.exports, Y), _.exports;
        }
        Y.d = (G, E) => {
          for (var _ in E)
            Y.o(E, _) && !Y.o(G, _) && Object.defineProperty(G, _, { enumerable: !0, get: E[_] });
        }, Y.o = (G, E) => Object.prototype.hasOwnProperty.call(G, E), Y.r = (G) => {
          typeof Symbol < "u" && Symbol.toStringTag && Object.defineProperty(G, Symbol.toStringTag, { value: "Module" }), Object.defineProperty(G, "__esModule", { value: !0 });
        };
        var Ge = {};
        return (() => {
          "use strict";
          Y.d(Ge, {
            default: () => (
              /* binding */
              ji
            )
          });
          var G = Y(408), E = Y(145), _ = Y(105), H = function(e) {
            return e.currentMode === "sv" ? (0, _.X)("".concat(e.sv.element.textContent, `
`).replace(/\n\n$/, `
`)) : e.currentMode === "wysiwyg" ? e.lute.VditorDOM2Md(e.wysiwyg.element.innerHTML) : e.currentMode === "ir" ? e.lute.VditorIRDOM2Md(e.ir.element.innerHTML) : "";
          }, A = Y(413), c = (
            /** @class */
            function() {
              function e() {
                this.element = document.createElement("div"), this.element.className = "vditor-devtools", this.element.innerHTML = '<div class="vditor-reset--error"></div><div style="height: 100%;"></div>';
              }
              return e.prototype.renderEchart = function(t) {
                var n = this;
                t.devtools.element.style.display === "block" && (0, A.G)("".concat(t.options.cdn, "/dist/js/echarts/echarts.min.js?v=5.5.1"), "vditorEchartsScript").then(function() {
                  n.ASTChart || (n.ASTChart = echarts.init(t.devtools.element.lastElementChild));
                  try {
                    n.element.lastElementChild.style.display = "block", n.element.firstElementChild.innerHTML = "", n.ASTChart.setOption({
                      series: [
                        {
                          data: JSON.parse(t.lute.RenderEChartsJSON(H(t))),
                          initialTreeDepth: -1,
                          label: {
                            align: "left",
                            backgroundColor: "rgba(68, 77, 86, .68)",
                            borderRadius: 3,
                            color: "#d1d5da",
                            fontSize: 12,
                            lineHeight: 12,
                            offset: [9, 12],
                            padding: [2, 4, 2, 4],
                            position: "top",
                            verticalAlign: "middle"
                          },
                          lineStyle: {
                            color: "#4285f4",
                            type: "curve",
                            width: 1
                          },
                          orient: "vertical",
                          roam: !0,
                          type: "tree"
                        }
                      ],
                      toolbox: {
                        bottom: 25,
                        emphasis: {
                          iconStyle: {
                            color: "#4285f4"
                          }
                        },
                        feature: {
                          restore: {
                            show: !0
                          },
                          saveAsImage: {
                            show: !0
                          }
                        },
                        right: 15,
                        show: !0
                      }
                    }), n.ASTChart.resize();
                  } catch (r) {
                    n.element.lastElementChild.style.display = "none", n.element.firstElementChild.innerHTML = r;
                  }
                });
              }, e;
            }()
          ), h = Y(161), l = Y(410), g = function(e, t) {
            t.forEach(function(n) {
              if (e[n]) {
                var r = e[n].children[0];
                r && r.classList.contains("vditor-menu--current") && r.classList.remove("vditor-menu--current");
              }
            });
          }, b = function(e, t) {
            t.forEach(function(n) {
              if (e[n]) {
                var r = e[n].children[0];
                r && !r.classList.contains("vditor-menu--current") && r.classList.add("vditor-menu--current");
              }
            });
          }, m = function(e, t) {
            t.forEach(function(n) {
              if (e[n]) {
                var r = e[n].children[0];
                r && r.classList.contains(E.g.CLASS_MENU_DISABLED) && r.classList.remove(E.g.CLASS_MENU_DISABLED);
              }
            });
          }, w = function(e, t) {
            t.forEach(function(n) {
              if (e[n]) {
                var r = e[n].children[0];
                r && !r.classList.contains(E.g.CLASS_MENU_DISABLED) && r.classList.add(E.g.CLASS_MENU_DISABLED);
              }
            });
          }, C = function(e, t) {
            t.forEach(function(n) {
              e[n] && e[n] && (e[n].style.display = "none");
            });
          }, v = function(e, t) {
            t.forEach(function(n) {
              e[n] && e[n] && (e[n].style.display = "block");
            });
          }, d = function(e, t, n) {
            t.includes("subToolbar") && (e.toolbar.element.querySelectorAll(".vditor-hint").forEach(function(r) {
              n && r.isEqualNode(n) || (r.style.display = "none");
            }), e.toolbar.elements.emoji && (e.toolbar.elements.emoji.lastElementChild.style.display = "none")), t.includes("hint") && (e.hint.element.style.display = "none"), e.wysiwyg.popover && t.includes("popover") && (e.wysiwyg.popover.style.display = "none");
          }, u = function(e, t, n, r) {
            n.addEventListener((0, l.Le)(), function(i) {
              i.preventDefault(), i.stopPropagation(), !n.classList.contains(E.g.CLASS_MENU_DISABLED) && (e.toolbar.element.querySelectorAll(".vditor-hint--current").forEach(function(a) {
                a.classList.remove("vditor-hint--current");
              }), t.style.display === "block" ? t.style.display = "none" : (d(e, ["subToolbar", "hint", "popover"], n.parentElement.parentElement), n.classList.contains("vditor-tooltipped") || n.classList.add("vditor-hint--current"), t.style.display = "block", e.toolbar.element.getBoundingClientRect().right - n.getBoundingClientRect().right < 250 ? t.classList.add("vditor-panel--left") : t.classList.remove("vditor-panel--left")));
            });
          }, s = Y(106), k = Y(771), x = function(e, t, n, r) {
            r && console.log("".concat(e, " - ").concat(n, ": ").concat(t));
          }, L = Y(135), D = Y(775), B = Y(428), K = Y(325), $ = Y(483), ae = Y(999), re = Y(472), me = Y(637), fe = Y(11), le = Y(194), ge = Y(229), ke = Y(825), mt = Y(497), gt = function(e, t, n) {
            n === void 0 && (n = "sv");
            var r = document.createElement("div");
            r.innerHTML = e;
            var i = !1;
            r.childElementCount === 1 && r.lastElementChild.style.fontFamily.indexOf("monospace") > -1 && (i = !0);
            var a = r.querySelectorAll("pre");
            if (r.childElementCount === 1 && a.length === 1 && a[0].className !== "vditor-wysiwyg" && a[0].className !== "vditor-sv" && (i = !0), e.indexOf(`
<p class="p1">`) === 0 && (i = !0), r.childElementCount === 1 && r.firstElementChild.tagName === "TABLE" && r.querySelector(".line-number") && r.querySelector(".line-content") && (i = !0), i) {
              var o = t || e;
              return /\n/.test(o) || a.length === 1 ? n === "wysiwyg" ? '<div class="vditor-wysiwyg__block" data-block="0" data-type="code-block"><pre><code>'.concat(o.replace(/&/g, "&amp;").replace(/</g, "&lt;"), "<wbr></code></pre></div>") : "\n```\n" + o.replace(/&/g, "&amp;").replace(/</g, "&lt;") + "\n```" : n === "wysiwyg" ? "<code>".concat(o.replace(/&/g, "&amp;").replace(/</g, "&lt;"), "</code><wbr>") : "`".concat(o, "`");
            }
            return !1;
          }, we = function(e, t) {
            if (e) {
              if (e.parentElement.getAttribute("data-type") === "html-block") {
                e.setAttribute("data-render", "1");
                return;
              }
              var n = e.firstElementChild.className.replace("language-", "");
              if (n === "abc")
                (0, L.Q)(e, t.options.cdn);
              else if (n === "mermaid")
                (0, me.i)(e, t.options.cdn, t.options.theme);
              else if (n === "smiles")
                (0, ke.J)(e, t.options.cdn, t.options.theme);
              else if (n === "markmap")
                (0, fe.K)(e, t.options.cdn);
              else if (n === "flowchart")
                (0, K.P)(e, t.options.cdn);
              else if (n === "echarts")
                (0, D.p)(e, t.options.cdn, t.options.theme);
              else if (n === "mindmap")
                (0, le.P)(e, t.options.cdn, t.options.theme);
              else if (n === "plantuml")
                (0, ge.B)(e, t.options.cdn);
              else if (n === "graphviz")
                (0, $.v)(e, t.options.cdn);
              else if (n === "wavedrom")
                (0, mt.F)(e, t.options.cdn);
              else if (n === "math")
                (0, re.H)(e, { cdn: t.options.cdn, math: t.options.preview.math });
              else {
                var r = t.options.customRenders.find(function(i) {
                  if (i.language === n)
                    return i.render(e, t), !0;
                });
                r || ((0, ae.s)(Object.assign({}, t.options.preview.hljs), e, t.options.cdn), (0, B.O)(e, t.options.preview.hljs));
              }
              e.setAttribute("data-render", "1");
            }
          }, M = Y(810), je = function(e) {
            if (e.currentMode !== "sv") {
              var t = e[e.currentMode].element, n = e.outline.render(e);
              n === "" && (n = "[ToC]"), t.querySelectorAll('[data-type="toc-block"]').forEach(function(r) {
                r.innerHTML = n, (0, re.H)(r, {
                  cdn: e.options.cdn,
                  math: e.options.preview.math
                });
              });
            }
          }, yt = function(e, t) {
            var n = (0, s.lG)(e.target, "SPAN");
            if (n && (0, s.fb)(n, "vditor-toc")) {
              var r = t[t.currentMode].element.querySelector("#" + n.getAttribute("data-target-id"));
              if (r)
                if (t.options.height === "auto") {
                  var i = r.offsetTop + t.element.offsetTop;
                  t.options.toolbarConfig.pin || (i += t.toolbar.element.offsetHeight), window.scrollTo(window.scrollX, i);
                } else
                  t.element.offsetTop < window.scrollY && window.scrollTo(window.scrollX, t.element.offsetTop), t[t.currentMode].element.scrollTop = r.offsetTop;
              return;
            }
          }, bt = function(e, t, n, r) {
            if (e.previousElementSibling && e.previousElementSibling.classList.contains("vditor-toc")) {
              if (n.key === "Backspace" && (0, M.im)(e, t[t.currentMode].element, r).start === 0)
                return e.previousElementSibling.remove(), Q(t), !0;
              if (et(t, n, r, e, e.previousElementSibling))
                return !0;
            }
            if (e.nextElementSibling && e.nextElementSibling.classList.contains("vditor-toc")) {
              if (n.key === "Delete" && (0, M.im)(e, t[t.currentMode].element, r).start >= e.textContent.trimRight().length)
                return e.nextElementSibling.remove(), Q(t), !0;
              if (ft(t, n, r, e, e.nextElementSibling))
                return !0;
            }
            if (n.key === "Backspace" || n.key === "Delete") {
              var i = (0, s.fb)(r.startContainer, "vditor-toc");
              if (i)
                return i.remove(), Q(t), !0;
            }
          }, Ke = function(e, t, n, r) {
            n === void 0 && (n = !1);
            var i = (0, s.F9)(t.startContainer);
            if (i && !n && i.getAttribute("data-type") !== "code-block") {
              if (qt(i.innerHTML) && i.previousElementSibling || zt(i.innerHTML))
                return;
              for (
                var a = (0, M.im)(i, e.ir.element, t).start, o = !0, p = a - 1;
                // 软换行后有空格
                p > i.textContent.substr(0, a).lastIndexOf(`
`);
                p--
              )
                if (i.textContent.charAt(p) !== " " && // 多个 tab 前删除不形成代码块 https://github.com/Vanessa219/vditor/issues/162 1
                i.textContent.charAt(p) !== "	") {
                  o = !1;
                  break;
                }
              a === 0 && (o = !1);
              for (var y = !0, p = a - 1; p < i.textContent.length; p++)
                if (i.textContent.charAt(p) !== " " && i.textContent.charAt(p) !== `
`) {
                  y = !1;
                  break;
                }
              if (o) {
                typeof e.options.input == "function" && e.options.input(H(e));
                return;
              }
              if (y && /^#{1,6} $/.test(i.textContent) && (y = !1), y) {
                var f = (0, s.fb)(t.startContainer, "vditor-ir__marker");
                if (!f) {
                  var S = t.startContainer.previousSibling;
                  S && S.nodeType !== 3 && S.classList.contains("vditor-ir__node--expand") && S.classList.remove("vditor-ir__node--expand"), typeof e.options.input == "function" && e.options.input(H(e));
                  return;
                }
              }
            }
            if (e.ir.element.querySelectorAll(".vditor-ir__node--expand").forEach(function(te) {
              te.classList.remove("vditor-ir__node--expand");
            }), i || (i = e.ir.element), !i.querySelector("wbr")) {
              var T = (0, s.fb)(t.startContainer, "vditor-ir__preview");
              T ? T.previousElementSibling.insertAdjacentHTML("beforeend", "<wbr>") : t.insertNode(document.createElement("wbr"));
            }
            i.querySelectorAll("[style]").forEach(function(te) {
              te.removeAttribute("style");
            }), i.getAttribute("data-type") === "link-ref-defs-block" && (i = e.ir.element);
            var P = i.isEqualNode(e.ir.element), N = (0, s.a1)(i, "data-type", "footnotes-block"), O = "";
            if (P)
              O = i.innerHTML;
            else {
              var U = (0, k.S)(t.startContainer, "BLOCKQUOTE"), j = (0, s.O9)(t.startContainer);
              if (j && (i = j), U && (!j || j && !U.contains(j)) && (i = U), N && (i = N), O = i.outerHTML, i.tagName === "UL" || i.tagName === "OL") {
                var R = i.previousElementSibling, Z = i.nextElementSibling;
                R && (R.tagName === "UL" || R.tagName === "OL") && (O = R.outerHTML + O, R.remove()), Z && (Z.tagName === "UL" || Z.tagName === "OL") && (O = O + Z.outerHTML, Z.remove()), O = O.replace("<div><wbr><br></div>", "<li><p><wbr><br></p></li>");
              } else
                i.previousElementSibling && i.previousElementSibling.textContent.replace(E.g.ZWSP, "") !== "" && r && r.inputType === "insertParagraph" && (O = i.previousElementSibling.outerHTML + O, i.previousElementSibling.remove());
              i.innerText.startsWith("```") || (e.ir.element.querySelectorAll("[data-type='link-ref-defs-block']").forEach(function(te) {
                te && !i.isEqualNode(te) && (O += te.outerHTML, te.remove());
              }), e.ir.element.querySelectorAll("[data-type='footnotes-block']").forEach(function(te) {
                te && !i.isEqualNode(te) && (O += te.outerHTML, te.remove());
              }));
            }
            if (x("SpinVditorIRDOM", O, "argument", e.options.debugger), O = e.lute.SpinVditorIRDOM(O), x("SpinVditorIRDOM", O, "result", e.options.debugger), P)
              i.innerHTML = O;
            else if (i.outerHTML = O, N) {
              var X = (0, s.a1)(e.ir.element.querySelector("wbr"), "data-type", "footnotes-def");
              if (X) {
                var V = X.textContent, ee = V.substring(1, V.indexOf("]:")), se = e.ir.element.querySelector('sup[data-type="footnotes-ref"][data-footnotes-label="'.concat(ee, '"]'));
                se && se.setAttribute("aria-label", V.substr(ee.length + 3).trim().substr(0, 24));
              }
            }
            var Ee, ue = e.ir.element.querySelectorAll("[data-type='link-ref-defs-block']");
            ue.forEach(function(te, Te) {
              Te === 0 ? Ee = te : (Ee.insertAdjacentHTML("beforeend", te.innerHTML), te.remove());
            }), ue.length > 0 && e.ir.element.insertAdjacentElement("beforeend", ue[0]);
            var De, Se = e.ir.element.querySelectorAll("[data-type='footnotes-block']");
            Se.forEach(function(te, Te) {
              Te === 0 ? De = te : (De.insertAdjacentHTML("beforeend", te.innerHTML), te.remove());
            }), Se.length > 0 && e.ir.element.insertAdjacentElement("beforeend", Se[0]), (0, M.ib)(e.ir.element, t), e.ir.element.querySelectorAll(".vditor-ir__preview[data-render='2']").forEach(function(te) {
              we(te, e);
            }), je(e), We(e, {
              enableAddUndoStack: !0,
              enableHint: !0,
              enableInput: !0
            });
          }, I = function(e, t) {
            if (e === "")
              return !1;
            if (e.indexOf("⇧") === -1 && e.indexOf("⌘") === -1 && e.indexOf("⌥") === -1)
              return !(0, l.yl)(t) && !t.altKey && !t.shiftKey && t.code === e;
            if (e === "⇧Tab")
              return !!(!(0, l.yl)(t) && !t.altKey && t.shiftKey && t.code === "Tab");
            var n = e.split("");
            if (e.startsWith("⌥")) {
              var r = n.length === 3 ? n[2] : n[1];
              return !!((n.length === 3 ? (0, l.yl)(t) : !(0, l.yl)(t)) && t.altKey && !t.shiftKey && t.code === (/^[0-9]$/.test(r) ? "Digit" : "Key") + r);
            }
            e === "⌘Enter" && (n = ["⌘", "Enter"]);
            var i = n.length > 2 && n[0] === "⇧", a = i ? n[2] : n[1];
            return i && ((0, l.vU)() || !/Mac/.test(navigator.platform)) && (a === "-" ? a = "_" : a === "=" && (a = "+")), !!((0, l.yl)(t) && t.key.toLowerCase() === a.toLowerCase() && !t.altKey && (!i && !t.shiftKey || i && t.shiftKey));
          }, ie = function(e) {
            var t = e.startContainer;
            if (t.nodeType === 3 && t.nodeValue.length !== e.startOffset)
              return !1;
            for (var n = t.nextSibling; n && n.textContent === ""; )
              n = n.nextSibling;
            if (n) {
              if (n && n.nodeType !== 3 && n.classList.contains("vditor-ir__node") && !n.getAttribute("data-block"))
                return n;
            } else {
              var r = (0, s.fb)(t, "vditor-ir__marker");
              if (r && !r.nextSibling) {
                var i = t.parentElement.parentElement.nextSibling;
                if (i && i.nodeType !== 3 && i.classList.contains("vditor-ir__node"))
                  return i;
              }
              return !1;
            }
            return !1;
          }, F = function(e) {
            var t = e.startContainer, n = t.previousSibling;
            return t.nodeType === 3 && e.startOffset === 0 && n && n.nodeType !== 3 && // *em*|text
            n.classList.contains("vditor-ir__node") && !n.getAttribute("data-block") ? n : !1;
          }, W = function(e, t) {
            t.ir.element.querySelectorAll(".vditor-ir__node--expand").forEach(function(o) {
              o.classList.remove("vditor-ir__node--expand");
            });
            var n = (0, s.JQ)(e.startContainer, "vditor-ir__node"), r = !e.collapsed && (0, s.JQ)(e.endContainer, "vditor-ir__node");
            if (!(!e.collapsed && (!n || n !== r))) {
              n && (n.classList.add("vditor-ir__node--expand"), n.classList.remove("vditor-ir__node--hidden"), (0, M.Hc)(e));
              var i = ie(e);
              if (i) {
                i.classList.add("vditor-ir__node--expand"), i.classList.remove("vditor-ir__node--hidden");
                return;
              }
              var a = F(e);
              if (a) {
                a.classList.add("vditor-ir__node--expand"), a.classList.remove("vditor-ir__node--hidden");
                return;
              }
            }
          }, pe = function(e, t) {
            if (e.ir.composingLock = t.isComposing, t.isComposing)
              return !1;
            t.key.indexOf("Arrow") === -1 && t.key !== "Meta" && t.key !== "Control" && t.key !== "Alt" && t.key !== "Shift" && t.key !== "CapsLock" && t.key !== "Escape" && !/^F\d{1,2}$/.test(t.key) && e.undo.recordFirstPosition(e, t);
            var n = (0, M.zh)(e), r = n.startContainer;
            if (!yn(t, e, r) || (bn(n, e, t), Nn(n), t.key !== "Enter" && t.key !== "Tab" && t.key !== "Backspace" && t.key.indexOf("Arrow") === -1 && !(0, l.yl)(t) && t.key !== "Escape" && t.key !== "Delete"))
              return !1;
            var i = (0, s.a1)(r, "data-newline", "1");
            if (!(0, l.yl)(t) && !t.altKey && !t.shiftKey && t.key === "Enter" && i && n.startOffset < i.textContent.length) {
              var a = i.previousElementSibling;
              a && (n.insertNode(document.createTextNode(a.textContent)), n.collapse(!1));
              var o = i.nextSibling;
              o && (n.insertNode(document.createTextNode(o.textContent)), n.collapse(!0));
            }
            var p = (0, s.lG)(r, "P");
            if (_n(t, e, p, n) || Cn(n, e, p, t) || Dn(e, n, t, p))
              return !0;
            var y = (0, s.fb)(r, "vditor-ir__marker--pre");
            if (y && y.tagName === "PRE") {
              var f = y.firstChild;
              if (xn(e, t, y, n) || (f.getAttribute("data-type") === "math-block" || f.getAttribute("data-type") === "html-block") && et(e, t, n, f, y.parentElement) || ft(e, t, n, f, y.parentElement))
                return !0;
            }
            var S = (0, s.a1)(r, "data-type", "code-block-info");
            if (S) {
              if (t.key === "Enter" || t.key === "Tab")
                return n.selectNodeContents(S.nextElementSibling.firstChild), n.collapse(!0), t.preventDefault(), d(e, ["hint"]), !0;
              if (t.key === "Backspace") {
                var T = (0, M.im)(S, e.ir.element).start;
                T === 1 && n.setStart(r, 0), T === 2 && (e.hint.recentLanguage = "");
              }
              if (et(e, t, n, S, S.parentElement))
                return d(e, ["hint"]), !0;
            }
            var P = (0, s.lG)(r, "TD") || (0, s.lG)(r, "TH");
            if (t.key.indexOf("Arrow") > -1 && P) {
              var N = vr(P);
              if (N && et(e, t, n, P, N))
                return !0;
              var O = Er(P);
              if (O && ft(e, t, n, P, O))
                return !0;
            }
            if (An(e, t, n) || Hn(e, n, t) || Gt(e, n, t))
              return !0;
            var U = (0, k.W)(r);
            if (U) {
              if (I("⌘=", t)) {
                var j = U.querySelector(".vditor-ir__marker--heading");
                return j && j.textContent.trim().length > 1 && dt(e, j.textContent.substr(1)), t.preventDefault(), !0;
              }
              if (I("⌘-", t)) {
                var j = U.querySelector(".vditor-ir__marker--heading");
                return j && j.textContent.trim().length < 6 && dt(e, j.textContent.trim() + "# "), t.preventDefault(), !0;
              }
            }
            var R = (0, s.F9)(r);
            if (t.key === "Backspace" && !(0, l.yl)(t) && !t.shiftKey && !t.altKey && n.toString() === "") {
              if (On(e, n, t, p))
                return !0;
              if (R && R.previousElementSibling && R.tagName !== "UL" && R.tagName !== "OL" && (R.previousElementSibling.getAttribute("data-type") === "code-block" || R.previousElementSibling.getAttribute("data-type") === "math-block")) {
                var Z = (0, M.im)(R, e.ir.element, n).start;
                if (Z === 0 || Z === 1 && R.innerText.startsWith(E.g.ZWSP))
                  return n.selectNodeContents(R.previousElementSibling.querySelector(".vditor-ir__marker--pre code")), n.collapse(!1), W(n, e), R.textContent.trim().replace(E.g.ZWSP, "") === "" && (R.remove(), We(e)), t.preventDefault(), !0;
              }
              if (U) {
                var X = U.firstElementChild.textContent.length;
                (0, M.im)(U, e.ir.element).start === X && X !== 0 && (n.setStart(U.firstElementChild.firstChild, X - 1), n.collapse(!0), (0, M.Hc)(n));
              }
            }
            return (t.key === "ArrowUp" || t.key === "ArrowDown") && R && (R.querySelectorAll(".vditor-ir__node").forEach(function(V) {
              V.contains(r) || V.classList.add("vditor-ir__node--hidden");
            }), Rn(t, R, n)) ? !0 : (wn(n, t.key), R && bt(R, e, t, n) ? (t.preventDefault(), !0) : !1);
          }, z = Y(190), ye = function(e, t) {
            e.querySelectorAll("[data-type=footnotes-link]").forEach(function(n) {
              for (var r = n.parentElement, i = r.nextSibling; i && i.textContent.startsWith("    "); ) {
                var a = i;
                a.childNodes.forEach(function(o) {
                  r.append(o.cloneNode(!0));
                }), i = i.nextSibling, a.remove();
              }
              t && t(r);
            });
          }, oe = function(e, t) {
            var n, r = getSelection().getRangeAt(0).cloneRange(), i = r.startContainer;
            r.startContainer.nodeType !== 3 && r.startContainer.tagName === "DIV" && (i = r.startContainer.childNodes[r.startOffset - 1]);
            var a = (0, s.a1)(i, "data-block", "0");
            if (a && t && (t.inputType === "deleteContentBackward" || t.data === " ")) {
              for (
                var o = (0, M.im)(a, e.sv.element, r).start, p = !0, y = o - 1;
                // 软换行后有空格
                y > a.textContent.substr(0, o).lastIndexOf(`
`);
                y--
              )
                if (a.textContent.charAt(y) !== " " && // 多个 tab 前删除不形成代码块 https://github.com/Vanessa219/vditor/issues/162 1
                a.textContent.charAt(y) !== "	") {
                  p = !1;
                  break;
                }
              if (o === 0 && (p = !1), p) {
                ve(e);
                return;
              }
              if (t.inputType === "deleteContentBackward") {
                var f = (0, s.a1)(i, "data-type", "code-block-open-marker") || (0, s.a1)(i, "data-type", "code-block-close-marker");
                if (f) {
                  if (f.getAttribute("data-type") === "code-block-close-marker") {
                    var S = Et(i, "code-block-open-marker");
                    if (S) {
                      S.textContent = f.textContent, ve(e);
                      return;
                    }
                  }
                  if (f.getAttribute("data-type") === "code-block-open-marker") {
                    var S = Et(i, "code-block-close-marker", !1);
                    if (S) {
                      S.textContent = f.textContent, ve(e);
                      return;
                    }
                  }
                }
                var T = (0, s.a1)(i, "data-type", "math-block-open-marker");
                if (T) {
                  var P = T.nextElementSibling.nextElementSibling;
                  P && P.getAttribute("data-type") === "math-block-close-marker" && (P.remove(), ve(e));
                  return;
                }
                a.querySelectorAll('[data-type="code-block-open-marker"]').forEach(function(R) {
                  R.textContent.length === 1 && R.remove();
                }), a.querySelectorAll('[data-type="code-block-close-marker"]').forEach(function(R) {
                  R.textContent.length === 1 && R.remove();
                });
                var N = (0, s.a1)(i, "data-type", "heading-marker");
                if (N && N.textContent.indexOf("#") === -1) {
                  ve(e);
                  return;
                }
              }
              if ((t.data === " " || t.inputType === "deleteContentBackward") && ((0, s.a1)(i, "data-type", "padding") || (0, s.a1)(i, "data-type", "li-marker") || (0, s.a1)(i, "data-type", "task-marker") || (0, s.a1)(i, "data-type", "blockquote-marker"))) {
                ve(e);
                return;
              }
            }
            if (a && a.textContent.trimRight() === "$$") {
              ve(e);
              return;
            }
            a || (a = e.sv.element), ((n = a.firstElementChild) === null || n === void 0 ? void 0 : n.getAttribute("data-type")) === "link-ref-defs-block" && (a = e.sv.element), (0, s.a1)(i, "data-type", "footnotes-link") && (a = e.sv.element), a.textContent.indexOf(Lute.Caret) === -1 && r.insertNode(document.createTextNode(Lute.Caret)), a.querySelectorAll("[style]").forEach(function(R) {
              R.removeAttribute("style");
            }), a.querySelectorAll("font").forEach(function(R) {
              R.outerHTML = R.innerHTML;
            });
            var O = a.textContent, U = a.isEqualNode(e.sv.element);
            if (U)
              O = a.textContent;
            else {
              a.previousElementSibling && (O = a.previousElementSibling.textContent + O, a.previousElementSibling.remove()), a.previousElementSibling && O.indexOf(`---
`) === 0 && (O = a.previousElementSibling.textContent + O, a.previousElementSibling.remove());
              var j = "";
              e.sv.element.querySelectorAll("[data-type='link-ref-defs-block']").forEach(function(R, Z) {
                R && !a.isEqualNode(R.parentElement) && (j += R.parentElement.textContent + `
`, R.parentElement.remove());
              }), e.sv.element.querySelectorAll("[data-type='footnotes-link']").forEach(function(R, Z) {
                R && !a.isEqualNode(R.parentElement) && (j += R.parentElement.textContent + `
`, R.parentElement.remove());
              }), O = j + O;
            }
            O = fn(O, e), U ? a.innerHTML = O : a.outerHTML = O, e.sv.element.querySelectorAll("[data-type='link-ref-defs-block']").forEach(function(R) {
              e.sv.element.insertAdjacentElement("beforeend", R.parentElement);
            }), ye(e.sv.element, function(R) {
              e.sv.element.insertAdjacentElement("beforeend", R);
            }), (0, M.ib)(e.sv.element, r), be(e), ve(e, {
              enableAddUndoStack: !0,
              enableHint: !0,
              enableInput: !0
            });
          }, _e = function(e, t) {
            var n, r, i, a, o;
            if (e.sv.composingLock = t.isComposing, t.isComposing || (t.key.indexOf("Arrow") === -1 && t.key !== "Meta" && t.key !== "Control" && t.key !== "Alt" && t.key !== "Shift" && t.key !== "CapsLock" && t.key !== "Escape" && !/^F\d{1,2}$/.test(t.key) && e.undo.recordFirstPosition(e, t), t.key !== "Enter" && t.key !== "Tab" && t.key !== "Backspace" && t.key.indexOf("Arrow") === -1 && !(0, l.yl)(t) && t.key !== "Escape"))
              return !1;
            var p = (0, M.zh)(e), y = p.startContainer;
            p.startContainer.nodeType !== 3 && p.startContainer.tagName === "DIV" && (y = p.startContainer.childNodes[p.startOffset - 1]);
            var f = (0, s.a1)(y, "data-type", "text"), S = (0, s.a1)(y, "data-type", "blockquote-marker");
            if (!S && p.startOffset === 0 && f && f.previousElementSibling && f.previousElementSibling.getAttribute("data-type") === "blockquote-marker" && (S = f.previousElementSibling), S && t.key === "Enter" && !(0, l.yl)(t) && !t.altKey && S.nextElementSibling.textContent.trim() === "" && (0, M.im)(S, e.sv.element, p).start === S.textContent.length)
              return ((n = S.previousElementSibling) === null || n === void 0 ? void 0 : n.getAttribute("data-type")) === "padding" && S.previousElementSibling.setAttribute("data-action", "enter-remove"), S.remove(), ve(e), t.preventDefault(), !0;
            var T = (0, s.a1)(y, "data-type", "li-marker"), P = (0, s.a1)(y, "data-type", "task-marker"), N = T;
            if (N || P && P.nextElementSibling.getAttribute("data-type") !== "task-marker" && (N = P), !N && p.startOffset === 0 && f && f.previousElementSibling && (f.previousElementSibling.getAttribute("data-type") === "li-marker" || f.previousElementSibling.getAttribute("data-type") === "task-marker") && (N = f.previousElementSibling), N) {
              var O = (0, M.im)(N, e.sv.element, p).start, U = N.getAttribute("data-type") === "task-marker", j = N;
              if (U && (j = N.previousElementSibling.previousElementSibling.previousElementSibling), O === N.textContent.length) {
                if (t.key === "Enter" && !(0, l.yl)(t) && !t.altKey && !t.shiftKey && N.nextElementSibling.textContent.trim() === "")
                  return ((r = j.previousElementSibling) === null || r === void 0 ? void 0 : r.getAttribute("data-type")) === "padding" ? (j.previousElementSibling.remove(), oe(e)) : (U && (j.remove(), N.previousElementSibling.previousElementSibling.remove(), N.previousElementSibling.remove()), N.nextElementSibling.remove(), N.remove(), ve(e)), t.preventDefault(), !0;
                if (t.key === "Tab")
                  return t.shiftKey ? j.previousElementSibling.getAttribute("data-type") === "padding" && j.previousElementSibling.remove() : j.insertAdjacentHTML("beforebegin", '<span data-type="padding">'.concat(j.textContent.replace(/\S/g, " "), "</span>")), /^\d/.test(j.textContent) && (j.textContent = j.textContent.replace(/^\d{1,}/, "1"), p.selectNodeContents(N.firstChild), p.collapse(!1)), oe(e), t.preventDefault(), !0;
              }
            }
            if (Gt(e, p, t))
              return !0;
            var R = (0, s.a1)(y, "data-block", "0"), Z = (0, k.S)(y, "SPAN");
            if (t.key === "Enter" && !(0, l.yl)(t) && !t.altKey && !t.shiftKey && R) {
              var X = !1, V = R.textContent.match(/^\n+/);
              (0, M.im)(R, e.sv.element).start <= (V ? V[0].length : 0) && (X = !0);
              var ee = `
`;
              if (Z) {
                if (((i = Z.previousElementSibling) === null || i === void 0 ? void 0 : i.getAttribute("data-action")) === "enter-remove")
                  return Z.previousElementSibling.remove(), ve(e), t.preventDefault(), !0;
                ee += dr(Z);
              }
              return p.insertNode(document.createTextNode(ee)), p.collapse(!1), R && R.textContent.trim() !== "" && !X ? oe(e) : ve(e), t.preventDefault(), !0;
            }
            if (t.key === "Backspace" && !(0, l.yl)(t) && !t.altKey && !t.shiftKey) {
              if (Z && ((a = Z.previousElementSibling) === null || a === void 0 ? void 0 : a.getAttribute("data-type")) === "newline" && (0, M.im)(Z, e.sv.element, p).start === 1 && // 飘号的处理需在 inputEvent 中，否则上下飘号对不齐
              Z.getAttribute("data-type").indexOf("code-block-") === -1)
                return p.setStart(Z, 0), p.extractContents(), Z.textContent.trim() !== "" ? oe(e) : ve(e), t.preventDefault(), !0;
              if (R && (0, M.im)(R, e.sv.element, p).start === 0 && R.previousElementSibling) {
                p.extractContents();
                var se = R.previousElementSibling.lastElementChild;
                return se.getAttribute("data-type") === "newline" && (se.remove(), se = R.previousElementSibling.lastElementChild), se.getAttribute("data-type") !== "newline" && (se.insertAdjacentHTML("afterend", R.innerHTML), R.remove()), R.textContent.trim() !== "" && !(!((o = R.previousElementSibling) === null || o === void 0) && o.querySelector('[data-type="code-block-open-marker"]')) ? oe(e) : (se.getAttribute("data-type") !== "newline" && (p.selectNodeContents(se.lastChild), p.collapse(!1)), ve(e)), t.preventDefault(), !0;
              }
            }
            return !1;
          }, J = Y(538), de = function(e) {
            e.options.theme === "dark" ? e.element.classList.add("vditor--dark") : e.element.classList.remove("vditor--dark");
          }, Ae = function(e) {
            e.element.innerHTML = "", e.element.classList.add("vditor"), e.options.rtl && e.element.setAttribute("dir", "rtl"), de(e), (0, J.Z)(e.options.preview.theme.current, e.options.preview.theme.path), typeof e.options.height == "number" ? e.element.style.height = e.options.height + "px" : e.element.style.height = e.options.height, typeof e.options.minHeight == "number" && (e.element.style.minHeight = e.options.minHeight + "px"), typeof e.options.width == "number" ? e.element.style.width = e.options.width + "px" : e.element.style.width = e.options.width, e.element.appendChild(e.toolbar.element);
            var t = document.createElement("div");
            if (t.className = "vditor-content", e.options.outline.position === "left" && t.appendChild(e.outline.element), t.appendChild(e.wysiwyg.element.parentElement), t.appendChild(e.sv.element), t.appendChild(e.ir.element.parentElement), t.appendChild(e.preview.element), e.toolbar.elements.devtools && t.appendChild(e.devtools.element), e.options.outline.position === "right" && (e.outline.element.classList.add("vditor-outline--right"), t.appendChild(e.outline.element)), e.upload && t.appendChild(e.upload.element), e.options.resize.enable && t.appendChild(e.resize.element), t.appendChild(e.hint.element), t.appendChild(e.tip.element), e.element.appendChild(t), t.addEventListener("click", function() {
              d(e, ["subToolbar"]);
            }), e.toolbar.elements.export && e.element.insertAdjacentHTML("beforeend", '<iframe id="vditorExportIframe" style="width: 100%;height: 0;border: 0"></iframe>'), Je(e, e.options.mode, Qn(e)), document.execCommand("DefaultParagraphSeparator", !1, "p"), navigator.userAgent.indexOf("iPhone") > -1 && typeof window.visualViewport < "u") {
              var n = !1, r = function(i) {
                n || (n = !0, requestAnimationFrame(function() {
                  n = !1;
                  var a = e.toolbar.element;
                  a.style.transform = "none", a.getBoundingClientRect().top < 0 && (a.style.transform = "translate(0, ".concat(-a.getBoundingClientRect().top, "px)"));
                }));
              };
              window.visualViewport.addEventListener("scroll", r), window.visualViewport.addEventListener("resize", r);
            }
          }, Ne = function(e) {
            var t = window.innerWidth <= E.g.MOBILE_WIDTH ? 10 : 35;
            if (e.wysiwyg.element.parentElement.style.display !== "none") {
              var n = (e.wysiwyg.element.parentElement.clientWidth - e.options.preview.maxWidth) / 2;
              e.wysiwyg.element.style.padding = "10px ".concat(Math.max(t, n), "px");
            }
            if (e.ir.element.parentElement.style.display !== "none") {
              var n = (e.ir.element.parentElement.clientWidth - e.options.preview.maxWidth) / 2;
              e.ir.element.style.padding = "10px ".concat(Math.max(t, n), "px");
            }
            e.preview.element.style.display !== "block" ? e.toolbar.element.style.paddingLeft = Math.max(5, parseInt(e[e.currentMode].element.style.paddingLeft || "0", 10) + (e.options.outline.position === "left" ? e.outline.element.offsetWidth : 0)) + "px" : e.toolbar.element.style.paddingLeft = 5 + (e.options.outline.position === "left" ? e.outline.element.offsetWidth : 0) + "px";
          }, wt = function(e) {
            if (e.options.typewriterMode) {
              var t = window.innerHeight;
              typeof e.options.height == "number" ? (t = e.options.height, typeof e.options.minHeight == "number" && (t = Math.max(t, e.options.minHeight)), t = Math.min(window.innerHeight, t)) : t = e.element.clientHeight, e.element.classList.contains("vditor--fullscreen") && (t = window.innerHeight), e[e.currentMode].element.style.setProperty("--editor-bottom", (t - e.toolbar.element.offsetHeight) / 2 + "px");
            }
          }, tn;
          function nn() {
            window.removeEventListener("resize", tn);
          }
          var Qn = function(e) {
            wt(e), nn(), window.addEventListener("resize", tn = function() {
              Ne(e), wt(e);
            });
            var t = (0, l.pK)() && localStorage.getItem(e.options.cache.id);
            return (!e.options.cache.enable || !t) && (e.options.value ? t = e.options.value : e.originalInnerHTML ? t = e.lute.HTML2Md(e.originalInnerHTML) : e.options.cache.enable || (t = "")), t || "";
          }, ot = function(e) {
            clearTimeout(e[e.currentMode].hlToolbarTimeoutId), e[e.currentMode].hlToolbarTimeoutId = window.setTimeout(function() {
              if (e[e.currentMode].element.getAttribute("contenteditable") !== "false" && (0, M.Gb)(e[e.currentMode].element)) {
                g(e.toolbar.elements, E.g.EDIT_TOOLBARS), m(e.toolbar.elements, E.g.EDIT_TOOLBARS);
                var t = (0, M.zh)(e), n = t.startContainer;
                t.startContainer.nodeType === 3 && (n = t.startContainer.parentElement), n.classList.contains("vditor-reset") && (n = n.childNodes[t.startOffset]);
                var r = e.currentMode === "sv" ? (0, s.a1)(n, "data-type", "heading") : (0, k.W)(n);
                r && b(e.toolbar.elements, ["headings"]);
                var i = e.currentMode === "sv" ? (0, s.a1)(n, "data-type", "blockquote") : (0, s.lG)(n, "BLOCKQUOTE");
                i && b(e.toolbar.elements, ["quote"]);
                var a = (0, s.a1)(n, "data-type", "strong");
                a && b(e.toolbar.elements, ["bold"]);
                var o = (0, s.a1)(n, "data-type", "em");
                o && b(e.toolbar.elements, ["italic"]);
                var p = (0, s.a1)(n, "data-type", "s");
                p && b(e.toolbar.elements, ["strike"]);
                var y = (0, s.a1)(n, "data-type", "a");
                y && b(e.toolbar.elements, ["link"]);
                var f = (0, s.lG)(n, "LI");
                f ? (f.classList.contains("vditor-task") ? b(e.toolbar.elements, ["check"]) : f.parentElement.tagName === "OL" ? b(e.toolbar.elements, ["ordered-list"]) : f.parentElement.tagName === "UL" && b(e.toolbar.elements, ["list"]), m(e.toolbar.elements, ["outdent", "indent"])) : w(e.toolbar.elements, ["outdent", "indent"]);
                var S = (0, s.a1)(n, "data-type", "code-block");
                S && (w(e.toolbar.elements, [
                  "headings",
                  "bold",
                  "italic",
                  "strike",
                  "line",
                  "quote",
                  "list",
                  "ordered-list",
                  "check",
                  "code",
                  "inline-code",
                  "upload",
                  "link",
                  "table",
                  "record"
                ]), b(e.toolbar.elements, ["code"]));
                var T = (0, s.a1)(n, "data-type", "code");
                T && (w(e.toolbar.elements, [
                  "headings",
                  "bold",
                  "italic",
                  "strike",
                  "line",
                  "quote",
                  "list",
                  "ordered-list",
                  "check",
                  "code",
                  "upload",
                  "link",
                  "table",
                  "record"
                ]), b(e.toolbar.elements, ["inline-code"]));
                var P = (0, s.a1)(n, "data-type", "table");
                P && w(e.toolbar.elements, [
                  "headings",
                  "list",
                  "ordered-list",
                  "check",
                  "line",
                  "quote",
                  "code",
                  "table"
                ]);
              }
            }, 200);
          }, ce = function(e, t) {
            t === void 0 && (t = {
              enableAddUndoStack: !0,
              enableHint: !1,
              enableInput: !0
            }), (0, h.W)(e.wysiwyg.element, "wysiwyg", e.options.preview.markdown.imageCaption), t.enableHint && e.hint.render(e), clearTimeout(e.wysiwyg.afterRenderTimeoutId), e.wysiwyg.afterRenderTimeoutId = window.setTimeout(function() {
              if (!e.wysiwyg.composingLock) {
                var n = H(e);
                typeof e.options.input == "function" && t.enableInput && e.options.input(n), e.options.counter.enable && e.counter.render(e, n), e.options.cache.enable && (0, l.pK)() && (localStorage.setItem(e.options.cache.id, n), e.options.cache.after && e.options.cache.after(n)), e.devtools && e.devtools.renderEchart(e), t.enableAddUndoStack && e.undo.addToUndoStack(e);
              }
            }, e.options.undoDelay);
          }, $n = function(e) {
            for (var t = e.previousSibling; t; ) {
              if (t.nodeType !== 3 && t.tagName === "A" && !t.previousSibling && t.innerHTML.replace(E.g.ZWSP, "") === "" && t.nextSibling)
                return t;
              t = t.previousSibling;
            }
            return !1;
          }, er = function(e) {
            for (var t = e.startContainer.nextSibling; t && t.textContent === ""; )
              t = t.nextSibling;
            return !!(t && t.nodeType !== 3 && (t.tagName === "CODE" || t.getAttribute("data-type") === "math-inline" || t.getAttribute("data-type") === "html-entity" || t.getAttribute("data-type") === "html-inline"));
          }, rn = function(e) {
            for (var t = "", n = e.nextSibling; n; )
              n.nodeType === 3 ? t += n.textContent : t += n.outerHTML, n = n.nextSibling;
            return t;
          }, an = function(e) {
            for (var t = "", n = e.previousSibling; n; )
              n.nodeType === 3 ? t = n.textContent + t : t = n.outerHTML + t, n = n.previousSibling;
            return t;
          }, tr = function(e) {
            for (var t = e; t && !t.nextSibling; )
              t = t.parentElement;
            return t.nextSibling;
          }, nr = function(e) {
            var t = an(e.startContainer), n = rn(e.startContainer), r = e.startContainer.textContent, i = e.startOffset, a = "", o = "";
            return (r.substr(0, i) !== "" && r.substr(0, i) !== E.g.ZWSP || t) && (a = "".concat(t).concat(r.substr(0, i))), (r.substr(i) !== "" && r.substr(i) !== E.g.ZWSP || n) && (o = "".concat(r.substr(i)).concat(n)), {
              afterHTML: o,
              beforeHTML: a
            };
          }, Dt = function(e, t) {
            Array.from(e.wysiwyg.element.childNodes).find(function(n) {
              if (n.nodeType === 3) {
                var r = document.createElement("p");
                r.setAttribute("data-block", "0"), r.textContent = n.textContent;
                var i = t.startContainer.nodeType === 3 ? t.startOffset : n.textContent.length;
                return n.parentNode.insertBefore(r, n), n.remove(), t.setStart(r.firstChild, Math.min(r.firstChild.textContent.length, i)), t.collapse(!0), (0, M.Hc)(t), !0;
              } else if (!n.getAttribute("data-block"))
                return n.tagName === "P" ? n.remove() : (n.tagName === "DIV" ? (t.insertNode(document.createElement("wbr")), n.outerHTML = '<p data-block="0">'.concat(n.innerHTML, "</p>")) : n.tagName === "BR" ? n.outerHTML = '<p data-block="0">'.concat(n.outerHTML, "<wbr></p>") : (t.insertNode(document.createElement("wbr")), n.outerHTML = '<p data-block="0">'.concat(n.outerHTML, "</p>")), (0, M.ib)(e.wysiwyg.element, t), t = getSelection().getRangeAt(0)), !0;
            });
          }, Ht = function(e, t) {
            var n = e.ownerDocument.createElement(t);
            return n.setAttribute("data-block", "0"), n;
          }, on = function(e, t) {
            for (var n = Ht(e, t); e.firstChild; )
              n.appendChild(e.firstChild);
            return e.replaceWith(n), n;
          }, sn = function(e) {
            if (e.nodeType !== 1)
              return !1;
            var t = e;
            return t.getAttribute("data-block") === "0" || t.tagName === "INPUT";
          }, rr = function(e, t) {
            for (var n, r, i = t; i.parentNode && !i.parentNode.isSameNode(e); )
              i = i.parentNode;
            if (!(!((n = i.parentNode) === null || n === void 0) && n.isSameNode(e)))
              return [];
            for (var a = i, o = i; a.previousSibling && !sn(a.previousSibling); )
              a = a.previousSibling;
            for (; o.nextSibling && !sn(o.nextSibling); )
              o = o.nextSibling;
            if (a.previousSibling instanceof HTMLInputElement && a.nodeType === 3) {
              var p = (r = a.textContent.match(/^\s+/)) === null || r === void 0 ? void 0 : r[0];
              p && (a.textContent = a.textContent.substring(p.length), e.insertBefore(e.ownerDocument.createTextNode(p), a));
            }
            for (var y = [], f = a; f && (y.push(f), !f.isSameNode(o)); )
              f = f.nextSibling;
            return y;
          }, ir = function(e, t, n) {
            var r = rr(e, t);
            if (r.length === 0)
              return !1;
            var i = Ht(e, n);
            return e.insertBefore(i, r[0]), r.forEach(function(a) {
              i.appendChild(a);
            }), i.innerHTML.trim() === "<wbr>" && i.appendChild(e.ownerDocument.createElement("br")), !0;
          }, ar = function(e) {
            for (var t = e.ownerDocument.createDocumentFragment(); e.firstChild; )
              t.appendChild(e.firstChild);
            e.replaceWith(t);
          }, vt = function(e, t) {
            var n = (0, M.zh)(e), r = (0, s.F9)(n.startContainer);
            if (r || (r = n.startContainer.childNodes[n.startOffset]), !r && e.wysiwyg.element.children.length === 0 && (r = e.wysiwyg.element), r && !r.classList.contains("vditor-wysiwyg__block")) {
              var i = document.createElement("wbr");
              n.insertNode(i), r.innerHTML.trim() === "<wbr>" && (r.innerHTML = "<wbr><br>");
              var a = (0, s.lG)(i, "LI");
              if (a && r.isSameNode(a.parentElement)) {
                if (!ir(a, i, t)) {
                  i.remove();
                  return;
                }
              } else if (r.tagName === "BLOCKQUOTE" || r.classList.contains("vditor-reset")) {
                for (var o = Ht(r, t); r.firstChild; )
                  o.appendChild(r.firstChild);
                r.appendChild(o);
              } else
                on(r, t);
              (0, M.ib)(e.wysiwyg.element, n), je(e);
            }
          }, Ot = function(e) {
            var t, n, r = getSelection().getRangeAt(0), i = (0, s.F9)(r.startContainer);
            i || (i = r.startContainer.childNodes[r.startOffset]), i && (r.insertNode(document.createElement("wbr")), ((t = i.parentElement) === null || t === void 0 ? void 0 : t.tagName) === "LI" && ((n = i.parentElement.parentElement) === null || n === void 0 ? void 0 : n.getAttribute("data-tight")) === "true" ? ar(i) : on(i, "p"), (0, M.ib)(e.wysiwyg.element, r), je(e)), e.wysiwyg.popover.style.display = "none";
          }, st = function(e, t, n) {
            n === void 0 && (n = !0);
            var r = e.previousElementSibling, i = r.ownerDocument.createRange();
            r.tagName === "CODE" ? (r.style.display = "inline-block", n ? i.setStart(r.firstChild, 1) : i.selectNodeContents(r)) : (r.style.display = "block", r.firstChild.firstChild || r.firstChild.appendChild(document.createTextNode("")), i.selectNodeContents(r.firstChild)), n ? i.collapse(!0) : i.collapse(!1), (0, M.Hc)(i), !e.firstElementChild.classList.contains("language-mindmap") && be(t);
          }, or = function(e, t) {
            if (e.wysiwyg.composingLock = t.isComposing, t.isComposing)
              return !1;
            t.key.indexOf("Arrow") === -1 && t.key !== "Meta" && t.key !== "Control" && t.key !== "Alt" && t.key !== "Shift" && t.key !== "CapsLock" && t.key !== "Escape" && !/^F\d{1,2}$/.test(t.key) && e.undo.recordFirstPosition(e, t);
            var n = (0, M.zh)(e), r = n.startContainer;
            if (!yn(t, e, r) || (bn(n, e, t), Nn(n), t.key !== "Enter" && t.key !== "Tab" && t.key !== "Backspace" && t.key.indexOf("Arrow") === -1 && !(0, l.yl)(t) && t.key !== "Escape" && t.key !== "Delete"))
              return !1;
            var i = (0, s.F9)(r), a = (0, s.lG)(r, "P");
            if (_n(t, e, a, n) || Cn(n, e, a, t) || An(e, t, n))
              return !0;
            var o = (0, s.fb)(r, "vditor-wysiwyg__block");
            if (o) {
              if (t.key === "Escape" && o.children.length === 2)
                return e.wysiwyg.popover.style.display = "none", o.firstElementChild.style.display = "none", e.wysiwyg.element.blur(), t.preventDefault(), !0;
              if (!(0, l.yl)(t) && !t.shiftKey && t.altKey && t.key === "Enter" && o.getAttribute("data-type") === "code-block") {
                var p = e.wysiwyg.popover.querySelector(".vditor-input");
                return p.focus(), p.select(), t.preventDefault(), !0;
              }
              if (o.getAttribute("data-block") === "0" && (xn(e, t, o.firstElementChild, n) || ft(e, t, n, o.firstElementChild, o) || o.getAttribute("data-type") !== "yaml-front-matter" && et(e, t, n, o.firstElementChild, o)))
                return !0;
            }
            if (Dn(e, n, t, a))
              return !0;
            var y = (0, s.E2)(r, "BLOCKQUOTE");
            if (y && !t.shiftKey && t.altKey && t.key === "Enter") {
              (0, l.yl)(t) ? n.setStartBefore(y) : n.setStartAfter(y), (0, M.Hc)(n);
              var f = document.createElement("p");
              return f.setAttribute("data-block", "0"), f.innerHTML = `
`, n.insertNode(f), n.collapse(!0), (0, M.Hc)(n), ce(e), be(e), t.preventDefault(), !0;
            }
            var S = (0, k.W)(r);
            if (S) {
              if (S.tagName === "H6" && r.textContent.length === n.startOffset && !(0, l.yl)(t) && !t.shiftKey && !t.altKey && t.key === "Enter") {
                var T = document.createElement("p");
                return T.textContent = `
`, T.setAttribute("data-block", "0"), r.parentElement.insertAdjacentElement("afterend", T), n.setStart(T, 0), (0, M.Hc)(n), ce(e), be(e), t.preventDefault(), !0;
              }
              if (I("⌘=", t)) {
                var P = parseInt(S.tagName.substr(1), 10) - 1;
                return P > 0 && (vt(e, "h".concat(P)), ce(e)), t.preventDefault(), !0;
              }
              if (I("⌘-", t)) {
                var P = parseInt(S.tagName.substr(1), 10) + 1;
                return P < 7 && (vt(e, "h".concat(P)), ce(e)), t.preventDefault(), !0;
              }
              t.key === "Backspace" && !(0, l.yl)(t) && !t.shiftKey && !t.altKey && S.textContent.length === 1 && Ot(e);
            }
            if (Hn(e, n, t))
              return !0;
            if (t.altKey && t.key === "Enter" && !(0, l.yl)(t) && !t.shiftKey) {
              var N = (0, s.lG)(r, "A"), O = (0, s.a1)(r, "data-type", "link-ref"), U = (0, s.a1)(r, "data-type", "footnotes-ref");
              if (N || O || U || S && S.tagName.length === 2) {
                var j = e.wysiwyg.popover.querySelector("input");
                j.focus(), j.select();
              }
            }
            if (Me(e, t))
              return !0;
            if (I("⇧⌘U", t)) {
              var R = e.wysiwyg.popover.querySelector('[data-type="up"]');
              if (R)
                return R.click(), t.preventDefault(), !0;
            }
            if (I("⇧⌘D", t)) {
              var R = e.wysiwyg.popover.querySelector('[data-type="down"]');
              if (R)
                return R.click(), t.preventDefault(), !0;
            }
            if (Gt(e, n, t))
              return !0;
            if (!(0, l.yl)(t) && t.shiftKey && !t.altKey && t.key === "Enter" && r.parentElement.tagName !== "LI" && r.parentElement.tagName !== "P")
              return ["STRONG", "STRIKE", "S", "I", "EM", "B"].includes(r.parentElement.tagName) ? n.insertNode(document.createTextNode(`
` + E.g.ZWSP)) : n.insertNode(document.createTextNode(`
`)), n.collapse(!1), (0, M.Hc)(n), ce(e), be(e), t.preventDefault(), !0;
            if (t.key === "Backspace" && !(0, l.yl)(t) && !t.shiftKey && !t.altKey && n.toString() === "") {
              if (On(e, n, t, a))
                return !0;
              if (i) {
                if (i.previousElementSibling && i.previousElementSibling.classList.contains("vditor-wysiwyg__block") && i.previousElementSibling.getAttribute("data-block") === "0" && i.tagName !== "UL" && i.tagName !== "OL") {
                  var Z = (0, M.im)(i, e.wysiwyg.element, n).start;
                  if (Z === 0 && n.startOffset === 0 || // https://github.com/Vanessa219/vditor/issues/894
                  Z === 1 && i.innerText.startsWith(E.g.ZWSP))
                    return st(i.previousElementSibling.lastElementChild, e, !1), i.innerHTML.trim().replace(E.g.ZWSP, "") === "" && (i.remove(), ce(e)), t.preventDefault(), !0;
                }
                var X = n.startOffset;
                if (n.toString() === "" && r.nodeType === 3 && r.textContent.charAt(X - 2) === `
` && r.textContent.charAt(X - 1) !== E.g.ZWSP && ["STRONG", "STRIKE", "S", "I", "EM", "B"].includes(r.parentElement.tagName))
                  return r.textContent = r.textContent.substring(0, X - 1) + E.g.ZWSP, n.setStart(r, X), n.collapse(!0), ce(e), t.preventDefault(), !0;
                r.textContent === E.g.ZWSP && n.startOffset === 1 && !r.previousSibling && er(n) && (r.textContent = ""), i.querySelectorAll("span.vditor-wysiwyg__block[data-type='math-inline']").forEach(function(ee) {
                  ee.firstElementChild.style.display = "inline", ee.lastElementChild.style.display = "none";
                }), i.querySelectorAll("span.vditor-wysiwyg__block[data-type='html-entity']").forEach(function(ee) {
                  ee.firstElementChild.style.display = "inline", ee.lastElementChild.style.display = "none";
                });
              }
            }
            if ((0, l.vU)() && n.startOffset === 1 && r.textContent.indexOf(E.g.ZWSP) > -1 && r.previousSibling && r.previousSibling.nodeType !== 3 && r.previousSibling.tagName === "CODE" && (t.key === "Backspace" || t.key === "ArrowLeft"))
              return n.selectNodeContents(r.previousSibling), n.collapse(!1), t.preventDefault(), !0;
            if (Rn(t, i, n))
              return t.preventDefault(), !0;
            if (wn(n, t.key), t.key === "ArrowDown") {
              var V = r.nextSibling;
              V && V.nodeType !== 3 && V.getAttribute("data-type") === "math-inline" && n.setStartAfter(V);
            }
            return i && bt(i, e, t, n) ? (t.preventDefault(), !0) : !1;
          }, Me = function(e, t) {
            if (I("⇧⌘X", t)) {
              var n = e.wysiwyg.popover.querySelector('[data-type="remove"]');
              return n && n.click(), t.preventDefault(), !0;
            }
          }, Ze = function(e) {
            clearTimeout(e.wysiwyg.hlToolbarTimeoutId), e.wysiwyg.hlToolbarTimeoutId = window.setTimeout(function() {
              if (e.wysiwyg.element.getAttribute("contenteditable") !== "false" && (0, M.Gb)(e.wysiwyg.element)) {
                g(e.toolbar.elements, E.g.EDIT_TOOLBARS), m(e.toolbar.elements, E.g.EDIT_TOOLBARS);
                var t = getSelection().getRangeAt(0), n = t.startContainer;
                t.startContainer.nodeType === 3 ? n = t.startContainer.parentElement : n = n.childNodes[t.startOffset >= n.childNodes.length ? n.childNodes.length - 1 : t.startOffset];
                var r = (0, s.a1)(n, "data-type", "footnotes-block");
                if (r) {
                  e.wysiwyg.popover.innerHTML = "", Ie(r, e), xe(e, "footnotes-block"), Re(e, r);
                  return;
                }
                var i = (0, s.lG)(n, "LI");
                i ? (i.classList.contains("vditor-task") ? b(e.toolbar.elements, ["check"]) : i.parentElement.tagName === "OL" ? b(e.toolbar.elements, ["ordered-list"]) : i.parentElement.tagName === "UL" && b(e.toolbar.elements, ["list"]), m(e.toolbar.elements, ["outdent", "indent"])) : w(e.toolbar.elements, ["outdent", "indent"]), (0, s.lG)(n, "BLOCKQUOTE") && b(e.toolbar.elements, ["quote"]), ((0, s.lG)(n, "B") || (0, s.lG)(n, "STRONG")) && b(e.toolbar.elements, ["bold"]), ((0, s.lG)(n, "I") || (0, s.lG)(n, "EM")) && b(e.toolbar.elements, ["italic"]), ((0, s.lG)(n, "STRIKE") || (0, s.lG)(n, "S")) && b(e.toolbar.elements, ["strike"]), e.wysiwyg.element.querySelectorAll(".vditor-comment--focus").forEach(function(q) {
                  q.classList.remove("vditor-comment--focus");
                });
                var a = (0, s.fb)(n, "vditor-comment");
                if (a) {
                  var o = a.getAttribute("data-cmtids").split(" ");
                  if (o.length > 1 && a.nextSibling.isSameNode(a.nextElementSibling)) {
                    var p = a.nextElementSibling.getAttribute("data-cmtids").split(" ");
                    o.find(function(q) {
                      if (p.includes(q))
                        return o = [q], !0;
                    });
                  }
                  e.wysiwyg.element.querySelectorAll(".vditor-comment").forEach(function(q) {
                    q.getAttribute("data-cmtids").indexOf(o[0]) > -1 && q.classList.add("vditor-comment--focus");
                  });
                }
                var y = (0, s.lG)(n, "A");
                y && b(e.toolbar.elements, ["link"]);
                var f = (0, s.lG)(n, "TABLE"), S = (0, k.W)(n);
                (0, s.lG)(n, "CODE") ? (0, s.lG)(n, "PRE") ? (w(e.toolbar.elements, [
                  "headings",
                  "bold",
                  "italic",
                  "strike",
                  "line",
                  "quote",
                  "list",
                  "ordered-list",
                  "check",
                  "code",
                  "inline-code",
                  "upload",
                  "link",
                  "table",
                  "record"
                ]), b(e.toolbar.elements, ["code"])) : (w(e.toolbar.elements, [
                  "headings",
                  "bold",
                  "italic",
                  "strike",
                  "line",
                  "quote",
                  "list",
                  "ordered-list",
                  "check",
                  "code",
                  "upload",
                  "link",
                  "table",
                  "record"
                ]), b(e.toolbar.elements, ["inline-code"])) : S ? (w(e.toolbar.elements, ["bold"]), b(e.toolbar.elements, ["headings"])) : f && w(e.toolbar.elements, ["table"]);
                var T = (0, s.fb)(n, "vditor-toc");
                if (T) {
                  e.wysiwyg.popover.innerHTML = "", Ie(T, e), xe(e, "vditor-toc"), Re(e, T);
                  return;
                }
                var P = (0, k.S)(n, "BLOCKQUOTE");
                if (P && (e.wysiwyg.popover.innerHTML = "", Ye(t, P, e), Qe(t, P, e), Ie(P, e), xe(e, "blockquote"), Re(e, P)), i && (e.wysiwyg.popover.innerHTML = "", Ye(t, i, e), Qe(t, i, e), Ie(i, e), xe(e, "li"), Re(e, i)), f) {
                  var N = e.options.lang, O = e.options;
                  e.wysiwyg.popover.innerHTML = "";
                  var U = function() {
                    var q = f.rows.length, ne = f.rows[0].cells.length, ze = parseInt(He.value, 10) || q, Pe = parseInt(Oe.value, 10) || ne;
                    if (!(ze === q && ne === Pe)) {
                      if (ne !== Pe)
                        for (var ht = Pe - ne, Ve = 0; Ve < f.rows.length; Ve++)
                          if (ht > 0)
                            for (var Gn = 0; Gn < ht; Gn++)
                              Ve === 0 ? f.rows[Ve].lastElementChild.insertAdjacentHTML("afterend", "<th> </th>") : f.rows[Ve].lastElementChild.insertAdjacentHTML("afterend", "<td> </td>");
                          else
                            for (var Yt = ne - 1; Yt >= Pe; Yt--)
                              f.rows[Ve].cells[Yt].remove();
                      if (q !== ze) {
                        var Zn = ze - q;
                        if (Zn > 0) {
                          for (var Qt = "<tr>", rt = 0; rt < Pe; rt++)
                            Qt += "<td> </td>";
                          for (var Jn = 0; Jn < Zn; Jn++)
                            f.querySelector("tbody") ? f.querySelector("tbody").insertAdjacentHTML("beforeend", Qt) : f.querySelector("thead").insertAdjacentHTML("afterend", Qt + "</tr>");
                        } else
                          for (var rt = q - 1; rt >= ze; rt--)
                            f.rows[rt].remove(), f.rows.length === 1 && f.querySelector("tbody").remove();
                      }
                      typeof e.options.input == "function" && e.options.input(H(e));
                    }
                  }, j = function(q) {
                    _t(f, q), q === "right" ? (V.classList.remove("vditor-icon--current"), ee.classList.remove("vditor-icon--current"), se.classList.add("vditor-icon--current")) : q === "center" ? (V.classList.remove("vditor-icon--current"), se.classList.remove("vditor-icon--current"), ee.classList.add("vditor-icon--current")) : (ee.classList.remove("vditor-icon--current"), se.classList.remove("vditor-icon--current"), V.classList.add("vditor-icon--current")), (0, M.Hc)(t), ce(e);
                  }, R = (0, s.lG)(n, "TD"), Z = (0, s.lG)(n, "TH"), X = "left";
                  R ? X = R.getAttribute("align") || "left" : Z && (X = Z.getAttribute("align") || "center");
                  var V = document.createElement("button");
                  V.setAttribute("type", "button"), V.setAttribute("aria-label", window.VditorI18n.alignLeft + "<" + (0, l.ns)("⇧⌘L") + ">"), V.setAttribute("data-type", "left"), V.innerHTML = '<svg><use xlink:href="#vditor-icon-align-left"></use></svg>', V.className = "vditor-icon vditor-tooltipped vditor-tooltipped__n" + (X === "left" ? " vditor-icon--current" : ""), V.onclick = function() {
                    j("left");
                  };
                  var ee = document.createElement("button");
                  ee.setAttribute("type", "button"), ee.setAttribute("aria-label", window.VditorI18n.alignCenter + "<" + (0, l.ns)("⇧⌘C") + ">"), ee.setAttribute("data-type", "center"), ee.innerHTML = '<svg><use xlink:href="#vditor-icon-align-center"></use></svg>', ee.className = "vditor-icon vditor-tooltipped vditor-tooltipped__n" + (X === "center" ? " vditor-icon--current" : ""), ee.onclick = function() {
                    j("center");
                  };
                  var se = document.createElement("button");
                  se.setAttribute("type", "button"), se.setAttribute("aria-label", window.VditorI18n.alignRight + "<" + (0, l.ns)("⇧⌘R") + ">"), se.setAttribute("data-type", "right"), se.innerHTML = '<svg><use xlink:href="#vditor-icon-align-right"></use></svg>', se.className = "vditor-icon vditor-tooltipped vditor-tooltipped__n" + (X === "right" ? " vditor-icon--current" : ""), se.onclick = function() {
                    j("right");
                  };
                  var Ee = document.createElement("button");
                  Ee.setAttribute("type", "button"), Ee.setAttribute("aria-label", window.VditorI18n.insertRowBelow + "<" + (0, l.ns)("⌘=") + ">"), Ee.setAttribute("data-type", "insertRow"), Ee.innerHTML = '<svg><use xlink:href="#vditor-icon-insert-row"></use></svg>', Ee.className = "vditor-icon vditor-tooltipped vditor-tooltipped__n", Ee.onclick = function() {
                    var q = getSelection().getRangeAt(0).startContainer, ne = (0, s.lG)(q, "TD") || (0, s.lG)(q, "TH");
                    ne && Ln(e, t, ne);
                  };
                  var ue = document.createElement("button");
                  ue.setAttribute("type", "button"), ue.setAttribute("aria-label", window.VditorI18n.insertRowAbove + "<" + (0, l.ns)("⇧⌘F") + ">"), ue.setAttribute("data-type", "insertRow"), ue.innerHTML = '<svg><use xlink:href="#vditor-icon-insert-rowb"></use></svg>', ue.className = "vditor-icon vditor-tooltipped vditor-tooltipped__n", ue.onclick = function() {
                    var q = getSelection().getRangeAt(0).startContainer, ne = (0, s.lG)(q, "TD") || (0, s.lG)(q, "TH");
                    ne && kn(e, t, ne);
                  };
                  var De = document.createElement("button");
                  De.setAttribute("type", "button"), De.setAttribute("aria-label", window.VditorI18n.insertColumnRight + "<" + (0, l.ns)("⇧⌘=") + ">"), De.setAttribute("data-type", "insertColumn"), De.innerHTML = '<svg><use xlink:href="#vditor-icon-insert-column"></use></svg>', De.className = "vditor-icon vditor-tooltipped vditor-tooltipped__n", De.onclick = function() {
                    var q = getSelection().getRangeAt(0).startContainer, ne = (0, s.lG)(q, "TD") || (0, s.lG)(q, "TH");
                    ne && Lt(e, f, ne);
                  };
                  var Se = document.createElement("button");
                  Se.setAttribute("type", "button"), Se.setAttribute("aria-label", window.VditorI18n.insertColumnLeft + "<" + (0, l.ns)("⇧⌘G") + ">"), Se.setAttribute("data-type", "insertColumn"), Se.innerHTML = '<svg><use xlink:href="#vditor-icon-insert-columnb"></use></svg>', Se.className = "vditor-icon vditor-tooltipped vditor-tooltipped__n", Se.onclick = function() {
                    var q = getSelection().getRangeAt(0).startContainer, ne = (0, s.lG)(q, "TD") || (0, s.lG)(q, "TH");
                    ne && Lt(e, f, ne, "beforebegin");
                  };
                  var te = document.createElement("button");
                  te.setAttribute("type", "button"), te.setAttribute("aria-label", window.VditorI18n["delete-row"] + "<" + (0, l.ns)("⌘-") + ">"), te.setAttribute("data-type", "deleteRow"), te.innerHTML = '<svg><use xlink:href="#vditor-icon-delete-row"></use></svg>', te.className = "vditor-icon vditor-tooltipped vditor-tooltipped__n", te.onclick = function() {
                    var q = getSelection().getRangeAt(0).startContainer, ne = (0, s.lG)(q, "TD") || (0, s.lG)(q, "TH");
                    ne && Mn(e, t, ne);
                  };
                  var Te = document.createElement("button");
                  Te.setAttribute("type", "button"), Te.setAttribute("aria-label", window.VditorI18n["delete-column"] + "<" + (0, l.ns)("⇧⌘-") + ">"), Te.setAttribute("data-type", "deleteColumn"), Te.innerHTML = '<svg><use xlink:href="#vditor-icon-delete-column"></use></svg>', Te.className = "vditor-icon vditor-tooltipped vditor-tooltipped__n", Te.onclick = function() {
                    var q = getSelection().getRangeAt(0).startContainer, ne = (0, s.lG)(q, "TD") || (0, s.lG)(q, "TH");
                    ne && Tn(e, t, f, ne);
                  };
                  var Le = document.createElement("span");
                  Le.setAttribute("aria-label", window.VditorI18n.row), Le.className = "vditor-tooltipped vditor-tooltipped__n";
                  var He = document.createElement("input");
                  Le.appendChild(He), He.type = "number", He.min = "1", He.className = "vditor-input", He.style.width = "42px", He.style.textAlign = "center", He.setAttribute("placeholder", window.VditorI18n.row), He.value = f.rows.length.toString(), He.oninput = function() {
                    U();
                  }, He.onkeydown = function(q) {
                    if (!q.isComposing) {
                      if (q.key === "Tab") {
                        Oe.focus(), Oe.select(), q.preventDefault();
                        return;
                      }
                      Me(e, q) || Ue(q, t);
                    }
                  };
                  var Tt = document.createElement("span");
                  Tt.setAttribute("aria-label", window.VditorI18n.column), Tt.className = "vditor-tooltipped vditor-tooltipped__n";
                  var Oe = document.createElement("input");
                  Tt.appendChild(Oe), Oe.type = "number", Oe.min = "1", Oe.className = "vditor-input", Oe.style.width = "42px", Oe.style.textAlign = "center", Oe.setAttribute("placeholder", window.VditorI18n.column), Oe.value = f.rows[0].cells.length.toString(), Oe.oninput = function() {
                    U();
                  }, Oe.onkeydown = function(q) {
                    if (!q.isComposing) {
                      if (q.key === "Tab") {
                        He.focus(), He.select(), q.preventDefault();
                        return;
                      }
                      Me(e, q) || Ue(q, t);
                    }
                  }, Ye(t, f, e), Qe(t, f, e), Ie(f, e), e.wysiwyg.popover.insertAdjacentElement("beforeend", V), e.wysiwyg.popover.insertAdjacentElement("beforeend", ee), e.wysiwyg.popover.insertAdjacentElement("beforeend", se), e.wysiwyg.popover.insertAdjacentElement("beforeend", ue), e.wysiwyg.popover.insertAdjacentElement("beforeend", Ee), e.wysiwyg.popover.insertAdjacentElement("beforeend", Se), e.wysiwyg.popover.insertAdjacentElement("beforeend", De), e.wysiwyg.popover.insertAdjacentElement("beforeend", te), e.wysiwyg.popover.insertAdjacentElement("beforeend", Te), e.wysiwyg.popover.insertAdjacentElement("beforeend", Le), e.wysiwyg.popover.insertAdjacentHTML("beforeend", " x "), e.wysiwyg.popover.insertAdjacentElement("beforeend", Tt), xe(e, "table"), Re(e, f);
                }
                var Xt = (0, s.a1)(n, "data-type", "link-ref");
                Xt && ln(e, Xt, t);
                var tt = (0, s.a1)(n, "data-type", "footnotes-ref");
                if (tt) {
                  var N = e.options.lang, O = e.options;
                  e.wysiwyg.popover.innerHTML = "";
                  var Le = document.createElement("span");
                  Le.setAttribute("aria-label", window.VditorI18n.footnoteRef + "<" + (0, l.ns)("⌥Enter") + ">"), Le.className = "vditor-tooltipped vditor-tooltipped__n";
                  var Fe = document.createElement("input");
                  Le.appendChild(Fe), Fe.className = "vditor-input", Fe.setAttribute("placeholder", window.VditorI18n.footnoteRef + "<" + (0, l.ns)("⌥Enter") + ">"), Fe.style.width = "120px", Fe.value = tt.getAttribute("data-footnotes-label"), Fe.oninput = function() {
                    Fe.value.trim() !== "" && tt.setAttribute("data-footnotes-label", Fe.value), typeof e.options.input == "function" && e.options.input(H(e));
                  }, Fe.onkeydown = function(Pe) {
                    Pe.isComposing || Me(e, Pe) || Ue(Pe, t);
                  }, Ie(tt, e), e.wysiwyg.popover.insertAdjacentElement("beforeend", Le), xe(e, "footnotes-ref"), Re(e, tt);
                }
                var Ce = (0, s.fb)(n, "vditor-wysiwyg__block"), qn = Ce ? Ce.getAttribute("data-type").indexOf("block") > -1 : !1;
                if (e.wysiwyg.element.querySelectorAll(".vditor-wysiwyg__preview").forEach(function(q) {
                  if (!Ce || Ce && qn && !Ce.contains(q)) {
                    var ne = q.previousElementSibling;
                    ne.style.display = "none";
                  }
                }), Ce && qn) {
                  if (e.wysiwyg.popover.innerHTML = "", Ye(t, Ce, e), Qe(t, Ce, e), Ie(Ce, e), Ce.getAttribute("data-type") === "code-block") {
                    var At = document.createElement("span");
                    At.setAttribute("aria-label", window.VditorI18n.language + "<" + (0, l.ns)("⌥Enter") + ">"), At.className = "vditor-tooltipped vditor-tooltipped__n";
                    var Be = document.createElement("input");
                    At.appendChild(Be);
                    var pt = Ce.firstElementChild.firstElementChild;
                    Be.className = "vditor-input", Be.setAttribute("placeholder", window.VditorI18n.language + "<" + (0, l.ns)("⌥Enter") + ">"), Be.value = pt.className.indexOf("language-") > -1 ? pt.className.split("-")[1].split(" ")[0] : "", Be.oninput = function(q) {
                      Be.value.trim() !== "" ? pt.className = "language-".concat(Be.value) : (pt.className = "", e.hint.recentLanguage = ""), Ce.lastElementChild.classList.contains("vditor-wysiwyg__preview") && (Ce.lastElementChild.innerHTML = Ce.firstElementChild.innerHTML, we(Ce.lastElementChild, e)), ce(e), q.detail === 1 && (t.setStart(pt.firstChild, 0), t.collapse(!0), (0, M.Hc)(t));
                    }, Be.onkeydown = function(q) {
                      if (!q.isComposing && !Me(e, q)) {
                        if (q.key === "Escape" && e.hint.element.style.display === "block") {
                          e.hint.element.style.display = "none", q.preventDefault();
                          return;
                        }
                        e.hint.select(q, e), Ue(q, t);
                      }
                    }, Be.onkeyup = function(q) {
                      var ne, ze;
                      if (!(q.isComposing || q.key === "Enter" || q.key === "ArrowUp" || q.key === "Escape" || q.key === "ArrowDown")) {
                        var Pe = [], ht = Be.value.substring(0, Be.selectionStart);
                        (e.options.preview.hljs.langs || E.g.ALIAS_CODE_LANGUAGES.concat(((ze = (ne = window.hljs) === null || ne === void 0 ? void 0 : ne.listLanguages()) !== null && ze !== void 0 ? ze : []).sort())).forEach(function(Ve) {
                          Ve.indexOf(ht.toLowerCase()) > -1 && Pe.push({
                            html: Ve,
                            value: Ve
                          });
                        }), e.hint.genHTML(Pe, ht, e), q.preventDefault();
                      }
                    }, e.wysiwyg.popover.insertAdjacentElement("beforeend", At), xe(e, "code-block");
                  } else
                    xe(e, "block");
                  Re(e, Ce);
                } else
                  Ce = void 0;
                if (S) {
                  e.wysiwyg.popover.innerHTML = "";
                  var Le = document.createElement("span");
                  Le.setAttribute("aria-label", "ID<" + (0, l.ns)("⌥Enter") + ">"), Le.className = "vditor-tooltipped vditor-tooltipped__n";
                  var qe = document.createElement("input");
                  Le.appendChild(qe), qe.className = "vditor-input", qe.setAttribute("placeholder", "ID<" + (0, l.ns)("⌥Enter") + ">"), qe.style.width = "120px", qe.value = S.getAttribute("data-id") || "", qe.oninput = function() {
                    S.setAttribute("data-id", qe.value), typeof e.options.input == "function" && e.options.input(H(e));
                  }, qe.onkeydown = function(ne) {
                    ne.isComposing || Me(e, ne) || Ue(ne, t);
                  }, Ye(t, S, e), Qe(t, S, e), Ie(S, e), e.wysiwyg.popover.insertAdjacentElement("beforeend", Le), xe(e, "heading"), Re(e, S);
                }
                if (y && Nt(e, y, t), !P && !i && !f && !Ce && !y && !Xt && !tt && !S && !T) {
                  var nt = (0, s.a1)(n, "data-block", "0");
                  nt && nt.parentElement.isEqualNode(e.wysiwyg.element) ? (e.wysiwyg.popover.innerHTML = "", Ye(t, nt, e), Qe(t, nt, e), Ie(nt, e), xe(e, "block"), Re(e, nt)) : e.wysiwyg.popover.style.display = "none";
                }
                e.wysiwyg.element.querySelectorAll('span[data-type="backslash"] > span').forEach(function(q) {
                  q.style.display = "none";
                });
                var zn = (0, s.a1)(t.startContainer, "data-type", "backslash");
                zn && (zn.querySelector("span").style.display = "inline");
              }
            }, 200);
          }, Re = function(e, t) {
            var n = t, r = (0, s.lG)(t, "TABLE");
            r && (n = r), e.wysiwyg.popover.style.left = "0", e.wysiwyg.popover.style.display = "block", e.wysiwyg.popover.style.top = Math.max(-8, n.offsetTop - 21 - e.wysiwyg.element.scrollTop) + "px", e.wysiwyg.popover.style.left = Math.min(n.offsetLeft, e.wysiwyg.element.clientWidth - e.wysiwyg.popover.clientWidth) + "px", e.wysiwyg.popover.setAttribute("data-top", (n.offsetTop - 21).toString());
          }, ln = function(e, t, n) {
            n === void 0 && (n = getSelection().getRangeAt(0)), e.wysiwyg.popover.innerHTML = "";
            var r = function() {
              a.value.trim() !== "" && (t.tagName === "IMG" ? t.setAttribute("alt", a.value) : t.textContent = a.value), p.value.trim() !== "" && t.setAttribute("data-link-label", p.value), typeof e.options.input == "function" && e.options.input(H(e));
            }, i = document.createElement("span");
            i.setAttribute("aria-label", window.VditorI18n.textIsNotEmpty), i.className = "vditor-tooltipped vditor-tooltipped__n";
            var a = document.createElement("input");
            i.appendChild(a), a.className = "vditor-input", a.setAttribute("placeholder", window.VditorI18n.textIsNotEmpty), a.style.width = "120px", a.value = t.getAttribute("alt") || t.textContent, a.oninput = function() {
              r();
            }, a.onkeydown = function(y) {
              Me(e, y) || Ue(y, n) || lt(e, t, y, p);
            };
            var o = document.createElement("span");
            o.setAttribute("aria-label", window.VditorI18n.linkRef), o.className = "vditor-tooltipped vditor-tooltipped__n";
            var p = document.createElement("input");
            o.appendChild(p), p.className = "vditor-input", p.setAttribute("placeholder", window.VditorI18n.linkRef), p.value = t.getAttribute("data-link-label"), p.oninput = function() {
              r();
            }, p.onkeydown = function(y) {
              Me(e, y) || Ue(y, n) || lt(e, t, y, a);
            }, Ie(t, e), e.wysiwyg.popover.insertAdjacentElement("beforeend", i), e.wysiwyg.popover.insertAdjacentElement("beforeend", o), xe(e, "link-ref"), Re(e, t);
          }, Ye = function(e, t, n) {
            var r = t.previousElementSibling;
            if (!(!r || !t.parentElement.isEqualNode(n.wysiwyg.element) && t.tagName !== "LI")) {
              var i = document.createElement("button");
              i.setAttribute("type", "button"), i.setAttribute("data-type", "up"), i.setAttribute("aria-label", window.VditorI18n.up + "<" + (0, l.ns)("⇧⌘U") + ">"), i.innerHTML = '<svg><use xlink:href="#vditor-icon-up"></use></svg>', i.className = "vditor-icon vditor-tooltipped vditor-tooltipped__n", i.onclick = function() {
                e.insertNode(document.createElement("wbr")), r.insertAdjacentElement("beforebegin", t), (0, M.ib)(n.wysiwyg.element, e), ce(n), Ze(n), be(n);
              }, n.wysiwyg.popover.insertAdjacentElement("beforeend", i);
            }
          }, Qe = function(e, t, n) {
            var r = t.nextElementSibling;
            if (!(!r || !t.parentElement.isEqualNode(n.wysiwyg.element) && t.tagName !== "LI")) {
              var i = document.createElement("button");
              i.setAttribute("type", "button"), i.setAttribute("data-type", "down"), i.setAttribute("aria-label", window.VditorI18n.down + "<" + (0, l.ns)("⇧⌘D") + ">"), i.innerHTML = '<svg><use xlink:href="#vditor-icon-down"></use></svg>', i.className = "vditor-icon vditor-tooltipped vditor-tooltipped__n", i.onclick = function() {
                e.insertNode(document.createElement("wbr")), r.insertAdjacentElement("afterend", t), (0, M.ib)(n.wysiwyg.element, e), ce(n), Ze(n), be(n);
              }, n.wysiwyg.popover.insertAdjacentElement("beforeend", i);
            }
          }, Ie = function(e, t) {
            var n = document.createElement("button");
            n.setAttribute("type", "button"), n.setAttribute("data-type", "remove"), n.setAttribute("aria-label", window.VditorI18n.remove + "<" + (0, l.ns)("⇧⌘X") + ">"), n.innerHTML = '<svg><use xlink:href="#vditor-icon-trashcan"></use></svg>', n.className = "vditor-icon vditor-tooltipped vditor-tooltipped__n", n.onclick = function() {
              var r = (0, M.zh)(t);
              r.setStartAfter(e), (0, M.Hc)(r), e.remove(), ce(t), Ze(t), ["H1", "H2", "H3", "H4", "H5", "H6"].includes(e.tagName) && je(t);
            }, t.wysiwyg.popover.insertAdjacentElement("beforeend", n);
          }, lt = function(e, t, n, r) {
            if (!n.isComposing) {
              if (n.key === "Tab") {
                r.focus(), r.select(), n.preventDefault();
                return;
              }
              if (!(0, l.yl)(n) && !n.shiftKey && n.altKey && n.key === "Enter") {
                var i = (0, M.zh)(e);
                t.insertAdjacentHTML("afterend", E.g.ZWSP), i.setStartAfter(t.nextSibling), i.collapse(!0), (0, M.Hc)(i), n.preventDefault();
              }
            }
          }, Nt = function(e, t, n) {
            e.wysiwyg.popover.innerHTML = "";
            var r = function() {
              a.value.trim() !== "" && (t.innerHTML = a.value), t.setAttribute("href", p.value), t.setAttribute("title", f.value), ce(e);
            };
            t.querySelectorAll("[data-marker]").forEach(function(S) {
              S.removeAttribute("data-marker");
            });
            var i = document.createElement("span");
            i.setAttribute("aria-label", window.VditorI18n.textIsNotEmpty), i.className = "vditor-tooltipped vditor-tooltipped__n";
            var a = document.createElement("input");
            i.appendChild(a), a.className = "vditor-input", a.setAttribute("placeholder", window.VditorI18n.textIsNotEmpty), a.style.width = "120px", a.value = t.innerHTML || "", a.oninput = function() {
              r();
            }, a.onkeydown = function(S) {
              Me(e, S) || Ue(S, n) || lt(e, t, S, p);
            };
            var o = document.createElement("span");
            o.setAttribute("aria-label", window.VditorI18n.link), o.className = "vditor-tooltipped vditor-tooltipped__n";
            var p = document.createElement("input");
            o.appendChild(p), p.className = "vditor-input", p.setAttribute("placeholder", window.VditorI18n.link), p.value = t.getAttribute("href") || "", p.oninput = function() {
              r();
            }, p.onkeydown = function(S) {
              Me(e, S) || Ue(S, n) || lt(e, t, S, f);
            };
            var y = document.createElement("span");
            y.setAttribute("aria-label", window.VditorI18n.tooltipText), y.className = "vditor-tooltipped vditor-tooltipped__n";
            var f = document.createElement("input");
            y.appendChild(f), f.className = "vditor-input", f.setAttribute("placeholder", window.VditorI18n.tooltipText), f.style.width = "60px", f.value = t.getAttribute("title") || "", f.oninput = function() {
              r();
            }, f.onkeydown = function(S) {
              Me(e, S) || Ue(S, n) || lt(e, t, S, a);
            }, Ie(t, e), e.wysiwyg.popover.insertAdjacentElement("beforeend", i), e.wysiwyg.popover.insertAdjacentElement("beforeend", o), e.wysiwyg.popover.insertAdjacentElement("beforeend", y), xe(e, "a"), Re(e, t);
          }, sr = function(e, t) {
            var n = e.target;
            t.wysiwyg.popover.innerHTML = "";
            var r = function() {
              n.setAttribute("src", a.value), n.setAttribute("alt", p.value), n.setAttribute("title", f.value), (0, h.W)(t.wysiwyg.element, "wysiwyg", t.options.preview.markdown.imageCaption), typeof t.options.input == "function" && t.options.input(H(t));
            }, i = document.createElement("span");
            i.setAttribute("aria-label", window.VditorI18n.imageURL), i.className = "vditor-tooltipped vditor-tooltipped__n";
            var a = document.createElement("input");
            i.appendChild(a), a.className = "vditor-input", a.setAttribute("placeholder", window.VditorI18n.imageURL), a.value = n.getAttribute("src") || "", a.oninput = function() {
              r();
            }, a.onkeydown = function(S) {
              Me(t, S);
            };
            var o = document.createElement("span");
            o.setAttribute("aria-label", window.VditorI18n.alternateText), o.className = "vditor-tooltipped vditor-tooltipped__n";
            var p = document.createElement("input");
            o.appendChild(p), p.className = "vditor-input", p.setAttribute("placeholder", window.VditorI18n.alternateText), p.style.width = "52px", p.value = n.getAttribute("alt") || "", p.oninput = function() {
              r();
            }, p.onkeydown = function(S) {
              Me(t, S);
            };
            var y = document.createElement("span");
            y.setAttribute("aria-label", window.VditorI18n.title), y.className = "vditor-tooltipped vditor-tooltipped__n";
            var f = document.createElement("input");
            y.appendChild(f), f.className = "vditor-input", f.setAttribute("placeholder", window.VditorI18n.title), f.value = n.getAttribute("title") || "", f.oninput = function() {
              r();
            }, f.onkeydown = function(S) {
              Me(t, S);
            }, Ie(n, t), t.wysiwyg.popover.insertAdjacentElement("beforeend", i), t.wysiwyg.popover.insertAdjacentElement("beforeend", o), t.wysiwyg.popover.insertAdjacentElement("beforeend", y), xe(t, "image"), Re(t, n);
          }, Ue = function(e, t) {
            if (!(0, l.yl)(e) && !e.shiftKey && e.key === "Enter" || e.key === "Escape")
              return t && (0, M.Hc)(t), e.preventDefault(), e.stopPropagation(), !0;
          }, xe = function(e, t) {
            e.options.customWysiwygToolbar && e.options.customWysiwygToolbar(t, e.wysiwyg.popover);
          }, $e = function(e) {
            e.currentMode === "wysiwyg" ? Ze(e) : e.currentMode === "ir" && ot(e);
          }, cn = function(e, t, n) {
            n === void 0 && (n = {
              enableAddUndoStack: !0,
              enableHint: !1,
              enableInput: !0
            });
            var r = e.wysiwyg.element;
            r.innerHTML = e.lute.Md2VditorDOM(t), r.querySelectorAll(".vditor-wysiwyg__preview[data-render='2']").forEach(function(i) {
              we(i, e), i.previousElementSibling.setAttribute("style", "display:none");
            }), ce(e, n);
          }, lr = function(e, t, n) {
            for (var r = e.startContainer.parentElement, i = !1, a = "", o = "", p = nr(e), y = p.beforeHTML, f = p.afterHTML; r && !i; ) {
              var S = r.tagName;
              if (S === "STRIKE" && (S = "S"), S === "I" && (S = "EM"), S === "B" && (S = "STRONG"), S === "S" || S === "STRONG" || S === "EM") {
                var T = "", P = "", N = "";
                r.parentElement.getAttribute("data-block") !== "0" && (P = an(r), N = rn(r)), (y || P) && (T = "".concat(P, "<").concat(S, ">").concat(y, "</").concat(S, ">"), y = T), (n === "bold" && S === "STRONG" || n === "italic" && S === "EM" || n === "strikeThrough" && S === "S") && (T += "".concat(a).concat(E.g.ZWSP, "<wbr>").concat(o), i = !0), (f || N) && (f = "<".concat(S, ">").concat(f, "</").concat(S, ">").concat(N), T += f), r.parentElement.getAttribute("data-block") !== "0" ? (r = r.parentElement, r.innerHTML = T) : (r.outerHTML = T, r = r.parentElement), a = "<".concat(S, ">") + a, o = "</".concat(S, ">") + o;
              } else
                i = !0;
            }
            (0, M.ib)(t.wysiwyg.element, e);
          }, cr = function(e, t, n) {
            if (!(e.wysiwyg.composingLock && n instanceof CustomEvent)) {
              var r = !0, i = !0;
              e.wysiwyg.element.querySelector("wbr") && e.wysiwyg.element.querySelector("wbr").remove();
              var a = (0, M.zh)(e), o = t.getAttribute("data-type");
              if (t.classList.contains("vditor-menu--current"))
                if (o === "strike" && (o = "strikeThrough"), o === "quote") {
                  var p = (0, s.lG)(a.startContainer, "BLOCKQUOTE");
                  p || (p = a.startContainer.childNodes[a.startOffset]), p && (r = !1, t.classList.remove("vditor-menu--current"), a.insertNode(document.createElement("wbr")), p.outerHTML = p.innerHTML.trim() === "" ? '<p data-block="0">'.concat(p.innerHTML, "</p>") : p.innerHTML, (0, M.ib)(e.wysiwyg.element, a));
                } else if (o === "inline-code") {
                  var y = (0, s.lG)(a.startContainer, "CODE");
                  y || (y = a.startContainer.childNodes[a.startOffset]), y && (y.outerHTML = y.innerHTML.replace(E.g.ZWSP, "") + "<wbr>", (0, M.ib)(e.wysiwyg.element, a));
                } else
                  o === "link" ? (a.collapsed && a.selectNode(a.startContainer.parentElement), document.execCommand("unlink", !1, "")) : o === "check" || o === "list" || o === "ordered-list" ? (Ct(e, a, o), (0, M.ib)(e.wysiwyg.element, a), r = !1, t.classList.remove("vditor-menu--current")) : (r = !1, t.classList.remove("vditor-menu--current"), a.toString() === "" ? lr(a, e, o) : document.execCommand(o, !1, ""));
              else {
                e.wysiwyg.element.childNodes.length === 0 && (e.wysiwyg.element.innerHTML = '<p data-block="0"><wbr></p>', (0, M.ib)(e.wysiwyg.element, a));
                var f = (0, s.F9)(a.startContainer);
                if (o === "quote") {
                  if (f || (f = a.startContainer.childNodes[a.startOffset]), f) {
                    r = !1, t.classList.add("vditor-menu--current"), a.insertNode(document.createElement("wbr"));
                    var S = (0, s.lG)(a.startContainer, "LI");
                    S && f.contains(S) ? S.innerHTML = '<blockquote data-block="0">'.concat(S.innerHTML, "</blockquote>") : f.outerHTML = '<blockquote data-block="0">'.concat(f.outerHTML, "</blockquote>"), (0, M.ib)(e.wysiwyg.element, a);
                  }
                } else if (o === "check" || o === "list" || o === "ordered-list")
                  Ct(e, a, o, !1), (0, M.ib)(e.wysiwyg.element, a), r = !1, g(e.toolbar.elements, ["check", "list", "ordered-list"]), t.classList.add("vditor-menu--current");
                else if (o === "inline-code") {
                  if (a.toString() === "") {
                    var T = document.createElement("code");
                    T.textContent = E.g.ZWSP, a.insertNode(T), a.setStart(T.firstChild, 1), a.collapse(!0), (0, M.Hc)(a);
                  } else if (a.startContainer.nodeType === 3) {
                    var T = document.createElement("code");
                    a.surroundContents(T), a.insertNode(T), (0, M.Hc)(a);
                  }
                  t.classList.add("vditor-menu--current");
                } else if (o === "code") {
                  var T = document.createElement("div");
                  T.className = "vditor-wysiwyg__block", T.setAttribute("data-type", "code-block"), T.setAttribute("data-block", "0"), T.setAttribute("data-marker", "```"), a.toString() === "" ? T.innerHTML = `<pre><code><wbr>
</code></pre>` : (T.innerHTML = "<pre><code>".concat(a.toString(), "<wbr></code></pre>"), a.deleteContents()), a.insertNode(T), f && (f.outerHTML = e.lute.SpinVditorDOM(f.outerHTML)), (0, M.ib)(e.wysiwyg.element, a), e.wysiwyg.element.querySelectorAll(".vditor-wysiwyg__preview[data-render='2']").forEach(function(ee) {
                    we(ee, e);
                  }), t.classList.add("vditor-menu--disabled");
                } else if (o === "link") {
                  if (a.toString() === "") {
                    var P = document.createElement("a");
                    P.innerText = E.g.ZWSP, a.insertNode(P), a.setStart(P.firstChild, 1), a.collapse(!0), Nt(e, P, a);
                    var N = e.wysiwyg.popover.querySelector("input");
                    N.value = "", N.focus(), i = !1;
                  } else {
                    var T = document.createElement("a");
                    T.setAttribute("href", ""), T.innerHTML = a.toString(), a.surroundContents(T), a.insertNode(T), (0, M.Hc)(a), Nt(e, T, a);
                    var O = e.wysiwyg.popover.querySelectorAll("input");
                    O[0].value = T.innerText, O[1].focus();
                  }
                  r = !1, t.classList.add("vditor-menu--current");
                } else if (o === "table") {
                  var U = '<table data-block="0"><thead><tr><th>col1<wbr></th><th>col2</th><th>col3</th></tr></thead><tbody><tr><td> </td><td> </td><td> </td></tr><tr><td> </td><td> </td><td> </td></tr></tbody></table>';
                  if (a.toString().trim() === "")
                    f && f.innerHTML.trim().replace(E.g.ZWSP, "") === "" ? f.outerHTML = U : document.execCommand("insertHTML", !1, U), a.selectNode(e.wysiwyg.element.querySelector("wbr").previousSibling), e.wysiwyg.element.querySelector("wbr").remove(), (0, M.Hc)(a);
                  else {
                    U = '<table data-block="0"><thead><tr>';
                    var j = a.toString().split(`
`), R = j[0].split(",").length > j[0].split("	").length ? "," : "	";
                    j.forEach(function(V, ee) {
                      ee === 0 ? (V.split(R).forEach(function(se, Ee) {
                        Ee === 0 ? U += "<th>".concat(se, "<wbr></th>") : U += "<th>".concat(se, "</th>");
                      }), U += "</tr></thead>") : (ee === 1 ? U += "<tbody><tr>" : U += "<tr>", V.split(R).forEach(function(se) {
                        U += "<td>".concat(se, "</td>");
                      }), U += "</tr>");
                    }), U += "</tbody></table>", document.execCommand("insertHTML", !1, U), (0, M.ib)(e.wysiwyg.element, a);
                  }
                  r = !1, t.classList.add("vditor-menu--disabled");
                } else if (o === "line") {
                  if (f) {
                    var Z = `<hr data-block="0"><p data-block="0"><wbr>
</p>`;
                    f.innerHTML.trim() === "" ? f.outerHTML = Z : f.insertAdjacentHTML("afterend", Z), (0, M.ib)(e.wysiwyg.element, a);
                  }
                } else if (r = !1, t.classList.add("vditor-menu--current"), o === "strike" && (o = "strikeThrough"), a.toString() === "" && (o === "bold" || o === "italic" || o === "strikeThrough")) {
                  var X = "strong";
                  o === "italic" ? X = "em" : o === "strikeThrough" && (X = "s");
                  var T = document.createElement(X);
                  T.textContent = E.g.ZWSP, a.insertNode(T), T.previousSibling && T.previousSibling.textContent === E.g.ZWSP && (T.previousSibling.textContent = ""), a.setStart(T.firstChild, 1), a.collapse(!0), (0, M.Hc)(a);
                } else
                  document.execCommand(o, !1, "");
              }
              r && Ze(e), i && ce(e);
            }
          }, he = (
            /** @class */
            function() {
              function e(t, n) {
                var r, i = this;
                this.element = document.createElement("div"), n.className && (r = this.element.classList).add.apply(r, n.className.split(" "));
                var a = n.hotkey ? " <".concat((0, l.ns)(n.hotkey), ">") : "";
                n.level === 2 && (a = n.hotkey ? " &lt;".concat((0, l.ns)(n.hotkey), "&gt;") : "");
                var o = n.tip ? n.tip + a : "".concat(window.VditorI18n[n.name]).concat(a), p = n.name === "upload" ? "div" : "button";
                if (n.level === 2)
                  this.element.innerHTML = "<".concat(p, ' data-type="').concat(n.name, '">').concat(o, "</").concat(p, ">");
                else {
                  this.element.classList.add("vditor-toolbar__item");
                  var y = document.createElement(p);
                  y.setAttribute("data-type", n.name), y.className = "vditor-tooltipped vditor-tooltipped__".concat(n.tipPosition), y.setAttribute("aria-label", o), y.innerHTML = n.icon, this.element.appendChild(y);
                }
                n.prefix && this.element.children[0].addEventListener((0, l.Le)(), function(f) {
                  f.preventDefault(), !i.element.firstElementChild.classList.contains(E.g.CLASS_MENU_DISABLED) && (t.currentMode === "wysiwyg" ? cr(t, i.element.children[0], f) : t.currentMode === "ir" ? _r(t, i.element.children[0], n.prefix || "", n.suffix || "") : pr(t, i.element.children[0], n.prefix || "", n.suffix || ""));
                });
              }
              return e;
            }()
          ), ur = function() {
            var e = function(t, n) {
              return e = Object.setPrototypeOf || { __proto__: [] } instanceof Array && function(r, i) {
                r.__proto__ = i;
              } || function(r, i) {
                for (var a in i)
                  Object.prototype.hasOwnProperty.call(i, a) && (r[a] = i[a]);
              }, e(t, n);
            };
            return function(t, n) {
              if (typeof n != "function" && n !== null)
                throw new TypeError("Class extends value " + String(n) + " is not a constructor or null");
              e(t, n);
              function r() {
                this.constructor = t;
              }
              t.prototype = n === null ? Object.create(n) : (r.prototype = n.prototype, new r());
            };
          }(), Je = function(e, t, n) {
            var r;
            if (typeof n != "string" ? (d(e, ["subToolbar", "hint"]), n.preventDefault(), r = H(e)) : r = n, !(e.currentMode === t && typeof n != "string")) {
              if (e.devtools && e.devtools.renderEchart(e), e.options.preview.mode === "both" && t === "sv" ? e.preview.element.style.display = "block" : e.preview.element.style.display = "none", m(e.toolbar.elements, E.g.EDIT_TOOLBARS), g(e.toolbar.elements, E.g.EDIT_TOOLBARS), w(e.toolbar.elements, ["outdent", "indent"]), t === "ir")
                C(e.toolbar.elements, ["both"]), v(e.toolbar.elements, ["outdent", "indent", "outline", "insert-before", "insert-after"]), e.sv.element.style.display = "none", e.wysiwyg.element.parentElement.style.display = "none", e.ir.element.parentElement.style.display = "block", e.lute.SetVditorIR(!0), e.lute.SetVditorWYSIWYG(!1), e.lute.SetVditorSV(!1), e.currentMode = "ir", e.ir.element.innerHTML = e.lute.Md2VditorIRDOM(r), We(e, {
                  enableAddUndoStack: !0,
                  enableHint: !1,
                  enableInput: !1
                }), Ne(e), e.ir.element.querySelectorAll(".vditor-ir__preview[data-render='2']").forEach(function(a) {
                  we(a, e);
                }), e.ir.element.querySelectorAll(".vditor-toc").forEach(function(a) {
                  (0, re.H)(a, {
                    cdn: e.options.cdn,
                    math: e.options.preview.math
                  });
                });
              else if (t === "wysiwyg")
                C(e.toolbar.elements, ["both"]), v(e.toolbar.elements, ["outdent", "indent", "outline", "insert-before", "insert-after"]), e.sv.element.style.display = "none", e.wysiwyg.element.parentElement.style.display = "block", e.ir.element.parentElement.style.display = "none", e.lute.SetVditorIR(!1), e.lute.SetVditorWYSIWYG(!0), e.lute.SetVditorSV(!1), e.currentMode = "wysiwyg", Ne(e), cn(e, r, {
                  enableAddUndoStack: !0,
                  enableHint: !1,
                  enableInput: !1
                }), e.wysiwyg.element.querySelectorAll(".vditor-toc").forEach(function(a) {
                  (0, re.H)(a, {
                    cdn: e.options.cdn,
                    math: e.options.preview.math
                  });
                }), e.wysiwyg.popover.style.display = "none";
              else if (t === "sv") {
                v(e.toolbar.elements, ["both"]), C(e.toolbar.elements, ["outdent", "indent", "outline", "insert-before", "insert-after"]), e.wysiwyg.element.parentElement.style.display = "none", e.ir.element.parentElement.style.display = "none", (e.options.preview.mode === "both" || e.options.preview.mode === "editor") && (e.sv.element.style.display = "block"), e.lute.SetVditorIR(!1), e.lute.SetVditorWYSIWYG(!1), e.lute.SetVditorSV(!0), e.currentMode = "sv";
                var i = fn(r, e);
                i === "<div data-block='0'></div>" && (i = ""), e.sv.element.innerHTML = i, ye(e.sv.element), ve(e, {
                  enableAddUndoStack: !0,
                  enableHint: !1,
                  enableInput: !1
                }), Ne(e);
              }
              e.undo.resetIcon(e), typeof n != "string" && (e[e.currentMode].element.focus(), $e(e)), je(e), wt(e), e.toolbar.elements["edit-mode"] && (e.toolbar.elements["edit-mode"].querySelectorAll("button").forEach(function(a) {
                a.classList.remove("vditor-menu--current");
              }), e.toolbar.elements["edit-mode"].querySelector('button[data-mode="'.concat(e.currentMode, '"]')).classList.add("vditor-menu--current")), e.outline.toggle(e, e.currentMode !== "sv" && e.options.outline.enable, typeof n != "string");
            }
          }, fr = (
            /** @class */
            function(e) {
              ur(t, e);
              function t(n, r) {
                var i = e.call(this, n, r) || this, a = document.createElement("div");
                return a.className = "vditor-hint".concat(r.level === 2 ? "" : " vditor-panel--arrow"), a.innerHTML = '<button data-mode="wysiwyg">'.concat(window.VditorI18n.wysiwyg, " &lt;").concat((0, l.ns)("⌥⌘7"), `></button>
<button data-mode="ir">`).concat(window.VditorI18n.instantRendering, " &lt;").concat((0, l.ns)("⌥⌘8"), `></button>
<button data-mode="sv">`).concat(window.VditorI18n.splitView, " &lt;").concat((0, l.ns)("⌥⌘9"), "></button>"), i.element.appendChild(a), i._bindEvent(n, a, r), i;
              }
              return t.prototype._bindEvent = function(n, r, i) {
                var a = this.element.children[0];
                u(n, r, a, i.level), r.children.item(0).addEventListener((0, l.Le)(), function(o) {
                  Je(n, "wysiwyg", o), o.preventDefault(), o.stopPropagation();
                }), r.children.item(1).addEventListener((0, l.Le)(), function(o) {
                  Je(n, "ir", o), o.preventDefault(), o.stopPropagation();
                }), r.children.item(2).addEventListener((0, l.Le)(), function(o) {
                  Je(n, "sv", o), o.preventDefault(), o.stopPropagation();
                });
              }, t;
            }(he)
          ), ct = function(e, t) {
            return (0, M.Gb)(e, t) ? getSelection().toString() : "";
          }, Rt = function(e, t) {
            t.addEventListener("focus", function() {
              e.options.focus && e.options.focus(H(e)), d(e, ["subToolbar", "hint"]);
            });
          }, un = function(e, t) {
            t.addEventListener("dblclick", function(n) {
              n.target.tagName === "IMG" && (e.options.image.preview ? e.options.image.preview(n.target) : e.options.image.isPreview && (0, z.E)(n.target, e.options.lang, e.options.theme));
            });
          }, It = function(e, t) {
            t.addEventListener("blur", function(n) {
              if (e.currentMode === "ir") {
                var r = e.ir.element.querySelector(".vditor-ir__node--expand");
                r && r.classList.remove("vditor-ir__node--expand");
              } else
                e.currentMode === "wysiwyg" && !e.wysiwyg.selectPopover.contains(n.relatedTarget) && e.wysiwyg.hideComment();
              e[e.currentMode].range = (0, M.zh)(e), e.options.blur && e.options.blur(H(e));
            });
          }, Pt = function(e, t) {
            t.addEventListener("dragstart", function(n) {
              n.dataTransfer.setData(E.g.DROP_EDITOR, E.g.DROP_EDITOR);
            }), t.addEventListener("drop", function(n) {
              n.dataTransfer.getData(E.g.DROP_EDITOR) ? Q(e) : (n.dataTransfer.types.includes("Files") || n.dataTransfer.types.includes("text/html")) && kt(e, n, {
                pasteCode: function(r) {
                  document.execCommand("insertHTML", !1, r);
                }
              });
            });
          }, jt = function(e, t, n) {
            t.addEventListener("copy", function(r) {
              return n(r, e);
            });
          }, Bt = function(e, t, n) {
            t.addEventListener("cut", function(r) {
              n(r, e), e.options.comment.enable && e.currentMode === "wysiwyg" && e.wysiwyg.getComments(e), document.execCommand("delete");
            });
          }, be = function(e) {
            if (e.currentMode === "wysiwyg" && e.options.comment.enable && e.options.comment.adjustTop(e.wysiwyg.getComments(e, !0)), !!e.options.typewriterMode) {
              var t = e[e.currentMode].element, n = (0, M.Ny)(t).top;
              e.options.height === "auto" && !e.element.classList.contains("vditor--fullscreen") && window.scrollTo(window.scrollX, n + e.element.offsetTop + e.toolbar.element.offsetHeight - window.innerHeight / 2 + 10), (e.options.height !== "auto" || e.element.classList.contains("vditor--fullscreen")) && (t.scrollTop = n + t.scrollTop - t.clientHeight / 2 + 10);
            }
          }, Ut = function(e, t) {
            t.addEventListener("keydown", function(n) {
              if (!n.isComposing && e.options.keydown && e.options.keydown(n), !((e.options.hint.extend.length > 1 || e.toolbar.elements.emoji) && e.hint.select(n, e))) {
                if (e.options.comment.enable && e.currentMode === "wysiwyg" && (n.key === "Backspace" || I("⌘X", n)) && e.wysiwyg.getComments(e), e.currentMode === "sv") {
                  if (_e(e, n))
                    return;
                } else if (e.currentMode === "wysiwyg") {
                  if (or(e, n))
                    return;
                } else if (e.currentMode === "ir" && pe(e, n))
                  return;
                if (e.options.ctrlEnter && I("⌘Enter", n)) {
                  e.options.ctrlEnter(H(e)), n.preventDefault();
                  return;
                }
                if (I("⌘Z", n) && !e.toolbar.elements.undo) {
                  e.undo.undo(e), n.preventDefault();
                  return;
                }
                if (I("⌘Y", n) && !e.toolbar.elements.redo) {
                  e.undo.redo(e), n.preventDefault();
                  return;
                }
                if (n.key === "Escape") {
                  e.hint.element.style.display === "block" ? e.hint.element.style.display = "none" : e.options.esc && !n.isComposing && e.options.esc(H(e)), n.preventDefault();
                  return;
                }
                if ((0, l.yl)(n) && n.altKey && !n.shiftKey && /^Digit[1-6]$/.test(n.code)) {
                  if (e.currentMode === "wysiwyg") {
                    var r = n.code.replace("Digit", "H");
                    (0, s.lG)(getSelection().getRangeAt(0).startContainer, r) ? Ot(e) : vt(e, r), ce(e);
                  } else
                    e.currentMode === "sv" ? dn(e, "#".repeat(parseInt(n.code.replace("Digit", ""), 10)) + " ") : e.currentMode === "ir" && dt(e, "#".repeat(parseInt(n.code.replace("Digit", ""), 10)) + " ");
                  return n.preventDefault(), !0;
                }
                if ((0, l.yl)(n) && n.altKey && !n.shiftKey && /^Digit[7-9]$/.test(n.code))
                  return n.code === "Digit7" ? Je(e, "wysiwyg", n) : n.code === "Digit8" ? Je(e, "ir", n) : n.code === "Digit9" && Je(e, "sv", n), !0;
                e.options.toolbar.find(function(i) {
                  if (!i.hotkey || i.toolbar) {
                    if (i.toolbar) {
                      var a = i.toolbar.find(function(o) {
                        if (!o.hotkey)
                          return !1;
                        if (I(o.hotkey, n))
                          return e.toolbar.elements[o.name].children[0].dispatchEvent(new CustomEvent((0, l.Le)())), n.preventDefault(), !0;
                      });
                      return !!a;
                    }
                    return !1;
                  }
                  if (I(i.hotkey, n))
                    return e.toolbar.elements[i.name].children[0].dispatchEvent(new CustomEvent((0, l.Le)())), n.preventDefault(), !0;
                });
              }
            });
          }, Vt = function(e, t) {
            t.addEventListener("selectstart", function(n) {
              t.onmouseup = function() {
                setTimeout(function() {
                  var r = ct(e[e.currentMode].element);
                  r.trim() ? (e.currentMode === "wysiwyg" && e.options.comment.enable && (!(0, s.a1)(n.target, "data-type", "footnotes-block") && !(0, s.a1)(n.target, "data-type", "link-ref-defs-block") ? e.wysiwyg.showComment() : e.wysiwyg.hideComment()), e.options.select && e.options.select(r)) : (e.currentMode === "wysiwyg" && e.options.comment.enable && e.wysiwyg.hideComment(), typeof e.options.unSelect == "function" && e.options.unSelect());
                });
              };
            });
          }, Wt = function(e, t) {
            var n = (0, M.zh)(e);
            n.extractContents(), n.insertNode(document.createTextNode(Lute.Caret)), n.insertNode(document.createTextNode(t));
            var r = (0, s.a1)(n.startContainer, "data-block", "0");
            r || (r = e.sv.element);
            var i = e.lute.SpinVditorSVDOM(r.textContent);
            i = "<div data-block='0'>" + i.replace(/<span data-type="newline"><br \/><span style="display: none">\n<\/span><\/span><span data-type="newline"><br \/><span style="display: none">\n<\/span><\/span></g, `<span data-type="newline"><br /><span style="display: none">
</span></span><span data-type="newline"><br /><span style="display: none">
</span></span></div><div data-block="0"><`) + "</div>", r.isEqualNode(e.sv.element) ? r.innerHTML = i : r.outerHTML = i, ye(e.sv.element), (0, M.ib)(e.sv.element, n), be(e);
          }, Et = function(e, t, n) {
            n === void 0 && (n = !0);
            var r = e;
            for (r.nodeType === 3 && (r = r.parentElement); r; ) {
              if (r.getAttribute("data-type") === t)
                return r;
              n ? r = r.previousElementSibling : r = r.nextElementSibling;
            }
            return !1;
          }, fn = function(e, t) {
            x("SpinVditorSVDOM", e, "argument", t.options.debugger);
            var n = t.lute.SpinVditorSVDOM(e);
            return e = "<div data-block='0'>" + n.replace(/<span data-type="newline"><br \/><span style="display: none">\n<\/span><\/span><span data-type="newline"><br \/><span style="display: none">\n<\/span><\/span></g, `<span data-type="newline"><br /><span style="display: none">
</span></span><span data-type="newline"><br /><span style="display: none">
</span></span></div><div data-block="0"><`) + "</div>", x("SpinVditorSVDOM", e, "result", t.options.debugger), e;
          }, dr = function(e) {
            var t = e.getAttribute("data-type"), n = e.previousElementSibling, r = t && t !== "text" && t !== "table" && t !== "heading-marker" && t !== "newline" && t !== "yaml-front-matter-open-marker" && t !== "yaml-front-matter-close-marker" && t !== "code-block-info" && t !== "code-block-close-marker" && t !== "code-block-open-marker" ? e.textContent : "", i = !1;
            for (t === "newline" && (i = !0); n && !i; ) {
              var a = n.getAttribute("data-type");
              if (a === "li-marker" || a === "blockquote-marker" || a === "task-marker" || a === "padding") {
                var o = n.textContent;
                if (a === "li-marker" && (t === "code-block-open-marker" || t === "code-block-info"))
                  r = o.replace(/\S/g, " ") + r;
                else if (t === "code-block-close-marker" && n.nextElementSibling.isSameNode(e)) {
                  var p = Et(e, "code-block-open-marker");
                  p && p.previousElementSibling && (n = p.previousElementSibling, r = o + r);
                } else
                  r = o + r;
              } else
                a === "newline" && (i = !0);
              n = n.previousElementSibling;
            }
            return r;
          }, ve = function(e, t) {
            t === void 0 && (t = {
              enableAddUndoStack: !0,
              enableHint: !1,
              enableInput: !0
            }), t.enableHint && e.hint.render(e), e.preview.render(e);
            var n = H(e);
            typeof e.options.input == "function" && t.enableInput && e.options.input(n), e.options.counter.enable && e.counter.render(e, n), e.options.cache.enable && (0, l.pK)() && (localStorage.setItem(e.options.cache.id, n), e.options.cache.after && e.options.cache.after(n)), e.devtools && e.devtools.renderEchart(e), clearTimeout(e.sv.processTimeoutId), e.sv.processTimeoutId = window.setTimeout(function() {
              t.enableAddUndoStack && !e.sv.composingLock && e.undo.addToUndoStack(e);
            }, e.options.undoDelay);
          }, dn = function(e, t) {
            var n = (0, M.zh)(e), r = (0, k.S)(n.startContainer, "SPAN");
            r && r.textContent.trim() !== "" && (t = `
` + t), n.collapse(!0), document.execCommand("insertHTML", !1, t);
          }, pr = function(e, t, n, r) {
            var i = (0, M.zh)(e), a = t.getAttribute("data-type");
            e.sv.element.childNodes.length === 0 && (e.sv.element.innerHTML = `<span data-type="p" data-block="0"><span data-type="text"><wbr></span></span><span data-type="newline"><br><span style="display: none">
</span></span>`, (0, M.ib)(e.sv.element, i));
            var o = (0, s.F9)(i.startContainer), p = (0, k.S)(i.startContainer, "SPAN");
            if (o) {
              if (a === "link") {
                var y = void 0;
                i.toString() === "" ? y = "".concat(n).concat(Lute.Caret).concat(r) : y = "".concat(n).concat(i.toString()).concat(r.replace(")", Lute.Caret + ")")), document.execCommand("insertHTML", !1, y);
                return;
              } else if (a === "italic" || a === "bold" || a === "strike" || a === "inline-code" || a === "code" || a === "table" || a === "line") {
                var y = void 0;
                i.toString() === "" ? y = "".concat(n).concat(Lute.Caret).concat(a === "code" ? "" : r) : y = "".concat(n).concat(i.toString()).concat(Lute.Caret).concat(a === "code" ? "" : r), a === "table" || a === "code" && p && p.textContent !== "" ? y = `

` + y : a === "line" && (y = `

`.concat(n, `
`).concat(Lute.Caret)), document.execCommand("insertHTML", !1, y);
                return;
              } else if ((a === "check" || a === "list" || a === "ordered-list" || a === "quote") && p) {
                var f = "* ";
                a === "check" ? f = "* [ ] " : a === "ordered-list" ? f = "1. " : a === "quote" && (f = "> ");
                var S = Et(p, "newline");
                S ? S.insertAdjacentText("afterend", f) : o.insertAdjacentText("afterbegin", f), oe(e);
                return;
              }
              (0, M.ib)(e.sv.element, i), ve(e);
            }
          }, pn = function(e) {
            switch (e.currentMode) {
              case "ir":
                return e.ir.element;
              case "wysiwyg":
                return e.wysiwyg.element;
              case "sv":
                return e.sv.element;
            }
          }, hn = function(e, t) {
            e.options.upload.setHeaders && (e.options.upload.headers = e.options.upload.setHeaders()), e.options.upload.headers && Object.keys(e.options.upload.headers).forEach(function(n) {
              t.setRequestHeader(n, e.options.upload.headers[n]);
            });
          }, hr = function(e, t, n, r) {
            function i(a) {
              return a instanceof n ? a : new n(function(o) {
                o(a);
              });
            }
            return new (n || (n = Promise))(function(a, o) {
              function p(S) {
                try {
                  f(r.next(S));
                } catch (T) {
                  o(T);
                }
              }
              function y(S) {
                try {
                  f(r.throw(S));
                } catch (T) {
                  o(T);
                }
              }
              function f(S) {
                S.done ? a(S.value) : i(S.value).then(p, y);
              }
              f((r = r.apply(e, t || [])).next());
            });
          }, mr = function(e, t) {
            var n = { label: 0, sent: function() {
              if (a[0] & 1)
                throw a[1];
              return a[1];
            }, trys: [], ops: [] }, r, i, a, o;
            return o = { next: p(0), throw: p(1), return: p(2) }, typeof Symbol == "function" && (o[Symbol.iterator] = function() {
              return this;
            }), o;
            function p(f) {
              return function(S) {
                return y([f, S]);
              };
            }
            function y(f) {
              if (r)
                throw new TypeError("Generator is already executing.");
              for (; o && (o = 0, f[0] && (n = 0)), n; )
                try {
                  if (r = 1, i && (a = f[0] & 2 ? i.return : f[0] ? i.throw || ((a = i.return) && a.call(i), 0) : i.next) && !(a = a.call(i, f[1])).done)
                    return a;
                  switch (i = 0, a && (f = [f[0] & 2, a.value]), f[0]) {
                    case 0:
                    case 1:
                      a = f;
                      break;
                    case 4:
                      return n.label++, { value: f[1], done: !1 };
                    case 5:
                      n.label++, i = f[1], f = [0];
                      continue;
                    case 7:
                      f = n.ops.pop(), n.trys.pop();
                      continue;
                    default:
                      if (a = n.trys, !(a = a.length > 0 && a[a.length - 1]) && (f[0] === 6 || f[0] === 2)) {
                        n = 0;
                        continue;
                      }
                      if (f[0] === 3 && (!a || f[1] > a[0] && f[1] < a[3])) {
                        n.label = f[1];
                        break;
                      }
                      if (f[0] === 6 && n.label < a[1]) {
                        n.label = a[1], a = f;
                        break;
                      }
                      if (a && n.label < a[2]) {
                        n.label = a[2], n.ops.push(f);
                        break;
                      }
                      a[2] && n.ops.pop(), n.trys.pop();
                      continue;
                  }
                  f = t.call(e, n);
                } catch (S) {
                  f = [6, S], i = 0;
                } finally {
                  r = a = 0;
                }
              if (f[0] & 5)
                throw f[1];
              return { value: f[0] ? f[1] : void 0, done: !0 };
            }
          }, gr = (
            /** @class */
            function() {
              function e() {
                this.isUploading = !1, this.element = document.createElement("div"), this.element.className = "vditor-upload";
              }
              return e;
            }()
          ), yr = function(e, t) {
            e.tip.hide();
            for (var n = [], r = "", i = "", a = e.options.lang, o = e.options, p = function(T, P) {
              var N = t[P], O = !0;
              N.name || (r += "<li>".concat(window.VditorI18n.nameEmpty, "</li>"), O = !1), N.size > e.options.upload.max && (r += "<li>".concat(N.name, " ").concat(window.VditorI18n.over, " ").concat(e.options.upload.max / 1024 / 1024, "M</li>"), O = !1);
              var U = N.name.lastIndexOf("."), j = N.name.substr(U), R = e.options.upload.filename(N.name.substr(0, U)) + j;
              if (e.options.upload.accept) {
                var Z = e.options.upload.accept.split(",").some(function(X) {
                  var V = X.trim();
                  if (V.indexOf(".") === 0) {
                    if (j.toLowerCase() === V.toLowerCase())
                      return !0;
                  } else if (N.type.split("/")[0] === V.split("/")[0])
                    return !0;
                  return !1;
                });
                Z || (r += "<li>".concat(N.name, " ").concat(window.VditorI18n.fileTypeError, "</li>"), O = !1);
              }
              O && (n.push(N), i += "<li>".concat(R, " ").concat(window.VditorI18n.uploading, ' <a class="vditorCancelUpload" href="javascript:void(0)">').concat(window.VditorI18n.cancelUpload, "</a></li>"));
            }, y = t.length, f = 0; f < y; f++)
              p(y, f);
            if (e.tip.show("<ul>".concat(r).concat(i, "</ul>")), e.options.upload.cancel) {
              var S = e.tip.element.querySelector(".vditorCancelUpload");
              S && S.addEventListener("click", function() {
                e.options.upload.cancel(n), e.tip.hide(), e.upload.isUploading = !1;
              });
            }
            return n;
          }, br = function(e, t) {
            var n = pn(t);
            n.focus();
            var r = JSON.parse(e), i = "";
            r.code === 1 && (i = "".concat(r.msg)), r.data.errFiles && r.data.errFiles.length > 0 && (i = "<ul><li>".concat(i, "</li>"), r.data.errFiles.forEach(function(o) {
              var p = o.lastIndexOf("."), y = t.options.upload.filename(o.substr(0, p)) + o.substr(p);
              i += "<li>".concat(y, " ").concat(window.VditorI18n.uploadError, "</li>");
            }), i += "</ul>"), i ? t.tip.show(i) : t.tip.hide();
            var a = "";
            Object.keys(r.data.succMap).forEach(function(o) {
              var p = r.data.succMap[o], y = o.lastIndexOf("."), f = o.substr(y), S = t.options.upload.filename(o.substr(0, y)) + f;
              f = f.toLowerCase(), f.indexOf(".wav") === 0 || f.indexOf(".mp3") === 0 || f.indexOf(".ogg") === 0 ? t.currentMode === "wysiwyg" ? a += `<div class="vditor-wysiwyg__block" data-type="html-block"
 data-block="0"><pre><code>&lt;audio controls="controls" src="`.concat(p, '"&gt;&lt;/audio&gt;</code></pre><pre class="vditor-wysiwyg__preview" data-render="1"><audio controls="controls" src="').concat(p, `"></audio></pre></div>
`) : t.currentMode === "ir" ? a += '<audio controls="controls" src="'.concat(p, `"></audio>
`) : a += "[".concat(S, "](").concat(p, `)
`) : f.indexOf(".apng") === 0 || f.indexOf(".bmp") === 0 || f.indexOf(".gif") === 0 || f.indexOf(".ico") === 0 || f.indexOf(".cur") === 0 || f.indexOf(".jpg") === 0 || f.indexOf(".jpeg") === 0 || f.indexOf(".jfif") === 0 || f.indexOf(".pjp") === 0 || f.indexOf(".pjpeg") === 0 || f.indexOf(".png") === 0 || f.indexOf(".svg") === 0 || f.indexOf(".webp") === 0 ? t.currentMode === "wysiwyg" ? a += '<img alt="'.concat(S, '" src="').concat(p, `">
`) : a += "![".concat(S, "](").concat(p, `)
`) : t.currentMode === "wysiwyg" ? a += '<a href="'.concat(p, '">').concat(S, `</a>
`) : a += "[".concat(S, "](").concat(p, `)
`);
            }), (0, M.Hc)(t.upload.range), document.execCommand("insertHTML", !1, a), t.upload.range = getSelection().getRangeAt(0).cloneRange();
          }, Ft = function(e, t, n) {
            return hr(void 0, void 0, void 0, function() {
              var r, i, O, a, o, o, p, y, f, S, T, P, N, O, U, j;
              return mr(this, function(R) {
                switch (R.label) {
                  case 0:
                    for (r = [], i = e.options.upload.multiple === !0 ? t.length : 1, O = 0; O < i; O++)
                      a = t[O], a instanceof DataTransferItem && (a = a.getAsFile()), r.push(a);
                    return e.options.upload.handler ? [4, e.options.upload.handler(r)] : [3, 2];
                  case 1:
                    return o = R.sent(), n && (n.value = ""), typeof o == "string" ? (e.tip.show(o), [
                      2
                      /*return*/
                    ]) : [
                      2
                      /*return*/
                    ];
                  case 2:
                    return !e.options.upload.url || !e.upload ? (n && (n.value = ""), e.tip.show("please config: options.upload.url"), [
                      2
                      /*return*/
                    ]) : e.options.upload.file ? [4, e.options.upload.file(r)] : [3, 4];
                  case 3:
                    r = R.sent(), R.label = 4;
                  case 4:
                    if (e.options.upload.validate && (o = e.options.upload.validate(r), typeof o == "string"))
                      return e.tip.show(o), [
                        2
                        /*return*/
                      ];
                    if (p = pn(e), e.upload.range = (0, M.zh)(e), y = yr(e, r), y.length === 0)
                      return n && (n.value = ""), [
                        2
                        /*return*/
                      ];
                    for (f = new FormData(), S = e.options.upload.extraData, T = 0, P = Object.keys(S); T < P.length; T++)
                      N = P[T], f.append(N, S[N]);
                    for (O = 0, U = y.length; O < U; O++)
                      f.append(e.options.upload.fieldName, y[O]);
                    return j = new XMLHttpRequest(), e.upload.xhr = j, j.open("POST", e.options.upload.url), e.options.upload.token && j.setRequestHeader("X-Upload-Token", e.options.upload.token), e.options.upload.withCredentials && (j.withCredentials = !0), hn(e, j), e.upload.isUploading = !0, p.setAttribute("contenteditable", "false"), j.onreadystatechange = function() {
                      if (j.readyState === XMLHttpRequest.DONE) {
                        if (e.upload.isUploading = !1, p.setAttribute("contenteditable", "true"), j.status >= 200 && j.status < 300)
                          if (e.options.upload.success)
                            e.options.upload.success(p, j.responseText);
                          else {
                            var Z = j.responseText;
                            e.options.upload.format && (Z = e.options.upload.format(t, j.responseText)), br(Z, e);
                          }
                        else
                          e.options.upload.error ? e.options.upload.error(j.responseText) : e.tip.show(j.responseText);
                        n && (n.value = ""), e.upload.element.style.display = "none", e.upload.xhr = void 0;
                      }
                    }, j.upload.onprogress = function(Z) {
                      if (Z.lengthComputable) {
                        var X = Z.loaded / Z.total * 100;
                        e.upload.element.style.display = "block";
                        var V = e.upload.element;
                        V.style.width = X + "%";
                      }
                    }, j.send(f), [
                      2
                      /*return*/
                    ];
                }
              });
            });
          }, St = function(e, t, n) {
            var r, i = (0, s.F9)(t.startContainer);
            if (i || (i = e.wysiwyg.element), n && n.inputType !== "formatItalic" && n.inputType !== "deleteByDrag" && n.inputType !== "insertFromDrop" && n.inputType !== "formatBold" && n.inputType !== "formatRemove" && n.inputType !== "formatStrikeThrough" && n.inputType !== "insertUnorderedList" && n.inputType !== "insertOrderedList" && n.inputType !== "formatOutdent" && n.inputType !== "formatIndent" && n.inputType !== "" || !n) {
              var a = $n(t.startContainer);
              a && a.remove(), e.wysiwyg.element.querySelectorAll("wbr").forEach(function(V) {
                V.remove();
              }), t.insertNode(document.createElement("wbr")), i.querySelectorAll("[style]").forEach(function(V) {
                V.removeAttribute("style");
              }), i.querySelectorAll(".vditor-comment").forEach(function(V) {
                V.textContent.trim() === "" && (V.classList.remove("vditor-comment", "vditor-comment--focus"), V.removeAttribute("data-cmtids"));
              }), (r = i.previousElementSibling) === null || r === void 0 || r.querySelectorAll(".vditor-comment").forEach(function(V) {
                V.textContent.trim() === "" && (V.classList.remove("vditor-comment", "vditor-comment--focus"), V.removeAttribute("data-cmtids"));
              });
              var o = "";
              i.getAttribute("data-type") === "link-ref-defs-block" && (i = e.wysiwyg.element);
              var p = i.isEqualNode(e.wysiwyg.element), y = (0, s.a1)(i, "data-type", "footnotes-block"), f = (0, s.a1)(t.startContainer, "data-type", "callout");
              if (p)
                o = i.innerHTML;
              else {
                var S = (0, s.O9)(t.startContainer);
                if (S && !y) {
                  var T = (0, k.S)(t.startContainer, "BLOCKQUOTE");
                  T ? i = (0, s.F9)(t.startContainer) || i : i = S;
                }
                if (y && (i = y), f && (i = f), o = i.outerHTML, i.tagName === "UL" || i.tagName === "OL") {
                  var P = i.previousElementSibling, N = i.nextElementSibling;
                  P && (P.tagName === "UL" || P.tagName === "OL") && (o = P.outerHTML + o, P.remove()), N && (N.tagName === "UL" || N.tagName === "OL") && (o = o + N.outerHTML, N.remove()), o = o.replace("<div><wbr><br></div>", "<li><p><wbr><br></p></li>");
                }
                i.innerText.startsWith("```") || (e.wysiwyg.element.querySelectorAll("[data-type='link-ref-defs-block']").forEach(function(V) {
                  V && !i.isEqualNode(V) && (o += V.outerHTML, V.remove());
                }), e.wysiwyg.element.querySelectorAll("[data-type='footnotes-block']").forEach(function(V) {
                  V && !i.isEqualNode(V) && (o += V.outerHTML, V.remove());
                }));
              }
              if (o = o.replace(/<\/(strong|b)><strong data-marker="\W{2}">/g, "").replace(/<\/(em|i)><em data-marker="\W{1}">/g, "").replace(/<\/(s|strike)><s data-marker="~{1,2}">/g, ""), o === '<p data-block="0">```<wbr></p>' && e.hint.recentLanguage && (o = '<p data-block="0">```<wbr></p>'.replace("```", "```" + e.hint.recentLanguage)), x("SpinVditorDOM", o, "argument", e.options.debugger), o = e.lute.SpinVditorDOM(o), x("SpinVditorDOM", o, "result", e.options.debugger), p)
                i.innerHTML = o;
              else if (i.outerHTML = o, y) {
                var O = (0, s.E2)(e.wysiwyg.element.querySelector("wbr"), "LI");
                if (O) {
                  var U = e.wysiwyg.element.querySelector('sup[data-type="footnotes-ref"][data-footnotes-label="'.concat(O.getAttribute("data-marker"), '"]'));
                  U && U.setAttribute("aria-label", O.textContent.trim().substr(0, 24));
                }
              }
              var j, R = e.wysiwyg.element.querySelectorAll("[data-type='link-ref-defs-block']");
              R.forEach(function(V, ee) {
                ee === 0 ? j = V : (j.insertAdjacentHTML("beforeend", V.innerHTML), V.remove());
              }), R.length > 0 && e.wysiwyg.element.insertAdjacentElement("beforeend", R[0]);
              var Z, X = e.wysiwyg.element.querySelectorAll("[data-type='footnotes-block']");
              X.forEach(function(V, ee) {
                ee === 0 ? Z = V : (Z.insertAdjacentHTML("beforeend", V.innerHTML), V.remove());
              }), X.length > 0 && e.wysiwyg.element.insertAdjacentElement("beforeend", X[0]), (0, M.ib)(e.wysiwyg.element, t), e.wysiwyg.element.querySelectorAll(".vditor-wysiwyg__preview[data-render='2']").forEach(function(V) {
                we(V, e);
              }), n && (n.inputType === "deleteContentBackward" || n.inputType === "deleteContentForward") && e.options.comment.enable && (e.wysiwyg.triggerRemoveComment(e), e.options.comment.adjustTop(e.wysiwyg.getComments(e, !0)));
            }
            je(e), ce(e, {
              enableAddUndoStack: !0,
              enableHint: !0,
              enableInput: !0
            });
          }, wr = function(e, t) {
            return Object.defineProperty ? Object.defineProperty(e, "raw", { value: t }) : e.raw = t, e;
          }, mn = function(e, t, n, r) {
            function i(a) {
              return a instanceof n ? a : new n(function(o) {
                o(a);
              });
            }
            return new (n || (n = Promise))(function(a, o) {
              function p(S) {
                try {
                  f(r.next(S));
                } catch (T) {
                  o(T);
                }
              }
              function y(S) {
                try {
                  f(r.throw(S));
                } catch (T) {
                  o(T);
                }
              }
              function f(S) {
                S.done ? a(S.value) : i(S.value).then(p, y);
              }
              f((r = r.apply(e, t || [])).next());
            });
          }, gn = function(e, t) {
            var n = { label: 0, sent: function() {
              if (a[0] & 1)
                throw a[1];
              return a[1];
            }, trys: [], ops: [] }, r, i, a, o;
            return o = { next: p(0), throw: p(1), return: p(2) }, typeof Symbol == "function" && (o[Symbol.iterator] = function() {
              return this;
            }), o;
            function p(f) {
              return function(S) {
                return y([f, S]);
              };
            }
            function y(f) {
              if (r)
                throw new TypeError("Generator is already executing.");
              for (; o && (o = 0, f[0] && (n = 0)), n; )
                try {
                  if (r = 1, i && (a = f[0] & 2 ? i.return : f[0] ? i.throw || ((a = i.return) && a.call(i), 0) : i.next) && !(a = a.call(i, f[1])).done)
                    return a;
                  switch (i = 0, a && (f = [f[0] & 2, a.value]), f[0]) {
                    case 0:
                    case 1:
                      a = f;
                      break;
                    case 4:
                      return n.label++, { value: f[1], done: !1 };
                    case 5:
                      n.label++, i = f[1], f = [0];
                      continue;
                    case 7:
                      f = n.ops.pop(), n.trys.pop();
                      continue;
                    default:
                      if (a = n.trys, !(a = a.length > 0 && a[a.length - 1]) && (f[0] === 6 || f[0] === 2)) {
                        n = 0;
                        continue;
                      }
                      if (f[0] === 3 && (!a || f[1] > a[0] && f[1] < a[3])) {
                        n.label = f[1];
                        break;
                      }
                      if (f[0] === 6 && n.label < a[1]) {
                        n.label = a[1], a = f;
                        break;
                      }
                      if (a && n.label < a[2]) {
                        n.label = a[2], n.ops.push(f);
                        break;
                      }
                      a[2] && n.ops.pop(), n.trys.pop();
                      continue;
                  }
                  f = t.call(e, n);
                } catch (S) {
                  f = [6, S], i = 0;
                } finally {
                  r = a = 0;
                }
              if (f[0] & 5)
                throw f[1];
              return { value: f[0] ? f[1] : void 0, done: !0 };
            }
          }, yn = function(e, t, n) {
            if (e.keyCode === 229 && e.code === "" && e.key === "Unidentified" && t.currentMode !== "sv") {
              var r = (0, s.F9)(n);
              if (r && r.textContent.trim() === "")
                return t[t.currentMode].composingLock = !0, !1;
            }
            return !0;
          }, bn = function(e, t, n) {
            if (!(n.key === "Enter" || n.key === "Tab" || n.key === "Backspace" || n.key.indexOf("Arrow") > -1 || (0, l.yl)(n) || n.key === "Escape" || n.shiftKey || n.altKey)) {
              var r = (0, s.lG)(e.startContainer, "P") || (0, s.lG)(e.startContainer, "LI");
              if (r && (0, M.im)(r, t[t.currentMode].element, e).start === 0) {
                r.nodeValue && (r.nodeValue = r.nodeValue.replace(/\u2006/g, ""));
                var i = document.createTextNode(E.g.ZWSP);
                e.insertNode(i), e.setStartAfter(i);
              }
            }
          }, wn = function(e, t) {
            if (t === "ArrowDown" || t === "ArrowUp") {
              var n = (0, s.a1)(e.startContainer, "data-type", "math-inline") || (0, s.a1)(e.startContainer, "data-type", "html-entity") || (0, s.a1)(e.startContainer, "data-type", "html-inline");
              n && (t === "ArrowDown" && e.setStartAfter(n.parentElement), t === "ArrowUp" && e.setStartBefore(n.parentElement));
            }
          }, ut = function(e, t) {
            var n = (0, M.zh)(e), r = (0, s.F9)(n.startContainer);
            r && (r.insertAdjacentHTML(t, '<p data-block="0">'.concat(E.g.ZWSP, `<wbr>
</p>`)), (0, M.ib)(e[e.currentMode].element, n), $e(e), Q(e));
          }, vr = function(e) {
            var t = (0, s.lG)(e, "TABLE");
            return t && t.rows[0].cells[0].isSameNode(e) ? t : !1;
          }, Er = function(e) {
            var t = (0, s.lG)(e, "TABLE");
            return t && t.lastElementChild.lastElementChild.lastElementChild.isSameNode(e) ? t : !1;
          }, vn = function(e, t, n) {
            n === void 0 && (n = !0);
            var r = e.previousElementSibling;
            return r || (e.parentElement.previousElementSibling ? r = e.parentElement.previousElementSibling.lastElementChild : e.parentElement.parentElement.tagName === "TBODY" && e.parentElement.parentElement.previousElementSibling ? r = e.parentElement.parentElement.previousElementSibling.lastElementChild.lastElementChild : r = null), r && (t.selectNodeContents(r), n || t.collapse(!1), (0, M.Hc)(t)), r;
          }, ft = function(e, t, n, r, i) {
            var a = (0, M.im)(r, e[e.currentMode].element, n);
            if (t.key === "ArrowDown" && r.textContent.trimRight().substr(a.start).indexOf(`
`) === -1 || t.key === "ArrowRight" && a.start >= r.textContent.trimRight().length) {
              var o = i.nextElementSibling;
              return !o || o && (o.tagName === "TABLE" || o.getAttribute("data-type")) ? (i.insertAdjacentHTML("afterend", '<p data-block="0">'.concat(E.g.ZWSP, "<wbr></p>")), (0, M.ib)(e[e.currentMode].element, n)) : (n.selectNodeContents(o), n.collapse(!0), (0, M.Hc)(n)), t.preventDefault(), !0;
            }
            return !1;
          }, et = function(e, t, n, r, i) {
            var a = (0, M.im)(r, e[e.currentMode].element, n);
            if (t.key === "ArrowUp" && r.textContent.substr(0, a.start).indexOf(`
`) === -1 || (t.key === "ArrowLeft" || t.key === "Backspace" && n.toString() === "") && a.start === 0) {
              var o = i.previousElementSibling;
              return !o || o && (o.tagName === "TABLE" || o.getAttribute("data-type")) ? (i.insertAdjacentHTML("beforebegin", '<p data-block="0">'.concat(E.g.ZWSP, "<wbr></p>")), (0, M.ib)(e[e.currentMode].element, n)) : (n.selectNodeContents(o), n.collapse(!1), (0, M.Hc)(n)), t.preventDefault(), !0;
            }
            return !1;
          }, Ct = function(e, t, n, r) {
            r === void 0 && (r = !0);
            var i = (0, s.lG)(t.startContainer, "LI");
            if (e[e.currentMode].element.querySelectorAll("wbr").forEach(function(S) {
              S.remove();
            }), t.insertNode(document.createElement("wbr")), r && i) {
              for (var a = "", o = 0; o < i.parentElement.childElementCount; o++) {
                var p = i.parentElement.children[o].querySelector("input");
                p && p.remove(), a += '<p data-block="0">'.concat(i.parentElement.children[o].innerHTML.trimLeft(), "</p>");
              }
              i.parentElement.insertAdjacentHTML("beforebegin", a), i.parentElement.remove();
            } else if (i)
              if (n === "check")
                i.parentElement.querySelectorAll("li").forEach(function(S) {
                  S.insertAdjacentHTML("afterbegin", '<input type="checkbox" />'.concat(S.textContent.indexOf(" ") === 0 ? "" : " ")), S.classList.add("vditor-task");
                });
              else {
                i.querySelector("input") && i.parentElement.querySelectorAll("li").forEach(function(S) {
                  S.querySelector("input").remove(), S.classList.remove("vditor-task");
                });
                var f = void 0;
                n === "list" ? (f = document.createElement("ul"), f.setAttribute("data-marker", "*")) : (f = document.createElement("ol"), f.setAttribute("data-marker", "1.")), f.setAttribute("data-block", "0"), f.setAttribute("data-tight", i.parentElement.getAttribute("data-tight")), f.innerHTML = i.parentElement.innerHTML, i.parentElement.parentNode.replaceChild(f, i.parentElement);
              }
            else {
              var y = (0, s.a1)(t.startContainer, "data-block", "0");
              y || (e[e.currentMode].element.querySelector("wbr").remove(), y = e[e.currentMode].element.querySelector("p"), y.innerHTML = "<wbr>"), n === "check" ? (y.insertAdjacentHTML("beforebegin", '<ul data-block="0"><li class="vditor-task"><input type="checkbox" /> '.concat(y.innerHTML, "</li></ul>")), y.remove()) : n === "list" ? (y.insertAdjacentHTML("beforebegin", '<ul data-block="0"><li>'.concat(y.innerHTML, "</li></ul>")), y.remove()) : n === "ordered-list" && (y.insertAdjacentHTML("beforebegin", '<ol data-block="0"><li>'.concat(y.innerHTML, "</li></ol>")), y.remove());
            }
          }, En = function(e, t, n) {
            var r = t.previousElementSibling;
            if (t && r) {
              var i = [t];
              Array.from(n.cloneContents().children).forEach(function(y, f) {
                y.nodeType !== 3 && t && y.textContent.trim() !== "" && t.getAttribute("data-node-id") === y.getAttribute("data-node-id") && (f !== 0 && i.push(t), t = t.nextElementSibling);
              }), e[e.currentMode].element.querySelectorAll("wbr").forEach(function(y) {
                y.remove();
              }), n.insertNode(document.createElement("wbr"));
              var a = r.parentElement, o = "";
              i.forEach(function(y) {
                var f = y.getAttribute("data-marker");
                f.length !== 1 && (f = "1".concat(f.slice(-1))), o += '<li data-node-id="'.concat(y.getAttribute("data-node-id"), '" data-marker="').concat(f, '">').concat(y.innerHTML, "</li>"), y.remove();
              }), r.insertAdjacentHTML("beforeend", "<".concat(a.tagName, ' data-block="0">').concat(o, "</").concat(a.tagName, ">")), e.currentMode === "wysiwyg" ? a.outerHTML = e.lute.SpinVditorDOM(a.outerHTML) : a.outerHTML = e.lute.SpinVditorIRDOM(a.outerHTML), (0, M.ib)(e[e.currentMode].element, n);
              var p = (0, s.O9)(n.startContainer);
              p && p.querySelectorAll(".vditor-".concat(e.currentMode, "__preview[data-render='2']")).forEach(function(y) {
                we(y, e), e.currentMode === "wysiwyg" && y.previousElementSibling.setAttribute("style", "display:none");
              }), Q(e), $e(e);
            } else
              e[e.currentMode].element.focus();
          }, Kt = function(e, t, n, r) {
            var i = (0, s.lG)(t.parentElement, "LI");
            if (i) {
              e[e.currentMode].element.querySelectorAll("wbr").forEach(function(T) {
                T.remove();
              }), n.insertNode(document.createElement("wbr"));
              var a = t.parentElement, o = a.cloneNode(), p = [t];
              Array.from(n.cloneContents().children).forEach(function(T, P) {
                T.nodeType !== 3 && t && T.textContent.trim() !== "" && t.getAttribute("data-node-id") === T.getAttribute("data-node-id") && (P !== 0 && p.push(t), t = t.nextElementSibling);
              });
              var y = !1, f = "";
              a.querySelectorAll("li").forEach(function(T) {
                y && (f += T.outerHTML, !T.nextElementSibling && !T.previousElementSibling ? T.parentElement.remove() : T.remove()), T.isSameNode(p[p.length - 1]) && (y = !0);
              }), p.reverse().forEach(function(T) {
                i.insertAdjacentElement("afterend", T);
              }), f && (o.innerHTML = f, p[0].insertAdjacentElement("beforeend", o)), e.currentMode === "wysiwyg" ? r.outerHTML = e.lute.SpinVditorDOM(r.outerHTML) : r.outerHTML = e.lute.SpinVditorIRDOM(r.outerHTML), (0, M.ib)(e[e.currentMode].element, n);
              var S = (0, s.O9)(n.startContainer);
              S && S.querySelectorAll(".vditor-".concat(e.currentMode, "__preview[data-render='2']")).forEach(function(T) {
                we(T, e), e.currentMode === "wysiwyg" && T.previousElementSibling.setAttribute("style", "display:none");
              }), Q(e), $e(e);
            } else
              e[e.currentMode].element.focus();
          }, _t = function(e, t) {
            for (var n = getSelection().getRangeAt(0).startContainer.parentElement, r = e.rows[0].cells.length, i = e.rows.length, a = 0, o = 0; o < i; o++)
              for (var p = 0; p < r; p++)
                if (e.rows[o].cells[p].isSameNode(n)) {
                  a = p;
                  break;
                }
            for (var y = 0; y < i; y++)
              e.rows[y].cells[a].setAttribute("align", t);
          }, qt = function(e) {
            var t = e.trimRight().split(`
`).pop();
            return t === "" ? !1 : (t.replace(/ |-/g, "") === "" || t.replace(/ |_/g, "") === "" || t.replace(/ |\*/g, "") === "") && t.replace(/ /g, "").length > 2 ? !(t.indexOf("-") > -1 && t.trimLeft().indexOf(" ") === -1 && e.trimRight().split(`
`).length > 1 || t.indexOf("    ") === 0 || t.indexOf("	") === 0) : !1;
          }, zt = function(e) {
            var t = e.trimRight().split(`
`);
            return e = t.pop(), e.indexOf("    ") === 0 || e.indexOf("	") === 0 || (e = e.trimLeft(), e === "" || t.length === 0) ? !1 : e.replace(/-/g, "") === "" || e.replace(/=/g, "") === "";
          }, Q = function(e, t) {
            t === void 0 && (t = {
              enableAddUndoStack: !0,
              enableHint: !1,
              enableInput: !0
            }), e.currentMode === "wysiwyg" ? ce(e, t) : e.currentMode === "ir" ? We(e, t) : e.currentMode === "sv" && ve(e, t);
          }, Sr = function(e) {
            return e.textContent.split(E.g.ZWSP).join("").trim() !== "" ? !1 : !e.querySelector([
              "audio",
              "canvas",
              "embed",
              "hr",
              "iframe",
              "img",
              "object",
              "ol",
              "pre",
              "svg",
              "table",
              "ul",
              "video",
              "input:not([type='checkbox'])"
            ].join(", "));
          }, Sn = function(e) {
            var t = e.parentElement, n = t.parentElement, r = document.createElement("p");
            r.setAttribute("data-block", "0"), r.innerHTML = "<wbr>";
            var i;
            if (e.nextElementSibling) {
              for (i = t.cloneNode(!1); e.nextElementSibling; )
                i.appendChild(e.nextElementSibling);
              n.insertBefore(i, t.nextSibling);
            }
            return e.remove(), t.childElementCount === 0 ? n.replaceChild(r, t) : n.insertBefore(r, i || t.nextSibling), r;
          }, Cn = function(e, t, n, r) {
            var i = e.startContainer, a = (0, s.lG)(i, "LI");
            if (a) {
              if (!(0, l.yl)(r) && !r.altKey && r.key === "Enter" && // fix li 中有多个 P 时，在第一个 P 中换行会在下方生成新的 li
              !r.shiftKey && n && a.contains(n) && n.nextElementSibling)
                return a && !a.textContent.endsWith(`
`) && a.insertAdjacentText("beforeend", `
`), e.insertNode(document.createTextNode(`

`)), e.collapse(!1), Q(t), r.preventDefault(), !0;
              if (!(0, l.yl)(r) && !r.shiftKey && !r.altKey && r.key === "Enter" && e.collapsed && !a.nextElementSibling && a.parentElement.parentElement.tagName === "LI" && Sr(a)) {
                var o = Sn(a);
                return (0, M.ib)(o, e), Q(t), r.preventDefault(), !0;
              }
              if (!(0, l.yl)(r) && !r.shiftKey && !r.altKey && r.key === "Backspace" && a.textContent.trim().replace(E.g.ZWSP, "") === "" && e.toString() === "") {
                var o = Sn(a);
                return (0, M.ib)(o, e), Q(t), r.preventDefault(), !0;
              }
              if (!(0, l.yl)(r) && !r.shiftKey && !r.altKey && r.key === "Backspace" && !a.previousElementSibling && e.toString() === "" && (0, M.im)(a, t[t.currentMode].element, e).start === 0)
                return a.nextElementSibling ? (a.parentElement.insertAdjacentHTML("beforebegin", '<p data-block="0"><wbr>'.concat(a.innerHTML, "</p>")), a.remove()) : a.parentElement.outerHTML = '<p data-block="0"><wbr>'.concat(a.innerHTML, "</p>"), (0, M.ib)(t[t.currentMode].element, e), Q(t), r.preventDefault(), !0;
              if (!(0, l.yl)(r) && !r.altKey && r.key === "Tab") {
                var p = !1;
                if ((e.startOffset === 0 && (i.nodeType === 3 && !i.previousSibling || i.nodeType !== 3 && i.nodeName === "LI") || a.classList.contains("vditor-task") && e.startOffset === 1 && i.previousSibling.nodeType !== 3 && i.previousSibling.tagName === "INPUT") && (p = !0), p || e.toString() !== "")
                  return r.shiftKey ? Kt(t, a, e, a.parentElement) : En(t, a, e), r.preventDefault(), !0;
              }
            }
            return !1;
          }, Gt = function(e, t, n) {
            if (e.options.tab && n.key === "Tab")
              return n.shiftKey || (t.toString() === "" ? (t.insertNode(document.createTextNode(e.options.tab)), t.collapse(!1)) : (t.extractContents(), t.insertNode(document.createTextNode(e.options.tab)), t.collapse(!1))), (0, M.Hc)(t), Q(e), n.preventDefault(), !0;
          }, _n = function(e, t, n, r) {
            if (n) {
              if (!(0, l.yl)(e) && !e.altKey && e.key === "Enter") {
                var i = String.raw(In || (In = wr(["", ""], ["", ""])), n.textContent).replace(/\\\|/g, "").trim(), a = i.split("|");
                if (i.startsWith("|") && i.endsWith("|") && a.length > 3) {
                  var o = a.map(function() {
                    return "---";
                  }).join("|");
                  return o = n.textContent + `
` + o.substring(3, o.length - 3) + `
|<wbr>`, n.outerHTML = t.lute.SpinVditorDOM(o), (0, M.ib)(t[t.currentMode].element, r), Q(t), be(t), e.preventDefault(), !0;
                }
                if (qt(n.innerHTML) && n.previousElementSibling) {
                  var p = "", y = n.innerHTML.trimRight().split(`
`);
                  return y.length > 1 && (y.pop(), p = '<p data-block="0">'.concat(y.join(`
`), "</p>")), n.insertAdjacentHTML("afterend", "".concat(p, `<hr data-block="0"><p data-block="0"><wbr>
</p>`)), n.remove(), (0, M.ib)(t[t.currentMode].element, r), Q(t), be(t), e.preventDefault(), !0;
                }
                if (zt(n.innerHTML))
                  return t.currentMode === "wysiwyg" ? n.outerHTML = t.lute.SpinVditorDOM(n.innerHTML + `<p data-block="0"><wbr>
</p>`) : n.outerHTML = t.lute.SpinVditorIRDOM(n.innerHTML + `<p data-block="0"><wbr>
</p>`), (0, M.ib)(t[t.currentMode].element, r), Q(t), be(t), e.preventDefault(), !0;
              }
              if (r.collapsed && n.previousElementSibling && e.key === "Backspace" && !(0, l.yl)(e) && !e.altKey && !e.shiftKey && n.textContent.trimRight().split(`
`).length > 1 && (0, M.im)(n, t[t.currentMode].element, r).start === 0) {
                var f = (0, s.DX)(n.previousElementSibling);
                return f.textContent.endsWith(`
`) || (f.textContent = f.textContent + `
`), f.parentElement.insertAdjacentHTML("beforeend", "<wbr>".concat(n.innerHTML)), n.remove(), (0, M.ib)(t[t.currentMode].element, r), !1;
              }
              return !1;
            }
          }, Ln = function(e, t, n) {
            for (var r = "", i = 0; i < n.parentElement.childElementCount; i++)
              r += '<td align="'.concat(n.parentElement.children[i].getAttribute("align"), '"> </td>');
            n.tagName === "TH" ? n.parentElement.parentElement.insertAdjacentHTML("afterend", "<tbody><tr>".concat(r, "</tr></tbody>")) : n.parentElement.insertAdjacentHTML("afterend", "<tr>".concat(r, "</tr>")), Q(e);
          }, kn = function(e, t, n) {
            for (var r = "", i = 0; i < n.parentElement.childElementCount; i++)
              n.tagName === "TH" ? r += '<th align="'.concat(n.parentElement.children[i].getAttribute("align"), '"> </th>') : r += '<td align="'.concat(n.parentElement.children[i].getAttribute("align"), '"> </td>');
            if (n.tagName === "TH") {
              n.parentElement.parentElement.insertAdjacentHTML("beforebegin", "<thead><tr>".concat(r, "</tr></thead>")), t.insertNode(document.createElement("wbr"));
              var a = n.parentElement.innerHTML.replace(/<th>/g, "<td>").replace(/<\/th>/g, "</td>");
              n.parentElement.parentElement.nextElementSibling.insertAdjacentHTML("afterbegin", a), n.parentElement.parentElement.remove(), (0, M.ib)(e.ir.element, t);
            } else
              n.parentElement.insertAdjacentHTML("beforebegin", "<tr>".concat(r, "</tr>"));
            Q(e);
          }, Lt = function(e, t, n, r) {
            r === void 0 && (r = "afterend");
            for (var i = 0, a = n.previousElementSibling; a; )
              i++, a = a.previousElementSibling;
            for (var o = 0; o < t.rows.length; o++)
              o === 0 ? t.rows[o].cells[i].insertAdjacentHTML(r, "<th> </th>") : t.rows[o].cells[i].insertAdjacentHTML(r, "<td> </td>");
            Q(e);
          }, Mn = function(e, t, n) {
            if (n.tagName === "TD") {
              var r = n.parentElement.parentElement;
              n.parentElement.previousElementSibling ? t.selectNodeContents(n.parentElement.previousElementSibling.lastElementChild) : t.selectNodeContents(r.previousElementSibling.lastElementChild.lastElementChild), r.childElementCount === 1 ? r.remove() : n.parentElement.remove(), t.collapse(!1), (0, M.Hc)(t), Q(e);
            }
          }, Tn = function(e, t, n, r) {
            for (var i = 0, a = r.previousElementSibling; a; )
              i++, a = a.previousElementSibling;
            (r.previousElementSibling || r.nextElementSibling) && (t.selectNodeContents(r.previousElementSibling || r.nextElementSibling), t.collapse(!0));
            for (var o = 0; o < n.rows.length; o++) {
              var p = n.rows[o].cells;
              if (p.length === 1) {
                n.remove(), $e(e);
                break;
              }
              p[i].remove();
            }
            (0, M.Hc)(t), Q(e);
          }, An = function(e, t, n) {
            var r = n.startContainer, i = (0, s.lG)(r, "TD") || (0, s.lG)(r, "TH");
            if (i) {
              if (!(0, l.yl)(t) && !t.altKey && t.key === "Enter") {
                (!i.lastElementChild || i.lastElementChild && (!i.lastElementChild.isSameNode(i.lastChild) || i.lastElementChild.tagName !== "BR")) && i.insertAdjacentHTML("beforeend", "<br>");
                var a = document.createElement("br");
                return n.insertNode(a), n.setStartAfter(a), Q(e), be(e), t.preventDefault(), !0;
              }
              if (t.key === "Tab") {
                if (t.shiftKey)
                  return vn(i, n), t.preventDefault(), !0;
                var o = i.nextElementSibling;
                return o || (i.parentElement.nextElementSibling ? o = i.parentElement.nextElementSibling.firstElementChild : i.parentElement.parentElement.tagName === "THEAD" && i.parentElement.parentElement.nextElementSibling ? o = i.parentElement.parentElement.nextElementSibling.firstElementChild.firstElementChild : o = null), o && (n.selectNodeContents(o), (0, M.Hc)(n)), t.preventDefault(), !0;
              }
              var p = i.parentElement.parentElement.parentElement;
              if (t.key === "ArrowUp") {
                if (t.preventDefault(), i.tagName === "TH")
                  return p.previousElementSibling ? (n.selectNodeContents(p.previousElementSibling), n.collapse(!1), (0, M.Hc)(n)) : ut(e, "beforebegin"), !0;
                for (var y = 0, f = i.parentElement; y < f.cells.length && !f.cells[y].isSameNode(i); y++)
                  ;
                var S = f.previousElementSibling;
                return S || (S = f.parentElement.previousElementSibling.firstChild), n.selectNodeContents(S.cells[y]), n.collapse(!1), (0, M.Hc)(n), !0;
              }
              if (t.key === "ArrowDown") {
                t.preventDefault();
                var f = i.parentElement;
                if (!f.nextElementSibling && i.tagName === "TD")
                  return p.nextElementSibling ? (n.selectNodeContents(p.nextElementSibling), n.collapse(!0), (0, M.Hc)(n)) : ut(e, "afterend"), !0;
                for (var y = 0; y < f.cells.length && !f.cells[y].isSameNode(i); y++)
                  ;
                var o = f.nextElementSibling;
                return o || (o = f.parentElement.nextElementSibling.firstChild), n.selectNodeContents(o.cells[y]), n.collapse(!0), (0, M.Hc)(n), !0;
              }
              if (e.currentMode === "wysiwyg" && !(0, l.yl)(t) && t.key === "Enter" && !t.shiftKey && t.altKey) {
                var T = e.wysiwyg.popover.querySelector(".vditor-input");
                return T.focus(), T.select(), t.preventDefault(), !0;
              }
              if (!(0, l.yl)(t) && !t.shiftKey && !t.altKey && t.key === "Backspace" && n.startOffset === 0 && n.toString() === "") {
                var P = vn(i, n, !1);
                return !P && p && (p.textContent.trim() === "" ? (p.outerHTML = `<p data-block="0"><wbr>
</p>`, (0, M.ib)(e[e.currentMode].element, n)) : (n.setStartBefore(p), n.collapse(!0)), Q(e)), t.preventDefault(), !0;
              }
              if (I("⇧⌘F", t))
                return kn(e, n, i), t.preventDefault(), !0;
              if (I("⌘=", t))
                return Ln(e, n, i), t.preventDefault(), !0;
              if (I("⇧⌘G", t))
                return Lt(e, p, i, "beforebegin"), t.preventDefault(), !0;
              if (I("⇧⌘=", t))
                return Lt(e, p, i), t.preventDefault(), !0;
              if (I("⌘-", t))
                return Mn(e, n, i), t.preventDefault(), !0;
              if (I("⇧⌘-", t))
                return Tn(e, n, p, i), t.preventDefault(), !0;
              if (I("⇧⌘L", t)) {
                if (e.currentMode === "ir")
                  return _t(p, "left"), Q(e), t.preventDefault(), !0;
                var N = e.wysiwyg.popover.querySelector('[data-type="left"]');
                if (N)
                  return N.click(), t.preventDefault(), !0;
              }
              if (I("⇧⌘C", t)) {
                if (e.currentMode === "ir")
                  return _t(p, "center"), Q(e), t.preventDefault(), !0;
                var N = e.wysiwyg.popover.querySelector('[data-type="center"]');
                if (N)
                  return N.click(), t.preventDefault(), !0;
              }
              if (I("⇧⌘R", t)) {
                if (e.currentMode === "ir")
                  return _t(p, "right"), Q(e), t.preventDefault(), !0;
                var N = e.wysiwyg.popover.querySelector('[data-type="right"]');
                if (N)
                  return N.click(), t.preventDefault(), !0;
              }
            }
            return !1;
          }, xn = function(e, t, n, r) {
            if (n.tagName === "PRE" && I("⌘A", t))
              return r.selectNodeContents(n.firstElementChild), t.preventDefault(), !0;
            if (e.options.tab && t.key === "Tab" && !t.shiftKey && r.toString() === "")
              return r.insertNode(document.createTextNode(e.options.tab)), r.collapse(!1), Q(e), t.preventDefault(), !0;
            if (t.key === "Backspace" && !(0, l.yl)(t) && !t.shiftKey && !t.altKey) {
              var i = (0, M.im)(n, e[e.currentMode].element, r);
              if ((i.start === 0 || i.start === 1 && n.innerText === `
`) && r.toString() === "")
                return n.parentElement.outerHTML = '<p data-block="0"><wbr>'.concat(n.firstElementChild.innerHTML, "</p>"), (0, M.ib)(e[e.currentMode].element, r), Q(e), t.preventDefault(), !0;
            }
            return !(0, l.yl)(t) && !t.altKey && t.key === "Enter" ? (n.firstElementChild.textContent.endsWith(`
`) || n.firstElementChild.insertAdjacentText("beforeend", `
`), r.extractContents(), r.insertNode(document.createTextNode(`
`)), r.collapse(!1), (0, M.Hc)(r), (0, l.vU)() || (e.currentMode === "wysiwyg" ? St(e, r) : Ke(e, r)), be(e), t.preventDefault(), !0) : !1;
          }, Dn = function(e, t, n, r) {
            var i, a = t.startContainer, o = (0, s.lG)(a, "BLOCKQUOTE");
            if (o && t.toString() === "") {
              if (r && n.key === "Enter" && !(0, l.yl)(n) && !n.shiftKey && !n.altKey && r.parentElement.isSameNode(o) && (0, s.lG)(o.parentElement, "LI") && (t.collapsed || !t.cloneContents().firstElementChild) && r.innerHTML.replace(E.g.ZWSP, "") !== `
` && r.innerHTML.replace(E.g.ZWSP, "") !== "") {
                var p = t.cloneRange();
                p.setEnd(r, r.childNodes.length);
                var y = document.createElement("p");
                return y.setAttribute("data-block", "0"), y.appendChild(p.extractContents()), r.insertAdjacentElement("afterend", y), t.setStart(y, 0), t.collapse(!0), (0, M.Hc)(t), Q(e), n.preventDefault(), !0;
              }
              if (n.key === "Backspace" && !(0, l.yl)(n) && !n.shiftKey && !n.altKey && (0, M.im)(o, e[e.currentMode].element, t).start === 0)
                return t.insertNode(document.createElement("wbr")), o.outerHTML = o.innerHTML, (0, M.ib)(e[e.currentMode].element, t), Q(e), n.preventDefault(), !0;
              if (r && n.key === "Enter" && !(0, l.yl)(n) && !n.shiftKey && !n.altKey && r.parentElement.tagName === "BLOCKQUOTE") {
                var f = !1;
                if (r.innerHTML.replace(E.g.ZWSP, "") === `
` || r.innerHTML.replace(E.g.ZWSP, "") === "" ? (f = !0, r.remove()) : r.innerHTML.endsWith(`

`) && (0, M.im)(r, e[e.currentMode].element, t).start === r.textContent.length - 1 && (r.innerHTML = r.innerHTML.substr(0, r.innerHTML.length - 2), f = !0), f)
                  return o.insertAdjacentHTML("afterend", '<p data-block="0">'.concat(E.g.ZWSP, `<wbr>
</p>`)), (0, M.ib)(e[e.currentMode].element, t), Q(e), n.preventDefault(), !0;
              }
              var S = (0, s.F9)(a);
              if (e.currentMode === "wysiwyg" && S && I("⇧⌘;", n))
                return t.insertNode(document.createElement("wbr")), S.outerHTML = '<blockquote data-block="0">'.concat(S.outerHTML, "</blockquote>"), (0, M.ib)(e.wysiwyg.element, t), ce(e), n.preventDefault(), !0;
              var T = o.parentElement.tagName === "LI" ? o.parentElement : null, P = !o.nextElementSibling && ((i = T == null ? void 0 : T.nextElementSibling) === null || i === void 0 ? void 0 : i.tagName) === "LI" ? T : o;
              if (ft(e, n, t, o, P))
                return !0;
              if (n.key === "ArrowUp" && T && !o.previousElementSibling)
                return !1;
              if (et(e, n, t, o, o))
                return !0;
            }
            return !1;
          }, Hn = function(e, t, n) {
            var r = t.startContainer, i = (0, s.lG)(r, "LI");
            if (i && i.classList.contains("vditor-task")) {
              if (I("⇧⌘J", n)) {
                var a = i.firstElementChild;
                return a.checked ? a.removeAttribute("checked") : a.setAttribute("checked", "checked"), Q(e), n.preventDefault(), !0;
              }
              if (n.key === "Backspace" && !(0, l.yl)(n) && !n.shiftKey && !n.altKey && t.toString() === "" && t.startOffset === 1 && (r.nodeType === 3 && r.previousSibling && r.previousSibling.tagName === "INPUT" || r.nodeType !== 3)) {
                var o = i.previousElementSibling;
                if (i.querySelector("input").remove(), o) {
                  var p = (0, s.DX)(o);
                  p.parentElement.insertAdjacentHTML("beforeend", "<wbr>" + i.innerHTML.trim()), i.remove();
                } else
                  i.parentElement.insertAdjacentHTML("beforebegin", '<p data-block="0"><wbr>'.concat(i.innerHTML.trim() || `
`, "</p>")), i.nextElementSibling ? i.remove() : i.parentElement.remove();
                return (0, M.ib)(e[e.currentMode].element, t), Q(e), n.preventDefault(), !0;
              }
              if (n.key === "Enter" && !(0, l.yl)(n) && !n.shiftKey && !n.altKey) {
                if (i.textContent.trim() === "")
                  if ((0, s.fb)(i.parentElement, "vditor-task")) {
                    var y = (0, s.O9)(r);
                    y && Kt(e, i, t, y);
                  } else if (i.nextElementSibling) {
                    var f = "", S = "", T = !1;
                    Array.from(i.parentElement.children).forEach(function(U) {
                      i.isSameNode(U) ? T = !0 : T ? f += U.outerHTML : S += U.outerHTML;
                    });
                    var P = i.parentElement.tagName, N = i.parentElement.tagName === "OL" ? "" : ' data-marker="'.concat(i.parentElement.getAttribute("data-marker"), '"'), O = "";
                    S && (O = i.parentElement.tagName === "UL" ? "" : ' start="1"', S = "<".concat(P, ' data-tight="true"').concat(N, ' data-block="0">').concat(S, "</").concat(P, ">")), i.parentElement.outerHTML = "".concat(S, `<p data-block="0"><wbr>
</p><`).concat(P, `
 data-tight="true"`).concat(N, ' data-block="0"').concat(O, ">").concat(f, "</").concat(P, ">");
                  } else
                    i.parentElement.insertAdjacentHTML("afterend", `<p data-block="0"><wbr>
</p>`), i.parentElement.querySelectorAll("li").length === 1 ? i.parentElement.remove() : i.remove();
                else
                  r.nodeType !== 3 && t.startOffset === 0 && r.firstChild.tagName === "INPUT" ? t.setStart(r.childNodes[1], 1) : (t.setEndAfter(i.lastChild), i.insertAdjacentHTML("afterend", '<li class="vditor-task" data-marker="'.concat(i.getAttribute("data-marker"), '"><input type="checkbox"> <wbr></li>')), document.querySelector("wbr").after(t.extractContents()));
                return (0, M.ib)(e[e.currentMode].element, t), Q(e), be(e), n.preventDefault(), !0;
              }
            }
            return !1;
          }, On = function(e, t, n, r) {
            if (t.startContainer.nodeType !== 3) {
              var i = t.startContainer.children[t.startOffset];
              if (i && i.tagName === "HR")
                return t.selectNodeContents(i.previousElementSibling), t.collapse(!1), n.preventDefault(), !0;
            }
            if (r) {
              var a = r.previousElementSibling;
              if (a && (0, M.im)(r, e[e.currentMode].element, t).start === 0 && ((0, l.vU)() && a.tagName === "HR" || a.tagName === "TABLE")) {
                if (a.tagName === "TABLE") {
                  var o = a.lastElementChild.lastElementChild.lastElementChild;
                  o.innerHTML = o.innerHTML.trimLeft() + "<wbr>" + r.textContent.trim(), r.remove();
                } else
                  a.remove();
                return (0, M.ib)(e[e.currentMode].element, t), Q(e), n.preventDefault(), !0;
              }
            }
            return !1;
          }, Nn = function(e) {
            (0, l.vU)() && e.startContainer.nodeType !== 3 && e.startContainer.tagName === "HR" && e.setStartBefore(e.startContainer);
          }, Rn = function(e, t, n) {
            var r, i;
            if (!(0, l.vU)())
              return !1;
            if (e.key === "ArrowUp" && t && ((r = t.previousElementSibling) === null || r === void 0 ? void 0 : r.tagName) === "TABLE") {
              var a = t.previousElementSibling;
              return n.selectNodeContents(a.rows[a.rows.length - 1].lastElementChild), n.collapse(!1), e.preventDefault(), !0;
            }
            return e.key === "ArrowDown" && t && ((i = t.nextElementSibling) === null || i === void 0 ? void 0 : i.tagName) === "TABLE" ? (n.selectNodeContents(t.nextElementSibling.rows[0].cells[0]), n.collapse(!0), e.preventDefault(), !0) : !1;
          }, kt = function(e, t, n) {
            return mn(void 0, void 0, void 0, function() {
              var r, i, a, o, p, y, f, S, T, P, N, O, U, R, j, R, Z;
              return gn(this, function(X) {
                switch (X.label) {
                  case 0:
                    return e[e.currentMode].element.getAttribute("contenteditable") !== "true" ? [
                      2
                      /*return*/
                    ] : (t.stopPropagation(), t.preventDefault(), "clipboardData" in t ? (r = t.clipboardData.getData("text/html"), i = t.clipboardData.getData("text/plain"), a = t.clipboardData.files) : (r = t.dataTransfer.getData("text/html"), i = t.dataTransfer.getData("text/plain"), t.dataTransfer.types.includes("Files") && (a = t.dataTransfer.items)), o = {}, p = function(V, ee) {
                      if (!ee)
                        return ["", Lute.WalkContinue];
                      var se = V.__internal_object__.Parent;
                      if (se.Type === 33 && se.LinkType === 3)
                        return ["", Lute.WalkContinue];
                      if (e.options.upload.renderLinkDest)
                        return e.options.upload.renderLinkDest(e, V, ee);
                      var Ee = V.TokensStr();
                      if (V.__internal_object__.Parent.Type === 34 && Ee && Ee.indexOf("file://") === -1 && e.options.upload.linkToImgUrl) {
                        var ue = new XMLHttpRequest();
                        ue.open("POST", e.options.upload.linkToImgUrl), e.options.upload.token && ue.setRequestHeader("X-Upload-Token", e.options.upload.token), e.options.upload.withCredentials && (ue.withCredentials = !0), hn(e, ue), ue.setRequestHeader("Content-Type", "application/json; charset=utf-8"), ue.onreadystatechange = function() {
                          if (ue.readyState === XMLHttpRequest.DONE) {
                            if (ue.status === 200) {
                              var De = ue.responseText;
                              e.options.upload.linkToImgFormat && (De = e.options.upload.linkToImgFormat(ue.responseText));
                              var Se = JSON.parse(De);
                              if (Se.code !== 0) {
                                e.tip.show(Se.msg);
                                return;
                              }
                              var te = Se.data.originalURL;
                              if (e.currentMode === "sv")
                                e.sv.element.querySelectorAll(".vditor-sv__marker--link").forEach(function(Le) {
                                  Le.textContent === te && (Le.textContent = Se.data.url);
                                });
                              else {
                                var Te = e[e.currentMode].element.querySelector('img[src="'.concat(te, '"]'));
                                Te.src = Se.data.url, e.currentMode === "ir" && (Te.previousElementSibling.previousElementSibling.innerHTML = Se.data.url);
                              }
                              Q(e);
                            } else
                              e.tip.show(ue.responseText);
                            e.options.upload.linkToImgCallback && e.options.upload.linkToImgCallback(ue.responseText);
                          }
                        }, ue.send(JSON.stringify({ url: Ee }));
                      }
                      return e.currentMode === "ir" ? ['<span class="vditor-ir__marker vditor-ir__marker--link">'.concat(Lute.EscapeHTMLStr(Ee), "</span>"), Lute.WalkContinue] : e.currentMode === "wysiwyg" ? ["", Lute.WalkContinue] : ['<span class="vditor-sv__marker--link">'.concat(Lute.EscapeHTMLStr(Ee), "</span>"), Lute.WalkContinue];
                    }, (r.replace(/&amp;/g, "&").replace(/<(|\/)(html|body|meta)[^>]*?>/ig, "").trim() === '<a href="'.concat(i, '">').concat(i, "</a>") || r.replace(/&amp;/g, "&").replace(/<(|\/)(html|body|meta)[^>]*?>/ig, "").trim() === '<!--StartFragment--><a href="'.concat(i, '">').concat(i, "</a><!--EndFragment-->")) && (r = ""), y = new DOMParser().parseFromString(r, "text/html"), y.body && (r = y.body.innerHTML), r = Lute.Sanitize(r), e.wysiwyg.getComments(e), f = e[e.currentMode].element.scrollHeight, S = gt(r, i, e.currentMode), T = e.currentMode === "sv" ? (0, s.a1)(t.target, "data-type", "code-block") : (0, s.lG)(t.target, "CODE"), T ? (e.currentMode === "sv" ? document.execCommand("insertHTML", !1, i.replace(/&/g, "&amp;").replace(/</g, "&lt;")) : (P = (0, M.im)(t.target, e[e.currentMode].element), T.parentElement.tagName !== "PRE" && (i += E.g.ZWSP), T.textContent = T.textContent.substring(0, P.start) + i + T.textContent.substring(P.end), (0, M.$j)(P.start + i.length, P.start + i.length, T.parentElement), !((Z = T.parentElement) === null || Z === void 0) && Z.nextElementSibling.classList.contains("vditor-".concat(e.currentMode, "__preview")) && (T.parentElement.nextElementSibling.innerHTML = T.outerHTML, we(T.parentElement.nextElementSibling, e))), [3, 10]) : [3, 1]);
                  case 1:
                    return S ? (n.pasteCode(S), [3, 10]) : [3, 2];
                  case 2:
                    return r.trim() === "" ? [3, 5] : (N = document.createElement("div"), N.innerHTML = r, e.options.upload.base64ToLink ? [3, 4] : [4, Cr(e, N, ("clipboardData" in t ? t.clipboardData : t.dataTransfer).getData("text/rtf"))]);
                  case 3:
                    X.sent(), X.label = 4;
                  case 4:
                    return N.querySelectorAll("[style]").forEach(function(V) {
                      V.removeAttribute("style");
                    }), N.querySelectorAll(".vditor-copy").forEach(function(V) {
                      V.remove();
                    }), e.currentMode === "ir" ? (o.HTML2VditorIRDOM = { renderLinkDest: p }, e.lute.SetJSRenderers({ renderers: o }), (0, M.oC)(e.lute.HTML2VditorIRDOM(N.innerHTML), e)) : e.currentMode === "wysiwyg" ? (o.HTML2VditorDOM = { renderLinkDest: p }, e.lute.SetJSRenderers({ renderers: o }), (0, M.oC)(e.lute.HTML2VditorDOM(N.innerHTML), e)) : (o.Md2VditorSVDOM = { renderLinkDest: p }, e.lute.SetJSRenderers({ renderers: o }), Wt(e, e.lute.HTML2Md(N.innerHTML).trimRight())), e.outline.render(e), [3, 10];
                  case 5:
                    return a.length > 0 ? e.options.upload.url || e.options.upload.handler ? [4, Ft(e, a)] : [3, 7] : [3, 9];
                  case 6:
                    return X.sent(), [3, 8];
                  case 7:
                    O = new FileReader(), "clipboardData" in t ? (a = t.clipboardData.files, U = a[0]) : t.dataTransfer.types.includes("Files") && (a = t.dataTransfer.items, U = a[0].getAsFile()), U && U.type.startsWith("image") && (O.readAsDataURL(U), O.onload = function() {
                      var V = "";
                      e.currentMode === "wysiwyg" ? V += '<img alt="'.concat(U.name, '" src="').concat(O.result.toString(), `">
`) : V += "![".concat(U.name, "](").concat(O.result.toString(), `)
`), document.execCommand("insertHTML", !1, V);
                    }), X.label = 8;
                  case 8:
                    return [3, 10];
                  case 9:
                    i.trim() !== "" && a.length === 0 && (R = (0, M.zh)(e), R.toString() !== "" && e.lute.IsValidLinkDest(i) && (i = "[".concat(R.toString(), "](").concat(i, ")")), e.currentMode === "ir" ? (o.Md2VditorIRDOM = { renderLinkDest: p }, e.lute.SetJSRenderers({ renderers: o }), (0, M.oC)(Lute.Sanitize(e.lute.Md2VditorIRDOM(i)), e)) : e.currentMode === "wysiwyg" ? (o.Md2VditorDOM = { renderLinkDest: p }, e.lute.SetJSRenderers({ renderers: o }), (0, M.oC)(Lute.Sanitize(e.lute.Md2VditorDOM(i)), e)) : (o.Md2VditorSVDOM = { renderLinkDest: p }, e.lute.SetJSRenderers({ renderers: o }), Wt(e, i)), e.outline.render(e)), X.label = 10;
                  case 10:
                    return e.currentMode !== "sv" && (j = (0, s.F9)((0, M.zh)(e).startContainer), j && (R = (0, M.zh)(e), e[e.currentMode].element.querySelectorAll("wbr").forEach(function(V) {
                      V.remove();
                    }), R.insertNode(document.createElement("wbr")), e.currentMode === "wysiwyg" ? j.outerHTML = e.lute.SpinVditorDOM(j.outerHTML) : j.outerHTML = e.lute.SpinVditorIRDOM(j.outerHTML), (0, M.ib)(e[e.currentMode].element, R)), e[e.currentMode].element.querySelectorAll(".vditor-".concat(e.currentMode, "__preview[data-render='2']")).forEach(function(V) {
                      we(V, e);
                    })), e.wysiwyg.triggerRemoveComment(e), Q(e), e[e.currentMode].element.scrollHeight - f > Math.min(e[e.currentMode].element.clientHeight, window.innerHeight) / 2 && be(e), [
                      2
                      /*return*/
                    ];
                }
              });
            });
          }, Cr = function(e, t, n) {
            return mn(void 0, void 0, void 0, function() {
              var r, i, a, o, p, y, f, S, T, U, P, N, O, U, j, R;
              return gn(this, function(Z) {
                switch (Z.label) {
                  case 0:
                    if (!n)
                      return [
                        2
                        /*return*/
                      ];
                    if (r = /{\\pict[\s\S]+?\\bliptag-?\d+(\\blipupi-?\d+)?({\\\*\\blipuid\s?[\da-fA-F]+)?[\s}]*?/, i = new RegExp("(?:(" + r.source + "))([\\da-fA-F\\s]+)\\}", "g"), a = n.match(i), o = [], a)
                      for (p = 0, y = a; p < y.length; p++)
                        f = y[p], S = void 0, f.includes("\\pngblip") ? S = "image/png" : f.includes("\\jpegblip") && (S = "image/jpeg"), S && o.push({
                          hex: f.replace(r, "").replace(/[^\da-fA-F]/g, ""),
                          type: S
                        });
                    for (T = [], Zt(t, function(X) {
                      if (X.tagName === "V:SHAPE")
                        return Zt(X, function(V) {
                          V.tagName === "V:IMAGEDATA" && T.push({ shape: X, img: V });
                        }), !1;
                    }), U = 0; U < T.length; U++)
                      P = document.createElement("img"), N = "data:" + o[U].type + ";base64," + btoa((o[U].hex.match(/\w{2}/g) || []).map(function(X) {
                        return String.fromCharCode(parseInt(X, 16));
                      }).join("")), P.src = N, P.title = T[U].img.getAttribute("title"), T[U].shape.parentNode.replaceChild(P, T[U].shape);
                    O = t.querySelectorAll("img"), U = 0, Z.label = 1;
                  case 1:
                    return U < O.length ? (j = O[U].src || "", j ? (R = O[U], [4, e.options.upload.base64ToLink(j)]) : [3, 3]) : [3, 4];
                  case 2:
                    R.src = Z.sent(), Z.label = 3;
                  case 3:
                    return U++, [3, 1];
                  case 4:
                    return [
                      2
                      /*return*/
                    ];
                }
              });
            });
          }, Zt = function(e, t) {
            var n = t(e);
            if (n !== !1)
              for (var r = 0; r < e.children.length; r++)
                Zt(e.children[r], t);
          }, In, Pn = function(e) {
            var t, n;
            e.hint.render(e);
            var r = (0, M.zh)(e).startContainer, i = (0, s.a1)(r, "data-type", "code-block-info");
            if (i)
              if (i.textContent.replace(E.g.ZWSP, "") === "" && e.hint.recentLanguage) {
                i.textContent = E.g.ZWSP + e.hint.recentLanguage;
                var a = (0, M.zh)(e);
                a.selectNodeContents(i);
              } else {
                var o = [], p = i.textContent.substring(0, (0, M.im)(i, e.ir.element).start).replace(E.g.ZWSP, "");
                (e.options.preview.hljs.langs || E.g.ALIAS_CODE_LANGUAGES.concat(((n = (t = window.hljs) === null || t === void 0 ? void 0 : t.listLanguages()) !== null && n !== void 0 ? n : []).sort())).forEach(function(y) {
                  y.indexOf(p.toLowerCase()) > -1 && o.push({
                    html: y,
                    value: y
                  });
                }), e.hint.genHTML(o, p, e);
              }
          }, We = function(e, t) {
            t === void 0 && (t = {
              enableAddUndoStack: !0,
              enableHint: !1,
              enableInput: !0
            }), (0, h.W)(e.ir.element, "ir", e.options.preview.markdown.imageCaption), t.enableHint && Pn(e), clearTimeout(e.ir.processTimeoutId), e.ir.processTimeoutId = window.setTimeout(function() {
              if (!e.ir.composingLock) {
                var n = H(e);
                typeof e.options.input == "function" && t.enableInput && e.options.input(n), e.options.counter.enable && e.counter.render(e, n), e.options.cache.enable && (0, l.pK)() && (localStorage.setItem(e.options.cache.id, n), e.options.cache.after && e.options.cache.after(n)), e.devtools && e.devtools.renderEchart(e), t.enableAddUndoStack && e.undo.addToUndoStack(e);
              }
            }, e.options.undoDelay);
          }, dt = function(e, t) {
            var n = (0, M.zh)(e), r = (0, s.F9)(n.startContainer) || n.startContainer;
            if (r) {
              var i = r.querySelector(".vditor-ir__marker--heading");
              i ? i.innerHTML = t : (r.insertAdjacentText("afterbegin", t), n.selectNodeContents(r), n.collapse(!1)), Ke(e, n.cloneRange()), ot(e);
            }
          }, Mt = function(e, t, n) {
            var r = (0, s.a1)(e.startContainer, "data-type", n);
            if (r) {
              var i = !e.collapsed;
              if (r.firstElementChild.remove(), r.lastElementChild.remove(), i) {
                var a = e.cloneRange();
                a.collapse(!1), a.insertNode(document.createElement("wbr"));
              }
              e.insertNode(document.createElement("wbr"));
              var o = document.createElement("div");
              if (o.innerHTML = t.lute.SpinVditorIRDOM(r.outerHTML), r.outerHTML = o.firstElementChild.innerHTML.trim(), i) {
                (0, M.ib)(t.ir.element, e);
                var p = t.ir.element.querySelector("wbr");
                e.setEndBefore(p), p.remove(), (0, M.Hc)(e);
              }
            }
          }, _r = function(e, t, n, r) {
            var i = (0, M.zh)(e), a = t.getAttribute("data-type"), o = i.startContainer;
            o.nodeType === 3 && (o = o.parentElement);
            var p = !0;
            if (t.classList.contains("vditor-menu--current"))
              if (a === "quote") {
                var y = (0, s.lG)(o, "BLOCKQUOTE");
                y && (i.insertNode(document.createElement("wbr")), y.outerHTML = y.innerHTML.trim() === "" ? '<p data-block="0">'.concat(y.innerHTML, "</p>") : y.innerHTML);
              } else if (a === "link") {
                var f = (0, s.a1)(i.startContainer, "data-type", "a");
                if (f) {
                  var S = (0, s.fb)(i.startContainer, "vditor-ir__link");
                  S ? (i.insertNode(document.createElement("wbr")), f.outerHTML = S.innerHTML) : f.outerHTML = f.querySelector(".vditor-ir__link").innerHTML + "<wbr>";
                }
              } else
                a === "italic" ? Mt(i, e, "em") : a === "bold" ? Mt(i, e, "strong") : a === "strike" ? Mt(i, e, "s") : a === "inline-code" ? Mt(i, e, "code") : (a === "check" || a === "list" || a === "ordered-list") && (Ct(e, i, a), p = !1, t.classList.remove("vditor-menu--current"));
            else {
              e.ir.element.childNodes.length === 0 && (e.ir.element.innerHTML = '<p data-block="0"><wbr></p>', (0, M.ib)(e.ir.element, i));
              var T = (0, s.F9)(i.startContainer);
              if (a === "line") {
                if (T) {
                  var P = `<hr data-block="0"><p data-block="0"><wbr>
</p>`;
                  T.innerHTML.trim() === "" ? T.outerHTML = P : T.insertAdjacentHTML("afterend", P);
                }
              } else if (a === "quote")
                T && (i.insertNode(document.createElement("wbr")), T.outerHTML = '<blockquote data-block="0">'.concat(T.outerHTML, "</blockquote>"), p = !1, t.classList.add("vditor-menu--current"));
              else if (a === "link") {
                var N = void 0;
                i.toString() === "" ? N = "".concat(n, "<wbr>").concat(r) : N = "".concat(n).concat(i.toString()).concat(r.replace(")", "<wbr>)")), document.execCommand("insertHTML", !1, N), p = !1, t.classList.add("vditor-menu--current");
              } else if (a === "italic" || a === "bold" || a === "strike" || a === "inline-code" || a === "code" || a === "table") {
                var N = void 0, O = !1;
                i.toString() === "" ? N = "".concat(n, "<wbr>").concat(r) : (a === "code" ? N = "".concat(n, `
`).concat(i.toString(), "<wbr>").concat(r) : a === "table" ? N = "".concat(n).concat(i.toString(), "<wbr>").concat(r) : (N = "".concat(n, "<wbr>").concat(i.toString(), "<wbr>").concat(r), O = !0), i.deleteContents()), (a === "table" || a === "code") && (N = `
` + N + `

`);
                var U = document.createElement("span");
                if (U.innerHTML = N, i.insertNode(U), Ke(e, i), O) {
                  var j = e.ir.element.querySelector("wbr");
                  i.setEndBefore(j), j.remove(), (0, M.Hc)(i);
                }
                a === "table" && (i.selectNodeContents(getSelection().getRangeAt(0).startContainer.parentElement), (0, M.Hc)(i));
              } else
                (a === "check" || a === "list" || a === "ordered-list") && (Ct(e, i, a, !1), p = !1, g(e.toolbar.elements, ["check", "list", "ordered-list"]), t.classList.add("vditor-menu--current"));
            }
            (0, M.ib)(e.ir.element, i), We(e), p && ot(e);
          }, Lr = function(e, t, n, r) {
            function i(a) {
              return a instanceof n ? a : new n(function(o) {
                o(a);
              });
            }
            return new (n || (n = Promise))(function(a, o) {
              function p(S) {
                try {
                  f(r.next(S));
                } catch (T) {
                  o(T);
                }
              }
              function y(S) {
                try {
                  f(r.throw(S));
                } catch (T) {
                  o(T);
                }
              }
              function f(S) {
                S.done ? a(S.value) : i(S.value).then(p, y);
              }
              f((r = r.apply(e, t || [])).next());
            });
          }, kr = function(e, t) {
            var n = { label: 0, sent: function() {
              if (a[0] & 1)
                throw a[1];
              return a[1];
            }, trys: [], ops: [] }, r, i, a, o;
            return o = { next: p(0), throw: p(1), return: p(2) }, typeof Symbol == "function" && (o[Symbol.iterator] = function() {
              return this;
            }), o;
            function p(f) {
              return function(S) {
                return y([f, S]);
              };
            }
            function y(f) {
              if (r)
                throw new TypeError("Generator is already executing.");
              for (; o && (o = 0, f[0] && (n = 0)), n; )
                try {
                  if (r = 1, i && (a = f[0] & 2 ? i.return : f[0] ? i.throw || ((a = i.return) && a.call(i), 0) : i.next) && !(a = a.call(i, f[1])).done)
                    return a;
                  switch (i = 0, a && (f = [f[0] & 2, a.value]), f[0]) {
                    case 0:
                    case 1:
                      a = f;
                      break;
                    case 4:
                      return n.label++, { value: f[1], done: !1 };
                    case 5:
                      n.label++, i = f[1], f = [0];
                      continue;
                    case 7:
                      f = n.ops.pop(), n.trys.pop();
                      continue;
                    default:
                      if (a = n.trys, !(a = a.length > 0 && a[a.length - 1]) && (f[0] === 6 || f[0] === 2)) {
                        n = 0;
                        continue;
                      }
                      if (f[0] === 3 && (!a || f[1] > a[0] && f[1] < a[3])) {
                        n.label = f[1];
                        break;
                      }
                      if (f[0] === 6 && n.label < a[1]) {
                        n.label = a[1], a = f;
                        break;
                      }
                      if (a && n.label < a[2]) {
                        n.label = a[2], n.ops.push(f);
                        break;
                      }
                      a[2] && n.ops.pop(), n.trys.pop();
                      continue;
                  }
                  f = t.call(e, n);
                } catch (S) {
                  f = [6, S], i = 0;
                } finally {
                  r = a = 0;
                }
              if (f[0] & 5)
                throw f[1];
              return { value: f[0] ? f[1] : void 0, done: !0 };
            }
          }, Mr = (
            /** @class */
            function() {
              function e(t) {
                var n = this;
                this.splitChar = "", this.lastIndex = -1, this.fillEmoji = function(r, i) {
                  n.element.style.display = "none";
                  var a = decodeURIComponent(r.getAttribute("data-value")), o = window.getSelection().getRangeAt(0);
                  if (i.currentMode === "ir") {
                    var p = (0, s.a1)(o.startContainer, "data-type", "code-block-info");
                    if (p) {
                      p.textContent = E.g.ZWSP + a.trimRight(), o.selectNodeContents(p), o.collapse(!1), We(i), p.parentElement.querySelectorAll("code").forEach(function(T) {
                        T.className = "language-" + a.trimRight();
                      }), we(p.parentElement.querySelector(".vditor-ir__preview"), i), n.recentLanguage = a.trimRight();
                      return;
                    }
                  }
                  if (i.currentMode === "wysiwyg" && o.startContainer.nodeType !== 3) {
                    var y = o.startContainer, f = void 0;
                    if (y.classList.contains("vditor-input") ? f = y : f = y.firstElementChild, f && f.classList.contains("vditor-input")) {
                      f.value = a.trimRight(), o.selectNodeContents(f), o.collapse(!1), f.dispatchEvent(new CustomEvent("input", { detail: 1 })), n.recentLanguage = a.trimRight();
                      return;
                    }
                  }
                  if (o.setStart(o.startContainer, n.lastIndex), o.deleteContents(), i.options.hint.parse ? i.currentMode === "sv" ? (0, M.oC)(i.lute.SpinVditorSVDOM(a), i) : i.currentMode === "wysiwyg" ? (0, M.oC)(i.lute.SpinVditorDOM(a), i) : (0, M.oC)(i.lute.SpinVditorIRDOM(a), i) : (0, M.oC)(a, i), n.splitChar === ":" && a.indexOf(":") > -1 && i.currentMode !== "sv" && o.insertNode(document.createTextNode(" ")), o.collapse(!1), (0, M.Hc)(o), i.currentMode === "wysiwyg") {
                    var S = (0, s.fb)(o.startContainer, "vditor-wysiwyg__block");
                    S && S.lastElementChild.classList.contains("vditor-wysiwyg__preview") && (S.lastElementChild.innerHTML = S.firstElementChild.innerHTML, we(S.lastElementChild, i));
                  } else if (i.currentMode === "ir") {
                    var S = (0, s.fb)(o.startContainer, "vditor-ir__marker--pre");
                    S && S.nextElementSibling.classList.contains("vditor-ir__preview") && (S.nextElementSibling.innerHTML = S.innerHTML, we(S.nextElementSibling, i));
                  }
                  Q(i);
                }, this.timeId = -1, this.element = document.createElement("div"), this.element.className = "vditor-hint", this.recentLanguage = "", t.push({ key: ":" });
              }
              return e.prototype.render = function(t) {
                var n = this;
                if (window.getSelection().focusNode) {
                  var r, i = getSelection().getRangeAt(0);
                  r = i.startContainer.textContent.substring(0, i.startOffset) || "";
                  var a = this.getKey(r, t.options.hint.extend);
                  if (typeof a > "u")
                    this.element.style.display = "none", clearTimeout(this.timeId);
                  else if (this.splitChar === ":") {
                    var o = a === "" ? t.options.hint.emoji : t.lute.GetEmojis(), p = [];
                    Object.keys(o).forEach(function(y) {
                      y.indexOf(a.toLowerCase()) === 0 && (o[y].indexOf(".") > -1 ? p.push({
                        html: '<img src="'.concat(o[y], '" title=":').concat(y, ':"/> :').concat(y, ":"),
                        value: ":".concat(y, ":")
                      }) : p.push({
                        html: '<span class="vditor-hint__emoji">'.concat(o[y], "</span>").concat(y),
                        value: o[y]
                      }));
                    }), this.genHTML(p, a, t);
                  } else
                    t.options.hint.extend.forEach(function(y) {
                      y.key === n.splitChar && (clearTimeout(n.timeId), n.timeId = window.setTimeout(function() {
                        return Lr(n, void 0, void 0, function() {
                          var f;
                          return kr(this, function(S) {
                            switch (S.label) {
                              case 0:
                                return f = this.genHTML, [4, y.hint(a)];
                              case 1:
                                return f.apply(this, [S.sent(), a, t]), [
                                  2
                                  /*return*/
                                ];
                            }
                          });
                        });
                      }, t.options.hint.delay));
                    });
                }
              }, e.prototype.genHTML = function(t, n, r) {
                var i = this;
                if (t.length === 0) {
                  this.element.style.display = "none";
                  return;
                }
                var a = r[r.currentMode].element, o = (0, M.Ny)(a), p = o.left + (r.options.outline.position === "left" ? r.outline.element.offsetWidth : 0), y = o.top, f = "";
                t.forEach(function(T, P) {
                  if (!(P > 7)) {
                    var N = T.html;
                    if (n !== "") {
                      var O = N.lastIndexOf(">") + 1, U = N.substr(O), j = U.toLowerCase().indexOf(n.toLowerCase());
                      j > -1 && (U = U.substring(0, j) + "<b>" + U.substring(j, j + n.length) + "</b>" + U.substring(j + n.length), N = N.substr(0, O) + U);
                    }
                    f += '<button type="button" data-value="'.concat(encodeURIComponent(T.value), ` "
`).concat(P === 0 ? "class='vditor-hint--current'" : "", "> ").concat(N, "</button>");
                  }
                }), this.element.innerHTML = f;
                var S = parseInt(document.defaultView.getComputedStyle(a, null).getPropertyValue("line-height"), 10);
                this.element.style.top = "".concat(y + (S || 22), "px"), this.element.style.left = "".concat(p, "px"), this.element.style.display = "block", this.element.style.right = "auto", this.element.querySelectorAll("button").forEach(function(T) {
                  T.addEventListener("click", function(P) {
                    i.fillEmoji(T, r), P.preventDefault();
                  });
                }), this.element.getBoundingClientRect().bottom > window.innerHeight && (this.element.style.top = "".concat(y - this.element.offsetHeight, "px")), this.element.getBoundingClientRect().right > window.innerWidth && (this.element.style.left = "auto", this.element.style.right = "0");
              }, e.prototype.select = function(t, n) {
                if (this.element.querySelectorAll("button").length === 0 || this.element.style.display === "none")
                  return !1;
                var r = this.element.querySelector(".vditor-hint--current");
                if (t.key === "ArrowDown")
                  return t.preventDefault(), t.stopPropagation(), r.removeAttribute("class"), r.nextElementSibling ? r.nextElementSibling.className = "vditor-hint--current" : this.element.children[0].className = "vditor-hint--current", !0;
                if (t.key === "ArrowUp") {
                  if (t.preventDefault(), t.stopPropagation(), r.removeAttribute("class"), r.previousElementSibling)
                    r.previousElementSibling.className = "vditor-hint--current";
                  else {
                    var i = this.element.children.length;
                    this.element.children[i - 1].className = "vditor-hint--current";
                  }
                  return !0;
                } else if (!(0, l.yl)(t) && !t.shiftKey && !t.altKey && t.key === "Enter" && !t.isComposing)
                  return t.preventDefault(), t.stopPropagation(), this.fillEmoji(r, n), !0;
                return !1;
              }, e.prototype.getKey = function(t, n) {
                var r = this;
                this.lastIndex = -1, this.splitChar = "", n.forEach(function(f) {
                  var S = t.lastIndexOf(f.key);
                  r.lastIndex < S && (r.splitChar = f.key, r.lastIndex = S);
                });
                var i;
                if (this.lastIndex === -1)
                  return i;
                var a = t.split(this.splitChar), o = a[a.length - 1], p = 32;
                if (a.length > 1 && o.trim() === o)
                  if (a.length === 2 && a[0] === "" && a[1].length < p)
                    i = a[1];
                  else {
                    var y = a[a.length - 2].slice(-1);
                    (0, _.X)(y) === " " && o.length < p && (i = o);
                  }
                return i;
              }, e;
            }()
          ), jn = function(e) {
            return Array.from(e.children).find(function(t) {
              return t.getAttribute("data-type") === "heading-marker";
            });
          }, Bn = function(e, t) {
            if (!(!e || !t || e.tagName !== t.tagName || e.getAttribute("data-marker") !== t.getAttribute("data-marker") || t.textContent.trim() === "" || jn(t))) {
              var n = jn(e);
              n && (e.firstElementChild === n ? t.insertBefore(n.cloneNode(!0), t.firstChild) : e.lastElementChild === n && t.appendChild(n.cloneNode(!0)));
            }
          }, Tr = (
            /** @class */
            function() {
              function e(t) {
                this.composingLock = !1;
                var n = document.createElement("div");
                n.className = "vditor-ir", n.innerHTML = '<pre class="vditor-reset" placeholder="'.concat(t.options.placeholder, `"
 contenteditable="true" spellcheck="false"></pre>`), this.element = n.firstElementChild, this.bindEvent(t), Rt(t, this.element), un(t, this.element), It(t, this.element), Ut(t, this.element), Vt(t, this.element), Pt(t, this.element), jt(t, this.element, this.copy), Bt(t, this.element, this.copy);
              }
              return e.prototype.copy = function(t, n) {
                var r = getSelection().getRangeAt(0);
                if (r.toString() !== "") {
                  t.stopPropagation(), t.preventDefault();
                  var i = document.createElement("div");
                  i.appendChild(r.cloneContents());
                  var a = i.querySelectorAll("h1, h2, h3, h4, h5, h6");
                  Bn((0, k.W)(r.startContainer), a.item(0)), Bn((0, k.W)(r.endContainer), a.item(a.length - 1)), t.clipboardData.setData("text/plain", n.lute.VditorIRDOM2Md(i.innerHTML).trim()), t.clipboardData.setData("text/html", "");
                }
              }, e.prototype.bindEvent = function(t) {
                var n = this;
                this.element.addEventListener("paste", function(r) {
                  kt(t, r, {
                    pasteCode: function(i) {
                      document.execCommand("insertHTML", !1, i);
                    }
                  });
                }), this.element.addEventListener("scroll", function() {
                  d(t, ["hint"]);
                }), this.element.addEventListener("compositionstart", function(r) {
                  n.composingLock = !0;
                }), this.element.addEventListener("compositionend", function(r) {
                  (0, l.vU)() || Ke(t, getSelection().getRangeAt(0).cloneRange()), n.composingLock = !1;
                }), this.element.addEventListener("input", function(r) {
                  if (!(r.inputType === "deleteByDrag" || r.inputType === "insertFromDrop")) {
                    if (n.preventInput) {
                      n.preventInput = !1, We(t, {
                        enableAddUndoStack: !0,
                        enableHint: !0,
                        enableInput: !0
                      });
                      return;
                    }
                    n.composingLock || r.data === "‘" || r.data === "“" || r.data === "《" || Ke(t, getSelection().getRangeAt(0).cloneRange(), !1, r);
                  }
                }), this.element.addEventListener("click", function(r) {
                  if (r.target.tagName === "INPUT") {
                    r.target.checked ? r.target.setAttribute("checked", "checked") : r.target.removeAttribute("checked"), n.preventInput = !0, We(t);
                    return;
                  }
                  var i = (0, M.zh)(t), a = (0, s.fb)(r.target, "vditor-ir__preview");
                  if (a || (a = (0, s.fb)(i.startContainer, "vditor-ir__preview")), a && (a.previousElementSibling.firstElementChild ? i.selectNodeContents(a.previousElementSibling.firstElementChild) : i.selectNodeContents(a.previousElementSibling), i.collapse(!0), (0, M.Hc)(i), be(t)), r.target.tagName === "IMG") {
                    var o = r.target.parentElement.querySelector(".vditor-ir__marker--link");
                    o && (i.selectNode(o), (0, M.Hc)(i));
                  }
                  var p = (0, s.a1)(r.target, "data-type", "a");
                  if (p && !p.classList.contains("vditor-ir__node--expand")) {
                    t.options.link.click ? t.options.link.click(p.querySelector(":scope > .vditor-ir__marker--link")) : t.options.link.isOpen && window.open(p.querySelector(":scope > .vditor-ir__marker--link").textContent);
                    return;
                  }
                  if (r.target.isEqualNode(n.element) && n.element.lastElementChild && i.collapsed) {
                    var y = n.element.lastElementChild.getBoundingClientRect();
                    r.y > y.top + y.height && (n.element.lastElementChild.tagName === "P" && n.element.lastElementChild.textContent.trim().replace(E.g.ZWSP, "") === "" ? (i.selectNodeContents(n.element.lastElementChild), i.collapse(!1)) : (n.element.insertAdjacentHTML("beforeend", '<p data-block="0">'.concat(E.g.ZWSP, "<wbr></p>")), (0, M.ib)(n.element, i)));
                  }
                  i.toString() === "" ? W(i, t) : setTimeout(function() {
                    W((0, M.zh)(t), t);
                  }), yt(r, t), ot(t);
                }), this.element.addEventListener("keyup", function(r) {
                  if (!(r.isComposing || (0, l.yl)(r))) {
                    if (r.key === "Enter" && be(t), ot(t), (r.key === "Backspace" || r.key === "Delete") && t.ir.element.innerHTML !== "" && t.ir.element.childNodes.length === 1 && t.ir.element.firstElementChild && t.ir.element.firstElementChild.tagName === "P" && t.ir.element.firstElementChild.childElementCount === 0 && (t.ir.element.textContent === "" || t.ir.element.textContent === `
`)) {
                      t.ir.element.innerHTML = "";
                      return;
                    }
                    var i = (0, M.zh)(t);
                    r.key === "Backspace" ? ((0, l.vU)() && i.startContainer.textContent === `
` && i.startOffset === 1 && (i.startContainer.textContent = "", W(i, t)), n.element.querySelectorAll(".language-math").forEach(function(o) {
                      var p = o.querySelector("br");
                      p && p.remove();
                    })) : r.key.indexOf("Arrow") > -1 ? ((r.key === "ArrowLeft" || r.key === "ArrowRight") && Pn(t), W(i, t)) : r.keyCode === 229 && r.code === "" && r.key === "Unidentified" && W(i, t);
                    var a = (0, s.fb)(i.startContainer, "vditor-ir__preview");
                    if (a) {
                      if (r.key === "ArrowUp" || r.key === "ArrowLeft")
                        return a.previousElementSibling.firstElementChild ? i.selectNodeContents(a.previousElementSibling.firstElementChild) : i.selectNodeContents(a.previousElementSibling), i.collapse(!1), r.preventDefault(), !0;
                      if (a.tagName === "SPAN" && (r.key === "ArrowDown" || r.key === "ArrowRight"))
                        return a.parentElement.getAttribute("data-type") === "html-entity" ? (a.parentElement.insertAdjacentText("afterend", E.g.ZWSP), i.setStart(a.parentElement.nextSibling, 1)) : i.selectNodeContents(a.parentElement.lastElementChild), i.collapse(!1), r.preventDefault(), !0;
                    }
                  }
                });
              }, e;
            }()
          ), Un = function(e) {
            var t = "";
            return e.currentMode === "sv" ? t = e.lute.Md2HTML(H(e)) : e.currentMode === "wysiwyg" ? t = e.lute.VditorDOM2HTML(e.wysiwyg.element.innerHTML) : e.currentMode === "ir" && (t = e.lute.VditorIRDOM2HTML(e.ir.element.innerHTML)), (0, h.V)(t, e.options.preview.markdown.imageCaption);
          }, Ar = Y(214), Vn = Y(436), xr = (
            /** @class */
            function() {
              function e(t) {
                this.element = document.createElement("div"), this.element.className = "vditor-outline", this.element.innerHTML = '<div class="vditor-outline__title">'.concat(t, `</div>
<div class="vditor-outline__content"></div>`);
              }
              return e.prototype.render = function(t) {
                var n = "";
                return t.preview.element.style.display === "block" ? n = (0, Vn.k)(t.preview.previewElement, this.element.lastElementChild, t) : n = (0, Vn.k)(t[t.currentMode].element, this.element.lastElementChild, t), n;
              }, e.prototype.toggle = function(t, n, r) {
                var i;
                n === void 0 && (n = !0), r === void 0 && (r = !0);
                var a = (i = t.toolbar.elements.outline) === null || i === void 0 ? void 0 : i.firstElementChild;
                if (n && window.innerWidth >= E.g.MOBILE_WIDTH ? (this.element.style.display = "block", this.render(t), a == null || a.classList.add("vditor-menu--current")) : (this.element.style.display = "none", a == null || a.classList.remove("vditor-menu--current")), r && getSelection().rangeCount > 0) {
                  var o = getSelection().getRangeAt(0);
                  t[t.currentMode].element.contains(o.startContainer) && (0, M.Hc)(o);
                }
                Ne(t);
              }, e;
            }()
          ), Dr = Y(280), Hr = (
            /** @class */
            function() {
              function e(t) {
                var n = this;
                this.element = document.createElement("div"), this.element.className = "vditor-preview", this.previewElement = document.createElement("div"), this.previewElement.className = "vditor-reset", t.options.classes.preview && this.previewElement.classList.add(t.options.classes.preview), this.previewElement.style.maxWidth = t.options.preview.maxWidth + "px", this.previewElement.addEventListener("copy", function(y) {
                  if (y.target.tagName !== "TEXTAREA") {
                    var f = document.createElement("div");
                    f.className = "vditor-reset", f.appendChild(getSelection().getRangeAt(0).cloneContents()), n.copyToX(t, f, "default"), y.preventDefault();
                  }
                }), this.previewElement.addEventListener("click", function(y) {
                  var f = (0, s.lG)(y.target, "SPAN");
                  if (f && (0, s.fb)(f, "vditor-toc")) {
                    var S = n.previewElement.querySelector("#" + f.getAttribute("data-target-id"));
                    S && (n.element.scrollTop = S.offsetTop);
                    return;
                  }
                  if (y.target.tagName === "A") {
                    t.options.link.click ? t.options.link.click(y.target) : t.options.link.isOpen && window.open(y.target.getAttribute("href")), y.preventDefault();
                    return;
                  }
                  y.target.tagName === "IMG" && (t.options.image.preview ? t.options.image.preview(y.target) : t.options.image.isPreview && (0, z.E)(y.target, t.options.lang, t.options.theme));
                }), this.element.appendChild(this.previewElement);
                var r = t.options.preview.actions;
                if (r.length !== 0) {
                  var i = document.createElement("div");
                  i.className = "vditor-preview__action";
                  for (var a = [], o = 0; o < r.length; o++) {
                    var p = r[o];
                    if (typeof p == "object") {
                      a.push('<button type="button" data-type="'.concat(p.key, '" class="').concat(p.className, '"').concat(p.tooltip ? ' aria-label="'.concat(p.tooltip, '"') : "", '">').concat(p.text, "</button>"));
                      continue;
                    }
                    switch (p) {
                      case "desktop":
                        a.push('<button type="button" class="vditor-preview__action--current" data-type="desktop">Desktop</button>');
                        break;
                      case "tablet":
                        a.push('<button type="button" data-type="tablet">Tablet</button>');
                        break;
                      case "mobile":
                        a.push('<button type="button" data-type="mobile">Mobile/Wechat</button>');
                        break;
                      case "mp-wechat":
                        a.push('<button type="button" data-type="mp-wechat" class="vditor-tooltipped vditor-tooltipped__w" aria-label="复制到公众号"><svg><use xlink:href="#vditor-icon-mp-wechat"></use></svg></button>');
                        break;
                      case "zhihu":
                        a.push('<button type="button" data-type="zhihu" class="vditor-tooltipped vditor-tooltipped__w" aria-label="复制到知乎"><svg><use xlink:href="#vditor-icon-zhihu"></use></svg></button>');
                        break;
                    }
                  }
                  i.innerHTML = a.join(""), i.addEventListener((0, l.Le)(), function(y) {
                    var f = (0, k.S)(y.target, "BUTTON");
                    if (f) {
                      var S = f.getAttribute("data-type"), T = r.find(function(P) {
                        return (P == null ? void 0 : P.key) === S;
                      });
                      if (T) {
                        T.click(S);
                        return;
                      }
                      if (S === "mp-wechat" || S === "zhihu") {
                        n.copyToX(t, n.previewElement.cloneNode(!0), S);
                        return;
                      }
                      S === "desktop" ? n.previewElement.style.width = "auto" : S === "tablet" ? n.previewElement.style.width = "780px" : n.previewElement.style.width = "360px", n.previewElement.scrollWidth > n.previewElement.parentElement.clientWidth && (n.previewElement.style.width = "auto"), n.render(t), i.querySelectorAll("button").forEach(function(P) {
                        P.classList.remove("vditor-preview__action--current");
                      }), f.classList.add("vditor-preview__action--current");
                    }
                  }), this.element.insertBefore(i, this.previewElement);
                }
              }
              return e.prototype.render = function(t, n) {
                var r = this;
                if (clearTimeout(this.mdTimeoutId), this.element.style.display === "none") {
                  this.element.getAttribute("data-type") === "renderPerformance" && t.tip.hide();
                  return;
                }
                if (n) {
                  this.previewElement.innerHTML = n, (0, h.W)(this.previewElement, "preview", t.options.preview.markdown.imageCaption);
                  return;
                }
                if (H(t).replace(/^[\s\uFEFF\xA0]+|[\s\uFEFF\xA0]+$/g, "") === "") {
                  this.previewElement.innerHTML = "";
                  return;
                }
                var i = new Date().getTime(), a = H(t);
                this.mdTimeoutId = window.setTimeout(function() {
                  if (t.options.preview.url) {
                    var o = new XMLHttpRequest();
                    o.open("POST", t.options.preview.url), o.setRequestHeader("Content-Type", "application/json;charset=UTF-8"), o.onreadystatechange = function() {
                      if (o.readyState === XMLHttpRequest.DONE)
                        if (o.status === 200) {
                          var y = JSON.parse(o.responseText);
                          if (y.code !== 0) {
                            t.tip.show(y.msg);
                            return;
                          }
                          t.options.preview.transform && (y.data = t.options.preview.transform(y.data)), r.previewElement.innerHTML = y.data, r.afterRender(t, i);
                        } else {
                          var f = t.lute.Md2HTML(a);
                          t.options.preview.transform && (f = t.options.preview.transform(f)), r.previewElement.innerHTML = f, r.afterRender(t, i);
                        }
                    }, o.send(JSON.stringify({ markdownText: a }));
                  } else {
                    var p = t.lute.Md2HTML(a);
                    t.options.preview.transform && (p = t.options.preview.transform(p)), r.previewElement.innerHTML = p, r.afterRender(t, i);
                  }
                }, t.options.preview.delay);
              }, e.prototype.afterRender = function(t, n) {
                (0, h.W)(this.previewElement, "preview", t.options.preview.markdown.imageCaption), t.options.preview.parse && t.options.preview.parse(this.element);
                var r = new Date().getTime() - n;
                new Date().getTime() - n > 2600 ? (t.tip.show(window.VditorI18n.performanceTip.replace("${x}", r.toString())), t.preview.element.setAttribute("data-type", "renderPerformance")) : t.preview.element.getAttribute("data-type") === "renderPerformance" && (t.tip.hide(), t.preview.element.removeAttribute("data-type"));
                var i = t.preview.element.querySelector(".vditor-comment--focus");
                i && i.classList.remove("vditor-comment--focus"), (0, B.O)(t.preview.previewElement, t.options.preview.hljs), (0, ae.s)(t.options.preview.hljs, t.preview.previewElement, t.options.cdn), (0, me.i)(t.preview.previewElement, t.options.cdn, t.options.theme), (0, fe.K)(t.preview.previewElement, t.options.cdn), (0, ke.J)(t.preview.previewElement, t.options.cdn, t.options.theme), (0, K.P)(t.preview.previewElement, t.options.cdn), (0, $.v)(t.preview.previewElement, t.options.cdn), (0, mt.F)(t.preview.previewElement, t.options.cdn), (0, D.p)(t.preview.previewElement, t.options.cdn, t.options.theme), (0, le.P)(t.preview.previewElement, t.options.cdn, t.options.theme), (0, ge.B)(t.preview.previewElement, t.options.cdn), (0, L.Q)(t.preview.previewElement, t.options.cdn), t.options.preview.render.media.enable && (0, Dr.Y)(t.preview.previewElement), t.options.customRenders.forEach(function(p) {
                  p.render(t.preview.previewElement, t);
                });
                var a = t.preview.element, o = t.outline.render(t);
                o === "" && (o = "[ToC]"), a.querySelectorAll('[data-type="toc-block"]').forEach(function(p) {
                  p.innerHTML = o, (0, re.H)(p, {
                    cdn: t.options.cdn,
                    math: t.options.preview.math
                  });
                }), (0, re.H)(t.preview.previewElement, {
                  cdn: t.options.cdn,
                  math: t.options.preview.math
                });
              }, e.prototype.copyToX = function(t, n, r) {
                r === void 0 && (r = "mp-wechat"), r !== "zhihu" ? n.querySelectorAll(".katex-html .base").forEach(function(a) {
                  a.style.display = "initial";
                }) : n.querySelectorAll(".language-math").forEach(function(a) {
                  a.outerHTML = '<img class="Formula-image" data-eeimg="true" src="//www.zhihu.com/equation?tex=" alt="'.concat(a.getAttribute("data-math"), '\\" style="display: block; margin: 0 auto; max-width: 100%;">');
                }), n.style.backgroundColor = "#fff", n.querySelectorAll("code").forEach(function(a) {
                  a.style.backgroundImage = "none";
                }), this.element.append(n);
                var i = n.ownerDocument.createRange();
                i.selectNode(n), (0, M.Hc)(i), document.execCommand("copy"), n.remove(), t.tip.show(["zhihu", "mp-wechat"].includes(r) ? "已复制，可到".concat(r === "zhihu" ? "知乎" : "微信公众号平台", "进行粘贴") : "已复制到剪切板");
              }, e;
            }()
          ), Or = (
            /** @class */
            function() {
              function e(t) {
                this.element = document.createElement("div"), this.element.className = "vditor-resize vditor-resize--".concat(t.options.resize.position), this.element.innerHTML = '<div><svg><use xlink:href="#vditor-icon-resize"></use></svg></div>', this.bindEvent(t);
              }
              return e.prototype.bindEvent = function(t) {
                var n = this;
                this.element.addEventListener("mousedown", function(r) {
                  var i = document, a = r.clientY, o = t.element.offsetHeight, p = 63 + t.element.querySelector(".vditor-toolbar").clientHeight;
                  i.ondragstart = function() {
                    return !1;
                  }, window.captureEvents && window.captureEvents(), n.element.classList.add("vditor-resize--selected"), i.onmousemove = function(y) {
                    t.options.resize.position === "top" ? t.element.style.height = Math.max(p, o + (a - y.clientY)) + "px" : t.element.style.height = Math.max(p, o + (y.clientY - a)) + "px", t.options.typewriterMode && (t.sv.element.style.paddingBottom = t.sv.element.parentElement.offsetHeight / 2 + "px");
                  }, i.onmouseup = function() {
                    t.options.resize.after && t.options.resize.after(t.element.offsetHeight - o), window.captureEvents && window.captureEvents(), i.onmousemove = null, i.onmouseup = null, i.ondragstart = null, i.onselectstart = null, i.onselect = null, n.element.classList.remove("vditor-resize--selected");
                  };
                });
              }, e;
            }()
          ), Nr = (
            /** @class */
            function() {
              function e(t) {
                this.composingLock = !1, this.element = document.createElement("pre"), this.element.className = "vditor-sv vditor-reset", this.element.setAttribute("placeholder", t.options.placeholder), this.element.setAttribute("contenteditable", "true"), this.element.setAttribute("spellcheck", "false"), this.bindEvent(t), Rt(t, this.element), It(t, this.element), Ut(t, this.element), Vt(t, this.element), Pt(t, this.element), jt(t, this.element, this.copy), Bt(t, this.element, this.copy);
              }
              return e.prototype.copy = function(t, n) {
                t.stopPropagation(), t.preventDefault(), t.clipboardData.setData("text/plain", ct(n[n.currentMode].element));
              }, e.prototype.bindEvent = function(t) {
                var n = this;
                this.element.addEventListener("paste", function(r) {
                  kt(t, r, {
                    pasteCode: function(i) {
                      document.execCommand("insertHTML", !1, i);
                    }
                  });
                }), this.element.addEventListener("scroll", function() {
                  if (t.preview.element.style.display === "block") {
                    var r = n.element.scrollTop, i = n.element.clientHeight, a = n.element.scrollHeight - parseFloat(n.element.style.paddingBottom || "0"), o = t.preview.element;
                    r / i > 0.5 ? o.scrollTop = (r + i) * o.scrollHeight / a - i : o.scrollTop = r * o.scrollHeight / a;
                  }
                }), this.element.addEventListener("compositionstart", function(r) {
                  n.composingLock = !0;
                }), this.element.addEventListener("compositionend", function(r) {
                  (0, l.vU)() || oe(t, r), n.composingLock = !1;
                }), this.element.addEventListener("input", function(r) {
                  if (!(r.inputType === "deleteByDrag" || r.inputType === "insertFromDrop") && !(n.composingLock || r.data === "‘" || r.data === "“" || r.data === "《")) {
                    if (n.preventInput) {
                      n.preventInput = !1, ve(t, {
                        enableAddUndoStack: !0,
                        enableHint: !0,
                        enableInput: !0
                      });
                      return;
                    }
                    oe(t, r);
                  }
                }), this.element.addEventListener("keyup", function(r) {
                  if (!(r.isComposing || (0, l.yl)(r))) {
                    if ((r.key === "Backspace" || r.key === "Delete") && t.sv.element.innerHTML !== "" && t.sv.element.childNodes.length === 1 && t.sv.element.firstElementChild && t.sv.element.firstElementChild.tagName === "DIV" && t.sv.element.firstElementChild.childElementCount === 2 && (t.sv.element.firstElementChild.textContent === "" || t.sv.element.textContent === `
`)) {
                      t.sv.element.innerHTML = "";
                      return;
                    }
                    r.key === "Enter" && be(t);
                  }
                });
              }, e;
            }()
          ), Wn = (
            /** @class */
            function() {
              function e() {
                this.element = document.createElement("div"), this.element.className = "vditor-tip";
              }
              return e.prototype.show = function(t, n) {
                var r = this;
                n === void 0 && (n = 6e3), this.element.className = "vditor-tip vditor-tip--show", n === 0 ? (this.element.innerHTML = '<div class="vditor-tip__content">'.concat(t, `
<div class="vditor-tip__close">X</div></div>`), this.element.querySelector(".vditor-tip__close").addEventListener("click", function() {
                  r.hide();
                })) : (this.element.innerHTML = '<div class="vditor-tip__content">'.concat(t, "</div>"), setTimeout(function() {
                  r.hide();
                }, n)), this.element.removeAttribute("style"), setTimeout(function() {
                  var i = r.element.getBoundingClientRect();
                  i.top < 46 && (r.element.style.position = "fixed", r.element.style.top = "46px");
                }, 150);
              }, e.prototype.hide = function() {
                this.element.className = "vditor-messageElementtip", this.element.innerHTML = "";
              }, e;
            }()
          ), Jt = function(e, t) {
            if (t.options.preview.mode !== e) {
              switch (t.options.preview.mode = e, e) {
                case "both":
                  t.sv.element.style.display = "block", t.preview.element.style.display = "block", t.preview.render(t), b(t.toolbar.elements, ["both"]);
                  break;
                case "editor":
                  t.sv.element.style.display = "block", t.preview.element.style.display = "none", g(t.toolbar.elements, ["both"]);
                  break;
                default:
                  break;
              }
              t.devtools && t.devtools.renderEchart(t);
            }
          }, Rr = function() {
            var e = function(t, n) {
              return e = Object.setPrototypeOf || { __proto__: [] } instanceof Array && function(r, i) {
                r.__proto__ = i;
              } || function(r, i) {
                for (var a in i)
                  Object.prototype.hasOwnProperty.call(i, a) && (r[a] = i[a]);
              }, e(t, n);
            };
            return function(t, n) {
              if (typeof n != "function" && n !== null)
                throw new TypeError("Class extends value " + String(n) + " is not a constructor or null");
              e(t, n);
              function r() {
                this.constructor = t;
              }
              t.prototype = n === null ? Object.create(n) : (r.prototype = n.prototype, new r());
            };
          }(), Ir = (
            /** @class */
            function(e) {
              Rr(t, e);
              function t(n, r) {
                var i = e.call(this, n, r) || this;
                return n.options.preview.mode === "both" && i.element.children[0].classList.add("vditor-menu--current"), i.element.children[0].addEventListener((0, l.Le)(), function(a) {
                  var o = i.element.firstElementChild;
                  o.classList.contains(E.g.CLASS_MENU_DISABLED) || (a.preventDefault(), n.currentMode === "sv" && (n.options.preview.mode === "both" ? Jt("editor", n) : Jt("both", n)));
                }), i;
              }
              return t;
            }(he)
          ), Pr = (
            /** @class */
            function() {
              function e() {
                this.element = document.createElement("div"), this.element.className = "vditor-toolbar__br";
              }
              return e;
            }()
          ), Fn = Y(580), jr = function() {
            var e = function(t, n) {
              return e = Object.setPrototypeOf || { __proto__: [] } instanceof Array && function(r, i) {
                r.__proto__ = i;
              } || function(r, i) {
                for (var a in i)
                  Object.prototype.hasOwnProperty.call(i, a) && (r[a] = i[a]);
              }, e(t, n);
            };
            return function(t, n) {
              if (typeof n != "function" && n !== null)
                throw new TypeError("Class extends value " + String(n) + " is not a constructor or null");
              e(t, n);
              function r() {
                this.constructor = t;
              }
              t.prototype = n === null ? Object.create(n) : (r.prototype = n.prototype, new r());
            };
          }(), Br = (
            /** @class */
            function(e) {
              jr(t, e);
              function t(n, r) {
                var i = e.call(this, n, r) || this, a = i.element.children[0], o = document.createElement("div");
                o.className = "vditor-hint".concat(r.level === 2 ? "" : " vditor-panel--arrow");
                var p = "";
                return E.g.CODE_THEME.forEach(function(y) {
                  p += "<button>".concat(y, "</button>");
                }), o.innerHTML = '<div style="overflow: auto;max-height:'.concat(window.innerHeight / 2, 'px">').concat(p, "</div>"), o.addEventListener((0, l.Le)(), function(y) {
                  y.target.tagName === "BUTTON" && (d(n, ["subToolbar"]), n.options.preview.hljs.style = y.target.textContent, (0, Fn.Y)(y.target.textContent, n.options.cdn), y.preventDefault(), y.stopPropagation());
                }), i.element.appendChild(o), u(n, o, a, r.level), i;
              }
              return t;
            }(he)
          ), Ur = function() {
            var e = function(t, n) {
              return e = Object.setPrototypeOf || { __proto__: [] } instanceof Array && function(r, i) {
                r.__proto__ = i;
              } || function(r, i) {
                for (var a in i)
                  Object.prototype.hasOwnProperty.call(i, a) && (r[a] = i[a]);
              }, e(t, n);
            };
            return function(t, n) {
              if (typeof n != "function" && n !== null)
                throw new TypeError("Class extends value " + String(n) + " is not a constructor or null");
              e(t, n);
              function r() {
                this.constructor = t;
              }
              t.prototype = n === null ? Object.create(n) : (r.prototype = n.prototype, new r());
            };
          }(), Vr = (
            /** @class */
            function(e) {
              Ur(t, e);
              function t(n, r) {
                var i = e.call(this, n, r) || this, a = i.element.children[0], o = document.createElement("div");
                o.className = "vditor-hint".concat(r.level === 2 ? "" : " vditor-panel--arrow");
                var p = "";
                return Object.keys(n.options.preview.theme.list).forEach(function(y) {
                  p += '<button data-type="'.concat(y, '">').concat(n.options.preview.theme.list[y], "</button>");
                }), o.innerHTML = '<div style="overflow: auto;max-height:'.concat(window.innerHeight / 2, 'px">').concat(p, "</div>"), o.addEventListener((0, l.Le)(), function(y) {
                  y.target.tagName === "BUTTON" && (d(n, ["subToolbar"]), n.options.preview.theme.current = y.target.getAttribute("data-type"), (0, J.Z)(n.options.preview.theme.current, n.options.preview.theme.path), y.preventDefault(), y.stopPropagation());
                }), i.element.appendChild(o), u(n, o, a, r.level), i;
              }
              return t;
            }(he)
          ), Wr = (
            /** @class */
            function() {
              function e(t) {
                this.element = document.createElement("span"), this.element.className = "vditor-counter vditor-tooltipped vditor-tooltipped__nw", this.render(t, "");
              }
              return e.prototype.render = function(t, n) {
                var r = n.endsWith(`
`) ? n.length - 1 : n.length;
                if (t.options.counter.type === "text" && t[t.currentMode]) {
                  var i = t[t.currentMode].element.cloneNode(!0);
                  i.querySelectorAll(".vditor-wysiwyg__preview").forEach(function(a) {
                    a.remove();
                  }), r = i.textContent.length;
                }
                typeof t.options.counter.max == "number" ? (r > t.options.counter.max ? this.element.className = "vditor-counter vditor-counter--error" : this.element.className = "vditor-counter", this.element.innerHTML = "".concat(r, "/").concat(t.options.counter.max)) : this.element.innerHTML = "".concat(r), this.element.setAttribute("aria-label", t.options.counter.type), t.options.counter.after && t.options.counter.after(r, {
                  enable: t.options.counter.enable,
                  max: t.options.counter.max,
                  type: t.options.counter.type
                });
              }, e;
            }()
          ), Fr = function() {
            var e = function(t, n) {
              return e = Object.setPrototypeOf || { __proto__: [] } instanceof Array && function(r, i) {
                r.__proto__ = i;
              } || function(r, i) {
                for (var a in i)
                  Object.prototype.hasOwnProperty.call(i, a) && (r[a] = i[a]);
              }, e(t, n);
            };
            return function(t, n) {
              if (typeof n != "function" && n !== null)
                throw new TypeError("Class extends value " + String(n) + " is not a constructor or null");
              e(t, n);
              function r() {
                this.constructor = t;
              }
              t.prototype = n === null ? Object.create(n) : (r.prototype = n.prototype, new r());
            };
          }(), Kr = (
            /** @class */
            function(e) {
              Fr(t, e);
              function t(n, r) {
                var i = e.call(this, n, r) || this;
                return i.element.children[0].innerHTML = r.icon, i.element.children[0].addEventListener((0, l.Le)(), function(a) {
                  a.preventDefault(), !a.currentTarget.classList.contains(E.g.CLASS_MENU_DISABLED) && r.click(a, n);
                }), i;
              }
              return t;
            }(he)
          ), qr = function() {
            var e = function(t, n) {
              return e = Object.setPrototypeOf || { __proto__: [] } instanceof Array && function(r, i) {
                r.__proto__ = i;
              } || function(r, i) {
                for (var a in i)
                  Object.prototype.hasOwnProperty.call(i, a) && (r[a] = i[a]);
              }, e(t, n);
            };
            return function(t, n) {
              if (typeof n != "function" && n !== null)
                throw new TypeError("Class extends value " + String(n) + " is not a constructor or null");
              e(t, n);
              function r() {
                this.constructor = t;
              }
              t.prototype = n === null ? Object.create(n) : (r.prototype = n.prototype, new r());
            };
          }(), zr = (
            /** @class */
            function(e) {
              qr(t, e);
              function t(n, r) {
                var i = e.call(this, n, r) || this;
                return i.element.firstElementChild.addEventListener((0, l.Le)(), function(a) {
                  var o = i.element.firstElementChild;
                  o.classList.contains(E.g.CLASS_MENU_DISABLED) || (a.preventDefault(), o.classList.contains("vditor-menu--current") ? (o.classList.remove("vditor-menu--current"), n.devtools.element.style.display = "none", Ne(n)) : (o.classList.add("vditor-menu--current"), n.devtools.element.style.display = "block", Ne(n), n.devtools.renderEchart(n)));
                }), i;
              }
              return t;
            }(he)
          ), Gr = (
            /** @class */
            function() {
              function e() {
                this.element = document.createElement("div"), this.element.className = "vditor-toolbar__divider";
              }
              return e;
            }()
          ), Zr = function() {
            var e = function(t, n) {
              return e = Object.setPrototypeOf || { __proto__: [] } instanceof Array && function(r, i) {
                r.__proto__ = i;
              } || function(r, i) {
                for (var a in i)
                  Object.prototype.hasOwnProperty.call(i, a) && (r[a] = i[a]);
              }, e(t, n);
            };
            return function(t, n) {
              if (typeof n != "function" && n !== null)
                throw new TypeError("Class extends value " + String(n) + " is not a constructor or null");
              e(t, n);
              function r() {
                this.constructor = t;
              }
              t.prototype = n === null ? Object.create(n) : (r.prototype = n.prototype, new r());
            };
          }(), Jr = (
            /** @class */
            function(e) {
              Zr(t, e);
              function t(n, r) {
                var i = e.call(this, n, r) || this, a = document.createElement("div");
                a.className = "vditor-panel vditor-panel--arrow";
                var o = "";
                return Object.keys(n.options.hint.emoji).forEach(function(p) {
                  var y = n.options.hint.emoji[p];
                  y.indexOf(".") > -1 ? o += '<button data-value=":'.concat(p, ': " data-key=":').concat(p, `:"><img
data-value=":`).concat(p, ': " data-key=":').concat(p, ':" class="vditor-emojis__icon" src="').concat(y, '"/></button>') : o += '<button data-value="'.concat(y, ` "
 data-key="`).concat(p, '"><span class="vditor-emojis__icon">').concat(y, "</span></button>");
                }), a.innerHTML = '<div class="vditor-emojis" style="max-height: '.concat(n.options.height === "auto" ? "auto" : n.options.height - 80, 'px">').concat(o, `</div><div class="vditor-emojis__tail">
    <span class="vditor-emojis__tip"></span><span>`).concat(n.options.hint.emojiTail || "", `</span>
</div>`), i.element.appendChild(a), u(n, a, i.element.firstElementChild, r.level), i.bindEvent(n), i;
              }
              return t.prototype.bindEvent = function(n) {
                var r = this;
                this.element.lastElementChild.addEventListener((0, l.Le)(), function(i) {
                  var a = (0, k.S)(i.target, "BUTTON");
                  if (a) {
                    i.preventDefault();
                    var o = a.getAttribute("data-value"), p = (0, M.zh)(n), y = o;
                    if (n.currentMode === "wysiwyg" ? y = n.lute.SpinVditorDOM(o) : n.currentMode === "ir" && (y = n.lute.SpinVditorIRDOM(o)), o.indexOf(":") > -1 && n.currentMode !== "sv") {
                      var f = document.createElement("div");
                      f.innerHTML = y, y = f.firstElementChild.firstElementChild.outerHTML + " ", (0, M.oC)(y, n);
                    } else
                      p.extractContents(), p.insertNode(document.createTextNode(o)), (0, s.F9)(p.startContainer) || Dt(n, p);
                    p.collapse(!1), (0, M.Hc)(p), r.element.lastElementChild.style.display = "none", Q(n);
                  }
                }), this.element.lastElementChild.addEventListener("mouseover", function(i) {
                  var a = (0, k.S)(i.target, "BUTTON");
                  a && (r.element.querySelector(".vditor-emojis__tip").innerHTML = a.getAttribute("data-key"));
                });
              }, t;
            }(he)
          ), Kn = function(e, t, n) {
            var r = document.createElement("a");
            "download" in r ? (r.download = n, r.style.display = "none", r.href = URL.createObjectURL(new Blob([t])), document.body.appendChild(r), r.click(), r.remove()) : e.tip.show(window.VditorI18n.downloadTip, 0);
          }, Xr = function(e) {
            var t = H(e);
            Kn(e, t, t.substr(0, 10) + ".md");
          }, Yr = function(e) {
            e.tip.show(window.VditorI18n.generate, 3800);
            var t = document.querySelector("#vditorExportIframe");
            t.contentDocument.open(), t.contentDocument.write('<link rel="stylesheet" href="'.concat(e.options.cdn, `/dist/index.css"/>
<script src="`).concat(e.options.cdn, `/dist/method.min.js"><\/script>
<div id="preview" style="width: 800px"></div>
<script>
window.addEventListener("message", (e) => {
  if(!e.data) {
    return;
  }
  Vditor.preview(document.getElementById('preview'), e.data, {
    cdn: "`).concat(e.options.cdn, `",
    markdown: {
      callout: `).concat(JSON.stringify(e.options.preview.markdown.callout), `,
      theme: `).concat(JSON.stringify(e.options.preview.theme), `
    },
    hljs: {
      style: "`).concat(e.options.preview.hljs.style, `"
    }
  });
  setTimeout(() => {
        window.print();
    }, 3600);
}, false);
<\/script>`)), t.contentDocument.close(), setTimeout(function() {
              t.contentWindow.postMessage(H(e), "*");
            }, 200);
          }, Qr = function(e) {
            var t = Un(e), n = '<html><head><link rel="stylesheet" type="text/css" href="'.concat(e.options.cdn, `/dist/index.css"/>
<script src="`).concat(e.options.cdn, "/dist/js/i18n/").concat(e.options.lang, `.js"><\/script>
<script src="`).concat(e.options.cdn, `/dist/method.min.js"><\/script></head>
<body><div class="vditor-reset" id="preview">`).concat(t, `</div>
<script>
    const previewElement = document.getElementById('preview')
    Vditor.setContentTheme('`).concat(e.options.preview.theme.current, "', '").concat(e.options.preview.theme.path, `');
    Vditor.codeRender(previewElement);
    Vditor.highlightRender(`).concat(JSON.stringify(e.options.preview.hljs), ", previewElement, '").concat(e.options.cdn, `');
    Vditor.mathRender(previewElement, {
        cdn: '`).concat(e.options.cdn, `',
        math: `).concat(JSON.stringify(e.options.preview.math), `,
    });
    Vditor.mermaidRender(previewElement, '`).concat(e.options.cdn, "', '").concat(e.options.theme, `');
    Vditor.SMILESRender(previewElement, '`).concat(e.options.cdn, "', '").concat(e.options.theme, `');
    Vditor.markmapRender(previewElement, '`).concat(e.options.cdn, `');
    Vditor.flowchartRender(previewElement, '`).concat(e.options.cdn, `');
    Vditor.graphvizRender(previewElement, '`).concat(e.options.cdn, `');
    Vditor.wavedromRender(previewElement, '`).concat(e.options.cdn, `');
    Vditor.chartRender(previewElement, '`).concat(e.options.cdn, "', '").concat(e.options.theme, `');
    Vditor.mindmapRender(previewElement, '`).concat(e.options.cdn, "', '").concat(e.options.theme, `');
    Vditor.abcRender(previewElement, '`).concat(e.options.cdn, `');
    `).concat(e.options.preview.render.media.enable ? "Vditor.mediaRender(previewElement);" : "", `
    Vditor.speechRender(previewElement);
<\/script>
<script src="`).concat(e.options.cdn, "/dist/js/icons/").concat(e.options.icon, '.js"><\/script></body></html>');
            Kn(e, n, t.substr(0, 10) + ".html");
          }, $r = function() {
            var e = function(t, n) {
              return e = Object.setPrototypeOf || { __proto__: [] } instanceof Array && function(r, i) {
                r.__proto__ = i;
              } || function(r, i) {
                for (var a in i)
                  Object.prototype.hasOwnProperty.call(i, a) && (r[a] = i[a]);
              }, e(t, n);
            };
            return function(t, n) {
              if (typeof n != "function" && n !== null)
                throw new TypeError("Class extends value " + String(n) + " is not a constructor or null");
              e(t, n);
              function r() {
                this.constructor = t;
              }
              t.prototype = n === null ? Object.create(n) : (r.prototype = n.prototype, new r());
            };
          }(), ei = (
            /** @class */
            function(e) {
              $r(t, e);
              function t(n, r) {
                var i = e.call(this, n, r) || this, a = i.element.children[0], o = document.createElement("div");
                return o.className = "vditor-hint".concat(r.level === 2 ? "" : " vditor-panel--arrow"), o.innerHTML = `<button data-type="markdown">Markdown</button>
<button data-type="pdf">PDF</button>
<button data-type="html">HTML</button>`, o.addEventListener((0, l.Le)(), function(p) {
                  var y = p.target;
                  if (y.tagName === "BUTTON") {
                    switch (y.getAttribute("data-type")) {
                      case "markdown":
                        Xr(n);
                        break;
                      case "pdf":
                        Yr(n);
                        break;
                      case "html":
                        Qr(n);
                        break;
                      default:
                        break;
                    }
                    d(n, ["subToolbar"]), p.preventDefault(), p.stopPropagation();
                  }
                }), i.element.appendChild(o), u(n, o, a, r.level), i;
              }
              return t;
            }(he)
          ), ti = function() {
            var e = function(t, n) {
              return e = Object.setPrototypeOf || { __proto__: [] } instanceof Array && function(r, i) {
                r.__proto__ = i;
              } || function(r, i) {
                for (var a in i)
                  Object.prototype.hasOwnProperty.call(i, a) && (r[a] = i[a]);
              }, e(t, n);
            };
            return function(t, n) {
              if (typeof n != "function" && n !== null)
                throw new TypeError("Class extends value " + String(n) + " is not a constructor or null");
              e(t, n);
              function r() {
                this.constructor = t;
              }
              t.prototype = n === null ? Object.create(n) : (r.prototype = n.prototype, new r());
            };
          }(), ni = (
            /** @class */
            function(e) {
              ti(t, e);
              function t(n, r) {
                var i = e.call(this, n, r) || this;
                return i._bindEvent(n, r), i;
              }
              return t.prototype._bindEvent = function(n, r) {
                this.element.children[0].addEventListener((0, l.Le)(), function(i) {
                  i.preventDefault(), n.element.className.includes("vditor--fullscreen") ? (r.level || (this.innerHTML = r.icon), n.element.style.zIndex = "", document.body.style.overflow = "", n.element.classList.remove("vditor--fullscreen"), Object.keys(n.toolbar.elements).forEach(function(a) {
                    var o = n.toolbar.elements[a].firstChild;
                    o && (o.className = o.className.replace("__s", "__n"), n.options.toolbar.forEach(function(p) {
                      typeof p != "string" && p.tipPosition && p.name === o.dataset.type && (o.className = "vditor-tooltipped vditor-tooltipped__".concat(p.tipPosition));
                    }));
                  }), n.counter && (n.counter.element.className = n.counter.element.className.replace("__s", "__n"))) : (r.level || (this.innerHTML = '<svg><use xlink:href="#vditor-icon-contract"></use></svg>'), n.element.style.zIndex = n.options.fullscreen.index.toString(), document.body.style.overflow = "hidden", n.element.classList.add("vditor--fullscreen"), Object.keys(n.toolbar.elements).forEach(function(a) {
                    var o = n.toolbar.elements[a].firstChild;
                    o && (o.className = o.className.replace("__n", "__s"));
                  }), n.counter && (n.counter.element.className = n.counter.element.className.replace("__n", "__s"))), n.devtools && n.devtools.renderEchart(n), r.click && r.click(i, n), Ne(n), wt(n);
                });
              }, t;
            }(he)
          ), ri = function() {
            var e = function(t, n) {
              return e = Object.setPrototypeOf || { __proto__: [] } instanceof Array && function(r, i) {
                r.__proto__ = i;
              } || function(r, i) {
                for (var a in i)
                  Object.prototype.hasOwnProperty.call(i, a) && (r[a] = i[a]);
              }, e(t, n);
            };
            return function(t, n) {
              if (typeof n != "function" && n !== null)
                throw new TypeError("Class extends value " + String(n) + " is not a constructor or null");
              e(t, n);
              function r() {
                this.constructor = t;
              }
              t.prototype = n === null ? Object.create(n) : (r.prototype = n.prototype, new r());
            };
          }(), ii = (
            /** @class */
            function(e) {
              ri(t, e);
              function t(n, r) {
                var i = e.call(this, n, r) || this, a = document.createElement("div");
                return a.className = "vditor-hint vditor-panel--arrow", a.innerHTML = '<button data-tag="h1" data-value="# ">'.concat(window.VditorI18n.heading1, " ").concat((0, l.ns)("&lt;⌥⌘1>"), `</button>
<button data-tag="h2" data-value="## ">`).concat(window.VditorI18n.heading2, " &lt;").concat((0, l.ns)("⌥⌘2"), `></button>
<button data-tag="h3" data-value="### ">`).concat(window.VditorI18n.heading3, " &lt;").concat((0, l.ns)("⌥⌘3"), `></button>
<button data-tag="h4" data-value="#### ">`).concat(window.VditorI18n.heading4, " &lt;").concat((0, l.ns)("⌥⌘4"), `></button>
<button data-tag="h5" data-value="##### ">`).concat(window.VditorI18n.heading5, " &lt;").concat((0, l.ns)("⌥⌘5"), `></button>
<button data-tag="h6" data-value="###### ">`).concat(window.VditorI18n.heading6, " &lt;").concat((0, l.ns)("⌥⌘6"), "></button>"), i.element.appendChild(a), i._bindEvent(n, a), i;
              }
              return t.prototype._bindEvent = function(n, r) {
                var i = this.element.children[0];
                i.addEventListener((0, l.Le)(), function(o) {
                  o.preventDefault(), clearTimeout(n.wysiwyg.afterRenderTimeoutId), clearTimeout(n.ir.processTimeoutId), clearTimeout(n.sv.processTimeoutId), !i.classList.contains(E.g.CLASS_MENU_DISABLED) && (i.blur(), i.classList.contains("vditor-menu--current") ? (n.currentMode === "wysiwyg" ? (Ot(n), ce(n)) : n.currentMode === "ir" && dt(n, ""), i.classList.remove("vditor-menu--current")) : (d(n, ["subToolbar"]), r.style.display = "block"));
                });
                for (var a = 0; a < 6; a++)
                  r.children.item(a).addEventListener((0, l.Le)(), function(o) {
                    o.preventDefault(), n.currentMode === "wysiwyg" ? (vt(n, o.target.getAttribute("data-tag")), ce(n), i.classList.add("vditor-menu--current")) : n.currentMode === "ir" ? (dt(n, o.target.getAttribute("data-value")), i.classList.add("vditor-menu--current")) : dn(n, o.target.getAttribute("data-value")), r.style.display = "none";
                  });
              }, t;
            }(he)
          ), ai = function() {
            var e = function(t, n) {
              return e = Object.setPrototypeOf || { __proto__: [] } instanceof Array && function(r, i) {
                r.__proto__ = i;
              } || function(r, i) {
                for (var a in i)
                  Object.prototype.hasOwnProperty.call(i, a) && (r[a] = i[a]);
              }, e(t, n);
            };
            return function(t, n) {
              if (typeof n != "function" && n !== null)
                throw new TypeError("Class extends value " + String(n) + " is not a constructor or null");
              e(t, n);
              function r() {
                this.constructor = t;
              }
              t.prototype = n === null ? Object.create(n) : (r.prototype = n.prototype, new r());
            };
          }(), oi = (
            /** @class */
            function(e) {
              ai(t, e);
              function t(n, r) {
                var i = e.call(this, n, r) || this;
                return i.element.children[0].addEventListener((0, l.Le)(), function(a) {
                  a.preventDefault(), n.tip.show(`<div style="margin-bottom:14px;font-size: 14px;line-height: 22px;min-width:300px;max-width: 360px;display: flex;">
<div style="margin-top: 14px;flex: 1">
    <div>Markdown 使用指南</div>
    <ul style="list-style: none">
        <li><a href="https://ld246.com/article/1583308420519" target="_blank">语法速查手册</a></li>
        <li><a href="https://ld246.com/article/1583129520165" target="_blank">基础语法</a></li>
        <li><a href="https://ld246.com/article/1583305480675" target="_blank">扩展语法</a></li>
        <li><a href="https://ld246.com/article/1582778815353" target="_blank">键盘快捷键</a></li>
    </ul>
</div>
<div style="margin-top: 14px;flex: 1">
    <div>Vditor 支持</div>
    <ul style="list-style: none">
        <li><a href="https://github.com/Vanessa219/vditor/issues" target="_blank">Issues</a></li>
        <li><a href="https://ld246.com/tag/vditor" target="_blank">官方讨论区</a></li>
        <li><a href="https://ld246.com/article/1549638745630" target="_blank">开发手册</a></li>
        <li><a href="https://ld246.com/guide/markdown" target="_blank">演示地址</a></li>
    </ul>
</div></div>`, 0);
                }), i;
              }
              return t;
            }(he)
          ), si = function() {
            var e = function(t, n) {
              return e = Object.setPrototypeOf || { __proto__: [] } instanceof Array && function(r, i) {
                r.__proto__ = i;
              } || function(r, i) {
                for (var a in i)
                  Object.prototype.hasOwnProperty.call(i, a) && (r[a] = i[a]);
              }, e(t, n);
            };
            return function(t, n) {
              if (typeof n != "function" && n !== null)
                throw new TypeError("Class extends value " + String(n) + " is not a constructor or null");
              e(t, n);
              function r() {
                this.constructor = t;
              }
              t.prototype = n === null ? Object.create(n) : (r.prototype = n.prototype, new r());
            };
          }(), li = (
            /** @class */
            function(e) {
              si(t, e);
              function t(n, r) {
                var i = e.call(this, n, r) || this;
                return i.element.children[0].addEventListener((0, l.Le)(), function(a) {
                  if (a.preventDefault(), !(i.element.firstElementChild.classList.contains(E.g.CLASS_MENU_DISABLED) || n.currentMode === "sv")) {
                    var o = (0, M.zh)(n), p = (0, s.lG)(o.startContainer, "LI");
                    p && En(n, p, o);
                  }
                }), i;
              }
              return t;
            }(he)
          ), ci = function() {
            var e = function(t, n) {
              return e = Object.setPrototypeOf || { __proto__: [] } instanceof Array && function(r, i) {
                r.__proto__ = i;
              } || function(r, i) {
                for (var a in i)
                  Object.prototype.hasOwnProperty.call(i, a) && (r[a] = i[a]);
              }, e(t, n);
            };
            return function(t, n) {
              if (typeof n != "function" && n !== null)
                throw new TypeError("Class extends value " + String(n) + " is not a constructor or null");
              e(t, n);
              function r() {
                this.constructor = t;
              }
              t.prototype = n === null ? Object.create(n) : (r.prototype = n.prototype, new r());
            };
          }(), ui = (
            /** @class */
            function(e) {
              ci(t, e);
              function t(n, r) {
                var i = e.call(this, n, r) || this;
                return i.element.children[0].addEventListener((0, l.Le)(), function(a) {
                  a.preventDefault(), n.tip.show(`<div style="max-width: 520px; font-size: 14px;line-height: 22px;margin-bottom: 14px;">
<p style="text-align: center;margin: 14px 0">
    <em>下一代的 Markdown 编辑器，为未来而构建</em>
</p>
<div style="display: flex;margin-bottom: 14px;flex-wrap: wrap;align-items: center">
    <img src="https://unpkg.com/vditor/dist/images/logo.png" style="margin: 0 auto;height: 68px"/>
    <div>&nbsp;&nbsp;</div>
    <div style="flex: 1;min-width: 250px">
        Vditor 是一款浏览器端的 Markdown 编辑器，支持所见即所得、即时渲染（类似 Typora）和分屏预览模式。
        它使用 TypeScript 实现，支持原生 JavaScript 以及 Vue、React、Angular 和 Svelte 等框架。
    </div>
</div>
<div style="display: flex;flex-wrap: wrap;">
    <ul style="list-style: none;flex: 1;min-width:148px">
        <li>
        项目地址：<a href="https://b3log.org/vditor" target="_blank">b3log.org/vditor</a>
        </li>
        <li>
        开源协议：MIT
        </li>
    </ul>
    <ul style="list-style: none;margin-right: 18px">
        <li>
        组件版本：Vditor v`.concat(E.H, " / Lute v").concat(Lute.Version, `
        </li>
        <li>
        赞助捐赠：<a href="https://ld246.com/sponsor" target="_blank">https://ld246.com/sponsor</a>
        </li>
    </ul>
</div>
</div>`), 0);
                }), i;
              }
              return t;
            }(he)
          ), fi = function() {
            var e = function(t, n) {
              return e = Object.setPrototypeOf || { __proto__: [] } instanceof Array && function(r, i) {
                r.__proto__ = i;
              } || function(r, i) {
                for (var a in i)
                  Object.prototype.hasOwnProperty.call(i, a) && (r[a] = i[a]);
              }, e(t, n);
            };
            return function(t, n) {
              if (typeof n != "function" && n !== null)
                throw new TypeError("Class extends value " + String(n) + " is not a constructor or null");
              e(t, n);
              function r() {
                this.constructor = t;
              }
              t.prototype = n === null ? Object.create(n) : (r.prototype = n.prototype, new r());
            };
          }(), di = (
            /** @class */
            function(e) {
              fi(t, e);
              function t(n, r) {
                var i = e.call(this, n, r) || this;
                return i.element.children[0].addEventListener((0, l.Le)(), function(a) {
                  a.preventDefault(), !(i.element.firstElementChild.classList.contains(E.g.CLASS_MENU_DISABLED) || n.currentMode === "sv") && ut(n, "afterend");
                }), i;
              }
              return t;
            }(he)
          ), pi = function() {
            var e = function(t, n) {
              return e = Object.setPrototypeOf || { __proto__: [] } instanceof Array && function(r, i) {
                r.__proto__ = i;
              } || function(r, i) {
                for (var a in i)
                  Object.prototype.hasOwnProperty.call(i, a) && (r[a] = i[a]);
              }, e(t, n);
            };
            return function(t, n) {
              if (typeof n != "function" && n !== null)
                throw new TypeError("Class extends value " + String(n) + " is not a constructor or null");
              e(t, n);
              function r() {
                this.constructor = t;
              }
              t.prototype = n === null ? Object.create(n) : (r.prototype = n.prototype, new r());
            };
          }(), hi = (
            /** @class */
            function(e) {
              pi(t, e);
              function t(n, r) {
                var i = e.call(this, n, r) || this;
                return i.element.children[0].addEventListener((0, l.Le)(), function(a) {
                  a.preventDefault(), !(i.element.firstElementChild.classList.contains(E.g.CLASS_MENU_DISABLED) || n.currentMode === "sv") && ut(n, "beforebegin");
                }), i;
              }
              return t;
            }(he)
          ), mi = function() {
            var e = function(t, n) {
              return e = Object.setPrototypeOf || { __proto__: [] } instanceof Array && function(r, i) {
                r.__proto__ = i;
              } || function(r, i) {
                for (var a in i)
                  Object.prototype.hasOwnProperty.call(i, a) && (r[a] = i[a]);
              }, e(t, n);
            };
            return function(t, n) {
              if (typeof n != "function" && n !== null)
                throw new TypeError("Class extends value " + String(n) + " is not a constructor or null");
              e(t, n);
              function r() {
                this.constructor = t;
              }
              t.prototype = n === null ? Object.create(n) : (r.prototype = n.prototype, new r());
            };
          }(), gi = (
            /** @class */
            function(e) {
              mi(t, e);
              function t(n, r) {
                var i = e.call(this, n, r) || this;
                return i.element.children[0].addEventListener((0, l.Le)(), function(a) {
                  if (a.preventDefault(), !(i.element.firstElementChild.classList.contains(E.g.CLASS_MENU_DISABLED) || n.currentMode === "sv")) {
                    var o = (0, M.zh)(n), p = (0, s.lG)(o.startContainer, "LI");
                    p && Kt(n, p, o, p.parentElement);
                  }
                }), i;
              }
              return t;
            }(he)
          ), yi = function() {
            var e = function(t, n) {
              return e = Object.setPrototypeOf || { __proto__: [] } instanceof Array && function(r, i) {
                r.__proto__ = i;
              } || function(r, i) {
                for (var a in i)
                  Object.prototype.hasOwnProperty.call(i, a) && (r[a] = i[a]);
              }, e(t, n);
            };
            return function(t, n) {
              if (typeof n != "function" && n !== null)
                throw new TypeError("Class extends value " + String(n) + " is not a constructor or null");
              e(t, n);
              function r() {
                this.constructor = t;
              }
              t.prototype = n === null ? Object.create(n) : (r.prototype = n.prototype, new r());
            };
          }(), bi = (
            /** @class */
            function(e) {
              yi(t, e);
              function t(n, r) {
                var i = e.call(this, n, r) || this;
                return n.options.outline && i.element.firstElementChild.classList.add("vditor-menu--current"), i.element.children[0].addEventListener((0, l.Le)(), function(a) {
                  a.preventDefault();
                  var o = n.toolbar.elements.outline.firstElementChild;
                  o.classList.contains(E.g.CLASS_MENU_DISABLED) || (n.options.outline.enable = !i.element.firstElementChild.classList.contains("vditor-menu--current"), n.outline.toggle(n, n.options.outline.enable));
                }), i;
              }
              return t;
            }(he)
          ), wi = function() {
            var e = function(t, n) {
              return e = Object.setPrototypeOf || { __proto__: [] } instanceof Array && function(r, i) {
                r.__proto__ = i;
              } || function(r, i) {
                for (var a in i)
                  Object.prototype.hasOwnProperty.call(i, a) && (r[a] = i[a]);
              }, e(t, n);
            };
            return function(t, n) {
              if (typeof n != "function" && n !== null)
                throw new TypeError("Class extends value " + String(n) + " is not a constructor or null");
              e(t, n);
              function r() {
                this.constructor = t;
              }
              t.prototype = n === null ? Object.create(n) : (r.prototype = n.prototype, new r());
            };
          }(), vi = (
            /** @class */
            function(e) {
              wi(t, e);
              function t(n, r) {
                var i = e.call(this, n, r) || this;
                return i._bindEvent(n), i;
              }
              return t.prototype._bindEvent = function(n) {
                var r = this;
                this.element.children[0].addEventListener((0, l.Le)(), function(i) {
                  i.preventDefault();
                  var a = r.element.firstElementChild;
                  if (!a.classList.contains(E.g.CLASS_MENU_DISABLED)) {
                    var o = E.g.EDIT_TOOLBARS.concat(["both", "edit-mode", "devtools"]);
                    a.classList.contains("vditor-menu--current") ? (a.classList.remove("vditor-menu--current"), n.currentMode === "sv" ? (n.sv.element.style.display = "block", n.options.preview.mode === "both" ? n.preview.element.style.display = "block" : n.preview.element.style.display = "none") : (n[n.currentMode].element.parentElement.style.display = "block", n.preview.element.style.display = "none"), m(n.toolbar.elements, o), n.outline.render(n)) : (w(n.toolbar.elements, o), n.preview.element.style.display = "block", n.currentMode === "sv" ? n.sv.element.style.display = "none" : n[n.currentMode].element.parentElement.style.display = "none", n.preview.render(n), a.classList.add("vditor-menu--current"), d(n, ["subToolbar", "hint", "popover"]), setTimeout(function() {
                      n.outline.render(n);
                    }, n.options.preview.delay + 10)), Ne(n);
                  }
                });
              }, t;
            }(he)
          ), Ei = (
            /** @class */
            function() {
              function e(t) {
                this.SAMPLE_RATE = 5e3, this.isRecording = !1, this.readyFlag = !1, this.leftChannel = [], this.rightChannel = [], this.recordingLength = 0;
                var n;
                if (typeof AudioContext < "u")
                  n = new AudioContext();
                else if (webkitAudioContext)
                  n = new webkitAudioContext();
                else
                  return;
                this.DEFAULT_SAMPLE_RATE = n.sampleRate;
                var r = n.createGain(), i = n.createMediaStreamSource(t);
                i.connect(r), this.recorder = n.createScriptProcessor(2048, 2, 1), this.recorder.onaudioprocess = null, r.connect(this.recorder), this.recorder.connect(n.destination), this.readyFlag = !0;
              }
              return e.prototype.cloneChannelData = function(t, n) {
                this.leftChannel.push(new Float32Array(t)), this.rightChannel.push(new Float32Array(n)), this.recordingLength += 2048;
              }, e.prototype.startRecordingNewWavFile = function() {
                this.readyFlag && (this.isRecording = !0, this.leftChannel.length = this.rightChannel.length = 0, this.recordingLength = 0);
              }, e.prototype.stopRecording = function() {
                this.isRecording = !1;
              }, e.prototype.buildWavFileBlob = function() {
                for (var t = this.mergeBuffers(this.leftChannel), n = this.mergeBuffers(this.rightChannel), r = new Float32Array(t.length), i = 0; i < t.length; ++i)
                  r[i] = 0.5 * (t[i] + n[i]);
                this.DEFAULT_SAMPLE_RATE > this.SAMPLE_RATE && (r = this.downSampleBuffer(r, this.SAMPLE_RATE));
                var a = 44 + r.length * 2, o = new ArrayBuffer(a), p = new DataView(o);
                this.writeUTFBytes(p, 0, "RIFF"), p.setUint32(4, a, !0), this.writeUTFBytes(p, 8, "WAVE"), this.writeUTFBytes(p, 12, "fmt "), p.setUint32(16, 16, !0), p.setUint16(20, 1, !0), p.setUint16(22, 1, !0), p.setUint32(24, this.SAMPLE_RATE, !0), p.setUint32(28, this.SAMPLE_RATE * 2, !0), p.setUint16(32, 2, !0), p.setUint16(34, 16, !0);
                var y = r.length * 2;
                this.writeUTFBytes(p, 36, "data"), p.setUint32(40, y, !0);
                for (var f = r.length, S = 44, T = 1, P = 0; P < f; P++)
                  p.setInt16(S, r[P] * (32767 * T), !0), S += 2;
                return new Blob([p], { type: "audio/wav" });
              }, e.prototype.downSampleBuffer = function(t, n) {
                if (n === this.DEFAULT_SAMPLE_RATE || n > this.DEFAULT_SAMPLE_RATE)
                  return t;
                for (var r = this.DEFAULT_SAMPLE_RATE / n, i = Math.round(t.length / r), a = new Float32Array(i), o = 0, p = 0; o < a.length; ) {
                  for (var y = Math.round((o + 1) * r), f = 0, S = 0, T = p; T < y && T < t.length; T++)
                    f += t[T], S++;
                  a[o] = f / S, o++, p = y;
                }
                return a;
              }, e.prototype.mergeBuffers = function(t) {
                for (var n = new Float32Array(this.recordingLength), r = 0, i = t.length, a = 0; a < i; ++a) {
                  var o = t[a];
                  n.set(o, r), r += o.length;
                }
                return n;
              }, e.prototype.writeUTFBytes = function(t, n, r) {
                for (var i = r.length, a = 0; a < i; a++)
                  t.setUint8(n + a, r.charCodeAt(a));
              }, e;
            }()
          ), Si = function() {
            var e = function(t, n) {
              return e = Object.setPrototypeOf || { __proto__: [] } instanceof Array && function(r, i) {
                r.__proto__ = i;
              } || function(r, i) {
                for (var a in i)
                  Object.prototype.hasOwnProperty.call(i, a) && (r[a] = i[a]);
              }, e(t, n);
            };
            return function(t, n) {
              if (typeof n != "function" && n !== null)
                throw new TypeError("Class extends value " + String(n) + " is not a constructor or null");
              e(t, n);
              function r() {
                this.constructor = t;
              }
              t.prototype = n === null ? Object.create(n) : (r.prototype = n.prototype, new r());
            };
          }(), Ci = (
            /** @class */
            function(e) {
              Si(t, e);
              function t(n, r) {
                var i = e.call(this, n, r) || this;
                return i._bindEvent(n), i;
              }
              return t.prototype._bindEvent = function(n) {
                var r = this, i;
                this.element.children[0].addEventListener((0, l.Le)(), function(a) {
                  if (a.preventDefault(), !r.element.firstElementChild.classList.contains(E.g.CLASS_MENU_DISABLED)) {
                    var o = n[n.currentMode].element;
                    if (!i) {
                      navigator.mediaDevices.getUserMedia({ audio: !0 }).then(function(y) {
                        i = new Ei(y), i.recorder.onaudioprocess = function(f) {
                          if (i.isRecording) {
                            var S = f.inputBuffer.getChannelData(0), T = f.inputBuffer.getChannelData(1);
                            i.cloneChannelData(S, T);
                          }
                        }, i.startRecordingNewWavFile(), n.tip.show(window.VditorI18n.recording), o.setAttribute("contenteditable", "false"), r.element.children[0].classList.add("vditor-menu--current");
                      }).catch(function() {
                        n.tip.show(window.VditorI18n["record-tip"]);
                      });
                      return;
                    }
                    if (i.isRecording) {
                      i.stopRecording(), n.tip.hide();
                      var p = new File([i.buildWavFileBlob()], "record".concat(new Date().getTime(), ".wav"), { type: "video/webm" });
                      Ft(n, [p]), r.element.children[0].classList.remove("vditor-menu--current");
                    } else
                      n.tip.show(window.VditorI18n.recording), o.setAttribute("contenteditable", "false"), i.startRecordingNewWavFile(), r.element.children[0].classList.add("vditor-menu--current");
                  }
                });
              }, t;
            }(he)
          ), _i = function() {
            var e = function(t, n) {
              return e = Object.setPrototypeOf || { __proto__: [] } instanceof Array && function(r, i) {
                r.__proto__ = i;
              } || function(r, i) {
                for (var a in i)
                  Object.prototype.hasOwnProperty.call(i, a) && (r[a] = i[a]);
              }, e(t, n);
            };
            return function(t, n) {
              if (typeof n != "function" && n !== null)
                throw new TypeError("Class extends value " + String(n) + " is not a constructor or null");
              e(t, n);
              function r() {
                this.constructor = t;
              }
              t.prototype = n === null ? Object.create(n) : (r.prototype = n.prototype, new r());
            };
          }(), Li = (
            /** @class */
            function(e) {
              _i(t, e);
              function t(n, r) {
                var i = e.call(this, n, r) || this;
                return w({ redo: i.element }, ["redo"]), i.element.children[0].addEventListener((0, l.Le)(), function(a) {
                  a.preventDefault(), !i.element.firstElementChild.classList.contains(E.g.CLASS_MENU_DISABLED) && n.undo.redo(n);
                }), i;
              }
              return t;
            }(he)
          ), ki = function() {
            var e = function(t, n) {
              return e = Object.setPrototypeOf || { __proto__: [] } instanceof Array && function(r, i) {
                r.__proto__ = i;
              } || function(r, i) {
                for (var a in i)
                  Object.prototype.hasOwnProperty.call(i, a) && (r[a] = i[a]);
              }, e(t, n);
            };
            return function(t, n) {
              if (typeof n != "function" && n !== null)
                throw new TypeError("Class extends value " + String(n) + " is not a constructor or null");
              e(t, n);
              function r() {
                this.constructor = t;
              }
              t.prototype = n === null ? Object.create(n) : (r.prototype = n.prototype, new r());
            };
          }(), Mi = (
            /** @class */
            function(e) {
              ki(t, e);
              function t(n, r) {
                var i = e.call(this, n, r) || this;
                return w({ undo: i.element }, ["undo"]), i.element.children[0].addEventListener((0, l.Le)(), function(a) {
                  a.preventDefault(), !i.element.firstElementChild.classList.contains(E.g.CLASS_MENU_DISABLED) && n.undo.undo(n);
                }), i;
              }
              return t;
            }(he)
          ), Ti = function() {
            var e = function(t, n) {
              return e = Object.setPrototypeOf || { __proto__: [] } instanceof Array && function(r, i) {
                r.__proto__ = i;
              } || function(r, i) {
                for (var a in i)
                  Object.prototype.hasOwnProperty.call(i, a) && (r[a] = i[a]);
              }, e(t, n);
            };
            return function(t, n) {
              if (typeof n != "function" && n !== null)
                throw new TypeError("Class extends value " + String(n) + " is not a constructor or null");
              e(t, n);
              function r() {
                this.constructor = t;
              }
              t.prototype = n === null ? Object.create(n) : (r.prototype = n.prototype, new r());
            };
          }(), Ai = (
            /** @class */
            function(e) {
              Ti(t, e);
              function t(n, r) {
                var i = e.call(this, n, r) || this, a = '<input type="file"';
                return n.options.upload.multiple && (a += ' multiple="multiple"'), n.options.upload.accept && (a += ' accept="'.concat(n.options.upload.accept, '"')), i.element.children[0].innerHTML = "".concat(r.icon || '<svg><use xlink:href="#vditor-icon-upload"></use></svg>').concat(a, ">"), i._bindEvent(n), i;
              }
              return t.prototype._bindEvent = function(n) {
                var r = this;
                this.element.children[0].addEventListener((0, l.Le)(), function(i) {
                  if (r.element.firstElementChild.classList.contains(E.g.CLASS_MENU_DISABLED)) {
                    i.stopPropagation(), i.preventDefault();
                    return;
                  }
                }), this.element.querySelector("input").addEventListener("change", function(i) {
                  if (r.element.firstElementChild.classList.contains(E.g.CLASS_MENU_DISABLED)) {
                    i.stopPropagation(), i.preventDefault();
                    return;
                  }
                  i.target.files.length !== 0 && Ft(n, i.target.files, i.target);
                });
              }, t;
            }(he)
          ), xi = (
            /** @class */
            function() {
              function e(t) {
                var n = this, r = t.options;
                this.elements = {}, this.element = document.createElement("div"), this.element.className = "vditor-toolbar", r.toolbar.forEach(function(i, a) {
                  var o = n.genItem(t, i, a);
                  if (n.element.appendChild(o), i.toolbar) {
                    var p = document.createElement("div");
                    p.className = "vditor-hint vditor-panel--arrow", p.addEventListener((0, l.Le)(), function(y) {
                      p.style.display = "none";
                    }), i.toolbar.forEach(function(y, f) {
                      y.level = 2, p.appendChild(n.genItem(t, y, a + f));
                    }), o.appendChild(p), u(t, p, o.children[0], 2);
                  }
                }), t.options.toolbarConfig.hide && this.element.classList.add("vditor-toolbar--hide"), t.options.toolbarConfig.pin && this.element.classList.add("vditor-toolbar--pin"), t.options.counter.enable && (t.counter = new Wr(t), this.element.appendChild(t.counter.element));
              }
              return e.prototype.updateConfig = function(t, n) {
                t.options.toolbarConfig = Object.assign({
                  hide: !1,
                  pin: !1
                }, n), t.options.toolbarConfig.hide ? this.element.classList.add("vditor-toolbar--hide") : this.element.classList.remove("vditor-toolbar--hide"), t.options.toolbarConfig.pin ? this.element.classList.add("vditor-toolbar--pin") : this.element.classList.remove("vditor-toolbar--pin");
              }, e.prototype.genItem = function(t, n, r) {
                var i;
                switch (n.name) {
                  case "bold":
                  case "italic":
                  case "more":
                  case "strike":
                  case "line":
                  case "quote":
                  case "list":
                  case "ordered-list":
                  case "check":
                  case "code":
                  case "inline-code":
                  case "link":
                  case "table":
                    i = new he(t, n);
                    break;
                  case "emoji":
                    i = new Jr(t, n);
                    break;
                  case "headings":
                    i = new ii(t, n);
                    break;
                  case "|":
                    i = new Gr();
                    break;
                  case "br":
                    i = new Pr();
                    break;
                  case "undo":
                    i = new Mi(t, n);
                    break;
                  case "redo":
                    i = new Li(t, n);
                    break;
                  case "help":
                    i = new oi(t, n);
                    break;
                  case "both":
                    i = new Ir(t, n);
                    break;
                  case "preview":
                    i = new vi(t, n);
                    break;
                  case "fullscreen":
                    i = new ni(t, n);
                    break;
                  case "upload":
                    i = new Ai(t, n);
                    break;
                  case "record":
                    i = new Ci(t, n);
                    break;
                  case "info":
                    i = new ui(t, n);
                    break;
                  case "edit-mode":
                    i = new fr(t, n);
                    break;
                  case "devtools":
                    i = new zr(t, n);
                    break;
                  case "outdent":
                    i = new gi(t, n);
                    break;
                  case "indent":
                    i = new li(t, n);
                    break;
                  case "outline":
                    i = new bi(t, n);
                    break;
                  case "insert-after":
                    i = new di(t, n);
                    break;
                  case "insert-before":
                    i = new hi(t, n);
                    break;
                  case "code-theme":
                    i = new Br(t, n);
                    break;
                  case "content-theme":
                    i = new Vr(t, n);
                    break;
                  case "export":
                    i = new ei(t, n);
                    break;
                  default:
                    i = new Kr(t, n);
                    break;
                }
                if (i) {
                  var a = n.name;
                  return (a === "br" || a === "|") && (a = a + r), this.elements[a] = i.element, i.element;
                }
              }, e;
            }()
          ), Di = Y(132), Hi = (
            /** @class */
            function() {
              function e() {
                this.stackSize = 50, this.resetStack(), this.dmp = new Di();
              }
              return e.prototype.clearStack = function(t) {
                this.resetStack(), this.resetIcon(t);
              }, e.prototype.resetIcon = function(t) {
                t.toolbar && (this[t.currentMode].undoStack.length > 1 ? m(t.toolbar.elements, ["undo"]) : w(t.toolbar.elements, ["undo"]), this[t.currentMode].redoStack.length !== 0 ? m(t.toolbar.elements, ["redo"]) : w(t.toolbar.elements, ["redo"]));
              }, e.prototype.undo = function(t) {
                if (t[t.currentMode].element.getAttribute("contenteditable") !== "false" && !(this[t.currentMode].undoStack.length < 2)) {
                  var n = this[t.currentMode].undoStack.pop();
                  n && (this[t.currentMode].redoStack.push(n), this.renderDiff(n, t), this[t.currentMode].hasUndo = !0, d(t, ["hint"]));
                }
              }, e.prototype.redo = function(t) {
                if (t[t.currentMode].element.getAttribute("contenteditable") !== "false") {
                  var n = this[t.currentMode].redoStack.pop();
                  n && (this[t.currentMode].undoStack.push(n), this.renderDiff(n, t, !0));
                }
              }, e.prototype.recordFirstPosition = function(t, n) {
                if (getSelection().rangeCount !== 0 && !(this[t.currentMode].undoStack.length !== 1 || this[t.currentMode].undoStack[0].length === 0 || this[t.currentMode].redoStack.length > 0) && !((0, l.vU)() && n.key === "Backspace") && !(0, l.G6)()) {
                  var r = this.addCaret(t);
                  r.replace("<wbr>", "").replace(" vditor-ir__node--expand", "") === this[t.currentMode].undoStack[0][0].diffs[0][1].replace("<wbr>", "") && (this[t.currentMode].undoStack[0][0].diffs[0][1] = r, this[t.currentMode].lastText = r);
                }
              }, e.prototype.addToUndoStack = function(t) {
                var n = this.addCaret(t, !0), r = this.dmp.diff_main(n, this[t.currentMode].lastText, !0), i = this.dmp.patch_make(n, this[t.currentMode].lastText, r);
                i.length === 0 && this[t.currentMode].undoStack.length > 0 || (this[t.currentMode].lastText = n, this[t.currentMode].undoStack.push(i), this[t.currentMode].undoStack.length > this.stackSize && this[t.currentMode].undoStack.shift(), this[t.currentMode].hasUndo && (this[t.currentMode].redoStack = [], this[t.currentMode].hasUndo = !1, w(t.toolbar.elements, ["redo"])), this[t.currentMode].undoStack.length > 1 && m(t.toolbar.elements, ["undo"]));
              }, e.prototype.renderDiff = function(t, n, r) {
                r === void 0 && (r = !1);
                var i;
                if (r) {
                  var a = this.dmp.patch_deepCopy(t).reverse();
                  a.forEach(function(p) {
                    p.diffs.forEach(function(y) {
                      y[0] = -y[0];
                    });
                  }), i = this.dmp.patch_apply(a, this[n.currentMode].lastText)[0];
                } else
                  i = this.dmp.patch_apply(t, this[n.currentMode].lastText)[0];
                if (this[n.currentMode].lastText = i, n[n.currentMode].element.innerHTML = i, n.currentMode !== "sv" && (n[n.currentMode].element.querySelectorAll(".vditor-".concat(n.currentMode, "__preview")).forEach(function(p) {
                  p.parentElement.querySelector(".language-echarts") && (n.currentMode === "ir" ? p.parentElement.outerHTML = n.lute.SpinVditorIRDOM(p.parentElement.outerHTML) : p.parentElement.outerHTML = n.lute.SpinVditorDOM(p.parentElement.outerHTML));
                }), n[n.currentMode].element.querySelectorAll(".vditor-".concat(n.currentMode, "__preview[data-render='2']")).forEach(function(p) {
                  we(p, n);
                })), n[n.currentMode].element.querySelector("wbr"))
                  (0, M.ib)(n[n.currentMode].element, n[n.currentMode].element.ownerDocument.createRange()), be(n);
                else {
                  var o = getSelection().getRangeAt(0);
                  o.setEndBefore(n[n.currentMode].element), o.collapse(!1);
                }
                je(n), Q(n, {
                  enableAddUndoStack: !1,
                  enableHint: !1,
                  enableInput: !0
                }), $e(n), n[n.currentMode].element.querySelectorAll(".vditor-".concat(n.currentMode, "__preview[data-render='2']")).forEach(function(p) {
                  we(p, n);
                }), this[n.currentMode].undoStack.length > 1 ? m(n.toolbar.elements, ["undo"]) : w(n.toolbar.elements, ["undo"]), this[n.currentMode].redoStack.length !== 0 ? m(n.toolbar.elements, ["redo"]) : w(n.toolbar.elements, ["redo"]);
              }, e.prototype.resetStack = function() {
                this.ir = {
                  hasUndo: !1,
                  lastText: "",
                  redoStack: [],
                  undoStack: []
                }, this.sv = {
                  hasUndo: !1,
                  lastText: "",
                  redoStack: [],
                  undoStack: []
                }, this.wysiwyg = {
                  hasUndo: !1,
                  lastText: "",
                  redoStack: [],
                  undoStack: []
                };
              }, e.prototype.addCaret = function(t, n) {
                n === void 0 && (n = !1);
                var r;
                if (getSelection().rangeCount !== 0 && !t[t.currentMode].element.querySelector("wbr")) {
                  var i = getSelection().getRangeAt(0);
                  if (t[t.currentMode].element.contains(i.startContainer)) {
                    r = i.cloneRange();
                    var a = document.createElement("span");
                    a.className = "vditor-wbr", i.insertNode(a);
                  }
                }
                var o = t[t.currentMode].element.cloneNode(!0);
                o.querySelectorAll(".vditor-".concat(t.currentMode, "__preview[data-render='1']")).forEach(function(y) {
                  y.firstElementChild && (y.firstElementChild.classList.contains("language-echarts") || y.firstElementChild.classList.contains("language-plantuml") || y.firstElementChild.classList.contains("language-mindmap") ? (y.firstElementChild.removeAttribute("_echarts_instance_"), y.firstElementChild.removeAttribute("data-processed"), y.firstElementChild.innerHTML = y.previousElementSibling.firstElementChild.innerHTML, y.setAttribute("data-render", "2")) : y.firstElementChild.classList.contains("language-math") && (y.setAttribute("data-render", "2"), y.firstElementChild.textContent = y.firstElementChild.getAttribute("data-math"), y.firstElementChild.removeAttribute("data-math")));
                });
                var p = o.innerHTML;
                return t[t.currentMode].element.querySelectorAll(".vditor-wbr").forEach(function(y) {
                  y.remove();
                }), n && r && (0, M.Hc)(r), p.replace('<span class="vditor-wbr"></span>', "<wbr>");
              }, e;
            }()
          ), Oi = Y(673), Ni = (
            /** @class */
            function() {
              function e(t) {
                this.defaultOptions = {
                  rtl: !1,
                  after: void 0,
                  cache: {
                    enable: !0
                  },
                  cdn: E.g.CDN,
                  classes: {
                    preview: ""
                  },
                  comment: {
                    enable: !1
                  },
                  counter: {
                    enable: !1,
                    type: "markdown"
                  },
                  customRenders: [],
                  debugger: !1,
                  fullscreen: {
                    index: 90
                  },
                  height: "auto",
                  hint: {
                    delay: 200,
                    emoji: {
                      "+1": "👍",
                      "-1": "👎",
                      confused: "😕",
                      eyes: "👀️",
                      heart: "❤️",
                      rocket: "🚀️",
                      smile: "😄",
                      tada: "🎉️"
                    },
                    emojiPath: "".concat(E.g.CDN, "/dist/images/emoji"),
                    extend: [],
                    parse: !0
                  },
                  icon: "ant",
                  lang: "zh_CN",
                  mode: "ir",
                  outline: {
                    enable: !1,
                    position: "left"
                  },
                  placeholder: "",
                  preview: {
                    actions: ["desktop", "tablet", "mobile", "mp-wechat", "zhihu"],
                    delay: 1e3,
                    hljs: E.g.HLJS_OPTIONS,
                    markdown: E.g.MARKDOWN_OPTIONS,
                    math: E.g.MATH_OPTIONS,
                    maxWidth: 800,
                    mode: "both",
                    theme: E.g.THEME_OPTIONS,
                    render: {
                      media: {
                        enable: !0
                      }
                    }
                  },
                  link: {
                    isOpen: !0
                  },
                  image: {
                    isPreview: !0
                  },
                  resize: {
                    enable: !1,
                    position: "bottom"
                  },
                  theme: "classic",
                  toolbar: [
                    "emoji",
                    "headings",
                    "bold",
                    "italic",
                    "strike",
                    "link",
                    "|",
                    "list",
                    "ordered-list",
                    "check",
                    "outdent",
                    "indent",
                    "|",
                    "quote",
                    "line",
                    "code",
                    "inline-code",
                    "insert-before",
                    "insert-after",
                    "|",
                    "upload",
                    "record",
                    "table",
                    "|",
                    "undo",
                    "redo",
                    "|",
                    "fullscreen",
                    "edit-mode",
                    {
                      name: "more",
                      toolbar: [
                        "both",
                        "code-theme",
                        "content-theme",
                        "export",
                        "outline",
                        "preview",
                        "devtools",
                        "info",
                        "help"
                      ]
                    }
                  ],
                  toolbarConfig: {
                    hide: !1,
                    pin: !1
                  },
                  typewriterMode: !1,
                  undoDelay: 800,
                  upload: {
                    extraData: {},
                    fieldName: "file[]",
                    filename: function(n) {
                      return n.replace(/\W/g, "");
                    },
                    linkToImgUrl: "",
                    max: 10 * 1024 * 1024,
                    multiple: !0,
                    url: "",
                    withCredentials: !1
                  },
                  value: "",
                  width: "auto"
                }, this.options = t;
              }
              return e.prototype.merge = function() {
                var t, n, r, i, a, o, p, y, f;
                this.options && (this.options.toolbar ? this.options.toolbar = this.mergeToolbar(this.options.toolbar) : this.options.toolbar = this.mergeToolbar(this.defaultOptions.toolbar), !((n = (t = this.options.preview) === null || t === void 0 ? void 0 : t.theme) === null || n === void 0) && n.list && (this.defaultOptions.preview.theme.list = this.options.preview.theme.list), !((a = (i = (r = this.options.preview) === null || r === void 0 ? void 0 : r.render) === null || i === void 0 ? void 0 : i.media) === null || a === void 0) && a.enable && (this.defaultOptions.preview.render.media.enable = this.options.preview.render.media.enable), !((o = this.options.hint) === null || o === void 0) && o.emoji && (this.defaultOptions.hint.emoji = this.options.hint.emoji), this.options.comment && (this.defaultOptions.comment = this.options.comment), this.options.cdn && (!((y = (p = this.options.preview) === null || p === void 0 ? void 0 : p.theme) === null || y === void 0) && y.path || (this.defaultOptions.preview.theme.path = "".concat(this.options.cdn, "/dist/css/content-theme")), !((f = this.options.hint) === null || f === void 0) && f.emojiPath || (this.defaultOptions.hint.emojiPath = "".concat(this.options.cdn, "/dist/images/emoji"))));
                var S = (0, Oi.T)(this.defaultOptions, this.options);
                if (S.cache.enable && !S.cache.id)
                  throw new Error("need options.cache.id, see https://ld246.com/article/1549638745630#options");
                return S;
              }, e.prototype.mergeToolbar = function(t) {
                var n = this, r = [
                  {
                    icon: '<svg><use xlink:href="#vditor-icon-export"></use></svg>',
                    name: "export",
                    tipPosition: "ne"
                  },
                  {
                    hotkey: "⌘E",
                    icon: '<svg><use xlink:href="#vditor-icon-emoji"></use></svg>',
                    name: "emoji",
                    tipPosition: "ne"
                  },
                  {
                    hotkey: "⌘H",
                    icon: '<svg><use xlink:href="#vditor-icon-headings"></use></svg>',
                    name: "headings",
                    tipPosition: "ne"
                  },
                  {
                    hotkey: "⌘B",
                    icon: '<svg><use xlink:href="#vditor-icon-bold"></use></svg>',
                    name: "bold",
                    prefix: "**",
                    suffix: "**",
                    tipPosition: "ne"
                  },
                  {
                    hotkey: "⌘I",
                    icon: '<svg><use xlink:href="#vditor-icon-italic"></use></svg>',
                    name: "italic",
                    prefix: "*",
                    suffix: "*",
                    tipPosition: "ne"
                  },
                  {
                    hotkey: "⌘D",
                    icon: '<svg><use xlink:href="#vditor-icon-strike"></use></svg>',
                    name: "strike",
                    prefix: "~~",
                    suffix: "~~",
                    tipPosition: "ne"
                  },
                  {
                    hotkey: "⌘K",
                    icon: '<svg><use xlink:href="#vditor-icon-link"></use></svg>',
                    name: "link",
                    prefix: "[",
                    suffix: "](https://)",
                    tipPosition: "n"
                  },
                  {
                    name: "|"
                  },
                  {
                    hotkey: "⌘L",
                    icon: '<svg><use xlink:href="#vditor-icon-list"></use></svg>',
                    name: "list",
                    prefix: "* ",
                    tipPosition: "n"
                  },
                  {
                    hotkey: "⌘O",
                    icon: '<svg><use xlink:href="#vditor-icon-ordered-list"></use></svg>',
                    name: "ordered-list",
                    prefix: "1. ",
                    tipPosition: "n"
                  },
                  {
                    hotkey: "⌘J",
                    icon: '<svg><use xlink:href="#vditor-icon-check"></use></svg>',
                    name: "check",
                    prefix: "* [ ] ",
                    tipPosition: "n"
                  },
                  {
                    hotkey: "⇧⌘I",
                    icon: '<svg><use xlink:href="#vditor-icon-outdent"></use></svg>',
                    name: "outdent",
                    tipPosition: "n"
                  },
                  {
                    hotkey: "⇧⌘O",
                    icon: '<svg><use xlink:href="#vditor-icon-indent"></use></svg>',
                    name: "indent",
                    tipPosition: "n"
                  },
                  {
                    name: "|"
                  },
                  {
                    hotkey: "⌘;",
                    icon: '<svg><use xlink:href="#vditor-icon-quote"></use></svg>',
                    name: "quote",
                    prefix: "> ",
                    tipPosition: "n"
                  },
                  {
                    hotkey: "⇧⌘H",
                    icon: '<svg><use xlink:href="#vditor-icon-line"></use></svg>',
                    name: "line",
                    prefix: "***",
                    tipPosition: "n"
                  },
                  {
                    hotkey: "⌘U",
                    icon: '<svg><use xlink:href="#vditor-icon-code"></use></svg>',
                    name: "code",
                    prefix: "```",
                    suffix: "\n```",
                    tipPosition: "n"
                  },
                  {
                    hotkey: "⌘G",
                    icon: '<svg><use xlink:href="#vditor-icon-inline-code"></use></svg>',
                    name: "inline-code",
                    prefix: "`",
                    suffix: "`",
                    tipPosition: "n"
                  },
                  {
                    hotkey: "⇧⌘B",
                    icon: '<svg><use xlink:href="#vditor-icon-before"></use></svg>',
                    name: "insert-before",
                    tipPosition: "n"
                  },
                  {
                    hotkey: "⇧⌘E",
                    icon: '<svg><use xlink:href="#vditor-icon-after"></use></svg>',
                    name: "insert-after",
                    tipPosition: "n"
                  },
                  {
                    name: "|"
                  },
                  {
                    icon: '<svg><use xlink:href="#vditor-icon-upload"></use></svg>',
                    name: "upload",
                    tipPosition: "n"
                  },
                  {
                    icon: '<svg><use xlink:href="#vditor-icon-record"></use></svg>',
                    name: "record",
                    tipPosition: "n"
                  },
                  {
                    hotkey: "⌘M",
                    icon: '<svg><use xlink:href="#vditor-icon-table"></use></svg>',
                    name: "table",
                    prefix: "| col1",
                    suffix: ` | col2 | col3 |
| --- | --- | --- |
|  |  |  |
|  |  |  |`,
                    tipPosition: "n"
                  },
                  {
                    name: "|"
                  },
                  {
                    hotkey: "⌘Z",
                    icon: '<svg><use xlink:href="#vditor-icon-undo"></use></svg>',
                    name: "undo",
                    tipPosition: "nw"
                  },
                  {
                    hotkey: "⌘Y",
                    icon: '<svg><use xlink:href="#vditor-icon-redo"></use></svg>',
                    name: "redo",
                    tipPosition: "nw"
                  },
                  {
                    name: "|"
                  },
                  {
                    icon: '<svg><use xlink:href="#vditor-icon-more"></use></svg>',
                    name: "more",
                    tipPosition: "e"
                  },
                  {
                    hotkey: "⌘'",
                    icon: '<svg><use xlink:href="#vditor-icon-fullscreen"></use></svg>',
                    name: "fullscreen",
                    tipPosition: "nw"
                  },
                  {
                    icon: '<svg><use xlink:href="#vditor-icon-edit"></use></svg>',
                    name: "edit-mode",
                    tipPosition: "nw"
                  },
                  {
                    hotkey: "⌘P",
                    icon: '<svg><use xlink:href="#vditor-icon-both"></use></svg>',
                    name: "both",
                    tipPosition: "nw"
                  },
                  {
                    icon: '<svg><use xlink:href="#vditor-icon-preview"></use></svg>',
                    name: "preview",
                    tipPosition: "nw"
                  },
                  {
                    icon: '<svg><use xlink:href="#vditor-icon-align-center"></use></svg>',
                    name: "outline",
                    tipPosition: "nw"
                  },
                  {
                    icon: '<svg><use xlink:href="#vditor-icon-theme"></use></svg>',
                    name: "content-theme",
                    tipPosition: "nw"
                  },
                  {
                    icon: '<svg><use xlink:href="#vditor-icon-code-theme"></use></svg>',
                    name: "code-theme",
                    tipPosition: "nw"
                  },
                  {
                    icon: '<svg><use xlink:href="#vditor-icon-bug"></use></svg>',
                    name: "devtools",
                    tipPosition: "nw"
                  },
                  {
                    icon: '<svg><use xlink:href="#vditor-icon-info"></use></svg>',
                    name: "info",
                    tipPosition: "nw"
                  },
                  {
                    icon: '<svg><use xlink:href="#vditor-icon-help"></use></svg>',
                    name: "help",
                    tipPosition: "nw"
                  },
                  {
                    name: "br"
                  }
                ], i = [];
                return t.forEach(function(a) {
                  var o = a;
                  r.forEach(function(p) {
                    typeof a == "string" && p.name === a && (o = p), typeof a == "object" && p.name === a.name && (o = Object.assign({}, p, a));
                  }), a.toolbar && (o.toolbar = n.mergeToolbar(a.toolbar)), i.push(o);
                }), i;
              }, e;
            }()
          ), Ri = (
            /** @class */
            function() {
              function e(t) {
                var n = this;
                this.composingLock = !1, this.commentIds = [];
                var r = document.createElement("div");
                r.className = "vditor-wysiwyg", r.innerHTML = '<pre class="vditor-reset" placeholder="'.concat(t.options.placeholder, `"
 contenteditable="true" spellcheck="false"></pre>
<div class="vditor-panel vditor-panel--none"></div>
<div class="vditor-panel vditor-panel--none">
    <button type="button" aria-label="`).concat(window.VditorI18n.comment, `" class="vditor-icon vditor-tooltipped vditor-tooltipped__n">
        <svg><use xlink:href="#vditor-icon-comment"></use></svg>
    </button>
</div>`), this.element = r.firstElementChild, this.popover = r.firstElementChild.nextElementSibling, this.selectPopover = r.lastElementChild, this.bindEvent(t), Rt(t, this.element), un(t, this.element), It(t, this.element), Ut(t, this.element), Vt(t, this.element), Pt(t, this.element), jt(t, this.element, this.copy), Bt(t, this.element, this.copy), t.options.comment.enable && (this.selectPopover.querySelector("button").onclick = function() {
                  var i = Lute.NewNodeID(), a = getSelection().getRangeAt(0), o = a.cloneRange(), p = a.extractContents(), y, f, S = !1, T = !1;
                  p.childNodes.forEach(function(O, U) {
                    var j = !1;
                    if (O.nodeType === 3 ? j = !0 : O.classList.contains("vditor-comment") ? O.classList.contains("vditor-comment") && O.setAttribute("data-cmtids", O.getAttribute("data-cmtids") + " " + i) : j = !0, j)
                      if (O.nodeType !== 3 && O.getAttribute("data-block") === "0" && U === 0 && o.startOffset > 0)
                        O.innerHTML = '<span class="vditor-comment" data-cmtids="'.concat(i, '">').concat(O.innerHTML, "</span>"), y = O;
                      else if (O.nodeType !== 3 && O.getAttribute("data-block") === "0" && U === p.childNodes.length - 1 && o.endOffset < o.endContainer.textContent.length)
                        O.innerHTML = '<span class="vditor-comment" data-cmtids="'.concat(i, '">').concat(O.innerHTML, "</span>"), f = O;
                      else if (O.nodeType !== 3 && O.getAttribute("data-block") === "0")
                        U === 0 ? S = !0 : U === p.childNodes.length - 1 && (T = !0), O.innerHTML = '<span class="vditor-comment" data-cmtids="'.concat(i, '">').concat(O.innerHTML, "</span>");
                      else {
                        var R = document.createElement("span");
                        R.classList.add("vditor-comment"), R.setAttribute("data-cmtids", i), O.parentNode.insertBefore(R, O), R.appendChild(O);
                      }
                  });
                  var P = (0, s.F9)(o.startContainer);
                  P && (y ? (P.insertAdjacentHTML("beforeend", y.innerHTML), y.remove()) : P.textContent.trim().replace(E.g.ZWSP, "") === "" && S && P.remove());
                  var N = (0, s.F9)(o.endContainer);
                  N && (f ? (N.insertAdjacentHTML("afterbegin", f.innerHTML), f.remove()) : N.textContent.trim().replace(E.g.ZWSP, "") === "" && T && N.remove()), a.insertNode(p), t.options.comment.add(i, a.toString(), n.getComments(t, !0)), ce(t, {
                    enableAddUndoStack: !0,
                    enableHint: !1,
                    enableInput: !1
                  }), n.hideComment();
                });
              }
              return e.prototype.getComments = function(t, n) {
                var r = this;
                if (n === void 0 && (n = !1), t.currentMode === "wysiwyg" && t.options.comment.enable) {
                  this.commentIds = [], this.element.querySelectorAll(".vditor-comment").forEach(function(a) {
                    r.commentIds = r.commentIds.concat(a.getAttribute("data-cmtids").split(" "));
                  }), this.commentIds = Array.from(new Set(this.commentIds));
                  var i = [];
                  if (n)
                    return this.commentIds.forEach(function(a) {
                      i.push({
                        id: a,
                        top: r.element.querySelector('.vditor-comment[data-cmtids="'.concat(a, '"]')).offsetTop
                      });
                    }), i;
                } else
                  return [];
              }, e.prototype.triggerRemoveComment = function(t) {
                var n = function(a, o) {
                  var p = new Set(o);
                  return a.filter(function(y) {
                    return !p.has(y);
                  });
                };
                if (t.currentMode === "wysiwyg" && t.options.comment.enable && t.wysiwyg.commentIds.length > 0) {
                  var r = JSON.parse(JSON.stringify(this.commentIds));
                  this.getComments(t);
                  var i = n(r, this.commentIds);
                  i.length > 0 && t.options.comment.remove(i);
                }
              }, e.prototype.showComment = function() {
                var t = (0, M.Ny)(this.element);
                this.selectPopover.setAttribute("style", "left:".concat(t.left, "px;display:block;top:").concat(Math.max(-8, t.top - 21), "px"));
              }, e.prototype.hideComment = function() {
                this.selectPopover.setAttribute("style", "display:none");
              }, e.prototype.unbindListener = function() {
                window.removeEventListener("scroll", this.scrollListener);
              }, e.prototype.copy = function(t, n) {
                var r = getSelection().getRangeAt(0);
                if (r.toString() !== "") {
                  t.stopPropagation(), t.preventDefault();
                  var i = (0, s.lG)(r.startContainer, "CODE"), a = (0, s.lG)(r.endContainer, "CODE");
                  if (i && a && a.isSameNode(i)) {
                    var o = "";
                    i.parentElement.tagName === "PRE" ? o = r.toString() : o = "`" + r.toString() + "`", t.clipboardData.setData("text/plain", o), t.clipboardData.setData("text/html", "");
                    return;
                  }
                  var p = (0, s.lG)(r.startContainer, "A"), y = (0, s.lG)(r.endContainer, "A");
                  if (p && y && y.isSameNode(p)) {
                    var f = p.getAttribute("title") || "";
                    f && (f = ' "'.concat(f, '"')), t.clipboardData.setData("text/plain", "[".concat(r.toString(), "](").concat(p.getAttribute("href")).concat(f, ")")), t.clipboardData.setData("text/html", "");
                    return;
                  }
                  var S = document.createElement("div");
                  S.appendChild(r.cloneContents()), t.clipboardData.setData("text/plain", n.lute.VditorDOM2Md(S.innerHTML).trim()), t.clipboardData.setData("text/html", "");
                }
              }, e.prototype.bindEvent = function(t) {
                var n = this;
                this.unbindListener(), window.addEventListener("scroll", this.scrollListener = function() {
                  if (d(t, ["hint"]), !(n.popover.style.display !== "block" || n.selectPopover.style.display !== "block")) {
                    var r = parseInt(n.popover.getAttribute("data-top"), 10);
                    if (t.options.height !== "auto") {
                      if (t.options.toolbarConfig.pin && t.toolbar.element.getBoundingClientRect().top === 0) {
                        var i = Math.max(window.scrollY - t.element.offsetTop - 8, Math.min(r - t.wysiwyg.element.scrollTop, n.element.clientHeight - 21)) + "px";
                        n.popover.style.display === "block" && (n.popover.style.top = i), n.selectPopover.style.display === "block" && (n.selectPopover.style.top = i);
                      }
                      return;
                    } else if (!t.options.toolbarConfig.pin)
                      return;
                    var a = Math.max(r, window.scrollY - t.element.offsetTop - 8) + "px";
                    n.popover.style.display === "block" && (n.popover.style.top = a), n.selectPopover.style.display === "block" && (n.selectPopover.style.top = a);
                  }
                }), this.element.addEventListener("scroll", function() {
                  if (d(t, ["hint"]), t.options.comment && t.options.comment.enable && t.options.comment.scroll && t.options.comment.scroll(t.wysiwyg.element.scrollTop), n.popover.style.display === "block") {
                    var r = parseInt(n.popover.getAttribute("data-top"), 10) - t.wysiwyg.element.scrollTop, i = -8;
                    t.options.toolbarConfig.pin && t.toolbar.element.getBoundingClientRect().top === 0 && (i = window.scrollY - t.element.offsetTop + i);
                    var a = Math.max(i, Math.min(r, n.element.clientHeight - 21)) + "px";
                    n.popover.style.top = a, n.selectPopover.style.top = a;
                  }
                }), this.element.addEventListener("paste", function(r) {
                  kt(t, r, {
                    pasteCode: function(i) {
                      var a = (0, M.zh)(t), o = document.createElement("template");
                      o.innerHTML = i, a.insertNode(o.content.cloneNode(!0));
                      var p = (0, s.a1)(a.startContainer, "data-block", "0");
                      p ? p.outerHTML = t.lute.SpinVditorDOM(p.outerHTML) : t.wysiwyg.element.innerHTML = t.lute.SpinVditorDOM(t.wysiwyg.element.innerHTML), (0, M.ib)(t.wysiwyg.element, a);
                    }
                  });
                }), this.element.addEventListener("compositionstart", function() {
                  n.composingLock = !0;
                }), this.element.addEventListener("compositionend", function(r) {
                  var i = (0, k.W)(getSelection().getRangeAt(0).startContainer);
                  if (i && i.textContent === "") {
                    je(t);
                    return;
                  }
                  (0, l.vU)() || St(t, getSelection().getRangeAt(0).cloneRange(), r), n.composingLock = !1;
                }), this.element.addEventListener("input", function(r) {
                  if (!(r.inputType === "deleteByDrag" || r.inputType === "insertFromDrop")) {
                    if (n.preventInput) {
                      n.preventInput = !1, ce(t);
                      return;
                    }
                    if (n.composingLock || r.data === "‘" || r.data === "“" || r.data === "《") {
                      ce(t);
                      return;
                    }
                    var i = getSelection().getRangeAt(0), a = (0, s.F9)(i.startContainer);
                    if (a || (Dt(t, i), a = (0, s.F9)(i.startContainer)), !!a) {
                      for (var o = (0, M.im)(a, t.wysiwyg.element, i).start, p = !0, y = o - 1; y > a.textContent.substr(0, o).lastIndexOf(`
`); y--)
                        if (a.textContent.charAt(y) !== " " && // 多个 tab 前删除不形成代码块 https://github.com/Vanessa219/vditor/issues/162 1
                        a.textContent.charAt(y) !== "	") {
                          p = !1;
                          break;
                        }
                      o === 0 && (p = !1);
                      for (var f = !0, y = o - 1; y < a.textContent.length; y++)
                        if (a.textContent.charAt(y) !== " " && a.textContent.charAt(y) !== `
`) {
                          f = !1;
                          break;
                        }
                      f && /^#{1,6} $/.test(a.textContent) && (f = !1);
                      var S = (0, k.W)(getSelection().getRangeAt(0).startContainer);
                      if (S && S.textContent === "" && (je(t), S.remove()), p && a.getAttribute("data-type") !== "code-block" || f || zt(a.innerHTML) || qt(a.innerHTML) && a.previousElementSibling) {
                        typeof t.options.input == "function" && t.options.input(H(t));
                        return;
                      }
                      r.inputType === "insertParagraph" && n.element.innerHTML === "<p><br></p><p><br></p>" && a.previousElementSibling.remove(), St(t, i, r);
                    }
                  }
                }), this.element.addEventListener("click", function(r) {
                  if (r.target.tagName === "INPUT") {
                    var i = r.target;
                    i.checked ? i.setAttribute("checked", "checked") : i.removeAttribute("checked"), n.preventInput = !0, getSelection().rangeCount > 0 && (0, M.Hc)(getSelection().getRangeAt(0)), ce(t);
                    return;
                  }
                  if (r.target.tagName === "IMG" && // plantuml 图片渲染不进行提示
                  !r.target.parentElement.classList.contains("vditor-wysiwyg__preview")) {
                    r.target.getAttribute("data-type") === "link-ref" ? ln(t, r.target) : sr(r, t);
                    return;
                  }
                  var a = (0, s.lG)(r.target, "A");
                  if (a) {
                    t.options.link.click ? t.options.link.click(a) : t.options.link.isOpen && window.open(a.getAttribute("href")), r.preventDefault();
                    return;
                  }
                  var o = (0, M.zh)(t);
                  if (r.target.isEqualNode(n.element) && n.element.lastElementChild && o.collapsed) {
                    var p = n.element.lastElementChild.getBoundingClientRect();
                    r.y > p.top + p.height && (n.element.lastElementChild.tagName === "P" && n.element.lastElementChild.textContent.trim().replace(E.g.ZWSP, "") === "" ? (o.selectNodeContents(n.element.lastElementChild), o.collapse(!1)) : (n.element.insertAdjacentHTML("beforeend", '<p data-block="0">'.concat(E.g.ZWSP, "<wbr></p>")), (0, M.ib)(n.element, o)));
                  }
                  Ze(t);
                  var y = (0, s.fb)(r.target, "vditor-wysiwyg__preview");
                  y || (y = (0, s.fb)((0, M.zh)(t).startContainer, "vditor-wysiwyg__preview")), y && st(y, t), yt(r, t);
                }), this.element.addEventListener("keyup", function(r) {
                  if (!(r.isComposing || (0, l.yl)(r))) {
                    r.key === "Enter" && be(t), (r.key === "Backspace" || r.key === "Delete") && t.wysiwyg.element.innerHTML !== "" && t.wysiwyg.element.childNodes.length === 1 && t.wysiwyg.element.firstElementChild && t.wysiwyg.element.firstElementChild.tagName === "P" && t.wysiwyg.element.firstElementChild.childElementCount === 0 && (t.wysiwyg.element.textContent === "" || t.wysiwyg.element.textContent === `
`) && (t.wysiwyg.element.innerHTML = "");
                    var i = (0, M.zh)(t);
                    if (r.key === "Backspace" && (0, l.vU)() && i.startContainer.textContent === `
` && i.startOffset === 1 && (i.startContainer.textContent = ""), Dt(t, i), Ze(t), !(r.key !== "ArrowDown" && r.key !== "ArrowRight" && r.key !== "Backspace" && r.key !== "ArrowLeft" && r.key !== "ArrowUp")) {
                      (r.key === "ArrowLeft" || r.key === "ArrowRight") && t.hint.render(t);
                      var a = (0, s.fb)(i.startContainer, "vditor-wysiwyg__preview");
                      if (!a && i.startContainer.nodeType !== 3 && i.startOffset > 0) {
                        var o = i.startContainer;
                        o.classList.contains("vditor-wysiwyg__block") && (a = o.lastElementChild);
                      }
                      if (a) {
                        var p = a.previousElementSibling;
                        if (p.style.display === "none") {
                          r.key === "ArrowDown" || r.key === "ArrowRight" ? st(a, t) : st(a, t, !1);
                          return;
                        }
                        var y = a.previousElementSibling;
                        if (y.tagName === "PRE" && (y = y.firstElementChild), r.key === "ArrowDown" || r.key === "ArrowRight") {
                          var o = a.parentElement, f = tr(o);
                          if (f && f.nodeType !== 3) {
                            var S = f.querySelector(".vditor-wysiwyg__preview");
                            if (S) {
                              st(S, t);
                              return;
                            }
                          }
                          if (f.nodeType === 3) {
                            for (; f.textContent.length === 0 && f.nextSibling; )
                              f = f.nextSibling;
                            i.setStart(f, 1);
                          } else
                            i.setStart(f.firstChild, 0);
                        } else
                          i.selectNodeContents(y), i.collapse(!1);
                      }
                    }
                  }
                });
              }, e;
            }()
          ), Ii = function() {
            var e = function(t, n) {
              return e = Object.setPrototypeOf || { __proto__: [] } instanceof Array && function(r, i) {
                r.__proto__ = i;
              } || function(r, i) {
                for (var a in i)
                  Object.prototype.hasOwnProperty.call(i, a) && (r[a] = i[a]);
              }, e(t, n);
            };
            return function(t, n) {
              if (typeof n != "function" && n !== null)
                throw new TypeError("Class extends value " + String(n) + " is not a constructor or null");
              e(t, n);
              function r() {
                this.constructor = t;
              }
              t.prototype = n === null ? Object.create(n) : (r.prototype = n.prototype, new r());
            };
          }(), Pi = (
            /** @class */
            function(e) {
              Ii(t, e);
              function t(n, r) {
                var i = e.call(this) || this;
                if (i.isDestroyed = !1, i.version = E.H, typeof n == "string") {
                  if (r ? r.cache ? r.cache.id || (r.cache.id = "vditor".concat(n)) : r.cache = { id: "vditor".concat(n) } : r = {
                    cache: {
                      id: "vditor".concat(n)
                    }
                  }, !document.getElementById(n))
                    return i.showErrorTip("Failed to get element by id: ".concat(n)), i;
                  n = document.getElementById(n);
                }
                var a = new Ni(r), o = a.merge();
                if (o.i18n)
                  window.VditorI18n = o.i18n, i.init(n, o);
                else if (["de_DE", "en_US", "es_ES", "fr_FR", "ja_JP", "ko_KR", "pt_BR", "ru_RU", "sv_SE", "vi_VN", "zh_CN", "zh_TW"].includes(o.lang)) {
                  var p = "vditorI18nScript", y = p + o.lang;
                  document.querySelectorAll('head script[id^="'.concat(p, '"]')).forEach(function(f) {
                    f.id !== y && document.head.removeChild(f);
                  }), (0, A.G)("".concat(o.cdn, "/dist/js/i18n/").concat(o.lang, ".js"), y).then(function() {
                    i.init(n, o);
                  }).catch(function(f) {
                    i.showErrorTip("GET ".concat(o.cdn, "/dist/js/i18n/").concat(o.lang, ".js net::ERR_ABORTED 404 (Not Found)"));
                  });
                } else
                  throw new Error("options.lang error, see https://ld246.com/article/1549638745630#options");
                return i;
              }
              return t.prototype.showErrorTip = function(n) {
                var r = new Wn();
                document.body.appendChild(r.element), r.show(n, 0);
              }, t.prototype.updateToolbarConfig = function(n) {
                this.vditor.toolbar.updateConfig(this.vditor, n);
              }, t.prototype.setTheme = function(n, r, i, a) {
                this.vditor.options.theme = n, de(this.vditor), r && (this.vditor.options.preview.theme.current = r, (0, J.Z)(r, a || this.vditor.options.preview.theme.path)), i && (this.vditor.options.preview.hljs.style = i, (0, Fn.Y)(i, this.vditor.options.cdn));
              }, t.prototype.getValue = function() {
                return H(this.vditor);
              }, t.prototype.getCurrentMode = function() {
                return this.vditor.currentMode;
              }, t.prototype.focus = function() {
                this.vditor.currentMode === "sv" ? this.vditor.sv.element.focus() : this.vditor.currentMode === "wysiwyg" ? this.vditor.wysiwyg.element.focus() : this.vditor.currentMode === "ir" && this.vditor.ir.element.focus();
              }, t.prototype.blur = function() {
                this.vditor.currentMode === "sv" ? this.vditor.sv.element.blur() : this.vditor.currentMode === "wysiwyg" ? this.vditor.wysiwyg.element.blur() : this.vditor.currentMode === "ir" && this.vditor.ir.element.blur();
              }, t.prototype.disabled = function() {
                d(this.vditor, ["subToolbar", "hint", "popover"]), w(this.vditor.toolbar.elements, E.g.EDIT_TOOLBARS.concat(["undo", "redo", "fullscreen", "edit-mode"])), this.vditor[this.vditor.currentMode].element.setAttribute("contenteditable", "false");
              }, t.prototype.enable = function() {
                m(this.vditor.toolbar.elements, E.g.EDIT_TOOLBARS.concat(["undo", "redo", "fullscreen", "edit-mode"])), this.vditor.undo.resetIcon(this.vditor), this.vditor[this.vditor.currentMode].element.setAttribute("contenteditable", "true");
              }, t.prototype.getSelection = function() {
                if (this.vditor.currentMode === "wysiwyg")
                  return ct(this.vditor.wysiwyg.element);
                if (this.vditor.currentMode === "sv")
                  return ct(this.vditor.sv.element);
                if (this.vditor.currentMode === "ir")
                  return ct(this.vditor.ir.element);
              }, t.prototype.renderPreview = function(n) {
                this.vditor.preview.render(this.vditor, n);
              }, t.prototype.getCursorPosition = function() {
                return (0, M.Ny)(this.vditor[this.vditor.currentMode].element);
              }, t.prototype.isUploading = function() {
                return this.vditor.upload.isUploading;
              }, t.prototype.clearCache = function() {
                this.vditor.options.cache.enable && (0, l.pK)() && localStorage.removeItem(this.vditor.options.cache.id);
              }, t.prototype.disabledCache = function() {
                this.vditor.options.cache.enable = !1;
              }, t.prototype.enableCache = function() {
                if (!this.vditor.options.cache.id)
                  throw new Error("need options.cache.id, see https://ld246.com/article/1549638745630#options");
                this.vditor.options.cache.enable = !0;
              }, t.prototype.html2md = function(n) {
                return this.vditor.lute.HTML2Md(n);
              }, t.prototype.exportJSON = function(n) {
                return this.vditor.lute.RenderJSON(n);
              }, t.prototype.getHTML = function() {
                return Un(this.vditor);
              }, t.prototype.tip = function(n, r) {
                this.vditor.tip.show(n, r);
              }, t.prototype.setPreviewMode = function(n) {
                Jt(n, this.vditor);
              }, t.prototype.deleteValue = function() {
                window.getSelection().isCollapsed || document.execCommand("delete", !1);
              }, t.prototype.updateValue = function(n) {
                document.execCommand("insertHTML", !1, n);
              }, t.prototype.insertValue = function(n, r) {
                r === void 0 && (r = !0);
                var i = (0, M.zh)(this.vditor);
                i.collapse(!0);
                var a = document.createElement("template");
                a.innerHTML = n, i.insertNode(a.content.cloneNode(!0)), i.collapse(!1), this.vditor.currentMode === "sv" ? (this.vditor.sv.preventInput = !0, r && oe(this.vditor)) : this.vditor.currentMode === "wysiwyg" ? r && St(this.vditor, getSelection().getRangeAt(0)) : this.vditor.currentMode === "ir" && (this.vditor.ir.preventInput = !0, r && Ke(this.vditor, getSelection().getRangeAt(0), !0));
              }, t.prototype.insertMD = function(n) {
                this.vditor.currentMode === "ir" ? (0, M.oC)(this.vditor.lute.Md2VditorIRDOM(n), this.vditor) : this.vditor.currentMode === "wysiwyg" ? (0, M.oC)(this.vditor.lute.Md2VditorDOM(n), this.vditor) : Wt(this.vditor, n), this.vditor.outline.render(this.vditor), Q(this.vditor);
              }, t.prototype.setValue = function(n, r) {
                var i = this;
                r === void 0 && (r = !1), this.vditor.currentMode === "sv" ? (this.vditor.sv.element.innerHTML = "<div data-block='0'>".concat(this.vditor.lute.SpinVditorSVDOM(n), "</div>"), ve(this.vditor, {
                  enableAddUndoStack: !0,
                  enableHint: !1,
                  enableInput: !1
                })) : this.vditor.currentMode === "wysiwyg" ? cn(this.vditor, n, {
                  enableAddUndoStack: !0,
                  enableHint: !1,
                  enableInput: !1
                }) : (this.vditor.ir.element.innerHTML = this.vditor.lute.Md2VditorIRDOM(n), this.vditor.ir.element.querySelectorAll(".vditor-ir__preview[data-render='2']").forEach(function(a) {
                  we(a, i.vditor);
                }), We(this.vditor, {
                  enableAddUndoStack: !0,
                  enableHint: !1,
                  enableInput: !1
                })), this.vditor.outline.render(this.vditor), n || (d(this.vditor, ["emoji", "headings", "submenu", "hint"]), this.vditor.wysiwyg.popover && (this.vditor.wysiwyg.popover.style.display = "none"), this.clearCache()), r && this.clearStack();
              }, t.prototype.insertEmptyBlock = function(n) {
                ut(this.vditor, n);
              }, t.prototype.clearStack = function() {
                this.vditor.undo.clearStack(this.vditor), this.vditor.undo.addToUndoStack(this.vditor);
              }, t.prototype.destroy = function() {
                this.vditor.element.innerHTML = this.vditor.originalInnerHTML, this.vditor.element.classList.remove("vditor"), this.vditor.element.removeAttribute("style");
                var n = document.getElementById("vditorIconScript");
                n && n.remove(), this.clearCache(), nn(), this.vditor.wysiwyg.unbindListener(), this.vditor.options.after = void 0, this.isDestroyed = !0;
              }, t.prototype.getCommentIds = function() {
                return this.vditor.currentMode !== "wysiwyg" ? [] : this.vditor.wysiwyg.getComments(this.vditor, !0);
              }, t.prototype.hlCommentIds = function(n) {
                if (this.vditor.currentMode === "wysiwyg") {
                  var r = function(i) {
                    i.classList.remove("vditor-comment--hover"), n.forEach(function(a) {
                      i.getAttribute("data-cmtids").indexOf(a) > -1 && i.classList.add("vditor-comment--hover");
                    });
                  };
                  this.vditor.wysiwyg.element.querySelectorAll(".vditor-comment").forEach(function(i) {
                    r(i);
                  }), this.vditor.preview.element.style.display !== "none" && this.vditor.preview.element.querySelectorAll(".vditor-comment").forEach(function(i) {
                    r(i);
                  });
                }
              }, t.prototype.unHlCommentIds = function(n) {
                if (this.vditor.currentMode === "wysiwyg") {
                  var r = function(i) {
                    n.forEach(function(a) {
                      i.getAttribute("data-cmtids").indexOf(a) > -1 && i.classList.remove("vditor-comment--hover");
                    });
                  };
                  this.vditor.wysiwyg.element.querySelectorAll(".vditor-comment").forEach(function(i) {
                    r(i);
                  }), this.vditor.preview.element.style.display !== "none" && this.vditor.preview.element.querySelectorAll(".vditor-comment").forEach(function(i) {
                    r(i);
                  });
                }
              }, t.prototype.removeCommentIds = function(n) {
                var r = this;
                if (this.vditor.currentMode === "wysiwyg") {
                  var i = function(a, o) {
                    var p = a.getAttribute("data-cmtids").split(" ");
                    p.find(function(y, f) {
                      if (y === o)
                        return p.splice(f, 1), !0;
                    }), p.length === 0 ? (a.outerHTML = a.innerHTML, (0, M.zh)(r.vditor).collapse(!0)) : a.setAttribute("data-cmtids", p.join(" "));
                  };
                  n.forEach(function(a) {
                    r.vditor.wysiwyg.element.querySelectorAll(".vditor-comment").forEach(function(o) {
                      i(o, a);
                    }), r.vditor.preview.element.style.display !== "none" && r.vditor.preview.element.querySelectorAll(".vditor-comment").forEach(function(o) {
                      i(o, a);
                    });
                  }), ce(this.vditor, {
                    enableAddUndoStack: !0,
                    enableHint: !1,
                    enableInput: !1
                  });
                }
              }, t.prototype.init = function(n, r) {
                var i = this;
                this.isDestroyed || (this.vditor = {
                  currentMode: r.mode,
                  element: n,
                  hint: new Mr(r.hint.extend),
                  lute: void 0,
                  options: r,
                  originalInnerHTML: n.innerHTML,
                  outline: new xr(window.VditorI18n.outline),
                  tip: new Wn()
                }, this.vditor.sv = new Nr(this.vditor), this.vditor.undo = new Hi(), this.vditor.wysiwyg = new Ri(this.vditor), this.vditor.ir = new Tr(this.vditor), this.vditor.toolbar = new xi(this.vditor), r.resize.enable && (this.vditor.resize = new Or(this.vditor)), this.vditor.toolbar.elements.devtools && (this.vditor.devtools = new c()), (r.upload.url || r.upload.handler) && (this.vditor.upload = new gr()), (0, A.G)(r._lutePath || "".concat(r.cdn, "/dist/js/lute/lute.min.js"), "vditorLuteScript").then(function() {
                  i.vditor.lute = (0, Ar.X)({
                    autoSpace: i.vditor.options.preview.markdown.autoSpace,
                    callout: i.vditor.options.preview.markdown.callout,
                    gfmAutoLink: i.vditor.options.preview.markdown.gfmAutoLink,
                    codeBlockPreview: i.vditor.options.preview.markdown.codeBlockPreview,
                    emojiSite: i.vditor.options.hint.emojiPath,
                    emojis: i.vditor.options.hint.emoji,
                    fixTermTypo: i.vditor.options.preview.markdown.fixTermTypo,
                    footnotes: i.vditor.options.preview.markdown.footnotes,
                    headingAnchor: !1,
                    inlineMathDigit: i.vditor.options.preview.math.inlineDigit,
                    linkBase: i.vditor.options.preview.markdown.linkBase,
                    linkPrefix: i.vditor.options.preview.markdown.linkPrefix,
                    listStyle: i.vditor.options.preview.markdown.listStyle,
                    mark: i.vditor.options.preview.markdown.mark,
                    mathBlockPreview: i.vditor.options.preview.markdown.mathBlockPreview,
                    paragraphBeginningSpace: i.vditor.options.preview.markdown.paragraphBeginningSpace,
                    sanitize: i.vditor.options.preview.markdown.sanitize,
                    sub: i.vditor.options.preview.markdown.sub,
                    sup: i.vditor.options.preview.markdown.sup,
                    toc: i.vditor.options.preview.markdown.toc
                  }), i.vditor.preview = new Hr(i.vditor), Ae(i.vditor), r.after && r.after(), r.icon && (0, A.J)("".concat(r.cdn, "/dist/js/icons/").concat(r.icon, ".js"), "vditorIconScript");
                }));
              }, t;
            }(G.default)
          );
          const ji = Pi;
        })(), Ge = Ge.default, Ge;
      })()
    );
  });
})(Ji, xt);
const Xi = /* @__PURE__ */ Gi(xt);
const Yi = /* @__PURE__ */ zi("div", { id: "vditor" }, null, -1), oa = /* @__PURE__ */ Bi({
  __name: "index",
  props: {
    modelValue: {
      type: String,
      default: ""
    },
    height: {
      type: Number,
      default: 600
    },
    mode: {
      type: String,
      default: "wysiwyg"
    }
  },
  emits: ["update:modelValue", "handleBlur"],
  setup(it, { emit: en }) {
    const Xe = it, at = en, Y = Ui({
      get() {
        return Xe.modelValue;
      },
      set(A) {
        at("update:modelValue", A);
      }
    }), Ge = $t(null), G = $t(null), E = $t(null);
    Vi(() => {
      E.value = new Xi("vditor", {
        height: Xe.height,
        after: () => {
          E.value.setValue(Y.value);
        },
        mode: Xe.mode,
        toolbar: [
          "emoji",
          "headings",
          "bold",
          "italic",
          "strike",
          "|",
          "line",
          "quote",
          "list",
          "ordered-list",
          "check",
          "outdent",
          "indent",
          {
            name: "image",
            tip: "插入图片",
            icon: '<svg t="1743135560768" class="icon" viewBox="0 0 1024 1024" version="1.1" xmlns="http://www.w3.org/2000/svg" p-id="32640" width="200" height="200"><path d="M734.608696 155.826087a200.347826 200.347826 0 0 1 200.347826 200.347826v311.652174c0 32.122435-7.568696 62.464-20.992 89.35513L410.000696 461.401043a100.173913 100.173913 0 0 0-111.549218 6.811827L89.043478 628.357565V356.173913a200.347826 200.347826 0 0 1 200.347826-200.347826h445.217392zM376.208696 518.989913L874.362435 811.408696A199.68 199.68 0 0 1 734.608696 868.173913H289.391304c-96.478609 0-177.040696-68.185043-196.073739-159.009391l245.693218-187.881739a33.391304 33.391304 0 0 1 37.175652-2.29287zM289.391304 89.043478C141.868522 89.043478 22.26087 208.65113 22.26087 356.173913v311.652174c0 147.522783 119.607652 267.130435 267.130434 267.130435h445.217392c147.522783 0 267.130435-119.607652 267.130434-267.130435V356.173913c0-147.522783-119.607652-267.130435-267.130434-267.130435H289.391304z m445.217392 356.173913a89.043478 89.043478 0 1 0 0-178.086956 89.043478 89.043478 0 0 0 0 178.086956z" fill="#333333" p-id="32641"></path></svg>',
            click: () => {
              Ge.value.showDialog = !0;
            }
          },
          {
            name: "video",
            tip: "插入视频",
            icon: '<svg t="1743136124938" class="icon" viewBox="0 0 1256 1024" version="1.1" xmlns="http://www.w3.org/2000/svg" p-id="34055" width="200" height="200"><path d="M201.681455 74.472727a111.709091 111.709091 0 0 0-111.709091 111.709091v651.636364a111.709091 111.709091 0 0 0 111.709091 111.709091h837.818181a111.709091 111.709091 0 0 0 111.709091-111.709091V186.181818a111.709091 111.709091 0 0 0-111.709091-111.709091h-837.818181z m0-74.472727h837.818181a186.181818 186.181818 0 0 1 186.181819 186.181818v651.636364a186.181818 186.181818 0 0 1-186.181819 186.181818h-837.818181a186.181818 186.181818 0 0 1-186.181819-186.181818V186.181818a186.181818 186.181818 0 0 1 186.181819-186.181818zM798.72 533.085091a9.309091 9.309091 0 0 0-1.861818-13.032727l-248.226909-186.181819a9.309091 9.309091 0 0 0-14.894546 7.447273v372.363637a9.309091 9.309091 0 0 0 14.894546 7.447272l248.226909-186.181818a9.309091 9.309091 0 0 0 1.861818-1.861818z m-205.405091 247.621818a83.781818 83.781818 0 0 1-134.050909-67.025454v-372.363637a83.781818 83.781818 0 0 1 134.050909-67.025454l248.226909 186.181818a83.781818 83.781818 0 0 1 0 134.050909l-248.226909 186.181818z" fill="#000000" p-id="34056"></path></svg>',
            click: () => {
              G.value.showDialog = !0;
            }
          },
          "code",
          "inline-code",
          "insert-after",
          "insert-before ",
          "undo",
          "redo",
          "link",
          "table",
          "record",
          "edit-mode",
          "both",
          "preview",
          "fullscreen",
          "outline",
          "code-theme",
          "content-theme",
          "export",
          "br"
        ],
        blur: () => {
          Y.value = E.value.getValue();
        }
      });
    });
    const _ = (A) => {
      A.forEach((c) => {
        E.value.insertValue(`![描述](${Yn(c.url)})`);
      });
    }, H = (A) => {
      E.value.insertValue(`<video src="${Yn(A.url)}">`);
    };
    return (A, c) => {
      const h = Wi("upload-attachment");
      return Fi(), Ki(qi, null, [
        Yi,
        Xn(h, {
          type: "image",
          ref_key: "imageRef",
          ref: Ge,
          limit: "",
          onConfirm: _
        }, null, 512),
        Xn(h, {
          type: "video",
          ref_key: "videoRef",
          ref: G,
          onConfirm: H
        }, null, 512)
      ], 64);
    };
  }
});
export {
  oa as default
};
