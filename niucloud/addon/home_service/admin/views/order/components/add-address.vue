<template>
    <el-dialog v-model="dialogMemberVisible" title="添加地址"  width="950px">
        <el-form :model="formData" label-width="90px" ref="formRef" :rules="formRules" class="page-form">

            <el-form-item label="收货人" prop="name">
                <el-input v-model.trim="formData.name" clearable placeholder="请输入收货人" class="input-width" maxlength="10" />
            </el-form-item>

            <el-form-item label="联系电话" prop="mobile">
                <el-input v-model.trim="formData.mobile" clearable placeholder="请输入联系电话" class="input-width" @keyup="filterNumber($event)" @blur="formData.mobile = $event.target.value"/>
            </el-form-item>

            <el-form-item label="地址" prop="address_area">
                <el-select v-model="formData.province_id" value-key="id" clearable class="w-[200px]" ref="provinceRef">
                    <el-option :label="t('provincePlaceholder')" :value="0"/>
                    <el-option v-for="(item, index) in areaList.province" :key="index" :label="item.name" :value="item.id"/>
                </el-select>
                <el-select v-model="formData.city_id" value-key="id" clearable class="w-[200px] ml-3" ref="cityRef">
                    <el-option :label="t('cityPlaceholder')" :value="0"/>
                    <el-option v-for="(item, index) in areaList.city " :key="index" :label="item.name" :value="item.id"/>
                </el-select>
                <el-select v-model="formData.district_id" value-key="id" clearable class="w-[200px] ml-3" ref="districtRef">
                    <el-option :label="t('districtPlaceholder')" :value="0"/>
                    <el-option v-for="(item, index) in areaList.district " :key="index" :label="item.name" :value="item.id"/>
                </el-select>
            </el-form-item>
            
            <el-form-item label="选择地图" prop="address">
                <div>
                    <div>
                        <el-input v-model.trim="formData.address" clearable placeholder="请输入详细地址" class="input-width" maxlength="120"/>
                        <el-button class="ml-3" @click="searchOn">搜索</el-button>
                    </div>
                    <div class="mt-4">
                        <map-selector
                            ref="mapSelectorRef"
                            :longitude="formData.lng"
                            :latitude="formData.lat"
                            :zoom="17"
                            :container-style="'w-[700px] h-[400px] border border-gray-300'"
                            @locationChange="handleLocationChange"
                        />
                    </div>
                </div>
            </el-form-item>
        </el-form>
        <template #footer>
            <div class="dialog-footer">
                <el-button @click="dialogMemberVisible = false">取消</el-button>
                <el-button type="primary" @click="confirmFn(formRef)">保存</el-button>
            </div>
        </template>
    </el-dialog>
</template>

<script setup lang="ts">
import { ref, reactive, computed, watch, nextTick, onUnmounted } from 'vue'
import { t } from '@/lang'
import { getAreaListByPid, getAddressInfo, getContraryAddress } from '@/app/api/sys'
import { addMemberAddress } from '@/app/api/member'
import { filterNumber } from '@/utils/common'
import type { FormInstance } from 'element-plus'
import { cloneDeep } from 'lodash-es'
import { ElMessage } from 'element-plus'
import MapSelector from '@/components/map-selector/index.vue'

const dialogMemberVisible = ref(false)
const areaList = reactive({
    province: [],
    city: [],
    district: []
})
const provinceRef = ref()
const cityRef = ref()
const districtRef = ref()
const mapSelectorRef = ref()
let confirmRepeat = false

/**
* 表单数据
*/
const initialFormData = {
    member_id: 0,
    name: '',
    mobile: '',
    province_id: 0,
    province_name: '',
    city_id: 0,
    city_name: '',
    district_id: 0,
    district_name: '',
    address: '',
    full_address: '',
    lat: '',
    lng: ''
}

const formData: Record<string, any> = reactive({ ...initialFormData })

const open = (id:any) => {
    Object.assign(formData, initialFormData)
    formData.member_id = id
    confirmRepeat = false
    dialogMemberVisible.value = true
}

/**
 * 获取省
 */
getAreaListByPid(0).then(res => {
    areaList.province = res.data
})

/**
 * 获取市
 */
watch(() => formData.province_id, (nval) => {
    if (nval) {
        getAreaListByPid(formData.province_id).then(res => {
            areaList.city = res.data

            const cityId = formData.city_id
            if (cityId) {
                let isExist = false
                for (let i = 0; i < res.data.length; i++) {
                    if (cityId == res.data[i].id) {
                        isExist = true
                        break
                    }
                }
                if (isExist) {
                    formData.city_id = cityId
                    return
                }
            }
            formData.city_id = 0
        })
    } else {
        formData.city_id = 0
    }
})

/**
* 获取区
 */
watch(() => formData.city_id, (nval) => {
    if (nval) {
        getAreaListByPid(formData.city_id).then(res => {
            areaList.district = res.data

            const districtId = formData.district_id
            if (districtId) {
                let isExist = false
                for (let i = 0; i < res.data.length; i++) {
                    if (districtId == res.data[i].id) {
                        isExist = true
                        break
                    }
                }
                if (isExist) {
                    formData.district_id = districtId
                    return
                }
            }
            formData.district_id = 0
        })
    } else {
        formData.district_id = 0
    }
})

const formRef = ref<FormInstance>()

// 表单验证规则
const formRules = computed(() => {
    return {
        name: [
            { required: true, message: '请输入收货人', trigger: 'blur' }
        ],
        mobile: [
            { required: true, message: '请输入联系电话', trigger: 'blur' },
            {
                trigger: 'blur',
                validator: (rule: any, value: any, callback: any) => {
                    if (value && !/^1[3-9]\d{9}$/.test(value)) {
                        callback(new Error('请输入正确的联系电话'))
                    }
                    callback()
                }
            }
        ],
        address_area: [
            {
                required: true,
                validator: (rule: any, value: any, callback: any) => {
                    if (!formData.province_id) {
                        callback(new Error(t('请选择省')))
                    }
                    if (!formData.city_id) {
                        callback(new Error(t('请选择市')))
                    }
                    callback()
                },
                trigger: 'blur'
            }
        ],
        address: [
            { required: true, message: t('addressPlaceholder'), trigger: 'blur' }
        ]
    }
})

const confirmFn = async (formEl: FormInstance | undefined) => {
    if (confirmRepeat || !formEl) return
    await formEl.validate(async (valid) => {
        if (valid) {
            confirmRepeat = true

            const data = cloneDeep(formData)
            const address = [
                data.province_id ? (provinceRef.value.selectedLabel || provinceRef.value.currentPlaceholder) : '',
                data.city_id ? (cityRef.value.selectedLabel || cityRef.value.currentPlaceholder) : '',
                data.district_id ? (districtRef.value.selectedLabel || districtRef.value.currentPlaceholder) : '',
                data.address
            ]
            data.full_address = address.join('')

            addMemberAddress(data).then(res => {
                dialogMemberVisible.value = false
                confirmRepeat = false
                emit('confirm')
            }).catch(() => {
                confirmRepeat = false
            })
        }
    })
}

const emit = defineEmits(['confirm'])
defineExpose({
    dialogMemberVisible,
    open
})

// 地址搜索逻辑
const searchOn = async () => {
    if (formData.province_id && formData.city_id && formData.district_id && formData.address) {
        const province = areaList.province.find(item => item.id == formData.province_id)
        const city = areaList.city.find(item => item.id == formData.city_id)
        const district = areaList.district.find(item => item.id == formData.district_id)
        
        const fullAddress = `${province?.name || ''}${city?.name || ''}${district?.name || ''}${formData.address}`
        
        try {
            const result = await mapSelectorRef.value.searchAddress(fullAddress)
            formData.lat = result.lat
            formData.lng = result.lng
            formData.full_address = fullAddress
        } catch (error) {
            ElMessage.error((error as Error).message || '地址搜索失败')
        }
    } else {
        ElMessage.warning('请先选择完整的省市区信息并输入详细地址')
    }
}

// 处理地图位置变化
const handleLocationChange = (data: { lat: number, lng: number, address: any }) => {
    formData.lat = data.lat
    formData.lng = data.lng
    
    // 处理地址信息
    if (data.address) {
        // 腾讯地图返回格式
        if (data.address.formatted_addresses && !data.address.addressComponent) {
            formData.address = data.address.formatted_addresses?.recommend || ''
            const addressStr = data.address.address || ''
            matchAreaFromAddress(addressStr)
        } else if (data.address.addressComponent) {
            // 天地图返回格式
            // 使用 formatted_addresses.recommend 或 formatted_address
            const detailAddr = data.address.formatted_addresses?.recommend || data.address.formatted_address || data.address.poi || ''
            formData.address = detailAddr
            matchAreaFromTianditu(data.address.addressComponent)
        }
    }
}

// 从地址字符串匹配省市区（腾讯地图）
const matchAreaFromAddress = (addressStr: string) => {
    const provinceMatch = addressStr.match(/^(.+?省|.+?市|.+?自治区)/)
    const cityMatch = addressStr.match(/(.+?市)/)
    const districtMatches = addressStr.match(/(.+?区|.+?县)/g)
    
    if (provinceMatch) {
        const provinceName = provinceMatch[1]
        const matchedProvince = areaList.province.find(item => 
            item.name.includes(provinceName) || provinceName.includes(item.name)
        )
        
        if (matchedProvince) {
            formData.province_id = matchedProvince.id
            formData.province_name = matchedProvince.name
            getAreaListByPid(matchedProvince.id).then((cityRes: any) => {
                areaList.city = cityRes.data || []
                
                if (cityMatch) {
                    const cityName = cityMatch[1]
                    const matchedCity = areaList.city.find(item => 
                        item.name.includes(cityName) || cityName.includes(item.name)
                    )
                    
                    if (matchedCity) {
                        formData.city_id = matchedCity.id
                        formData.city_name = matchedCity.name
                        getAreaListByPid(matchedCity.id).then((districtRes: any) => {
                            areaList.district = districtRes.data || []
                            
                            if (districtMatches && districtMatches.length > 0) {
                                const districtName = districtMatches[districtMatches.length - 1]
                                const matchedDistrict = areaList.district.find(item => 
                                    item.name.includes(districtName) || districtName.includes(item.name)
                                )
                                if (matchedDistrict) {
                                    formData.district_id = matchedDistrict.id
                                    formData.district_name = matchedDistrict.name
                                }
                            }
                        })
                    }
                }
            })
        }
    }
}

// 从天地图地址组件匹配省市区
const matchAreaFromTianditu = (addressComp: any) => {
    if (!addressComp) return
    
    // 匹配省
    if (addressComp.province) {
        const matchedProvince = areaList.province.find(item => 
            item.name.includes(addressComp.province) || addressComp.province.includes(item.name)
        )
        if (matchedProvince) {
            formData.province_id = matchedProvince.id
            formData.province_name = matchedProvince.name
            getAreaListByPid(matchedProvince.id).then((cityRes: any) => {
                areaList.city = cityRes.data || []
                
                // 匹配市
                if (addressComp.city) {
                    const matchedCity = areaList.city.find(item => 
                        item.name.includes(addressComp.city) || addressComp.city.includes(item.name)
                    )
                    if (matchedCity) {
                        formData.city_id = matchedCity.id
                        formData.city_name = matchedCity.name
                        getAreaListByPid(matchedCity.id).then((districtRes: any) => {
                            areaList.district = districtRes.data || []
                            
                            // 匹配区
                            if (addressComp.county) {
                                const matchedDistrict = areaList.district.find(item => 
                                    item.name.includes(addressComp.county) || addressComp.county.includes(item.name)
                                )
                                if (matchedDistrict) {
                                    formData.district_id = matchedDistrict.id
                                    formData.district_name = matchedDistrict.name
                                }
                            }
                        })
                    }
                }
            })
        }
    }
}

// 组件卸载时清理
onUnmounted(() => {
    // 地图组件会自动清理
})

</script>

<style lang="scss" scoped>
#AddressMap {
    border: 1px solid #e4e4e4;
    border-radius: 4px;
}
</style>
