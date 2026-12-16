// ========================================
// TRADUCCIONES
// ========================================

const translations = {

    es: {
        navHome: "Inicio",
        navProjects: "Proyectos",
        navServices: "Servicios",
        navSocial: "Redes sociales",
        contact: "Contáctame",

        welcome: "BIENVENIDO A GABI SIXX SHOP",

        heroDescription:
            "Explora un espacio dedicado al gaming, la tecnología y los proyectos digitales. Descubre novedades, conecta con la comunidad y conoce lo que tenemos para ti.",

        explore: "Explorar proyectos",
        joinCommunity: "Unirme a la comunidad",

        projectOne: "Proyecto destacado",
        projectTwo: "Proyecto digital",
        projectThree: "Más novedades",

        visualTitle: "LOS MEJORES CHEATS PARA MÓVILES",
        visualDescription: "Gaming, tecnología y comunidad en un solo lugar.",

        projectsEyebrow: "NUESTROS PROYECTOS",
        projectsTitle: "MIS",
        projectsDescription: "Conoce algunos de nuestros proyectos y novedades.",

        fluckDescription:
            "Descubre nuestro proyecto Fluck iOS y mantente al tanto de sus novedades.",

        externalDescription:
            "Conoce External iOS, uno de los proyectos que forman parte de GABI SIXX.",

        moniteDescription:
            "Explora Monite iOS y descubre las novedades de este proyecto.",

        discover: "Descubrir",

        servicesEyebrow: "NUESTRO UNIVERSO",
        servicesTitle: "MI",
        servicesDescription: "Un espacio creado para compartir, explorar y conectar.",

        featureOneTitle: "Experiencia moderna",
        featureOneDescription:
            "Una experiencia digital con un diseño moderno y una identidad propia.",

        featureTwoTitle: "Comunidad",
        featureTwoDescription:
            "Conecta con otras personas y forma parte de nuestra comunidad.",

        featureThreeTitle: "Innovación",
        featureThreeDescription:
            "Siempre explorando nuevas ideas, herramientas y proyectos.",

        featureFourTitle: "Creatividad",
        featureFourDescription:
            "Un espacio donde la creatividad y la tecnología se encuentran.",

        communityEyebrow: "FORMA PARTE DE NOSOTROS",
        communityTitle: "ÚNETE A LA",
        communityDescription:
            "Síguenos en nuestras redes sociales y mantente conectado con GABI SIXX.",

        rights: "Todos los derechos reservados.",
        backTop: "Volver arriba ↑"
    },


    en: {
        navHome: "Home",
        navProjects: "Projects",
        navServices: "Services",
        navSocial: "Social media",
        contact: "Contact me",

        welcome: "WELCOME TO GABI SIXX SHOP",

        heroDescription:
            "Explore a space dedicated to gaming, technology and digital projects. Discover updates, connect with the community and see what we have for you.",

        explore: "Explore projects",
        joinCommunity: "Join the community",

        projectOne: "Featured project",
        projectTwo: "Digital project",
        projectThree: "More updates",

        visualTitle: "THE BEST MOBILE CHEATS",
        visualDescription: "Gaming, technology and community all in one place.",

        projectsEyebrow: "OUR PROJECTS",
        projectsTitle: "MY",
        projectsDescription: "Discover some of our projects and latest updates.",

        fluckDescription:
            "Discover our Fluck iOS project and stay up to date with the latest news.",

        externalDescription:
            "Get to know External iOS, one of the projects that are part of GABI SIXX.",

        moniteDescription:
            "Explore Monite iOS and discover the latest updates about this project.",

        discover: "Discover",

        servicesEyebrow: "OUR UNIVERSE",
        servicesTitle: "MY",
        servicesDescription: "A space created to share, explore and connect.",

        featureOneTitle: "Modern experience",
        featureOneDescription:
            "A digital experience with a modern design and its own identity.",

        featureTwoTitle: "Community",
        featureTwoDescription:
            "Connect with other people and become part of our community.",

        featureThreeTitle: "Innovation",
        featureThreeDescription:
            "Always exploring new ideas, tools and projects.",

        featureFourTitle: "Creativity",
        featureFourDescription:
            "A space where creativity and technology come together.",

        communityEyebrow: "BECOME PART OF US",
        communityTitle: "JOIN THE",
        communityDescription:
            "Follow us on our social media and stay connected with GABI SIXX.",

        rights: "All rights reserved.",
        backTop: "Back to top ↑"
    }

};


// ========================================
// SISTEMA DE IDIOMAS
// ========================================

const languageSelect = document.getElementById("languageSelect");

function setLanguage(language) {

    const selectedLanguage = translations[language]
        ? language
        : "es";

    const elements = document.querySelectorAll("[data-i18n]");

    elements.forEach(element => {

        const key = element.dataset.i18n;

        if (translations[selectedLanguage][key]) {
            element.textContent = translations[selectedLanguage][key];
        }

    });

    document.documentElement.lang = selectedLanguage;

    localStorage.setItem("gabiSixxLanguage", selectedLanguage);

    if (languageSelect) {
        languageSelect.value = selectedLanguage;
    }

}


// Cambiar idioma al seleccionar una opción.

if (languageSelect) {

    languageSelect.addEventListener("change", function () {

        setLanguage(this.value);

    });

}


// Cargar el idioma guardado al entrar a la página.

const savedLanguage = localStorage.getItem("gabiSixxLanguage") || "es";

setLanguage(savedLanguage);


// ========================================
// MENÚ PARA MÓVILES
// ========================================

const menuToggle = document.getElementById("menuToggle");
const navLinks = document.getElementById("navLinks");

if (menuToggle && navLinks) {

    menuToggle.addEventListener("click", function () {

        navLinks.classList.toggle("active");

        const isOpen = navLinks.classList.contains("active");

        menuToggle.textContent = isOpen ? "✕" : "☰";

        menuToggle.setAttribute("aria-expanded", isOpen);

    });


    // Cerrar el menú al seleccionar una sección.

    navLinks.querySelectorAll("a").forEach(link => {

        link.addEventListener("click", function () {

            navLinks.classList.remove("active");

            menuToggle.textContent = "☰";

            menuToggle.setAttribute("aria-expanded", "false");

        });

    });

}


// ========================================
// ANIMACIONES AL DESPLAZARSE
// ========================================

const revealElements = document.querySelectorAll(".reveal");

if ("IntersectionObserver" in window) {

    const observer = new IntersectionObserver((entries, observer) => {

        entries.forEach(entry => {

            if (entry.isIntersecting) {

                entry.target.classList.add("visible");

                observer.unobserve(entry.target);

            }

        });

    }, {
        threshold: 0.12
    });


    revealElements.forEach(element => {

        observer.observe(element);

    });

} else {

    // Compatibilidad con navegadores antiguos.

    revealElements.forEach(element => {

        element.classList.add("visible");

    });

}