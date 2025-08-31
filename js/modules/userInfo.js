console.log(window.user);

function initUserInfo() {
    loadUserInfo();
}

function loadUserInfo() {
    const updName = $('#updName');
    const updEmail = $('#updEmail');
    const updDescription = $('#updDescription');

    updName.val(window.user.userName);
    updEmail.val(window.user.email);
    updDescription.val(window.user.description);


    $("#previewImage").attr("src", `data:image/jpeg;base64,${window.user.photo}`).show();

}

function updateInfo() {
    const updName = $('#updName').val();
    const updEmail = $('#updEmail').val();
    const updDescription = $('#updDescription').val();

    const userInfo = {
        userId: window.user.userId,
        userName: updName,
        email: updEmail,
        description: updDescription
    }

    $.ajax({
        url: `${window.urlDB}update_simple_user_info`,
        method: 'PUT',
        contentType: "application/json",
        data: JSON.stringify(userInfo),
        success: (res) => {
            window.user.userName = updName;
            window.user.email = updEmail;
            window.user.description = updDescription;
            localStorage.setItem("user", JSON.stringify(window.user));
            alert(`El usuario ${updName} ha sido actualizado`)
        },
        error: () => {
            alert("Hubo un error")
        }
    });
};

function initUserInfo() {
    loadUserInfo();
    showSection('info');

    const $photoInput = $("#photoInput");
    if ($photoInput.length) {
        $photoInput.off("change").on("change", async function () {
            const file = this.files[0];
            if (file) {
                const base64Image = await getFileBase64(file);
                $("#previewImage")
                    .attr("src", `data:image/jpeg;base64,${base64Image}`)
                    .show();
            }
        });
    }
}


function showSection(section) {
    $("#section-info").hide();
    $("#section-photo").hide();
    $("#section-password").hide();

    $(`#section-${section}`).show();
}

function loadUserInfo() {
    $('#updName').val(window.user.userName);
    $('#updEmail').val(window.user.email);
    $('#updDescription').val(window.user.description);

    if (window.user.photo) {
        $("#previewImage").attr("src", `data:image/jpeg;base64,${window.user.photo}`).show();
    }
}

function getFileBase64(file) {
    return new Promise((resolve, reject) => {
        const reader = new FileReader();
        reader.onload = () => {
            const base64String = reader.result.split(',')[1];
            resolve(base64String);
        };
        reader.onerror = reject;
        reader.readAsDataURL(file);
    });
}


async function updatePhoto() {
    const input = document.getElementById('photoInput');
    const file = input.files[0];

    if (!file) return alert("Selecciona una imagen");

    try {
        const base64Image = await getFileBase64(file);

        $.ajax({
            url: `${window.urlDB}update_user_photo`,
            method: "PUT",
            contentType: "application/json",
            data: JSON.stringify({
                userId: window.user.userId,
                photo: base64Image
            }),
            success: () => {
                window.user.photo = base64Image;
                localStorage.setItem("user", JSON.stringify(window.user));

                $("#previewImage").attr("src", `data:image/jpeg;base64,${base64Image}`).show();
                $("#profile-photo-vav").attr("src", `data:image/jpeg;base64,${base64Image}`);

                alert("Foto actualizada correctamente");
            },
            error: () => alert("No se pudo actualizar la foto.")
        });
    } catch (error) {
        console.error("Error al convertir imagen a base64:", error);
        alert("Error al procesar la imagen.");
    }
}



function updatePassword() {
    const pass = $('#updPassword').val();
    const confirm = $('#updConfirmPassword').val();

    if (!pass || pass !== confirm) {
        return alert("Las contraseñas no coinciden o están vacías");
    }

    $.ajax({
        url: `${window.urlDB}update_user_password`,
        method: "PUT",
        contentType: "application/json",
        data: JSON.stringify({
            userId: window.user.userId,
            password: pass
        }),
        success: () => alert("Contraseña actualizada"),
        error: () => alert("Error al actualizar la contraseña")
    });
}

