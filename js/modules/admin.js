let chartEntriesPerDay = null;
let chartRevenue = null;
let chartVehicleTypes = null;

function initAdmin() {
    setupDateFilters();
    setupEvents();
    fetchAndRenderAll();
    fetchUsers();
    fetchVehicles();
}

function setupDateFilters() {
    const today = new Date().toISOString().split('T')[0];
    const tomorrow = new Date(today);
    tomorrow.setDate(tomorrow.getDate() + 1);
    const tomorrowStr = tomorrow.toISOString().split('T')[0];

    const weekAgo = new Date(Date.now() - 7 * 24 * 60 * 60 * 1000).toISOString().split('T')[0];
    $('#start-date').val(weekAgo);
    $('#end-date').val(tomorrowStr);
}

function setupEvents() {
    $('#filter-button').on('click', fetchAndRenderAll);
}

function fetchAndRenderAll() {
    const startDate = $('#start-date').val();
    const endDate = $('#end-date').val();

    fetchEntriesPerDay(startDate, endDate);
    fetchRevenuePerDay(startDate, endDate);
    fetchEntriesByVehicleType(startDate, endDate);
}

function fetchEntriesPerDay(start, end) {
    $.get(`${window.urlDB}get_all_entries_per_day/${start}/${end}`)
        .done(renderEntriesPerDayChart)
        .fail(() => alert("Error al obtener datos de entradas por día"));
}

function fetchRevenuePerDay(start, end) {
    $.get(`${window.urlDB}spent_all_by_period/${start}/${end}`)
        .done(renderRevenueChart)
        .fail(() => alert("Error al obtener ingresos por día"));
}

function fetchEntriesByVehicleType(start, end) {
    $.get(`${window.urlDB}get_all_entries_by_vehicle_type/${start}/${end}`)
        .done(renderVehicleTypeChart)
        .fail(() => alert("Error al obtener datos por tipo de vehículo"));
}

function renderEntriesPerDayChart(data) {
    if (chartEntriesPerDay) chartEntriesPerDay.dispose();
    chartEntriesPerDay = new wijmo.chart.FlexChart('#chart-entries-per-day', {
        itemsSource: data,
        bindingX: 'entryDateLabel',
        series: [{ name: 'Entradas', binding: 'totalEntries' }],
        chartType: 'Column',
        axisX: { title: 'Fecha' },
        axisY: { title: 'Entradas' },
        header: 'Entradas por día'
    });
}

function renderRevenueChart(data) {
    if (chartRevenue) chartRevenue.dispose();

    const grouped = {};
    data.forEach(item => {
        if (!grouped[item.groupLabel]) grouped[item.groupLabel] = 0;
        grouped[item.groupLabel] += item.totalSpent;
    });

    const result = Object.entries(grouped).map(([label, total]) => ({
        date: label,
        total
    }));

    chartRevenue = new wijmo.chart.FlexChart('#chart-revenue', {
        itemsSource: result,
        bindingX: 'date',
        series: [{ name: 'Ingresos', binding: 'total' }],
        chartType: 'LineSymbols',
        axisX: { title: 'Fecha' },
        axisY: { title: 'Ingresos ($)' },
        header: 'Ingresos por día'
    });
}

function renderVehicleTypeChart(data) {
    if (chartVehicleTypes) chartVehicleTypes.dispose();
    chartVehicleTypes = new wijmo.chart.FlexPie('#chart-vehicle-types', {
        itemsSource: data,
        binding: 'count',
        bindingName: 'vehicleType',
        header: 'Entradas por tipo de vehículo'
    });
}

function fetchUsers() {
    $.get(`${window.urlDB}get_all_users`)
        .done(data => {
            const oldGrid = wijmo.Control.getControl('#usersGrid');
            if (oldGrid) oldGrid.dispose();
            $('#usersGrid').html('');

            const grid = new wijmo.grid.FlexGrid('#usersGrid', {
                autoGenerateColumns: false,
                isReadOnly: true,
                headersVisibility: 'Column',
                alternatingRowStep: 1,
                columns: [
                    { binding: 'userId', header: 'ID', width: 60 },
                    { binding: 'userName', header: 'Nombre', width: '*' },
                    { binding: 'email', header: 'Correo', width: '*' },
                    { binding: 'mainRole', header: 'Rol', width: 100 },
                    { header: 'Acciones', width: 250 }
                ],
                itemsSource: data
            });

            grid.formatItem.addHandler((s, e) => {
                if (e.panel === s.cells && e.col === 4) {
                    const item = s.rows[e.row].dataItem;
                    e.cell.innerHTML = `
                        <div class="d-flex justify-content-start gap-2">
                            <button class="btn btn-sm btn-outline-danger d-flex justify-content-center align-items-center" style="height:2.4vh" onclick="deleteUser(${item.userId})">Eliminar</button>
                            <button class="btn btn-sm btn-outline-success d-flex justify-content-center align-items-center" style="height:2.4vh" onclick="changeMainRole(${item.userId}, '${item.mainRole === 'admin' ? 'customer' : 'admin'}')">
                                Cambiar rol
                            </button>
                        </div>
                    `;
                }
            });
        });
}

function deleteUser(id) {
    if (confirm("¿Seguro que quieres eliminar este usuario?")) {
        $.ajax({
            url: `${window.urlDB}users/${id}`,
            method: 'DELETE',
            success: () => fetchUsers(),
            error: () => alert("No se pudo eliminar el usuario")
        });
    }
}

function changeMainRole(userId, mainRole) {
    $.ajax({
        url: `${window.urlDB}change_main_role`,
        method: 'PUT',
        contentType: "application/json",
        data: JSON.stringify({ userId, mainRole }),
        success: () => fetchUsers(),
        error: () => alert("Error al cambiar el rol del usuario")
    });
}

function fetchVehicles() {
    $.get(`${window.urlDB}get_all_vehicles`)
        .done(data => {
            const oldGrid = wijmo.Control.getControl('#vehiclesGrid');
            if (oldGrid) oldGrid.dispose();
            $('#vehiclesGrid').html('');

            const grid = new wijmo.grid.FlexGrid('#vehiclesGrid', {
                autoGenerateColumns: false,
                isReadOnly: true,
                headersVisibility: 'Column',
                alternatingRowStep: 1,
                columns: [
                    { binding: 'vehicleId', header: 'ID', width: 60 },
                    { binding: 'licensePlate', header: 'Placa', width: '*' },
                    { binding: 'ownerId', header: 'Dueño', width: 100 },
                    { binding: 'isInside', header: '¿Dentro?', dataType: 'Boolean', width: 80 },
                    { header: 'Acciones', width: 120 }
                ],
                itemsSource: data
            });

            grid.formatItem.addHandler((s, e) => {
                if (e.panel === s.cells && e.col === 4) {
                    const item = s.rows[e.row].dataItem;
                    e.cell.innerHTML = `
                        <div class="d-flex justify-content-center">
                            <button class="btn btn-sm btn-outline-danger d-flex justify-content-center align-items-center" style="height:2.4vh" onclick="deleteVehicle(${item.vehicleId})">Eliminar</button>
                        </div>
                    `;
                }
            });
        });
}

function deleteVehicle(id) {
    if (confirm("¿Eliminar vehículo?")) {
        $.ajax({
            url: `${window.urlDB}delete_vehicle/${id}`,
            method: 'DELETE',
            success: () => fetchVehicles(),
            error: () => alert("No se pudo eliminar el vehículo")
        });
    }
}
