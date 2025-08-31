function initRegisterEntry() {

    if (!window.user) {
        console.error("Usuario no cargado.");
        window.location.href = "index.html";
        return;
    }

    const interval = setInterval(() => {
        const $select = $('#choose-vehicle');
        if ($select.length) {
            clearInterval(interval);
            loadUserVehicles();
            loadVehicleTypes();
            setupHandlers();
        } else {
            console.log("cargando");
        }
    }, 50);
}

function loadUserVehicles() {

    $.get(`${window.urlDB}get_vehicles_by_user/${window.user.userId}`)
        .done(vehicles => {
            const $select = $('#choose-vehicle');

            if (!$select.length) {
                console.warn("No se encontró #choose-vehicle en el DOM.");
                return;
            }

            $select.empty().append('<option value="" disabled hidden selected>Selecciona un vehículo</option>');

            const disponibles = vehicles.filter(v => v.isInside === false);

            if (disponibles.length === 0) {
                $('<option>').text("No hay vehículos disponibles").attr("disabled", true).appendTo($select);
                return;
            }

            disponibles.forEach(v => {
                $('<option>').val(v.vehicleId).text(v.licensePlate).appendTo($select);
            });
        })
        .fail(err => {
            console.error("Error al obtener vehículos:", err);
            alert("No se pudieron cargar los vehículos.");
        });
}

function loadVehicleTypes() {
    const $select = $("#type-to-register");
    $select.empty().append('<option value="" disabled hidden selected>Tipo de vehículo</option>');

    $.get(`${window.urlDB}vehicle_types`)
        .done(types => {
            types.forEach(item => {
                $('<option>')
                    .val(item.typeId)
                    .text(item.vehicleType)
                    .attr("title", item.description)
                    .appendTo($select);
            });
        })
        .fail(err => {
            console.error("Error al obtener tipos:", err);
            alert("No se pudieron cargar los tipos de vehículos.");
        });
}

function addVehicle() {
    const licensePlate = $('#license-to-register').val().trim();
    const vehicleTypeId = $('#type-to-register').val();

    if (!licensePlate || !vehicleTypeId) {
        alert("Todos los campos son obligatorios.");
        return;
    }

    const data = {
        licensePlate,
        vehicleTypeId,
        ownerId: window.user.userId
    };

    $.ajax({
        url: `${window.urlDB}add_vehicle`,
        method: "POST",
        contentType: "application/json",
        data: JSON.stringify(data),
        success: res => {
            if (res.created) {
                alert("Vehículo registrado con ID: " + res.vehicle_id);
                $('#registerModal').modal('hide');
                loadUserVehicles();
                $('#license-to-register').val("");
                $('#type-to-register').val("");
            } else {
                alert("Error: " + (res.message || "Registro fallido."));
            }
        },
        error: err => {
            console.error("Error al registrar vehículo:", err);
            alert("Hubo un problema al registrar el vehículo.");
        }
    });
}

async function getVehicleInfoById() {
    const vehicleId = $('#choose-vehicle').val();
    if (!vehicleId) return;

    try {
        const data = await $.get(`${window.urlDB}get_vehicle_by_id/${vehicleId}`);
        updateEntryForm(data);
    } catch (error) {
        console.error("Error al obtener info de vehículo:", error);
        alert("Ocurrió un error, intenta nuevamente");
    }
}

function updateEntryForm(data) {
    $('#license-to-entry').val(data.licensePlate);
    $('#type-to-entry').val(data.vehicleType);
    $('#type-id-to-entry').val(data.vehicleTypeId);
    $('#vehicle-id').val(data.vehicleId);
}

function registerEntry() {
    const entryGate = $('#entry-gate-to-entry').val();
    const vehicleId = $('#vehicle-id').val();

    if (!entryGate || !vehicleId) {
        alert("Completa todos los campos.");
        return;
    }

    const data = {
        vehicleId: Number(vehicleId),
        userId: window.user.userId,
        entryGateNumber: Number(entryGate)
    };

    $.ajax({
        url: `${window.urlDB}add_entry`,
        method: 'POST',
        contentType: "application/json",
        data: JSON.stringify(data),
        success: res => {
            generatePDF(res.barcode);
            $('#vehicle-registering').hide();
        },
        error: () => {
            alert("Ocurrió un error, intenta nuevamente");
        }
    });
}

function generateBarCode(value) {
    const canvas = $('#barcodeCanvas')[0];
    JsBarcode(canvas, value, {
        format: "CODE128",
        displayValue: true,
        width: 2,
        height: 50,
        fontSize: 16
    });
    return canvas.toDataURL("image/png");
}

function generatePDF(barCode) {
    const license = $('#license-to-entry').val().trim();
    const type = $('#type-to-entry').val().trim();
    const entryGate = $('#entry-gate-to-entry').val().trim();

    if (!license || !type || !entryGate) {
        alert("Completa todos los campos.");
        return;
    }

    const { jsPDF } = window.jspdf;
    const doc = new jsPDF();

    const currentTime = new Date().toLocaleString('es-MX', {
        hour12: false,
        dateStyle: 'short',
        timeStyle: 'medium'
    });

    doc.setFont('helvetica', 'bold');
    doc.setFontSize(16);
    doc.text("Ticket de Ingreso", 105, 15, { align: "center" });

    doc.setLineWidth(0.5);
    doc.line(10, 20, 200, 20);

    doc.setFont('helvetica', 'normal');
    doc.setFontSize(12);

    let y = 30;
    const lh = 10;

    doc.text(`Usuario: ${window.user.userName}`, 10, y); y += lh;
    doc.text(`Placas: ${license}`, 10, y); y += lh;
    doc.text(`Tipo de vehículo: ${type}`, 10, y); y += lh;
    doc.text(`Puerta de entrada: ${entryGate}`, 10, y); y += lh;
    doc.text(`Hora de ingreso: ${currentTime}`, 10, y); y += lh + 5;

    const barcodeImage = generateBarCode(barCode);
    doc.addImage(barcodeImage, 'PNG', 10, y, 100, 40);

    const blob = doc.output("blob");
    const url = URL.createObjectURL(blob);

    downloadPDF(url, license);

    $('#entry-pdf').attr('src', url);
    $('#vehicle-registered').show();
}

function setupHandlers() {
    $('#choose-vehicle').on('change', getVehicleInfoById);
}

function downloadPDF(url, ticketName) {
    const link = document.createElement('a');
    link.href = url;
    link.download = `${ticketName}.pdf`;
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);

}