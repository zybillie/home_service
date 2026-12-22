import request from '@/utils/request'

export function checkupdate(params: Record<string, any>) {
    return request.get(`tk_business/checkupdate`, params)
}
export function doupdate(params: Record<string, any>) {
    return request.get(`tk_business/doupdate`, params)
}