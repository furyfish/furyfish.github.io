// ============================================================================
// 🌐 MULTI-LANGUAGE TRANSLATION TABLES
// ============================================================================
const translations = {
    en: {
        // Navigation
        navGames: "Games",
        navAbout: "About",
        navContact: "Contact",
        navPrivacy: "Privacy",

        // Hero
        heroBadge: "✨ Indie Game Studio",
        heroTitlePre: "We Craft",
        heroTitlePost: "Cozy Little Worlds",
        heroTagline: "Small studio, big dreams. We make gentle, fun little games that bring a smile to your face — with hand-drawn art and soothing melodies.",
        heroCtaGames: "🎮 Our Games",
        heroCtaContact: "💌 Say Hello",

        // Games
        gamesSub: "🌟 OUR GAMES & APPS",
        gamesTitle: "Made with Love",
        gamesDesc: "Every game is a tiny world we poured our heart into. Free to play, fun to explore.",

        // About
        aboutSub: "🏡 WHO WE ARE",
        aboutTitle: "About Furyfish",
        aboutText1: "We're a tiny indie studio that believes games should feel like a warm cup of tea on a rainy afternoon. Our games are crafted with hand-drawn art, gentle melodies, and a whole lot of love.",
        aboutText2: "From playful cats that mimic your expressions to doodle kitchens where your drawings come alive — we make games that bring joy to everyday moments.",
        statGamesLabel: "Games & Apps on App Store",
        statStyleLabel: "Hand-drawn Art",
        statFreeLabel: "Free to Play",

        // Contact
        contactTitle: "Let's Be Friends!",
        contactDesc: "Have a game idea? Want to collaborate? Or just want to say hi? We'd love to hear from you!",
        contactCta: "📧 furyfish.studio@gmail.com",

        // Footer
        footerText: "© 2026 Furyfish Studio · Made with 💚 and lots of ☕",

        // Buttons
        downloadBtn: "App Store",
    },
    de: {
        navGames: "Spiele",
        navAbout: "Über uns",
        navContact: "Kontakt",
        navPrivacy: "Datenschutz",

        heroBadge: "✨ Indie-Spielestudio",
        heroTitlePre: "Wir erschaffen",
        heroTitlePost: "Gemütliche kleine Welten",
        heroTagline: "Kleines Studio, große Träume. Wir machen liebevolle, fröhliche Spiele, die ein Lächeln ins Gesicht zaubern — mit handgezeichneter Kunst und sanften Melodien.",
        heroCtaGames: "🎮 Unsere Spiele",
        heroCtaContact: "💌 Sag Hallo",

        gamesSub: "🌟 UNSERE SPIELE & APPS",
        gamesTitle: "Mit Liebe gemacht",
        gamesDesc: "Jedes Spiel ist eine kleine Welt, in die wir unser ganzes Herz gesteckt haben. Kostenlos spielbar, Spaß garantiert.",

        aboutSub: "🏡 WER WIR SIND",
        aboutTitle: "Über Furyfish",
        aboutText1: "Wir sind ein winziges Indie-Studio, das glaubt, Spiele sollten sich anfühlen wie eine warme Tasse Tee an einem regnerischen Nachmittag. Unsere Spiele werden mit handgezeichneter Kunst, sanften Melodien und ganz viel Liebe gemacht.",
        aboutText2: "Von verspielten Katzen, die deine Mimik nachahmen, bis hin zu Doodle-Küchen, in denen deine Zeichnungen lebendig werden — wir machen Spiele, die Freude in den Alltag bringen.",
        statGamesLabel: "Spiele & Apps im App Store",
        statStyleLabel: "Handgezeichnete Kunst",
        statFreeLabel: "Kostenlos spielbar",

        contactTitle: "Lass uns Freunde sein!",
        contactDesc: "Hast du eine Spielidee? Möchtest du zusammenarbeiten? Oder einfach nur Hallo sagen? Wir freuen uns von dir zu hören!",
        contactCta: "📧 furyfish.studio@gmail.com",

        footerText: "© 2026 Furyfish Studio · Mit 💚 und viel ☕ gemacht",

        downloadBtn: "App Store",
    },
    vi: {
        navGames: "Trò Chơi",
        navAbout: "Về Studio",
        navContact: "Liên Hệ",
        navPrivacy: "Quyền Riêng Tư",

        heroBadge: "✨ Studio Game Indie",
        heroTitlePre: "Chúng Tôi Tạo Nên",
        heroTitlePost: "Những Thế Giới Nhỏ Xinh",
        heroTagline: "Studio nhỏ, ước mơ lớn. Chúng tôi làm ra những tựa game nhẹ nhàng, vui vẻ với tranh vẽ tay và âm nhạc du dương — mang nụ cười đến cho bạn mỗi ngày.",
        heroCtaGames: "🎮 Game Của Chúng Tôi",
        heroCtaContact: "💌 Xin Chào",

        gamesSub: "🌟 GAME & APP CỦA CHÚNG TÔI",
        gamesTitle: "Làm Bằng Cả Trái Tim",
        gamesDesc: "Mỗi trò chơi là một thế giới nhỏ mà chúng tôi đổ hết tâm huyết vào. Miễn phí, vui vẻ.",

        aboutSub: "🏡 VỀ CHÚNG TÔI",
        aboutTitle: "Về Furyfish",
        aboutText1: "Chúng tôi là một studio indie bé nhỏ tin rằng game nên mang cảm giác ấm áp như một tách trà nóng vào buổi chiều mưa. Game của chúng tôi được tạo ra bằng tranh vẽ tay, giai điệu nhẹ nhàng và thật nhiều tình yêu.",
        aboutText2: "Từ những chú mèo bắt chước biểu cảm của bạn đến những căn bếp vẽ nguệch ngoạc nơi tranh vẽ trở nên sống động — chúng tôi làm game để mang niềm vui đến những khoảnh khắc bình thường nhất.",
        statGamesLabel: "Game & App trên App Store",
        statStyleLabel: "Tranh Vẽ Tay",
        statFreeLabel: "Miễn Phí",

        contactTitle: "Kết Bạn Nào!",
        contactDesc: "Bạn có ý tưởng game? Muốn hợp tác? Hay chỉ muốn chào hỏi? Chúng tôi rất vui được lắng nghe!",
        contactCta: "📧 furyfish.studio@gmail.com",

        footerText: "© 2026 Furyfish Studio · Làm bằng 💚 và thật nhiều ☕",

        downloadBtn: "App Store",
    }
};

// ============================================================================
// 📂 DETAILED GAME DATA FOR MODALS
// ============================================================================
const projectDetails = {
    "6773718699": {
        en: {
            title: "Doodle Chef",
            subtitle: "AI-Powered Drawing Kitchen",
            desc: "Doodle Chef is a creative cooking game where your hand-drawn doodles become the ingredients! Draw anything you can imagine and watch as AI recognizes your art and cooks up delicious virtual dishes. Perfect for all ages — unleash your inner chef and artist at the same time.",
            features: [
                "Draw ingredients with your finger and watch AI bring them to life",
                "Dozens of recipes to discover by combining different doodles",
                "Cozy hand-drawn art style with warm color palette",
                "Family-friendly fun — perfect for kids and adults alike"
            ],
            techs: ["Unity", "AI Drawing Recognition", "iOS", "iPad"],
            image: "assets/doodle_chef.png",
            links: [{ text: "App Store ↗", url: "https://apps.apple.com/vn/app/doodle-chef/id6773718699", type: "primary" }]
        },
        de: {
            title: "Doodle Chef",
            subtitle: "KI-gestützte Zeichenküche",
            desc: "Doodle Chef ist ein kreatives Kochspiel, bei dem deine handgezeichneten Kritzeleien zu Zutaten werden! Zeichne alles, was du dir vorstellen kannst, und beobachte, wie die KI deine Kunst erkennt und köstliche virtuelle Gerichte zaubert.",
            features: [
                "Zeichne Zutaten mit dem Finger und sieh, wie KI sie zum Leben erweckt",
                "Dutzende Rezepte durch Kombination verschiedener Kritzeleien entdecken",
                "Gemütlicher handgezeichneter Kunststil mit warmer Farbpalette",
                "Familienfreundlicher Spaß — perfekt für Kinder und Erwachsene"
            ],
            techs: ["Unity", "KI-Zeichenerkennung", "iOS", "iPad"],
            image: "assets/doodle_chef.png",
            links: [{ text: "App Store ↗", url: "https://apps.apple.com/vn/app/doodle-chef/id6773718699", type: "primary" }]
        },
        vi: {
            title: "Doodle Chef",
            subtitle: "Bếp Vẽ Thông Minh AI",
            desc: "Doodle Chef là trò chơi nấu ăn sáng tạo nơi những bức vẽ tay của bạn trở thành nguyên liệu! Vẽ bất cứ thứ gì bạn tưởng tượng và xem AI nhận diện tác phẩm của bạn rồi nấu nên những món ăn ảo thơm ngon. Phù hợp cho mọi lứa tuổi.",
            features: [
                "Vẽ nguyên liệu bằng ngón tay và xem AI biến chúng thành hiện thực",
                "Hàng chục công thức để khám phá bằng cách kết hợp các bức vẽ khác nhau",
                "Phong cách vẽ tay ấm áp, dễ thương",
                "Vui nhộn cho cả gia đình — phù hợp cho trẻ em và người lớn"
            ],
            techs: ["Unity", "Nhận dạng AI", "iOS", "iPad"],
            image: "assets/doodle_chef.png",
            links: [{ text: "App Store ↗", url: "https://apps.apple.com/vn/app/doodle-chef/id6773718699", type: "primary" }]
        }
    },
    "6758212034": {
        en: {
            title: "Ant Smash: Bug Smasher",
            subtitle: "Fast-Paced Tapping Fun",
            desc: "Ant Smash is an addictive action-arcade game featuring high-frequency tap inputs, custom physics, and colorful animations. Tap to smash oncoming bugs before they cross the line! Simple to learn, hard to master.",
            features: [
                "Ultra-responsive multi-touch input",
                "Smooth 60FPS on all devices",
                "Dynamic difficulty that grows with you",
                "Game Center leaderboards and achievements"
            ],
            techs: ["Unity", "C#", "iOS", "Game Center"],
            image: "assets/ant_smash.png",
            links: [{ text: "App Store ↗", url: "https://apps.apple.com/vn/app/ant-smash-bug-smasher/id6758212034", type: "primary" }]
        },
        de: {
            title: "Ant Smash: Bug Smasher",
            subtitle: "Schnelles Tipp-Vergnügen",
            desc: "Ant Smash ist ein packendes Action-Arcade-Spiel mit schnellen Klick-Eingaben, eigener Physik und bunten Animationen. Tippe, um die anstürmenden Insekten zu zerquetschen! Einfach zu lernen, schwer zu meistern.",
            features: [
                "Superschnelle Multi-Touch-Eingabe",
                "Flüssige 60 FPS auf allen Geräten",
                "Dynamischer Schwierigkeitsgrad, der mit dir wächst",
                "Game Center-Bestenlisten und Erfolge"
            ],
            techs: ["Unity", "C#", "iOS", "Game Center"],
            image: "assets/ant_smash.png",
            links: [{ text: "App Store ↗", url: "https://apps.apple.com/vn/app/ant-smash-bug-smasher/id6758212034", type: "primary" }]
        },
        vi: {
            title: "Ant Smash: Đập Kiến",
            subtitle: "Trò Chơi Phản Xạ Vui Nhộn",
            desc: "Ant Smash là game arcade vui nhộn đòi hỏi phản xạ nhanh nhạy! Chạm để đập các loại côn trùng đang di chuyển trên màn hình. Dễ chơi, khó thắng!",
            features: [
                "Phản hồi đa chạm siêu nhanh",
                "Mượt mà 60 FPS trên mọi thiết bị",
                "Độ khó tự động tăng theo trình độ",
                "Bảng xếp hạng Game Center toàn cầu"
            ],
            techs: ["Unity", "C#", "iOS", "Game Center"],
            image: "assets/ant_smash.png",
            links: [{ text: "App Store ↗", url: "https://apps.apple.com/vn/app/ant-smash-bug-smasher/id6758212034", type: "primary" }]
        }
    },
    "6758240079": {
        en: {
            title: "Emo Kat",
            subtitle: "Your Virtual Cat Friend",
            desc: "Emo Kat is an innovative pet simulation where you communicate with a virtual cat using your own facial expressions! The cat mirrors your smiles, winks, and head movements in real-time using your device's camera. A gentle, healing experience for all ages.",
            features: [
                "Real-time face tracking with Apple TrueDepth camera",
                "100% local processing — your data never leaves your device",
                "Safe for children — COPPA compliant design",
                "Soothing piano background music to heal your soul"
            ],
            techs: ["Unity 3D", "ARKit", "TrueDepth", "iOS"],
            image: "assets/emo_kat.png",
            links: [{ text: "App Store ↗", url: "https://apps.apple.com/vn/app/emo-kat/id6758240079", type: "primary" }]
        },
        de: {
            title: "Emo Kat",
            subtitle: "Dein virtueller Katzenfreund",
            desc: "Emo Kat ist ein innovatives Haustier-Simulationsspiel, bei dem du über deine eigenen Gesichtsausdrücke mit einer virtuellen Katze kommunizierst! Die Katze spiegelt dein Lächeln, Blinzeln und deine Kopfbewegungen in Echtzeit.",
            features: [
                "Echtzeit-Gesichtsverfolgung mit Apple TrueDepth-Kamera",
                "100% lokale Verarbeitung — deine Daten bleiben auf dem Gerät",
                "Kindersicher — COPPA-konformes Design",
                "Beruhigende Klaviermusik zur Entspannung"
            ],
            techs: ["Unity 3D", "ARKit", "TrueDepth", "iOS"],
            image: "assets/emo_kat.png",
            links: [{ text: "App Store ↗", url: "https://apps.apple.com/vn/app/emo-kat/id6758240079", type: "primary" }]
        },
        vi: {
            title: "Mèo Ảo Emo Kat",
            subtitle: "Người Bạn Mèo Ảo Của Bạn",
            desc: "Emo Kat là game mô phỏng thú cưng sáng tạo, cho phép bạn giao tiếp với chú mèo ảo bằng chính biểu cảm khuôn mặt! Chú mèo sẽ bắt chước nụ cười, nháy mắt và cử động đầu của bạn theo thời gian thực.",
            features: [
                "Nhận diện khuôn mặt thời gian thực qua camera TrueDepth",
                "Xử lý 100% trên thiết bị — dữ liệu không bao giờ rời máy",
                "An toàn cho trẻ em — tuân thủ COPPA",
                "Nhạc piano nhẹ nhàng xoa dịu tâm hồn"
            ],
            techs: ["Unity 3D", "ARKit", "TrueDepth", "iOS"],
            image: "assets/emo_kat.png",
            links: [{ text: "App Store ↗", url: "https://apps.apple.com/vn/app/emo-kat/id6758240079", type: "primary" }]
        }
    },
    "6842925344": {
        en: {
            title: "Toy-Box Royale",
            subtitle: "Toy-Box Battle Royale 100",
            desc: "Welcome to the toy box, where 100 fighters drop in and only one becomes the Toy Champion! Toy-Box Royale is a fast, bite-sized battle royale built for your phone: quick matches, simple controls and a fresh fight for the crown every round.",
            features: [
                "Join a live match with up to 100 players, or play 1 vs 99 bots",
                "Loot the Toy Blaster, Shotgun, Dart Sniper and Toy Mortar, or go in with your fists",
                "Chase hot-air balloon airdrops and stay inside the shrinking safe zone",
                "Pick from 8 toy skins, climb the Trophy Road and complete daily quests"
            ],
            techs: ["Godot", "Game Center", "iOS", "iPad"],
            image: "assets/toy_box_royale.jpg",
            links: [{ text: "App Store ↗", url: "https://apps.apple.com/vn/app/toy-box-royale/id6842925344", type: "primary" }]
        },
        de: {
            title: "Toy-Box Royale",
            subtitle: "Battle Royale mit 100 Spielzeugkämpfern",
            desc: "Willkommen in der Spielzeugkiste, in der 100 Kämpfer antreten und nur einer Toy Champion wird! Toy-Box Royale ist ein schnelles Battle Royale fürs Handy: kurze Runden, einfache Steuerung und jedes Mal ein neuer Kampf um die Krone.",
            features: [
                "Live-Matches mit bis zu 100 Spielern oder 1 gegen 99 Bots",
                "Finde Toy Blaster, Shotgun, Dart Sniper und Toy Mortar oder kämpfe mit den Fäusten",
                "Jage Heißluftballon-Airdrops und bleib in der schrumpfenden Sicherheitszone",
                "Wähle aus 8 Spielzeug-Skins, erklimme die Trophy Road und erfülle tägliche Quests"
            ],
            techs: ["Godot", "Game Center", "iOS", "iPad"],
            image: "assets/toy_box_royale.jpg",
            links: [{ text: "App Store ↗", url: "https://apps.apple.com/vn/app/toy-box-royale/id6842925344", type: "primary" }]
        },
        vi: {
            title: "Toy-Box Royale",
            subtitle: "Sinh Tồn 100 Chiến Binh Đồ Chơi",
            desc: "Chào mừng đến với thùng đồ chơi, nơi 100 chiến binh đổ bộ và chỉ một người trở thành Toy Champion! Toy-Box Royale là game battle royale nhanh gọn dành cho điện thoại: trận đấu ngắn, điều khiển đơn giản, mỗi ván là một cuộc tranh vương miện mới.",
            features: [
                "Vào trận trực tuyến tối đa 100 người chơi, hoặc đấu 1 chọi 99 bot",
                "Nhặt Toy Blaster, Shotgun, Dart Sniper, Toy Mortar, hoặc đánh tay không",
                "Săn thùng tiếp tế từ khinh khí cầu và ở trong vòng an toàn đang thu hẹp",
                "Chọn 1 trong 8 skin đồ chơi, leo Trophy Road và làm nhiệm vụ hằng ngày"
            ],
            techs: ["Godot", "Game Center", "iOS", "iPad"],
            image: "assets/toy_box_royale.jpg",
            links: [{ text: "App Store ↗", url: "https://apps.apple.com/vn/app/toy-box-royale/id6842925344", type: "primary" }]
        }
    },
    "6763868677": {
        en: {
            title: "Mein Pass: German Citizenship",
            subtitle: "Leben in Deutschland Test",
            desc: "Mein Pass prepares you for the German naturalization test \"Leben in Deutschland\", with all exam questions free. It is an independent study app and is not affiliated with BAMF or any government authority.",
            features: [
                "All 310 exam questions: 300 general plus 10 for your federal state",
                "Questions and detailed explanations in German, Vietnamese and English",
                "Exam simulation with 33 questions, just like the real test",
                "Learn offline, with no account or sign-in required"
            ],
            techs: ["SwiftUI", "Offline", "iOS", "iPad"],
            image: "assets/mein_pass.jpg",
            links: [{ text: "App Store ↗", url: "https://apps.apple.com/vn/app/mein-pass-german-citizenship/id6763868677", type: "primary" }]
        },
        de: {
            title: "Mein Pass: Einbürgerungstest",
            subtitle: "Leben in Deutschland Test",
            desc: "Mein Pass bereitet dich auf den Einbürgerungstest „Leben in Deutschland“ vor, mit allen Prüfungsfragen kostenlos. Mein Pass ist eine unabhängige Lern-App und nicht mit dem BAMF oder einer Behörde verbunden.",
            features: [
                "Alle 310 Prüfungsfragen: 300 allgemeine plus 10 für dein Bundesland",
                "Fragen und ausführliche Erklärungen auf Deutsch, Vietnamesisch und Englisch",
                "Prüfungssimulation mit 33 Fragen wie im echten Test",
                "Offline lernen ohne Registrierung oder Anmeldung"
            ],
            techs: ["SwiftUI", "Offline", "iOS", "iPad"],
            image: "assets/mein_pass.jpg",
            links: [{ text: "App Store ↗", url: "https://apps.apple.com/vn/app/mein-pass-german-citizenship/id6763868677", type: "primary" }]
        },
        vi: {
            title: "Mein Pass: Thi Quốc Tịch Đức",
            subtitle: "Luyện Thi Leben in Deutschland",
            desc: "Mein Pass giúp bạn ôn thi nhập quốc tịch Đức \"Leben in Deutschland\" với toàn bộ câu hỏi miễn phí. Đây là ứng dụng học tập độc lập, không liên kết với BAMF hay bất kỳ cơ quan nhà nước nào.",
            features: [
                "Đủ 310 câu hỏi thi: 300 câu chung và 10 câu theo bang của bạn",
                "Câu hỏi và giải thích chi tiết bằng tiếng Đức, Việt và Anh",
                "Thi thử 33 câu như bài thi thật",
                "Học offline, không cần tài khoản hay đăng nhập"
            ],
            techs: ["SwiftUI", "Offline", "iOS", "iPad"],
            image: "assets/mein_pass.jpg",
            links: [{ text: "App Store ↗", url: "https://apps.apple.com/vn/app/mein-pass-german-citizenship/id6763868677", type: "primary" }]
        }
    }
};

// State
let currentLang = 'en';
let activeTheme = 'light';  // Default to light (Ghibli meadow)
let loadedGamesCache = [];

// ============================================================================
// 🌓 THEME ENGINE
// ============================================================================
function initTheme() {
    const savedTheme = localStorage.getItem('furyfishTheme') || 'light';
    setTheme(savedTheme);

    const toggleBtn = document.getElementById('theme-toggle');
    if (toggleBtn) {
        toggleBtn.addEventListener('click', () => {
            setTheme(activeTheme === 'dark' ? 'light' : 'dark');
        });
    }
}

function setTheme(theme) {
    activeTheme = theme;
    localStorage.setItem('furyfishTheme', theme);
    document.documentElement.setAttribute('data-theme', theme);
}

// ============================================================================
// 🌍 MULTI-LANGUAGE SYSTEM
// ============================================================================
function initLanguage() {
    currentLang = localStorage.getItem('furyfishLang') || 'en';
    updateLanguageDOM(currentLang);

    document.querySelectorAll('.lang-btn').forEach(btn => {
        btn.addEventListener('click', () => {
            const lang = btn.dataset.lang;
            localStorage.setItem('furyfishLang', lang);
            updateLanguageDOM(lang);
            if (loadedGamesCache.length > 0) {
                renderGames(loadedGamesCache);
            }
        });
    });
}

function updateLanguageDOM(lang) {
    currentLang = lang;
    const t = translations[lang] || translations['en'];

    document.querySelectorAll('[data-i18n]').forEach(el => {
        const key = el.getAttribute('data-i18n');
        if (t && t[key]) {
            el.innerHTML = t[key];
        }
    });

    document.querySelectorAll('.lang-btn').forEach(btn => {
        btn.classList.toggle('active', btn.dataset.lang === lang);
    });
}

// ============================================================================
// 🍃 FLOATING PARTICLES
// ============================================================================
function initParticles() {
    const container = document.getElementById('particles');
    if (!container) return;

    const count = Math.min(Math.floor(window.innerWidth / 80), 15);
    
    for (let i = 0; i < count; i++) {
        const particle = document.createElement('div');
        particle.className = 'particle';
        particle.style.left = `${Math.random() * 100}%`;
        particle.style.top = `${60 + Math.random() * 40}%`;
        particle.style.width = `${3 + Math.random() * 5}px`;
        particle.style.height = particle.style.width;
        particle.style.background = `hsla(${30 + Math.random() * 20}, 70%, 80%, 0.5)`;
        particle.style.animationDuration = `${8 + Math.random() * 12}s`;
        particle.style.animationDelay = `${Math.random() * 10}s`;
        container.appendChild(particle);
    }
}

// ============================================================================
// 🎮 LOAD & RENDER GAMES
// ============================================================================
const fallbackGames = [
    {
        "id": "6773718699",
        "name": "Doodle Chef: Draw & Cook",
        "genres": ["Games", "Casual", "Puzzle", "Education"],
        "price": 0.0,
        "image": "https://is1-ssl.mzstatic.com/image/thumb/Purple211/v4/81/5a/9c/815a9cbc-c15e-6ed5-8afa-72c1a69cd7c7/AppIcon-0-0-1x_U007epad-0-1-85-220.png/512x512bb.jpg",
        "url": "https://apps.apple.com/vn/app/doodle-chef/id6773718699",
        "subtitle": "Draw food, the game cooks it"
    },
    {
        "id": "6758212034",
        "name": "Ant Smash: Bug Smasher",
        "genres": ["Games", "Action"],
        "price": 0.0,
        "image": "https://is1-ssl.mzstatic.com/image/thumb/Purple221/v4/43/2b/5a/432b5a54-57aa-b5f7-3540-e7b146bdd5c7/AppIcon-0-0-1x_U007epad-0-1-0-85-220.png/512x512bb.jpg",
        "url": "https://apps.apple.com/vn/app/ant-smash-bug-smasher/id6758212034",
        "subtitle": "Fun tapping game"
    },
    {
        "id": "6758240079",
        "name": "Emo Kat",
        "genres": ["Games", "Family", "Simulation"],
        "price": 0.0,
        "image": "https://is1-ssl.mzstatic.com/image/thumb/Purple221/v4/25/84/8a/25848a50-9cd1-f952-65d7-42bc911380c5/AppIcon-0-0-1x_U007epad-0-1-85-220.png/512x512bb.jpg",
        "url": "https://apps.apple.com/vn/app/emo-kat/id6758240079",
        "subtitle": "Smile, Talk & Play with Cat"
    },
    {
        "id": "6842925344",
        "name": "Toy-Box Royale",
        "genres": ["Games", "Action"],
        "price": 0.0,
        "image": "https://is1-ssl.mzstatic.com/image/thumb/Purple211/v4/1e/3a/15/1e3a15f8-4bc8-a7eb-2883-a3a27be7745d/AppIcon-0-0-1x_U007epad-0-11-0-85-220.png/512x512bb.jpg",
        "url": "https://apps.apple.com/vn/app/toy-box-royale/id6842925344",
        "subtitle": "Toy-Box Battle Royale 100"
    },
    {
        "id": "6763868677",
        "name": "Mein Pass: German Citizenship",
        "genres": ["Education", "Reference"],
        "price": 0.0,
        "image": "https://is1-ssl.mzstatic.com/image/thumb/Purple221/v4/f6/59/5a/f6595a66-232a-294d-855c-04224db0a737/AppIcon-0-0-1x_U007epad-0-1-85-220.png/512x512bb.jpg",
        "url": "https://apps.apple.com/vn/app/mein-pass-german-citizenship/id6763868677",
        "subtitle": "Leben in Deutschland Test"
    }
];

async function fetchAndRenderGames() {
    try {
        const response = await fetch('games.json');
        if (!response.ok) throw new Error('Network error');
        const games = await response.json();
        loadedGamesCache = games;
        renderGames(games);
    } catch (e) {
        console.warn('Using fallback games data:', e.message);
        loadedGamesCache = fallbackGames;
        renderGames(fallbackGames);
    }
}

function renderGames(games) {
    const grid = document.getElementById('games-grid');
    if (!grid) return;
    const t = translations[currentLang] || translations['en'];

    grid.innerHTML = '';
    // Null when a cached older index.html loads this script
    const statGames = document.getElementById('stat-games');
    if (statGames) statGames.textContent = games.length;

    games.forEach(game => {
        const gamePrice = game.price === 0 ? "Free" : `$${game.price}`;
        const genreTags = game.genres
            ? game.genres.slice(0, 3).map(g => `<span class="game-tag">${g}</span>`).join('')
            : '';

        const cardHTML = `
        <article class="game-card" data-project-id="${game.id}">
            <div class="game-card-media">
                <div class="game-icon-wrapper">
                    <img src="${game.image || ''}" alt="${game.name}" class="game-icon-img" loading="lazy">
                </div>
            </div>
            <div class="game-card-info">
                <div class="game-card-tags">${genreTags}</div>
                <h3 class="game-card-title">${game.name}</h3>
                <p class="game-card-subtitle">${game.subtitle || ''}</p>
                <div class="game-card-footer">
                    <span class="game-price">${gamePrice}</span>
                    <a href="${game.url}" target="_blank" rel="noopener noreferrer" class="game-store-btn" onclick="event.stopPropagation();">
                        ${t.downloadBtn} ↗
                    </a>
                </div>
            </div>
        </article>`;

        const wrapper = document.createElement('div');
        wrapper.innerHTML = cardHTML.trim();
        const cardEl = wrapper.firstElementChild;
        grid.appendChild(cardEl);
    });

    setupCardInteractions();
}

// ============================================================================
// 💫 CARD INTERACTIONS
// ============================================================================
function setupCardInteractions() {
    document.querySelectorAll('.game-card').forEach(card => {
        card.addEventListener('click', () => {
            const projectId = card.getAttribute('data-project-id');
            openProjectModal(projectId);
        });
    });
}

// ============================================================================
// 🗂️ MODAL CONTROLLER
// ============================================================================
function initModalController() {
    const modal = document.getElementById('project-modal');
    const closeBtn = document.getElementById('modal-close');
    
    if (closeBtn && modal) {
        closeBtn.addEventListener('click', closeProjectModal);
        
        modal.addEventListener('click', (e) => {
            if (e.target === modal) closeProjectModal();
        });

        window.addEventListener('keydown', (e) => {
            if (e.key === 'Escape' && modal.classList.contains('active')) {
                closeProjectModal();
            }
        });
    }
}

function openProjectModal(id) {
    const details = projectDetails[id];
    if (!details) return;

    const modal = document.getElementById('project-modal');
    const langDetails = details[currentLang] || details['en'];

    document.getElementById('modal-project-title').textContent = langDetails.title;
    document.getElementById('modal-desc').textContent = langDetails.desc;
    document.getElementById('modal-image').src = langDetails.image;
    
    document.getElementById('modal-tech').innerHTML = langDetails.techs.map(tech => 
        `<span class="modal-tech-badge">${tech}</span>`
    ).join('');

    document.getElementById('modal-features').innerHTML = langDetails.features.map(f => 
        `<li>${f}</li>`
    ).join('');

    document.getElementById('modal-links-container').innerHTML = langDetails.links.map(l => 
        `<a href="${l.url}" target="_blank" rel="noopener noreferrer" class="btn-primary" style="padding: 10px 20px; font-size:0.9rem;">${l.text}</a>`
    ).join('');

    modal.classList.add('active');
    document.body.style.overflow = 'hidden';
}

function closeProjectModal() {
    const modal = document.getElementById('project-modal');
    if (modal) {
        modal.classList.remove('active');
        document.body.style.overflow = '';
    }
}

// ============================================================================
// 🚀 INITIALIZATION
// ============================================================================
document.addEventListener('DOMContentLoaded', () => {
    initLanguage();
    initTheme();
    initParticles();
    fetchAndRenderGames();
    initModalController();
});
