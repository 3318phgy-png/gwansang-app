// =====================================================================
//  figures.js — Famous Faces (world-famous icons)
//  Light-hearted readings based on widely known portraits and public images.
//  Entertainment only: not a judgment of anyone's real character or life.
//  No photos are included (copyright / publicity rights).
//  profile: feature tendencies used for "who do you look like" matching (z-score style, -2 … +2)
// =====================================================================
export const FIGURES = [
  // ─────────────── Legends of History ───────────────
  {
    id: "lincoln", gender: "m", name: "Abraham Lincoln", region: "legend", era: "USA · 1809–1865", role: "16th U.S. President",
    emoji: "🎩", color: "#6d5a8c", shape: "wood",
    profile: { faceRatio: 2.0, noseLen: 1.6, jawWidth: 0.6, browThick: 1.0, eyeOpen: -0.6, browEye: -0.5, mouthWidth: 0.8 },
    parts: ["Long, sculpted face", "Strong, long nose", "Deep-set, thoughtful eyes"],
    fortunes: { "Fame": 99, "Social": 90, "Career": 92 },
    text: "Lincoln's face is a textbook Wood face — tall, long and reaching upward like an oak. As a young man he even joked about his own looks, but through the lens of the classics it's a face of greatness. A long, straight nose means a powerful Middle Zone: the classic sign of someone who rises in their prime years after early struggle. His deep-set eyes belong to a patient listener who thinks before speaking, and his strong brows show quiet, steady willpower. Wood faces are said to grow stronger with every storm — and few people weathered bigger storms with more grace. The classics would call this the face of a late bloomer whose name is remembered for centuries.",
  },
  {
    id: "monalisa", gender: "f", name: "Mona Lisa", region: "legend", era: "Italy · c. 1503", role: "Leonardo da Vinci's masterpiece",
    emoji: "🖼️", color: "#9b7b45", shape: "water",
    profile: { browThick: -2.0, upper: 1.4, mouthCorner: 0.8, lipThick: -0.8, eyeOpen: -0.4, faceRatio: -0.4, symmetry: 0.6 },
    parts: ["Smooth, open forehead", "That mysterious smile", "Soft, rounded contours"],
    fortunes: { "Fame": 100, "Love": 92, "Social": 88 },
    text: "Let's read the most famous face in the world! The first thing you notice is the wide-open forehead with barely-there brows — fashionable at the time, but in face reading it means a wide-open Destiny Palace and Upper Zone: a calm, deep-thinking mind with nothing blocking its luck. The soft, rounded outline is classic Water-face charm — warm, adaptable, impossible to dislike. And then, of course, the smile. The corners lift just enough to form the lucky 'crescent moon mouth,' while her eyes hold something back. The classics would call it peach-blossom luck with mystery — exactly why millions of people line up just to look at her.",
  },
  {
    id: "napoleon", gender: "m", name: "Napoleon Bonaparte", region: "legend", era: "France · 1769–1821", role: "Emperor of the French",
    emoji: "🐎", color: "#3f5fa8", shape: "metal",
    profile: { browTilt: 1.0, eyeTilt: 0.8, noseLen: 1.4, lipThick: -1.0, mouthWidth: -0.6, jawWidth: 0.8, glabella: -0.4, upper: 1.0 },
    parts: ["Piercing, focused eyes", "Strong, straight nose", "Firm, defined lips"],
    fortunes: { "Business": 98, "Fame": 97, "Career": 94 },
    text: "In his portraits, Napoleon has piercing eyes, a strong straight nose and firmly set, defined lips. In face reading a prominent nose means big pride and big ambition — the face of someone who builds their own empire — while defined lips point to a strategist who leads with logic. His slightly lifted eye corners show a focus that locks onto a goal and never lets go. Add a solid jawline and you get a classic Metal face: principled, decisive and born to command. The classics say Metal faces shine brightest under pressure — a pretty fair summary of a man who went from a small island to running half of Europe.",
  },
  {
    id: "curie", gender: "f", name: "Marie Curie", region: "legend", era: "Poland / France · 1867–1934", role: "Two-time Nobel Prize winner",
    emoji: "⚗️", color: "#4d9e8f", shape: "wood",
    profile: { upper: 1.5, faceRatio: 0.9, eyeOpen: -0.4, browThick: -0.6, mouthCorner: -0.4, symmetry: 0.9, glabella: 0.8 },
    parts: ["High, luminous forehead", "Calm, observant eyes", "Serene, composed mouth"],
    fortunes: { "Career": 100, "Fame": 99, "Health": 80 },
    text: "Marie Curie's portraits show a high, clear forehead, calm observant eyes and a serene, composed mouth. That forehead is a radiant Career Palace — the face reader's sign of a brilliant mind recognized early, and she became the first person ever to win Nobel Prizes in two different sciences. Her open Destiny Palace means paths that open despite obstacles, and her elegant Wood-face proportions belong to a lifelong learner who keeps growing. Her quiet mouth shows someone who let her work speak for her. The classics prize the 'spirit in the eyes' above all — and hers shine with a focus that literally lit up a new field of science.",
  },
  {
    id: "shakespeare", gender: "m", name: "William Shakespeare", region: "legend", era: "England · 1564–1616", role: "Playwright & poet",
    emoji: "🪶", color: "#7a6a53", shape: "wood",
    profile: { upper: 2.0, faceRatio: 0.8, eyeOpen: 0.4, noseLen: 0.8, mouthWidth: -0.4, browTilt: -0.3, lipThick: -0.3 },
    parts: ["Famously high forehead", "Watchful, curious eyes", "Neat, expressive mouth"],
    fortunes: { "Fame": 100, "Career": 95, "Money": 86 },
    text: "The most famous portrait of Shakespeare is all about that extraordinarily high forehead. In face reading, the forehead is the 'Heaven' zone of imagination — and his is about as tall as it gets, which fits a man who invented hundreds of words still used today. His curious, watchful eyes are the eyes of an observer who studies people closely (where do you think all those characters came from?). A neat, expressive mouth points to someone who chooses words with precision. Put it together and you get a classic Wood face: a lifelong creator whose work keeps growing long after him. The classics might say his name rose 'like a tree that never stops reaching.'",
  },

  // ─────────────── More Legends of History ───────────────
  {
    id: "davinci", gender: "m", name: "Leonardo da Vinci", region: "legend", era: "Italy · 1452–1519", role: "Artist, inventor & genius",
    emoji: "🎨", color: "#8a6a3b", shape: "wood",
    profile: { upper: 1.6, faceRatio: 1.2, browThick: 1.0, eyeOpen: -0.4, noseLen: 1.2, browEye: -0.6, symmetry: 0.6 },
    parts: ["Lofty, wise forehead", "Deep, searching eyes", "Long, noble nose"],
    fortunes: { "Study": 100, "Fame": 100, "Career": 92 },
    text: "In the famous red-chalk drawing believed to be his self-portrait, Leonardo has a lofty forehead, deep-set searching eyes and a long, noble nose. In face reading the forehead is the 'Heaven' zone of imagination — fitting for a man who sketched helicopters 400 years early. Deep-set eyes close to the brows show intense, patient observation (he studied water, birds and anatomy for decades), while a long nose bridge signals the stamina to chase big projects. It's the classic Wood face: a lifelong learner who never stops growing. The classics would call this the face of curiosity itself.",
  },
  {
    id: "mozart", gender: "m", name: "Wolfgang Amadeus Mozart", region: "legend", era: "Austria · 1756–1791", role: "Composer",
    emoji: "🎼", color: "#b0577a", shape: "water",
    profile: { eyeOpen: 1.2, faceRatio: -0.8, noseLen: 0.8, mouthCorner: 0.6, smile: 0.6, upper: 0.8, jawWidth: -0.6 },
    parts: ["Bright, lively eyes", "Soft, rounded face", "Playful mouth"],
    fortunes: { "Fame": 100, "Study": 98, "Social": 88 },
    text: "Mozart's portraits show bright, lively eyes, a soft rounded face and a mouth that always seems about to break into a joke. Big, clear eyes are 'The Inspector' at full sparkle — curiosity, honesty and a mind that absorbs everything (he wrote his first pieces at five!). His gentle, rounded contours make a classic Water face: flexible, imaginative and endlessly creative, like a stream that can take any shape. A playful mouth points to the famous sense of humor that came through in his music too. The classics say Water faces flow toward fame — and his name has flowed through every concert hall on Earth.",
  },
  {
    id: "austen", gender: "f", name: "Jane Austen", region: "legend", era: "England · 1775–1817", role: "Novelist",
    emoji: "📖", color: "#8e7cc3", shape: "water",
    profile: { eyeOpen: 1.0, faceRatio: -0.8, mouthWidth: -0.8, mouthCorner: 0.6, browTilt: -0.4, eyeTilt: 0.4, upper: 0.6 },
    parts: ["Large, observant eyes", "Soft, rounded face", "Small, witty smile"],
    fortunes: { "Study": 98, "Fame": 97, "Marriage": 82 },
    text: "The portrait sketch of Jane Austen shows large, observant eyes, a soft rounded face and a small mouth with a hint of a knowing smile. Big, clear eyes are the face reader's sign of a sharp observer — and nobody observed people, manners and romance more cleverly. A petite mouth means carefully chosen words, each one landing with precision (sound like anyone's novels?). The slight lift at the corners hints at her famous wit. Her gentle Water-face contours show warmth and flexibility. The classics would say this is the face of someone who sees straight into the human heart — and writes it down for centuries of readers.",
  },
  {
    id: "nightingale", gender: "f", name: "Florence Nightingale", region: "legend", era: "UK · 1820–1910", role: "Founder of modern nursing",
    emoji: "🪔", color: "#5aa58a", shape: "wood",
    profile: { faceRatio: 1.0, upper: 1.0, eyeOpen: 0.4, philtrum: 1.2, symmetry: 0.8, mouthCorner: -0.2, browTilt: -0.6 },
    parts: ["Graceful, oval-long face", "Calm, kind eyes", "Defined lip groove"],
    fortunes: { "Health": 100, "Fame": 97, "Social": 93 },
    text: "Florence Nightingale's portraits show a graceful, elongated face, calm kind eyes and a serene expression. Her long, elegant proportions make a Wood face — the face of a nurturer who helps others grow and heal. Softly sloping brows add gentleness, but her open forehead shows the sharp, organized mind of a woman who also pioneered the use of statistics to save lives. Face readers would zoom in on her defined lip groove, the classics' sign of vitality and long life — and she lived to 90. Known as 'the Lady with the Lamp,' hers is what the classics call a face that brings light to others.",
  },
  {
    id: "victoria", gender: "f", name: "Queen Victoria", region: "legend", era: "UK · 1819–1901", role: "Queen of the United Kingdom",
    emoji: "👑", color: "#6c4f9e", shape: "earth",
    profile: { faceRatio: -1.0, lower: 1.2, eyeOpen: 1.0, mouthWidth: -1.0, chinLen: 0.6, noseLen: 0.6, mouthCorner: -0.6 },
    parts: ["Large, expressive eyes", "Full, rounded face", "Small, composed mouth"],
    fortunes: { "Fame": 100, "Family": 99, "Money": 95 },
    text: "Queen Victoria's portraits show large expressive eyes, a full rounded face and a small, composed mouth. Big eyes signal a strong, honest emotional life — her letters and diaries ran to millions of words. A petite mouth means measured words and a firm sense of decorum, while her full lower face is the Legacy Zone at its richest: the classics' sign of a large, flourishing family and abundance in later life. Fittingly, her nine children married into royal houses across Europe, earning her the nickname 'the grandmother of Europe.' Earth face, Family Palace glowing — the classics couldn't have scripted it better.",
  },
  // ─────────────── More Modern Icons ───────────────
];
