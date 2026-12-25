import { ElIcon as Q, ElButton as W, ElInput as X, ElFormItem as Y, ElRadio as Z, ElRadioGroup as ee, ElColorPicker as le, ElSwitch as se, ElDivider as te, ElForm as ae, ElCard as oe, ElLoadingDirective as ie } from "element-plus/es";
import ne from "./index-86e9d9b0.js";
import { defineComponent as _e, computed as N, ref as E, onMounted as re, openBlock as _, createElementBlock as r, withDirectives as ce, createBlock as V, withCtx as i, createElementVNode as e, toDisplayString as d, Fragment as v, renderList as k, normalizeClass as F, createVNode as a, unref as L, createTextVNode as u, createCommentVNode as m, normalizeStyle as S, pushScopeId as de, popScopeId as ue } from "vue";
import { useRoute as fe } from "vue-router";
import { Check as pe } from "@element-plus/icons-vue";
import { img as me } from "/admin/assets/shared/core-shared.js";
import { h as ve, s as he } from "./category-ee7b0d66.js";
import { _ as we } from "./_plugin-vue_export-helper-dad06003.js";
import "./index.vue_vue_type_style_index_0_lang-56926009.js";
import "/admin/assets/shared/admin-lang.js";
import "./attachment-42108ec9.js";
import "./index.vue_vue_type_script_setup_true_lang-ae963a3b.js";
import "./index.vue_vue_type_script_setup_true_lang-5de6e358.js";

import "./index.vue_vue_type_script_setup_true_lang-5a5a43e9.js";
import "/admin/assets/shared/core-shared.js";
import "/admin/assets/shared/core-shared.js";
import "/admin/assets/shared/core-shared.js";
import "/admin/assets/shared/core-shared.js";
import "./sortable.esm-fc069a97.js";
import "/admin/assets/shared/core-shared.js";
const o = (C) => (de("data-v-035cc400"), C = C(), ue(), C), be = { class: "main-container category-config-page" }, ge = { class: "flex justify-between items-center mb-[20px]" }, ye = { class: "text-page-title" }, xe = /* @__PURE__ */ o(() => /* @__PURE__ */ e("p", { class: "text-[12px] text-[#909399] mt-[6px]" }, " 为当前站点配置 H5 / 小程序「服务分类」页面的排版模板、顶部搜索、横幅广告、底部客服悬浮条与主题色，保存后前端实时生效。 ", -1)), Ve = { class: "section-block mb-[24px]" }, ke = /* @__PURE__ */ o(() => /* @__PURE__ */ e("h3", { class: "panel-title !text-[15px] mb-[14px]" }, "一、选择分类页排版模板", -1)), Ce = { class: "template-grid" }, Ee = ["onClick"], Ue = {
  key: 0,
  class: "template-card__badge"
}, Be = /* @__PURE__ */ o(() => /* @__PURE__ */ e("div", { class: "wf-statusbar" }, [
  /* @__PURE__ */ e("span", null, "9:41"),
  /* @__PURE__ */ e("span", { class: "wf-pill" })
], -1)), qe = /* @__PURE__ */ o(() => /* @__PURE__ */ e("div", { class: "wf-header wf-header--center" }, "服务分类", -1)), Fe = /* @__PURE__ */ o(() => /* @__PURE__ */ e("div", { class: "wf-search" }, [
  /* @__PURE__ */ e("span", null, "🔍 搜索服务项目")
], -1)), Se = { class: "wf-body wf-body--split" }, Te = /* @__PURE__ */ o(() => /* @__PURE__ */ e("div", { class: "wf-left" }, [
  /* @__PURE__ */ e("div", { class: "wf-left-item is-on-default" }, "保洁清洗"),
  /* @__PURE__ */ e("div", { class: "wf-left-item" }, "家电维修"),
  /* @__PURE__ */ e("div", { class: "wf-left-item" }, "上门安装"),
  /* @__PURE__ */ e("div", { class: "wf-left-item" }, "管道疏通"),
  /* @__PURE__ */ e("div", { class: "wf-left-item" }, "保姆月嫂")
], -1)), Me = { class: "wf-right" }, De = /* @__PURE__ */ o(() => /* @__PURE__ */ e("div", { class: "wf-thumb" }, null, -1)), Ie = /* @__PURE__ */ o(() => /* @__PURE__ */ e("div", { class: "wf-lines" }, [
  /* @__PURE__ */ e("div", { class: "wf-line wf-line--lg" }),
  /* @__PURE__ */ e("div", { class: "wf-line wf-line--sm" }),
  /* @__PURE__ */ e("div", { class: "wf-price" }, "¥88")
], -1)), Ne = [
  De,
  Ie
], Le = /* @__PURE__ */ o(() => /* @__PURE__ */ e("div", { class: "wf-search wf-search--wsf" }, [
  /* @__PURE__ */ e("span", { class: "wf-city" }, "崇川区▾"),
  /* @__PURE__ */ e("span", null, "打孔/开孔")
], -1)), Re = /* @__PURE__ */ o(() => /* @__PURE__ */ e("div", { class: "wf-top-cats" }, [
  /* @__PURE__ */ e("div", { class: "wf-top-cat is-on-wsf" }, [
    /* @__PURE__ */ e("div", { class: "wf-circle" }),
    /* @__PURE__ */ e("span", null, "安装")
  ]),
  /* @__PURE__ */ e("div", { class: "wf-top-cat" }, [
    /* @__PURE__ */ e("div", { class: "wf-circle" }),
    /* @__PURE__ */ e("span", null, "维修")
  ]),
  /* @__PURE__ */ e("div", { class: "wf-top-cat" }, [
    /* @__PURE__ */ e("div", { class: "wf-circle" }),
    /* @__PURE__ */ e("span", null, "清洗")
  ]),
  /* @__PURE__ */ e("div", { class: "wf-top-cat" }, [
    /* @__PURE__ */ e("div", { class: "wf-circle" }),
    /* @__PURE__ */ e("span", null, "修缮")
  ]),
  /* @__PURE__ */ e("div", { class: "wf-top-cat" }, [
    /* @__PURE__ */ e("div", { class: "wf-circle" }),
    /* @__PURE__ */ e("span", null, "展开")
  ])
], -1)), Oe = { class: "wf-body wf-body--split wf-body--wsf" }, je = /* @__PURE__ */ o(() => /* @__PURE__ */ e("div", { class: "wf-left wf-left--wsf" }, [
  /* @__PURE__ */ e("div", { class: "wf-left-item is-on-wsf" }, "热门服务"),
  /* @__PURE__ */ e("div", { class: "wf-left-item" }, "家电安装"),
  /* @__PURE__ */ e("div", { class: "wf-left-item" }, "电路灯具"),
  /* @__PURE__ */ e("div", { class: "wf-left-item" }, "家具安装")
], -1)), ze = { class: "wf-right" }, Pe = { class: "wf-grid3" }, $e = /* @__PURE__ */ o(() => /* @__PURE__ */ e("div", { class: "wf-grid3-img" }, null, -1)), Ae = /* @__PURE__ */ o(() => /* @__PURE__ */ e("div", { class: "wf-grid3-txt" }, null, -1)), Ge = [
  $e,
  Ae
], He = /* @__PURE__ */ o(() => /* @__PURE__ */ e("div", { class: "wf-float-bar" }, "没找到想要的服务？试试联系客服>", -1)), Je = /* @__PURE__ */ o(() => /* @__PURE__ */ e("div", { class: "wf-header wf-header--center" }, "全部商品", -1)), Ke = /* @__PURE__ */ o(() => /* @__PURE__ */ e("div", { class: "wf-search wf-search--qx" }, [
  /* @__PURE__ */ e("span", null, "🔍 37元找特惠保洁"),
  /* @__PURE__ */ e("span", { class: "wf-mic" }, "🎙")
], -1)), Qe = { class: "wf-body wf-body--split" }, We = /* @__PURE__ */ o(() => /* @__PURE__ */ e("div", { class: "wf-left wf-left--qx" }, [
  /* @__PURE__ */ e("div", { class: "wf-left-item is-on-qx" }, "热销TOP"),
  /* @__PURE__ */ e("div", { class: "wf-left-item" }, "家庭保洁"),
  /* @__PURE__ */ e("div", { class: "wf-left-item" }, "星保姆"),
  /* @__PURE__ */ e("div", { class: "wf-left-item" }, "家电清洗"),
  /* @__PURE__ */ e("div", { class: "wf-left-item" }, "好物优品")
], -1)), Xe = { class: "wf-right" }, Ye = /* @__PURE__ */ o(() => /* @__PURE__ */ e("div", { class: "wf-banner-qx" }, "活动主推横幅", -1)), Ze = /* @__PURE__ */ o(() => /* @__PURE__ */ e("div", { class: "wf-sec-title" }, "— 热门精选 —", -1)), el = { class: "wf-grid3" }, ll = /* @__PURE__ */ o(() => /* @__PURE__ */ e("div", { class: "wf-grid3-img wf-grid3-img--qx" }, null, -1)), sl = /* @__PURE__ */ o(() => /* @__PURE__ */ e("div", { class: "wf-grid3-txt" }, null, -1)), tl = [
  ll,
  sl
], al = /* @__PURE__ */ o(() => /* @__PURE__ */ e("div", { class: "wf-tabbar" }, [
  /* @__PURE__ */ e("span", null, "首页"),
  /* @__PURE__ */ e("span", { class: "is-cur" }, "分类"),
  /* @__PURE__ */ e("span", null, "订单"),
  /* @__PURE__ */ e("span", null, "我的")
], -1)), ol = { class: "template-card__info" }, il = { class: "template-card__title" }, nl = { class: "template-card__desc" }, _l = { class: "config-layout" }, rl = { class: "config-form-wrap" }, cl = { class: "flex items-center justify-between mb-[14px]" }, dl = /* @__PURE__ */ o(() => /* @__PURE__ */ e("h3", { class: "panel-title !text-[15px] !mb-0" }, "二、页面文案与元素配置", -1)), ul = { class: "flex items-center gap-[10px]" }, fl = /* @__PURE__ */ o(() => /* @__PURE__ */ e("span", { class: "ml-[10px] text-[12px] text-[#909399]" }, "开启后顶部展示横向一级图标栏（万师傅风格默认开启）", -1)), pl = /* @__PURE__ */ o(() => /* @__PURE__ */ e("span", { class: "ml-[10px] text-[12px] text-[#909399]" }, " 开启后在右侧商品网格顶部展示营销/专题横幅图 ", -1)), ml = { class: "mt-[8px]" }, vl = /* @__PURE__ */ o(() => /* @__PURE__ */ e("div", { class: "form-tip" }, "建议尺寸 520×180px，支持后台素材库 / 腾讯云 COS 选图。", -1)), hl = /* @__PURE__ */ o(() => /* @__PURE__ */ e("span", { class: "ml-[10px] text-[12px] text-[#909399]" }, " 开启后在 TabBar 上方展示单行客服引导条 ", -1)), wl = /* @__PURE__ */ o(() => /* @__PURE__ */ e("div", { class: "form-tip" }, "建议控制在 22 字以内，保证移动端单行不折行。", -1)), bl = { class: "config-summary-card" }, gl = /* @__PURE__ */ o(() => /* @__PURE__ */ e("div", { class: "summary-title" }, "当前生效配置预览", -1)), yl = { class: "summary-phone" }, xl = { class: "sp-top" }, Vl = { class: "sp-search" }, kl = {
  key: 0,
  class: "sp-city"
}, Cl = {
  key: 0,
  class: "sp-top-bar"
}, El = /* @__PURE__ */ o(() => /* @__PURE__ */ e("span", { class: "sp-chip" }, "维修", -1)), Ul = /* @__PURE__ */ o(() => /* @__PURE__ */ e("span", { class: "sp-chip" }, "清洗", -1)), Bl = /* @__PURE__ */ o(() => /* @__PURE__ */ e("span", { class: "sp-chip" }, "修缮", -1)), ql = {
  key: 1,
  class: "sp-banner"
}, Fl = ["src"], Sl = { key: 1 }, Tl = { class: "sp-body" }, Ml = /* @__PURE__ */ o(() => /* @__PURE__ */ e("div", { class: "sp-nav-item" }, "二级类目", -1)), Dl = /* @__PURE__ */ o(() => /* @__PURE__ */ e("div", { class: "sp-nav-item" }, "热门服务", -1)), Il = {
  key: 2,
  class: "sp-service-bar"
}, Nl = { class: "summary-meta" }, Ll = /* @__PURE__ */ o(() => /* @__PURE__ */ e("span", null, "排版模板：", -1)), Rl = /* @__PURE__ */ o(() => /* @__PURE__ */ e("span", null, "顶部横幅：", -1)), Ol = /* @__PURE__ */ o(() => /* @__PURE__ */ e("span", null, "客服悬浮条：", -1)), jl = /* @__PURE__ */ o(() => /* @__PURE__ */ e("span", null, "网格列数：", -1)), zl = { class: "fixed-footer-wrap" }, Pl = { class: "fixed-footer justify-center" }, $l = /* @__PURE__ */ _e({
  __name: "category_config",
  setup(C) {
    const R = fe(), O = N(() => {
      var n;
      return ((n = R.meta) == null ? void 0 : n.title) || "分类页排版设置";
    }), U = E(!1), B = E(!1), j = E(), h = {
      default: {
        template: "default",
        page_title: "服务分类",
        search_placeholder: "搜索服务项目",
        show_city_selector: !1,
        default_city: "",
        show_top_level_bar: !1,
        left_nav_style: "default",
        grid_columns: 3,
        show_banner: !1,
        banner_img: "",
        banner_link: "",
        show_service_bar: !1,
        service_bar_text: "",
        show_cart_fab: !1,
        primary_color: "#FF4D4F"
      },
      wanshifu: {
        template: "wanshifu",
        page_title: "全部服务",
        search_placeholder: "打孔/开孔",
        show_city_selector: !0,
        default_city: "崇川区",
        show_top_level_bar: !0,
        left_nav_style: "green_bar",
        grid_columns: 3,
        show_banner: !1,
        banner_img: "",
        banner_link: "",
        show_service_bar: !0,
        service_bar_text: "没找到想要的服务？试试联系客服>",
        show_cart_fab: !0,
        primary_color: "#00B36B"
      },
      qingxi: {
        template: "qingxi",
        page_title: "全部商品",
        search_placeholder: "37元找特惠保洁",
        show_city_selector: !1,
        default_city: "南通市",
        show_top_level_bar: !1,
        left_nav_style: "blue_bar",
        grid_columns: 3,
        show_banner: !0,
        banner_img: "https://homeservice-1259495898.cos.ap-guangzhou.myqcloud.com/upload/home_service/real_1to1/qx/qx_cat_banner_hot.png",
        banner_link: "/addon/home_service/user/pages/goods/list",
        show_service_bar: !1,
        service_bar_text: "",
        show_cart_fab: !1,
        primary_color: "#1677FF"
      }
    }, T = [
      {
        value: "default",
        label: "原版默认风格",
        desc: "经典左侧一级分类 + 右侧服务卡片列表，适合通用家政站点"
      },
      {
        value: "wanshifu",
        label: "万师傅风格",
        desc: "顶部搜索 + 横排一级图标胶囊 + 左二级导航 + 右3列实物网格 + 底部客服条"
      },
      {
        value: "qingxi",
        label: "轻喜到家风格",
        desc: "居中标题 + 语音搜索条 + 左10项分类 + 右侧顶部横幅 + 分组3列实拍网格"
      }
    ], l = E({
      ...h.default
    }), M = N(() => {
      const n = T.find((s) => s.value === l.value.template);
      return n ? n.label : "原版默认风格";
    }), y = (n, s = !1) => n === !0 || n === 1 || n === "1" || n === "true" ? !0 : n === !1 || n === 0 || n === "0" || n === "false" ? !1 : s, z = (n) => {
      const s = l.value.template;
      if (l.value.template = n, s !== n) {
        const p = h[n] || h.default;
        l.value.left_nav_style = p.left_nav_style, l.value.primary_color = p.primary_color, l.value.show_city_selector = p.show_city_selector, l.value.show_top_level_bar = p.show_top_level_bar, l.value.show_cart_fab = p.show_cart_fab;
      }
    }, P = (n) => {
      const s = h[n] || h.default;
      l.value = { ...s };
    }, q = async () => {
      U.value = !0;
      try {
        const n = await ve(), s = (n == null ? void 0 : n.data) || {}, p = ["default", "wanshifu", "qingxi"].includes(s.template) ? s.template : "default", f = h[p] || h.default;
        l.value = {
          ...f,
          ...s,
          template: p,
          show_city_selector: y(s.show_city_selector, f.show_city_selector),
          show_top_level_bar: y(s.show_top_level_bar, f.show_top_level_bar),
          show_banner: y(s.show_banner, f.show_banner),
          show_service_bar: y(s.show_service_bar, f.show_service_bar),
          show_cart_fab: y(s.show_cart_fab, f.show_cart_fab),
          grid_columns: Number(s.grid_columns) || f.grid_columns
        };
      } finally {
        U.value = !1;
      }
    }, $ = async () => {
      B.value = !0;
      try {
        const n = {
          ...l.value,
          show_city_selector: Boolean(l.value.show_city_selector),
          show_top_level_bar: Boolean(l.value.show_top_level_bar),
          show_banner: Boolean(l.value.show_banner),
          show_service_bar: Boolean(l.value.show_service_bar),
          show_cart_fab: Boolean(l.value.show_cart_fab),
          grid_columns: Number(l.value.grid_columns) || 3
        };
        await he(n), await q();
      } finally {
        B.value = !1;
      }
    };
    return re(() => {
      q();
    }), (n, s) => {
      const p = Q, f = W, w = X, c = Y, b = Z, D = ee, A = le, x = se, I = te, G = ne, H = ae, J = oe, K = ie;
      return _(), r("div", be, [
        ce((_(), V(J, {
          class: "box-card !border-none",
          shadow: "never"
        }, {
          default: i(() => [
            e("div", ge, [
              e("div", null, [
                e("span", ye, d(O.value), 1),
                xe
              ])
            ]),
            e("div", Ve, [
              ke,
              e("div", Ce, [
                (_(), r(v, null, k(T, (t) => e("div", {
                  key: t.value,
                  class: F(["template-card", { "is-active": l.value.template === t.value }]),
                  onClick: (g) => z(t.value)
                }, [
                  l.value.template === t.value ? (_(), r("div", Ue, [
                    a(p, null, {
                      default: i(() => [
                        a(L(pe))
                      ]),
                      _: 1
                    }),
                    u(" 当前选中 ")
                  ])) : m("", !0),
                  e("div", {
                    class: F(["phone-wireframe", "tpl-" + t.value])
                  }, [
                    Be,
                    t.value === "default" ? (_(), r(v, { key: 0 }, [
                      qe,
                      Fe,
                      e("div", Se, [
                        Te,
                        e("div", Me, [
                          (_(), r(v, null, k(3, (g) => e("div", {
                            class: "wf-card-row",
                            key: g
                          }, Ne)), 64))
                        ])
                      ])
                    ], 64)) : t.value === "wanshifu" ? (_(), r(v, { key: 1 }, [
                      Le,
                      Re,
                      e("div", Oe, [
                        je,
                        e("div", ze, [
                          e("div", Pe, [
                            (_(), r(v, null, k(6, (g) => e("div", {
                              class: "wf-grid3-item",
                              key: g
                            }, Ge)), 64))
                          ])
                        ])
                      ]),
                      He
                    ], 64)) : (_(), r(v, { key: 2 }, [
                      Je,
                      Ke,
                      e("div", Qe, [
                        We,
                        e("div", Xe, [
                          Ye,
                          Ze,
                          e("div", el, [
                            (_(), r(v, null, k(6, (g) => e("div", {
                              class: "wf-grid3-item",
                              key: g
                            }, tl)), 64))
                          ])
                        ])
                      ])
                    ], 64)),
                    al
                  ], 2),
                  e("div", ol, [
                    e("div", il, d(t.label), 1),
                    e("div", nl, d(t.desc), 1)
                  ])
                ], 10, Ee)), 64))
              ])
            ]),
            e("div", _l, [
              e("div", rl, [
                e("div", cl, [
                  dl,
                  a(f, {
                    link: "",
                    type: "primary",
                    onClick: s[0] || (s[0] = (t) => P(l.value.template))
                  }, {
                    default: i(() => [
                      u(" 恢复「" + d(M.value) + "」默认推荐值 ", 1)
                    ]),
                    _: 1
                  })
                ]),
                a(H, {
                  model: l.value,
                  "label-width": "145px",
                  ref_key: "formRef",
                  ref: j,
                  class: "page-form !px-0"
                }, {
                  default: i(() => [
                    a(c, { label: "页面标题" }, {
                      default: i(() => [
                        a(w, {
                          modelValue: l.value.page_title,
                          "onUpdate:modelValue": s[1] || (s[1] = (t) => l.value.page_title = t),
                          modelModifiers: { trim: !0 },
                          placeholder: "例如：服务分类 / 全部服务 / 全部商品",
                          maxlength: "20",
                          "show-word-limit": "",
                          class: "!w-[360px]",
                          clearable: ""
                        }, null, 8, ["modelValue"])
                      ]),
                      _: 1
                    }),
                    a(c, { label: "搜索框提示文案" }, {
                      default: i(() => [
                        a(w, {
                          modelValue: l.value.search_placeholder,
                          "onUpdate:modelValue": s[2] || (s[2] = (t) => l.value.search_placeholder = t),
                          modelModifiers: { trim: !0 },
                          placeholder: "请输入搜索框占位提示词",
                          maxlength: "40",
                          "show-word-limit": "",
                          class: "!w-[360px]",
                          clearable: ""
                        }, null, 8, ["modelValue"])
                      ]),
                      _: 1
                    }),
                    a(c, { label: "左侧导航样式" }, {
                      default: i(() => [
                        a(D, {
                          modelValue: l.value.left_nav_style,
                          "onUpdate:modelValue": s[3] || (s[3] = (t) => l.value.left_nav_style = t)
                        }, {
                          default: i(() => [
                            a(b, { label: "default" }, {
                              default: i(() => [
                                u("默认主题高亮")
                              ]),
                              _: 1
                            }),
                            a(b, { label: "green_bar" }, {
                              default: i(() => [
                                u("万师傅绿条高亮")
                              ]),
                              _: 1
                            }),
                            a(b, { label: "blue_bar" }, {
                              default: i(() => [
                                u("轻喜蓝条高亮")
                              ]),
                              _: 1
                            })
                          ]),
                          _: 1
                        }, 8, ["modelValue"])
                      ]),
                      _: 1
                    }),
                    a(c, { label: "右侧商品网格列数" }, {
                      default: i(() => [
                        a(D, {
                          modelValue: l.value.grid_columns,
                          "onUpdate:modelValue": s[4] || (s[4] = (t) => l.value.grid_columns = t)
                        }, {
                          default: i(() => [
                            a(b, { label: 2 }, {
                              default: i(() => [
                                u("2 列")
                              ]),
                              _: 1
                            }),
                            a(b, { label: 3 }, {
                              default: i(() => [
                                u("3 列（推荐）")
                              ]),
                              _: 1
                            }),
                            a(b, { label: 4 }, {
                              default: i(() => [
                                u("4 列")
                              ]),
                              _: 1
                            })
                          ]),
                          _: 1
                        }, 8, ["modelValue"])
                      ]),
                      _: 1
                    }),
                    a(c, { label: "主题强调色" }, {
                      default: i(() => [
                        e("div", ul, [
                          a(A, {
                            modelValue: l.value.primary_color,
                            "onUpdate:modelValue": s[5] || (s[5] = (t) => l.value.primary_color = t)
                          }, null, 8, ["modelValue"]),
                          a(w, {
                            modelValue: l.value.primary_color,
                            "onUpdate:modelValue": s[6] || (s[6] = (t) => l.value.primary_color = t),
                            modelModifiers: { trim: !0 },
                            class: "!w-[140px]",
                            placeholder: "#1677FF"
                          }, null, 8, ["modelValue"])
                        ])
                      ]),
                      _: 1
                    }),
                    a(c, { label: "顶部城市选择" }, {
                      default: i(() => [
                        a(x, {
                          modelValue: l.value.show_city_selector,
                          "onUpdate:modelValue": s[7] || (s[7] = (t) => l.value.show_city_selector = t)
                        }, null, 8, ["modelValue"]),
                        l.value.show_city_selector ? (_(), V(w, {
                          key: 0,
                          modelValue: l.value.default_city,
                          "onUpdate:modelValue": s[8] || (s[8] = (t) => l.value.default_city = t),
                          modelModifiers: { trim: !0 },
                          placeholder: "默认城市/区县，如：崇川区",
                          class: "!w-[180px] ml-[12px]",
                          clearable: ""
                        }, null, 8, ["modelValue"])) : m("", !0)
                      ]),
                      _: 1
                    }),
                    a(c, { label: "顶部横排一级分类" }, {
                      default: i(() => [
                        a(x, {
                          modelValue: l.value.show_top_level_bar,
                          "onUpdate:modelValue": s[9] || (s[9] = (t) => l.value.show_top_level_bar = t)
                        }, null, 8, ["modelValue"]),
                        fl
                      ]),
                      _: 1
                    }),
                    a(I, { "content-position": "left" }, {
                      default: i(() => [
                        u("顶部横幅设置")
                      ]),
                      _: 1
                    }),
                    a(c, { label: "显示顶部横幅" }, {
                      default: i(() => [
                        a(x, {
                          modelValue: l.value.show_banner,
                          "onUpdate:modelValue": s[10] || (s[10] = (t) => l.value.show_banner = t)
                        }, null, 8, ["modelValue"]),
                        pl
                      ]),
                      _: 1
                    }),
                    l.value.show_banner ? (_(), V(c, {
                      key: 0,
                      label: "顶部横幅图片"
                    }, {
                      default: i(() => [
                        e("div", null, [
                          a(G, {
                            modelValue: l.value.banner_img,
                            "onUpdate:modelValue": s[11] || (s[11] = (t) => l.value.banner_img = t),
                            limit: 1
                          }, null, 8, ["modelValue"]),
                          e("div", ml, [
                            a(w, {
                              modelValue: l.value.banner_img,
                              "onUpdate:modelValue": s[12] || (s[12] = (t) => l.value.banner_img = t),
                              modelModifiers: { trim: !0 },
                              placeholder: "支持从后台素材库选图或填写 COS 图片链接",
                              class: "!w-[380px]",
                              clearable: ""
                            }, null, 8, ["modelValue"])
                          ]),
                          vl
                        ])
                      ]),
                      _: 1
                    })) : m("", !0),
                    l.value.show_banner ? (_(), V(c, {
                      key: 1,
                      label: "横幅跳转链接"
                    }, {
                      default: i(() => [
                        a(w, {
                          modelValue: l.value.banner_link,
                          "onUpdate:modelValue": s[13] || (s[13] = (t) => l.value.banner_link = t),
                          modelModifiers: { trim: !0 },
                          placeholder: "例如：/addon/home_service/user/pages/goods/list",
                          class: "!w-[380px]",
                          clearable: ""
                        }, null, 8, ["modelValue"])
                      ]),
                      _: 1
                    })) : m("", !0),
                    a(I, { "content-position": "left" }, {
                      default: i(() => [
                        u("底部客服条与浮标")
                      ]),
                      _: 1
                    }),
                    a(c, { label: "显示底部客服条" }, {
                      default: i(() => [
                        a(x, {
                          modelValue: l.value.show_service_bar,
                          "onUpdate:modelValue": s[14] || (s[14] = (t) => l.value.show_service_bar = t)
                        }, null, 8, ["modelValue"]),
                        hl
                      ]),
                      _: 1
                    }),
                    l.value.show_service_bar ? (_(), V(c, {
                      key: 2,
                      label: "客服悬浮条文案"
                    }, {
                      default: i(() => [
                        a(w, {
                          modelValue: l.value.service_bar_text,
                          "onUpdate:modelValue": s[15] || (s[15] = (t) => l.value.service_bar_text = t),
                          modelModifiers: { trim: !0 },
                          placeholder: "例如：没找到想要的服务？试试联系客服>",
                          maxlength: "40",
                          "show-word-limit": "",
                          class: "!w-[360px]",
                          clearable: ""
                        }, null, 8, ["modelValue"]),
                        wl
                      ]),
                      _: 1
                    })) : m("", !0),
                    a(c, { label: "显示购物车浮标" }, {
                      default: i(() => [
                        a(x, {
                          modelValue: l.value.show_cart_fab,
                          "onUpdate:modelValue": s[16] || (s[16] = (t) => l.value.show_cart_fab = t)
                        }, null, 8, ["modelValue"])
                      ]),
                      _: 1
                    })
                  ]),
                  _: 1
                }, 8, ["model"])
              ]),
              e("div", bl, [
                gl,
                e("div", yl, [
                  e("div", xl, d(l.value.page_title || "服务分类"), 1),
                  e("div", Vl, [
                    l.value.show_city_selector ? (_(), r("span", kl, d(l.value.default_city || "崇川区") + "▾", 1)) : m("", !0),
                    e("span", null, "🔍 " + d(l.value.search_placeholder || "搜索服务项目"), 1)
                  ]),
                  l.value.show_top_level_bar ? (_(), r("div", Cl, [
                    e("span", {
                      class: "sp-chip",
                      style: S({ background: l.value.primary_color || "#00B36B", color: "#fff" })
                    }, "安装", 4),
                    El,
                    Ul,
                    Bl
                  ])) : m("", !0),
                  l.value.show_banner ? (_(), r("div", ql, [
                    l.value.banner_img ? (_(), r("img", {
                      key: 0,
                      src: L(me)(l.value.banner_img),
                      alt: "banner"
                    }, null, 8, Fl)) : (_(), r("span", Sl, "顶部横幅占位（未选图）"))
                  ])) : m("", !0),
                  e("div", Tl, [
                    e("div", {
                      class: F(["sp-nav", "nav-" + l.value.left_nav_style])
                    }, [
                      e("div", {
                        class: "sp-nav-item is-active",
                        style: S({ color: l.value.primary_color || void 0 })
                      }, "一级分类", 4),
                      Ml,
                      Dl
                    ], 2),
                    e("div", {
                      class: "sp-grid",
                      style: S({ gridTemplateColumns: `repeat(${l.value.grid_columns || 3}, 1fr)` })
                    }, [
                      (_(), r(v, null, k(6, (t) => e("div", {
                        class: "sp-cell",
                        key: t
                      })), 64))
                    ], 4)
                  ]),
                  l.value.show_service_bar ? (_(), r("div", Il, d(l.value.service_bar_text || "没找到想要的服务？试试联系客服>"), 1)) : m("", !0)
                ]),
                e("div", Nl, [
                  e("div", null, [
                    Ll,
                    e("strong", null, d(M.value), 1)
                  ]),
                  e("div", null, [
                    Rl,
                    e("strong", null, d(l.value.show_banner ? "开启" : "关闭"), 1)
                  ]),
                  e("div", null, [
                    Ol,
                    e("strong", null, d(l.value.show_service_bar ? "开启" : "关闭"), 1)
                  ]),
                  e("div", null, [
                    jl,
                    e("strong", null, d(l.value.grid_columns) + " 列", 1)
                  ])
                ])
              ])
            ])
          ]),
          _: 1
        })), [
          [K, U.value]
        ]),
        e("div", zl, [
          e("div", Pl, [
            a(f, {
              type: "primary",
              loading: B.value,
              onClick: $
            }, {
              default: i(() => [
                u("保存设置")
              ]),
              _: 1
            }, 8, ["loading"]),
            a(f, { onClick: q }, {
              default: i(() => [
                u("重置更改")
              ]),
              _: 1
            })
          ])
        ])
      ]);
    };
  }
});
const ds = /* @__PURE__ */ we($l, [["__scopeId", "data-v-035cc400"]]);
export {
  ds as default
};
