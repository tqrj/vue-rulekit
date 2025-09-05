import { post, get, del } from '../utils/request'
import type { BasicInfoResponse, UserInfoResponse, ApiResponse, LoginResponse, VipPackagesResponse, GirlsResponse, GirlsQueryParams, FavoriteResponse, FavoritesResponse, BrowseRecordsResponse, ConsumerRecordsQueryParams, ConsumerRecordsResponse, InvitationStatsResponse, ArticleDetailResponse } from '../types/api'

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

// 获取用户消费记录
export const getUserConsumerRecords = (params: ConsumerRecordsQueryParams): Promise<ConsumerRecordsResponse> => {
    return get<ConsumerRecordsResponse>('/api/user/consumer-records', params)
}

// 轮播图点击统计
export const bannerClick = (id: string | number): Promise<ApiResponse> => {
    return post<ApiResponse>(`/api/banners/${id}/click`)
}

// 购买/切换VIP
export const switchVip = (packageId: number): Promise<ApiResponse<{ message: string }>> => {
    return post<ApiResponse<{ message: string }>>('/api/user/switch-vip', { package_id: packageId })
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

// 添加浏览记录
export const addBrowseRecord = (id: string): Promise<ApiResponse<{ message: string }>> => {
    return post<ApiResponse<{ message: string }>>(`/api/browse/${id}`)
}

// 获取浏览记录列表
export const getBrowseRecords = (): Promise<BrowseRecordsResponse> => {
  return get<BrowseRecordsResponse>('/api/browse')
}

// 清空浏览记录
export const clearBrowseRecords = (): Promise<ApiResponse<{ message: string }>> => {
  return del<ApiResponse<{ message: string }>>('/api/browse')
}

// 获取邀请统计
export const getInvitationStats = (): Promise<InvitationStatsResponse> => {
  return get<InvitationStatsResponse>('/api/user/invitation-stats')
}

// 获取文章详情
export const getArticleDetail = (params: { id?: number }): Promise<ArticleDetailResponse> => {
  return get<ArticleDetailResponse>('/api/articles/detail', params)
}