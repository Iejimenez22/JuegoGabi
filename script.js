
/* =====================================================
   ISAAC & GABRIELA
   MOTOR PRINCIPAL DEL VIDEOJUEGO
   JavaScript
===================================================== */


/* =====================================================
   1. CONFIGURACIÓN GENERAL
===================================================== */

const CONFIG = {
    saveKey: "isaac_gabriela_save",
    settingsKey: "isaac_gabriela_settings",

    typingSpeed: {
        slow: 65,
        normal: 35,
        fast: 15
    },

    defaultSettings: {
        musicVolume: 70,
        effectsVolume: 80,
        typingSpeed: "normal"
    }
};


/* =====================================================
   2. ESTADO DEL JUEGO
===================================================== */

let gameState = {
    chapter: 0,
    scene: 0,
    line: 0,

    branch: null,

    stats: {
        hope: 50,
        nostalgia: 50,
        selfEsteem: 50
    },

    history: [],

    memories: [],

    finished: false
};


let settings = {
    ...CONFIG.defaultSettings
};


let typingInterval = null;
let typing = false;
let currentText = "";

let currentChoices = [];
let currentScene = null;


/* =====================================================
   3. ELEMENTOS HTML
===================================================== */

const screens = {
    home: document.getElementById("homeScreen"),
    story: document.getElementById("storyScreen"),
    memories: document.getElementById("memoriesScreen"),
    settings: document.getElementById("settingsScreen"),
    ending: document.getElementById("endingScreen")
};


const elements = {
    chapterNumber: document.getElementById("chapterNumber"),
    chapterTitle: document.getElementById("chapterTitle"),

    speaker: document.getElementById("speakerName"),
    dialogue: document.getElementById("dialogueText"),

    nextButton: document.getElementById("nextDialogueBtn"),
    choices: document.getElementById("choicesContainer"),

    location: document.getElementById("sceneLocation"),

    isaac: document.getElementById("isaacCharacter"),
    gabriela: document.getElementById("gabrielaCharacter"),

    hopeBar: document.getElementById("hopeBar"),
    nostalgiaBar: document.getElementById("nostalgiaBar"),
    selfEsteemBar: document.getElementById("selfEsteemBar"),

    hopeValue: document.getElementById("hopeValue"),
    nostalgiaValue: document.getElementById("nostalgiaValue"),
    selfEsteemValue: document.getElementById("selfEsteemValue"),

    saveStatus: document.getElementById("saveStatus"),

    historyModal: document.getElementById("historyModal"),
    historyContent: document.getElementById("historyContent"),

    music: document.getElementById("backgroundMusic"),
    sound: document.getElementById("soundEffect"),

    endingTitle: document.getElementById("endingTitle"),
    endingDescription: document.getElementById("endingDescription"),

    musicVolume: document.getElementById("musicVolume"),
    effectsVolume: document.getElementById("effectsVolume"),
    typingSpeed: document.getElementById("typingSpeed")
};


/* =====================================================
   4. HISTORIA DEL VIDEOJUEGO
===================================================== */

const chapters = [

    /* ---------------------------------------------
       CAPÍTULO 1
       UNA CONEXIÓN INESPERADA
    --------------------------------------------- */

    {
        title: "Una conexión inesperada",
        number: "CAPÍTULO 01",

        scenes: [

            {
                location: "Habitación de Isaac",

                background: "night",

                speaker: "NARRADOR",

                text:
                "Era una noche como cualquier otra. Isaac estaba mirando Instagram cuando algo llamó su atención.",

                next: true
            },

            {
                speaker: "NARRADOR",

                text:
                "Entre publicaciones y fotografías apareció el perfil de Gabriela. Algo de ella despertó su curiosidad.",

                next: true
            },

            {
                speaker: "ISAAC",

                text:
                "Mmm... ¿y si le escribo?",

                next: true
            },

            {
                speaker: "NARRADOR",

                text:
                "Isaac decidió enviarle un mensaje. Lo que no imaginaba era que aquella conversación terminaría convirtiéndose en un recuerdo importante.",

                next: true
            },

            {
                speaker: "NARRADOR",

                text:
                "Poco a poco comenzaron a conocerse. Las conversaciones se hicieron más frecuentes y la conexión parecía crecer.",

                next: true
            }

        ]
    },


    /* ---------------------------------------------
       CAPÍTULO 2
       UNA INVITACIÓN
    --------------------------------------------- */

    {
        title: "Una invitación especial",
        number: "CAPÍTULO 02",

        scenes: [

            {
                location: "Cartago, Costa Rica",

                speaker: "NARRADOR",

                text:
                "Después de varias conversaciones, Isaac decidió dar un paso más y proponerle a Gabriela que se conocieran en persona.",

                next: true
            },

            {
                speaker: "ISAAC",

                text:
                "Oye, ¿qué te parece si algún día nos vemos en Cartago centro?",

                next: true
            },

            {
                speaker: "NARRADOR",

                text:
                "La idea se convirtió en un plan. Finalmente había llegado el momento de conocerse cara a cara.",

                next: true
            },

            {
                speaker: "NARRADOR",

                text:
                "Isaac estaba emocionado. También tenía esos nervios normales de alguien que está a punto de conocer a una persona que le interesa.",

                next: true
            }

        ]
    },


    /* ---------------------------------------------
       CAPÍTULO 3
       EL FRESCO DE CAS
    --------------------------------------------- */

    {
        title: "Una anécdota inesperada",
        number: "CAPÍTULO 03",

        scenes: [

            {
                location: "Restaurante en Cartago",

                speaker: "NARRADOR",

                text:
                "Durante la salida, Isaac invitó a Gabriela a comer algo. Era una oportunidad para conversar y disfrutar el momento.",

                next: true
            },

            {
                speaker: "NARRADOR",

                text:
                "Gabriela pidió un fresco de cas con agua. Isaac se sorprendió un poco porque él pensaba que con leche sabía mejor.",

                next: true
            },

            {
                speaker: "ISAAC",

                text:
                "¿De cas con agua? Jajaja, yo pensaba que era mejor con leche.",

                next: true
            },

            {
                speaker: "NARRADOR",

                text:
                "Entre risas, los dos terminaron pidiendo el fresco con agua. Una pequeña anécdota que hizo más cómodo aquel primer encuentro.",

                next: true
            }

        ]
    },


    /* ---------------------------------------------
       CAPÍTULO 4
       LUCES DE NAVIDAD
    --------------------------------------------- */

    {
        title: "Luces de Navidad",
        number: "CAPÍTULO 04",

        scenes: [

            {
                location: "Cartago centro",

                speaker: "NARRADOR",

                text:
                "Después de comer, decidieron caminar y observar las decoraciones navideñas.",

                next: true
            },

            {
                speaker: "NARRADOR",

                text:
                "Las luces iluminaban las calles. La conversación fluía y por un momento todo parecía sencillo.",

                next: true
            },

            {
                speaker: "ISAAC",

                text:
                "La verdad, me alegra que hayamos podido vernos.",

                next: true
            },

            {
                speaker: "NARRADOR",

                text:
                "Fue una tarde bonita. De esas que uno guarda en la memoria sin saber todavía cuánto llegarán a significar.",

                next: true
            }

        ]
    },


    /* ---------------------------------------------
       CAPÍTULO 5
       EL PRIMER BESO
    --------------------------------------------- */

    {
        title: "Un instante especial",
        number: "CAPÍTULO 05",

        scenes: [

            {
                location: "Una calle iluminada",

                speaker: "NARRADOR",

                text:
                "La conexión entre ambos se sentía. Había cariño, cercanía y una química que Isaac no podía ignorar.",

                next: true
            },

            {
                speaker: "NARRADOR",

                text:
                "Isaac reunió el valor y se acercó a Gabriela.",

                next: true
            },

            {
                speaker: "NARRADOR",

                text:
                "Fue Isaac quien inició aquel primer beso. Gabriela correspondió y aquel momento quedó grabado en su memoria.",

                next: true
            },

            {
                speaker: "GABRIELA",

                text:
                "Me gustaría que dejáramos que las cosas fluyan.",

                next: true
            },

            {
                speaker: "NARRADOR",

                text:
                "Isaac se quedó con una sensación bonita. Había ilusión, aunque todavía no existían promesas sobre lo que vendría después.",

                next: true
            }

        ]
    },


    /* ---------------------------------------------
       CAPÍTULO 6
       LA DISTANCIA
    --------------------------------------------- */

    {
        title: "Cuando las cosas cambiaron",
        number: "CAPÍTULO 06",

        scenes: [

            {
                location: "Habitación de Isaac",

                speaker: "NARRADOR",

                text:
                "Sin embargo, apenas unos días después de aquella salida, algo comenzó a cambiar.",

                next: true
            },

            {
                speaker: "NARRADOR",

                text:
                "Gabriela empezó a distanciarse. Las respuestas dejaron de llegar con la misma frecuencia y los encuentros ya no se concretaban.",

                next: true
            },

            {
                speaker: "ISAAC",

                text:
                "¿Habré hecho algo mal?",

                next: true
            },

            {
                speaker: "NARRADOR",

                text:
                "Isaac intentaba comprender lo que sucedía, pero no tenía una explicación clara.",

                next: true
            }

        ]
    },


    /* ---------------------------------------------
       CAPÍTULO 7
       INTENTAR UNA VEZ MÁS
    --------------------------------------------- */

    {
        title: "Intentar una vez más",
        number: "CAPÍTULO 07",

        scenes: [

            {
                speaker: "NARRADOR",

                text:
                "Isaac decidió intentar acercarse nuevamente. Quería compartir otro momento con Gabriela.",

                next: true
            },

            {
                speaker: "NARRADOR",

                text:
                "Incluso le propuso salir y cubrir los gastos para que el dinero no fuera un obstáculo.",

                next: true
            },

            {
                speaker: "NARRADOR",

                text:
                "Pero la invitación no se concretó. Gabriela dio una excusa y el encuentro volvió a quedarse pendiente.",

                next: true
            },

            {
                speaker: "ISAAC",

                text:
                "Yo solamente quería volver a verla...",

                next: true
            }

        ]
    },


    /* ---------------------------------------------
       CAPÍTULO 8
       EL CANSANCIO
    --------------------------------------------- */

    {
        title: "El peso de esperar",
        number: "CAPÍTULO 08",

        scenes: [

            {
                speaker: "NARRADOR",

                text:
                "Con el paso del tiempo, Isaac comenzó a cansarse de intentar mantener algo que parecía depender solamente de él.",

                next: true
            },

            {
                speaker: "NARRADOR",

                text:
                "Decidió dejar de insistir. No porque hubiera dejado de sentir algo, sino porque también necesitaba pensar en sí mismo.",

                next: true
            },

            {
                speaker: "ISAAC",

                text:
                "Tal vez lo mejor sea dejar que las cosas sigan su camino.",

                next: true
            }

        ]
    },


    /* ---------------------------------------------
       CAPÍTULO 9
       UNA AMISTAD DISTANTE
    --------------------------------------------- */

    {
        title: "Lo que todavía permanece",
        number: "CAPÍTULO 09",

        scenes: [

            {
                speaker: "NARRADOR",

                text:
                "Con el tiempo, Isaac y Gabriela quedaron en contacto como amigos, aunque las conversaciones eran cada vez más escasas.",

                next: true
            },

            {
                speaker: "NARRADOR",

                text:
                "Isaac entendía que posiblemente aquella historia no tendría el rumbo romántico que había imaginado.",

                next: true
            },

            {
                speaker: "NARRADOR",

                text:
                "Pero había algo que no podía controlar: cada vez que Gabriela aparecía con un mensaje, la ilusión volvía a despertar.",

                next: true
            }

        ]
    },


    /* ---------------------------------------------
       CAPÍTULO 10
       UN MENSAJE INESPERADO
    --------------------------------------------- */

    {
        title: "Una invitación pendiente",
        number: "CAPÍTULO 10",

        scenes: [

            {
                location: "Habitación de Isaac · 23:47",

                speaker: "NARRADOR",

                text:
                "Era una noche tranquila. Isaac estaba en su habitación cuando una notificación iluminó la pantalla de su teléfono.",

                next: true
            },

            {
                speaker: "GABRIELA",

                text:
                "Holaaa, ¿cómo has estado?",

                next: true
            },

            {
                speaker: "NARRADOR",

                text:
                "Isaac se sorprendió. Después de tanto tiempo, Gabriela había vuelto a escribirle.",

                next: true
            },

            {
                speaker: "ISAAC",

                text:
                "Holaaaa jajaja ❤️ Qué bonito saber de ti. Estoy bien, ¿y tú cómo has estado?",

                next: true
            },

            {
                speaker: "GABRIELA",

                text:
                "Jajaja qué bueno. Yo estoy bien también.",

                next: true
            },

            {
                speaker: "NARRADOR",

                text:
                "Isaac tenía varias cosas en mente. Podía continuar con naturalidad, ser sincero o preguntarle si quería volver a salir.",

                choices: [

                    {
                        text: "Seguir conversando con naturalidad",
                        action: "natural"
                    },

                    {
                        text: "Preguntarle si le gustaría volver a salir",
                        action: "invite"
                    },

                    {
                        text: "Contarle que todavía la extraña",
                        action: "miss"
                    },

                    {
                        text: "Disfrutar la conversación sin hacerse ilusiones",
                        action: "calm"
                    }

                ]
            }

        ]
    }

];


/* =====================================================
   5. SISTEMA DE NAVEGACIÓN
===================================================== */

function showScreen(screenName) {

    Object.values(screens).forEach(screen => {

        if (screen) {
            screen.classList.remove("active");
        }

    });

    if (screens[screenName]) {
        screens[screenName].classList.add("active");
    }

}


function goHome() {

    stopTyping();

    showScreen("home");

}


function startGame() {

    gameState = {

        chapter: 0,
        scene: 0,
        line: 0,

        branch: null,

        stats: {
            hope: 50,
            nostalgia: 50,
            selfEsteem: 50
        },

        history: [],
        memories: [],

        finished: false

    };

    showScreen("story");

    renderScene();

}


function continueGame() {

    const saved = localStorage.getItem(CONFIG.saveKey);

    if (!saved) {

        alert("Todavía no tienes una partida guardada.");

        return;

    }

    try {

        gameState = JSON.parse(saved);

        showScreen("story");

        renderScene();

    } catch (error) {

        alert("No se pudo cargar la partida.");

        console.error(error);

    }

}


/* =====================================================
   6. SISTEMA DE CAPÍTULOS Y ESCENAS
===================================================== */

function getCurrentScene() {

    const chapter = chapters[gameState.chapter];

    if (!chapter) return null;

    return chapter.scenes[gameState.scene] || null;

}


function renderScene() {

    stopTyping();

    currentScene = getCurrentScene();

    if (!currentScene) {

        finishGame();

        return;

    }

    const chapter = chapters[gameState.chapter];

    elements.chapterNumber.textContent = chapter.number;

    elements.chapterTitle.textContent = chapter.title;

    elements.speaker.textContent = currentScene.speaker || "NARRADOR";

    elements.location.textContent =
        currentScene.location || "Un recuerdo";

    elements.dialogue.textContent = "";

    elements.choices.innerHTML = "";

    elements.choices.style.display = "none";

    elements.nextButton.style.display = "inline-block";

    updateStats();

    playTyping(currentScene.text);

}


/* =====================================================
   7. EFECTO DE ESCRITURA
===================================================== */

function playTyping(text) {

    currentText = text;

    typing = true;

    let position = 0;

    const speed =
        CONFIG.typingSpeed[settings.typingSpeed] || 35;

    elements.dialogue.textContent = "";

    stopTyping();

    typing = true;

    typingInterval = setInterval(() => {

        elements.dialogue.textContent += text[position];

        position++;

        if (position >= text.length) {

            stopTyping();

        }

    }, speed);

}


function stopTyping() {

    if (typingInterval) {

        clearInterval(typingInterval);

        typingInterval = null;

    }

    typing = false;

}


function finishTyping() {

    stopTyping();

    elements.dialogue.textContent = currentText;

}


/* =====================================================
   8. AVANZAR DIÁLOGOS
===================================================== */

function nextDialogue() {

    if (typing) {

        finishTyping();

        return;

    }

    if (!currentScene) return;

    addToHistory(
        currentScene.speaker,
        currentScene.text
    );

    if (currentScene.choices) {

        showChoices(currentScene.choices);

        return;

    }

    gameState.scene++;

    const chapter = chapters[gameState.chapter];

    if (gameState.scene >= chapter.scenes.length) {

        gameState.chapter++;

        gameState.scene = 0;

    }

    if (gameState.chapter >= chapters.length) {

        finishGame();

        return;

    }

    renderScene();

}


/* =====================================================
   9. SISTEMA DE DECISIONES
===================================================== */

function showChoices(choices) {

    elements.nextButton.style.display = "none";

    elements.choices.style.display = "grid";

    elements.choices.innerHTML = "";

    currentChoices = choices;

    choices.forEach(choice => {

        const button = document.createElement("button");

        button.className = "choice-button";

        button.textContent = choice.text;

        button.addEventListener("click", () => {

            chooseAction(choice.action);

        });

        elements.choices.appendChild(button);

    });

}


/* =====================================================
   10. CONSECUENCIAS DE DECISIONES
===================================================== */

function chooseAction(action) {

    gameState.branch = action;

    elements.choices.innerHTML = "";

    elements.choices.style.display = "none";

    elements.nextButton.style.display = "inline-block";


    switch (action) {

        case "natural":

            gameState.stats.hope += 6;

            gameState.stats.selfEsteem += 8;

            replaceLastChapter([

                {
                    speaker: "ISAAC",

                    text:
                    "Jajaja, me alegra saber de ti. ¿Qué has hecho últimamente?",

                    next: true
                },

                {
                    speaker: "NARRADOR",

                    text:
                    "Isaac decidió conversar sin apresurar las cosas. Quería conocer cómo estaba Gabriela en el presente.",

                    next: true
                },

                {
                    speaker: "NARRADOR",

                    text:
                    "La conversación continuó con tranquilidad. Por ahora, no necesitaba convertir cada mensaje en una promesa.",

                    choices: secondChoices()
                }

            ]);

            break;


        case "invite":

            gameState.stats.hope += 20;

            gameState.stats.selfEsteem += 12;

            replaceLastChapter([

                {
                    speaker: "ISAAC",

                    text:
                    "Oye, una pregunta jajaja. ¿Te gustaría que algún día volviéramos a salir? Me gustaría verte otra vez 😊",

                    next: true
                },

                {
                    speaker: "NARRADOR",

                    text:
                    "Isaac envió el mensaje. Después dejó el teléfono sobre la cama, aunque no pudo evitar revisarlo unos segundos después.",

                    next: true
                },

                {
                    speaker: "GABRIELA",

                    text:
                    "Jajaja podría ser, hace bastante no nos vemos. Tendríamos que ponernos de acuerdo algún día.",

                    next: true
                },

                {
                    speaker: "NARRADOR",

                    text:
                    "No era una fecha confirmada, pero tampoco un rechazo. Isaac sintió que una puerta se había abierto apenas un poco.",

                    choices: [

                        {
                            text: "Proponer este fin de semana",
                            action: "date"
                        },

                        {
                            text: "Decir que extrañaba compartir con ella",
                            action: "miss"
                        },

                        {
                            text: "Dejar que ella avise cuando pueda",
                            action: "natural"
                        },

                        {
                            text: "Tomarlo con calma",
                            action: "calm"
                        }

                    ]
                }

            ]);

            break;


        case "miss":

            gameState.stats.hope += 12;

            gameState.stats.nostalgia += 18;

            gameState.stats.selfEsteem -= 5;

            replaceLastChapter([

                {
                    speaker: "ISAAC",

                    text:
                    "La verdad sí me gustaría verte. Extrañaba compartir contigo.",

                    next: true
                },

                {
                    speaker: "NARRADOR",

                    text:
                    "Isaac decidió expresar una parte de lo que sentía. No sabía cómo lo recibiría Gabriela, pero al menos había sido sincero.",

                    choices: secondChoices()
                }

            ]);

            break;


        case "calm":

            gameState.stats.selfEsteem += 15;

            gameState.stats.hope -= 4;

            replaceLastChapter([

                {
                    speaker: "ISAAC",

                    text:
                    "Jajaja estaría bonito. Vamos viendo cómo se dan las cosas.",

                    next: true
                },

                {
                    speaker: "NARRADOR",

                    text:
                    "Isaac decidió disfrutar aquel pequeño momento sin construir toda una historia alrededor de un mensaje.",

                    next: true
                },

                {
                    speaker: "NARRADOR",

                    text:
                    "A veces tener esperanza también significa aprender a cuidar el propio corazón.",

                    choices: secondChoices()
                }

            ]);

            break;


        case "date":

            gameState.stats.hope += 10;

            replaceLastChapter([

                {
                    speaker: "ISAAC",

                    text:
                    "¿Qué te parece este fin de semana? Podríamos ir a tomar algo.",

                    next: true
                },

                {
                    speaker: "NARRADOR",

                    text:
                    "Isaac decidió proponer algo concreto. Ahora quedaba por saber si ambos encontrarían un momento para verse.",

                    choices: secondChoices()
                }

            ]);

            break;

    }

    normalizeStats();

    updateStats();

    gameState.scene = 0;

    renderScene();

}


function replaceLastChapter(scenes) {

    chapters[9] = {

        title: "Una conversación diferente",

        number: "CAPÍTULO 10",

        scenes: scenes

    };

}


function secondChoices() {

    return [

        {
            text: "Seguir conversando con naturalidad",
            action: "natural"
        },

        {
            text: "Ser sincero con sus sentimientos",
            action: "miss"
        },

        {
            text: "Mantener la calma",
            action: "calm"
        }

    ];

}


/* =====================================================
   11. ESTADÍSTICAS EMOCIONALES
===================================================== */

function normalizeStats() {

    Object.keys(gameState.stats).forEach(key => {

        gameState.stats[key] = Math.max(
            0,
            Math.min(100, gameState.stats[key])
        );

    });

}


function updateStats() {

    const stats = gameState.stats;

    elements.hopeBar.style.width = stats.hope + "%";

    elements.nostalgiaBar.style.width =
        stats.nostalgia + "%";

    elements.selfEsteemBar.style.width =
        stats.selfEsteem + "%";


    elements.hopeValue.textContent = stats.hope;

    elements.nostalgiaValue.textContent =
        stats.nostalgia;

    elements.selfEsteemValue.textContent =
        stats.selfEsteem;

}


/* =====================================================
   12. HISTORIAL DE CONVERSACIONES
===================================================== */

function addToHistory(speaker, text) {

    gameState.history.push({
        speaker,
        text
    });

}


function openHistory() {

    elements.historyContent.innerHTML = "";

    gameState.history.forEach(message => {

        const item = document.createElement("div");

        item.className = "history-message";

        const name = document.createElement("strong");

        name.textContent = message.speaker;

        const content = document.createElement("p");

        content.textContent = message.text;

        item.appendChild(name);

        item.appendChild(content);

        elements.historyContent.appendChild(item);

    });

    elements.historyModal.classList.remove("hidden");

}


function closeHistory() {

    elements.historyModal.classList.add("hidden");

}


/* =====================================================
   13. SISTEMA DE GUARDADO
===================================================== */

function saveGame() {

    try {

        localStorage.setItem(
            CONFIG.saveKey,
            JSON.stringify(gameState)
        );

        elements.saveStatus.textContent =
            "Partida guardada ✓";

    } catch (error) {

        alert("No fue posible guardar la partida.");

        console.error(error);

    }

}


function autoSave() {

    try {

        localStorage.setItem(
            CONFIG.saveKey,
            JSON.stringify(gameState)
        );

    } catch (error) {

        console.error("Error en guardado automático", error);

    }

}


/* =====================================================
   14. SISTEMA DE FINALES
===================================================== */

function finishGame() {

    stopTyping();

    gameState.finished = true;

    let title = "";

    let description = "";


    if (gameState.stats.selfEsteem >= 85) {

        title = "Elegirse a uno mismo";

        description =
        "Isaac comprende que su historia no depende de una respuesta. Conserva los recuerdos, pero decide seguir adelante sin dejar de valorarse.";

    }

    else if (gameState.stats.hope >= 85) {

        title = "Una segunda oportunidad";

        description =
        "La posibilidad de reencontrarse permanece abierta. Isaac y Gabriela todavía tienen mucho que descubrir sobre lo que sienten.";

    }

    else {

        title = "Lo que pudo haber sido";

        description =
        "Algunas historias no terminan como imaginamos. Isaac aprende a guardar lo bonito sin quedarse esperando para siempre.";

    }


    elements.endingTitle.textContent = title;

    elements.endingDescription.textContent = description;

    showScreen("ending");

    autoSave();

}


/* =====================================================
   15. ÁLBUM DE RECUERDOS
===================================================== */

function openMemories() {

    showScreen("memories");

}


function closeMemories() {

    showScreen("home");

}


/* =====================================================
   16. CONFIGURACIÓN
===================================================== */

function loadSettings() {

    const saved = localStorage.getItem(CONFIG.settingsKey);

    if (saved) {

        try {

            settings = {
                ...settings,
                ...JSON.parse(saved)
            };

        } catch (error) {

            console.error("No se pudieron cargar los ajustes.");

        }

    }

    applySettings();

}


function applySettings() {

    elements.music.volume =
        settings.musicVolume / 100;

    elements.sound.volume =
        settings.effectsVolume / 100;

    elements.musicVolume.value =
        settings.musicVolume;

    elements.effectsVolume.value =
        settings.effectsVolume;

    elements.typingSpeed.value =
        settings.typingSpeed;

}


function saveSettings() {

    localStorage.setItem(
        CONFIG.settingsKey,
        JSON.stringify(settings)
    );

    applySettings();

}


/* =====================================================
   17. AUDIO Y EFECTOS
===================================================== */

function playMusic() {

    elements.music.volume =
        settings.musicVolume / 100;

    elements.music.play().catch(() => {

        console.log(
            "La música comenzará cuando el usuario interactúe."
        );

    });

}


function playSound() {

    elements.sound.volume =
        settings.effectsVolume / 100;

    elements.sound.currentTime = 0;

    elements.sound.play().catch(() => {});

}


/* =====================================================
   18. EVENTOS DE BOTONES
===================================================== */

function setupEvents() {

    document.getElementById("newGameBtn")
        .addEventListener("click", () => {

            playSound();

            startGame();

            playMusic();

        });


    document.getElementById("continueBtn")
        .addEventListener("click", () => {

            playSound();

            continueGame();

            playMusic();

        });


    document.getElementById("memoriesBtn")
        .addEventListener("click", openMemories);


    document.getElementById("settingsBtn")
        .addEventListener("click", () => {

            showScreen("settings");

        });


    elements.nextButton.addEventListener(
        "click",
        nextDialogue
    );


    document.getElementById("saveGameBtn")
        .addEventListener("click", saveGame);


    document.getElementById("mainMenuBtn")
        .addEventListener("click", goHome);


    document.getElementById("historyBtn")
        .addEventListener("click", openHistory);


    document.getElementById("closeHistoryBtn")
        .addEventListener("click", closeHistory);


    document.getElementById("backFromMemoriesBtn")
        .addEventListener("click", closeMemories);


    document.getElementById("backFromSettingsBtn")
        .addEventListener("click", goHome);


    document.getElementById("restartBtn")
        .addEventListener("click", startGame);


    elements.musicVolume.addEventListener(
        "input",
        event => {

            settings.musicVolume =
                Number(event.target.value);

            saveSettings();

        }
    );


    elements.effectsVolume.addEventListener(
        "input",
        event => {

            settings.effectsVolume =
                Number(event.target.value);

            saveSettings();

        }
    );


    elements.typingSpeed.addEventListener(
        "change",
        event => {

            settings.typingSpeed =
                event.target.value;

            saveSettings();

        }
    );

}


/* =====================================================
   19. GUARDADO AUTOMÁTICO
===================================================== */

setInterval(() => {

    if (
        screens.story &&
        screens.story.classList.contains("active") &&
        !gameState.finished
    ) {

        autoSave();

    }

}, 15000);


/* =====================================================
   20. INICIALIZACIÓN
===================================================== */

function initializeGame() {

    loadSettings();

    setupEvents();

    updateStats();

    showScreen("home");

    console.log(
        "ISAAC & GABRIELA: videojuego inicializado."
    );

}


document.addEventListener(
    "DOMContentLoaded",
    initializeGame
);
