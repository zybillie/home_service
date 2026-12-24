import { ElButton as f, ElUpload as g } from "element-plus/es";
import { defineComponent as E, computed as y, openBlock as T, createBlock as w, mergeProps as S, withCtx as m, renderSlot as V, createVNode as v, createTextVNode as h, toDisplayString as x, unref as A } from "vue";
import { t as s } from "/admin/assets/shared/admin-lang.js";
import { getToken as I } from "/admin/assets/shared/core-shared.js";
import { ElMessage as i } from "element-plus";
import { storage as R } from "/admin/assets/shared/core-shared.js";
import { config as r } from "/admin/assets/shared/core-shared.js";
const N = /* @__PURE__ */ E({
  __name: "index",
  props: {
    modelValue: {
      type: String,
      default: ""
    },
    api: {
      type: String,
      default: "sys/audio"
    }
  },
  emits: ["update:modelValue"],
  setup(l, { emit: n }) {
    const d = l, p = n, c = y({
      get() {
        return d.modelValue;
      },
      set(e) {
        p("update:modelValue", e);
      }
    }), o = {
      action: `${r.VITE_APP_BASE_URL || "/adminapi/"}${d.api}`,
      showFileList: !1,
      headers: {},
      accept: "audio/*,.mp3,.wav,.ogg,.m4a,.flac,.aac,.wma",
      beforeUpload: (e) => {
        const a = ["audio/mp3", "audio/wav", "audio/ogg", "audio/m4a", "audio/flac", "audio/aac", "audio/wma", "audio/mpeg"], t = [".mp3", ".wav", ".ogg", ".m4a", ".flac", ".aac", ".wma"];
        return a.includes(e.type) || t.some((_) => e.name.toLowerCase().endsWith(_)) ? !0 : (i({ message: s("请上传音频文件"), type: "error" }), !1);
      },
      onSuccess: (e, a) => {
        if (e.code != null && e.code != 1) {
          i({ message: e.msg, type: "error" });
          return;
        }
        c.value = e.data.url, i({ message: s("upload.success"), type: "success" });
      }
    };
    return o.headers[r.VITE_REQUEST_HEADER_TOKEN_KEY] = I(), o.headers[r.VITE_REQUEST_HEADER_SITEID_KEY] = R.get("siteId") || 0, (e, a) => {
      const t = f, u = g;
      return T(), w(u, S(o, { class: "upload-file" }), {
        default: m(() => [
          V(e.$slots, "default", {}, () => [
            v(t, { type: "primary" }, {
              default: m(() => [
                h(x(A(s)("上传音频")), 1)
              ]),
              _: 1
            })
          ])
        ]),
        _: 3
      }, 16);
    };
  }
});
export {
  N as default
};
