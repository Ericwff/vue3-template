import dayjs from 'dayjs';
/**
 * 将时间dataStr从一种格式造型成另外一种格式
 * @description 将时间dataStr从一种格式造型成另外一种格式
 *  @param dataStr 时间字符串
 * @param fromFormat 从哪种格式
 * @param toFormat 转换成哪种格式
 * @returns 转换后的时间字符串
 * @example
 * ```js
 * formatDate('2020-01-01 12:00:00', 'YYYY-MM-DD HH:mm:ss', 'YYYY-MM-DD') // 2020-01-01
 * ```
 * @example
 * ```js
 * formatDate('2020-01-01 12:00:00', 'YYYY-MM-DD HH:mm:ss', 'YYYY年MM月DD日') // 2020年01月01日
 * ```
 */
export function formatDate(
  date: string | number,
  fromPattern = 'YYYYMMDDHHmmss',
  pattern = 'YYYY-MM-DD HH:mm:ss'
) {
  if (!date) return '-';
  //将date造型成string
  const dateStr = date.toString();
  return dayjs(dateStr, fromPattern).format(pattern);
}
