/* =====================================================
   LOADING
===================================================== */

let progress = 0;

const progressBar =
    document.getElementById("loaderProgress");

const percent =
    document.getElementById("loaderPercent");

const loader =
    document.getElementById("loader");


const loading = setInterval(() => {

    progress += Math.floor(
        Math.random() * 8
    ) + 2;

    if (progress >= 100) {

        progress = 100;

        clearInterval(loading);

        setTimeout(() => {

            loader.classList.add("hidden");

        }, 500);

    }

    progressBar.style.width =
        progress + "%";

    percent.textContent =
        progress + "%";

}, 100);


/* =====================================================
   RELÓGIO
===================================================== */

function updateClock() {

    const now = new Date();

    const hours =
        String(now.getHours()).padStart(2, "0");

    const minutes =
        String(now.getMinutes()).padStart(2, "0");

    const seconds =
        String(now.getSeconds()).padStart(2, "0");

    document.getElementById("clock")
        .textContent =
        `${hours}:${minutes}:${seconds}`;
}


setInterval(updateClock, 1000);

updateClock();


/* =====================================================
   MENU MOBILE
===================================================== */

const menuButton =
    document.getElementById("menuButton");

const mobileMenu =
    document.getElementById("mobileMenu");


menuButton.addEventListener(
    "click",
    () => {

        mobileMenu.classList.toggle(
            "open"
        );

    }
);


document
    .querySelectorAll("#mobileMenu a")
    .forEach(link => {

        link.addEventListener(
            "click",
            () => {

                mobileMenu.classList.remove(
                    "open"
                );

            }
        );

    });


/* =====================================================
   PARTICLES
===================================================== */

const canvas =
    document.getElementById("particles");

const ctx =
    canvas.getContext("2d");


let particles = [];


function resizeCanvas() {

    canvas.width =
        window.innerWidth;

    canvas.height =
        window.innerHeight;
}


resizeCanvas();

window.addEventListener(
    "resize",
    resizeCanvas
);


function createParticles() {

    particles = [];

    const amount =
        Math.min(
            100,
            Math.floor(
                window.innerWidth / 12
            )
        );


    for (
        let i = 0;
        i < amount;
        i++
    ) {

        particles.push({

            x:
                Math.random()
                * canvas.width,

            y:
                Math.random()
                * canvas.height,

            size:
                Math.random() * 2,

            speed:
                Math.random() * 0.5 + 0.1,

            opacity:
                Math.random() * 0.6

        });

    }

}


createParticles();


function drawParticles() {

    ctx.clearRect(
        0,
        0,
        canvas.width,
        canvas.height
    );


    particles.forEach(p => {

        ctx.beginPath();

        ctx.arc(
            p.x,
            p.y,
            p.size,
            0,
            Math.PI * 2
        );

        ctx.fillStyle =
            `rgba(255,40,40,${p.opacity})`;

        ctx.fill();


        p.y += p.speed;


        if (
            p.y >
            canvas.height
        ) {

            p.y = -10;

        }

    });


    requestAnimationFrame(
        drawParticles
    );

}


drawParticles();


/* =====================================================
   CHUVA
===================================================== */

const rain =
    document.getElementById("rain");


for (
    let i = 0;
    i < 100;
    i++
) {

    const drop =
        document.createElement("span");

    drop.classList.add("drop");


    drop.style.left =
        Math.random() * 100 + "%";


    drop.style.animationDuration =
        Math.random() * 1 + 0.5 + "s";


    drop.style.animationDelay =
        Math.random() * 2 + "s";


    rain.appendChild(drop);

}


/* =====================================================
   DIMENSÕES
===================================================== */

const dimensions = {

    earth: {

        title: "TERRA-616",

        text:
            "O universo principal. A realidade clássica onde Peter Parker se tornou um dos heróis mais importantes de Nova York.",

        icon: "🕷"

    },


    ultimate: {

        title: "ULTIMATE UNIVERSE",

        text:
            "Uma realidade alternativa com versões diferentes dos personagens e uma nova interpretação do legado do Homem-Aranha.",

        icon: "⚡"

    },


    miles: {

        title: "MILES MORALES",

        text:
            "Uma nova geração de heróis. Miles possui habilidades próprias e representa uma nova etapa do legado da aranha.",

        icon: "🕸"

    },


    spider: {

        title: "SPIDER-VERSE",

        text:
            "Uma rede gigantesca conectando diferentes realidades e versões de heróis-aranha.",

        icon: "🌌"

    }

};


const dimensionButtons =
    document.querySelectorAll(
        ".dimension"
    );


const dimensionDisplay =
    document.getElementById(
        "dimensionDisplay"
    );


dimensionButtons.forEach(
    button => {

        button.addEventListener(
            "click",
            () => {

                dimensionButtons
                    .forEach(btn =>
                        btn.classList.remove(
                            "active"
                        )
                    );


                button.classList.add(
                    "active"
                );


                const data =
                    dimensions[
                        button.dataset.dimension
                    ];


                dimensionDisplay.innerHTML = `

                    <div class="dimension-symbol">
                        ${data.icon}
                    </div>

                    <div>

                        <span>
                            DIMENSION DETECTED
                        </span>

                        <h3>
                            ${data.title}
                        </h3>

                        <p>
                            ${data.text}
                        </p>

                    </div>

                `;

            }
        );

    }
);


/* =====================================================
   MODAL DOS PERSONAGENS
===================================================== */

const modal =
    document.getElementById("modal");

const closeModal =
    document.getElementById(
        "closeModal"
    );

const modalTitle =
    document.getElementById(
        "modalTitle"
    );

const modalText =
    document.getElementById(
        "modalText"
    );


const profiles = {

    "PETER PARKER": {

        title:
            "PETER PARKER",

        text:
            "Estudante, cientista e herói. Peter Parker utiliza suas habilidades para proteger pessoas enquanto tenta equilibrar sua vida pessoal com a responsabilidade de ser o Homem-Aranha."

    },


    "MILES MORALES": {

        title:
            "MILES MORALES",

        text:
            "Miles representa uma nova geração do legado da aranha, combinando habilidades próprias com sua personalidade e maneira única de ser herói."

    },


    "SPIDER-VERSE": {

        title:
            "SPIDER-VERSE",

        text:
            "Uma rede de diferentes realidades conectadas por heróis que compartilham o símbolo da aranha."

    }

};


document
    .querySelectorAll(
        ".character-button"
    )
    .forEach(button => {

        button.addEventListener(
            "click",
            () => {

                const character =
                    button
                    .closest(".character")
                    .querySelector("h3")
                    .textContent
                    .trim();


                const profile =
                    profiles[character];


                modalTitle.textContent =
                    profile.title;

                modalText.textContent =
                    profile.text;


                modal.classList.add(
                    "open"
                );

            }
        );

    });


closeModal.addEventListener(
    "click",
    () => {

        modal.classList.remove(
            "open"
        );

    }
);


modal.addEventListener(
    "click",
    event => {

        if (
            event.target === modal
        ) {

            modal.classList.remove(
                "open"
            );

        }

    }
);


/* =====================================================
   TEMA
===================================================== */

const themeButton =
    document.getElementById(
        "themeButton"
    );


themeButton.addEventListener(
    "click",
    () => {

        document.body.classList.toggle(
            "light-spider"
        );

    }
);


/* =====================================================
   SOM / EFEITO
===================================================== */

const soundButton =
    document.getElementById(
        "soundButton"
    );


let soundOn = true;


soundButton.addEventListener(
    "click",
    () => {

        soundOn = !soundOn;

        soundButton.textContent =
            soundOn
                ? "♫"
                : "×";

    }
);


/* =====================================================
   MISSÕES
===================================================== */

const missions = [

    "ALERTA: atividade suspeita detectada no centro de Manhattan.",

    "MISSÃO: localizar uma ameaça antes que ela alcance a população.",

    "URGENTE: sistema detectou movimentação desconhecida nos telhados.",

    "NOVA MISSÃO: proteger a vizinhança durante a madrugada.",

    "ALERTA MÁXIMO: múltiplos sinais foram detectados simultaneamente.",

    "MISSÃO ESPECIAL: investigar uma anomalia dimensional."

];


const missionText =
    document.getElementById(
        "missionText"
    );


const missionButton =
    document.getElementById(
        "missionButton"
    );


function generateMission() {

    const random =
        Math.floor(
            Math.random()
            * missions.length
        );


    missionText.textContent =
        missions[random];

}


missionButton.addEventListener(
    "click",
    generateMission
);


document
    .getElementById("randomHero")
    .addEventListener(
        "click",
        generateMission
    );


/* =====================================================
   EFEITO DE MOUSE
===================================================== */

document.addEventListener(
    "mousemove",
    event => {

        const x =
            event.clientX
            / window.innerWidth;

        const y =
            event.clientY
            / window.innerHeight;


        const spider =
            document.querySelector(
                ".spider-stage"
            );


        if (spider) {

            spider.style.transform =
                `
                translateY(-50%)
                translate(
                    ${(x - 0.5) * 15}px,
                    ${(y - 0.5) * 15}px
                )
                `;

        }

    }
);


/* =====================================================
   REVEAL DAS SEÇÕES
===================================================== */

const revealElements =
    document.querySelectorAll(
        ".section, .mission, .city"
    );


const observer =
    new IntersectionObserver(
        entries => {

            entries.forEach(
                entry => {

                    if (
                        entry.isIntersecting
                    ) {

                        entry.target.classList.add(
                            "visible"
                        );

                    }

                }
            );

        },

        {
            threshold: 0.1
        }

    );


revealElements.forEach(
    element =>
        observer.observe(element)
);


/* =====================================================
   EFEITO NOS PODERES
===================================================== */

document
    .querySelectorAll(".power")
    .forEach(power => {

        power.addEventListener(
            "mouseenter",
            () => {

                document.body.style
                    .setProperty(
                        "--mouse-power",
                        "1"
                    );

            }
        );

    });


/* =====================================================
   TECLADO
===================================================== */

document.addEventListener(
    "keydown",
    event => {

        if (
            event.key === "Escape"
        ) {

            modal.classList.remove(
                "open"
            );

            mobileMenu.classList.remove(
                "open"
            );

        }

    }
);


/* =====================================================
   CONSOLE
===================================================== */

console.log(
`
╔══════════════════════════════════╗
║      SPIDER SYSTEM ONLINE        ║
║                                  ║
║  STATUS: SECURE                 ║
║  NETWORK: CONNECTED             ║
║  HERO: DETECTED                 ║
║  THREAT: UNKNOWN                ║
║                                  ║
║  Great power. Great responsibility.
╚══════════════════════════════════╝
`
);