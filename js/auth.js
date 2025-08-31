const urlDB = "http://localhost:5245/";
redirectIfLoggedIn();

function redirectIfLoggedIn() {
    const userData = localStorage.getItem('user');
    if (userData) {
        window.location.href = "main.html";
    }
}

function validateEmail(email) {
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (!emailRegex.test(email)) {
        showAlert("Ingresa un correo electrónico válido");
        return false;
    } else {
        return true;
    }
}

function login() {
    const email = $('#loginEmail').val().trim();
    const password = $('#loginPassword').val().trim();

    if (!email || !password) {
        showAlert("Correo y contraseña son obligatorios");
        return;
    }

    if (!validateEmail(email)) return;

    const credentials = { email, password };

    $.ajax({
        url: `${urlDB}login`,
        method: 'POST',
        contentType: 'application/json',
        data: JSON.stringify(credentials),
        success: (response) => {
            localStorage.setItem('user', JSON.stringify(response));
            window.location.href = "main.html";
        },
        error: (err) => {
            console.error('❌ Error:', err);
            showAlert("Correo o contraseña incorrecta");
        }
    });
}

async function registerUser() {
    const user = collectRegisterFormData();
    if (!user) return;

    try {
        user.photo = await getFileBase64($('#photoInput')[0].files[0]);

        $.ajax({
            url: `${urlDB}users`,
            method: 'POST',
            contentType: "application/json",
            data: JSON.stringify(user),
            success: (response) => {
                if (response.created) {
                    showAlert("Usuario creado exitosamente");
                } else {
                    showAlert("Este correo ya ha sido registrado anteriormente");
                }
            },
            error: (xhr) => {
                console.error("⛔ Error al crear usuario:", xhr);
                showAlert("Error al crear usuario");
            }
        });

    } catch (error) {
        console.error("Error al convertir imagen a Base64:", error);
        showAlert("No se pudo procesar la imagen.");
    }
}

function collectRegisterFormData() {
    const userName = $('#regName').val().trim();
    const email = $('#regEmail').val().trim();
    const password = $('#regPassword').val();
    const confirmPass = $('#regConfirmPassword').val();
    const description = $('#regDescription').val().trim();
    const photoFile = $('#photoInput')[0].files[0];

    if (!userName || !email || !password || !confirmPass || !description || !photoFile) {
        showAlert("No debe haber campos vacíos");
        return null;
    }

    if (password !== confirmPass) {
        showAlert("Las contraseñas no coinciden");
        return null;
    }

    return {
        userName,
        email,
        password,
        description,
        photo: null
    };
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

function showAlert(message) {
    alert(message);
}
