(() => {
  const translations = {
  "I’m a maker exploring new ways to experience and interact with the world through art, design, and technology.": "예술, 디자인, 기술을 통해 세상을 경험하고 상호작용하는 새로운 방식을 탐구하는 창작자입니다.",
  "Hello!": "안녕하세요.",
  "I’m a maker working across design, technology, and pop culture. I turn playful ideas into things people can use.": "디자인과 기술, 대중문화를 오가며 재밌는 아이디어를 사람들이 직접 써볼 수 있는 형태로 만드는 메이커 박세빈입니다.",
  "My taste falls somewhere between pop culture and minimalism. I love the games I grew up with, odd little objects, and familiar things that feel a little strange.": "제 취향은 팝 컬처와 미니멀리즘 사이 어딘가에 있습니다. 어릴 적 즐기던 게임, 엉뚱한 소품, 익숙한데 어딘가 낯선 것들을 좋아합니다.",
  "I use AI to explore ideas and build things I can try out for myself.": "아이디어를 탐색하고 직접 작동하는 형태로 만들어 보는 과정에서 AI를 활용합니다.",
  "I use ChatGPT to question my assumptions, compare ideas, and imagine how people might respond to each one.": "ChatGPT와 대화하며 당연하게 여긴 전제를 되짚습니다. 여러 콘셉트를 비교하고 사용자가 어떻게 반응할지 시나리오를 쓰면서 작업 방향을 좁혀 갑니다.",
  "I sketch out each screen and describe how it should behave. With Codex, I can build a working web prototype and try the interactions myself, even when the technology is new to me.": "화면과 동작을 구체적으로 정의하고 Codex의 도움을 받아 구현합니다. 처음 접하는 기술도 작동하는 웹 프로토타입으로 만들어 직접 조작해 봅니다.",
  "Art direction": "시각 방향 잡기",
  "For World Cone, I chose the shape of the packaging, the lighting, and the composition before generating the images with AI. For 21st Century Girl, I placed each light in the room and moved around to see how the poster looked from different angles.": "World Cone에서는 패키지의 형태와 조명, 구도를 정한 뒤 AI로 연출 이미지를 만들었습니다. 21st Century Girl에서는 방 안에 조명을 하나씩 배치하고, 직접 시점을 옮겨 가며 포스터가 어떻게 보이는지 확인했습니다.",
  "I make the final design decisions.": "최종 디자인은 제가 결정합니다.",
  "I set the concept and visual direction, design the interactions, and review the results. When movement matters, I usually start with code so I can try things out and refine the motion as I go.": "콘셉트와 시각적 방향을 정하고, 상호작용을 설계하고, 결과물을 검토하는 일은 제가 맡습니다. 특히 움직임이 중요한 작업에서는 이미지나 영상으로 장면을 먼저 만들기보다, 코드로 구현해 직접 조작하며 다듬는 편입니다.",
  "A 3D showroom for a poster calendar. Explore the objects in the room to get to know the person who lives there.": "포스터 달력을 소개하는 3D 웹 쇼룸입니다. 방 안의 물건을 하나씩 만져 보며 그곳에 사는 사람의 취향을 발견할 수 있습니다.",
  "How would we read if words could float free of paper and screens?": "종이나 화면에 묶인 글이 공기 중에 떠오른다면, 우리는 어떻게 읽게 될까요?",
  "A pixel art fighting game inspired by concept photos of the K-pop group IVE.": "케이팝 걸그룹 아이브의 콘셉트 사진에서 출발한 픽셀 아트 대전 게임입니다.",
  "A playful mini app that tells you whether you’ll make it home before your ice cream melts.": "아이스크림이 녹기 전에 집에 도착할 수 있을지 알려주는 귀여운 미니앱입니다.",
  "An arcade game that lets fans take part in an album launch.": "팬들이 앨범 캠페인에 직접 참여할 수 있도록 만든 아케이드 게임입니다.",
  "An ice cream cone that doubles as a trophy for everyday wins.": "일상의 작은 성취를 기념하는 트로피 모양의 아이스크림 패키지입니다.",
  "I built this 3D showroom to introduce a 2027 poster calendar. I wanted visitors to come across it as they explored the room and picture it hanging on their own wall.": "2027년 포스터 달력을 홍보하기 위해 만든 3D 웹 쇼룸입니다. 방문자가 방을 구경하다 자연스럽게 달력을 발견하고, 자기 방에 걸어 둔 모습을 상상할 수 있도록 했습니다.",
  "Who lives here?": "이 방에는 누가 살고 있을까?",
  "In an interview, the artists who designed Miles Morales’s bedroom described imagining his story before designing the space. That stayed with me. I pictured a student who sings and plays keyboards in a band after school. I put records and an amp where she listens to music, a handheld console within reach of her pillow, and the poster calendar on the wall she faces every time she sits down to play.": "마일스 모랄레스의 방을 만든 제작진의 인터뷰에서, 공간을 설계하기 전에 인물의 이야기를 먼저 상상한다는 점이 기억에 남았습니다. 저도 방과 후 밴드에서 노래하고 건반을 연주하는 학생의 하루를 그려 봤습니다. 음악을 듣는 자리에는 LP와 앰프를, 잠들기 전 손이 닿는 베개 옆에는 휴대용 게임기를 두었습니다. 포스터 달력은 건반 앞에 앉으면 매일 눈에 들어오는 벽에 걸었습니다.",
  "From exploring the room to writing a New Year’s letter": "방을 둘러보다 새해 편지를 쓰기까지",
  "Visitors can flip through a photo album, switch between day and night, and draw a New Year’s message. Tapping the stationery lets them write down a wish for the year ahead, decorate it with stickers, and share it with a friend.": "사진첩을 펼쳐 보고, 낮과 밤을 바꿔 보고, 새해 메시지를 뽑을 수 있습니다. 편지지를 누르면 새해 소망을 쓰고 스티커로 꾸민 뒤 친구에게 공유할 수 있습니다.",
  "From floor plan to lighting": "평면도에서 시작해 방의 빛까지",
  "I drew a floor plan, then used simple 3D shapes to block out the furniture. This let me check the scale of each piece and see how much room there was to move around. I then modeled the furniture and smaller objects in detail, applied materials and textures, and adjusted the lighting and colors across the room.": "먼저 평면도를 그리고 단순한 입체 도형으로 가구의 크기와 동선을 확인했습니다. 그다음 가구와 소품의 형태를 구체화하고 재질과 질감을 입혔습니다. 마지막으로 방 전체의 색감과 조명을 조정했습니다.",
  "I modeled the room with Codex, then used Antigravity and Neon to add ways for visitors to interact with the space and share what they made.": "Codex와 함께 3D 공간을 모델링하고, 이후 Antigravity와 Neon을 활용해 방 안에서 즐기고 공유할 수 있는 기능을 더했습니다.",
  "Imagining the future of reading with air-filled pages": "공기를 담은 책장으로 상상해 본 독서의 미래",
  "What if information could float free of paper and screens?": "정보가 종이나 화면에서 벗어난다면?",
  "Airbook is a design study that imagines what words and images might look like if they were free to move beyond a fixed surface. Looking for a way to read without holding a book led me to air. Once I had imagined pages that changed shape as they filled and emptied, I began to explore how those pages and a reader might respond to each other.": "Airbook은 글과 그림이 고정된 물체에서 벗어나면 어떤 모습일지 상상한 디자인 연구입니다. 책을 손에 들지 않고도 읽을 방법을 찾다가 공기를 떠올렸습니다. 공기가 드나들며 모양을 바꾸는 책장을 구상한 뒤, 그 책장과 독자가 어떻게 반응을 주고받을지 탐색했습니다.",
  "Why do e-books still look like printed books?": "화면으로 옮겨 온 책은 왜 여전히 종이책을 닮았을까?",
  "Even on a screen, we divide text into pages and swipe to turn them. The materials have changed, yet the gestures of reading a printed book are still with us.": "전자책에서도 글은 한 페이지씩 나뉘고, 우리는 화면을 쓸어 다음 장으로 넘어갑니다. 책을 이루는 재료가 달라졌는데도 읽는 방식에는 종이책의 흔적이 남아 있습니다.",
  "I wanted to keep the time we spend reading and thinking while changing where words appear and what form they take.": "글을 직접 읽고 생각하는 시간은 그대로 두고, 글이 놓이는 자리와 형태를 바꿔 보고 싶었습니다.",
  "How could we free information from the objects that hold it?": "물체에 갇힌 정보를 어떻게 풀어낼 수 있을까?",
  "Could we read without holding a book?": "책을 손으로 받치지 않고도 읽을 수 있을까?",
  "First hypothesis": "첫 번째 가설",
  "I imagined an air-filled page floating in front of the reader.": "공기를 담은 책장이 눈앞에 떠오르는 장면을 상상했습니다.",
  "From adding features to rethinking the book": "기능을 더하다가 책의 형태 자체를 묻기까지",
  "I built a web prototype of an e-book that adapted its content to the reader’s level of understanding. I also explored books that let readers share emotional reactions and traces of their reading, and a book that grew with its reader.": "독자의 이해도에 따라 내용이 달라지는 전자책을 웹으로 구현했습니다. 감정과 독서 흔적을 공유하는 책, 독자와 함께 성장하는 책도 구상했습니다.",
  "In every version, the words were still confined to a screen. I began to reconsider the object that held them.": "아이디어를 바꿔도 글은 여전히 고정된 화면 안에 있었습니다. 그래서 글을 담는 물체 자체를 다시 생각해 보기로 했습니다.",
  "As I pictured reading hands-free, I became interested in thin membranes that could hold air, like an airbag. I linked inflation to the start of a reading session and deflation to its end.": "손을 자유롭게 한 채 읽는 모습을 상상하다 에어백처럼 공기를 담을 수 있는 얇은 막에 주목했습니다. 막이 부풀고 가라앉는 움직임을 독서의 시작과 끝에 연결했습니다.",
  "Once I imagined a floating page, I had to decide how close it should be. I storyboarded a page that follows changes in posture and turns in response to a glance, a breath, or a gesture. I used a WebGL mockup to explore how the page might inflate and turn.": "공중에 떠 있는 책장을 구상하고 나니 독자와의 거리가 새로운 질문이 됐습니다. 독자가 자세를 바꾸면 책장이 따라오고, 시선과 호흡, 손짓으로 다음 장을 불러오는 장면을 스토리보드로 그렸습니다. WebGL 목업으로는 책장이 부풀고 넘어가는 움직임을 시험했습니다.",
  "I used this scenario to ask how changing the materials and shape of a book could change the way we position our bodies and read.": "이 시나리오를 바탕으로 책의 재료와 형태가 바뀌면 독자의 몸과 읽는 방식도 어떻게 달라질지 논의했습니다.",
  "Floating pages and letters formed by air pressure are speculative ideas. The WebGL mockup lets you explore their movement on screen.": "공중에 뜨는 책장과 공압으로 글자를 표현하는 표면은 미래를 가정한 시나리오입니다. WebGL 목업에서는 그 움직임을 화면 위에서 체험할 수 있습니다.",
  "The digital prototype shows a page inflating, responding to touch, turning, and settling back down.": "책장이 부풀어 오르고, 손에 반응하고, 넘어가고, 다시 가라앉는 과정을 디지털 프로토타입으로 시각화했습니다.",
  "Choose a stage from 1 to 5. Drag to rotate the page or double-click to reset the view. In Tactile Reading, press the page to see how it responds. A still image appears if WebGL is unavailable.": "1~5단계를 선택하세요. 드래그하면 회전하고 두 번 클릭하면 시점이 초기화됩니다. 촉각 읽기 단계에서는 책장을 눌러 보세요. WebGL을 지원하지 않으면 콘셉트 이미지가 표시됩니다.",
  "I presented this research at the Korean Society of Design Science’s undergraduate design conference on November 28, 2026, at Yonsei University’s International Campus.": "2026년 11월 28일 연세대학교 국제캠퍼스에서 열린 한국디자인학회 학부생 디자인 학술대회에서 연구를 발표했습니다.",
  "A pixel art fighting game inspired by concept photos of the K-pop group IVE": "케이팝 걸그룹 아이브의 콘셉트 사진에서 출발한 픽셀 아트 대전 게임",
  "I took cues from each member’s expression and outfit to imagine six distinct fighting styles. Players can choose a fighter and put those styles to the test.": "사진 속 여섯 멤버의 표정과 의상에서 각기 다른 전투 스타일을 상상하고, 플레이어가 직접 캐릭터를 골라 대결할 수 있게 만들었습니다.",
  "One object per screen": "화면 하나에 사물 하나",
  "My early AI-generated layouts repeated the same cards and buttons. Very little about them felt specific to the game. I wanted players to recognize the dojo even in the menus, so I chose a physical object for each screen based on what players needed to do there.": "AI로 만든 초기 화면은 비슷한 크기의 카드와 버튼이 반복돼 게임 특유의 분위기가 잘 드러나지 않았습니다. 메뉴만 봐도 무술 도장이 떠오르도록, 화면마다 기능에 어울리는 사물을 하나씩 정했습니다.",
  "An open book gives players room to compare fighters. A martial arts manual explains their moves, and a scroll displays the results of each match.": "캐릭터를 고를 때는 두 인물을 비교할 수 있도록 책을 펼쳤습니다. 기술 설명은 무술 교본에, 경기 결과는 말아 올릴 수 있는 족자에 담았습니다.",
  "I created reusable components for headings, dividers, and controls in the upper right. A pale yellow button marks the primary action on each screen.": "화면을 만들 때마다 처음부터 다시 그리지 않도록 제목과 구분선, 오른쪽 위 보조 버튼, 가장 중요한 행동을 표시하는 연노란색 버튼을 공통 부품으로 정리했습니다.",
  "The left page gives the selected fighter and their stats room to stand out. The right page holds the six fighters, the CPU opponent selector, and the difficulty settings.": "펼친 책의 왼쪽에는 선택한 캐릭터와 능력치를 크게 보여 주고, 오른쪽에는 여섯 명의 후보와 CPU 상대, 난이도 설정을 모았습니다.",
  "Swipe up on the results screen and the scroll rolls up under your finger.": "경기 결과를 담은 족자는 손가락으로 쓸어 올리면 실제로 말려 올라갑니다.",
  "During playtesting, I kept rolling up the scroll by accident. I narrowed the area where a swipe could start and made it clearer when a score had been submitted.": "직접 플레이해 보니 의도하지 않은 순간에 족자가 말려 올라가는 일이 있었습니다. 스와이프가 시작되는 영역을 좁히고 점수 등록 결과도 더 분명하게 표시했습니다.",
  "I teamed up with a developer to make an unofficial fan game for IVE’s album IVE SECRET. We planned the game together, and I designed the characters, backgrounds, title screen, obstacles, and promotional graphics.": "IVE의 앨범 IVE SECRET을 알리기 위한 비공식 팬 게임입니다. 개발자와 함께 기획하고 캐릭터와 배경, 타이틀, 장애물, 홍보 그래픽의 시각 디자인을 맡았습니다.",
  "Making the first tap part of the opening": "02   첫 탭을 게임의 도입부로",
  "The page changes shape as air flows in and out. I imagined raising and lowering parts of its surface to form letters and images.": "공기가 들어가고 빠지면서 책장의 모양이 달라집니다. 글자와 그림도 표면의 높낮이로 표현할 수 있다고 가정했습니다.",
  "A reader could follow the same words with their eyes and fingertips. I also explored ways to turn a page with a glance, a breath, or a gesture.": "눈으로 읽으면서 손끝으로 표면의 변화를 느낍니다. 시선과 호흡, 몸짓으로 책과 상호작용하는 가능성도 탐색했습니다.",
  "I imagined the page floating at a comfortable reading distance and moving with the reader as they shift position.": "독자가 편하게 볼 수 있는 거리에 페이지가 떠 있고, 자세에 따라 위치가 달라지는 장면을 구상했습니다.",
  "I drew on discursive design to use Airbook as a way to start a conversation about the future of books.": "담론적 디자인을 바탕으로 책의 미래에 대해 질문을 던지는 매개로 Airbook을 제안했습니다.",
  "In my presentation, I drew on Morton’s object-oriented perspective to explore how time might ripple and flow. I imagined a book that could rearrange its contents in response to a reader’s thoughts or bring related information into view.": "발표에서는 모턴의 객체 지향적 관점으로 시간의 파동과 유동성을 살펴봤습니다. 독자의 생각을 반영해 내용이 편집되거나 관련 정보가 떠오르는 장면도 가설로 제안했습니다.",
  "I started out imagining what else an e-book could do and ended up asking what a book could be made of.": "더 많은 기능을 갖춘 전자책을 상상하다가 책 자체가 어떤 형태일 수 있는지 묻게 됐습니다.",
  "I still divide the text into pages and lines. I also need to test whether these interactions help readers stay immersed.": "여전히 페이지를 나누고 글을 줄 단위로 배치하는 관습이 남아 있습니다. 제안한 상호작용이 몰입에 도움이 되는지도 검증이 필요합니다.",
  "Next, I plan to heat-seal sheets of film into a physical model and develop scenarios for different kinds of texts and reading environments. I want to learn what people notice when they can actually touch the pages.": "다음 단계에서는 필름을 열로 접합해 실물 모형을 만들고, 콘텐츠와 독서 환경에 따라 시나리오를 구체화하려 합니다. 직접 만져 본 사람들의 의견을 들어 화면에서 확인하기 어려운 가정을 검증할 계획입니다.",
  "I wanted to see how the six members of IVE would play as fighters, each with a style of her own.": "IVE 멤버 여섯 명의 서로 다른 이미지를 대전 게임의 캐릭터로 옮겨 보고 싶었습니다.",
  "That first experiment grew into an arcade game you can play in a browser.": "첫 실험은 브라우저에서 바로 플레이할 수 있는 아케이드 게임으로 발전했습니다.",
  "I led creative direction and product design, then played through each feature I built with AI to decide what to change.": "크리에이티브 디렉션과 프로덕트 디자인을 맡고, AI로 구현한 기능을 직접 플레이하며 수정했습니다.",
  "I revisited the character selection screen more often than almost any other part of the game.": "게임에서 가장 여러 번 고친 화면 중 하나가 캐릭터 선택 화면입니다.",
  "I originally grouped stats and moves in a standard information panel. As I added more detail, it got harder to focus on the fighter.": "초기에는 능력치와 기술을 일반적인 정보 패널에 담았습니다. 정보가 늘어나면서 정작 선택한 캐릭터에 집중하기 어려워졌습니다.",
  "I adjusted how much space the fighter and the stats took up and tried different orders for making each choice.": "캐릭터와 정보의 비중을 조절하고 조작 순서를 점검하며 레이아웃을 다듬었습니다.",
  "I learned that players need to see which moves are available at a glance, especially in the middle of a fight.": "전투 중에는 그 순간 쓸 수 있는 기술이 바로 보여야 한다는 점을 배웠습니다.",
  "I carried the physical qualities of each object into the way players interact with it.": "사물에서 따온 화면에 실제 물건을 다룰 때의 동작도 연결했습니다.",
  "I kept playing through the results screen until the gesture felt as natural as rolling up paper.": "직접 반복해서 조작하며 두루마리의 생김새와 손동작이 자연스럽게 이어지도록 다듬었습니다.",
  "AI helped me turn ideas into playable prototypes quickly.": "AI의 도움을 받아 아이디어를 빠르게 플레이할 수 있는 상태로 만들었습니다.",
  "I used ChatGPT and Codex to compare approaches, build features, and track down technical problems.": "ChatGPT와 Codex로 구현 방법을 비교하고 기능을 만들면서 기술적인 문제를 찾았습니다.",
  "I set the visual direction and design constraints, reviewed each version, and decided what to change.": "저는 게임의 방향과 디자인 제약을 정하고 생성된 결과를 평가해 수정할 부분을 결정했습니다.",
  "I rolled back changes that made the game feel less responsive or broke its visual consistency.": "시각적 일관성이나 조작감을 해치는 시도는 이전 버전으로 되돌렸습니다.",
  "Playing each version let me feel how a design choice affected the game.": "직접 작동하는 게임에서 디자인이 플레이에 미치는 영향을 확인할 수 있었습니다.",
  "When I asked three people to try the app, they all moved the ice cream pin and missed the search bar. I made the current location the default starting point so they could focus on picking a destination.": "세 명에게 앱을 써 보게 했더니 검색창을 발견하지 못하고 아이스크림 핀을 옮겼습니다. 출발지를 현 위치로 설정하고 목적지 선택에 집중하도록 바꿨습니다.",
  "A single time estimate gave people little reason to share. I added My Fridge and a summer log so they could build a collection of the ice creams they brought home intact.": "한 번 계산한 결과를 공유할 이유는 적었습니다. ‘나의 냉장고’와 여름 기록을 만들어 무사히 가져온 아이스크림을 모을 수 있게 했습니다.",
  "The faster you got home, the less of the melting animation you saw. I kept the arrival estimate visible during the walk and added options to replay the trip or simulate the melting process afterward.": "빨리 도착할수록 녹는 애니메이션을 짧게 본다는 문제가 있었습니다. 이동 중에는 도착 정보를 보여주고, 도착 후에는 여정 다시 보기와 녹는 과정 시뮬레이션을 선택할 수 있게 했습니다.",
  "This screen shows the walk in progress. Replay and simulation are available after arrival.": "이미지는 이동 중 화면입니다. 다시 보기와 시뮬레이션은 본문에서 설명합니다.",
  "I drew six characters in outfits from the album campaign. Fans could pick their favorite member, and spot familiar details before their first flight.": "앨범 활동 의상을 입힌 캐릭터 여섯 명을 만들었습니다. 좋아하는 멤버를 고르고 익숙한 디테일을 발견하는 순간부터 게임이 시작됩니다.",
  "On iOS, players had to tap before the music could start. We made that tap the opening cue. The music starts first, then the title appears.": "iOS에서는 음악을 재생하려면 먼저 화면을 눌러야 했습니다. 첫 탭에 음악이 흐르고 이어서 타이틀이 나타나도록 연출했습니다.",
  "The three arenas, captured in game.": "게임에서 직접 캡처한 라운드별 배경",
  "About": "소개",
  "Works": "프로젝트",
  "AI workflow": "AI 활용법",
  "Linettee Park": "박세빈",
  "Selected Works": "주요 프로젝트",
  "How I use AI.": "AI와 함께 일하는 방식",
  "Explore ideas": "아이디어 탐색",
  "From initial questions to design concepts": "첫 질문에서 디자인 콘셉트까지",
  "Build & prototype": "프로토타입 제작",
  "ABOUT": "소개",
  "SELECTED WORKS": "주요 프로젝트",
  "Selected work across products, character brands, and playful experiences.": "제품과 캐릭터 브랜드, 놀이를 다룬 작업을 소개합니다.",
  "Choose a project below, or scroll to explore them in order.": "프로젝트를 선택하거나 아래로 내려 순서대로 살펴보세요.",
  "← All projects": "← 전체 프로젝트",
  "DECEMBER 2026": "2026년 12월",
  "Spatial Interaction": "공간 인터랙션",
  "Creative Direction": "크리에이티브 디렉션",
  "Interactive Web": "인터랙티브 웹",
  "Speculative Design": "사변적 디자인",
  "Tangible Interaction": "탠저블 인터랙션",
  "NOVEMBER 2026": "2026년 11월",
  "Product Design": "프로덕트 디자인",
  "JULY 2026": "2026년 7월",
  "Development": "개발",
  "AUGUST 2025": "2025년 8월",
  "Game Design": "게임 디자인",
  "Pixel Art": "픽셀 아트",
  "Packaging": "패키지 디자인",
  "Art Direction": "아트 디렉션",
  "AI Imagery": "AI 이미지 제작",
  "OCTOBER 2026": "2026년 10월",
  "A map-based fan experience for discovering IVE’s world through places and stories.": "지도 위의 장소와 이야기를 따라 IVE의 활동을 탐색하는 팬 프로젝트입니다.",
  "Visual Design": "시각 디자인",
  "21st Century Girl — Interactive 3D Showroom": "21st Century Girl — 인터랙티브 3D 쇼룸",
  "Solo · Concept, Creative Direction, Interaction Design & AI-Assisted Development": "개인 작업 · 기획, 크리에이티브 디렉션, 인터랙션 디자인, AI 활용 개발",
  "Dec 2026": "2026년 12월",
  "Live showroom · nighttime view from inside the room.": "실제 쇼룸에서 바라본 밤의 풍경",
  "Explore the 3D showroom ↗": "3D 쇼룸 둘러보기 ↗",
  "Interactive web experience · Released December 24, 2026": "인터랙티브 웹 · 2026년 12월 24일 공개",
  "Concept": "콘셉트",
  "Interaction Design": "인터랙션 디자인",
  "Design & Implementation": "디자인과 구현",
  "↑ All projects": "↑ 전체 프로젝트",
  "Next: Airbook →": "다음 프로젝트 · Airbook →",
  "Speculative Design · Tangible Interaction · HCI": "사변적 디자인 · 탠저블 인터랙션 · HCI",
  "Airbook · speculative concept visualization.": "Airbook 콘셉트 시각화",
  "Project Overview": "프로젝트 개요",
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
  "Design Question": "연구 질문",
  "Starting point": "출발점",
  "Design Process": "디자인 과정",
  "PHASE 01": "01단계",
  "Exploring the future of reading": "독서의 미래 탐색",
  "PHASE 02": "02단계",
  "Rethinking the materiality of books": "책의 물성 다시 생각하기",
  "PHASE 03": "03단계",
  "Discovering air as a design material": "디자인 재료로서의 공기",
  "PHASE 04": "04단계",
  "Developing Airbook": "Airbook 구체화",
  "PHASE 05": "05단계",
  "Developing the academic inquiry": "연구 질문 발전시키기",
  "The Concept": "핵심 아이디어",
  "Pages with a changing physical presence": "물리적 형태가 달라지는 책장",
  "Airbook imagines flexible pages that inflate and contract with air pressure. A page could rise into reading position, communicate through surface relief, and return to a compact state when reading ends.": "공기압에 따라 부풀고 수축하는 책장을 상상했습니다. 페이지의 위치와 표면이 달라지면 글을 읽고 손끝으로 느끼는 방식도 달라집니다.",
  "Core Interactions": "주요 인터랙션",
  "Pneumatic flexible pages": "유연한 공압식 책장",
  "Multisensory interaction": "여러 감각으로 읽기",
  "Adaptive reading distance": "독자에게 맞춰지는 거리",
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
  "Explore the 3D prototype ↗": "3D 프로토타입 실행 ↗",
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
  "A further thread: time and fluidity": "시간과 유동성에 관한 추가 탐색",
  "Academic Outcomes": "연구 성과",
  "2026 DSUS · paper accepted & presented": "2026 DSUS · 논문 채택 및 발표",
  "Presentation authors: Sebeen Park, Eunki Chung.": "발표 저자 · Sebeen Park, Eunki Chung",
  "Design research & digital prototyping": "디자인 연구와 디지털 프로토타이핑",
  "Interactive 3D web mockup, design research documentation, and academic presentation materials.": "인터랙티브 3D 웹 목업, 디자인 연구 기록, 학술 발표 자료를 제작했습니다.",
  "View the DSUS presentation · PDF ↗": "DSUS 발표 자료 보기 · PDF ↗",
  "Reflection": "회고",
  "The key shift was the question itself": "질문을 바꾸면서 달라진 것",
  "Next: ILMIPILSAL →": "다음 프로젝트 · ILMIPILSAL →",
  "Concept · Creative Direction · Product & UX/UI Design · AI-Assisted Development": "기획 · 크리에이티브 디렉션 · 프로덕트 및 UX/UI 디자인 · AI 활용 개발",
  "Platform": "플랫폼",
  "Desktop Web, Mobile Web, PWA": "데스크톱 웹, 모바일 웹, PWA",
  "Tools": "사용 도구",
  "一美必殺 — Looks Can Kill · title screen.": "一美必殺 — Looks Can Kill · 타이틀 화면",
  "Play the Game ↗": "게임 시작하기 ↗",
  "6 fighters · CPU & online battles · Desktop, mobile & PWA · 4 languages": "캐릭터 6명 · CPU 및 온라인 대전 · PC, 모바일, PWA · 4개 언어",
  "Overview": "개요",
  "What if a concept photo became a fighting game?": "콘셉트 사진이 대전 게임이 된다면?",
  "Concept & Art Direction": "콘셉트와 아트 디렉션",
  "From visual references to playable characters": "사진 속 인물에서 플레이 가능한 캐릭터로",
  "The initial concept explored a low-poly fighting game. As the project developed, I shifted toward a 2D pixel-art style inspired by classic arcade fighters.": "초기에는 로우 폴리곤 3D를 시도했습니다. 작업을 진행하면서 고전 아케이드 게임의 분위기를 살릴 수 있는 픽셀 아트로 방향을 바꿨습니다.",
  "Each character was designed around a distinct visual identity, with differences in appearance, weapons, abilities, and fighting styles.": "캐릭터마다 외형과 능력, 기술에 차이를 두었습니다.",
  "The challenge was to preserve recognizable character details while translating them into a consistent visual system that worked across portraits, animations, and gameplay.": "작은 픽셀 안에서도 각 멤버를 알아볼 수 있도록 특징을 어디까지 단순화할지 고민했습니다.",
  "Wonyoung · original concept photograph": "원영 · 콘셉트 원본 사진",
  "Rei · original concept photograph": "레이 · 콘셉트 원본 사진",
  "Gaeul · original concept photograph": "가을 · 콘셉트 원본 사진",
  "Yujin · original concept photograph": "유진 · 콘셉트 원본 사진",
  "Liz · original concept photograph": "리즈 · 콘셉트 원본 사진",
  "Leeseo · original concept photograph": "이서 · 콘셉트 원본 사진",
  "IVE concept photographs supplied as visual references. Original photography is not my work.": "시각 자료로 참고한 IVE 콘셉트 사진입니다. 원본 사진은 제가 촬영한 작업물이 아닙니다.",
  "Designing the Player Experience": "플레이 경험 설계",
  "Making character selection the centerpiece": "캐릭터 선택에 집중할 수 있도록",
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
  "Bringing physical interfaces to life": "사물의 움직임을 화면에 담기",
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
  "Working with AI": "AI 활용 과정",
  "Directing, evaluating, and refining": "방향을 정하고 결과를 검토하는 일",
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
  "Before": "변경 전",
  "Set both locations manually.": "출발지와 목적지를 모두 직접 설정",
  "After": "변경 후",
  "Choose a destination; edit the start only when needed.": "목적지만 선택하고 필요할 때 출발지 수정",
  "Give people a reason to share": "공유하고 싶은 기록 만들기",
  "Share a single calculation.": "한 번의 계산 결과 공유",
  "Share a growing collection and progress.": "쌓여 가는 컬렉션과 달성 기록 공유",
  "Reward arriving before it melts": "빨리 도착할수록 더 즐겁게",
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
  "Gameplay — a winged pixel character, cityscape, and arcade obstacles.": "플레이 화면 · 날개 달린 픽셀 캐릭터와 도시 풍경, 장애물",
  "Launch post · 480K views · 2,066 reposts · 2,448 likes · 970 bookmarks": "공개 게시물 · 조회 48만 회 · 재게시 2,066회 · 좋아요 2,448개 · 북마크 970개",
  "Turn an album campaign into participation": "팬들이 직접 참여하는 앨범 캠페인",
  "Let fans choose their favorite member": "좋아하는 멤버를 직접 고르기",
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
  "Open full-resolution World Cone campaign board": "World Cone 캠페인 보드 크게 보기",
  "I tried different paper and wood textures, pixel sizes, and typefaces until the objects felt like they belonged in the same dojo.": "종이와 나무의 질감, 픽셀의 크기, 글꼴 조합을 바꿔 가며 서로 다른 사물이 한 도장에 놓인 것처럼 보이도록 맞췄습니다."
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
  // The translation controls are mounted only for desktop-sized, non-touch-only layouts.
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
  const mobileLayout = matchMedia('(max-width: 700px), (hover: none) and (pointer: coarse)');
  function syncTranslationVisibility() {
    if (mobileLayout.matches) {
      if (enabled) {
        enabled = false;
        configure();
      }
      controls.remove();
      return;
    }
    if (!controls.isConnected) header.prepend(controls);
  }
  mobileLayout.addEventListener('change', syncTranslationVisibility);
  window.prepareTranslations(document.querySelector('#home'));
  syncTranslationVisibility();
})();
