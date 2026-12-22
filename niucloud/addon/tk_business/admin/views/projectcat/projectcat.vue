<template>
    <div class="main-container">
        <el-card class="box-card !border-none" shadow="never">

            <div class="flex justify-between items-center">
                <span class="text-lg">{{pageName}}</span>
                <el-button type="primary" @click="addEvent">
                    {{ t('addProjectCat') }}
                </el-button>
            </div>

            <el-card class="box-card !border-none my-[10px] table-search-wrap" shadow="never">
                <el-form :inline="true" :model="projectCatTable.searchParam" ref="searchFormRef">
                    <el-form-item :label="t('name')" prop="name">
    <el-input v-model="projectCatTable.searchParam.name" :placeholder="t('namePlaceholder')" />
</el-form-item>
                    <el-form-item :label="t('createTime')" prop="create_time">
    <el-date-picker v-model="projectCatTable.searchParam.create_time" type="datetimerange" format="YYYY-MM-DD hh:mm:ss"
        :start-placeholder="t('startDate')" :end-placeholder="t('endDate')" />
</el-form-item>

                    <el-form-item>
                        <el-button type="primary" @click="loadProjectCatList()">{{ t('search') }}</el-button>
                        <el-button @click="resetForm(searchFormRef)">{{ t('reset') }}</el-button>
                    </el-form-item>
                </el-form>
            </el-card>

            <div class="mt-[10px]">
                <el-table :data="projectCatTable.data" size="large" v-loading="projectCatTable.loading">
                    <template #empty>
                        <span>{{ !projectCatTable.loading ? t('emptyData') : '' }}</span>
                    </template>
                    <el-table-column prop="name" :label="t('name')" min-width="120" :show-overflow-tooltip="true"/>

                     <el-table-column :label="t('image')" width="100" align="left">
    <template #default="{ row }">
        <el-avatar v-if="row.image" :src="img(row.image)" />
        <el-avatar v-else icon="UserFilled" />
    </template>
</el-table-column>
                    <el-table-column prop="sort" :label="t('sort')" min-width="120" :show-overflow-tooltip="true"/>

                    <el-table-column :label="t('operation')" fixed="right" min-width="120">
                       <template #default="{ row }">
                           <el-button type="primary" link @click="editEvent(row)">{{ t('edit') }}</el-button>
                           <el-button type="primary" link @click="deleteEvent(row.cat_id)">{{ t('delete') }}</el-button>
                       </template>
                    </el-table-column>

                </el-table>
                <div class="mt-[16px] flex justify-end">
                    <el-pagination v-model:current-page="projectCatTable.page" v-model:page-size="projectCatTable.limit"
                        layout="total, sizes, prev, pager, next, jumper" :total="projectCatTable.total"
                        @size-change="loadProjectCatList()" @current-change="loadProjectCatList" />
                </div>
            </div>

            <edit ref="editProjectCatDialog" @complete="loadProjectCatList" />
        </el-card>
    </div>
</template>

<script lang="ts" setup>
import { reactive, ref, watch } from 'vue'
import { t } from '@/lang'
import { useDictionary } from '@/app/api/dict'
import { getProjectCatList, deleteProjectCat } from '@/addon/tk_business/api/projectcat'
import { img } from '@/utils/common'
import { ElMessageBox,FormInstance } from 'element-plus'
import Edit from '@/addon/tk_business/views/projectcat/components/projectcat-edit.vue'
import { useRoute } from 'vue-router'
const route = useRoute()
const pageName = route.meta.title;

let projectCatTable = reactive({
    page: 1,
    limit: 10,
    total: 0,
    loading: true,
    data: [],
    searchParam:{
      "name":"",
      "create_time":[]
    }
})

const searchFormRef = ref<FormInstance>()

// 选中数据
const selectData = ref<any[]>([])

// 字典数据
    

/**
 * 获取项目分类列表
 */
const loadProjectCatList = (page: number = 1) => {
    projectCatTable.loading = true
    projectCatTable.page = page

    getProjectCatList({
        page: projectCatTable.page,
        limit: projectCatTable.limit,
         ...projectCatTable.searchParam
    }).then(res => {
        projectCatTable.loading = false
        projectCatTable.data = res.data.data
        projectCatTable.total = res.data.total
    }).catch(() => {
        projectCatTable.loading = false
    })
}
loadProjectCatList()

const editProjectCatDialog: Record<string, any> | null = ref(null)

/**
 * 添加项目分类
 */
const addEvent = () => {
    editProjectCatDialog.value.setFormData()
    editProjectCatDialog.value.showDialog = true
}

/**
 * 编辑项目分类
 * @param data
 */
const editEvent = (data: any) => {
    editProjectCatDialog.value.setFormData(data)
    editProjectCatDialog.value.showDialog = true
}

/**
 * 删除项目分类
 */
const deleteEvent = (id: number) => {
    ElMessageBox.confirm(t('projectCatDeleteTips'), t('warning'),
        {
            confirmButtonText: t('confirm'),
            cancelButtonText: t('cancel'),
            type: 'warning',
        }
    ).then(() => {
        deleteProjectCat(id).then(() => {
            loadProjectCatList()
        }).catch(() => {
        })
    })
}

    

const resetForm = (formEl: FormInstance | undefined) => {
    if (!formEl) return
    formEl.resetFields()
    loadProjectCatList()
}
</script>

<style lang="scss" scoped>
/* 多行超出隐藏 */
.multi-hidden {
		word-break: break-all;
		text-overflow: ellipsis;
		overflow: hidden;
		display: -webkit-box;
		-webkit-line-clamp: 2;
		-webkit-box-orient: vertical;
	}
</style>
