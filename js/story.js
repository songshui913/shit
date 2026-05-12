// 剧情数据：定义每一幕的内容（可扩展为多章节）

const story = [
  {
    background: "教堂十字架.jpg", // 背景图文件名
    characterleft: "李.png",   // 左侧立绘文件名
    speaker: "李",
    text: "他如鸦羽般的黑睫，藏着约旦河的眼眸，双唇殷红如同伊甸园的禁果。",
    next: 1 // 下一幕索引（0=结束）
  },
  {
    background: "教堂十字架.jpg", // 背景图文件名
    characterleft: "李.png",   // 左侧立绘文件名
    speaker: "李",
    text: "恶魔启唇问他。",
    next: 2 // 下一幕索引（0=结束）
  },
  {
    background: "教堂十字架.jpg", // 背景图文件名
    characterleft: "李.png",   // 左侧立绘文件名
    speaker: "李",
    text: "“你许下的第一个愿望是什么？”",
    next: 3 // 下一幕索引（0=结束）
  },
  {
    background: "教堂十字架.jpg", // 背景图文件名
    characterleft: "李.png",   // 左侧立绘文件名
    speaker: "李",
    text: "“至高无上的权利，权倾朝野的地位，千娇百媚的佳人，奇珍异宝应有尽有。”",
    next: 4 // 下一幕索引（0=结束）
  },
  {
    background: "教堂十字架.jpg", // 背景图文件名 
    character: "傅.png",   // 立绘文件名
    characterleft: "李.png",   // 左侧立绘文件名
    speaker: "傅",
    text: "傅匍匐下去",
    next: 5 // 下一幕索引（0=结束）
  },
  {
    background: "教堂十字架", // 背景图文件名
    character: "傅.png",   // 立绘文件名
    characterleft: "李.png",   // 左侧立绘文件名
    speaker: "傅",
    text: "",
    next: 6 // 下一幕索引（0=结束）
  },
  {
    background: "教堂十字架.jpg", // 背景图文件名
    character: "傅.png",   // 立绘文件名
    characterleft: "李.png",   // 左侧立绘文件名
    speaker: "傅",
    text: "“曾位列七天使之首的您为何背弃了上帝与教义，为何翅羽漆黑？”",
    next: 7 // 下一幕索引（0=结束）
  },
  {
    background: "教堂十字架.jpg", // 背景图文件名
    character: "傅.png",   // 立绘文件名
    characterleft : "李.png",   // 立绘文件名
    speaker: "李",
    text: "李却不耐烦地重复自己的问题，不愿回复这样的问题。",
    next: 8 // 下一幕索引（0=结束）
  },
  {
    background: "教堂十字架.jpg", // 背景图文件名
    character: "傅.png",   // 立绘文件名
    characterleft : "李.png",   // 左侧立绘文件名
    speaker: "李",
    text: "“许下你的愿望，其余何必多问？”",
    next: 9 // 下一幕索引（0=结束）
  },
  {
    background: "教堂十字架.jpg", // 背景图文件名
    character: "傅.png",   // 立绘文件名
    characterleft : "李.png",   // 左侧立绘文件名 
    speaker: "傅",
    text: "“只要向您许愿，问题便可以迎刃而解吗？”",
    next: 10 // 下一幕索引（0=结束）
  },
  {
    background: "教堂十字架.jpg", // 背景图文件名
    character: "傅.png",   // 立绘文件名
    characterleft : "李.png",   // 左侧立绘文件名
    speaker: "李",
    text: "“看我的心情。”",
    next: 11 // 下一幕索引（0=结束）
  },
  {
    background: "教堂阳光.jpg", // 背景图文件名
    text: "李身后是教堂绚丽的彩窗，当白日拂照逼仄幽暗的会堂仿佛圣光降临，慈悲的上帝用日光亲柔的吻过每一位信徒。",
    next: 12 // 下一幕索引（0=结束）
  },
  {
    background: "教堂阳光.jpg", // 背景图文件名
    text: "可李立在前方，他漆黑的鸦羽肆无顾忌地漫张，毫无负担甚至愉悦地享受着教皇的跪拜。",
    next: 13 // 下一幕索引（0=结束）
  },
  {
    background: "教堂阳光.jpg", // 背景图文件名
    text: "如今仿佛这个背弃上帝与教义的堕天使才是这间教会的明主，乃至整个神学体系的引领者，接受信徒的虔诚跪拜 ，指引辉煌光明的前路。",
    next: 14 // 下一幕索引（0=结束）
  },
  {
    background: "教堂阳光.jpg", // 背景图文件名
    character: "傅.png",   // 立绘文件名
    speaker: "傅",
    text: "“劳请您心怀慈悲挽救颓圮的教会，高抬贵手拯救倒悬的民众，为此信徒甘愿效仿耶稣。”",
    next: 15 // 下一幕索引（0=结束）
  },
  {
    background: "教堂阳光.jpg", // 背景图文件名
    character: "傅.png",   // 立绘文件名
    speaker: "傅",
    text: "“我愿意在循环往复的日夜里忍受内脏被鹞鹰啃食殆尽，被锈红的铁钉穿过手掌，粗粝的木棒啃食我的血肉，长久地钉于十字架上 ，直至宇宙运转的尽头。”",
    next: 16// 下一幕索引（0=结束）
  },
  {
    background: "教堂阳光.jpg", // 背景图文件名
    character: "傅.png",   // 立绘文件名
    characterleft : "李.png",   // 左侧立绘文件名
    speaker: "李",
    text: "李那双耀金色的双眸用不加掩饰的嘲笑和不屑存存打量着傅。",
    next: 17 // 下一幕索引（0=结束）
  },
  {
    background: "教堂阳光.jpg", // 背景图文件名
    character: "傅.png",   // 立绘文件名
    characterleft : "李.png",   // 左侧立绘文件名
    speaker: "傅",
    text: "傅和中世纪教会的乌木别无二般，缩在白漆的内侧，独自在黑暗中狂舞，全然不知外界的腐朽与千变万化。",
    next: 18 // 下一幕索引（0=结束）
  },
  {
    background: "教堂阳光.jpg", // 背景图文件名
    character: "傅.png",   // 立绘文件名
    characterleft : "李.png",   // 左侧立绘文件名
    speaker: "傅",
    text: "“我愿意在循环往复的日夜里忍受内脏被鹞鹰啃食殆尽，被锈红的铁钉穿过手掌，粗粝的木棒啃食我的血肉，长久地钉于十字架上 ，直至宇宙运转的尽头。”",
    next: 19// 下一幕索引（0=结束）
  },
  {
    background: "教堂阳光.jpg", // 背景图文件名
    character: "傅.png",   // 立绘文件名
    characterleft : "李.png",   // 左侧立绘文件名
    speaker: "李",
    text: "不可。",
    next: 20 // 下一幕索引（0=结束）
  },
  {
    background: "教堂阳光.jpg", // 背景图文件名
    character: "傅.png",   // 立绘文件名
    speaker: "傅",
    characterleft : "李.png",   // 左侧立绘文件名
    text: "“不可？”",
    next: 21 // 下一幕索引（0=结束）
  },
  {
    background: "教堂阳光.jpg", // 背景图文件名
    character: "傅.png",   // 立绘文件名
    characterleft : "李.png",   // 左侧立绘文件名
    speaker: "李",
    text: "“新纪元已然诞生，旧世界颠覆，站在第一线去背叛教义与王庭才是最明智的决定。”",
    next: 22 // 下一幕索引（0=结束）
  },
  {
    background: "教堂阳光.jpg", // 背景图文件名
    character: "傅.png",   // 立绘文件名
    characterleft : "李.png",   // 左侧立绘文件名
    speaker: "李",
    text: "“如果你没有这样的觉悟，何必跪拜一个被上帝驱逐的堕天使。”",
    next: 23 // 下一幕索引（0=结束）
  },
  {
    background: "教堂阳光.jpg", // 背景图文件名
    character: "傅.png",   // 立绘文件名
    characterleft : "李.png",   // 左侧立绘文件名
    speaker: "傅",
    text: "“我别无他法。”",
    next: 24 // 下一幕索引（0=结束）
  },
  {
    background: "教堂阳光.jpg",
    character: "傅.png",
    characterleft : "李.png",
    speaker: "李",
    text: "李却被逗笑了。",
    next: 25 // 下一幕索引（0=结束）
  },
  {
    background: "教堂阳光.jpg",
    character: "傅.png",
    characterleft : "李.png",
    speaker: "李",
    text: "“别无他法？”",
    next: 26 // 下一幕索引（0=结束）
  },
  {
    background: "教堂阳光.jpg",
    character: "傅.png",
    characterleft : "李.png",
    speaker: "李",
    text: "“离开教廷，离开伊甸园，你已食下善恶树结下的果子，为何双眼仍被迷雾所扰。”",
    next: 27 // 
  },
  {
    background: "教堂阳光.jpg",
    character: "傅.png",
    characterleft : "李.png",
    speaker: "李",
    text: "“你不是早已抛弃那可笑愚昧的教义了吗？”",
    next: 28 // 
  },
  {
    background: "教堂阳光.jpg",
    character: "傅.png",
    characterleft : "李.png",
    speaker: "傅",
    text: "“我？”",
    next: 29 // 
  },
  {
    background: "教堂阳光.jpg",
    character: "傅.png",
    characterleft : "李.png",
    speaker: "李",
    text: "“你替教会的罪犯担保 你施粥救济教会压迫的民众，所有种种不早已背叛神权了吗？”",
    next: 30 // 
  },
  {
    background: "教堂阳光.jpg",
    text: "李身影化作一团暗紫的迷雾，盘旋于傅身边，他是无间的恶魔，似乎无需动用面容，即可完成他预想的蛊惑。",
    next: 31 // -1 表示结束
  },
  {
    background: "教堂阳光.jpg",
    character: "傅.png",
    characterleft : "李.png",
    speaker: "李",
    text: "“教会所做种种，你全然不觉吗？”",
    next: 32 // -1 表示结束
  },
  {
    background: "教堂阳光.jpg",
    character: "傅.png",
    characterleft : "李.png",
    speaker: "傅",
    text: "傅眼含无限悲戚，却不得不吐出真言，他已无法立于教会岌岌可危的危楼之上，安心地居于教皇这个位置了。",
    next: 33 // -1 表示结束
  },
  {
    background: "教堂阳光.jpg",
    character: "傅.png",
    characterleft : "李.png",
    speaker: "傅",
    text: "“我并非全然不觉。神权统治的时代一去不复返了。从前王庭对教会的决议全无置喙的可能，疫病永远是来去往复，也全然无人民心有郁结，信仰动摇的可能。”",
    next: 34 // -1 表示结束
  },
  {
    background: "教堂阳光.jpg",
    character: "傅.png",
    characterleft : "李.png",
    speaker: "傅",
    text: "“可这场疫病绵延许久，却并未向往前一般迎来终结。”",
    next: 35 // -1 表示结束
  },
  {
    background: "教堂阳光.jpg",
    character: "傅.png",
    characterleft : "李.png",
    speaker: "傅",
    text: "“君王再也不是人微言轻的存在，而是不可小觑的革命性力量，神权循环往复的统治一触即破。”",
    next: 36// -1 表示结束
  },
  {
    background: "教堂阳光.jpg",
    character: "傅.png",
    characterleft : "李.png",
    speaker: "傅",
    text: "“人民更愿意相信王权的许诺，而非神权的空话，线性时间结束了，神话的历史终结了。”",
    next: 37 // -1 表示结束
  },
  {
    background: "教堂阳光.jpg",
    text: "堕天使再次幻化人形，他羽翼的阴影将傅的身躯紧紧笼罩，甚至荫蔽大半个教堂。",
    next: 38 // -1 表示结束
  },
  {
    background: "教堂阳光.jpg",
    character: "傅.png",
    characterleft : "李.png",
    speaker: "李",
    text: "李将手掌搭在他的肩膀上，贴在他耳畔道：“天神尽都高居楼阁，对教会的困境置之不理，你又何必苦苦作茧自缚？”",
    next: 39 // -1 表示结束
  },
  {
    background: "教堂阳光.jpg",
    character: "傅.png",
    characterleft : "李.png",
    speaker: "李",
    text: "他又再次问道：“所以你的第一个愿望应该是什么？”",
    next: 40 // -1 表示结束
  },
  {
    background: "教堂阳光.jpg",
    character: "傅.png",
    characterleft : "李.png",
    speaker: "李",
    text: "李却被逗笑了。",
    next: 41 // -1 表示结束
  },
{
    background: "教堂阳光.jpg",
    character: "傅.png",
    characterleft : "李.png",
    speaker: "傅",
    text: "傅跪下的右膝缓缓向前，以膝代步缓缓行走，身子前倾紧紧攥住对方垂下的手，双唇祈求道。",
    next: 42 // -1 表示结束
  },
  {
    background: "教堂阳光.jpg",
    character: "傅.png",
    characterleft : "李.png",
    speaker: "傅",
    text: "“解救人民倒悬，哪怕神权不复。”",
    next: 43 // -1 表示结束
  },
  {
    background: "教堂阳光.jpg",
    character: "傅.png",
    characterleft : "李.png",
    speaker: "李",
    text: "“去吧，迷途的羔羊，王庭的主人是位英明的君主，他可以带领你想要的方向。”",
    next: 44 // -1 表示结束
  },
  {
    background: "教堂阳光.jpg",
    text: "李的声音仍旧回响，宛如礼拜日的祷告，李的双手却已毫不留情地抽离出来，似乎最后的一点耐心也被耗尽了。",
    next: 45 // -1 表示结束
  },
  {
    background: "教堂十字架.jpg",
    text: "教父独跪在教堂里，十字架高悬于他的胸前，他却完成了一场对上帝与教义的背叛，对恶魔的虔诚与弃暗投明。",
    next: 46 // -1 表示结束
  },
  {
    background: "西幻世界背景.webp",
    next: -1 // -1 表示结束
  },
];

const INTRO_TEXT = "效忠于王权的教会自立门户，王庭的主人野心勃勃，身为教会之首的教皇傅前临祸起萧墙，后对夺权危机，被驱离”伊甸”的先醒之人傅半梦半醒间推动历史的车辙。民众燃尽香火侍奉的天神似乎沦为空中楼阁，求助无忘的傅暗地于他立足的教会作对。他替教会的罪犯担保，救济哀嚎的民众，日夜日夜为他们祷告。徒劳的空耗心神的礼拜终于使他意识到神名失权民众倒悬，他在整个世纪的迟钝和蒙昧中清醒过早。站在线性时间起始的他不得不手握屠刀，残忍割断自己与曾经信仰的桥梁，弃暗投明。在他一次为王权服务的搜查中，傅发现了安详躺于黑金棺材的李——傅曾经衷心信仰的七大天使之一，也是如今的堕天使。";
const ENDING_TEXT = "待续。。。";
const CREDITS_TEXT = "制作名单\n\n剧本：Raven\n网页制作：Brooke\n素材整理：OC世界记录档案";
const STORAGE_KEY = "ocStoryCurrentScene";

let currentScene = 0;
let modalMode = "";
let isModalOpen = false;

const menuScreen = document.getElementById("menu-screen");
const gameScreen = document.getElementById("game-screen");
const startButton = document.getElementById("start-story");
const continueButton = document.getElementById("continue-story");
const roleButton = document.getElementById("role-archive");
const creditsButton = document.getElementById("credits-button");
const background = document.getElementById("background");
const character = document.getElementById("character");
const characterLeft = document.getElementById("characterleft");
const textContent = document.getElementById("text-content");
const dialogueBox = document.getElementById("dialogue-box");
const interactHint = document.getElementById("interact-hint");
const speaker = document.getElementById("speaker");
const modalOverlay = document.getElementById("modal-overlay");
const modalText = document.getElementById("modal-text");
const modalClose = document.getElementById("modal-close");

function showMenu() {
  menuScreen.classList.remove("is-hidden");
  gameScreen.classList.add("is-hidden");
  gameScreen.classList.remove("is-playing");
  dialogueBox.style.display = "none";
  interactHint.style.display = "none";
  closeModal();
  history.replaceState(null, "", "story.html");
}

function showGame() {
  menuScreen.classList.add("is-hidden");
  gameScreen.classList.remove("is-hidden");
  history.replaceState(null, "", "story.html#play");
}

function startStory() {
  currentScene = 0;
  localStorage.setItem(STORAGE_KEY, String(currentScene));
  showGame();
  clearStage();
  openModal(INTRO_TEXT, "intro", true);
}

function continueStory() {
  const savedScene = Number(localStorage.getItem(STORAGE_KEY));
  if (!Number.isInteger(savedScene) || savedScene < 0 || savedScene >= story.length) {
    startStory();
    return;
  }

  currentScene = savedScene;
  showGame();
  loadScene(currentScene);
}

function clearStage() {
  background.style.backgroundImage = "none";
  character.style.backgroundImage = "none";
  characterLeft.style.backgroundImage = "none";
  character.classList.add("is-empty");
  characterLeft.classList.add("is-empty");
  textContent.textContent = "";
  speaker.textContent = "";
  dialogueBox.style.display = "none";
  interactHint.style.display = "none";
}

function openModal(text, mode, animated = false) {
  modalMode = mode;
  isModalOpen = true;
  modalOverlay.classList.remove("is-hidden");
  modalClose.classList.add("is-hidden");
  modalText.textContent = "";

  if (animated) {
    renderAnimatedModalText(text);
    return;
  }

  modalText.textContent = text;
  modalClose.classList.remove("is-hidden");
  modalClose.focus();
}

function renderAnimatedModalText(text) {
  const fragment = document.createDocumentFragment();
  const step = 46;
  const animationDuration = 620;

  Array.from(text).forEach((char, index) => {
    const span = document.createElement("span");
    span.className = "fade-character";
    span.textContent = char;
    span.style.animationDelay = `${index * step}ms`;
    fragment.appendChild(span);
  });

  modalText.appendChild(fragment);

  window.setTimeout(() => {
    modalClose.classList.remove("is-hidden");
    modalClose.focus();
  }, text.length * step + animationDuration);
}

function closeModal() {
  isModalOpen = false;
  modalMode = "";
  modalOverlay.classList.add("is-hidden");
  modalText.textContent = "";
  modalClose.classList.add("is-hidden");
}

function closeActiveModal() {
  const closedMode = modalMode;
  closeModal();

  if (closedMode === "intro") {
    loadScene(currentScene);
  }

  if (closedMode === "ending") {
    localStorage.removeItem(STORAGE_KEY);
    showMenu();
  }
}

function setCharacterImage(element, imageName) {
  if (!imageName) {
    element.style.backgroundImage = "none";
    element.classList.add("is-empty");
    return;
  }

  element.style.backgroundImage = `url("images/${imageName}")`;
  element.classList.remove("is-empty");
}

function loadScene(index) {
  const scene = story[index];

  if (!scene || (!scene.text && scene.next === -1)) {
    showEnding();
    return;
  }

  if (scene.background) {
    background.style.backgroundImage = `url("images/${scene.background}")`;
  } else {
    background.style.backgroundImage = "none";
  }

  setCharacterImage(character, scene.character);
  setCharacterImage(characterLeft, scene.characterleft);

  speaker.textContent = scene.speaker;
  textContent.textContent = scene.text || "";
  dialogueBox.style.display = scene.text ? "block" : "none";
  interactHint.style.display = scene.text ? "block" : "none";
  gameScreen.classList.add("is-playing");
  localStorage.setItem(STORAGE_KEY, String(index));
}

function nextScene() {
  if (isModalOpen) {
    return;
  }

  const scene = story[currentScene];

  if (!scene || scene.next === -1) {
    showEnding();
    return;
  }

  currentScene = scene.next;
  interactHint.style.display = "none";
  loadScene(currentScene);
}

function showEnding() {
  dialogueBox.style.display = "none";
  interactHint.style.display = "none";
  openModal(ENDING_TEXT, "ending");
}

function init() {
  startButton.addEventListener("click", startStory);
  continueButton.addEventListener("click", continueStory);
  roleButton.addEventListener("click", () => {
    window.location.href = "role.html";
  });
  creditsButton.addEventListener("click", () => {
    openModal(CREDITS_TEXT, "credits");
  });
  modalClose.addEventListener("click", closeActiveModal);
  gameScreen.addEventListener("click", nextScene);
  modalOverlay.addEventListener("click", (event) => {
    event.stopPropagation();
  });

  if (window.location.hash === "#play") {
    continueStory();
  } else {
    showMenu();
  }
}

init();
