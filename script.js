lucide.createIcons();
const menuPrzycisk = document.getElementById("menuPrzycisk");
const menu = document.getElementById("menu");
const menuLinki = document.querySelectorAll(".menu-linki a");

let menuOtwarte = false;

const mniejAnimacji = window.matchMedia(
    "(prefers-reduced-motion: reduce)"
).matches;

gsap.set(menu, {
    yPercent: -100,
    autoAlpha: 0
});

const animacjaMenu = gsap.timeline({
    paused: true,
    onReverseComplete: () => {
        document.body.classList.remove("menu-otwarte");
    }
});

animacjaMenu
    .to(menu, {
        yPercent: 0,
        autoAlpha: 1,
        duration: mniejAnimacji ? 0 : 0.7,
        ease: "power4.inOut"
    })
    .from(menuLinki, {
        y: mniejAnimacji ? 0 : 40,
        opacity: 0,
        duration: mniejAnimacji ? 0 : 0.5,
        stagger: mniejAnimacji ? 0 : 0.1,
        ease: "power3.out"
    }, "-=0.2");

function przelaczMenu() {

    menuOtwarte = !menuOtwarte;

    menuPrzycisk.setAttribute(
        "aria-expanded", menuOtwarte
    );

    menu.inert = !menuOtwarte;

    if (menuOtwarte) {
        document.body.classList.add("menu-otwarte");

        menuPrzycisk.innerHTML = `
            <span>ZAMKNIJ</span>
            <i data-lucide="x"></i>
        `;

        animacjaMenu.play();

    } else {
        menuPrzycisk.innerHTML = `
            <span>MENU</span>
            <i data-lucide="menu"></i>
        `;

        animacjaMenu.reverse();
        menuPrzycisk.focus();
    }

    lucide.createIcons();
}

menuPrzycisk.addEventListener("click", przelaczMenu);

menuLinki.forEach(link => {
    link.addEventListener("click", () => {
        if (menuOtwarte) {
            przelaczMenu();
        }
    });
});

document.addEventListener("keydown", event => {
    if (event.key === "Escape" && menuOtwarte) {
        przelaczMenu();
    }
});
if (!mniejAnimacji) {

    const intro = gsap.timeline();

    intro
        .from(".intro-logo", {
            opacity: 0,
            y: 25,
            duration: 0.6
        })

        .to(".intro-progress", {
            width: "100%",
            duration: 1.2,
            ease: "power2.inOut"
        })

        .to(".intro", {
            yPercent: -100,
            duration: 0.8,
            ease: "power4.inOut"
        })

        .set(".intro", {
            display: "none"
        })

        .fromTo(".hero-content > *", {
    opacity: 0,
    y: 40
}, {
    opacity: 1,
    y: 0,
    duration: 0.8,
    stagger: 0.15,
    ease: "power3.out",
    clearProps: "opacity,transform"
}, "-=0.3");

} else {
    document.querySelector(".intro").style.display = "none";
}


gsap.registerPlugin(ScrollTrigger);

if (!mniejAnimacji) {
    const heroSekcja = document.querySelector(".hero");
const heroTekst = document.querySelector(".hero-content");
const heroFilm = document.querySelector(".hero-video");
const heroStrzalka = document.querySelector(".scroll-down");

function aktualizujHero() {

    const postep = mniejAnimacji ? 0 : Math.min(
        1,
        Math.max(0, window.scrollY / (heroSekcja.offsetHeight * 0.6))
    );

    heroTekst.style.opacity = 1 - postep;
    heroTekst.style.transform =
        `translateY(${postep * 100}px)`;

    heroFilm.style.transform =
        `scale(${1 + postep * 0.1})`;

    heroStrzalka.style.opacity = Math.max(
        0,
        1 - postep * 3
    );

}

window.addEventListener("scroll", aktualizujHero, {
    passive: true
});

window.addEventListener("pageshow", aktualizujHero);
window.addEventListener("resize", aktualizujHero);

document.addEventListener("visibilitychange", () => {
    if (!document.hidden) {
        aktualizujHero();
    }
});

aktualizujHero();
}


const panele = document.querySelectorAll(".panel");

panele.forEach(panel => {

    function aktywujPanel() {

        panele.forEach(element => {
            element.classList.remove("aktywny");
        });

        panel.classList.add("aktywny");
    }

    panel.addEventListener("mouseenter", aktywujPanel);
    panel.addEventListener("click", aktywujPanel);

    panel.tabIndex = 0;
    panel.addEventListener("focus", aktywujPanel);

});
if (!mniejAnimacji) {

    gsap.from(".sekcja-naglowek", {
        y: 50,
        opacity: 0,
        duration: 1,

        scrollTrigger: {
            trigger: ".uslugi",
            start: "top 85%",
            toggleActions: "play none none reverse"
        }
    });

    gsap.from(".panel", {
        y: 70,
        opacity: 0,
        duration: 0.9,
        stagger: 0.15,

        scrollTrigger: {
            trigger: ".panele",
            start: "top 85%",
            toggleActions: "play none none reverse"
        }
    });

}


const suwakPorownania = document.getElementById("suwakPorownania");
const porownanieObraz = document.getElementById("porownanieObraz");

suwakPorownania.addEventListener("input", () => {

    porownanieObraz.style.setProperty(
        "--pozycja",
        `${suwakPorownania.value}%`
    );

});

lucide.createIcons();
if (!mniejAnimacji) {

    const stanSuwaka = {
        pozycja: 50
    };

    const pokazSuwaka = gsap.timeline({
        paused: true,

        onUpdate: () => {

            const pozycja = stanSuwaka.pozycja;

            porownanieObraz.style.setProperty(
                "--pozycja",
                `${pozycja}%`
            );

            suwakPorownania.value = pozycja;
        }
    });

    pokazSuwaka
        .to(stanSuwaka, {
            pozycja: 85,
            duration: 1.2,
            ease: "power2.inOut"
        })

        .to(stanSuwaka, {
            pozycja: 15,
            duration: 1.5,
            ease: "power2.inOut"
        })

        .to(stanSuwaka, {
            pozycja: 50,
            duration: 1,
            ease: "power2.inOut"
        });

    const pokazTrigger = ScrollTrigger.create({
        trigger: ".porownanie",
        start: "top 70%",
        once: true,

        onEnter: () => {
            pokazSuwaka.play();
        }
    });

    function zatrzymajPokaz() {
        pokazSuwaka.kill();
        pokazTrigger.kill();
    }

    suwakPorownania.addEventListener(
        "pointerdown", zatrzymajPokaz
    );

    suwakPorownania.addEventListener(
        "keydown", zatrzymajPokaz
    );

}


if (!mniejAnimacji) {

    gsap.from(".galeria-item", {
        opacity: 0,
        y: 80,
        duration: 1,
        stagger: 0.15,
        ease: "power3.out",

        scrollTrigger: {
            trigger: ".galeria-grid",
            start: "top 85%",
            toggleActions: "play none none reverse"
        }
    });

}

lucide.createIcons();


window.addEventListener("pageshow", () => {
    ScrollTrigger.refresh();
    ScrollTrigger.update();
});

document.addEventListener("visibilitychange", () => {

    if (!document.hidden) {
        ScrollTrigger.refresh();
        ScrollTrigger.update();
    }

});
/* Optymalizacja filmu */


const sekcjaFilmu = document.querySelector(".hero");
const filmTla = document.querySelector(".hero-video");

const obserwatorFilmu = new IntersectionObserver(wpisy => {

    wpisy.forEach(wpis => {

        if (wpis.isIntersecting && !mniejAnimacji) {
            filmTla.play().catch(() => {});
        } else {
            filmTla.pause();
        }

    });

}, {
    threshold: 0.05
});

obserwatorFilmu.observe(sekcjaFilmu);
/* Interaktywna galeria Lightbox */

const zdjeciaGalerii = document.querySelectorAll(
    ".galeria-item img"
);

const lightbox = document.getElementById("lightbox");

const duzeZdjecie = document.getElementById(
    "lightboxZdjecie"
);

const licznikZdjec = document.getElementById(
    "licznikZdjec"
);

let aktualneZdjecie = 0;

function pokazZdjecie(index) {

    aktualneZdjecie =
        (index + zdjeciaGalerii.length) % zdjeciaGalerii.length;

    duzeZdjecie.src = zdjeciaGalerii[aktualneZdjecie].src;
    duzeZdjecie.alt = zdjeciaGalerii[aktualneZdjecie].alt;

    licznikZdjec.textContent =
        String(aktualneZdjecie + 1).padStart(2, "0")
        + " / " +
        String(zdjeciaGalerii.length).padStart(2, "0");

    if (!mniejAnimacji) {

        gsap.fromTo(duzeZdjecie, {
            opacity: 0,
            scale: 0.96
        }, {
            opacity: 1,
            scale: 1,
            duration: 0.35,
            overwrite: true
        });

    }
}

document.querySelectorAll(".galeria-item").forEach(
    (element, index) => {

        element.addEventListener("click", () => {

            lightbox.showModal();
            document.body.classList.add("galeria-otwarta");

            pokazZdjecie(index);

        });
    }
);

document.getElementById("poprzednieZdjecie")
    .addEventListener("click", () => {
        pokazZdjecie(aktualneZdjecie - 1);
    });

document.getElementById("nastepneZdjecie")
    .addEventListener("click", () => {
        pokazZdjecie(aktualneZdjecie + 1);
    });

document.getElementById("zamknijGalerie")
    .addEventListener("click", () => {
        lightbox.close();
    });

lightbox.addEventListener("click", event => {

    if (event.target === lightbox) {
        lightbox.close();
    }

});

lightbox.addEventListener("close", () => {
    document.body.classList.remove("galeria-otwarta");
});

document.addEventListener("keydown", event => {

    if (!lightbox.open) return;

    if (event.key === "ArrowRight") {
        pokazZdjecie(aktualneZdjecie + 1);
    }

    if (event.key === "ArrowLeft") {
        pokazZdjecie(aktualneZdjecie - 1);
    }

});

lucide.createIcons();
/* Konfigurator detailingu */

const konfNadwozia = document.querySelectorAll(".nadwozie");
const konfPakiety = document.querySelectorAll(".pakiet");

const konfSamochod = document.getElementById("wybraneNadwozie");
const konfLista = document.getElementById("wybranePakiety");
const konfCena = document.getElementById("cenaKoncowa");

let konfMnoznik = 1;
const konfWartosc = {
    cena: 0
};

function aktualizujKonfigurator() {

    let suma = 0;
    let liczbaUslug = 0;

    konfLista.innerHTML = "";

    konfPakiety.forEach(pakiet => {

        const cena = Math.round(
            Number(pakiet.dataset.cena) * konfMnoznik
        );

        pakiet.querySelector(".pakiet-cena").textContent =
            cena.toLocaleString("pl-PL") + " zł";

        if (pakiet.classList.contains("aktywny")) {

            suma += cena;
            liczbaUslug++;

            konfLista.innerHTML += `
                <div class="wybrany-pakiet">
                    <span>${pakiet.dataset.nazwa}</span>
                    <strong>${cena.toLocaleString("pl-PL")} zł</strong>
                </div>
            `;
        }

    });

    if (liczbaUslug === 0) {
        konfLista.innerHTML = `
            <p style="color: #737373; font-size: 13px;">
                Nie wybrano żadnych usług.
            </p>
        `;
    }

    gsap.killTweensOf(konfWartosc);

gsap.to(konfWartosc, {
    cena: suma,
    duration: mniejAnimacji ? 0 : 0.6,
    ease: "power2.out",

    onUpdate: () => {
        konfCena.textContent =
            Math.round(konfWartosc.cena).toLocaleString("pl-PL");
    }
});
}

/* Wybór rodzaju samochodu */

konfNadwozia.forEach(nadwozie => {

    nadwozie.addEventListener("click", () => {

        konfNadwozia.forEach(element => {
            element.classList.remove("aktywne");
            element.setAttribute("aria-pressed", "false");
        });

        nadwozie.classList.add("aktywne");
        nadwozie.setAttribute("aria-pressed", "true");

        konfMnoznik = Number(nadwozie.dataset.mnoznik);

        konfSamochod.textContent = nadwozie.dataset.nazwa;

        aktualizujKonfigurator();

    });

});

/* Wybór usług */

konfPakiety.forEach(pakiet => {

    pakiet.addEventListener("click", () => {

        const aktywny = pakiet.classList.toggle("aktywny");

        pakiet.setAttribute("aria-pressed", aktywny);

        pakiet.querySelector(".pakiet-znak").textContent =
            aktywny ? "✓" : "+";

        aktualizujKonfigurator();

    });

});

/* Reset konfiguratora */

document.getElementById("resetKonfiguratora")
    .addEventListener("click", () => {

        konfPakiety.forEach(pakiet => {

            pakiet.classList.remove("aktywny");
            pakiet.setAttribute("aria-pressed", "false");

            pakiet.querySelector(".pakiet-znak").textContent = "+";

        });

        konfNadwozia[0].click();

    });

aktualizujKonfigurator();
/* Zapisywanie konfiguracji */

function zapiszDetailing() {

    const konfiguracja = {
        nadwozie: konfSamochod.textContent,

        pakiety: Array.from(konfPakiety)
            .filter(pakiet => pakiet.classList.contains("aktywny"))
            .map(pakiet => pakiet.dataset.nazwa)
    };

    localStorage.setItem(
        "blackline-konfiguracja",
        JSON.stringify(konfiguracja)
    );
}

konfNadwozia.forEach(nadwozie => {
    nadwozie.addEventListener("click", zapiszDetailing);
});

konfPakiety.forEach(pakiet => {
    pakiet.addEventListener("click", zapiszDetailing);
});

/* Odczytywanie zapisanej konfiguracji */

try {

    const zapisanaKonfiguracja = JSON.parse(
        localStorage.getItem("blackline-konfiguracja")
    );

    if (zapisanaKonfiguracja) {

        konfNadwozia.forEach(nadwozie => {

            const aktywne =
                nadwozie.dataset.nazwa === zapisanaKonfiguracja.nadwozie;

            nadwozie.classList.toggle("aktywne", aktywne);
            nadwozie.setAttribute("aria-pressed", aktywne);

            if (aktywne) {
                konfMnoznik = Number(nadwozie.dataset.mnoznik);
                konfSamochod.textContent = nadwozie.dataset.nazwa;
            }

        });

        konfPakiety.forEach(pakiet => {

            const aktywny = zapisanaKonfiguracja.pakiety.includes(
                pakiet.dataset.nazwa
            );

            pakiet.classList.toggle("aktywny", aktywny);
            pakiet.setAttribute("aria-pressed", aktywny);

            pakiet.querySelector(".pakiet-znak").textContent =
                aktywny ? "✓" : "+";

        });

        aktualizujKonfigurator();

    }

} catch (blad) {
    localStorage.removeItem("blackline-konfiguracja");
}
/* Booking Wizard */

const bookingDaty = document.getElementById("bookingDaty");
const bookingGodziny = document.getElementById("bookingGodziny");

const bookingKroki = document.querySelectorAll(".booking-krok");
const bookingEtapy = document.querySelectorAll(".booking-etap");

const bookingTermin = document.getElementById("wybranyTermin");
const bookingDalej = document.querySelector("#krok1 .booking-dalej");

const bookingStart = document.getElementById("rezerwujDetailing");

let bookingAktualnyKrok = 0;
let bookingData = "";
let bookingGodzina = "";

/* Sprawdzanie konfiguracji */

function bookingMaUslugi() {
    return Array.from(konfPakiety).some(
        pakiet => pakiet.classList.contains("aktywny")
    );
}

function aktualizujTermin() {

    const maUslugi = bookingMaUslugi();

    bookingStart.disabled = !maUslugi;

    bookingDalej.disabled =
        !bookingData || !bookingGodzina || !maUslugi;

    if (!maUslugi) {
        bookingTermin.textContent = "Najpierw wybierz usługi";
    } else {
        bookingTermin.textContent =
            bookingData && bookingGodzina
            ? `${bookingData} · ${bookingGodzina}`
            : "Wybierz termin";
    }

}

/* Generowanie pięciu kolejnych dni */

const pierwszyDzien = new Date();
pierwszyDzien.setDate(pierwszyDzien.getDate() + 1);

const ostatniDzien = new Date(pierwszyDzien);
ostatniDzien.setDate(ostatniDzien.getDate() + 4);

const formatMiesiaca = {
    month: "long",
    year: "numeric"
};

const pierwszyMiesiac = pierwszyDzien.toLocaleDateString(
    "pl-PL", formatMiesiaca
);

const ostatniMiesiac = ostatniDzien.toLocaleDateString(
    "pl-PL", formatMiesiaca
);

document.getElementById("bookingMiesiac").textContent =
    pierwszyMiesiac === ostatniMiesiac
    ? pierwszyMiesiac
    : pierwszyMiesiac + " / " + ostatniMiesiac;

for (let i = 0; i < 5; i++) {

    const data = new Date(pierwszyDzien);
    data.setDate(data.getDate() + i);

    const przycisk = document.createElement("button");

    przycisk.type = "button";
    przycisk.className = "booking-data";
    przycisk.setAttribute("aria-pressed", "false");

    const pelnaData = data.toLocaleDateString("pl-PL", {
        day: "numeric",
        month: "long",
        year: "numeric"
    });

    przycisk.setAttribute("aria-label", pelnaData);

    przycisk.innerHTML = `
        <span>${data.toLocaleDateString("pl-PL", {
            weekday: "short"
        })}</span>

        <strong>${data.getDate()}</strong>
    `;

    przycisk.addEventListener("click", () => {

        document.querySelectorAll(".booking-data").forEach(el => {
            el.classList.remove("aktywna");
            el.setAttribute("aria-pressed", "false");
        });

        przycisk.classList.add("aktywna");
        przycisk.setAttribute("aria-pressed", "true");

        bookingData = pelnaData;

        aktualizujTermin();

    });

    bookingDaty.appendChild(przycisk);

}

/* Generowanie godzin */

const godzinyWizyt = [
    "08:00", "10:00", "12:00",
    "14:00", "16:00", "18:00"
];

godzinyWizyt.forEach(godzina => {

    const przycisk = document.createElement("button");

    przycisk.type = "button";
    przycisk.className = "booking-godzina";
    przycisk.setAttribute("aria-pressed", "false");

    przycisk.innerHTML = `
        <i data-lucide="clock"></i>
        ${godzina}
    `;

    przycisk.addEventListener("click", () => {

        document.querySelectorAll(".booking-godzina").forEach(el => {
            el.classList.remove("aktywna");
            el.setAttribute("aria-pressed", "false");
        });

        przycisk.classList.add("aktywna");
        przycisk.setAttribute("aria-pressed", "true");

        bookingGodzina = godzina;

        aktualizujTermin();

    });

    bookingGodziny.appendChild(przycisk);

});

/* Przechodzenie między etapami */

function pokazBookingKrok(index) {

    bookingAktualnyKrok = index;

    bookingKroki.forEach((krok, i) => {
        krok.hidden = i !== index;
    });

    bookingEtapy.forEach((etap, i) => {
        etap.classList.toggle("aktywny", i === index);
        etap.classList.toggle("zakonczony", i < index);
    });

    if (!mniejAnimacji) {

        gsap.fromTo(bookingKroki[index], {
            opacity: 0,
            x: 25
        }, {
            opacity: 1,
            x: 0,
            duration: 0.4,
            ease: "power2.out",
            clearProps: "opacity,transform"
        });

    }

    ScrollTrigger.refresh();
}

/* Tworzenie podsumowania */

function przygotujPodsumowanie() {

    const podsumowanie = document.getElementById("bookingPodsumowanie");

    podsumowanie.innerHTML = `
        <div class="summary-info">
            <i data-lucide="calendar-days"></i>
            <div>
                <small>Termin rezerwacji</small>
                <strong id="summaryTermin"></strong>
            </div>
        </div>

        <div class="summary-info">
            <i data-lucide="car-front"></i>
            <div>
                <small>Samochód</small>
                <strong id="summaryAuto"></strong>
            </div>
        </div>

        <div class="summary-info">
            <i data-lucide="user"></i>
            <div>
                <small>Klient</small>
                <strong id="summaryKlient"></strong>
            </div>
        </div>

        <div class="summary-uslugi">
            <small>WYBRANE USŁUGI</small>
            <div id="summaryLista"></div>
        </div>

        <div class="summary-cena">
            <span>Szacunkowa cena</span>
            <strong id="summarySuma"></strong>
        </div>
    `;

    document.getElementById("summaryTermin").textContent =
        document.getElementById("wybranyTermin").textContent;

    document.getElementById("summaryAuto").textContent =
        document.getElementById("wybraneNadwozie").textContent;

    document.getElementById("summaryKlient").textContent =
        document.getElementById("bookingImie").value;

    let suma = 0;

    konfPakiety.forEach(pakiet => {

        if (!pakiet.classList.contains("aktywny")) return;

        const cena = Math.round(
            Number(pakiet.dataset.cena) * konfMnoznik
        );

        suma += cena;

        const wiersz = document.createElement("div");
        wiersz.className = "summary-wiersz";

        const nazwa = document.createElement("span");
        nazwa.textContent = pakiet.dataset.nazwa;

        const kwota = document.createElement("strong");
        kwota.textContent = cena.toLocaleString("pl-PL") + " zł";

        wiersz.append(nazwa, kwota);

        document.getElementById("summaryLista").append(wiersz);
    });

    document.getElementById("summarySuma").textContent =
        suma.toLocaleString("pl-PL") + " zł";

    lucide.createIcons();
}



/* Przyciski Dalej */

bookingDalej.addEventListener("click", () => {

    if (bookingData && bookingGodzina && bookingMaUslugi()) {
        pokazBookingKrok(1);
    }

});

document.querySelector("#krok2 .booking-dalej")
    .addEventListener("click", () => {

        const imie = document.getElementById("bookingImie");
        const email = document.getElementById("bookingEmail");

        if (!imie.reportValidity() || !email.reportValidity()) {
            return;
        }

        przygotujPodsumowanie();
        pokazBookingKrok(2);

    });

/* Przyciski Wstecz */

document.querySelectorAll(".booking-wstecz").forEach(przycisk => {

    przycisk.addEventListener("click", () => {

        pokazBookingKrok(
            Math.max(0, bookingAktualnyKrok - 1)
        );

    });

});

/* Połączenie z konfiguratorem */

konfPakiety.forEach(pakiet => {
    pakiet.addEventListener("click", aktualizujTermin);
});

document.getElementById("resetKonfiguratora")
    .addEventListener("click", aktualizujTermin);

bookingStart.addEventListener("click", () => {

    pokazBookingKrok(0);

    document.getElementById("kontakt").scrollIntoView({
        behavior: mniejAnimacji ? "instant" : "smooth"
    });

});

/* Potwierdzenie demonstracyjne */

document.getElementById("potwierdzRezerwacje")
    .addEventListener("click", () => {

        if (!bookingMaUslugi()) {
            pokazBookingKrok(0);
            aktualizujTermin();
            return;
        }

        document.getElementById("bookingPodsumowanie").innerHTML = `
    <div class="booking-sukces">

        <div class="sukces-ikona">
            <i data-lucide="check"></i>
        </div>

        <h3>Rezerwacja zakończona!</h3>

        <p>Dziękujemy za wybranie BLACKLINE.</p>

        <small>
            Rezerwacja demonstracyjna.
            Nie wysłano żadnych danych.
        </small>

        <button type="button" class="sukces-przycisk"
                id="zakonczBooking">
            Wróć do strony
            <i data-lucide="arrow-up-right"></i>
        </button>

    </div>
`;

lucide.createIcons();

document.getElementById("zakonczBooking")
    .addEventListener("click", zamknijBookingModal);

        ["bookingImie", "bookingEmail",
         "bookingTelefon", "bookingModel"].forEach(id => {

            document.getElementById(id).value = "";

        });

        document.getElementById("potwierdzRezerwacje").disabled = true;

        document.querySelector("#krok3 .booking-wstecz").hidden = true;

        bookingStart.addEventListener("click", () => {

            document.getElementById("potwierdzRezerwacje").disabled = false;

            document.querySelector("#krok3 .booking-wstecz").hidden = false;

        }, { once: true });

    });

aktualizujTermin();
lucide.createIcons();
// BOOKING MODAL

const bookingModal = document.getElementById("bookingModal");
const zamknijBooking = document.getElementById("zamknijBooking");

function otworzBookingModal() {
    if (bookingModal.open) return;

    bookingModal.classList.remove("zamykanie");
    bookingModal.showModal();
    bookingModal.scrollTop = 0;
}

function zamknijBookingModal() {
    if (!bookingModal.open) return;
    if (bookingModal.classList.contains("zamykanie")) return;

    bookingModal.classList.add("zamykanie");

    const czas = window.matchMedia(
        "(prefers-reduced-motion: reduce)"
    ).matches ? 0 : 250;

    setTimeout(() => {
        bookingModal.close();
        bookingModal.classList.remove("zamykanie");
    }, czas);
}

document.getElementById("rezerwujDetailing")
    .addEventListener("click", otworzBookingModal);

zamknijBooking.addEventListener("click", zamknijBookingModal);

bookingModal.addEventListener("cancel", (e) => {
    e.preventDefault();
    zamknijBookingModal();
});

bookingModal.addEventListener("click", (e) => {
    if (e.target === bookingModal) {
        zamknijBookingModal();
    }
});

document.querySelectorAll('a[href="#kontakt"]').forEach(link => {
    link.addEventListener("click", (e) => {
        e.preventDefault();
        otworzBookingModal();
    });
});

lucide.createIcons();
// ANIMACJE SEKCJI O NAS

if (!mniejAnimacji) {

    gsap.from(".onas-zdjecie", {
        x: -40,
        opacity: 0,
        duration: 1.1,
        ease: "power3.out",
        scrollTrigger: {
            trigger: ".onas-grid",
            start: "top 85%",
            once: true
        }
    });

    gsap.from(".onas-tresc > *", {
        y: 30,
        opacity: 0,
        duration: .8,
        stagger: .12,
        ease: "power3.out",
        scrollTrigger: {
            trigger: ".onas-grid",
            start: "top 85%",
            once: true
        }
    });

}
// ANIMACJA STOPKI

if (!mniejAnimacji) {

    gsap.from(".footer-brand", {
        y: 70,
        opacity: 0,
        duration: 1.3,
        ease: "power3.out",

        scrollTrigger: {
            trigger: ".footer-brand",
            start: "top 95%",
            once: true
        }
    });

}
// TŁO MENU PODCZAS PRZEWIJANIA

const blacklineHeader = document.querySelector("header");

function aktualizujTloMenu() {

    if (!blacklineHeader) return;

    blacklineHeader.classList.toggle(
        "blackline-scrolled",
        window.scrollY > 50
    );

}

window.addEventListener("scroll", aktualizujTloMenu, {
    passive: true
});

window.addEventListener("pageshow", aktualizujTloMenu);

aktualizujTloMenu();