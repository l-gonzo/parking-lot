function getData() {
    let data = [], times = [['Jan', 'Feb', 'Mar'], ['Apr', 'May', 'June'], ['Jul', 'Aug', 'Sep'], ['Oct', 'Nov', 'Dec']], years = [], year = new Date().getFullYear(), yearLen = Math.max(Math.round(Math.abs(5 - Math.random() * 10)), 3), quarterAdded = false;
    //
    for (let i = yearLen; i > 0; i--) {
        years.push(year - i);
    }
    //
    years.forEach((y, yIndex) => {
        let addQuarter = Math.random() > 0.5;
        if (!quarterAdded && yIndex === years.length - 1) {
            addQuarter = true;
        }
        let year = {
            year: y.toString(),
        };
        if (addQuarter) {
            let quarters = [];
            quarterAdded = true;
            times.forEach((q, qIndex) => {
                let addMonth = Math.random() > 0.5, quarter = {
                    quarter: 'Q' + (qIndex + 1)
                };
                if (addMonth) {
                    let months = [];
                    q.forEach(m => {
                        months.push({
                            month: m,
                            value: Math.round(Math.random() * 100)
                        });
                    });
                    quarter.items = months;
                }
                else {
                    quarter.value = Math.round(Math.random() * 400);
                }
                quarters.push(quarter);
            });
            year.items = quarters;
        }
        else {
            year.value = Math.round(Math.random() * 1200);
        }
        data.push(year);
    });
    //
    return data;
}
export const data = getData();
export const palette = ['rgba(92,184,92,1)', 'rgba(240,173,78,1)', 'rgba(91,192,222,1)', 'rgba(217,83,79,1)', 'rgba(159,91,222,1)', 'rgba(70,219,140,1)', 'rgba(182,184,110,1)', 'rgba(78,93,108,1)', 'rgba(43,62,75,1)'];
