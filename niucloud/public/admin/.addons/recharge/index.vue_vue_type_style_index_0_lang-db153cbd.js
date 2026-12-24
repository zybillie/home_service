import { ElInput as E, ElUpload as g } from "element-plus/es";
import { defineComponent as x, computed as u, openBlock as V, createBlock as y, mergeProps as S, withCtx as n, renderSlot as v, createVNode as T, createTextVNode as U, toDisplayString as I, unref as R } from "vue";
import { t as d } from "/admin/assets/shared/admin-lang.js";
import { getToken as k } from "/admin/assets/shared/core-shared.js";
import { ElMessage as c } from "element-plus";
import { storage as w } from "/admin/assets/shared/core-shared.js";
import { config as r } from "/admin/assets/shared/core-shared.js";
const N = /* @__PURE__ */ x({
  __name: "index",
  props: {
    modelValue: {
      type: String,
      default: ""
    },
    api: {
      type: String,
      default: "sys/document/document"
    },
    accept: {
      type: String,
      default: ".doc,.docx,.xml,.txt,.pem,.zip,.rar,.7z,.crt,.key,.xls,.xlsx"
    }
  },
  emits: ["update:modelValue"],
  setup(i, { emit: m }) {
    const a = i, _ = m, l = u({
      get() {
        return a.modelValue;
      },
      set(e) {
        _("update:modelValue", e);
      }
    }), f = u(() => {
      const e = {};
      e[r.VITE_REQUEST_HEADER_TOKEN_KEY] = k(), e[r.VITE_REQUEST_HEADER_SITEID_KEY] = w.get("siteId") || 0;
      const t = r.VITE_APP_BASE_URL || "/adminapi/";
      return {
        action: `${t.endsWith("/") ? t : `${t}/`}${a.api}`,
        showFileList: !1,
        accept: a.accept,
        headers: e,
        onSuccess: (o, p) => {
          if (o.code != null && o.code != 1) {
            c({ message: o.msg, type: "error" });
            return;
          }
          l.value = o.data.url, c({ message: d("upload.success"), type: "success" });
        }
      };
    });
    return (e, t) => {
      const s = E, o = g;
      return V(), y(o, S(f.value, { class: "w-full upload-file" }), {
        default: n(() => [
          v(e.$slots, "default", {}, () => [
            T(s, {
              modelValue: l.value,
              "onUpdate:modelValue": t[0] || (t[0] = (p) => l.value = p),
              class: "w-full",
              readonly: !0,
              title: l.value
            }, {
              append: n(() => [
                U(I(R(d)("upload.root")), 1)
              ]),
              _: 1
            }, 8, ["modelValue", "title"])
          ])
        ]),
        _: 3
      }, 16);
    };
  }
});
export {
  N as _
};
