import { _ as ye } from "./edit-draw-bec882c7.js";
import { _ as Ce } from "./edit-friendspay-message-319e8a86.js";
import { _ as ke } from "./edit-friendspay-money-751e0db8.js";
import { _ as Ve } from "./edit-headimg-c5098257.js";
import { _ as ze } from "./edit-image-321353ad.js";
import { _ as Te } from "./edit-nickname-86bfb3c7.js";
import { _ as qe } from "./edit-page-6a65d5ec.js";
import { _ as Pe } from "./edit-qrcode-94dd37c8.js";
import { _ as Ne } from "./edit-text-15e56352.js";
import { _ as Ie } from "./preview-draw-c5c041ae.js";
import { _ as Me } from "./preview-friendspay-message-fc807b28.js";
import { _ as $e } from "./preview-friendspay-money-daa89af1.js";
import { _ as Se } from "./preview-headimg-6e2fcfdd.js";
import { _ as je } from "./preview-image-9ee49fb0.js";
import { _ as De } from "./preview-nickname-03d98974.js";
import { _ as Ue } from "./preview-qrcode-26046ddb.js";
import { _ as Be } from "./preview-text-28da4f30.js";
import { _ as Ae } from "./edit-goods-image-9ffb527f.js";
import { _ as Le } from "./edit-goods-market-price-9ffb527f.js";
import { _ as Ee } from "./edit-goods-name-9ffb527f.js";
import { _ as Fe } from "./edit-goods-price-9ffb527f.js";
import { _ as Oe } from "./preview-goods-image-9ffb527f.js";
import { _ as Re } from "./preview-goods-market-price-9ffb527f.js";
import { _ as He } from "./preview-goods-name-9ffb527f.js";
import { _ as We } from "./preview-goods-price-9ffb527f.js";
import { _ as Ze } from "./edit-o2o-goods-image-9ffb527f.js";
import { _ as Ge } from "./edit-o2o-goods-name-9ffb527f.js";
import { _ as Je } from "./edit-o2o-goods-price-9ffb527f.js";
import { _ as Xe } from "./preview-o2o-goods-image-9ffb527f.js";
import { _ as Ye } from "./preview-o2o-goods-name-9ffb527f.js";
import { _ as Qe } from "./preview-o2o-goods-price-9ffb527f.js";
import { defineComponent as Ke, inject as eo, ref as h, reactive as oe, watch as oo, resolveComponent as d, openBlock as p, createElementBlock as u, createVNode as l, withCtx as i, createElementVNode as s, unref as o, toDisplayString as f, Fragment as y, renderList as T, createBlock as C, createTextVNode as B, createCommentVNode as V, normalizeStyle as te, normalizeClass as $, withModifiers as S, resolveDynamicComponent as ne, pushScopeId as to, popScopeId as no, toRaw as le } from "vue";
import { dj as lo, t as a, i as so, dk as ao, dl as io, dm as ro, dn as co, _ as po } from "./core-shared-11da37b5.js";
import { ArrowLeft as _o } from "@element-plus/icons-vue";
import { useRoute as mo, useRouter as uo } from "vue-router";
import { c as vo } from "./lodash-8c6c2daa.js";
import { ElMessageBox as se } from "element-plus";
import { u as fo } from "./poster-3b5014b9.js";
import "./virtual_addon-empty-c6937308.js";
import "axios";
import "vue-i18n";
import "pinia";
const ae = (j) => (to("data-v-ccf498ef"), j = j(), no(), j), go = { class: "main-container flex-1" }, ho = { class: "pl-[5px] text-[14px]" }, xo = { class: "text-white ml-[10px] mr-[20px] flex items-center" }, bo = /* @__PURE__ */ ae(() => /* @__PURE__ */ s("span", { class: "mr-[5px] text-[rgba(255,255,255,.5)]" }, "｜", -1)), wo = { class: "mr-[5px] text-[14px]" }, yo = { class: "flex items-center" }, Co = { class: "text-white mr-[10px] text-base" }, ko = { class: "w-[180px]" }, Vo = /* @__PURE__ */ ae(() => /* @__PURE__ */ s("div", { class: "flex-1" }, null, -1)), zo = { class: "full-container flex flex-row flex-1 bg-page" }, To = { class: "component-list w-[290px]" }, qo = { class: "flex flex-row flex-wrap" }, Po = ["title", "onClick"], No = { class: "block text-[12px] truncate" }, Io = { class: "preview-wrap flex-1 relative mt-[20px]" }, Mo = { class: "diy-view-wrap w-[360px] shadow-lg mx-auto" }, $o = { class: "content-wrap" }, So = { class: "title-wrap text-center text-[14px]" }, jo = { class: "preview-block relative max-h-[640px]" }, Do = { class: "quick-action absolute text-center -right-[70px] top-[20px] w-[42px] rounded shadow-md" }, Uo = ["id", "onMousedown", "onClick"], Bo = ["onMousedown"], Ao = ["onMousedown"], Lo = ["onMousedown"], Eo = ["onMousedown"], Fo = { class: "edit-attribute-wrap w-[400px]" }, Oo = { class: "card-header flex justify-between items-center" }, Ro = { class: "title flex-1" }, Ho = { class: "edit-component-wrap" }, Wo = { class: "edit-attr-item-wrap" }, Zo = { class: "mb-[10px]" }, Go = { class: "flex items-center" }, Jo = ["onClick"], Xo = ["title"], Yo = { class: "text-sm mt-[10px] leading-[1.4] text-gray-400" }, Qo = { class: "flex items-center" }, Ko = ["onClick"], et = ["title"], ot = { key: 0 }, tt = ["src"], nt = /* @__PURE__ */ Ke({
  __name: "edit",
  setup(j) {
    eo("setLayout")("decorate");
    const e = fo(), v = mo(), ie = uo();
    v && v.query && (v.query.id = v.query.id || 0, v.query.type = v.query.type || "", v.query.name = v.query.name || "", v.query.back = v.query.back || "/site/poster/list");
    const D = v.query.back, q = h(""), H = h(""), P = h([]), W = oe([]), st = h(""), Z = h(W), re = (r) => {
    }, ce = (r) => {
      let t = {
        transform: "",
        zIndex: "",
        top: "",
        left: "",
        right: "",
        bottom: ""
      };
      switch (t.transform = `rotate(${r.angle}deg)`, t.zIndex = `${r.zIndex}`, r.y) {
        case "top":
          t.top = 0;
          break;
        case "center":
          t.top = "50%", t.transform = t.transform + " translateY(-50%)";
          break;
        case "bottom":
          t.bottom = 0;
          break;
        default:
          t.top = r.y + "px";
      }
      switch (r.x) {
        case "left":
          t.left = 0;
          break;
        case "center":
          t.left = "50%", t.transform = t.transform + " translateX(-50%)";
          break;
        case "right":
          t.right = 0;
          break;
        default:
          t.left = r.x + "px";
      }
      return t;
    }, G = h([
      {
        name: "左",
        src: "iconzuoduiqi1",
        className: "left"
      },
      {
        name: "中",
        src: "iconshuipingjuzhong1",
        className: "center"
      },
      {
        name: "右",
        src: "iconyouduiqi1",
        className: "right"
      }
    ]), J = h([
      {
        name: "上",
        src: "icondingduiqi1",
        className: "top"
      },
      {
        name: "中",
        src: "iconchuizhijuzhong1",
        className: "center"
      },
      {
        name: "下",
        src: "icondiduiqi1",
        className: "bottom"
      }
    ]), X = (r, t) => {
      e.editComponent[r] = t.className;
    }, pe = h(!0), de = () => {
      pe.value ? (location.href = `${location.origin}${D}`, ie.push(D)) : se.confirm(
        a("leavePageTitleTips"),
        a("leavePageContentTips"),
        {
          confirmButtonText: a("confirm"),
          cancelButtonText: a("cancel"),
          type: "warning",
          autofocus: !1
        }
      ).then(() => {
        location.href = `${location.origin}${D}`;
      }).catch(() => {
      });
    }, Y = /* @__PURE__ */ Object.assign({ "./components/edit-draw.vue": ye, "./components/edit-friendspay-message.vue": Ce, "./components/edit-friendspay-money.vue": ke, "./components/edit-headimg.vue": Ve, "./components/edit-image.vue": ze, "./components/edit-nickname.vue": Te, "./components/edit-page.vue": qe, "./components/edit-qrcode.vue": Pe, "./components/edit-text.vue": Ne, "./components/preview-draw.vue": Ie, "./components/preview-friendspay-message.vue": Me, "./components/preview-friendspay-money.vue": $e, "./components/preview-headimg.vue": Se, "./components/preview-image.vue": je, "./components/preview-nickname.vue": De, "./components/preview-qrcode.vue": Ue, "./components/preview-text.vue": Be }), Q = /* @__PURE__ */ Object.assign({ "/src/addon/home_service/views/poster/components/edit-goods-image.vue": Ae, "/src/addon/home_service/views/poster/components/edit-goods-market-price.vue": Le, "/src/addon/home_service/views/poster/components/edit-goods-name.vue": Ee, "/src/addon/home_service/views/poster/components/edit-goods-price.vue": Fe, "/src/addon/home_service/views/poster/components/preview-goods-image.vue": Oe, "/src/addon/home_service/views/poster/components/preview-goods-market-price.vue": Re, "/src/addon/home_service/views/poster/components/preview-goods-name.vue": He, "/src/addon/home_service/views/poster/components/preview-goods-price.vue": We, "/src/addon/o2o/views/poster/components/edit-o2o-goods-image.vue": Ze, "/src/addon/o2o/views/poster/components/edit-o2o-goods-name.vue": Ge, "/src/addon/o2o/views/poster/components/edit-o2o-goods-price.vue": Je, "/src/addon/o2o/views/poster/components/preview-o2o-goods-image.vue": Xe, "/src/addon/o2o/views/poster/components/preview-o2o-goods-name.vue": Ye, "/src/addon/o2o/views/poster/components/preview-o2o-goods-price.vue": Qe });
    Q && Object.assign(Y, Q);
    const A = {};
    for (const [r, t] of Object.entries(Y)) {
      const c = r.split("/").pop().split(".")[0];
      A[c] = t.default;
    }
    const z = oe([]), _e = () => {
      ao({
        addon: e.addon,
        type: e.type
      }).then((r) => {
        r.data && (z.splice(0, z.length, ...r.data), e.id && (q.value = z.findIndex((t) => t.type == e.type)));
      });
    };
    oo(
      () => q.value,
      (r, t) => {
        H.value = t;
      }
    );
    const me = (r) => {
      if (e.value.length)
        se.confirm(a("changeTemplatePosterTips"), a("warning"), {
          confirmButtonText: a("confirm"),
          cancelButtonText: a("cancel"),
          type: "warning"
        }).then(() => {
          if (e.changeCurrentIndex(-99), r !== "") {
            let t = z[r].data;
            e.global = t.global, t.value.length && (e.value = t.value);
          } else
            e.init();
        }).catch(() => {
          q.value = H.value;
        });
      else if (r !== "") {
        let t = z[r].data;
        e.global = t.global, t.value.length && (e.value = t.value);
      } else
        e.init();
    };
    lo({
      id: v.query.id,
      type: v.query.type,
      name: v.query.name
    }).then(async (r) => {
      const t = r.data;
      if (e.init(), e.id = t.id, e.name = t.name, e.channel = t.channel, e.status = t.status, e.isDefault = t.is_default, e.addon = t.addon, e.type = t.type, e.typeName = t.poster_type.name, t.value) {
        const g = t.value;
        e.global = g.global, g.value.length && (e.value = g.value);
      }
      P.value = t.component;
      for (const g in P.value) {
        W.push(g);
        for (const c in P.value[g].list) {
          const x = vo(P.value[g].list[c]);
          x.id = e.generateRandom(), x.componentName = c, x.componentTitle = x.title, delete x.title, delete x.icon, e.components.push(x);
        }
      }
      _e();
    });
    const k = h(!1), ue = (r) => {
      if (!e.verify() || k.value)
        return;
      k.value = !0, e.value.forEach((c, x, U) => {
        const N = document.getElementById(c.id);
        if (N && (c.width = N.offsetWidth, c.height = N.offsetHeight, c.type == "draw")) {
          let w = [c.x * 1, c.y * 1], F = [(c.x + c.width) * 1, c.y * 1], O = [(c.x + c.width) * 1, (c.y + c.height) * 1], I = [c.x * 1, (c.y + c.height) * 1];
          c.points = [w, F, O, I];
        }
        delete c.verify;
      });
      let t = {
        id: e.id,
        name: e.name,
        type: e.type,
        status: e.status,
        is_default: e.isDefault,
        channel: e.channel,
        addon: e.addon,
        value: JSON.stringify({
          global: le(e.global),
          value: le(e.value)
        })
      };
      (e.id ? io : ro)(t).then((c) => {
        c.code == 1 && (e.id ? k.value = !1 : location.href = `${location.origin}${D}`, r && r(c.data.id));
      }).catch(() => {
        k.value = !1;
      }).finally(() => {
      });
    }, L = h(!1), E = h(""), ve = () => {
      k.value || (k.value = !0, co({
        id: e.id,
        type: e.type
      }).then((r) => {
        r.data && (E.value = r.data, L.value = !0), k.value = !1;
      }));
    };
    return (r, t) => {
      const g = d("el-icon"), c = d("el-option"), x = d("el-select"), U = d("el-button"), N = d("el-header"), w = d("icon"), F = d("el-collapse-item"), O = d("el-collapse"), I = d("el-scrollbar"), M = d("el-tooltip"), b = d("el-form-item"), R = d("el-slider"), K = d("el-color-picker"), fe = d("el-switch"), ge = d("el-radio"), he = d("el-radio-group"), xe = d("el-form"), be = d("el-card"), we = d("el-dialog");
      return p(), u("div", go, [
        l(N, { class: "flex items-center h-[60px] bg-primary px-[20px]" }, {
          default: i(() => [
            s("div", {
              class: "text-white cursor-pointer flex items-center",
              onClick: de
            }, [
              l(g, { size: "14" }, {
                default: i(() => [
                  l(o(_o))
                ]),
                _: 1
              }),
              s("span", ho, f(o(a)("back")), 1)
            ]),
            s("div", xo, [
              bo,
              s("span", wo, f(o(a)("decorating")) + "：" + f(o(e).typeName), 1)
            ]),
            s("div", yo, [
              s("span", Co, f(o(a)("templatePosterPlaceholder")), 1),
              s("div", ko, [
                l(x, {
                  size: "small",
                  modelValue: q.value,
                  "onUpdate:modelValue": t[0] || (t[0] = (n) => q.value = n),
                  placeholder: o(a)("templatePosterPlaceholder"),
                  onChange: me
                }, {
                  default: i(() => [
                    l(c, {
                      label: o(a)("templatePosterEmpty"),
                      value: ""
                    }, null, 8, ["label"]),
                    (p(!0), u(y, null, T(z, (n, m) => (p(), C(c, {
                      label: n.name,
                      value: m,
                      key: m
                    }, null, 8, ["label", "value"]))), 128))
                  ]),
                  _: 1
                }, 8, ["modelValue", "placeholder"])
              ])
            ]),
            Vo,
            o(e).id ? (p(), C(U, {
              key: 0,
              onClick: t[1] || (t[1] = (n) => ve())
            }, {
              default: i(() => [
                B(f(o(a)("preview")), 1)
              ]),
              _: 1
            })) : V("", !0),
            l(U, {
              onClick: t[2] || (t[2] = (n) => ue())
            }, {
              default: i(() => [
                B(f(o(a)("save")), 1)
              ]),
              _: 1
            })
          ]),
          _: 1
        }),
        s("div", zo, [
          s("div", To, [
            l(I, { class: "px-[10px]" }, {
              default: i(() => [
                l(O, {
                  modelValue: Z.value,
                  "onUpdate:modelValue": t[3] || (t[3] = (n) => Z.value = n),
                  onChange: re
                }, {
                  default: i(() => [
                    (p(!0), u(y, null, T(P.value, (n, m) => (p(), C(F, {
                      key: m,
                      title: n.title,
                      name: m
                    }, {
                      default: i(() => [
                        s("ul", qo, [
                          (p(!0), u(y, null, T(n.list, (_, ee) => (p(), u("li", {
                            key: ee,
                            class: "w-2/6 text-center cursor-pointer h-[65px]",
                            title: _.title,
                            onClick: (at) => o(e).addComponent(ee, _)
                          }, [
                            _.icon ? (p(), C(w, {
                              key: 0,
                              name: _.icon,
                              size: "20px",
                              class: "inline-block mt-[3px]"
                            }, null, 8, ["name"])) : (p(), C(w, {
                              key: 1,
                              name: "iconfont iconkaifazujian",
                              size: "20px",
                              class: "inline-block mt-[3px]"
                            })),
                            s("span", No, f(_.title), 1)
                          ], 8, Po))), 128))
                        ])
                      ]),
                      _: 2
                    }, 1032, ["title", "name"]))), 128))
                  ]),
                  _: 1
                }, 8, ["modelValue"])
              ]),
              _: 1
            })
          ]),
          s("div", Io, [
            l(I, null, {
              default: i(() => [
                l(U, {
                  class: "page-btn absolute right-[20px]",
                  onClick: t[4] || (t[4] = (n) => o(e).changeCurrentIndex(-99))
                }, {
                  default: i(() => [
                    B(f(o(a)("posterSet")), 1)
                  ]),
                  _: 1
                }),
                s("div", Mo, [
                  s("div", {
                    class: "preview-head bg-no-repeat bg-center bg-cover cursor-pointer h-[64px]",
                    onClick: t[5] || (t[5] = (n) => o(e).changeCurrentIndex(-99))
                  }, [
                    s("div", $o, [
                      s("div", So, f(o(e).name), 1)
                    ])
                  ]),
                  s("div", jo, [
                    s("ul", Do, [
                      l(M, {
                        effect: "light",
                        content: o(a)("moveUpComponentZIndex"),
                        placement: "right"
                      }, {
                        default: i(() => [
                          l(w, {
                            name: "iconfont iconjiantoushang",
                            size: "20px",
                            class: "block cursor-pointer leading-[40px]",
                            onClick: o(e).moveUpComponent
                          }, null, 8, ["onClick"])
                        ]),
                        _: 1
                      }, 8, ["content"]),
                      l(M, {
                        effect: "light",
                        content: o(a)("moveDownComponentZIndex"),
                        placement: "right"
                      }, {
                        default: i(() => [
                          l(w, {
                            name: "iconfont iconjiantouxia",
                            size: "20px",
                            class: "block cursor-pointer leading-[40px]",
                            onClick: o(e).moveDownComponent
                          }, null, 8, ["onClick"])
                        ]),
                        _: 1
                      }, 8, ["content"]),
                      l(M, {
                        effect: "light",
                        content: o(a)("copyComponent"),
                        placement: "right"
                      }, {
                        default: i(() => [
                          l(w, {
                            name: "iconfont iconcopy-line",
                            size: "20px",
                            class: "block cursor-pointer leading-[40px]",
                            onClick: o(e).copyComponent
                          }, null, 8, ["onClick"])
                        ]),
                        _: 1
                      }, 8, ["content"]),
                      l(M, {
                        effect: "light",
                        content: o(a)("delComponent"),
                        placement: "right"
                      }, {
                        default: i(() => [
                          l(w, {
                            name: "iconfont icondelete-line",
                            size: "20px",
                            class: "block cursor-pointer leading-[40px]",
                            onClick: o(e).delComponent
                          }, null, 8, ["onClick"])
                        ]),
                        _: 1
                      }, 8, ["content"]),
                      l(M, {
                        effect: "light",
                        content: o(a)("resetComponent"),
                        placement: "right"
                      }, {
                        default: i(() => [
                          l(w, {
                            name: "iconfont iconloader-line",
                            size: "20px",
                            class: "block cursor-pointer leading-[40px]",
                            onClick: o(e).resetComponent
                          }, null, 8, ["onClick"])
                        ]),
                        _: 1
                      }, 8, ["content"])
                    ]),
                    s("div", {
                      class: "preview-iframe",
                      style: te(o(e).getGlobalStyle()),
                      onClick: t[6] || (t[6] = (n) => o(e).changeCurrentIndex(-99))
                    }, [
                      (p(!0), u(y, null, T(o(e).value, (n, m) => (p(), u("div", {
                        class: $(["item-wrap area-box select-none max-w-[720px] cursor-move", { selected: o(e).currentIndex == m }]),
                        id: n.id,
                        key: n.id,
                        style: te(ce(n)),
                        onMousedown: (_) => o(e).mouseDown(_, n.id, m),
                        onClick: S((_) => o(e).changeCurrentIndex(m, n), ["stop"])
                      }, [
                        (p(), C(ne(A["preview-" + n.path]), { value: n }, null, 8, ["value"])),
                        s("span", {
                          class: "box1",
                          onMousedown: S((_) => o(e).resizeMouseDown(_, n, m), ["stop"])
                        }, null, 40, Bo),
                        s("span", {
                          class: "box2",
                          onMousedown: S((_) => o(e).resizeMouseDown(_, n, m), ["stop"])
                        }, null, 40, Ao),
                        s("span", {
                          class: "box3",
                          onMousedown: S((_) => o(e).resizeMouseDown(_, n, m), ["stop"])
                        }, null, 40, Lo),
                        s("span", {
                          class: "box4",
                          onMousedown: S((_) => o(e).resizeMouseDown(_, n, m), ["stop"])
                        }, null, 40, Eo)
                      ], 46, Uo))), 128))
                    ], 4)
                  ])
                ])
              ]),
              _: 1
            })
          ]),
          s("div", Fo, [
            l(I, null, {
              default: i(() => [
                l(be, {
                  class: "box-card",
                  shadow: "never"
                }, {
                  header: i(() => {
                    var n;
                    return [
                      s("div", Oo, [
                        s("span", Ro, f(o(e).currentIndex == -99 ? o(a)("posterSet") : (n = o(e).editComponent) == null ? void 0 : n.componentTitle), 1)
                      ])
                    ];
                  }),
                  default: i(() => [
                    s("div", Ho, [
                      o(e).currentComponent ? (p(), C(ne(A[o(e).currentComponent]), {
                        key: 0,
                        value: o(e).value[o(e).currentIndex]
                      }, {
                        common: i(() => [
                          s("div", Wo, [
                            s("h3", Zo, f(o(a)("componentStyleTitle")), 1),
                            l(xe, {
                              "label-width": "100px",
                              class: "px-[10px]"
                            }, {
                              default: i(() => [
                                l(b, {
                                  label: o(a)("zIndex")
                                }, {
                                  default: i(() => [
                                    s("span", null, f(o(e).editComponent.zIndex), 1)
                                  ]),
                                  _: 1
                                }, 8, ["label"]),
                                o(e).editComponent.type == "text" ? (p(), u(y, { key: 0 }, [
                                  l(b, {
                                    label: o(a)("textFontSize")
                                  }, {
                                    default: i(() => [
                                      l(R, {
                                        modelValue: o(e).editComponent.fontSize,
                                        "onUpdate:modelValue": t[7] || (t[7] = (n) => o(e).editComponent.fontSize = n),
                                        "show-input": "",
                                        size: "small",
                                        class: "ml-[10px]",
                                        min: 14,
                                        max: 100
                                      }, null, 8, ["modelValue"])
                                    ]),
                                    _: 1
                                  }, 8, ["label"]),
                                  l(b, {
                                    label: o(a)("textColor")
                                  }, {
                                    default: i(() => [
                                      l(K, {
                                        modelValue: o(e).editComponent.fontColor,
                                        "onUpdate:modelValue": t[8] || (t[8] = (n) => o(e).editComponent.fontColor = n)
                                      }, null, 8, ["modelValue"])
                                    ]),
                                    _: 1
                                  }, 8, ["label"]),
                                  l(b, {
                                    label: o(a)("weight")
                                  }, {
                                    default: i(() => [
                                      l(fe, {
                                        modelValue: o(e).editComponent.weight,
                                        "onUpdate:modelValue": t[9] || (t[9] = (n) => o(e).editComponent.weight = n)
                                      }, null, 8, ["modelValue"])
                                    ]),
                                    _: 1
                                  }, 8, ["label"]),
                                  l(b, {
                                    label: o(a)("lineHeight")
                                  }, {
                                    default: i(() => [
                                      l(R, {
                                        modelValue: o(e).editComponent.lineHeight,
                                        "onUpdate:modelValue": t[10] || (t[10] = (n) => o(e).editComponent.lineHeight = n),
                                        "show-input": "",
                                        size: "small",
                                        class: "ml-[10px]",
                                        min: 0,
                                        max: 50
                                      }, null, 8, ["modelValue"])
                                    ]),
                                    _: 1
                                  }, 8, ["label"])
                                ], 64)) : V("", !0),
                                o(e).editComponent.type == "image" ? (p(), C(b, {
                                  key: 1,
                                  label: o(a)("width")
                                }, {
                                  default: i(() => [
                                    l(R, {
                                      modelValue: o(e).editComponent.width,
                                      "onUpdate:modelValue": t[11] || (t[11] = (n) => o(e).editComponent.width = n),
                                      "show-input": "",
                                      size: "small",
                                      class: "ml-[10px]",
                                      min: 30,
                                      max: o(e).getMaxWidth()
                                    }, null, 8, ["modelValue", "max"])
                                  ]),
                                  _: 1
                                }, 8, ["label"])) : V("", !0),
                                o(e).editComponent.type == "draw" ? (p(), u(y, { key: 2 }, [
                                  l(b, {
                                    label: o(a)("drawType")
                                  }, {
                                    default: i(() => [
                                      l(he, {
                                        modelValue: o(e).editComponent.drawType,
                                        "onUpdate:modelValue": t[12] || (t[12] = (n) => o(e).editComponent.drawType = n)
                                      }, {
                                        default: i(() => [
                                          l(ge, { label: "Polygon" }, {
                                            default: i(() => [
                                              B(f(o(a)("polygon")), 1)
                                            ]),
                                            _: 1
                                          })
                                        ]),
                                        _: 1
                                      }, 8, ["modelValue"])
                                    ]),
                                    _: 1
                                  }, 8, ["label"]),
                                  l(b, {
                                    label: o(a)("bgColor")
                                  }, {
                                    default: i(() => [
                                      l(K, {
                                        modelValue: o(e).editComponent.bgColor,
                                        "onUpdate:modelValue": t[13] || (t[13] = (n) => o(e).editComponent.bgColor = n)
                                      }, null, 8, ["modelValue"])
                                    ]),
                                    _: 1
                                  }, 8, ["label"])
                                ], 64)) : V("", !0),
                                o(e).editComponent.type != "draw" && o(e).editComponent.type != "image" && o(e).editComponent.type != "qrcode" ? (p(), u(y, { key: 3 }, [
                                  l(b, {
                                    label: o(a)("horizontalAlignment")
                                  }, {
                                    default: i(() => [
                                      s("ul", Go, [
                                        (p(!0), u(y, null, T(G.value, (n, m) => (p(), u("li", {
                                          class: $(["w-[50px] h-[32px] flex items-center justify-center border-solid  border-[1px] border-[#eee] cursor-pointer", { "border-r-transparent": G.value.length != m + 1 }, n.className == o(e).editComponent.x ? "!border-[var(--el-color-primary)]" : ""]),
                                          onClick: (_) => X("x", n)
                                        }, [
                                          s("span", {
                                            class: $(["iconfont !text-[20px]", n.src]),
                                            title: n.name
                                          }, null, 10, Xo)
                                        ], 10, Jo))), 256))
                                      ]),
                                      s("div", Yo, f(o(a)("AlignTips")), 1)
                                    ]),
                                    _: 1
                                  }, 8, ["label"]),
                                  l(b, {
                                    label: o(a)("verticalAlignment")
                                  }, {
                                    default: i(() => [
                                      s("ul", Qo, [
                                        (p(!0), u(y, null, T(J.value, (n, m) => (p(), u("li", {
                                          class: $(["w-[50px] h-[32px] flex items-center justify-center border-solid  border-[1px] border-[#eee] cursor-pointer", { "border-r-transparent": J.value.length != m + 1 }, n.className == o(e).editComponent.y ? "!border-[var(--el-color-primary)]" : ""]),
                                          onClick: (_) => X("y", n)
                                        }, [
                                          s("span", {
                                            class: $(["iconfont !text-[20px]", n.src]),
                                            title: n.name
                                          }, null, 10, et)
                                        ], 10, Ko))), 256))
                                      ])
                                    ]),
                                    _: 1
                                  }, 8, ["label"])
                                ], 64)) : V("", !0)
                              ]),
                              _: 1
                            })
                          ])
                        ]),
                        _: 1
                      }, 8, ["value"])) : V("", !0)
                    ])
                  ]),
                  _: 1
                })
              ]),
              _: 1
            })
          ])
        ]),
        l(we, {
          modelValue: L.value,
          "onUpdate:modelValue": t[14] || (t[14] = (n) => L.value = n),
          title: o(a)("previewDialogTitle"),
          width: "400px",
          height: "640px"
        }, {
          default: i(() => [
            E.value ? (p(), u("div", ot, [
              s("img", {
                src: o(so)(E.value),
                class: "w-[360px] h-[640px]"
              }, null, 8, tt)
            ])) : V("", !0)
          ]),
          _: 1
        }, 8, ["modelValue", "title"])
      ]);
    };
  }
});
const Jt = /* @__PURE__ */ po(nt, [["__scopeId", "data-v-ccf498ef"]]);
export {
  Jt as default
};
