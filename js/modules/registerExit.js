function initRegisterExit() {
    if (!window.user) {
        console.error("Usuario no cargado.");
        window.location.href = "index.html";
        return;
    }
    renderUser(window.user);
    loadVehiclesByUser();
    setupGlobalKeydown();
    setupBarcodeInput();

    $('.navbar-nav .nav-link').removeClass('active');
    $('.navbar-nav .nav-link[data-page="registerExit.html"]').addClass('active');
}

function renderUser(user) {
    $("#profile-photo-vav").attr("src", `data:image/jpeg;base64,${user.photo}`);
    $("#user-name-tag").text(user.userName);
}

function loadVehiclesByUser() {
    const $select = $('#select-barcode-by-vehicle');
    $select.empty().append('<option value="" disabled hidden selected>Selecciona un vehículo</option>');

    $.get(`${window.urlDB}get_vehicles_by_user/${window.user.userId}`)
        .done(response => {
            populateVehicleOptions(response);
        })
        .fail((xhr, status, err) => {
            console.error("Error al obtener vehículos:", err);
            alert("No se pudieron cargar los vehículos.");
        });
}

function populateVehicleOptions(vehicles) {
    const $select = $('#select-barcode-by-vehicle');
    vehicles
        .filter(v => v.isInside) 
        .forEach(v => {
            $('<option>')
                .val(v.vehicleId)
                .text(v.licensePlate)
                .appendTo($select);
        });
}

async function getEntryInfoByVehicleId() {
    const vehicleId = $('#select-barcode-by-vehicle').val();
    if (!vehicleId) return null;

    try {
        return await $.get(`${window.urlDB}get_last_entry_by_vehicle_id/${vehicleId}`);
    } catch (error) {
        console.error("Error al obtener entrada:", error);
        return null;
    }
}

async function generateBarcode() {
    const info = await getEntryInfoByVehicleId();
    if (!info) return;

    JsBarcode("#barcode-to-exit", info.barcode, {
        format: "CODE128",
        displayValue: true,
        width: 2,
        height: 50,
        fontSize: 16,
    });
}

async function registerExit() {
    const exitGate = $("#exit-gate-to-exit").val();
    const barcodeValue = $("#barcode-folio").val();

    if (!exitGate || !barcodeValue) {
        showError("¡Los campos deben estar llenos!");
        return;
    }

    const barInfo = barcodeValue.split("-");
    if (barInfo.length !== 4) {
        showError("¡El código de barras no es válido!");
        return;
    }

    const entryInfo = await getEntryInfoByVehicleId();
    if (!entryInfo) {
        showError("No se pudo obtener información de entrada.");
        return;
    }

    const exitInfo = {
        folio: barInfo[0],
        vehicleId: barInfo[1],
        userId: barInfo[2],
        exitGateNumber: exitGate,
        entryDate: entryInfo.entryDate
    };

    $.ajax({
        url: `${window.urlDB}add_exit`,
        method: 'POST',
        contentType: "application/json",
        data: JSON.stringify(exitInfo),
        success: (response) => {
            Swal.fire({
                title: '¡El vehículo ha salido!',
                icon: 'success',
                showConfirmButton: false,
                timer: 1000
            }).then(() => {
                //loadContent("registerEntry.html"); 
                showTotalFee(response.totalFee);

            });
        },
        error: (xhr, status, error) => {
            console.error("Error al registrar salida:", error);
            showError("Ocurrió un error al registrar la salida.");
        }
    });
}

function setupGlobalKeydown() {
    $(document).on('keydown', e => {
        const activeElement = document.activeElement;
        const isInputFocused = ['INPUT', 'TEXTAREA'].includes(activeElement.tagName);

        if (!isInputFocused && e.key.length === 1 && !e.ctrlKey && !e.altKey && !e.metaKey) {
            const $barcode = $('#barcode-folio');
            $barcode.focus().val($barcode.val() + e.key);
            e.preventDefault();
        }
    });
}

function setupBarcodeInput() {
    $('#barcode-folio').on('keyup', e => {
        if (e.key === 'Enter') {
            registerExit();
        }
    });
}

function showError(message) {
    Swal.fire({
        title: message,
        icon: 'error',
        showConfirmButton: true
    });
}

function showTotalFee(totalFee) {    
    const exitInfo = $('#exit-info');
    const priceInfo = $('#total-fee');
    const price = $('#total-price');

    exitInfo.hide();
    priceInfo.show();

    price.text(`$${totalFee}`);  
}
