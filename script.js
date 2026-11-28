
// AWS CLOUD PORTFOLIO
// Sistema de idioma y tema visual

const root = document.documentElement;

const themeButton = document.getElementById("theme-toggle");
const languageButton = document.getElementById("language-toggle");

// Diccionario de traducciones

const translations = {
    es: {
        navHome: "Inicio",
        navProjects: "Proyectos",
        navEducation: "Formación",
        student: "ESTUDIANTE DE INGENIERÍA INFORMÁTICA",
        heroTitle: "Construyendo mi futuro en la nube.",
        heroDescription: "Infraestructura, arquitectura Cloud y automatización.",
        projectsTitle: "Mis proyectos",
        projectStatus: "Estado: En desarrollo",
        educationTitle: "Formación académica",
        degree: "Ingeniería Informática - UNIR",
        diploma: "Diplomado en Analítica de Datos - 160 horas",
        leadership: "Certificado de Liderazgo MIU - 45 horas",
        footerText: "Diseñado para el futuro.",
        lightMode: "☀ Modo claro",
        darkMode: "☾ Modo oscuro"
    },

    en: {
        navHome: "Home",
        navProjects: "Projects",
        navEducation: "Education",
        student: "COMPUTER ENGINEERING STUDENT",
        heroTitle: "Building my future in the cloud.",
        heroDescription: "Infrastructure, cloud architecture and automation.",
        projectsTitle: "My projects",
        projectStatus: "Status: In development",
        educationTitle: "Education",
        degree: "Computer Engineering - UNIR",
        diploma: "Diploma in Data Analytics - 160 hours",
        leadership: "MIU Leadership Certificate - 45 hours",
        footerText: "Designed for the future.",
        lightMode: "☀ Light mode",
        darkMode: "☾ Dark mode"
    }
};

// Guardar y recuperar preferencias

function readPreference(key) {
    try {
        return localStorage.getItem(key);
    } catch {
        return null;
    }
}

function savePreference(key, value) {
    try {
        localStorage.setItem(key, value);
    } catch {
        console.warn("Preference could not be saved.");
    }
}

let currentLanguage =
    readPreference("language") === "en" ? "en" : "es";

// Actualizar botón del tema

function updateThemeButton() {
    themeButton.textContent =
        root.dataset.theme === "light"
            ? translations[currentLanguage].darkMode
            : translations[currentLanguage].lightMode;
}

// Cambiar tema

function applyTheme(theme) {
    root.dataset.theme = theme;
    updateThemeButton();
    savePreference("theme", theme);
}

// Cambiar idioma

function applyLanguage(language) {
    currentLanguage = language;
    root.lang = language;

    document.querySelectorAll("[data-i18n]").forEach(element => {
        const key = element.dataset.i18n;

        if (translations[language][key] !== undefined) {
            element.textContent = translations[language][key];
        }
    });

    languageButton.textContent = language === "es" ? "EN" : "ES";

    languageButton.setAttribute(
        "aria-label",
        language === "es"
            ? "Cambiar idioma a inglés"
            : "Switch language to Spanish"
    );

    updateThemeButton();
    savePreference("language", language);
}

// Eventos de los botones

themeButton.addEventListener("click", () => {
    applyTheme(
        root.dataset.theme === "light" ? "dark" : "light"
    );
});

languageButton.addEventListener("click", () => {
    applyLanguage(
        currentLanguage === "es" ? "en" : "es"
    );
});

// Inicialización

applyTheme(
    readPreference("theme") === "light" ? "light" : "dark"
);

applyLanguage(currentLanguage);

console.log("AWS Cloud Portfolio: JavaScript loaded successfully.");
