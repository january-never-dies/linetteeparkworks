(() => {
  const translations = {
  "About": "소개",
  "Works": "프로젝트",
  "AI workflow": "AI 활용법",
  "Linettee Park": "박세빈",
  "I'm a product designer who turns curious observations into products and experiences people want to engage with.": "안녕하세요. 일상에서 문득 궁금해진 것들을 직접 써보고 싶은 제품과 경험으로 만드는 프로덕트 디자이너 박세빈입니다.",
  "My work moves across design, technology, and culture, taking ideas from early concepts to things people can actually use.": "디자인과 기술, 대중문화를 오가며 작은 아이디어를 사람들이 실제로 쓸 수 있는 형태로 구현합니다.",
  "My taste sits somewhere between pop culture and minimalism. I love nostalgic games, quirky little objects, and familiar things made unexpectedly strange. Serious about silly things.": "제 취향은 팝 컬처와 미니멀리즘 사이 어딘가에 있습니다. 어릴 적 즐기던 게임, 엉뚱한 소품, 익숙한데 어딘가 낯선 것들을 좋아합니다. 장난스러운 일에 꽤 진심인 편입니다.",
  "Selected Works": "주요 프로젝트",
  "How I use AI.": "AI와 함께 일하는 방식",
  "I use AI as a creative and technical collaborator to explore ideas, make them tangible, and iterate on the experience. My role is to decide what to make, why it matters, and how it should feel.": "아이디어를 탐색하고 직접 작동하는 형태로 만들어 보는 과정에서 AI를 활용합니다.",
  "Explore ideas": "아이디어 탐색",
  "I use ChatGPT to question assumptions, compare concepts, explore interaction scenarios, and develop a clearer creative direction.": "ChatGPT와 대화하며 당연하게 여긴 전제를 되짚습니다. 여러 콘셉트를 비교하고 사용자가 어떻게 반응할지 시나리오를 쓰면서 작업 방향을 좁혀 갑니다.",
  "From initial questions to design concepts": "첫 질문에서 디자인 콘셉트까지",
  "Build & prototype": "프로토타입 제작",
  "I turn design decisions into specifications and use Codex for AI-assisted implementation. This helps me test interactions and build functional web experiences even when the technical approach is new to me.": "화면과 동작을 구체적으로 정의하고 Codex의 도움을 받아 구현합니다. 처음 접하는 기술도 작동하는 웹 프로토타입으로 만들어 직접 조작해 봅니다.",
  "Direct & refine": "시각 방향 설정과 수정",
  "I use generative tools to explore visual alternatives, then select, edit, and refine outputs against my own design intentions. I test the actual experience and adjust what does not work.": "생성형 AI로 여러 시안을 만들어 보고 의도에 맞는 결과를 골라 직접 편집합니다. 실제 화면에서 사용해 보며 어색한 부분을 다시 다듬습니다.",
  "Design decisions stay with me.": "최종 디자인은 제가 결정합니다.",
  "I take responsibility for the concept, creative direction, interaction choices, and review of the final work. I describe AI-assisted development as such, rather than presenting generated implementation as code written entirely by me.": "콘셉트와 시각적 방향을 정하고, 상호작용을 설계하고, 결과물을 검토하는 일은 제가 맡습니다. 구현에 AI의 도움을 받은 부분은 프로젝트마다 명시합니다.",
  "ABOUT": "소개",
  "SELECTED WORKS": "주요 프로젝트",
  "Selected work across products, character brands, and playful experiences.": "제품과 캐릭터 브랜드, 놀이를 다룬 작업을 소개합니다.",
  "Choose a project below, or scroll to explore them in order.": "프로젝트를 선택하거나 아래로 내려 순서대로 살펴보세요.",
  "← All projects": "← 전체 프로젝트",
  "DECEMBER 2026": "2026년 12월",
  "An interactive 3D showroom that turns a New Year merchandise launch into an explorable room.": "새해 굿즈를 방 안 곳곳에서 발견하고 직접 만져 볼 수 있는 3D 웹 쇼룸입니다.",
  "Spatial Interaction": "공간 인터랙션",
  "Creative Direction": "크리에이티브 디렉션",
  "Interactive Web": "인터랙티브 웹",
  "Rethinking the material form of a book through pneumatic, flexible pages.": "공기압에 따라 모양이 달라지는 유연한 책장을 통해 책의 물성을 다시 상상했습니다.",
  "Speculative Design": "사변적 디자인",
  "Tangible Interaction": "탠저블 인터랙션",
  "NOVEMBER 2026": "2026년 11월",
  "A fan-made pixel fighting game that turns IVE’s visual world into a playable arcade experience.": "IVE 멤버들의 콘셉트 사진에서 출발한 픽셀 아트 대전 게임입니다.",
  "Product Design": "프로덕트 디자인",
  "JULY 2026": "2026년 7월",
  "A playful app that helps you get home before your ice cream melts.": "아이스크림이 녹기 전에 집에 도착할 수 있을지 알려주는 미니앱입니다.",
  "Development": "개발",
  "AUGUST 2025": "2025년 8월",
  "An arcade fan game that turns an album campaign into a playable experience.": "팬들이 앨범 캠페인에 직접 참여할 수 있도록 만든 아케이드 게임입니다.",
  "Game Design": "게임 디자인",
  "Pixel Art": "픽셀 아트",
  "A trophy-inspired packaging concept for celebrating everyday wins.": "일상의 작은 성취를 기념하는 트로피 모양의 아이스크림 패키지입니다.",
  "Packaging": "패키지 디자인",
  "Art Direction": "아트 디렉션",
  "AI Imagery": "AI 이미지 제작",
  "OCTOBER 2026": "2026년 10월",
  "A map-based fan experience for discovering IVE’s world through places and stories.": "지도 위의 장소와 이야기를 따라 IVE의 활동을 탐색하는 팬 프로젝트입니다.",
  "Visual Design": "시각 디자인",
  "21st Century Girl — Interactive 3D Showroom": "21st Century Girl — 인터랙티브 3D 쇼룸",
  "Solo · Concept, Creative Direction, Interaction Design & AI-Assisted Development": "개인 작업 · 기획, 크리에이티브 디렉션, 인터랙션 디자인, AI 활용 개발",
  "Dec 2026": "2026년 12월",
  "An interactive web showroom for a 2027 New Year merchandise project. Instead of presenting products in a conventional catalog, I designed a nostalgic bedroom where visitors can explore objects, discover content, and take part in playful experiences.": "2027년 새해 굿즈를 위해 만든 웹 쇼룸입니다. 방문자가 방 안을 자유롭게 둘러보다가 자연스럽게 굿즈를 발견하도록 공간을 구성했습니다.",
  "Live showroom · nighttime view from inside the room.": "실제 쇼룸에서 바라본 밤의 풍경",
  "Explore the 3D showroom ↗": "3D 쇼룸 둘러보기 ↗",
  "Interactive web experience · Released December 24, 2026": "인터랙티브 웹 · 2026년 12월 24일 공개",
  "Concept": "콘셉트",
  "What if a product launch was a place you could visit?": "신제품을 직접 찾아갈 수 있는 장소로 소개한다면?",
  "I approached the showroom as a personal space rather than a storefront. The room combines the visual world of the 2027 New Year Kit with everyday objects, retro technology, and seasonal details, inviting visitors to explore at their own pace.": "누군가의 취향이 묻어나는 방을 상상했습니다. 가구와 포스터, 소품 사이에 굿즈를 배치해 방 주인의 일상이 떠오르도록 했습니다.",
  "Interaction Design": "인터랙션 디자인",
  "Make familiar objects into entry points": "익숙한 물건에서 시작하는 탐색",
  "Visitors move around and look through the room, interact with objects, discover a photo album, draw a random New Year message, and decorate a letter with stickers. A day-and-night switch changes the atmosphere. Each interaction turns an ordinary room object into a small invitation to participate.": "방을 둘러보다 사진첩을 펼치고, 새해 메시지를 뽑고, 편지에 스티커를 붙일 수 있습니다. 낮과 밤을 바꾸면 같은 방의 분위기도 달라집니다.",
  "Design & Implementation": "디자인과 구현",
  "A spatial identity beyond the product itself": "굿즈의 분위기를 공간으로 확장하기",
  "I developed the visual direction, room layout, object interactions, and interface, then iterated on the web prototype through AI-assisted development using Codex. The merchandise and the digital space share a single campaign identity.": "시각적 방향과 가구 배치, 물건별 동작과 화면을 설계했습니다. Codex로 웹 프로토타입을 구현하고 직접 조작하며 굿즈와 공간의 분위기를 맞췄습니다.",
  "The New Year calendar is integrated into the room rather than presented as an isolated product listing.": "달력을 방 안에 놓아 실제로 사용하는 모습을 상상할 수 있게 했습니다.",
  "↑ All projects": "↑ 전체 프로젝트",
  "Next: Airbook →": "다음 프로젝트 · Airbook →",
  "Speculative Design · Tangible Interaction · HCI": "사변적 디자인 · 탠저블 인터랙션 · HCI",
  "A Future Reading Experience through Pneumatic Flexible Pages": "공기압으로 변형되는 유연한 책장이 만드는 미래의 독서 경험",
  "Airbook · speculative concept visualization.": "Airbook 콘셉트 시각화",
  "Project Overview": "프로젝트 개요",
  "A book that changes with the reader": "독자에 따라 달라지는 책",
  "Airbook is a design research project exploring a future reading medium made of pneumatic, flexible pages. It reconsiders the physical form of the book and the bodily, sensory, and temporal relationships between readers and media.": "Airbook은 공기압에 따라 변형되는 유연한 책장을 제안하는 디자인 연구입니다. 독자의 자세와 주변 환경에 책이 반응한다면 읽는 경험이 어떻게 달라질지 탐구했습니다.",
  "Role": "역할",
  "Independent Designer & Researcher": "개인 연구 및 디자인",
  "Duration": "기간",
  "11 weeks · 2026": "2026년 · 11주",
  "Affiliation": "소속",
  "Hanyang University": "한양대학교",
  "Art & Technology Capstone — Futuring": "아트앤테크놀로지 캡스톤 — Futuring",
  "Scope": "작업 범위",
  "Design research, concept development, interaction design, speculative prototyping, academic writing, and 3D visualization": "디자인 연구, 콘셉트 개발, 인터랙션 설계, 미래 시나리오 프로토타이핑, 학술 발표",
  "Background": "연구 배경",
  "Beyond a faster way to consume information": "읽는 속도 외에 무엇이 달라질 수 있을까?",
  "AI summaries and short-form content foreground speed and convenience. E-books make information more accessible, yet often retain a fixed, flat display and the familiar structure of a page.": "AI 요약과 숏폼은 정보를 빠르게 접할 수 있게 합니다. 전자책도 접근성을 높였지만, 고정된 평면에 페이지 단위로 내용을 보여주는 방식은 여전히 익숙합니다.",
  "With both printed books and screens, readers adjust their posture and actions to the medium. I began by asking what could change if the medium’s material form could respond instead.": "종이책을 읽을 때도 화면을 볼 때도 독자는 매체에 맞춰 자세를 바꾸고 손을 움직입니다.",
  "Design Question": "연구 질문",
  "What if the material form of a book could dynamically transform in response to the reader?": "독자에게 맞춰 책의 물리적 형태가 실시간으로 달라진다면 어떨까?",
  "Starting point": "출발점",
  "The reader adapts": "독자가",
  "to a fixed book.": "고정된 책에 맞춘다.",
  "Proposed direction": "제안",
  "The book responds": "책이",
  "to the reader’s context.": "독자의 상황에 반응한다.",
  "Design Process": "디자인 과정",
  "From adding features to questioning form": "기능을 더하다가 책의 형태 자체를 묻기까지",
  "PHASE 01": "01단계",
  "Exploring the future of reading": "독서의 미래 탐색",
  "I first explored extensions to e-book functions and interfaces. This revealed a limit: new screen features alone did not fundamentally change the relationship between reader and medium.": "처음에는 전자책에 추가할 기능과 인터페이스를 탐색했습니다. 기능을 늘려도 독자와 화면의 물리적 관계는 그대로였습니다.",
  "PHASE 02": "02단계",
  "Rethinking the materiality of books": "책의 물성 다시 생각하기",
  "The focus moved from interface functions to material form. Does a book need to remain a bound object with fixed, flat pages?": "책은 반드시 제본된 형태여야 할까? 질문의 초점을 화면의 기능에서 책을 이루는 재료와 형태로 옮겼습니다.",
  "PHASE 03": "03단계",
  "Discovering air as a design material": "디자인 재료로서의 공기",
  "Airbags and pneumatic structures offered a different vocabulary: inflation, deflation, flexibility, temporary form, and response to pressure.": "에어백과 공압 구조에서 팽창과 수축, 유연성을 발견했습니다. 이 특성을 책장의 움직임에 적용해 봤습니다.",
  "PHASE 04": "04단계",
  "Developing Airbook": "Airbook 구체화",
  "Storyboards, critiques, interaction scenarios, visual mockups, and 3D prototyping helped turn this material direction into a reading concept.": "스토리보드와 인터랙션 시나리오를 쓰고 피드백을 바탕으로 시각 목업과 3D 프로토타입을 만들었습니다.",
  "PHASE 05": "05단계",
  "Developing the academic inquiry": "연구 질문 발전시키기",
  "I connected the design exploration to media theory, material agency, shape-changing interfaces, and discursive design. The concept became a way to discuss future reading rather than a claim of technical readiness.": "미디어 이론과 물질의 행위성, 형태 변형 인터페이스, 담론적 디자인을 연결해 미래의 독서를 논의할 방법을 모색했습니다.",
  "The Concept": "핵심 아이디어",
  "Pages with a changing physical presence": "물리적 형태가 달라지는 책장",
  "Airbook imagines flexible pages that inflate and contract with air pressure. A page could rise into reading position, communicate through surface relief, and return to a compact state when reading ends.": "공기압에 따라 부풀고 수축하는 책장을 상상했습니다. 페이지의 위치와 표면이 달라지면 글을 읽고 손끝으로 느끼는 방식도 달라집니다.",
  "Speculative design scenario. Floating pages, pneumatic information display, and reader-responsive behavior are proposed possibilities, not completed hardware features.": "공중에 뜨는 책장과 공압을 이용한 정보 표현, 독자에게 반응하는 동작은 미래를 가정한 시나리오입니다.",
  "Core Interactions": "주요 인터랙션",
  "Pneumatic flexible pages": "유연한 공압식 책장",
  "Inflation and deflation change the page’s physical form. Text and graphics are imagined as contours and raised surfaces rather than information confined to a flat screen.": "공기가 들어가고 빠지면서 책장의 모양이 달라집니다. 글자와 그림도 표면의 높낮이로 표현할 수 있다고 가정했습니다.",
  "Multisensory interaction": "여러 감각으로 읽기",
  "Surface changes invite visual and tactile reading. Gaze, breath, and gestures are explored as possible page-transition inputs, alongside hands-free scenarios.": "눈으로 읽으면서 손끝으로 표면의 변화를 느낍니다. 시선과 호흡, 몸짓으로 책과 상호작용하는 가능성도 탐색했습니다.",
  "Adaptive reading distance": "독자에게 맞춰지는 거리",
  "A page is imagined floating within the reader’s comfortable viewing distance. The medium responds to bodily and spatial conditions instead of requiring a single fixed posture.": "독자가 편하게 볼 수 있는 거리에 페이지가 떠 있고, 자세에 따라 위치가 달라지는 장면을 구상했습니다.",
  "Activate": "시작",
  "Inflate & rise": "부풀어 오르기",
  "Read": "읽기",
  "See & feel relief": "눈과 손으로 요철 느끼기",
  "Transition": "전환",
  "Bring forward a page": "다음 장 가져오기",
  "Return": "종료",
  "Deflate & settle": "공기가 빠지며 내려앉기",
  "Interactive Prototype": "인터랙티브 프로토타입",
  "Explore the form in motion": "책장의 움직임 살펴보기",
  "An exploratory digital prototype visualizes inflation, tactile reading, page transitions, and collapse. It simulates the scenarios on screen; it does not sense gaze or breath, or demonstrate a working physical prototype.": "책장이 부풀어 오르고, 손에 반응하고, 넘어가고, 다시 가라앉는 과정을 디지털 프로토타입으로 시각화했습니다.",
  "Explore the 3D prototype ↗": "3D 프로토타입 실행 ↗",
  "Choose stages 1–5. Drag to rotate; try pressing the page during tactile reading. Double-click to reset the view. If WebGL is unavailable, a static concept image is shown.": "1~5단계를 선택하세요. 드래그하면 회전하고 두 번 클릭하면 시점이 초기화됩니다. 촉각 읽기 단계에서는 책장을 눌러 보세요. WebGL을 지원하지 않으면 콘셉트 이미지가 표시됩니다.",
  "Open prototype in a full window ↗": "새 창에서 프로토타입 열기 ↗",
  "Research Framework": "이론적 배경",
  "Four lenses that informed the design": "디자인에 영향을 준 네 가지 관점",
  "Medium → experience": "매체에서 경험으로",
  "McLuhan’s media theory shifted attention from content alone to how the form of a medium shapes experience.": "맥루한의 미디어 이론을 통해 매체의 형태가 읽는 경험에 어떤 영향을 미치는지 살펴봤습니다.",
  "Information → physical form": "정보에서 물리적 형태로",
  "Tangible Bits (1997), Radical Atoms (2012), PneUI (2013), and aeroMorph informed the exploration of tangible information and inflatable, shape-changing structures.": "Tangible Bits(1997), Radical Atoms(2012), PneUI(2013), aeroMorph를 참고해 정보를 물리적 변화로 표현할 방법을 탐색했습니다.",
  "Object → participant": "사물에서 참여자로",
  "Bennett’s": "베넷의",
  "(2010) and Wakkary’s": "(2010)와 와카리의",
  "(2021) informed a view of reading as a relationship among reader, page, content, and environment.": "(2021)을 바탕으로 독서를 독자와 책장, 내용, 환경이 서로 영향을 주고받는 과정으로 바라봤습니다.",
  "Artifact → discussion": "결과물에서 논의로",
  "Discursive design positioned Airbook as a prompt for questioning the future of books, rather than a finished product proposal.": "담론적 디자인을 바탕으로 책의 미래에 대해 질문을 던지는 매개로 Airbook을 제안했습니다.",
  "A further thread: time and fluidity": "시간과 유동성에 관한 추가 탐색",
  "The presentation discusses temporal undulation and moltenness through Morton’s object-oriented perspective. In Airbook, this leads to scenarios of autobiographical editing that reflects a reader’s thoughts, and related content floating into view. These remain conceptual directions, not observed research outcomes.": "발표에서는 모턴의 객체 지향적 관점으로 시간의 파동과 유동성을 살펴봤습니다. 독자의 생각을 반영해 내용이 편집되거나 관련 정보가 떠오르는 장면도 가설로 제안했습니다.",
  "Academic Outcomes": "연구 성과",
  "2026 DSUS · paper accepted & presented": "2026 DSUS · 논문 채택 및 발표",
  "Korean Society of Design Science, undergraduate design research conference. Presented November 28, 2026, at Yonsei University International Campus.": "한국디자인학회 학부생 디자인 학술대회에서 2026년 11월 28일 연세대학교 국제캠퍼스에서 발표했습니다.",
  "Presentation authors: Sebeen Park, Eunki Chung.": "발표 저자 · Sebeen Park, Eunki Chung",
  "ACM TEI 2027 · submitted": "ACM TEI 2027 · 투고",
  "Paper submitted to the Student Design Competition. Submission status only; no acceptance or award is claimed.": "Student Design Competition에 논문을 제출했습니다. 채택 및 발표 여부는 확정되지 않았습니다.",
  "Design research & digital prototyping": "디자인 연구와 디지털 프로토타이핑",
  "Interactive 3D web mockup, design research documentation, and academic presentation materials.": "인터랙티브 3D 웹 목업, 디자인 연구 기록, 학술 발표 자료를 제작했습니다.",
  "View the DSUS presentation · PDF ↗": "DSUS 발표 자료 보기 · PDF ↗",
  "Reflection": "회고",
  "The key shift was the question itself": "질문을 바꾸면서 달라진 것",
  "The project moved from imagining a more capable e-book to reconsidering what a book could physically be. Material exploration helped connect the shape of the page to posture, touch, and the rhythm of reading.": "더 많은 기능을 갖춘 전자책을 상상하다가 책 자체가 어떤 형태일 수 있는지 묻게 됐습니다.",
  "The concept still inherits some conventions of books, including discrete pages and lines of text. Whether these interactions support immersion remains untested.": "여전히 페이지를 나누고 글을 줄 단위로 배치하는 관습이 남아 있습니다. 제안한 상호작용이 몰입에 도움이 되는지도 검증이 필요합니다.",
  "Next steps include heat-sealed film studies, more specific scenarios for different content and reading environments, and feedback through physical interaction prototypes. These would test the assumptions that a screen-based mockup cannot resolve.": "다음 단계에서는 필름을 열로 접합해 실물 모형을 만들고, 콘텐츠와 독서 환경에 따라 시나리오를 구체화하려 합니다. 직접 만져 본 사람들의 의견을 들어 화면에서 확인하기 어려운 가정을 검증할 계획입니다.",
  "Next: ILMIPILSAL →": "다음 프로젝트 · ILMIPILSAL →",
  "Concept · Creative Direction · Product & UX/UI Design · AI-Assisted Development": "기획 · 크리에이티브 디렉션 · 프로덕트 및 UX/UI 디자인 · AI 활용 개발",
  "A fan-made pixel fighting game inspired by IVE.": "IVE에서 영감을 받아 만든 픽셀 아트 대전 게임",
  "An independent project that transforms K-pop concept imagery into an interactive arcade experience. Featuring six playable fighters, character-specific abilities, and real-time online battles, ILMIPILSAL brings familiar visual identities into a new, playable world.": "K팝 콘셉트 사진 속 인물을 직접 선택하고 대결할 수 있는 아케이드 게임으로 구현한 개인 프로젝트입니다.",
  "Platform": "플랫폼",
  "Desktop Web, Mobile Web, PWA": "데스크톱 웹, 모바일 웹, PWA",
  "Tools": "사용 도구",
  "一美必殺 — Looks Can Kill · title screen.": "一美必殺 — Looks Can Kill · 타이틀 화면",
  "Play the Game ↗": "게임 시작하기 ↗",
  "6 fighters · CPU & online battles · Desktop, mobile & PWA · 4 languages": "캐릭터 6명 · CPU 및 온라인 대전 · PC, 모바일, PWA · 4개 언어",
  "Overview": "개요",
  "What if a concept photo became a fighting game?": "콘셉트 사진이 대전 게임이 된다면?",
  "ILMIPILSAL began with a simple idea: turning the distinct visual identities of IVE's six members into playable fighting-game characters.": "IVE 멤버 여섯 명의 서로 다른 이미지를 대전 게임의 캐릭터로 옮겨 보고 싶었습니다.",
  "What started as an experimental prototype gradually evolved into a browser-based arcade game, complete with character selection, unique fighting styles, special moves, CPU battles, and real-time multiplayer.": "첫 실험은 브라우저에서 바로 플레이할 수 있는 아케이드 게임으로 발전했습니다.",
  "I led the creative direction and product design, using AI-assisted development to rapidly build, test, and refine the experience.": "크리에이티브 디렉션과 프로덕트 디자인을 맡고, AI로 구현한 기능을 직접 플레이하며 수정했습니다.",
  "Concept & Art Direction": "콘셉트와 아트 디렉션",
  "From visual references to playable characters": "사진 속 인물에서 플레이 가능한 캐릭터로",
  "The initial concept explored a low-poly fighting game. As the project developed, I shifted toward a 2D pixel-art style inspired by classic arcade fighters.": "초기에는 로우 폴리곤 3D를 시도했습니다. 작업을 진행하면서 고전 아케이드 게임의 분위기를 살릴 수 있는 픽셀 아트로 방향을 바꿨습니다.",
  "Each character was designed around a distinct visual identity, with differences in appearance, weapons, abilities, and fighting styles.": "캐릭터마다 외형과 능력, 기술에 차이를 두었습니다.",
  "The challenge was to preserve recognizable character details while translating them into a consistent visual system that worked across portraits, animations, and gameplay.": "작은 픽셀 안에서도 각 멤버를 알아볼 수 있도록 특징을 어디까지 단순화할지 고민했습니다.",
  "Building a world around the game": "게임 속 세계 만들기",
  "I developed a visual language influenced by Japanese dojos, martial arts, and retro RPGs.": "일본식 도장과 무술, 고전 RPG에서 시각적 단서를 얻었습니다.",
  "Wooden signboards, illustrated fighting manuals, folding books, and parchment scrolls became the foundations of the interface, connecting the game's visual identity with the way players navigate it.": "나무 간판과 그림이 담긴 무술 교본, 접이식 책과 두루마리를 메뉴로 활용했습니다.",
  "Throughout development, I experimented with image generation, pixel-art treatments, typography, and layouts, repeatedly refining or reverting changes to maintain a cohesive style.": "이미지 생성과 픽셀 처리, 서체 조합을 반복해서 시험했습니다.",
  "Wonyoung · original concept photograph": "원영 · 콘셉트 원본 사진",
  "Rei · original concept photograph": "레이 · 콘셉트 원본 사진",
  "Gaeul · original concept photograph": "가을 · 콘셉트 원본 사진",
  "Yujin · original concept photograph": "유진 · 콘셉트 원본 사진",
  "Liz · original concept photograph": "리즈 · 콘셉트 원본 사진",
  "Leeseo · original concept photograph": "이서 · 콘셉트 원본 사진",
  "IVE concept photographs supplied as visual references. Original photography is not my work.": "시각 자료로 참고한 IVE 콘셉트 사진입니다. 원본 사진은 제가 촬영한 작업물이 아닙니다.",
  "Designing the Player Experience": "플레이 경험 설계",
  "Making character selection the centerpiece": "캐릭터 선택에 집중할 수 있도록",
  "Character selection became one of the most extensively revised parts of the game.": "게임에서 가장 여러 번 고친 화면 중 하나가 캐릭터 선택 화면입니다.",
  "Early versions presented character statistics and abilities within conventional panels. As more information was introduced, the interface became increasingly dense, especially on smaller screens.": "초기에는 능력치와 기술을 일반적인 정보 패널에 담았습니다. 정보가 늘어나면서 정작 선택한 캐릭터에 집중하기 어려워졌습니다.",
  "I reorganized the experience around a two-page character book, giving the selected fighter visual priority while separating character details from opponent and match settings.": "책을 펼친 두 면에 정보를 나누고, 선택한 캐릭터가 가장 먼저 눈에 들어오도록 배치했습니다.",
  "The layout went through multiple iterations to balance character presentation, information readability, and access to the primary action.": "캐릭터와 정보의 비중을 조절하고 조작 순서를 점검하며 레이아웃을 다듬었습니다.",
  "Key design decisions": "주요 설계 원칙",
  "Keep the selected fighter as the visual focus.": "선택한 캐릭터를 가장 눈에 띄게 배치하기",
  "Keep core statistics and skill names visible, with optional descriptions on demand.": "핵심 능력치와 기술명은 항상 보여주고 상세 설명은 필요할 때 열기",
  "Separate player selection from CPU opponent settings.": "플레이어 선택과 CPU 상대 설정을 분리하기",
  "Adapt the two-page layout into a vertical flow on portrait screens.": "세로 화면에서는 책의 양면을 위아래로 이어 배치하기",
  "Character selection · the selected fighter, abilities, opponent and difficulty share a two-page book.": "캐릭터 선택 화면 · 펼친 책 안에서 캐릭터와 기술, 상대와 난이도를 확인합니다.",
  "Making mobile combat easier to understand": "모바일에서 공격 방법을 한눈에",
  "The first mobile combat interface used taps, swipes, and long presses to distinguish between light, medium, and heavy attacks.": "처음에는 탭과 스와이프, 길게 누르기로 공격을 구분했습니다.",
  "While this reduced the number of on-screen buttons, testing the game revealed that the gestures made attack strengths difficult to distinguish.": "화면의 버튼은 줄었지만 직접 플레이해 보니 빠르게 진행되는 전투 중에 동작을 기억하기 어려웠습니다.",
  "I replaced them with six visible attack buttons, allowing players to select each punch and kick strength directly.": "공격 버튼 여섯 개를 화면에 꺼내 놓아 원하는 주먹과 발차기 기술을 바로 고를 수 있게 했습니다.",
  "This iteration reinforced the importance of making available actions understandable within the fast-paced context of a fighting game.": "전투 중에는 그 순간 쓸 수 있는 기술이 바로 보여야 한다는 점을 배웠습니다.",
  "Bringing physical interfaces to life": "사물의 움직임을 화면에 담기",
  "The game's object-inspired UI also informed its interactions.": "사물에서 따온 화면에 실제 물건을 다룰 때의 동작도 연결했습니다.",
  "For example, the results screen was designed as a parchment scroll that could be rolled up to return to the title.": "결과 화면은 손으로 말아 올릴 수 있는 두루마리로 디자인했습니다.",
  "After discovering accidental swipe interactions, I refined the active gesture area and improved feedback for score submission.": "의도치 않게 두루마리가 말리는 문제를 발견해 스와이프가 작동하는 영역을 좁히고 점수 등록 결과도 더 분명하게 알렸습니다.",
  "The interaction evolved through repeated testing, connecting the visual metaphor with a more predictable user experience.": "직접 반복해서 조작하며 두루마리의 생김새와 손동작이 자연스럽게 이어지도록 다듬었습니다.",
  "Designing for Real-World Constraints": "실제 사용 환경에 맞춘 설계",
  "From desktop prototype to cross-device experience": "데스크톱에서 모바일까지",
  "Expanding the game to mobile introduced challenges involving screen orientation, browser safe areas, touch controls, and limited viewport space.": "모바일로 확장하면서 화면 방향과 브라우저 크기, 터치 조작을 함께 고려해야 했습니다.",
  "I adapted the interface to support portrait navigation and landscape combat, adjusting layouts and controls according to the needs of each screen.": "메뉴는 세로로 탐색하고 전투는 가로로 진행하도록 화면별 배치를 조정했습니다.",
  "Making online interactions more responsive": "온라인 대전의 대기 시간 다루기",
  "Real-time multiplayer introduced a different set of challenges.": "실시간 대전에서는 접속 상태를 어떻게 보여줄지가 중요했습니다.",
  "On slower server connections, entering the multiplayer mode could appear unresponsive. To address this, the lobby was redesigned to appear immediately, displaying connection status and providing retry options while the server responded.": "연결이 느리면 멀티플레이 버튼이 작동하지 않는 것처럼 보였습니다. 로비를 먼저 열고 연결 상태와 재시도 버튼을 표시하도록 바꿨습니다.",
  "Additional refinements addressed room codes, player readiness, disconnections, and match results.": "방 코드 입력부터 준비 상태, 연결 끊김, 경기 결과까지 단계별로 안내를 보완했습니다.",
  "These changes extended the design process from individual screens to the complete player journey.": "대전에 들어가서 경기를 마칠 때까지의 흐름을 점검했습니다.",
  "Round 01 · Shoji Room": "1라운드 · 쇼지 방",
  "Round 02 · Training Center": "2라운드 · 훈련장",
  "Round 03 · Outdoor Arena": "3라운드 · 야외 경기장",
  "Round environments captured from a local copy of the game build.": "로컬에서 실행한 게임의 라운드별 배경",
  "Working with AI": "AI 활용 과정",
  "Directing, evaluating, and refining": "방향을 정하고 결과를 검토하는 일",
  "AI-assisted tools played a central role in the development process, enabling me to move quickly between ideas and working prototypes.": "AI의 도움을 받아 아이디어를 빠르게 플레이할 수 있는 상태로 만들었습니다.",
  "I used ChatGPT and Codex to explore implementation approaches, build features, identify technical issues, and iterate on designs.": "ChatGPT와 Codex로 구현 방법을 비교하고 기능을 만들면서 기술적인 문제를 찾았습니다.",
  "My role involved defining the creative direction, setting design constraints, evaluating generated results, and deciding which changes to keep, revise, or discard.": "저는 게임의 방향과 디자인 제약을 정하고 생성된 결과를 평가해 수정할 부분을 결정했습니다.",
  "Some experiments were rolled back entirely when they compromised the intended visual language or interaction quality.": "시각적 일관성이나 조작감을 해치는 시도는 이전 버전으로 되돌렸습니다.",
  "Working directly with a functional product made it possible to assess design decisions in context and continuously refine them.": "직접 작동하는 게임에서 디자인이 플레이에 미치는 영향을 확인할 수 있었습니다.",
  "Final Experience": "완성된 게임",
  "A playable arcade world, built for the browser": "브라우저에서 즐기는 아케이드",
  "The completed project brings together character-driven visual design, retro-inspired interfaces, and real-time gameplay in a single web experience.": "각 캐릭터의 개성과 레트로풍 인터페이스를 다양한 대전 방식에 담았습니다.",
  "6 Playable Characters": "캐릭터 6명",
  "Each with distinct visual identities, abilities, and special moves.": "외형과 능력, 필살기가 저마다 다릅니다.",
  "2 Game Modes": "두 가지 대전 방식",
  "Single-player CPU battles and real-time multiplayer.": "혼자 즐기는 CPU 대전과 실시간 온라인 대전을 제공합니다.",
  "Cross-Platform Play": "기기별 지원",
  "Designed for desktop and mobile browsers, with PWA support.": "데스크톱과 모바일 브라우저에서 플레이할 수 있고 PWA를 지원합니다.",
  "4 Languages": "4개 언어",
  "Korean, English, Japanese, and Traditional Chinese.": "한국어, 영어, 일본어, 중국어 번체를 지원합니다.",
  "Additional features include player records, leaderboards, and shareable match results.": "플레이 기록과 순위표를 확인하고 경기 결과를 공유할 수 있습니다.",
  "High Scores · the live leaderboard, captured November 23, 2026.": "2026년 11월 23일 실제 순위표 화면",
  "Designing through making": "만들면서 발견한 것들",
  "ILMIPILSAL allowed me to explore the entire process of turning a creative concept into an interactive product.": "아이디어를 떠올리는 단계부터 직접 플레이할 수 있는 게임을 완성하기까지 전 과정을 경험했습니다.",
  "Building and playing the game revealed design problems that were difficult to anticipate in static mockups, from the readability of character information to the usability of mobile controls and the handling of delayed connections.": "실제로 게임을 해 보니 정지된 화면에서는 예상하기 어려운 조작 문제가 드러났습니다.",
  "The project strengthened my ability to make design decisions through rapid experimentation, hands-on evaluation, and iterative refinement.": "빠르게 실험하고 플레이 결과를 근거로 디자인을 수정하는 법을 익혔습니다.",
  "It also shaped how I work with AI: using its speed to explore possibilities while maintaining a clear creative direction and responsibility for the final experience.": "AI로 여러 가능성을 빠르게 시험할수록 무엇을 남길지 판단할 기준이 중요했습니다.",
  "Next: Melt Before →": "다음 프로젝트 · Melt Before →",
  "Solo · Planning, Design & Development": "개인 작업 · 기획, 디자인, 개발",
  "Jul 16–29, 2026": "2026년 7월 16일~29일",
  "An app that uses weather and walking routes to help you find out whether you can get home before your ice cream melts. It combines weather data, route guidance, and 3D interactions to turn a small but practical summer problem into a playful service experience.": "날씨와 도보 경로를 바탕으로 아이스크림이 녹기 전에 집에 도착할 수 있을지 알려주는 앱입니다.",
  "Choose an ice cream, track the journey, and build your summer record.": "아이스크림을 고르고 집까지 걸어간 뒤 나만의 여름 기록을 모아 보세요.",
  "Peak No. 3 in Toss Mini App weather category · 112 users": "토스 미니앱 날씨 카테고리 최고 3위 · 사용자 112명",
  "Open Melt Before in Toss": "토스에서 Melt Before 열기",
  "Explore the web demo": "웹 데모 체험하기",
  "The live app is available exclusively as a mini-app in Toss, a Korean financial super-app. Explore the web demo to see how the service works; it is a demonstration version of the Toss app.": "정식 서비스는 토스 앱 안에서 미니앱으로 이용할 수 있습니다.",
  "DESIGN DECISIONS": "주요 디자인 결정",
  "Three changes that shaped the experience": "사용 경험을 바꾼 세 가지 선택",
  "One destination, fewer decisions": "목적지만 고르면 되도록",
  "In an informal test with three people, users moved the ice cream pin and missed search. I changed the starting point to the current location and focused the flow on choosing a destination.": "세 명에게 앱을 써 보게 했더니 검색창을 발견하지 못하고 아이스크림 핀을 옮겼습니다. 출발지를 현 위치로 설정하고 목적지 선택에 집중하도록 바꿨습니다.",
  "Before": "변경 전",
  "Set both locations manually.": "출발지와 목적지를 모두 직접 설정",
  "After": "변경 후",
  "Choose a destination; edit the start only when needed.": "목적지만 선택하고 필요할 때 출발지 수정",
  "Give people a reason to share": "공유하고 싶은 기록 만들기",
  "A trip calculation alone offered little worth sharing. I introduced My Fridge and summer records to turn individual trips into a collection of saved ice creams.": "한 번 계산한 결과를 공유할 이유는 적었습니다. ‘나의 냉장고’와 여름 기록을 만들어 무사히 가져온 아이스크림을 모을 수 있게 했습니다.",
  "Share a single calculation.": "한 번의 계산 결과 공유",
  "Share a growing collection and progress.": "쌓여 가는 컬렉션과 달성 기록 공유",
  "Reward arriving before it melts": "빨리 도착할수록 더 즐겁게",
  "The faster someone arrived, the less of the melting animation they saw. I separated functional journey feedback from Journey Replay and an optional Melting Simulation after arrival.": "빨리 도착할수록 녹는 애니메이션을 짧게 본다는 문제가 있었습니다. 이동 중에는 도착 정보를 보여주고, 도착 후에는 여정 다시 보기와 녹는 과정 시뮬레이션을 선택할 수 있게 했습니다.",
  "The screen shows journey tracking. Replay and simulation are described here; a dedicated recording would make this decision clearer.": "이미지는 이동 중 화면입니다. 다시 보기와 시뮬레이션은 본문에서 설명합니다.",
  "Background, implementation & full service flow": "기획 배경과 구현 과정, 전체 이용 흐름",
  "Context & Goal": "배경과 목표",
  "Turning a small summer problem into a useful service": "여름날의 작은 고민을 서비스로",
  "Melt Before began as an entry in Toss’s Vibe Coding Challenge, themed around “summer with mini-apps.” I wanted to build a service with a small, clear purpose rather than another reward-based mini-app.": "토스 바이브 코딩 챌린지에 출품하기 위해 여름을 주제로 시작한 작업입니다.",
  "The idea started with a familiar question after buying ice cream on a hot day: “Will it melt before I get home?”": "더운 날 아이스크림을 사고 나면 드는 질문이 있었습니다. “집에 가기 전에 다 녹으면 어떡하지?”",
  "I set three goals: address a specific niche problem, follow Toss’s established design system, and create a cute, memorable experience within a functional service.": "구체적인 불편을 해결하고 토스 디자인 시스템을 따르면서도 여름의 재미를 살리고 싶었습니다.",
  "Service Concept": "서비스 콘셉트",
  "“Will I arrive in time?”": "“시간 안에 도착할 수 있을까?”",
  "After the user selects an ice cream and a destination, the app calculates a weather-informed recommended time and compares it with TMAP’s estimated walking time.": "아이스크림과 목적지를 고르면 날씨를 반영해 권장 시간을 계산하고 TMAP의 예상 도보 시간과 비교합니다.",
  "I ordered the results around the user’s main question: arrival assessment → estimated walking time → recommended time limit. The recommendation is a weather-informed guide, not an experimentally validated melting deadline.": "도착 가능성, 예상 도보 시간, 권장 시간 순으로 답을 보여줍니다. 권장 시간은 기상 정보를 바탕으로 한 참고값이며 실제 녹는 시간을 실험으로 검증하지는 않았습니다.",
  "My Role & Development": "역할과 개발 과정",
  "From planning to launch, independently": "기획부터 출시까지 혼자 진행하기",
  "I handled service planning, UX/UI design, API integration, 3D visuals, interaction design, development, and release preparation. I used Codex for AI-assisted development.": "서비스 기획과 UX/UI, API 연동, 3D 그래픽, 인터랙션, 출시 준비를 맡았습니다. 개발에는 Codex를 활용했습니다.",
  "During AI-assisted development, I used Toss’s Markdown documentation to guide both UI and UX decisions. I studied the design system to understand the reasoning behind its components and interaction patterns, then applied those principles to create a consistent experience suited to the service’s specific needs.": "토스가 제공한 마크다운 문서를 AI와 함께 참고하며 UI와 기능을 구현했습니다.",
  "Development began on July 16, the app launched in Toss on July 25, and follow-up fixes continued through July 29. During development, I conducted informal usability tests with three friends.": "7월 16일 개발을 시작해 25일 토스에 출시했고 29일까지 후속 수정을 진행했습니다.",
  "Final Service Flow": "전체 이용 흐름",
  "One task, a short summer experience": "집에 가는 길에 남기는 여름 기록",
  "Introduction → Choose an Ice Cream → Set a Destination → Track the Journey → Review the Trip → Summer Records.": "소개 → 아이스크림 선택 → 목적지 설정 → 이동 → 결과 확인 → 여름 기록",
  "The experience continues beyond a time calculation: choose → travel → arrive → visual reward → record → share.": "아이스크림을 고르고 집에 도착하는 과정이 시각적 보상과 수집으로 이어집니다.",
  "Introduction — The opening screen introduces the concept and central question.": "소개 · 첫 화면에서 서비스의 핵심 질문을 던집니다.",
  "Choose an Ice Cream — Select the ice cream to take home.": "아이스크림 선택 · 집에 가져갈 아이스크림을 고릅니다.",
  "Review the Trip — View the outcome of the completed journey.": "결과 확인 · 도착 후 이번 여정의 결과를 확인합니다.",
  "Results": "성과",
  "Launched as a live Toss Mini App": "토스 미니앱 정식 출시",
  "The app reached a peak ranking of No. 3 in the Toss Mini App weather category and recorded 112 users.": "날씨 카테고리에서 최고 3위에 올랐고 사용자 112명을 기록했습니다.",
  "I took the project beyond a prototype and released the complete service flow, including location data, TMAP routes, weather, 3D interactions, records, and sharing.": "위치 설정부터 결과 확인까지 전 과정을 실제로 이용할 수 있도록 출시했습니다.",
  "Building a feature was different from shaping an experience": "기능을 만든 뒤에 보인 것들",
  "I initially focused on answering whether ice cream could make it home before melting. Watching people use the app taught me to also consider where they hesitate, what they want to know first, and which moments they want to remember.": "처음에는 녹기 전에 도착할 수 있는지 알려주는 데 집중했습니다. 사람들이 사용하는 모습을 보며 목적지를 고르는 과정과 도착 후 남는 기록까지 다시 설계했습니다.",
  "Next time, I would validate the key assumptions through melting experiments across temperatures and ice cream types, broader usability testing, and measurement of sharing rates and new-user acquisition.": "다음에는 온도와 아이스크림 종류에 따라 녹는 시간을 실험하고 사용성 테스트를 확대하려 합니다. 공유율과 신규 유입도 함께 측정하고 싶습니다.",
  "All projects": "전체 프로젝트",
  "Play the game": "게임 시작하기",
  "Next: Take Wing, Cupid!": "다음 프로젝트 · Take Wing, Cupid!",
  "Co-planning & Creative Direction · 2-person team": "2인 팀 · 공동 기획 및 크리에이티브 디렉션",
  "Aug 2025 · Two weeks": "2025년 8월 · 2주",
  "A fan game created to unofficially promote K-pop group IVE’s IVE SECRET album. I co-planned the game experience with a developer and led creative direction, designing the visual system across characters, backgrounds, titles, obstacles, and promotional graphics.": "IVE의 앨범 IVE SECRET을 알리기 위한 비공식 팬 게임입니다. 개발자와 함께 기획하고 캐릭터와 배경, 타이틀, 장애물, 홍보 그래픽의 시각 디자인을 맡았습니다.",
  "Gameplay — a winged pixel character, cityscape, and arcade obstacles.": "플레이 화면 · 날개 달린 픽셀 캐릭터와 도시 풍경, 장애물",
  "Launch post · 480K views · 2,066 reposts · 2,448 likes · 970 bookmarks": "공개 게시물 · 조회 48만 회 · 재게시 2,066회 · 좋아요 2,448개 · 북마크 970개",
  "Turn an album campaign into participation": "팬들이 직접 참여하는 앨범 캠페인",
  "Let fans choose their favorite member": "좋아하는 멤버를 직접 고르기",
  "Six characters reflected the members’ campaign outfits. Choosing a member, finding familiar references, and sharing a score made fandom knowledge part of the experience.": "앨범 활동 의상을 입힌 캐릭터 여섯 명을 만들었습니다. 좋아하는 멤버를 고르고 익숙한 디테일을 발견하는 순간부터 게임이 시작됩니다.",
  "Turn a technical constraint into an entrance": "첫 탭을 게임의 도입부로",
  "Music required a user tap on iOS. We used that tap as an intro sequence: music starts, then the title appears, giving the necessary interaction a purpose within the game.": "iOS에서는 음악을 재생하려면 먼저 화면을 눌러야 했습니다. 첫 탭에 음악이 흐르고 이어서 타이틀이 나타나도록 연출했습니다.",
  "Build the experience with the developer": "개발자와 함께 경험 설계하기",
  "Over two weeks, I co-planned the game and led creative direction and visual design. We continually balanced campaign relevance, visual quality, feasibility, and the release schedule.": "2주 동안 개발자와 게임을 기획하며 시각 디자인을 총괄했습니다. 앨범과의 연관성, 그래픽의 완성도, 구현 가능성과 공개 일정을 함께 고려했습니다.",
  "Characters & visual assets": "캐릭터와 그래픽",
  "Campaign outfits become six playable pixel characters. The obstacle comparison shows how the visual assets were revised.": "앨범 의상을 여섯 캐릭터의 픽셀 그래픽으로 옮겼습니다. 장애물도 같은 분위기에 맞춰 수정했습니다.",
  "Member-specific Pixel Characters — Six playable characters based on the actual campaign outfits.": "멤버별 픽셀 캐릭터 · 실제 활동 의상을 바탕으로 만든 캐릭터 6종",
  "Obstacle Artwork: Before & After — Graphics refined to fit the campaign’s visual language and the game’s style.": "장애물 수정 전후 · 앨범의 분위기에 맞게 다듬은 그래픽",
  "Title explorations": "타이틀 시안",
  "I explored a temple-inspired world and an Evil Cupid direction, aiming for a classic arcade-game aesthetic in both.": "고전 아케이드 게임의 분위기를 살리기 위해 신전을 배경으로 한 시안과 Evil Cupid 콘셉트를 탐색했습니다.",
  "Clouds & Wings — An early draft combining arcade-game visuals with a temple-inspired concept.": "Clouds & Wings · 신전과 아케이드 그래픽을 결합한 초기 시안",
  "Evil Cupid — A title exploration expressing the Evil Cupid concept through classic arcade-game visuals.": "Evil Cupid · 고전 게임의 문법으로 풀어낸 타이틀 시안",
  "Building the game’s atmosphere": "게임의 분위기 만들기",
  "Pixel typography, wings, and contrasting environments carry the visual identity from the title into the end of a play session.": "픽셀 서체와 날개, 대비가 뚜렷한 배경을 활용해 타이틀부터 게임 종료 화면까지 연결했습니다.",
  "Game-over Screen — Review the score, play again, or share the result.": "게임 종료 화면 · 점수를 확인하고 다시 도전하거나 결과를 공유합니다.",
  "Campaign context, visual process & reflection": "캠페인 배경과 시각 디자인 과정, 회고",
  "Why a Game?": "왜 게임이었을까?",
  "From watching a campaign to playing it": "팬이 직접 플레이하는 캠페인",
  "Fan content often centers on images and videos. To encourage participation in the album campaign, I proposed a playable experience in which fans could choose, play, and share their results, using a web game as the medium.": "이미지와 영상에 익숙한 팬들이 앨범 캠페인에 직접 참여할 방법으로 게임을 선택했습니다.",
  "I translated IVE SECRET’s outfits, imagery, and symbols into characters and environments, preserving the album’s world while giving fans a way to participate in it.": "IVE SECRET의 의상과 이미지, 상징을 게임 속 인물과 배경으로 옮겼습니다.",
  "Visual Direction": "시각 디자인 방향",
  "Reimagining the album as an arcade world": "앨범을 아케이드 게임으로 재해석하기",
  "Rather than reproducing official images, I reinterpreted the album’s visual elements through a retro arcade and pixel aesthetic.": "앨범의 시각 요소를 픽셀 아트로 단순화해 작은 게임 화면에서도 알아볼 수 있게 했습니다.",
  "I translated member-specific campaign outfits into six playable pixel characters, built the title around wings and pixel typography, used contrasting backgrounds to shift the atmosphere, and adapted campaign imagery into obstacles and game objects.": "멤버별 의상에서 출발해 캐릭터 여섯 명을 만들고 배경과 장애물을 같은 스타일로 그렸습니다.",
  "As official material was released over time, a shared visual language kept the characters, backgrounds, titles, and objects consistent. Some assets were created directly; when I used AI-generated drafts, I refined their shapes and details in Photoshop to fit the overall style.": "공식 자료가 순차적으로 공개되는 동안에도 새 그래픽이 기존 요소와 어울리도록 표현 방식을 통일했습니다.",
  "Game World — A pixel-art environment connecting the characters and obstacles.": "게임 세계 · 캐릭터와 장애물을 이어 주는 픽셀 아트 배경",
  "Character Artwork — Illustrated character licenses extending the game’s visual identity.": "캐릭터 일러스트 · 게임의 그래픽을 확장한 캐릭터 라이선스",
  "Results & Reflection": "성과와 회고",
  "Content that fans could participate in and share": "팬들이 플레이하고 공유한 콘텐츠",
  "The launch post recorded 480K views, 2,066 reposts, 2,448 likes, and 970 bookmarks. These are social media metrics for the launch post, not game player counts.": "공개 게시물은 조회 48만 회, 재게시 2,066회, 좋아요 2,448개, 북마크 970개를 기록했습니다. 모두 게시물 반응을 집계한 수치입니다.",
  "After release, I observed fans sharing their scores and replaying to beat them. I learned that fan content can invite more active participation when it offers a reason to choose, a reason to return, and a reason to share.": "공개 후 팬들이 점수를 공유하고 기록을 깨려고 다시 도전하는 모습을 보며 반복 플레이의 동기를 확인했습니다.",
  "In a future version, I would add score saving and a ranking system to support repeat play and competition between fans more directly.": "다음 버전에는 점수 저장과 순위표를 추가해 다시 도전하는 재미를 살리고 싶습니다.",
  "Next: HERO IN EVERYWHERE": "다음 프로젝트 · HERO IN EVERYWHERE",
  "ADDITIONAL EXPLORATION": "추가 작업",
  "World Cone — A Toast to Your Everyday Wins": "World Cone — 일상의 작은 성공을 위한 건배",
  "Solo · Concept, Packaging & Art Direction": "개인 작업 · 콘셉트, 패키지 디자인, 아트 디렉션",
  "Daehong Communications Competition · Visual Category": "대홍기획 공모전 · 비주얼 부문",
  "A packaging and campaign concept that turns an ice cream cone into a small trophy for everyday achievements. I independently developed the concept, packaging design, and campaign visuals, using AI-generated imagery to visualize the proposed experience.": "아이스크림 콘을 일상의 작은 성취를 기념하는 트로피로 만든 패키지와 캠페인 제안입니다.",
  "Campaign concept — packaging, a shared toast, and the proposed experience. Click to view full size.": "캠페인 보드 · 패키지와 함께 건배하는 장면을 담았습니다. 클릭하면 크게 볼 수 있습니다.",
  "A small trophy for everyday wins": "일상의 성취를 위한 작은 트로피",
  "The proposed lower wrapper unfolds into a stand, allowing the cone to sit upright like a trophy. Star details are designed to meet when two cones touch, turning an everyday dessert into a shared moment of celebration.": "포장지 아래쪽을 펼치면 받침대가 되어 콘을 트로피처럼 세울 수 있도록 구상했습니다.",
  "Warm lighting, gold accents, and a consistent composition give the original and premium flavors a shared visual direction while retaining their individual packaging colors.": "따뜻한 조명과 금색 장식, 일관된 구도로 오리지널과 프리미엄 제품을 한 시리즈로 묶었습니다.",
  "Original — red & blue": "오리지널 · 빨강과 파랑",
  "Apple Pie — red & gold": "애플파이 · 빨강과 금색",
  "Chocolate Brownie — brown & gold": "초콜릿 브라우니 · 갈색과 금색",
  "My role & AI workflow": "역할과 AI 활용 과정",
  "Concept Development · Packaging Design · Art Direction · AI Image Generation": "콘셉트 기획 · 패키지 디자인 · 아트 디렉션 · AI 이미지 생성",
  "I used ChatGPT to generate packaging mockups and scene imagery, directing the visual approach across the product series and campaign. These images communicate a proposed design; they are not photographs of manufactured products. This was an independent competition entry, not commissioned work for LOTTE.": "제품별 패키지와 캠페인의 시각적 방향을 정하고 ChatGPT로 목업과 연출 이미지를 생성했습니다. 이미지는 디자인 제안을 보여주는 시안입니다. 롯데의 의뢰 없이 개인 자격으로 공모전에 출품했습니다.",
  "Interactive Web Design & Development": "인터랙티브 웹 디자인 및 개발",
  "Oct 2026": "2026년 10월",
  "A map-based fan concept that turns IVE’s campaign locations, member stories, and tour stops into an interactive discovery experience. Fans can explore pixel heart pins, search by place or member, and open photographs, teaser videos, and posters from a connected detail panel.": "IVE의 캠페인 촬영지와 멤버들의 이야기, 투어 장소를 지도 위에서 탐색하는 팬 프로젝트입니다.",
  "Discover a place on the map, then explore its story and campaign media.": "지도에서 장소를 발견하고 관련 이야기와 캠페인 콘텐츠를 살펴보세요.",
  "Explore HERO IN EVERYWHERE": "HERO IN EVERYWHERE 둘러보기",
  "01 — Concept": "01 — 콘셉트",
  "Turn scattered campaign references into places to explore": "흩어진 캠페인 자료를 장소로 연결하기",
  "Rather than presenting campaign content as a static feed, the tracker connects it to a map. Seoul is the starting point, with regional and worldwide views extending discovery to member stories and tour locations.": "각 콘텐츠에 위치를 연결해 팬들이 지도를 움직이며 관심 있는 장소부터 자유롭게 탐색하도록 했습니다.",
  "02 — Visual & Interaction Design": "02 — 시각 및 인터랙션 디자인",
  "A pixel interface with a clear exploration loop": "다음 행동이 분명한 픽셀 인터페이스",
  "Fluorescent yellow, hot pink, dark panels, and pixel heart markers reinterpret the campaign’s hero imagery as a playful search interface. Map pins, filters, search, and the place list work together so fans can move from discovery to a selected location and its media.": "형광 노랑과 핫핑크, 어두운 패널과 픽셀 하트 마커로 캠페인의 분위기를 지도에 담았습니다.",
  "The interface supports Korean and English, with mobile navigation between the map, all pins, and the selected place.": "한국어와 영어를 지원합니다. 모바일에서는 지도와 전체 핀 목록, 선택한 장소의 상세 화면을 오갈 수 있습니다.",
  "03 — Implementation": "03 — 구현",
  "Connect the map and the content": "지도와 콘텐츠 연결하기",
  "Built as a static website with Leaflet and OpenStreetMap. Location selection links the map, list, and detail panel; media opens in expandable views, while regional controls make it possible to explore beyond Seoul.": "Leaflet과 OpenStreetMap으로 정적 웹사이트를 만들었습니다. 장소를 선택하면 지도와 해당 장소의 콘텐츠가 함께 바뀝니다.",
  "Worldwide exploration connects regional stories and tour stops in the same interface.": "세계 지도에서 지역별 이야기와 투어 장소를 한 흐름으로 살펴볼 수 있습니다.",
  "Next: World Cone": "다음 프로젝트 · World Cone",
  "Open menu": "메뉴 열기",
  "Close menu": "메뉴 닫기",
  "Primary navigation": "주 메뉴",
  "Portfolio section": "포트폴리오",
  "Close": "닫기",
  "Choose a project": "프로젝트 선택",
  "Project navigation": "프로젝트 이동",
  "Project details": "프로젝트 상세",
  "Design shift": "설계 방향의 변화",
  "Proposed reading sequence": "독서 과정",
  "Open full-resolution World Cone campaign board": "World Cone 캠페인 보드 크게 보기"
};
  const header = document.querySelector('.site-header');
  const controls = document.createElement('div');
  controls.className = 'translation-controls';
  controls.innerHTML = `
    <button type="button" aria-pressed="false" aria-label="Translation Mode" title="Translation Mode">
      <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.7" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">
        <path d="M2 5h13M8.5 2v3M12 5c-1 6-5 10-10 12M5 9c1 2 3 5 6 6M12 22l5-13 5 13M14 18h6"/>
      </svg>Translate
    </button>
    <select hidden aria-label="Translate into"></select>
    <div hidden class="translation-hint" role="status"></div>`;
  header.prepend(controls);
  const toggle = controls.querySelector('button');
  const select = controls.querySelector('select');
  const hint = controls.querySelector('.translation-hint');
  const popup = document.createElement('div');
  popup.className = 'tr-window';
  popup.hidden = true;
  popup.setAttribute('role','dialog');
  popup.setAttribute('aria-label','Translation');
  popup.innerHTML = `    <div class="tr-bar">
      <span class="tr-grip" aria-hidden="true">⠿</span>
      <span>English</span>
      <svg width="18" height="18" viewBox="0 0 24 24" aria-hidden="true"><path d="M3 12h17m-6-6 6 6-6 6"/></svg>
      <select aria-label="Translate into"></select>
      <button type="button" aria-label="Close translation" title="Close (Esc)" data-action="close">
        <svg viewBox="0 0 24 24"><path d="m6 6 12 12M18 6 6 18"/></svg>
      </button>
    </div>
    <div class="tr-output" dir="auto" aria-live="polite"></div>
    <div class="tr-tools">
      <button type="button" aria-label="Listen" title="Listen" data-action="speak">
        <svg viewBox="0 0 24 24"><path d="M3 9v6h4l5 4V5L7 9zM16 8q4 4 0 8M19 5q7 7 0 14"/></svg>
      </button>
      <span role="status"></span>
      <button type="button" aria-label="Copy translation" title="Copy translation" data-action="copy">
        <svg viewBox="0 0 24 24"><rect x="8" y="8" width="12" height="13" rx="2"/><path d="M5 16H4a1 1 0 0 1-1-1V4a1 1 0 0 1 1-1h10a1 1 0 0 1 1 1v1"/></svg>
      </button>
    </div>
`;
  const output = popup.querySelector('.tr-output');
  const status = popup.querySelector('[role=status]');
  const bar = popup.querySelector('.tr-bar');
  const language = bar.querySelector('select');
  const speak = popup.querySelector('[data-action=speak]');
  const copy = popup.querySelector('[data-action=copy]');
  const icon = document.createElement('button');
  icon.type = 'button';
  icon.className = 'tr-icon';
  icon.hidden = true;
  icon.title = 'Translate selection';
  icon.setAttribute('aria-label', icon.title);
  icon.append(toggle.querySelector('svg').cloneNode(true));
  document.body.append(icon, popup);

  function place(node, x, y) {
    const edge = 12;
    node.style.left = Math.max(edge, Math.min(x, document.documentElement.clientWidth - node.offsetWidth - edge)) + 'px';
    node.style.top = Math.max(edge, Math.min(y, innerHeight - node.offsetHeight - edge)) + 'px';
  }
  function align(node, r) {
    const y = r.bottom + 8;
    const above = r.top - node.offsetHeight - 8;
    place(node, node === icon ? r.right + 5 : r.left, y + node.offsetHeight < innerHeight - 12 || above < 12 ? y : above);
  }
  let drag, moved, utterance;
  bar.onpointerdown = e => {
    if (e.target.closest('button,select') || e.button) return;
    bar.setPointerCapture(e.pointerId);
    drag = [e.clientX - popup.offsetLeft, e.clientY - popup.offsetTop];
  };
  bar.onpointermove = e => {
    if (!drag) return;
    moved = true;
    place(popup, e.clientX - drag[0], e.clientY - drag[1]);
  };
  bar.onlostpointercapture = () => { drag = null; };
  copy.onclick = async () => {
    try {
      await navigator.clipboard.writeText(output.textContent);
      status.textContent = 'Copied';
    } catch { status.textContent = 'Select text to copy'; }
  };
  function stopAudio() {
    if (utterance) speechSynthesis.cancel();
    utterance = null;
    speak.setAttribute('aria-label', 'Listen');
    speak.title = 'Listen';
  }
  speak.hidden = !window.speechSynthesis;
  speak.onclick = () => {
    if (utterance) return stopAudio();
    const line = new SpeechSynthesisUtterance(output.textContent);
    line.lang = output.lang;
    line.onend = line.onerror = () => {
      if (utterance === line) stopAudio();
    };
    utterance = line;
    speak.title = 'Stop';
    speak.setAttribute('aria-label', 'Stop');
    speechSynthesis.speak(line);
  };

  const languages = 'ko ja zh zh-Hant es fr de it pt ru ar hi vi th id tr nl pl uk sv da fi no cs el he hu ro bg hr sk sl lt lv et bn ta te mr kn gu ml fa ur ms fil sw'.split(' ');
  const available = new Set(['ko']);
  const options = targetLanguage => ({ sourceLanguage: 'en', targetLanguage });
  const preferred = navigator.languages.map(locale => {
    const tag = new Intl.Locale(locale);
    return tag.language === 'zh' && tag.maximize().script === 'Hant' ? 'zh-Hant' : tag.language;
  });
  const languageName = code => new Intl.DisplayNames([code], {type:'language'}).of(code);
  select.add(new Option('한국어', 'ko'));
  if (window.Translator?.availability) {
    Promise.all(languages.slice(1).map(async code => {
      try {
        if (await Translator.availability(options(code)) !== 'unavailable') available.add(code);
      } catch { /* Unsupported language pair. */ }
    })).then(() => {
      for (const code of languages.slice(1)) {
        if (available.has(code)) select.add(new Option(languageName(code), code));
      }
      if (!enabled) select.value = preferred.find(code => available.has(code)) || 'ko';
    });
  }

  let enabled = false, engine, hintTimer, generation = 0;
  const cache = new Map();
  const sources = new WeakMap();
  const normalize = text => text.trim().replace(/\s+/g, ' ');
  // Preserve the original text and layout, separating only mixed text and line breaks.
  window.prepareTranslations = root => {
    const walker = document.createTreeWalker(root, NodeFilter.SHOW_TEXT);
    const nodes = [];
    while (walker.nextNode()) {
      const node = walker.currentNode;
      if (Object.hasOwn(translations, normalize(node.data)) &&
          !node.parentElement.closest('script,style,svg,[data-translate]')) nodes.push(node);
    }
    for (const node of nodes) {
      let target = node.parentElement;
      if (target.childNodes.length > 1) {
        target = document.createElement('span');
        node.replaceWith(target);
        target.append(node);
      }
      sources.set(target, normalize(node.data));
      target.dataset.translate = '';
      if (enabled && !target.closest('a,button,summary')) target.tabIndex = 0;
    }
    dismiss();
  };

  function announce(message, delay = 3200) {
    clearTimeout(hintTimer);
    hint.textContent = message;
    hint.hidden = false;
    if (delay) hintTimer = setTimeout(() => hint.hidden = true, delay);
  }
  async function configure() {
    const version = ++generation;
    dismiss();
    engine?.destroy();
    engine = null;
    cache.clear();
    hint.hidden = true;
    select.hidden = !enabled;
    toggle.setAttribute('aria-pressed', String(enabled));
    for (const el of document.querySelectorAll('[data-translate]')) {
      if (!el.closest('a,button,summary')) {
        if (enabled) el.tabIndex = 0;
        else el.removeAttribute('tabindex');
      }
    }
    if (!enabled) return;
    if (select.value !== 'ko') {
      announce('Preparing translation…', 0);
      try {
        const translator = await Translator.create({
          ...options(select.value),
          monitor(m) {
            m.addEventListener('downloadprogress', e => {
              if (version === generation) announce('Downloading language · ' + Math.round(e.loaded * 100) + '%', 0);
            });
          }
        });
        if (version !== generation) return translator.destroy();
        engine = translator;
      } catch {
        if (version !== generation) return;
        enabled = false;
        configure();
        select.value = 'ko';
        announce('Language unavailable. Try again or use 한국어.');
        return;
      }
    }
    const touch = matchMedia('(hover: none)').matches;
    announce(select.value === 'ko' ? (touch ? '영문을 탭한 뒤 번역 아이콘을 누르세요.' : '영문을 드래그한 뒤 번역 아이콘을 누르세요.') :
      (touch ? 'Tap text, then the translate icon.' : 'Select text, then click the translate icon.'));
  }
  toggle.onclick = () => { enabled = !enabled; configure(); };
  select.onchange = configure;

  let current, request = 0, timer, partialEngine;
  function dismiss() {
    clearTimeout(timer);
    request++;
    stopAudio();
    current = null;
    moved = false;
    popup.hidden = icon.hidden = true;
  }
  popup.querySelector('[data-action=close]').onclick = () => {
    dismiss();
    getSelection().removeAllRanges();
  };
  function offer(item) {
    dismiss();
    current = item;
    hint.hidden = true;
    icon.hidden = false;
    align(icon, item.end);
  }
  function selectionItem() {
    const selection = getSelection();
    if (!selection.rangeCount || selection.isCollapsed) return;
    const range = selection.getRangeAt(0);
    const root = document.body.classList.contains('is-open') ? document.querySelector('.expanded-content') : document.querySelector('#home');
    if (!root.contains(range.commonAncestorContainer)) return;
    const text = normalize(selection.toString());
    if (!text) return;
    const parts = [...root.querySelectorAll('[data-translate]')].filter(el => range.intersectsNode(el) && el.getClientRects().length).map(el => sources.get(el));
    const rects = range.getClientRects();
    if (!rects.length) return;
    return {text, parts, rect:range.getBoundingClientRect(), end:rects[rects.length - 1]};
  }
  function whole(el) {
    const rect = el.getBoundingClientRect();
    return {text:sources.get(el), parts:[sources.get(el)], rect, end:rect, el};
  }
  async function render() {
    const item = current;
    if (!item) return;
    const id = ++request;
    stopAudio();
    icon.hidden = hint.hidden = true;
    popup.hidden = false;
    language.replaceChildren(...[...select.options].map(o => o.cloneNode(true)));
    language.value = select.value;
    status.textContent = '';
    output.lang = select.value;
    output.textContent = 'Translating…';
    speak.disabled = copy.disabled = true;
    if (!moved) align(popup, item.rect);
    const {text, parts} = item;
    let result, note = '';
    try {
      if (select.value === 'ko') {
        result = translations[text];
        if (!result && parts.length && normalize(parts.join(' ')) === text) result = parts.map(p => translations[p]).join('\n');
        if (!result && window.Translator) {
          try {
            if (!partialEngine) {
              status.textContent = '한국어 번역 준비 중…';
              partialEngine = await Translator.create(options('ko'));
            }
            if (id !== request) return;
            result = await partialEngine.translate(text);
          } catch { /* Use the surrounding portfolio copy when available. */ }
        }
        if (!result && parts.length) {
          note = '선택한 부분이 포함된 문단 전체';
          result = parts.map(p => translations[p]).join('\n');
        }
      } else {
        if (!cache.has(text)) cache.set(text, engine.translate(text));
        result = await cache.get(text);
      }
    } catch { if (id === request) cache.delete(text); }
    if (id !== request) return;
    output.textContent = result || 'Translation unavailable';
    status.textContent = note;
    speak.disabled = copy.disabled = !result;
    output.scrollTop = 0;
    if (moved) place(popup, popup.offsetLeft, popup.offsetTop);
    else align(popup, item.rect);
  }
  icon.onmousedown = e => e.preventDefault();
  icon.onclick = () => {
    render();
    popup.querySelector('[data-action=close]').focus({preventScroll:true});
  };
  language.onchange = async () => {
    const item = current;
    select.value = language.value;
    await configure();
    if (!enabled || !item || current) return;
    current = item;
    render();
  };
  function inside(el) { return popup.contains(el) || icon.contains(el) || controls.contains(el); }
  document.addEventListener('pointerdown', e => {
    if (enabled && !inside(e.target)) {
      if (!popup.hidden) getSelection().removeAllRanges();
      dismiss();
    }
  }, true);
  document.addEventListener('selectionchange', () => {
    if (!enabled || !popup.hidden) return;
    clearTimeout(timer);
    timer = setTimeout(() => {
      if (!enabled || !popup.hidden) return;
      const item = selectionItem();
      if (item) offer(item);
      else if (!current?.el) dismiss();
    }, 120);
  });
  document.addEventListener('click', e => {
    if (!enabled || inside(e.target)) return;
    const item = selectionItem();
    const el = e.target.closest('[data-translate]');
    if (item) {
      e.preventDefault();
      e.stopPropagation();
      offer(item);
    } else if (el && (e.pointerType === 'touch' || e.pointerType === 'pen' || matchMedia('(hover:none)').matches)) {
      e.preventDefault();
      e.stopPropagation();
      offer(whole(el));
    }
  }, true);
  document.addEventListener('keydown', e => {
    if (!enabled) return;
    if (e.key === 'Escape' && (current || !hint.hidden)) {
      e.stopPropagation();
      hint.hidden = true;
      dismiss();
      getSelection().removeAllRanges();
      return;
    }
    if (inside(e.target)) return;
    const el = e.target.closest('[data-translate]');
    if ((e.metaKey || e.ctrlKey) && e.shiftKey && e.key.toLowerCase() === 'y') {
      const item = selectionItem() || current;
      if (!item) return;
      e.preventDefault();
      current = item;
      render();
    } else if (el && e.key === 'Enter' && !el.closest('a,button,summary')) {
      e.preventDefault();
      current = whole(el);
      render();
    }
  }, true);
  document.addEventListener('scroll', e => {
    if (!popup.contains(e.target) && popup.hidden) dismiss();
  }, true);
  window.addEventListener('resize', () => {
    if (!popup.hidden) place(popup, popup.offsetLeft, popup.offsetTop);
    else dismiss();
  });
  window.prepareTranslations(document.querySelector('#home'));
})();
