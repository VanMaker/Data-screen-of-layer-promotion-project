export const formatChartData = (data) => {
    if (!data || typeof data !== 'object') return data;

    const result = {};

    // ✅ 动态生成最近7天的日期（从今天往前推）
    const generateLast7Days = () => {
        const dates = [];
        const today = new Date();
        
        for (let i = 6; i >= 0; i--) {
            const date = new Date(today);
            date.setDate(today.getDate() - i-1);
            const month = String(date.getMonth() + 1).padStart(2, '0');
            const day = String(date.getDate()).padStart(2, '0');
            dates.push(`${month}-${day}`);
        }
        
        return dates;
    };

    Object.keys(data).forEach(key => {
        if (!Array.isArray(data[key])) {
            result[key] = data[key];
            return;
        }

        const arr = data[key];

        // ✅ 对 date 字段：使用动态生成的最近7天日期
        if (key === 'date') {
            result[key] = generateLast7Days();
        } 
        // ✅ 对其他数组字段进行反转（保持与日期顺序一致）
        else {
            result[key] = [...arr].reverse();
        }
    });

    return result;
};