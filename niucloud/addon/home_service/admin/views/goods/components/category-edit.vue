<template>
    <el-dialog v-model="showDialog" :title="formData.category_id ? t('updateO2oGoodsCategory') : t('addO2oGoodsCategory')" width="500px" :destroy-on-close="true">
        <el-form :model="formData" label-width="90px" ref="formRef" :rules="formRules" class="page-form" v-loading="loading">
            <el-form-item :label="t('categoryName')" prop="category_name" label-width="150px">
                <el-input v-model.trim="formData.category_name" clearable :placeholder="t('categoryNamePlaceholder')" class="input-width" maxlength="30"  />
            </el-form-item>
            <el-form-item :label="t('upCategory')" label-width="150px">
                <el-select v-model="formData.pid" class="input-width">
                    <el-option :value="0" :label="t('categoryTips')" />
                    <el-option v-for="(item, index) in category_list" :key="index" :label="item.category_name" :value="item.category_id" />
                </el-select>
            </el-form-item>
            <el-form-item :label="t('image')" prop="image" label-width="150px">
                <upload-image v-model="formData.image" />
            </el-form-item>


          <el-form-item :label="t('adv_image')" prop="adv_image" label-width="150px">
            <upload-image v-model="formData.adv_image" />
          </el-form-item>

            <el-form-item :label="t('sort')" prop="sort" label-width="150px">
                <el-input v-model.trim="formData.sort" clearable :placeholder="t('sortPlaceholder')" class="input-width" @keyup="filterNumber($event)"  maxlength="8" />
            </el-form-item>
            <el-form-item label="分类描述" prop="intro" label-width="150px">
                <el-input v-model.trim="formData.intro" clearable placeholder="请输入分类描述" class="input-width" maxlength="10" show-word-limit />
            </el-form-item>

            <el-form-item :label="t('showCategory')" prop="sort" label-width="150px">
            <el-radio-group v-model="formData.is_show">
            <el-radio :label="1">{{ t('open') }}</el-radio>
            <el-radio :label="0">{{ t('close') }}</el-radio>
            </el-radio-group>
            </el-form-item>
            <el-form-item :label="t('settledCategory')" prop="sort" label-width="150px">
            <el-radio-group v-model="formData.is_settled">
            <el-radio :label="1">{{ t('settled') }}</el-radio>
            <el-radio :label="0">{{ t('nosettled') }}</el-radio>
            </el-radio-group>
            </el-form-item>
            <!-- 只有选择顶级分类时才显示是否支持选择技师 -->
            <el-form-item v-if="formData.pid === 0" label="是否支持选择技师" label-width="150px">
                <el-switch v-model="formData.is_select_technician" active-value="1" inactive-value="0" />
            </el-form-item>
            
            <el-form-item :label="t('specialNeeds')" prop="special_needs" label-width="150px">
                <el-select v-model="formData.special_needs" multiple collapse-tags :placeholder="t('specialNeedsPlaceholder')" class="input-width">
                    <el-option
                        v-for="option in (specialNeedsOptions || [])"
                        :key="option.id"
                        :label="t(option.name)"
                        :value="option.id"
                    />
                </el-select>
            </el-form-item>
        </el-form>

        <template #footer>
            <span class="dialog-footer">
                <el-button @click="showDialog = false">{{ t('cancel') }}</el-button>
                <el-button type="primary" :loading="loading" @click="confirm(formRef)">{{ t('confirm') }}</el-button>
            </span>
        </template>
    </el-dialog>
</template>

<script lang="ts" setup>
import { ref, reactive, computed } from 'vue'
import { t } from '@/lang'
import type { FormInstance } from 'element-plus'
import { addCategory, editCategory, getCategoryInfo, getCategory } from '@/addon/home_service/api/category'
import { getSpecialRequireList } from '@/addon/home_service/api/goods'
import { filterNumber } from '@/utils/common'

const props = defineProps<{
}>()

const showDialog = ref(false)
const loading = ref(false)

/**
 * 表单数据
 */
const initialFormData = {
    category_id: 0,
    category_name: '',
    image: '',
    adv_image: '',
    sort: 0,
    pid: 0,
    is_show: 1,
    is_settled: 1,
    intro: '',
    is_select_technician: 0,
    special_needs: [] as number[]
}

const formData: Record<string, any> = reactive({ ...initialFormData })

const formRef = ref<FormInstance>()

// 表单验证规则
const formRules = computed(() => {
    return {
        category_name: [
            { required: true, message: '请输入分类名称', trigger: 'blur' }
        ],
        image: [
            { required: true, message: '请上传分类图片', trigger: 'blur' }
        ],
        adv_image: [
            { required: true, message: '请上传广告图片', trigger: 'blur' }
        ],
        intro: [
            { required: true, message: '请输入分类描述', trigger: 'blur' }
        ]
    }
})

const emit = defineEmits(['complete'])

/**
 * 确认
 * @param formEl
 */
const confirm = async (formEl: FormInstance | undefined) => {
    if (loading.value || !formEl) return
    const save = formData.category_id > 0 ? editCategory : addCategory

    await formEl.validate(async (valid) => {
        if (valid) {
            loading.value = true

            // 准备提交数据，确保包含特殊需要信息
            const data = { ...formData }
            // 将特殊需要数组转换为逗号分隔的字符串
            if (data.special_needs && Array.isArray(data.special_needs) && data.special_needs.length > 0) {
                data.special_require = data.special_needs.join(',')
                delete data.special_needs
            }

            save(data).then(res => {
                loading.value = false
                showDialog.value = false
                emit('complete')
            }).catch(() => {
                loading.value = false
            })
        }
    })
}

const category_list = ref([])
const specialNeedsOptions = ref<Array<{id: number; name: string}>>([])

const setFormData = async (row: any = null) => {
    Object.assign(formData, initialFormData)
    // 获取分类列表数据
    category_list.value = await (await getCategory({ type: 1 })).data
    
    // 获取特殊需要列表数据
    const specialRequireRes = await getSpecialRequireList({})
    specialNeedsOptions.value = specialRequireRes.data
  
     loading.value = true
     if (row) {
        const data = await (await getCategoryInfo(row.category_id)).data
        if (data) {
            Object.keys(formData).forEach((key: string) => {
                if (data[key] != undefined) {
                    // 为is_select_technician字段添加特殊处理，确保转换为字符串类型
                    if (key === 'is_select_technician') {
                        formData[key] = String(data[key])
                    } else {
                        formData[key] = data[key]
                    }
                }
            })
        }
        // 处理特殊需要数据，支持多种格式
        if (data.special_needs) {
            if (Array.isArray(data.special_needs)) {
                // 如果已经是数字数组格式（编辑时传递的id数组），直接使用
                formData.special_needs = data.special_needs.filter(id => typeof id === 'number')
            } else if (typeof data.special_needs === 'object' && data.special_needs.length !== undefined) {
                // 如果是对象数组（显示用），提取id
                formData.special_needs = data.special_needs.map((item: any) => item.id)
            } else {
                formData.special_needs = []
            }
        } else if (typeof data.special_require === 'string' && data.special_require) {
            // 如果是逗号分割的字符串，转换为数组
            formData.special_needs = data.special_require.split(',').filter((id: string) => id.trim()).map((id: string) => Number(id.trim()))
        } else {
            formData.special_needs = []
        }
        if(row.special_needs && row.special_needs.length > 0){
            formData.special_needs = row.special_needs
        }
        // 排除当前分类本身（避免选择自己作为上级分类）
        if (formData.category_id > 0) {
            for (let i in category_list.value) {
                if (formData.category_id == category_list.value[i].category_id) {
                    category_list.value.splice(i, 1)
                }
            }
        }

    console.log(formData.special_needs)

    }
    loading.value = false
}

defineExpose({
    showDialog,
    setFormData
})
</script>

<style lang="scss" scoped></style>
