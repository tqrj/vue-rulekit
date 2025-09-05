// 通用API响应类型
export interface ApiResponse<T = any> {
  code: number
  msg: string
  data: T
}

// 登录接口返回类型
export interface LoginResponse extends ApiResponse<{
  token: string
}> {}

// 用户信息类型
export interface UserInfo {
  ID: number
  CreatedAt: string
  UpdatedAt: string
  DeletedAt: string | null
  UID: number
  username: string
  nickName: string
  avatar: string
  vip_level: number
  vip_expire: {
    V: string
    Valid: boolean
  }
  parent_id: number
  balance: string
}

// 用户信息响应类型
export interface UserInfoResponse extends ApiResponse<{
  isSignin: boolean
  user: UserInfo
}> {}

// 基础信息响应类型
export interface BasicInfoResponse extends ApiResponse<{
  bannerList: Array<{
    id: string | number
    url: string
  }>
  notice_content: string
  notice_popup_enabled: boolean
  customer_service_address: string
  payment_info: {
    enabled: boolean
    wallet_bit: string
    wallet_erc20: string
    wallet_trc20: string
  }
  technical_sub: string
  technical_support: string
}> {}

// VIP套餐类型（根据实际API返回结构）
export interface VipPackage {
  id: number
  name: string
  level: number
  level_name: string
  description: string
  days: number
  price: string
  orig_price: string
  sort_num: number
}

// VIP套餐列表响应类型
export interface VipPackagesResponse extends ApiResponse<VipPackage[]> {}

// 女孩信息类型（根据实际API返回结构）
export interface Girl {
  id: string
  channel_id: number
  message_id: number
  channel_name: string
  province: string
  city: string
  age: number
  height: number
  weight: number
  job: string
  bra_size: string
  virgin: boolean
  no_condom_after_test: boolean
  filterText: string
  media: string[]
  video: string[]
  status: boolean
  created_at: string
}

// 女孩列表查询参数类型
export interface GirlsQueryParams {
  offset?: number
  limit: number
  age_min?: number
  age_max?: number
  height_min?: number
  height_max?: number
  weight_min?: number
  weight_max?: number
  bra_size?: string
}

// 用户消费记录查询参数类型
export interface ConsumerRecordsQueryParams {
  offset?: number
  limit: number
  order_by?: 'create_time' | 'amount' | 'type'
  sort?: 'asc' | 'desc'
  type?: number
}

// 用户消费记录类型
export interface ConsumerRecord {
  id: number
  type: number
  type_name: string
  amount: string
  balance: string
  description: string
  status: number
  create_time: string
}

// 用户消费记录响应类型
export interface ConsumerRecordsResponse extends ApiResponse<{
  list: ConsumerRecord[]
  total: number
}> {}

// 女孩列表查询参数类型（补充完整）
export interface GirlsQueryParams {
  offset?: number
  limit: number
  age_min?: number
  age_max?: number
  height_min?: number
  height_max?: number
  weight_min?: number
  weight_max?: number
  bra_size?: string
  keyword?: string
  no_condom_after_test?: boolean
  virgin?: boolean
}

// 女孩列表响应类型
export interface GirlsResponse extends ApiResponse<{
  list: Girl[]
  total: number
}> {}

// 收藏接口响应类型
export interface FavoriteResponse {
  code: number
  message: string
}

// 收藏列表响应类型
export interface FavoritesResponse {
  code: number
  message: string
  data: {
    list: Girl[]
    total: number
  }
}

// 收藏状态类型
export interface FavoriteStatus {
  id: string
  isCollected: boolean
}

// 浏览记录类型
export interface BrowseRecord {
  id: string
  channel_id: number
  message_id: number
  channel_name: string
  province: string
  city: string
  age: number
  height: number
  weight: number
  job: string
  bra_size: string
  virgin: boolean | null
  no_condom_after_test: boolean
  filterText: string
  media: string[]
  video: string[] | null
  status: boolean
  created_at: string
}

// 浏览记录列表响应类型
export interface BrowseRecordsResponse {
  code: number
  message: string
  data: {
    list: BrowseRecord[]
    total: number
  }
}

// 邀请统计类型
export interface InvitationStats {
  invited_user_count: number
  total_recharge: string
}

// 邀请统计响应类型
export interface InvitationStatsResponse extends ApiResponse<InvitationStats> {}

// 文章详情类型
export interface ArticleDetail {
  id: number
  title: string
  content: string
  author: string
  created_at: string
  updated_at: string
  view_count: number
  like_count: number
  share_count: number
  tags: string[]
  category: string
  cover_image?: string
  summary?: string
}

// 文章详情响应类型
export interface ArticleDetailResponse extends ApiResponse<ArticleDetail> {}