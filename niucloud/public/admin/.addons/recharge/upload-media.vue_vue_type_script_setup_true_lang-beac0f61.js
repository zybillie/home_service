import { ElUpload as u } from "element-plus/es";
import { defineComponent as _, ref as f, computed as d, openBlock as E, createBlock as g, mergeProps as R, withCtx as T, renderSlot as S } from "vue";
import { getToken as h } from "/admin/assets/shared/core-shared.js";
import { storage as y } from "/admin/assets/shared/core-shared.js";
import { ElMessage as I } from "element-plus";
import { config as a } from "/admin/assets/shared/core-shared.js";
const P = /* @__PURE__ */ _({
  __name: "upload-media",
  props: {
    type: {
      type: String,
      default: "image"
    }
  },
  emits: ["success"],
  setup(c, { emit: n }) {
    const m = c, l = n, r = f(null), i = d(() => {
      const e = {};
      return e[a.VITE_REQUEST_HEADER_TOKEN_KEY] = h(), e[a.VITE_REQUEST_HEADER_SITEID_KEY] = y.get("siteId") || 0, {
        action: `${a.VITE_APP_BASE_URL}/wechat/media/${m.type}`,
        multiple: !0,
        headers: e,
        accept: m.type == "image" ? ".bmp,.png,.jpeg,.jpg,.gif" : ".mp4",
        onSuccess: (o, t, v) => {
          var p, s;
          o.code >= 1 ? (l("success", o.data), (p = r.value) == null || p.handleRemove(t)) : (t.status = "fail", (s = r.value) == null || s.handleRemove(t), I({ message: o.msg, type: "error" }));
        }
      };
    });
    return (e, o) => {
      const t = u;
      return E(), g(t, R(i.value, {
        ref_key: "uploadRef",
        ref: r
      }), {
        default: T(() => [
          S(e.$slots, "default")
        ]),
        _: 3
      }, 16);
    };
  }
});
export {
  P as _
};
