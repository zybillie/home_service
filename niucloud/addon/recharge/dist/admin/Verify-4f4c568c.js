import z from "./VerifySlide-9905d4ee.js";
import g from "./VerifyPoints-6a3b4edb.js";
import { toRefs as k, ref as c, computed as w, watchEffect as T, withDirectives as V, openBlock as p, createElementBlock as u, normalizeClass as y, createElementVNode as a, normalizeStyle as d, createTextVNode as B, createCommentVNode as v, createBlock as N, resolveDynamicComponent as C, vShow as j } from "vue";
import { _ as E } from "./_plugin-vue_export-helper-dad06003.js";
import "./index-37ca7efe.js";
import "./_commonjsHelpers-e7ea1525.js";
import "axios";
import "/admin/assets/shared/core-shared.js";
const O = {
  name: "Vue2Verify",
  components: {
    VerifySlide: z,
    VerifyPoints: g
  },
  props: {
    captchaType: {
      type: String,
      required: !0
    },
    figure: {
      type: Number
    },
    arith: {
      type: Number
    },
    mode: {
      type: String,
      default: "pop"
    },
    vSpace: {
      type: Number
    },
    explain: {
      type: String
    },
    imgSize: {
      type: Object,
      default() {
        return {
          width: "310px",
          height: "155px"
        };
      }
    },
    blockSize: {
      type: Object
    },
    barSize: {
      type: Object
    }
  },
  setup(m) {
    const { captchaType: i, figure: e, arith: t, mode: n, vSpace: S, explain: f, imgSize: R, blockSize: W, barSize: A } = k(m), o = c(!1), r = c(void 0), l = c(void 0), s = c({}), h = w(() => n.value == "pop" ? o.value : !0), b = () => {
      s.value.refresh && s.value.refresh();
    }, x = () => {
      o.value = !1, b();
    }, _ = () => {
      n.value == "pop" && (o.value = !0);
    };
    return T(() => {
      switch (i.value) {
        case "blockPuzzle":
          r.value = "2", l.value = "VerifySlide";
          break;
        case "clickWord":
          r.value = "", l.value = "VerifyPoints";
          break;
      }
    }), {
      clickShow: o,
      verifyType: r,
      componentType: l,
      instance: s,
      showBox: h,
      closeBox: x,
      show: _
    };
  }
}, P = {
  key: 0,
  class: "verifybox-top"
}, D = /* @__PURE__ */ a("i", { class: "iconfont icon-close" }, null, -1), q = [
  D
];
function I(m, i, e, t, n, S) {
  return V((p(), u("div", {
    class: y(e.mode == "pop" ? "mask" : "")
  }, [
    a("div", {
      class: y(e.mode == "pop" ? "verifybox" : ""),
      style: d({ "max-width": parseInt(e.imgSize.width) + 30 + "px" })
    }, [
      e.mode == "pop" ? (p(), u("div", P, [
        B(" 请完成安全验证 "),
        a("span", {
          class: "verifybox-close",
          onClick: i[0] || (i[0] = (...f) => t.closeBox && t.closeBox(...f))
        }, q)
      ])) : v("", !0),
      a("div", {
        class: "verifybox-bottom",
        style: d({ padding: e.mode == "pop" ? "15px" : "0" })
      }, [
        t.componentType ? (p(), N(C(t.componentType), {
          key: 0,
          captchaType: e.captchaType,
          type: t.verifyType,
          figure: e.figure,
          arith: e.arith,
          mode: e.mode,
          vSpace: e.vSpace,
          explain: e.explain,
          imgSize: e.imgSize,
          blockSize: e.blockSize,
          barSize: e.barSize,
          ref: "instance"
        }, null, 8, ["captchaType", "type", "figure", "arith", "mode", "vSpace", "explain", "imgSize", "blockSize", "barSize"])) : v("", !0)
      ], 4)
    ], 6)
  ], 2)), [
    [j, t.showBox]
  ]);
}
const U = /* @__PURE__ */ E(O, [["render", I]]);
export {
  U as default
};
