
import request from '@/utils/request'
/***************************************************** SKU接口 ****************************************************/
export function getInitSku(params: Record<string, any>) {
    return request.get(`tk_business/project/initsku`, { params })
}
export function editSku(params: Record<string, any>) {
    return request.post(`tk_business/project/editsku`, { params }, { showSuccessMessage: true })
}