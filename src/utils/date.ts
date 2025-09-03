/**
 * 格式化时间字符串
 * @param timeStr ISO 8601 格式的时间字符串
 * @returns 格式化后的时间字符串，格式：YYYY.MM.DD HH:mm:ss
 */
export const formatTime = (timeStr: string): string => {
    try {
        const date = new Date(timeStr)
        const year = date.getFullYear()
        const month = String(date.getMonth() + 1).padStart(2, '0')
        const day = String(date.getDate()).padStart(2, '0')
        const hours = String(date.getHours()).padStart(2, '0')
        const minutes = String(date.getMinutes()).padStart(2, '0')
        const seconds = String(date.getSeconds()).padStart(2, '0')

        return `${year}.${month}.${day} ${hours}:${minutes}:${seconds}`
    } catch (error) {
        console.warn('时间格式化失败:', error, '原始值:', timeStr)
        return timeStr
    }
}

/**
 * 格式化日期（只显示日期部分）
 * @param timeStr ISO 8601 格式的时间字符串
 * @returns 格式化后的日期字符串，格式：YYYY.MM.DD
 */
export const formatDate = (timeStr: string): string => {
    try {
        const date = new Date(timeStr)
        const year = date.getFullYear()
        const month = String(date.getMonth() + 1).padStart(2, '0')
        const day = String(date.getDate()).padStart(2, '0')

        return `${year}.${month}.${day}`
    } catch (error) {
        console.warn('日期格式化失败:', error, '原始值:', timeStr)
        return timeStr
    }
}


/**
 * 格式化日期（只显示月份和日期部分）
 * @param timeStr ISO 8601 格式的时间字符串
 * @returns 格式化后的日期字符串，格式：MM.DD
 */
export const formatDateOnly = (timeStr: string): string => {
    try {
        const date = new Date(timeStr)
        const month = String(date.getMonth() + 1).padStart(2, '0')
        const day = String(date.getDate()).padStart(2, '0')

        return `${month}.${day}`
    } catch (error) {
            console.warn('日期格式化失败:', error, '原始值:', timeStr)
        return timeStr
    }
}

/**
 * 格式化时间（只显示时间部分）
 * @param timeStr ISO 8601 格式的时间字符串
 * @returns 格式化后的时间字符串，格式：HH:mm:ss
 */
export const formatTimeOnly = (timeStr: string): string => {
    try {
        const date = new Date(timeStr)
        const hours = String(date.getHours()).padStart(2, '0')
        const minutes = String(date.getMinutes()).padStart(2, '0')
        const seconds = String(date.getSeconds()).padStart(2, '0')

        return `${hours}:${minutes}:${seconds}`
    } catch (error) {
        console.warn('时间格式化失败:', error, '原始值:', timeStr)
        return timeStr
    }
}
