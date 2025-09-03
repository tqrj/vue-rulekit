import { post, get, del } from '../utils/request'
import type { BasicInfoResponse, UserInfoResponse, ApiResponse, LoginResponse, VipPackagesResponse, GirlsResponse, GirlsQueryParams, FavoriteResponse, FavoritesResponse } from '../types/api'

// 用户登录
export const userLogin = (params: { data: string }) => {
    return post<LoginResponse>('/api/user/login', params)
}

// 获取基础信息
export const getBasicInfo = (): Promise<BasicInfoResponse> => {
    return get<BasicInfoResponse>('/api/info/basic')
}

// 获取用户信息
export const getUserInfo = (): Promise<UserInfoResponse> => {
    return get<UserInfoResponse>('/api/user/info')
}

// 用户签到
export const userSignIn = (): Promise<ApiResponse<{ message: string }>> => {
    return post<ApiResponse<{ message: string }>>('/api/signin')
}

// 获取邀请记录
export const getInvitationRecords = (params: {
    offset?: number
    limit: number
}): Promise<{
    code: number
    message: string
    data: {
        list: Array<{
            id: number
            uid: number
            nick_name: string
            avatar: string
            register_time: string
        }>
        total: number
    }
}> => {
    return get<{
        code: number
        message: string
        data: {
            list: Array<{
                id: number
                uid: number
                nick_name: string
                avatar: string
                register_time: string
            }>
            total: number
        }
    }>('/api/user/invitation-records', params)
}

// 获取邀请用户消费记录
export const getInvitationConsumerRecords = (params: {
    offset?: number
    limit: number
}): Promise<{
    code: number
    message: string
    data: {
        list: Array<{
            id: number
            uid: number
            nick_name: string
            avatar: string
            amount: number
            type: string
            created_at: string
        }>
        total: number
    }
}> => {
    return get<{
        code: number
        message: string
        data: {
            list: Array<{
                id: number
                uid: number
                nick_name: string
                avatar: string
                amount: number
                type: string
                created_at: string
            }>
            total: number
        }
    }>('/api/user/invitation-consumer-records', params)
}

// 获取VIP套餐列表
export const getVipPackages = (): Promise<VipPackagesResponse> => {
    return get<VipPackagesResponse>('/api/info/vip-packages')
}

// 获取女孩列表
export const getGirls = (params: GirlsQueryParams): Promise<GirlsResponse> => {
    return get<GirlsResponse>('/api/girls', params)
}

// 添加/取消收藏
export const toggleFavorite = (id: string): Promise<FavoriteResponse> => {
    return post<FavoriteResponse>(`/api/favorites/${id}`)
}

// 移除收藏
export const removeFavorite = (id: string): Promise<FavoriteResponse> => {
    return del<FavoriteResponse>(`/api/favorites/${id}`)
}

// 获取收藏列表
export const getFavorites = (params: {
  offset: number
  limit: number
}): Promise<FavoritesResponse> => {
  return get<FavoritesResponse>('/api/favorites', params)
}