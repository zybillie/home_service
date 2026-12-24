import { ElIcon as we, ElOption as ye, ElSelect as Ce, ElButton as ke, ElHeader as Ve, ElCollapseItem as ze, ElCollapse as Te, ElScrollbar as Ee, ElTooltip as Pe, ElFormItem as qe, ElSlider as Ie, ElColorPicker as Ne, ElSwitch as Se, ElRadio as Me, ElRadioGroup as $e, ElForm as De, ElCard as je, ElDialog as Be } from "element-plus/es";
import { _ as Ue } from "./index.vue_vue_type_script_setup_true_lang-5a5a43e9.js";
import { _ as Ae } from "./edit-draw-deafe99c.js";
import { _ as Fe } from "./edit-friendspay-message-adc8d9ce.js";
import { _ as Le } from "./edit-friendspay-money-5456ce9b.js";
import { _ as Re } from "./edit-headimg-089b7b37.js";
import { _ as Oe } from "./edit-image-9cede5e1.js";
import { _ as He } from "./edit-nickname-6f35d2f0.js";
import { _ as Ge } from "./edit-page-82e191b4.js";
import { _ as We } from "./edit-qrcode-60b06f19.js";
import { _ as Ze } from "./edit-text-a1f8118a.js";
import { _ as Je } from "./preview-draw-25b2d4c7.js";
import { _ as Xe } from "./preview-friendspay-message-c1abaa61.js";
import { _ as Ye } from "./preview-friendspay-money-f2b46459.js";
import { _ as Qe } from "./preview-headimg-9c42680f.js";
import { _ as Ke } from "./preview-image-fb920e6d.js";
import { _ as eo } from "./preview-nickname-cd217956.js";
import { _ as oo } from "./preview-qrcode-51f52ac1.js";
import { _ as to } from "./preview-text-6b2a01b3.js";
import { _ as no } from "./edit-goods-image-ccf29e6d.js";
import { _ as lo } from "./edit-goods-market-price-383c59f8.js";
import { _ as so } from "./edit-goods-name-9ed3f526.js";
import { _ as ao } from "./edit-goods-price-b817b690.js";
import { _ as io } from "./preview-goods-image-fd40d9ed.js";
import { _ as ro } from "./preview-goods-market-price-31eb8603.js";
import { _ as co } from "./preview-goods-name-6877abf9.js";
import { _ as po } from "./preview-goods-price-fbfdbda4.js";
import { _ as mo } from "./edit-o2o-goods-image-34d2cfb5.js";
import { _ as _o } from "./edit-o2o-goods-name-5dbaa026.js";
import { _ as uo } from "./edit-o2o-goods-price-fa143ab6.js";
import { _ as vo } from "./preview-o2o-goods-image-59fedece.js";
import { _ as fo } from "./preview-o2o-goods-name-41c51950.js";
import { _ as go } from "./preview-o2o-goods-price-1248a64d.js";
import { defineComponent as xo, inject as ho, ref as g, reactive as ee, watch as bo, openBlock as p, createElementBlock as _, createVNode as l, withCtx as i, createElementVNode as s, unref as o, toDisplayString as v, Fragment as w, renderList as z, createBlock as y, createTextVNode as j, createCommentVNode as k, normalizeStyle as oe, normalizeClass as N, withModifiers as S, resolveDynamicComponent as te, toRaw as ne, pushScopeId as wo, popScopeId as yo } from "vue";
import { t as a } from "/admin/assets/shared/admin-lang.js";
import { ArrowLeft as Co } from "@element-plus/icons-vue";
import { img as ko } from "/admin/assets/shared/core-shared.js";
import { useRoute as Vo, useRouter as zo } from "vue-router";
import { ElMessageBox as le } from "element-plus";
import { u as To } from "./poster-e336c750.js";
import { initPoster as Eo, getPosterTemplate as Po, editPoster as qo, addPoster as Io, getPreviewPoster as No } from "/admin/assets/shared/core-shared.js";
import { c as So } from "./cloneDeep-506ebb89.js";
import { _ as Mo } from "./_plugin-vue_export-helper-dad06003.js";
import "./index-86e9d9b0.js";
import "./index.vue_vue_type_style_index_0_lang-56926009.js";
import "./attachment-42108ec9.js";
import "./index.vue_vue_type_script_setup_true_lang-ae963a3b.js";
import "./index.vue_vue_type_script_setup_true_lang-5de6e358.js";
import "/admin/assets/shared/core-shared.js";
import "/admin/assets/shared/core-shared.js";
import "/admin/assets/shared/core-shared.js";
import "/admin/assets/shared/core-shared.js";
import "./sortable.esm-fc069a97.js";
import "/admin/assets/shared/core-shared.js";
import "./goods_default-bd0cc1e2.js";
import "./goods_default-68541be4.js";
import "pinia";
const se = (M) => (wo("data-v-ccf498ef"), M = M(), yo(), M), $o = { class: "main-container flex-1" }, Do = { class: "pl-[5px] text-[14px]" }, jo = { class: "text-white ml-[10px] mr-[20px] flex items-center" }, Bo = /* @__PURE__ */ se(() => /* @__PURE__ */ s("span", { class: "mr-[5px] text-[rgba(255,255,255,.5)]" }, "｜", -1)), Uo = { class: "mr-[5px] text-[14px]" }, Ao = { class: "flex items-center" }, Fo = { class: "text-white mr-[10px] text-base" }, Lo = { class: "w-[180px]" }, Ro = /* @__PURE__ */ se(() => /* @__PURE__ */ s("div", { class: "flex-1" }, null, -1)), Oo = { class: "full-container flex flex-row flex-1 bg-page" }, Ho = { class: "component-list w-[290px]" }, Go = { class: "flex flex-row flex-wrap" }, Wo = ["title", "onClick"], Zo = { class: "block text-[12px] truncate" }, Jo = { class: "preview-wrap flex-1 relative mt-[20px]" }, Xo = { class: "diy-view-wrap w-[360px] shadow-lg mx-auto" }, Yo = { class: "content-wrap" }, Qo = { class: "title-wrap text-center text-[14px]" }, Ko = { class: "preview-block relative max-h-[640px]" }, et = { class: "quick-action absolute text-center -right-[70px] top-[20px] w-[42px] rounded shadow-md" }, ot = ["id", "onMousedown", "onClick"], tt = ["onMousedown"], nt = ["onMousedown"], lt = ["onMousedown"], st = ["onMousedown"], at = { class: "edit-attribute-wrap w-[400px]" }, it = { class: "card-header flex justify-between items-center" }, rt = { class: "title flex-1" }, ct = { class: "edit-component-wrap" }, pt = { class: "edit-attr-item-wrap" }, dt = { class: "mb-[10px]" }, mt = { class: "flex items-center" }, _t = ["onClick"], ut = ["title"], vt = { class: "text-sm mt-[10px] leading-[1.4] text-gray-400" }, ft = { class: "flex items-center" }, gt = ["onClick"], xt = ["title"], ht = { key: 0 }, bt = ["src"], wt = /* @__PURE__ */ xo({
  __name: "edit",
  setup(M) {
    ho("setLayout")("decorate");
    const e = To(), u = Vo(), ae = zo();
    u && u.query && (u.query.id = u.query.id || 0, u.query.type = u.query.type || "", u.query.name = u.query.name || "", u.query.back = u.query.back || "/site/poster/list");
    const $ = u.query.back, T = g(""), O = g(""), E = g([]), H = ee([]);
    g("");
    const G = g(H), ie = (r) => {
    }, re = (r) => {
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
    }, W = g([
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
    ]), Z = g([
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
    ]), J = (r, t) => {
      e.editComponent[r] = t.className;
    }, ce = g(!0), pe = () => {
      ce.value ? (location.href = `${location.origin}${$}`, ae.push($)) : le.confirm(
        a("leavePageTitleTips"),
        a("leavePageContentTips"),
        {
          confirmButtonText: a("confirm"),
          cancelButtonText: a("cancel"),
          type: "warning",
          autofocus: !1
        }
      ).then(() => {
        location.href = `${location.origin}${$}`;
      }).catch(() => {
      });
    }, X = /* @__PURE__ */ Object.assign({ "./components/edit-draw.vue": Ae, "./components/edit-friendspay-message.vue": Fe, "./components/edit-friendspay-money.vue": Le, "./components/edit-headimg.vue": Re, "./components/edit-image.vue": Oe, "./components/edit-nickname.vue": He, "./components/edit-page.vue": Ge, "./components/edit-qrcode.vue": We, "./components/edit-text.vue": Ze, "./components/preview-draw.vue": Je, "./components/preview-friendspay-message.vue": Xe, "./components/preview-friendspay-money.vue": Ye, "./components/preview-headimg.vue": Qe, "./components/preview-image.vue": Ke, "./components/preview-nickname.vue": eo, "./components/preview-qrcode.vue": oo, "./components/preview-text.vue": to }), Y = /* @__PURE__ */ Object.assign({ "/src/addon/home_service/views/poster/components/edit-goods-image.vue": no, "/src/addon/home_service/views/poster/components/edit-goods-market-price.vue": lo, "/src/addon/home_service/views/poster/components/edit-goods-name.vue": so, "/src/addon/home_service/views/poster/components/edit-goods-price.vue": ao, "/src/addon/home_service/views/poster/components/preview-goods-image.vue": io, "/src/addon/home_service/views/poster/components/preview-goods-market-price.vue": ro, "/src/addon/home_service/views/poster/components/preview-goods-name.vue": co, "/src/addon/home_service/views/poster/components/preview-goods-price.vue": po, "/src/addon/o2o/views/poster/components/edit-o2o-goods-image.vue": mo, "/src/addon/o2o/views/poster/components/edit-o2o-goods-name.vue": _o, "/src/addon/o2o/views/poster/components/edit-o2o-goods-price.vue": uo, "/src/addon/o2o/views/poster/components/preview-o2o-goods-image.vue": vo, "/src/addon/o2o/views/poster/components/preview-o2o-goods-name.vue": fo, "/src/addon/o2o/views/poster/components/preview-o2o-goods-price.vue": go });
    Y && Object.assign(X, Y);
    const B = {};
    for (const [r, t] of Object.entries(X)) {
      const c = r.split("/").pop().split(".")[0];
      B[c] = t.default;
    }
    const V = ee([]), de = () => {
      Po({
        addon: e.addon,
        type: e.type
      }).then((r) => {
        r.data && (V.splice(0, V.length, ...r.data), e.id && (T.value = V.findIndex((t) => t.type == e.type)));
      });
    };
    bo(
      () => T.value,
      (r, t) => {
        O.value = t;
      }
    );
    const me = (r) => {
      if (e.value.length)
        le.confirm(a("changeTemplatePosterTips"), a("warning"), {
          confirmButtonText: a("confirm"),
          cancelButtonText: a("cancel"),
          type: "warning"
        }).then(() => {
          if (e.changeCurrentIndex(-99), r !== "") {
            let t = V[r].data;
            e.global = t.global, t.value.length && (e.value = t.value);
          } else
            e.init();
        }).catch(() => {
          T.value = O.value;
        });
      else if (r !== "") {
        let t = V[r].data;
        e.global = t.global, t.value.length && (e.value = t.value);
      } else
        e.init();
    };
    Eo({
      id: u.query.id,
      type: u.query.type,
      name: u.query.name
    }).then(async (r) => {
      const t = r.data;
      if (e.init(), e.id = t.id, e.name = t.name, e.channel = t.channel, e.status = t.status, e.isDefault = t.is_default, e.addon = t.addon, e.type = t.type, e.typeName = t.poster_type.name, t.value) {
        const f = t.value;
        e.global = f.global, f.value.length && (e.value = f.value);
      }
      E.value = t.component;
      for (const f in E.value) {
        H.push(f);
        for (const c in E.value[f].list) {
          const x = So(E.value[f].list[c]);
          x.id = e.generateRandom(), x.componentName = c, x.componentTitle = x.title, delete x.title, delete x.icon, e.components.push(x);
        }
      }
      de();
    });
    const C = g(!1), _e = (r) => {
      if (!e.verify() || C.value)
        return;
      C.value = !0, e.value.forEach((c, x, D) => {
        const P = document.getElementById(c.id);
        if (P && (c.width = P.offsetWidth, c.height = P.offsetHeight, c.type == "draw")) {
          let b = [c.x * 1, c.y * 1], F = [(c.x + c.width) * 1, c.y * 1], L = [(c.x + c.width) * 1, (c.y + c.height) * 1], q = [c.x * 1, (c.y + c.height) * 1];
          c.points = [b, F, L, q];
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
          global: ne(e.global),
          value: ne(e.value)
        })
      };
      (e.id ? qo : Io)(t).then((c) => {
        c.code == 1 && (e.id ? C.value = !1 : location.href = `${location.origin}${$}`, r && r(c.data.id));
      }).catch(() => {
        C.value = !1;
      }).finally(() => {
      });
    }, U = g(!1), A = g(""), ue = () => {
      C.value || (C.value = !0, No({
        id: e.id,
        type: e.type
      }).then((r) => {
        r.data && (A.value = r.data, U.value = !0), C.value = !1;
      }));
    };
    return (r, t) => {
      const f = we, c = ye, x = Ce, D = ke, P = Ve, b = Ue, F = ze, L = Te, q = Ee, I = Pe, h = qe, R = Ie, Q = Ne, ve = Se, fe = Me, ge = $e, xe = De, he = je, be = Be;
      return p(), _("div", $o, [
        l(P, { class: "flex items-center h-[60px] bg-primary px-[20px]" }, {
          default: i(() => [
            s("div", {
              class: "text-white cursor-pointer flex items-center",
              onClick: pe
            }, [
              l(f, { size: "14" }, {
                default: i(() => [
                  l(o(Co))
                ]),
                _: 1
              }),
              s("span", Do, v(o(a)("back")), 1)
            ]),
            s("div", jo, [
              Bo,
              s("span", Uo, v(o(a)("decorating")) + "：" + v(o(e).typeName), 1)
            ]),
            s("div", Ao, [
              s("span", Fo, v(o(a)("templatePosterPlaceholder")), 1),
              s("div", Lo, [
                l(x, {
                  size: "small",
                  modelValue: T.value,
                  "onUpdate:modelValue": t[0] || (t[0] = (n) => T.value = n),
                  placeholder: o(a)("templatePosterPlaceholder"),
                  onChange: me
                }, {
                  default: i(() => [
                    l(c, {
                      label: o(a)("templatePosterEmpty"),
                      value: ""
                    }, null, 8, ["label"]),
                    (p(!0), _(w, null, z(V, (n, m) => (p(), y(c, {
                      label: n.name,
                      value: m,
                      key: m
                    }, null, 8, ["label", "value"]))), 128))
                  ]),
                  _: 1
                }, 8, ["modelValue", "placeholder"])
              ])
            ]),
            Ro,
            o(e).id ? (p(), y(D, {
              key: 0,
              onClick: t[1] || (t[1] = (n) => ue())
            }, {
              default: i(() => [
                j(v(o(a)("preview")), 1)
              ]),
              _: 1
            })) : k("", !0),
            l(D, {
              onClick: t[2] || (t[2] = (n) => _e())
            }, {
              default: i(() => [
                j(v(o(a)("save")), 1)
              ]),
              _: 1
            })
          ]),
          _: 1
        }),
        s("div", Oo, [
          s("div", Ho, [
            l(q, { class: "px-[10px]" }, {
              default: i(() => [
                l(L, {
                  modelValue: G.value,
                  "onUpdate:modelValue": t[3] || (t[3] = (n) => G.value = n),
                  onChange: ie
                }, {
                  default: i(() => [
                    (p(!0), _(w, null, z(E.value, (n, m) => (p(), y(F, {
                      key: m,
                      title: n.title,
                      name: m
                    }, {
                      default: i(() => [
                        s("ul", Go, [
                          (p(!0), _(w, null, z(n.list, (d, K) => (p(), _("li", {
                            key: K,
                            class: "w-2/6 text-center cursor-pointer h-[65px]",
                            title: d.title,
                            onClick: (Ct) => o(e).addComponent(K, d)
                          }, [
                            d.icon ? (p(), y(b, {
                              key: 0,
                              name: d.icon,
                              size: "20px",
                              class: "inline-block mt-[3px]"
                            }, null, 8, ["name"])) : (p(), y(b, {
                              key: 1,
                              name: "iconfont iconkaifazujian",
                              size: "20px",
                              class: "inline-block mt-[3px]"
                            })),
                            s("span", Zo, v(d.title), 1)
                          ], 8, Wo))), 128))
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
          s("div", Jo, [
            l(q, null, {
              default: i(() => [
                l(D, {
                  class: "page-btn absolute right-[20px]",
                  onClick: t[4] || (t[4] = (n) => o(e).changeCurrentIndex(-99))
                }, {
                  default: i(() => [
                    j(v(o(a)("posterSet")), 1)
                  ]),
                  _: 1
                }),
                s("div", Xo, [
                  s("div", {
                    class: "preview-head bg-no-repeat bg-center bg-cover cursor-pointer h-[64px]",
                    onClick: t[5] || (t[5] = (n) => o(e).changeCurrentIndex(-99))
                  }, [
                    s("div", Yo, [
                      s("div", Qo, v(o(e).name), 1)
                    ])
                  ]),
                  s("div", Ko, [
                    s("ul", et, [
                      l(I, {
                        effect: "light",
                        content: o(a)("moveUpComponentZIndex"),
                        placement: "right"
                      }, {
                        default: i(() => [
                          l(b, {
                            name: "iconfont iconjiantoushang",
                            size: "20px",
                            class: "block cursor-pointer leading-[40px]",
                            onClick: o(e).moveUpComponent
                          }, null, 8, ["onClick"])
                        ]),
                        _: 1
                      }, 8, ["content"]),
                      l(I, {
                        effect: "light",
                        content: o(a)("moveDownComponentZIndex"),
                        placement: "right"
                      }, {
                        default: i(() => [
                          l(b, {
                            name: "iconfont iconjiantouxia",
                            size: "20px",
                            class: "block cursor-pointer leading-[40px]",
                            onClick: o(e).moveDownComponent
                          }, null, 8, ["onClick"])
                        ]),
                        _: 1
                      }, 8, ["content"]),
                      l(I, {
                        effect: "light",
                        content: o(a)("copyComponent"),
                        placement: "right"
                      }, {
                        default: i(() => [
                          l(b, {
                            name: "iconfont iconcopy-line",
                            size: "20px",
                            class: "block cursor-pointer leading-[40px]",
                            onClick: o(e).copyComponent
                          }, null, 8, ["onClick"])
                        ]),
                        _: 1
                      }, 8, ["content"]),
                      l(I, {
                        effect: "light",
                        content: o(a)("delComponent"),
                        placement: "right"
                      }, {
                        default: i(() => [
                          l(b, {
                            name: "iconfont icondelete-line",
                            size: "20px",
                            class: "block cursor-pointer leading-[40px]",
                            onClick: o(e).delComponent
                          }, null, 8, ["onClick"])
                        ]),
                        _: 1
                      }, 8, ["content"]),
                      l(I, {
                        effect: "light",
                        content: o(a)("resetComponent"),
                        placement: "right"
                      }, {
                        default: i(() => [
                          l(b, {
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
                      style: oe(o(e).getGlobalStyle()),
                      onClick: t[6] || (t[6] = (n) => o(e).changeCurrentIndex(-99))
                    }, [
                      (p(!0), _(w, null, z(o(e).value, (n, m) => (p(), _("div", {
                        class: N(["item-wrap area-box select-none max-w-[720px] cursor-move", { selected: o(e).currentIndex == m }]),
                        id: n.id,
                        key: n.id,
                        style: oe(re(n)),
                        onMousedown: (d) => o(e).mouseDown(d, n.id, m),
                        onClick: S((d) => o(e).changeCurrentIndex(m, n), ["stop"])
                      }, [
                        (p(), y(te(B["preview-" + n.path]), { value: n }, null, 8, ["value"])),
                        s("span", {
                          class: "box1",
                          onMousedown: S((d) => o(e).resizeMouseDown(d, n, m), ["stop"])
                        }, null, 40, tt),
                        s("span", {
                          class: "box2",
                          onMousedown: S((d) => o(e).resizeMouseDown(d, n, m), ["stop"])
                        }, null, 40, nt),
                        s("span", {
                          class: "box3",
                          onMousedown: S((d) => o(e).resizeMouseDown(d, n, m), ["stop"])
                        }, null, 40, lt),
                        s("span", {
                          class: "box4",
                          onMousedown: S((d) => o(e).resizeMouseDown(d, n, m), ["stop"])
                        }, null, 40, st)
                      ], 46, ot))), 128))
                    ], 4)
                  ])
                ])
              ]),
              _: 1
            })
          ]),
          s("div", at, [
            l(q, null, {
              default: i(() => [
                l(he, {
                  class: "box-card",
                  shadow: "never"
                }, {
                  header: i(() => {
                    var n;
                    return [
                      s("div", it, [
                        s("span", rt, v(o(e).currentIndex == -99 ? o(a)("posterSet") : (n = o(e).editComponent) == null ? void 0 : n.componentTitle), 1)
                      ])
                    ];
                  }),
                  default: i(() => [
                    s("div", ct, [
                      o(e).currentComponent ? (p(), y(te(B[o(e).currentComponent]), {
                        key: 0,
                        value: o(e).value[o(e).currentIndex]
                      }, {
                        common: i(() => [
                          s("div", pt, [
                            s("h3", dt, v(o(a)("componentStyleTitle")), 1),
                            l(xe, {
                              "label-width": "100px",
                              class: "px-[10px]"
                            }, {
                              default: i(() => [
                                l(h, {
                                  label: o(a)("zIndex")
                                }, {
                                  default: i(() => [
                                    s("span", null, v(o(e).editComponent.zIndex), 1)
                                  ]),
                                  _: 1
                                }, 8, ["label"]),
                                o(e).editComponent.type == "text" ? (p(), _(w, { key: 0 }, [
                                  l(h, {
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
                                  l(h, {
                                    label: o(a)("textColor")
                                  }, {
                                    default: i(() => [
                                      l(Q, {
                                        modelValue: o(e).editComponent.fontColor,
                                        "onUpdate:modelValue": t[8] || (t[8] = (n) => o(e).editComponent.fontColor = n)
                                      }, null, 8, ["modelValue"])
                                    ]),
                                    _: 1
                                  }, 8, ["label"]),
                                  l(h, {
                                    label: o(a)("weight")
                                  }, {
                                    default: i(() => [
                                      l(ve, {
                                        modelValue: o(e).editComponent.weight,
                                        "onUpdate:modelValue": t[9] || (t[9] = (n) => o(e).editComponent.weight = n)
                                      }, null, 8, ["modelValue"])
                                    ]),
                                    _: 1
                                  }, 8, ["label"]),
                                  l(h, {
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
                                ], 64)) : k("", !0),
                                o(e).editComponent.type == "image" ? (p(), y(h, {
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
                                }, 8, ["label"])) : k("", !0),
                                o(e).editComponent.type == "draw" ? (p(), _(w, { key: 2 }, [
                                  l(h, {
                                    label: o(a)("drawType")
                                  }, {
                                    default: i(() => [
                                      l(ge, {
                                        modelValue: o(e).editComponent.drawType,
                                        "onUpdate:modelValue": t[12] || (t[12] = (n) => o(e).editComponent.drawType = n)
                                      }, {
                                        default: i(() => [
                                          l(fe, { label: "Polygon" }, {
                                            default: i(() => [
                                              j(v(o(a)("polygon")), 1)
                                            ]),
                                            _: 1
                                          })
                                        ]),
                                        _: 1
                                      }, 8, ["modelValue"])
                                    ]),
                                    _: 1
                                  }, 8, ["label"]),
                                  l(h, {
                                    label: o(a)("bgColor")
                                  }, {
                                    default: i(() => [
                                      l(Q, {
                                        modelValue: o(e).editComponent.bgColor,
                                        "onUpdate:modelValue": t[13] || (t[13] = (n) => o(e).editComponent.bgColor = n)
                                      }, null, 8, ["modelValue"])
                                    ]),
                                    _: 1
                                  }, 8, ["label"])
                                ], 64)) : k("", !0),
                                o(e).editComponent.type != "draw" && o(e).editComponent.type != "image" && o(e).editComponent.type != "qrcode" ? (p(), _(w, { key: 3 }, [
                                  l(h, {
                                    label: o(a)("horizontalAlignment")
                                  }, {
                                    default: i(() => [
                                      s("ul", mt, [
                                        (p(!0), _(w, null, z(W.value, (n, m) => (p(), _("li", {
                                          class: N(["w-[50px] h-[32px] flex items-center justify-center border-solid  border-[1px] border-[#eee] cursor-pointer", { "border-r-transparent": W.value.length != m + 1 }, n.className == o(e).editComponent.x ? "!border-[var(--el-color-primary)]" : ""]),
                                          onClick: (d) => J("x", n)
                                        }, [
                                          s("span", {
                                            class: N(["iconfont !text-[20px]", n.src]),
                                            title: n.name
                                          }, null, 10, ut)
                                        ], 10, _t))), 256))
                                      ]),
                                      s("div", vt, v(o(a)("AlignTips")), 1)
                                    ]),
                                    _: 1
                                  }, 8, ["label"]),
                                  l(h, {
                                    label: o(a)("verticalAlignment")
                                  }, {
                                    default: i(() => [
                                      s("ul", ft, [
                                        (p(!0), _(w, null, z(Z.value, (n, m) => (p(), _("li", {
                                          class: N(["w-[50px] h-[32px] flex items-center justify-center border-solid  border-[1px] border-[#eee] cursor-pointer", { "border-r-transparent": Z.value.length != m + 1 }, n.className == o(e).editComponent.y ? "!border-[var(--el-color-primary)]" : ""]),
                                          onClick: (d) => J("y", n)
                                        }, [
                                          s("span", {
                                            class: N(["iconfont !text-[20px]", n.src]),
                                            title: n.name
                                          }, null, 10, xt)
                                        ], 10, gt))), 256))
                                      ])
                                    ]),
                                    _: 1
                                  }, 8, ["label"])
                                ], 64)) : k("", !0)
                              ]),
                              _: 1
                            })
                          ])
                        ]),
                        _: 1
                      }, 8, ["value"])) : k("", !0)
                    ])
                  ]),
                  _: 1
                })
              ]),
              _: 1
            })
          ])
        ]),
        l(be, {
          modelValue: U.value,
          "onUpdate:modelValue": t[14] || (t[14] = (n) => U.value = n),
          title: o(a)("previewDialogTitle"),
          width: "400px",
          height: "640px"
        }, {
          default: i(() => [
            A.value ? (p(), _("div", ht, [
              s("img", {
                src: o(ko)(A.value),
                class: "w-[360px] h-[640px]"
              }, null, 8, bt)
            ])) : k("", !0)
          ]),
          _: 1
        }, 8, ["modelValue", "title"])
      ]);
    };
  }
});
const En = /* @__PURE__ */ Mo(wt, [["__scopeId", "data-v-ccf498ef"]]);
export {
  En as default
};
