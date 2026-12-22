<template>
  <div class="main-container p-4">
    <el-card>
      <el-descriptions column="1" title="在线更新">
        <el-descriptions-item label="温馨提示"
          >升级前请务必做好数据和文件备份</el-descriptions-item
        >
      </el-descriptions>
    </el-card>
    <el-card
      class="mt-2"
      v-loading="loading"
      element-loading-text="更新中,请稍后..."
    >
      <div class="flex ml-2">
        <div class="flex items-center text-center">
          <span
            class="border-solid border-2 border-indigo-600 rounded-md p-1 text-sm text-indigo-600"
            >当前版本</span
          >
          <span class="ml-2 font-bold text-4xl text-gray-500">{{
            formData.version
          }}</span>
        </div>
        <div class="flex items-center text-center ml-12">
          <span
            class="border-solid border-2 border-indigo-600 rounded-md p-1 text-sm text-indigo-600"
            >最新版本</span
          >
          <span class="ml-2 font-bold text-4xl">{{
            formData.last_version
          }}</span>
          <div v-if="formData.isupdate == 0" class="flex p-6 ml-12">
            <span
              class="bg-slate-100 p-2 text-sm bg-cover rounded-md text-gray-400"
              >暂无更新</span
            >
          </div>
          <div v-if="formData.isupdate == 1" class="flex p-6 ml-12">
            <el-button type="primary" @click="cloudUpdate()"
              >立即更新</el-button
            >
          </div>
        </div>
        <div class="flex items-center text-center ml-12">
          <span class="text-gray-400">站点权限0755，所有者www</span>
        </div>
      </div>
      <span class="text-2xl text-gray-400 ml-2">更新日志</span>
      <div class="flex mt-4 flex-wrap">
        <el-card
          v-for="(item, key) in formData.version_list"
          :key="key"
          class="m-2"
        >
          <div
            v-if="item.is_use == '1'"
            style="width: 360px; overflow-y: auto; height: 240px"
          >
            <span class="font-bold text-4xl text-gray-500">{{
              item.version
            }}</span>
            <span class="text-sm ml-4 text-gray">{{ item.create_time }}</span>
            <div class="mt-2" v-html="item.desc"></div>
          </div>
        </el-card>
      </div>
    </el-card>
  </div>
</template>
  
<script lang="ts" setup>
import { checkupdate, doupdate } from "@/addon/tk_business/api/update";
import { reactive, ref } from "vue";
const version = ref();
const loading = ref();
const value = ref("update");
const formData = reactive({
  version: "",
  last_version: "",
  last_id: "",
  isupdate: "",
  version_list: [],
});
const cloudUpdate = async () => {
  try {
    await ElMessageBox.confirm(
      "温馨提示:执行更新前请务必备份数据和站点文件，二开文件升级将会被覆盖，再次提醒做好文件和数据备份",
      "确认",
      {
        confirmButtonText: "确定",
        cancelButtonText: "取消",
        type: "warning",
      }
    );
    loading.value = true;
    const data = await doupdate({});
    if (data.data == true) {
      loading.value = false;
      ElMessage({
        message: "更新成功",
        type: "success",
      });
    } else {
      ElMessage({
        message: "更新失败",
        type: "error",
      });
    }
    getData();
  } catch (error) {}
};
const getData = async () => {
  const data = await checkupdate({});
  loading.value = false;
  for (const key in formData) {
    //@ts-ignore
    formData[key] = data.data[key];
  }
  Object.assign(version.value, data.data);
};
getData();
</script>
  
<style lang="scss" scoped>
.d-card {
  margin-top: 12px;
  width: 180px;
  text-align: center;
  background: linear-gradient(127deg, #273de3, #273de3 70.71%);
  color: aliceblue;
  backdrop-filter: blur(10px);
  font-size: 18px;
  border-radius: 18px;
}
</style>
  