export const formatChartData = (data) => {
    if (!data || typeof data !== 'object') return data;

    const result = {};

    Object.keys(data).forEach(key => {
        if (!Array.isArray(data[key])) {
            result[key] = data[key];
            return;
        }

        // ✅ 对所有数组字段进行反转
        const arr = data[key];

        // ✅ 只对 date 字段进行格式化（截取月-日部分），其他字段数组直接反转
        result[key] = key === 'date'
            ? arr.map(date => date?.slice(5) || date)  // 2026-01-22 → 01-22
            : arr.reverse();  // 反转其他数组
    });

    return result;
};
