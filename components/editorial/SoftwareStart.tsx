import Link from 'next/link'

type Texte = {
  label: string
  slogan: string
  titel: string
  lead: string
  alle: string
  ansehen: string
  beschreibungen: string[]
}

const SOFTWARE = [
  { name: 'Space Ride', href: '/space-ride' },
  { name: 'Allkreis', href: '/allkreis' },
  { name: 'Mittelspur', href: '/mittelspur' },
  { name: 'Taktwelle', href: '/taktwelle' },
  { name: 'Wahrer Preis', href: '/wahrer-preis' },
  { name: 'Energiemanager', href: '/energiemanager' },
  { name: 'Zehnfinger-Trainer', href: '/zehnfinger-trainer' },
  { name: 'POS', href: '/pos' },
  { name: 'Kronenhorn', href: '/kronenhorn' },
] as const

const TEXTE: Record<string, Texte> = {
  de: {
    label: 'Softwarelösungen',
    slogan: 'Wirtschaften auf Augenhöhe · Start in Freiburg, Ziel weltweit',
    titel: 'Unsere Software – klar, ehrlich, ohne Werbung',
    lead: 'Von hier geht es direkt zu Space Ride und allen anderen Softwarelösungen. Jede Lösung hat eine eigene Seite mit Stand, Zugang und nächsten Schritten.',
    alle: 'Alle Softwarelösungen',
    ansehen: 'Ansehen',
    beschreibungen: [
      'Computer und Android per Sprache bedienen – lokal mit whisper.cpp und Piper, mit klaren Leitplanken.',
      'Gemeinschaft, Bildung, Zeit und Entscheidungen in einer App. Einladungscode bleibt.',
      'Tagebuch für Stimmung, Körper, Schlaf, Ziele und Phasen mit eigener Symbolbibliothek.',
      'Rhythmus, Takt und Bewegung als Web- und Android-Lösung.',
      'Zeigt ehrlich, was ein Produkt wirklich kostet.',
      'Strom verstehen, Zeitfenster sehen und Kosten senken – nur Empfehlungen, keine Steuerung.',
      'Ein PC-Programm zum Zehnfinger-Schreiben lernen, keine App.',
      'Kasse für die Standbeine, bis Rollen und Zugriffsrechte geschlossen sind nur intern.',
      'Das Spiel mit Karte, Burg, Türmen, Reitern und Ingame-Bildern.',
    ],
  },
  en: {
    label: 'Software solutions',
    slogan: 'Doing business as equals · Starting in Freiburg, aiming worldwide',
    titel: 'Our software – one website for every branch',
    lead: 'Go directly from here to Space Ride and every other software solution. Each solution has its own page with its status, access and next steps.',
    alle: 'All software solutions',
    ansehen: 'View',
    beschreibungen: [
      'Control a computer and Android by voice, with guardrails, a voice catalogue and previews.',
      'Community, education, time and decisions in one app. The invitation code remains.',
      'A diary for mood, body, sleep, goals and phases with its own symbol library.',
      'Rhythm, timing and movement for web and Android.',
      'Shows honestly what a product really costs.',
      'Understand electricity, see time windows and reduce costs – recommendations only, no control.',
      'A PC program for learning touch typing, not an app.',
      'Checkout for the branches, internal only until roles and access rights are closed.',
      'The game with a map, castle, towers, riders and in-game images.',
    ],
  },
  es: {
    label: 'Soluciones de software',
    slogan: 'Economía en pie de igualdad · Inicio en Friburgo, meta mundial',
    titel: 'Nuestro software: una página para cada área',
    lead: 'Desde aquí puedes ir directamente a Space Ride y a todas las demás soluciones de software.',
    alle: 'Todas las soluciones de software',
    ansehen: 'Ver',
    beschreibungen: ['Controla el ordenador y Android por voz, con límites claros y catálogo de voces.', 'Comunidad, educación, tiempo y decisiones en una app. El código de invitación se mantiene.', 'Diario de ánimo, cuerpo, sueño, objetivos y fases con su propia biblioteca de símbolos.', 'Ritmo, compás y movimiento para web y Android.', 'Muestra con honestidad lo que realmente cuesta un producto.', 'Comprende la electricidad y reduce costes: solo recomendaciones, sin control.', 'Un programa de PC para aprender mecanografía, no una app.', 'Caja para las áreas, solo interna hasta cerrar roles y permisos.', 'El juego con mapa, castillo, torres, jinetes e imágenes del juego.'],
  },
  fr: {
    label: 'Solutions logicielles',
    slogan: 'Économie à hauteur d’yeux · Départ à Fribourg, horizon mondial',
    titel: 'Nos logiciels : une page pour chaque activité',
    lead: 'Accédez directement d’ici à Space Ride et à toutes les autres solutions logicielles.',
    alle: 'Toutes les solutions logicielles',
    ansehen: 'Voir',
    beschreibungen: ['Pilotez ordinateur et Android à la voix, avec garde-fous et catalogue de voix.', 'Communauté, éducation, temps et décisions dans une app. Le code d’invitation reste.', 'Journal de l’humeur, du corps, du sommeil, des objectifs et des phases, avec sa bibliothèque de symboles.', 'Rythme, tempo et mouvement pour le web et Android.', 'Montre honnêtement ce qu’un produit coûte vraiment.', 'Comprendre l’électricité et réduire les coûts : recommandations seulement, aucun pilotage.', 'Un programme PC pour apprendre la frappe à dix doigts, pas une app.', 'Caisse des activités, interne seulement jusqu’à la fermeture des rôles et accès.', 'Le jeu avec carte, château, tours, cavaliers et images du jeu.'],
  },
  pt: {
    label: 'Soluções de software',
    slogan: 'Economia em pé de igualdade · Começo em Freiburg, meta mundial',
    titel: 'O nosso software: uma página para cada área',
    lead: 'A partir daqui, vá diretamente para o Space Ride e todas as outras soluções de software.',
    alle: 'Todas as soluções de software',
    ansehen: 'Ver',
    beschreibungen: ['Controle computador e Android por voz, com limites claros e catálogo de vozes.', 'Comunidade, educação, tempo e decisões num app. O código de convite permanece.', 'Diário de humor, corpo, sono, objetivos e fases com biblioteca própria de símbolos.', 'Ritmo, compasso e movimento para web e Android.', 'Mostra honestamente quanto um produto realmente custa.', 'Entenda a eletricidade e reduza custos: apenas recomendações, sem controle.', 'Um programa de PC para aprender digitação, não um app.', 'Caixa das áreas, apenas interna até fechar papéis e acessos.', 'O jogo com mapa, castelo, torres, cavaleiros e imagens do jogo.'],
  },
  ru: {
    label: 'Программные решения',
    slogan: 'Экономика на равных · Старт в Freiburg, цель — весь мир',
    titel: 'Наше программное обеспечение — отдельная страница для каждого направления',
    lead: 'Отсюда можно сразу перейти к Space Ride и всем другим программным решениям.',
    alle: 'Все программные решения',
    ansehen: 'Открыть',
    beschreibungen: ['Управление компьютером и Android голосом, с ограждениями и каталогом голосов.', 'Сообщество, образование, время и решения в одном приложении. Код приглашения сохраняется.', 'Дневник настроения, тела, сна, целей и фаз со своей библиотекой символов.', 'Ритм, такт и движение для веба и Android.', 'Честно показывает, сколько продукт стоит на самом деле.', 'Понимать электричество и снижать расходы: только рекомендации, без управления.', 'Программа для ПК для обучения слепой печати, не приложение.', 'Касса для направлений, только внутри, пока не закрыты роли и доступы.', 'Игра с картой, замком, башнями, всадниками и игровыми изображениями.'],
  },
  zh: {
    label: '软件方案',
    slogan: '平等经营 · 始于 Freiburg，面向全球',
    titel: '我们的软件——每个业务都有自己的页面',
    lead: '从这里可以直接进入 Space Ride 和所有其他软件方案。',
    alle: '所有软件方案',
    ansehen: '查看',
    beschreibungen: ['用语音控制电脑和 Android，带护栏、声音目录和试听。', '社区、教育、时间和决策都在一个应用里。邀请码保留。', '记录情绪、身体、睡眠、目标和阶段的日记，带自己的符号库。', '面向网页和 Android 的节奏、节拍与运动。', '诚实展示一件产品真正的成本。', '理解用电、查看时段并降低成本——只提供建议，不做控制。', '学习十指打字的电脑程序，不是应用。', '各业务的收银系统，在角色和权限关闭前仅供内部使用。', '带地图、城堡、塔楼、骑手和游戏内图片的游戏。'],
  },
  ja: {
    label: 'ソフトウェアソリューション',
    slogan: '対等な経済 · Freiburg から始め、世界を目指します',
    titel: '私たちのソフトウェア——各事業に専用ページ',
    lead: 'ここから Space Ride と他のすべてのソフトウェアソリューションへ直接進めます。',
    alle: 'すべてのソフトウェアソリューション',
    ansehen: '見る',
    beschreibungen: ['ガードレール、音声カタログ、試聴付きで、コンピューターと Android を音声で操作。', 'コミュニティ、教育、時間、意思決定をひとつのアプリで。招待コードはそのままです。', '気分、体、睡眠、目標、フェーズを記録する日記。専用シンボルライブラリ付き。', 'Web と Android のためのリズム、拍子、動き。', '製品の本当のコストを正直に示します。', '電気を理解し、時間帯を見てコストを下げる——推奨のみで制御はしません。', 'タッチタイピングを学ぶ PC プログラムで、アプリではありません。', '各事業のレジ。役割とアクセス権が閉じるまで内部のみ。', '地図、城、塔、騎手、ゲーム内画像のあるゲーム。'],
  },
  hi: {
    label: 'सॉफ़्टवेयर समाधान',
    slogan: 'बराबरी पर अर्थव्यवस्था · Freiburg से शुरुआत, लक्ष्य विश्व',
    titel: 'हमारा सॉफ़्टवेयर — हर शाखा की अपनी वेबसाइट',
    lead: 'यहाँ से सीधे Space Ride और सभी अन्य सॉफ़्टवेयर समाधानों पर जाएँ।',
    alle: 'सभी सॉफ़्टवेयर समाधान',
    ansehen: 'देखें',
    beschreibungen: ['गार्डरेल, आवाज़ कैटलॉग और सुनने की सुविधा के साथ आवाज़ से कंप्यूटर और Android चलाएँ।', 'समुदाय, शिक्षा, समय और निर्णय एक ही ऐप में। निमंत्रण कोड बना रहता है।', 'मनोदशा, शरीर, नींद, लक्ष्य और चरणों की डायरी, अपनी प्रतीक लाइब्रेरी के साथ।', 'वेब और Android के लिए लय, ताल और गति।', 'ईमानदारी से दिखाता है कि किसी उत्पाद की असली कीमत क्या है।', 'बिजली समझें, समय-खिड़कियाँ देखें और लागत घटाएँ — केवल सुझाव, नियंत्रण नहीं।', 'टच टाइपिंग सीखने का PC प्रोग्राम, ऐप नहीं।', 'शाखाओं के लिए कैश रजिस्टर, भूमिकाएँ और पहुँच बंद होने तक केवल आंतरिक।', 'नक्शे, किले, मीनारों, सवारों और गेम छवियों वाला खेल।'],
  },
  bn: {
    label: 'সফটওয়্যার সমাধান',
    slogan: 'সমান মর্যাদায় অর্থনীতি · Freiburg-এ শুরু, লক্ষ্য বিশ্ব',
    titel: 'আমাদের সফটওয়্যার — প্রতিটি শাখার নিজস্ব ওয়েবসাইট',
    lead: 'এখান থেকে সরাসরি Space Ride এবং অন্য সব সফটওয়্যার সমাধানে যান।',
    alle: 'সব সফটওয়্যার সমাধান',
    ansehen: 'দেখুন',
    beschreibungen: ['গার্ডরেল, কণ্ঠ ক্যাটালগ ও শোনার সুবিধাসহ কণ্ঠে কম্পিউটার ও Android চালান।', 'সম্প্রদায়, শিক্ষা, সময় ও সিদ্ধান্ত এক অ্যাপে। আমন্ত্রণ কোড থাকছে।', 'মন, শরীর, ঘুম, লক্ষ্য ও পর্যায়ের ডায়েরি, নিজস্ব প্রতীক লাইব্রেরিসহ।', 'ওয়েব ও Android-এর জন্য ছন্দ, তাল ও গতি।', 'সততার সঙ্গে দেখায় একটি পণ্যের আসল খরচ কত।', 'বিদ্যুৎ বুঝুন, সময় দেখুন ও খরচ কমান — শুধু পরামর্শ, নিয়ন্ত্রণ নয়।', 'টাচ টাইপিং শেখার PC প্রোগ্রাম, অ্যাপ নয়।', 'শাখাগুলোর ক্যাশ রেজিস্টার, ভূমিকা ও প্রবেশাধিকার বন্ধ না হওয়া পর্যন্ত শুধু অভ্যন্তরীণ।', 'মানচিত্র, দুর্গ, টাওয়ার, অশ্বারোহী ও গেমের ছবিসহ খেলা।'],
  },
  ar: {
    label: 'حلول البرمجيات',
    slogan: 'اقتصاد على قدم المساواة · البداية في Freiburg والهدف العالم',
    titel: 'برمجياتنا — صفحة خاصة لكل فرع',
    lead: 'انتقل من هنا مباشرة إلى Space Ride وجميع حلول البرمجيات الأخرى.',
    alle: 'جميع حلول البرمجيات',
    ansehen: 'عرض',
    beschreibungen: ['التحكم في الحاسوب وAndroid بالصوت، مع حواجز حماية وكتالوج أصوات واستماع تجريبي.', 'المجتمع والتعليم والوقت والقرارات في تطبيق واحد. يبقى رمز الدعوة.', 'يوميات للمزاج والجسم والنوم والأهداف والمراحل مع مكتبة رموز خاصة.', 'إيقاع وحركة للويب وAndroid.', 'يُظهر بصدق ما يكلفه المنتج حقًا.', 'فهم الكهرباء ورؤية النوافذ الزمنية وخفض التكاليف — توصيات فقط، دون تحكم.', 'برنامج حاسوب لتعلم الكتابة بعشرة أصابع، وليس تطبيقًا.', 'صندوق للفروع، داخلي فقط حتى تُغلق الأدوار وحقوق الوصول.', 'اللعبة مع خريطة وقلعة وأبراج وفرسان وصور من داخل اللعبة.'],
  },
}

function texte(locale: string): Texte {
  return TEXTE[locale] ?? TEXTE.en
}

export function SoftwareStartLeiste({ locale }: { locale: string }) {
  const t = texte(locale)
  const l = (href: string) => `/${locale}${href}`
  return (
    <section
      aria-label={t.label}
      style={{ background: '#2b1630', color: '#ffffff', padding: '18px var(--gut)' }}
    >
      <div
        style={{
          maxWidth: 1240,
          margin: '0 auto',
          display: 'flex',
          flexWrap: 'wrap',
          alignItems: 'center',
          gap: '10px 22px',
        }}
      >
        <strong style={{ fontSize: 18 }}>{t.label} – {t.slogan}:</strong>
        <Link href={l('/software')} style={{ color: '#ffffff', fontWeight: 700, textUnderlineOffset: 4 }}>
          {t.alle}
        </Link>
        {SOFTWARE.map((item) => (
          <Link
            key={item.href}
            href={l(item.href)}
            style={{ color: '#ffffff', textUnderlineOffset: 4 }}
          >
            {item.name}
          </Link>
        ))}
      </div>
    </section>
  )
}

export function SoftwareStart({ locale }: { locale: string }) {
  const t = texte(locale)
  const l = (href: string) => `/${locale}${href}`
  return (
    <section className="ed-band" id="software">
      <div className="ed-wrap">
        <div className="ed-head">
          <div>
            <span className="ed-label">{t.label}</span>
            <h2>{t.titel}</h2>
          </div>
          <div>
            <p className="ed-lead">{t.lead}</p>
            <p style={{ marginTop: 24 }}>
              <Link className="ed-btn ed-btn-solid" href={l('/software')}>
                {t.alle}
              </Link>{' '}
              <Link className="ed-btn ed-btn-line" href={l('/space-ride')}>
                Space Ride
              </Link>
            </p>
          </div>
        </div>
        <div className="ed-cols">
          {SOFTWARE.map((item, index) => (
            <div key={item.href}>
              <h3>
                <Link href={l(item.href)}>{item.name}</Link>
              </h3>
              <p>{t.beschreibungen[index]}</p>
              <p style={{ marginTop: 16 }}>
                <Link className="ed-more" href={l(item.href)}>
                  {t.ansehen}: {item.name}
                </Link>
              </p>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
