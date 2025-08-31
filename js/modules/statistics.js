function initStatistics() {
    if (!window.user || !window.user.userId) {
        console.error("Usuario no disponible para estadísticas.");
        return;
    }

    fetchAllGraphics(window.user.userId, new Date(Date.now() - 7 * 24 * 60 * 60 * 1000).toISOString().split('T')[0], new Date().toISOString().split('T')[0]);

    $('#start-date').val(new Date(Date.now() - 7 * 24 * 60 * 60 * 1000).toISOString().split('T')[0]);
    $('#end-date').val(new Date().toISOString().split('T')[0]);

    $('#apply-filters').on('click', function () {
        const start = $('#start-date').val();
        const end = $('#end-date').val();

        if (!start || !end) {
            Swal.fire("Selecciona un rango de fechas válido.");
            return;
        }

        const userId = window.user.userId;
        fetchAllGraphics(userId, start, end)
    });
}

function fetchAllGraphics(userId, start, end) {
    loadSpentChart(userId, start, end);
    loadEntriesPerDayChart(userId, start, end);
    loadEntriesByVehicleTypeChart(userId, start, end);
}

function loadSpentChart(userId, start, end) {
    $.get(`${window.urlDB}spent_per_day_by_user_id/${userId}/${start}/${end}`, function (data) {
        destroyChart('#chart1');

        if (!Array.isArray(data) || data.length === 0) {
            $('#chart1').html("<p class='text-center text-muted'>No hay datos para mostrar.</p>");
            return;
        }

        const chartData = data.map(item => ({
            label: item.groupLabel,
            spent: item.totalSpent
        }));

        new wijmo.chart.FlexChart('#chart1', {
            itemsSource: chartData,
            bindingX: 'label',
            series: [{ name: 'Total gastado', binding: 'spent' }],
            chartType: 'Column',
            axisX: { title: 'Fecha', labelAngle: -45 },
            axisY: { title: 'Total ($)' },
            tooltip: { content: '{seriesName}<br/>{x}: {y:c}' }
        });
    });
}


function loadEntriesPerDayChart(userId, start, end) {
    $.get(`${window.urlDB}get_entries_per_day/${userId}/${start}/${end}`, function (data) {
        destroyChart('#chart2');

        if (!Array.isArray(data) || data.length === 0) {
            $('#chart2').html("<p class='text-center text-muted'>No hay entradas.</p>");
            return;
        }

        const chartData = data.map(item => ({
            label: item.entryDateLabel,
            count: item.totalEntries
        }));

        new wijmo.chart.FlexChart('#chart2', {
            itemsSource: chartData,
            bindingX: 'label',
            series: [{ name: 'Entradas', binding: 'count' }],
            chartType: 'Column',
            axisX: { title: 'Fecha', labelAngle: -45 },
            axisY: { title: 'Cantidad' },
            tooltip: { content: '{seriesName}<br/>{x}: {y}' }
        });
    });
}


function loadEntriesByVehicleTypeChart(userId, start, end) {
    $.get(`${window.urlDB}entries_by_vehicle_type/${userId}/${start}/${end}`, function (data) {
        destroyChart('#chart3');

        if (!Array.isArray(data) || data.length === 0) {
            $('#chart3').html("<p class='text-center text-muted'>No hay datos por tipo de vehículo.</p>");
            return;
        }

        const chartData = data.map(item => ({
            label: item.vehicleType,
            count: item.count
        }));

        new wijmo.chart.FlexChart('#chart3', {
            itemsSource: chartData,
            bindingX: 'label',
            series: [{ name: 'Entradas', binding: 'count' }],
            chartType: 'Column',
            axisX: { title: 'Cantidad' },
            axisY: { title: 'Tipo de Vehículo' },
            tooltip: { content: '{seriesName}<br/>{x}: {y}' }
        });
    });
}

function destroyChart(selector) {
    const chart = wijmo.Control.getControl(selector);
    if (chart) chart.dispose();
    $(selector).html('');
}


window.initStatistics = initStatistics;
