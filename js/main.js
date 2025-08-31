window.urlDB = "http://localhost:5245/";
window.loadedScripts = new Set(); 

window.user = null;  

$(document).ready(function () {
    initUser();
    setupNav();
    loadContent("registerEntry.html"); 
});

function initUser() {
    try {
        const userData = localStorage.getItem("user");
        if (!userData) throw new Error("Usuario no encontrado");

        window.user = JSON.parse(userData);
        $("#profile-photo-vav").attr("src", `data:image/jpeg;base64,${window.user.photo}`);
        $("#user-name-tag").text(window.user.userName);

        if (window.user.mainRole === "admin") {
            const adminLink = `
                <li class="nav-item">
                    <a class="nav-link" href="#" data-page="admin.html">Administrador</a>
                </li>`;
            $("#navbarNav .navbar-nav").prepend(adminLink); 
        }

    } catch (err) {
        console.error("Error al cargar el usuario:", err);
        window.location.href = "index.html";
    }
}


function setupNav() {
    $('[data-page]').on("click", function (e) {
        e.preventDefault();
        const page = $(this).data("page");

        if (!page) return;

        loadContent(page);

        $(".nav-link").removeClass("active");
        if ($(this).hasClass("nav-link")) {
            $(this).addClass("active");
        }
    });
}


function loadContent(page) {
    $("#main-content").load(`./views/${page}`, function (response, status, xhr) {
        if (status === "error") {
            $("#main-content").html(`<div class="alert alert-danger">Error al cargar ${page}</div>`);
            return;
        }

        const scriptName = page.replace(".html", ".js");
        const scriptPath = `./js/modules/${scriptName}`;

        if (!window.loadedScripts.has(scriptPath)) {
            $.getScript(scriptPath)
                .done(() => {
                    window.loadedScripts.add(scriptPath);
                    deferInit(scriptName);
                })
                .fail(() => {
                    console.warn(`No se pudo cargar el script ${scriptName}`);
                });
        } else {
            deferInit(scriptName);
        }
    });
}

function deferInit(scriptName) {
    setTimeout(() => {
        callInitFunction(scriptName);
    }, 50); 
}




function callInitFunction(scriptName) {
    const base = scriptName.replace(".js", "");
    const initName = "init" + base.charAt(0).toUpperCase() + base.slice(1);

    if (typeof window[initName] === "function") {
        window[initName]();
    } else {
        console.warn(`No se encontró la función ${initName}() en ${scriptName}`);
    }
}

function logout() {
    localStorage.removeItem("user");
    window.location.href = "index.html";
}
