// 10 Great Eras covering Genesis through Revelation
// 30 interactive Story Chapters, each with a concise story, verse, real-life lesson, and 3 challenge rounds.

export const ERAS = [
  { id: "era-1", title: "Creation & Patriarchs", range: "Genesis", art: "./assets/ot-banner.jpg" },
  { id: "era-2", title: "Exodus & Wilderness", range: "Exodus – Deuteronomy", art: null },
  { id: "era-3", title: "Land & Judges", range: "Joshua – Ruth", art: null },
  { id: "era-4", title: "Kings & Kingdoms", range: "1 Samuel – 2 Chronicles", art: null },
  { id: "era-5", title: "Exile & Courage", range: "Ezra – Esther & Job", art: null },
  { id: "era-6", title: "Songs & Wisdom", range: "Psalms – Song of Solomon", art: null },
  { id: "era-7", title: "The Prophets", range: "Isaiah – Malachi", art: null },
  { id: "era-8", title: "The Life of Jesus", range: "Matthew – John", art: "./assets/nt-banner.jpg" },
  { id: "era-9", title: "The Early Church", range: "Acts", art: null },
  { id: "era-10", title: "Letters & New Creation", range: "Romans – Revelation", art: "./assets/rev-banner.jpg" },
];

export const CHAPTERS = [
  // ERA 1: GENESIS
  {
    id: "ch-1", eraId: "era-1", num: 1, title: "Light in the Beginning", ref: "Genesis 1–2",
    unlockPerson: null, bookId: "genesis",
    story: "Before sun, oceans, or laughter existed, God spoke into darkness and filled the world with light, skies, forests, creatures, and humanity. After shaping Adam and Eve in His own image, God called His creation 'very good' and rested on the seventh day—inviting us to work purposefully and rest peacefully.",
    verse: "God saw all that he had made, and it was very good.", verseRef: "Genesis 1:31",
    lesson: "You are not an accident—you carry God's image, your life has dignity, and rest is part of wise living.",
    challenges: [
      { type: "quiz", prompt: "How did God bring light and life into existence in Genesis 1?", options: ["By speaking His word", "By carving marble", "By borrowing sunlight", "By asking angels"], answer: 0, explain: "Genesis 1 repeats 'And God said...'—revealing God's supreme creative power." },
      { type: "verse", prompt: "Complete the verse: 'In the beginning God created the ______ and the earth.'", options: ["heavens", "oceans", "mountains", "cities"], answer: 0, explain: "Genesis 1:1 opens all of Scripture with 'heavens and the earth.'" },
      { type: "wisdom", prompt: "Why does Genesis highlight God resting on the seventh day?", options: ["To teach humans the rhythm of Sabbath rest", "Because God ran out of energy", "Because creation was broken", "To ban joyful work"], answer: 0, explain: "God doesn't tire—He modeled healthy rest as a gift for humanity." }
    ]
  },
  {
    id: "ch-2", eraId: "era-1", num: 2, title: "Noah & the Rainbow Promise", ref: "Genesis 6–9",
    unlockPerson: "noah", bookId: "genesis",
    story: "When violence filled the earth, Noah walked closely with God and spent decades building a massive wooden ark on dry ground. Though neighbors scoffed, Noah obeyed every detail. When the floodwaters finally dried, Noah released a dove that returned with a fresh olive leaf, and God hung a rainbow in the clouds as a lasting covenant of mercy.",
    verse: "I have set my rainbow in the clouds, and it will be the sign of the covenant.", verseRef: "Genesis 9:13",
    lesson: "Steady obedience takes courage when others doubt you—and God remembers His promises after every storm.",
    challenges: [
      { type: "quiz", prompt: "What did the dove carry back to Noah showing dry land was appearing?", options: ["A freshly plucked olive leaf", "A golden feather", "A pomegranate seed", "A cedar twig"], answer: 0, explain: "In Genesis 8:11, the olive leaf signaled new life returning to earth." },
      { type: "wisdom", prompt: "Noah built the ark long before rain started falling. What lesson does that teach today?", options: ["Act on God's wisdom before the storm arrives", "Wait until everyone else agrees", "Build only when you feel inspired", "Avoid difficult long-term work"], answer: 0, explain: "Wise preparation and faithful obedience rarely wait for popular applause." },
      { type: "quiz", prompt: "What sign sealed God's promise never to flood the entire earth again?", options: ["The rainbow", "A comet", "A cedar tree", "A brass ring"], answer: 0, explain: "God pointed to the rainbow as a reminder of His enduring mercy." }
    ]
  },
  {
    id: "ch-3", eraId: "era-1", num: 3, title: "Stars of Promise", ref: "Genesis 12, 15, 18",
    unlockPerson: "abraham", bookId: "genesis",
    story: "God invited Abram and Sarai to leave familiar Ur and walk toward a land He would show them. Promising that their family would bless every nation on earth, God led Abram outside under a vast desert sky and asked him to count the stars. Decades passed before laughter filled their tent with the birth of Isaac.",
    verse: "Look up at the sky and count the stars—if indeed you can count them.", verseRef: "Genesis 15:5",
    lesson: "God's promises are not broken by long waiting—He calls us to trust Him one step at a time.",
    challenges: [
      { type: "quiz", prompt: "What did God tell Abraham to look at when promising countless descendants?", options: ["The stars in the sky", "Leaves on a vine", "Fish in the Nile", "Birds on a roof"], answer: 0, explain: "God also compared Abraham's descendants to sand on the seashore and stars above." },
      { type: "quiz", prompt: "What does the name of Abraham and Sarah's promised son 'Isaac' mean?", options: ["He laughs", "Strong tower", "Peaceful valley", "Bright dawn"], answer: 0, explain: "Sarah laughed in wonder when God kept His promise in her old age." },
      { type: "wisdom", prompt: "Abraham left home without knowing every destination ahead. When facing an uncertain new chapter, faith calls us to:", options: ["Step forward in trust, even without the full map", "Freeze until zero risks remain", "Forget past guidance", "Rush ahead without prayer"], answer: 0, explain: "Faith trusts the Guide even when tomorrow's road bends out of sight." }
    ]
  },
  {
    id: "ch-4", eraId: "era-1", num: 4, title: "Joseph's Forgiving Heart", ref: "Genesis 37–50",
    unlockPerson: "joseph", bookId: "genesis",
    story: "Envious brothers tore off Joseph's colorful robe and sold him toward Egypt. There he faced slavery, false accusation, and years in prison—yet never lost his honesty or trust in God. After interpreting Pharaoh's dreams about famine, Joseph rose to save nations. When his brothers finally knelt begging for grain, Joseph wept and embraced them in forgiveness.",
    verse: "You intended to harm me, but God intended it for good.", verseRef: "Genesis 50:20",
    lesson: "Bitterness locks you in the past, while forgiveness lets God weave even painful chapters into healing.",
    challenges: [
      { type: "quiz", prompt: "How did Joseph help Egypt prepare during the seven good harvest years?", options: ["Stored grain in every city for the coming famine", "Sold all grain for gold", "Built tall stone pyramids", "Closed the borders"], answer: 0, explain: "Joseph's wise stewardship saved both Egypt and his own family." },
      { type: "wisdom", prompt: "When Joseph finally had power over the brothers who betrayed him, he chose:", options: ["To forgive and provide for them", "To imprison them for seven years", "To ignore them forever", "To take revenge politely"], answer: 0, explain: "Joseph recognized God's bigger hand of rescue over his entire life." },
      { type: "verse", prompt: "Complete Joseph's line: 'You intended to harm me, but God intended it for ______.'", options: ["good", "riches", "power", "silence"], answer: 0, explain: "Genesis 50:20 beautifully summarizes God's redeeming providence." }
    ]
  },

  // ERA 2: EXODUS – DEUTERONOMY
  {
    id: "ch-5", eraId: "era-2", num: 5, title: "The Burning Bush", ref: "Exodus 3–4",
    unlockPerson: "moses", bookId: "exodus",
    story: "Tending sheep near Mount Horeb, Moses saw a desert bush blazing with fire yet never turning to ash. God called Moses by name to confront Pharaoh and rescue His enslaved people. Feeling inadequate and slow of speech, Moses offered excuses—until God answered simply: 'I will be with you.'",
    verse: "Take off your sandals, for the place where you are standing is holy ground.", verseRef: "Exodus 3:5",
    lesson: "God does not wait for you to feel fearless or polished; His presence is what equips you.",
    challenges: [
      { type: "quiz", prompt: "What amazed Moses about the bush in Exodus 3?", options: ["It burned brightly without burning up", "It grew golden fruit", "It floated in mid-air", "It rained snow"], answer: 0, explain: "The unconsumed fire revealed God's holy, self-sustaining presence." },
      { type: "wisdom", prompt: "When Moses said 'Who am I to go?', what did God answer?", options: ["'I will be with you'", "'Because you are famous'", "'Go find a stronger tribe'", "'Practice louder speeches'"], answer: 0, explain: "God's answer wasn't flattering Moses—it was promising His own companionship." },
      { type: "quiz", prompt: "Who helped Moses speak to Pharaoh and Israel?", options: ["His brother Aaron", "His uncle Caleb", "King David", "Prophet Samuel"], answer: 0, explain: "God paired Moses with Aaron so they could lead together." }
    ]
  },
  {
    id: "ch-6", eraId: "era-2", num: 6, title: "Through the Red Sea", ref: "Exodus 14–15",
    unlockPerson: "miriam", bookId: "exodus",
    story: "Trapped between Pharaoh's racing chariots and the crashing Red Sea, Israel panicked. Moses urged them to stand firm and watch God rescue them. All night a strong east wind parted the waters into towering walls, letting Israel walk across on dry ground. On the far shore, Miriam lifted her timbrel and led a thunderous song of joy.",
    verse: "The Lord will fight for you; you need only to be still.", verseRef: "Exodus 14:14",
    lesson: "When walls stand behind you and deep water lies ahead, God can open a path you couldn't imagine.",
    challenges: [
      { type: "quiz", prompt: "Who led the Israelite women dancing with timbrels after the Red Sea crossing?", options: ["Miriam", "Deborah", "Ruth", "Sarah"], answer: 0, explain: "Miriam celebrated deliverance in Exodus 15:20–21." },
      { type: "verse", prompt: "Complete the promise: 'Stand firm and you will see the ______ the Lord will bring you today.'", options: ["deliverance", "thunder", "treasure", "kingdom"], answer: 0, explain: "Exodus 14:13 calls God's people away from panic toward steady faith." },
      { type: "wisdom", prompt: "What helps most when facing an impossible dead-end?", options: ["Pause in trust, pray, and take the next obedient step", "Blame everyone around you", "Give up immediately", "Turn back to old bondage"], answer: 0, explain: "Israel wanted to return to slavery in fear, but trust opened the sea." }
    ]
  },
  {
    id: "ch-7", eraId: "era-2", num: 7, title: "Sinai & Loving God", ref: "Exodus 20 & Deut. 6",
    unlockPerson: null, bookId: "deuteronomy",
    story: "At Mount Sinai, God did not give harsh chains to control free people—He gave ten clear, loving guardrails to protect community, dignity, family, and worship. Later in Deuteronomy, Moses summed up the heart of the entire law with the Shema: love the Lord wholeheartedly and care generously for your neighbor.",
    verse: "Love the Lord your God with all your heart and with all your soul and with all your strength.", verseRef: "Deuteronomy 6:5",
    lesson: "God's commands are not walls trapping us—they are wise guardrails protecting love and freedom.",
    challenges: [
      { type: "quiz", prompt: "In what order did God rescue Israel and give the Ten Commandments?", options: ["Rescued them first, then gave the law", "Gave the law, waited until they passed", "Only gave laws to kings", "Never rescued them"], answer: 0, explain: "Grace comes before obedience: 'I am the Lord who brought you out of Egypt' (Exodus 20:2)." },
      { type: "quiz", prompt: "Which commandment honors our relationship with family?", options: ["Honor your father and your mother", "Build seven tents", "Offer silver coins", "Fast every Friday"], answer: 0, explain: "The Ten Commandments protect love for God (1–4) and love for people (5–10)." },
      { type: "wisdom", prompt: "How does Deuteronomy 6 encourage parents to pass on faith?", options: ["Naturally in daily conversation at home and on the road", "Only once a decade", "Through fear alone", "By memorizing silently without love"], answer: 0, explain: "Faith grows strongest when woven warmly into everyday life." }
    ]
  },

  // ERA 3: JOSHUA – RUTH
  {
    id: "ch-8", eraId: "era-3", num: 8, title: "The Walls of Jericho", ref: "Joshua 2 & 6",
    unlockPerson: "rahab", bookId: "joshua",
    story: "Facing Jericho's thick stone fortress, Joshua received an unexpected battle plan: march quietly around the city once a day for six days, and seven times on the seventh day with trumpets blowing. When Israel shouted in faith, the walls tumbled—yet Rahab's home stayed completely safe because of the scarlet cord hanging in her window.",
    verse: "Be strong and courageous... for the Lord your God will be with you wherever you go.", verseRef: "Joshua 1:9",
    lesson: "God's strategies often look unusual—quiet persistence and trust bring down stubborn walls.",
    challenges: [
      { type: "quiz", prompt: "What signal kept Rahab's household safe inside Jericho?", options: ["A scarlet cord in the window", "A painted wooden door", "A tall brass lamp", "A white flag"], answer: 0, explain: "Joshua kept his covenant promise to Rahab and her whole family." },
      { type: "quiz", prompt: "How many times did Israel march around Jericho on the seventh day?", options: ["Seven times", "Once", "Three times", "Twelve times"], answer: 0, explain: "Seven days and seven laps showed complete, patient obedience." },
      { type: "wisdom", prompt: "Why did God have Israel march quietly before shouting?", options: ["To rely on His strength instead of boasting in their own", "To sneak out unseen", "Because they lost their shields", "To wait for winter"], answer: 0, explain: "The victory unmistakably belonged to God." }
    ]
  },
  {
    id: "ch-9", eraId: "era-3", num: 9, title: "Deborah & Gideon's 300", ref: "Judges 4–7",
    unlockPerson: "deborah", bookId: "judges",
    story: "When Israel drifted into fear and oppression, God raised unlikely rescuers. Wise prophetess Deborah sat beneath her palm tree and inspired Barak with fearless clarity. Later, God greeted hesitant Gideon—hiding in a winepress—as 'mighty warrior,' trimming his army down to just 300 men carrying clay jars, blazing torches, and trumpets.",
    verse: "Go in the strength you have.", verseRef: "Judges 6:14",
    lesson: "You don't need huge numbers or zero fear—just willingness to bring the small light you carry.",
    challenges: [
      { type: "quiz", prompt: "What unexpected gear did Gideon's 300 men carry into battle at night?", options: ["Trumpets, clay jars, and torches", "Bronze spears and chariots", "Bows and arrows", "Iron ladders"], answer: 0, explain: "Breaking the jars and lifting torches threw the enemy camp into panic." },
      { type: "quiz", prompt: "Where did people come to hear Deborah's wise judgment?", options: ["Under a palm tree", "Inside Pharaoh's court", "Beside the Jordan ferry", "Atop Mount Carmel"], answer: 0, explain: "Judges 4:5 notes Deborah held court under the Palm of Deborah." },
      { type: "wisdom", prompt: "Why did God reduce Gideon's army from 32,000 down to 300?", options: ["So Israel would trust God rather than bragging in numbers", "Because they ran out of bread", "Because the rest went home angry", "To lose slowly"], answer: 0, explain: "Small resources in God's hands display His unmistakable grace." }
    ]
  },
  {
    id: "ch-10", eraId: "era-3", num: 10, title: "Ruth's Loyal Kindness", ref: "Ruth 1–4",
    unlockPerson: "ruth", bookId: "ruth",
    story: "After tragic loss left Naomi bitter and empty, her Moabite daughter-in-law Ruth refused to abandon her: 'Where you go I will go.' Returning to Bethlehem with nothing, Ruth worked humbly gleaning leftover grain in Boaz's field. Moved by her loyalty, Boaz protected and redeemed Ruth—turning grief into joy and continuing the line leading to David and Jesus.",
    verse: "Where you go I will go, and where you stay I will stay.", verseRef: "Ruth 1:16",
    lesson: "Showing up faithfully for someone hurting is one of the strongest forms of love in the world.",
    challenges: [
      { type: "quiz", prompt: "How did Ruth provide food for herself and Naomi in Bethlehem?", options: ["Gleaning leftover grain after harvesters", "Selling silk robes", "Borrowing from the palace", "Fishing in Galilee"], answer: 0, explain: "God's law (Leviticus 19) left field edges for widows and outsiders to gather." },
      { type: "quiz", prompt: "Who welcomed Ruth generously and became her kinsman-redeemer?", options: ["Boaz", "Gideon", "Elijah", "Jesse"], answer: 0, explain: "Boaz noticed Ruth's character and treated her with honor and kindness." },
      { type: "wisdom", prompt: "What ordinary habit turned tragedy into hope in the Book of Ruth?", options: ["Steady loyalty and everyday kindness", "Seeking fame in big cities", "Winning arguments", "Hiding from neighbors"], answer: 0, explain: "God loves weaving redemption through quiet faithfulness." }
    ]
  },

  // ERA 4: KINGS & KINGDOMS
  {
    id: "ch-11", eraId: "era-4", num: 11, title: "Listening Samuel", ref: "1 Samuel 1–3",
    unlockPerson: "samuel", bookId: "1-samuel",
    story: "After years of tearful longing, Hannah dedicated her newborn son Samuel to serve at God's tabernacle. One quiet night while lying near the ark, young Samuel heard his name called three times. Wise old Eli recognized the Lord's voice and taught the boy a simple, lifelong prayer: 'Speak, Lord, for your servant is listening.'",
    verse: "Speak, for your servant is listening.", verseRef: "1 Samuel 3:10",
    lesson: "Noise crowds out wisdom; cultivating a quiet, attentive heart helps you recognize God's guidance.",
    challenges: [
      { type: "quiz", prompt: "Who helped young Samuel realize it was God calling his name?", options: ["Eli the priest", "King Saul", "Jonah", "Joshua"], answer: 0, explain: "On the third call, Eli recognized God was speaking to the boy." },
      { type: "quiz", prompt: "Who was Samuel's faithful, praying mother?", options: ["Hannah", "Miriam", "Esther", "Lydia"], answer: 0, explain: "Hannah poured out her heart in 1 Samuel 1 and kept her vow joyfully." },
      { type: "wisdom", prompt: "What habit helps us 'listen' well like Samuel today?", options: ["Creating quiet moments to read Scripture and pray", "Talking nonstop without pausing", "Ignoring wise mentors", "Waiting until crisis hits"], answer: 0, explain: "Listening takes stillness, humility, and readiness to obey." }
    ]
  },
  {
    id: "ch-12", eraId: "era-4", num: 12, title: "David & Goliath", ref: "1 Samuel 16–17",
    unlockPerson: "david", bookId: "1-samuel",
    story: "When Samuel visited Jesse's home to anoint Israel's next king, God bypassed the tallest brothers and chose young shepherd David—saying He looks at the heart. Soon after, towering Goliath terrorized Israel's army. Refusing heavy armor he didn't know, David stepped into the valley with a sling, five smooth stones, and unshakable confidence in the living God.",
    verse: "The Lord does not look at the things people look at... the Lord looks at the heart.", verseRef: "1 Samuel 16:7",
    lesson: "Courage doesn't come from wearing someone else's armor—it comes from trusting God with who He made you.",
    challenges: [
      { type: "quiz", prompt: "Why did David decline King Saul's bronze armor?", options: ["He wasn't used to it and trusted God directly", "It was too shiny", "He forgot his boots", "It belonged to Goliath"], answer: 0, explain: "David fought authentically with the simple sling he already mastered." },
      { type: "verse", prompt: "Complete 1 Samuel 16:7: 'People look at the outward appearance, but the Lord looks at the ______.'", options: ["heart", "crown", "sword", "title"], answer: 0, explain: "God always prizes genuine character over surface impressiveness." },
      { type: "wisdom", prompt: "Before Goliath, David had protected sheep from lions and bears. That teaches:", options: ["Faithfulness in small hidden battles prepares you for giant ones", "Wait for a huge stage before trying", "Fear proves God left you", "Strength belongs only to adults"], answer: 0, explain: "Hidden seasons quietly build courage for bigger moments." }
    ]
  },
  {
    id: "ch-13", eraId: "era-4", num: 13, title: "Solomon's Wise Request", ref: "1 Kings 3, 8",
    unlockPerson: "solomon", bookId: "1-kings",
    story: "In a dream at Gibeon, God told young King Solomon, 'Ask for whatever you want me to give you.' Solomon could have wished for endless gold, long life, or dead enemies. Instead, feeling like a child before a massive job, he asked for a discerning heart to govern fairly and tell right from wrong. Pleased by his humility, God granted both wisdom and peace.",
    verse: "Give your servant a discerning heart to govern your people.", verseRef: "1 Kings 3:9",
    lesson: "When you ask God for wisdom to serve others well, you've chosen better than wealth or applause.",
    challenges: [
      { type: "quiz", prompt: "What did Solomon ask God for at the start of his reign?", options: ["A discerning, wise heart", "The tallest palace", "A fleet of ships", "Victory over Egypt"], answer: 0, explain: "Solomon valued serving people justly above personal glory." },
      { type: "quiz", prompt: "What landmark building did Solomon complete in Jerusalem?", options: ["The Temple of the Lord", "The Great Lighthouse", "A Roman Forum", "The Colosseum"], answer: 0, explain: "Solomon's temple became the heart of Israel's worship." },
      { type: "wisdom", prompt: "Later in life, Solomon's heart drifted away from God. What warns us to stay humble?", options: ["Success never replaces daily dependence on God", "Wisdom only works when young", "Wealth makes prayer unnecessary", "Stop reading Scripture once grown"], answer: 0, explain: "Finishing well matters just as much as starting well." }
    ]
  },
  {
    id: "ch-14", eraId: "era-4", num: 14, title: "Elijah's Gentle Whisper", ref: "1 Kings 18–19",
    unlockPerson: "elijah", bookId: "2-kings",
    story: "On Mount Carmel, Elijah stood alone against hundreds of false prophets; after drenching his altar with water, fire fell from heaven in answer to his prayer. Yet soon afterward, drained and threatened by Queen Jezebel, Elijah fled to a desert cave. God didn't scold him—He fed him, let him sleep, and spoke not in the crashing wind or earthquake, but in a gentle whisper.",
    verse: "After the fire came a gentle whisper.", verseRef: "1 Kings 19:12",
    lesson: "Even spiritual heroes hit exhaustion—God meets weary hearts with rest, kindness, and quiet reassurance.",
    challenges: [
      { type: "quiz", prompt: "What did Elijah pour over his altar on Mount Carmel before praying?", options: ["Water", "Olive oil", "Fine sand", "Salt"], answer: 0, explain: "Soaking the wood showed the sudden fire came undeniably from God." },
      { type: "quiz", prompt: "How did God finally speak to exhausted Elijah at Mount Horeb?", options: ["In a gentle whisper", "In a roaring thunderclap", "In a blazing tornado", "In a crashing rockslide"], answer: 0, explain: "God met Elijah softly right where his soul was tired." },
      { type: "wisdom", prompt: "When Elijah wanted to quit from burnout, what did God give him FIRST?", options: ["Rest and warm food", "A long lecture", "A harder battle", "Public embarrassment"], answer: 0, explain: "Caring for body and soul is sacred wisdom." }
    ]
  },

  // ERA 5: EXILE & COURAGE
  {
    id: "ch-15", eraId: "era-5", num: 15, title: "Nehemiah's Walls", ref: "Nehemiah 1–6",
    unlockPerson: "nehemiah", bookId: "nehemiah",
    story: "Serving as royal cupbearer far off in Persia, Nehemiah wept when he heard Jerusalem's walls lay in ashes. First he prayed; then he planned and bravely asked the king for leave and timber. Organizing families to repair the wall right beside their own doors, Nehemiah refused to stop despite mockery—completing the project in an astonishing 52 days.",
    verse: "The joy of the Lord is your strength.", verseRef: "Nehemiah 8:10",
    lesson: "Real leadership combines prayerful compassion, practical teamwork, and calm focus under criticism.",
    challenges: [
      { type: "quiz", prompt: "What was Nehemiah's job in the Persian palace?", options: ["Cupbearer to the king", "Master blacksmith", "Chariot racer", "Tax collector"], answer: 0, explain: "A trusted cupbearer stood daily near the king's presence." },
      { type: "quiz", prompt: "How quickly did the people rebuild Jerusalem's wall?", options: ["52 days", "5 years", "12 months", "7 days"], answer: 0, explain: "Everyone working together accomplished what seemed impossible." },
      { type: "wisdom", prompt: "When enemies mocked the builders to distract them, Nehemiah replied:", options: ["'I am carrying on a great project and cannot go down'", "'Let us fight back with insults'", "'Perhaps they are right'", "'Let us hide for a year'"], answer: 0, explain: "Staying focused on good work steals the power from petty critics." }
    ]
  },
  {
    id: "ch-16", eraId: "era-5", num: 16, title: "For Such a Time", ref: "Esther 4–8",
    unlockPerson: "esther", bookId: "esther",
    story: "When a cruel plot threatened every Jewish family in the Persian empire, Mordecai reminded Queen Esther that her crown carried purpose: 'Who knows if you came to your royal position for such a time as this?' After three days of prayerful fasting, Esther risked death by entering the throne room uninvited—winning the king's ear and saving her entire people.",
    verse: "Who knows but that you have come to your royal position for such a time as this?", verseRef: "Esther 4:14",
    lesson: "Where you are right now matters—brave voices can protect vulnerable people when silence feels safer.",
    challenges: [
      { type: "quiz", prompt: "What did Esther ask her people to do for three days before she approached the king?", options: ["Fast together", "Pack for Egypt", "Build spears", "Hide in caves"], answer: 0, explain: "Spiritual solidarity gave Esther calm courage." },
      { type: "quiz", prompt: "Which feast celebrates the deliverance in the Book of Esther?", options: ["Purim", "Pentecost", "Passover", "Tabernacles"], answer: 0, explain: "Purim remembers God turning sorrow into joyful rescue." },
      { type: "wisdom", prompt: "What did Mordecai challenge Esther to understand about her influence?", options: ["Privilege carries responsibility to help others", "Keep quiet to stay comfortable", "Only royalty matters", "Avoid helping family"], answer: 0, explain: "Courage steps forward when someone else's safety is on the line." }
    ]
  },
  {
    id: "ch-17", eraId: "era-5", num: 17, title: "Job's Honest Faith", ref: "Job 1–2, 38–42",
    unlockPerson: "job", bookId: "job",
    story: "Job lost his wealth, his children, and his health in breathtaking succession. His friends wrongly claimed his grief proved secret guilt, yet Job cried out honestly to God without abandoning Him. Finally, speaking out of a whirlwind, God lifted Job's eyes to constellations, mountain goats, and rushing seas—giving Job deeper peace even before restoring his life.",
    verse: "I know that my redeemer lives.", verseRef: "Job 19:25",
    lesson: "Honest questions never offend God; true faith clings to Him even when life makes little sense.",
    challenges: [
      { type: "quiz", prompt: "Where did Job's friends go wrong while comforting him?", options: ["They assumed his suffering meant hidden sin", "They stayed completely silent forever", "They brought him too much bread", "They ran away immediately"], answer: 0, explain: "In the end, God corrected their harsh, oversimplified formulas." },
      { type: "quiz", prompt: "What did God point Job toward from the whirlwind?", options: ["The vast wonder and care of creation", "A list of rules", "A blueprint for a wall", "Ancient coins"], answer: 0, explain: "Seeing God's wisdom humbled and comforted Job's aching soul." },
      { type: "wisdom", prompt: "What is the best gift you can give a friend walking through deep grief?", options: ["Compassionate presence and gentle listening", "Quick clichés explaining why it happened", "Ignoring them until they smile", "Comparing their pain to yours"], answer: 0, explain: "Job's friends were wisest during the seven days they simply sat beside him." }
    ]
  },

  // ERA 6: SONGS & WISDOM
  {
    id: "ch-18", eraId: "era-6", num: 18, title: "The Shepherd Psalm", ref: "Psalm 23",
    unlockPerson: null, bookId: "psalms",
    story: "Having spent his youth guarding real sheep under desert stars and rocky ravines, David knew how deeply sheep rely on a good shepherd. In Psalm 23, he pictured the Lord leading us beside quiet waters, restoring weary souls, walking right beside us through the darkest valley, and welcoming us to an overflowing table of goodness and mercy.",
    verse: "Even though I walk through the darkest valley, I will fear no evil, for you are with me.", verseRef: "Psalm 23:4",
    lesson: "Peace isn't the absence of dark valleys—it's knowing the Good Shepherd never leaves your side inside them.",
    challenges: [
      { type: "verse", prompt: "Complete the verse: 'The Lord is my ______, I lack nothing.'", options: ["shepherd", "fortress", "captain", "judge"], answer: 0, explain: "David drew on his own tender care for sheep to picture God." },
      { type: "quiz", prompt: "Which two blessings does David say will follow him all the days of his life?", options: ["Goodness and love (mercy)", "Gold and crowns", "Fame and speed", "Silence and rain"], answer: 0, explain: "Psalm 23:6 concludes with relentless goodness and mercy pursuing us." },
      { type: "wisdom", prompt: "In Psalm 23, notice the shift from 'He leads me' to 'You are with me' in the dark valley. Why?", options: ["Hard times often bring us closest to God's personal presence", "David forgot grammar", "God only speaks in daylight", "Valleys erase faith"], answer: 0, explain: "In darkness, God isn't talked about—He's talked to directly." }
    ]
  },
  {
    id: "ch-19", eraId: "era-6", num: 19, title: "Proverbs of Daily Wisdom", ref: "Proverbs 3, 15, 17",
    unlockPerson: null, bookId: "proverbs",
    story: "Rather than abstract theory, Proverbs feels like a warm mentor pulling up a chair beside you: choose words that heal, keep honest scales, pick wise friends, answer anger softly, and trust the Lord with your whole heart instead of insisting on your own narrow view.",
    verse: "A gentle answer turns away wrath, but a harsh word stirs up anger.", verseRef: "Proverbs 15:1",
    lesson: "Wisdom is built through small everyday choices—especially how we speak, spend, listen, and react.",
    challenges: [
      { type: "quiz", prompt: "According to Proverbs 15:1, what helps calm rising anger?", options: ["A gentle answer", "A louder voice", "Walking out angry", "Sarcastic jokes"], answer: 0, explain: "Gentle words cool tension instead of throwing fuel on sparks." },
      { type: "verse", prompt: "Complete Proverbs 3:5: 'Trust in the Lord with all your heart and lean not on your own ______.'", options: ["understanding", "savings", "friends", "strength"], answer: 0, explain: "Humility acknowledges we never see the whole picture on our own." },
      { type: "wisdom", prompt: "Why does Proverbs warn about the company we keep?", options: ["We gradually absorb the habits and values of close friends", "Friendship is discouraged", "Wise people stay alone", "Only rich friends help"], answer: 0, explain: "Proverbs 13:20 reminds us: walk with the wise and become wise." }
    ]
  },
  {
    id: "ch-20", eraId: "era-6", num: 20, title: "Seasons of Meaning", ref: "Ecclesiastes 3 & Song 8",
    unlockPerson: null, bookId: "ecclesiastes",
    story: "The Teacher tested every earthly shortcut—mansions, applause, laughter, status—and found them like morning mist slipping through open fingers. Yet right alongside honesty about fleeting time, Ecclesiastes celebrates simple sacred gifts: warm bread, loyal friendship, joyful labor, and trusting that God makes everything beautiful in its proper season.",
    verse: "There is a time for everything, and a season for every activity under the heavens.", verseRef: "Ecclesiastes 3:1",
    lesson: "Stop chasing mist—cherish today's simple gifts, love faithfully, and honor God in this season.",
    challenges: [
      { type: "quiz", prompt: "What happens when someone chases fame or wealth as their ultimate meaning?", options: ["It slips away like breath or vapor", "It guarantees permanent peace", "It stops aging", "It solves every grief"], answer: 0, explain: "Ecclesiastes teaches that lasting joy is received as God's gift, not manufactured." },
      { type: "quiz", prompt: "According to Ecclesiastes 4:9, why are two better than one?", options: ["They help each other up when one falls", "They earn triple taxes", "They win every argument", "They never feel tired"], answer: 0, explain: "God designed us for mutual support and community." },
      { type: "wisdom", prompt: "How does accepting 'seasons' bring peace today?", options: ["It lets you grow patiently instead of panicking at delays", "It tells you to ignore your duties", "It means nothing ever changes", "It ends gratitude"], answer: 0, explain: "Every season—planting, waiting, healing, harvesting—has purpose." }
    ]
  },

  // ERA 7: THE PROPHETS
  {
    id: "ch-21", eraId: "era-7", num: 21, title: "Isaiah's Vision of Hope", ref: "Isaiah 6, 40, 53",
    unlockPerson: null, bookId: "isaiah",
    story: "In the temple, Isaiah caught a breathtaking glimpse of God's glory surrounded by singing seraphim. Feeling unworthy, Isaiah experienced cleansing grace—and answered God's call with eager joy: 'Here am I. Send me!' Centuries before Bethlehem, Isaiah foretold both a suffering servant who heals our wounds and a renewed earth where weary souls soar like eagles.",
    verse: "Here am I. Send me!", verseRef: "Isaiah 6:8",
    lesson: "Grace doesn't just wipe away guilt—it frees your heart to say 'yes' joyfully to serving others.",
    challenges: [
      { type: "quiz", prompt: "What did Isaiah volunteer to say after receiving God's cleansing touch?", options: ["Here am I. Send me!", "Choose someone older", "Wait for peace first", "I prefer silence"], answer: 0, explain: "Forgiveness fuels willing service." },
      { type: "verse", prompt: "Complete Isaiah 40:31: 'Those who hope in the Lord will renew their ______.'", options: ["strength", "palaces", "fields", "coins"], answer: 0, explain: "Steady hope lifts weary people back above exhaustion." },
      { type: "wisdom", prompt: "What future hope do Isaiah's servant songs point directly toward?", options: ["Jesus bearing our sorrows to bring peace and healing", "A stronger army in Egypt", "Rebuilding Solomon's ship", "Closing the temple"], answer: 0, explain: "Isaiah 53 vividly anticipates the sacrificial love of Christ." }
    ]
  },
  {
    id: "ch-22", eraId: "era-7", num: 22, title: "Daniel & the Lions' Den", ref: "Daniel 1, 3, 6",
    unlockPerson: "daniel", bookId: "daniel",
    story: "Exiled to Babylon as a teen, Daniel stayed quietly faithful—from simple food choices to fearless prayer. Decades later, jealous rivals tricked King Darius into signing a decree banning prayer to anyone except the king. Knowing the danger, Daniel opened his windows toward Jerusalem and prayed three times just as before. Inside the lions' den, God sent His angel to shut every lion's mouth.",
    verse: "My God sent his angel, and he shut the mouths of the lions.", verseRef: "Daniel 6:22",
    lesson: "Quiet courage isn't invented in a crisis—it's forged through steady daily habits of faithfulness.",
    challenges: [
      { type: "quiz", prompt: "How did Daniel respond when prayer was outlawed for 30 days?", options: ["He kept praying three times a day as usual", "He fled to Egypt", "He prayed only secretly in anger", "He argued with the guards"], answer: 0, explain: "Daniel's open consistency spoke louder than any protest." },
      { type: "quiz", prompt: "Who stood with Daniel's three friends inside the blazing fiery furnace?", options: ["A fourth figure like a son of the gods", "King Nebuchadnezzar", "Daniel himself", "A Roman soldier"], answer: 0, explain: "In Daniel 3, God stepped straight into the fire alongside them." },
      { type: "wisdom", prompt: "What made King Darius actually respect Daniel deeply?", options: ["Daniel's spotless integrity and excellence in work", "Daniel's wealth", "Daniel's threats", "Daniel's royal ancestry"], answer: 0, explain: "Faithful work earns trust even in secular environments." }
    ]
  },
  {
    id: "ch-23", eraId: "era-7", num: 23, title: "Jonah & Wide Mercy", ref: "Jonah 1–4 & Micah 6",
    unlockPerson: "jonah", bookId: "jonah",
    story: "Sent to preach mercy to Israel's feared rival Nineveh, Jonah hopped a ship in the opposite direction. A storm, a tossed prophet, and three dark days inside a great fish redirected him. When Nineveh humbled itself and turned from violence, God spared the city—teaching reluctant Jonah that compassion reaches far wider than human grudges.",
    verse: "Act justly and to love mercy and to walk humbly with your God.", verseRef: "Micah 6:8",
    lesson: "Never shrink God's grace to fit only people you like—celebrate whenever anyone finds mercy.",
    challenges: [
      { type: "quiz", prompt: "How did the people of Nineveh react to Jonah's short warning message?", options: ["They repented and turned from evil", "They locked Jonah up forever", "They mocked him out of town", "They ignored him completely"], answer: 0, explain: "From the king down, Nineveh humbled itself and received God's compassion." },
      { type: "quiz", prompt: "Which three habits summarize Micah 6:8?", options: ["Act justly, love mercy, walk humbly", "Speak loud, build big, win fast", "Fast often, hide deep, travel far", "Collect wealth, hold power, stay aloof"], answer: 0, explain: "Micah distills faithful living into three unforgettable practices." },
      { type: "wisdom", prompt: "Jonah grew angry when God forgave Nineveh. What does that expose in us?", options: ["How easily we want grace for ourselves but judgment for rivals", "That Jonah was smarter than God", "That mercy is unfair", "That prayer never works"], answer: 0, explain: "The book ends with an open question inviting our hearts to mirror God's pity." }
    ]
  },

  // ERA 8: THE LIFE OF JESUS
  {
    id: "ch-24", eraId: "era-8", num: 24, title: "Light Comes to Bethlehem", ref: "Luke 1–2",
    unlockPerson: "mary", bookId: "luke",
    story: "God chose not a marble palace in Rome, but a humble young woman in Nazareth named Mary to carry the promised Savior. Traveling to Bethlehem during a census, Mary laid newborn Jesus in a feeding trough—while angels filled the midnight hills announcing 'great joy for all the people' to ordinary shepherds keeping watch.",
    verse: "Do not be afraid. I bring you good news that will cause great joy for all the people.", verseRef: "Luke 2:10",
    lesson: "God loves entering ordinary places—humility is the doorway through which the greatest joy arrives.",
    challenges: [
      { type: "quiz", prompt: "Who received the very first angelic announcement of Jesus' birth?", options: ["Shepherds in the fields", "Roman senators", "Palace scribes", "Wealthy merchants"], answer: 0, explain: "God chose humble outsiders to hear the greatest news first." },
      { type: "quiz", prompt: "How did Mary answer Gabriel's astonishing news in Luke 1:38?", options: ["'I am the Lord's servant. May your word be fulfilled.'", "'Ask someone richer.'", "'Wait until I am older.'", "'Send a sign first.'"], answer: 0, explain: "Mary's brave 'yes' reshaped human history." },
      { type: "wisdom", prompt: "What does Jesus being born in a humble manger tell us about God's heart?", options: ["He comes close to everyday, overlooked people", "He values luxury above mercy", "He hides from sinners", "Only kings may approach Him"], answer: 0, explain: "Emmanuel means 'God with us'—right in our ordinary world." }
    ]
  },
  {
    id: "ch-25", eraId: "era-8", num: 25, title: "Sermon on the Mount", ref: "Matthew 5–7",
    unlockPerson: "john-baptist", bookId: "matthew",
    story: "Seated on a sunlit Galilean hillside, Jesus unveiled what life looks like under God's gentle reign. He blessed the poor in spirit, the gentle, the merciful, and the peacemakers. Calling His followers salt and light, He taught the Lord's Prayer, warned against anxious hoarding, and urged everyone to build their house on the solid rock of His words.",
    verse: "Blessed are the peacemakers, for they will be called children of God.", verseRef: "Matthew 5:9",
    lesson: "Hearing Jesus' words feels inspiring—actually practicing them is what builds a life that survives storms.",
    challenges: [
      { type: "quiz", prompt: "In Jesus' closing story of the Sermon on the Mount, what does the wise builder build upon?", options: ["Solid rock", "Shifting sand", "Dry timber", "Loose gravel"], answer: 0, explain: "Rock represents putting Jesus' teachings into real daily practice." },
      { type: "quiz", prompt: "Which two everyday symbols does Jesus call His followers in Matthew 5?", options: ["Salt and light", "Gold and iron", "Clouds and wind", "Shields and spears"], answer: 0, explain: "Followers bring flavor, preservation, and warm hope to a dark world." },
      { type: "wisdom", prompt: "How does Jesus respond to anxious worry about tomorrow in Matthew 6?", options: ["Look at God's care for birds and flowers—seek His kingdom first", "Work twice as hard in fear", "Never plan for anything", "Pretend feelings don't exist"], answer: 0, explain: "Trusting the Father's care frees us to live generously today." }
    ]
  },
  {
    id: "ch-26", eraId: "era-8", num: 26, title: "Mercy & The Empty Tomb", ref: "Luke 10, 15 & John 20",
    unlockPerson: "mary-magdalene", bookId: "john",
    story: "Through stories like the Good Samaritan and the Prodigal Son, Jesus showed a Father who runs down the road to embrace returning kids—and a love that crosses every rival boundary to bind up wounds. After laying down His life on the cross to heal humanity, Jesus rose victorious. In the quiet garden dawn, Mary Magdalene wept until the risen Savior spoke her name.",
    verse: "I have seen the Lord!", verseRef: "John 20:18",
    lesson: "Because Jesus defeated sin and death, no grief is hopeless and no wanderer is beyond the Father's welcome.",
    challenges: [
      { type: "quiz", prompt: "In the parable of the Good Samaritan, who actually stopped to help the injured traveler?", options: ["An unexpected outsider—the Samaritan", "The busy priest", "The passing Levite", "The town mayor"], answer: 0, explain: "Jesus expanded 'neighbor' to mean anyone in need right in front of us." },
      { type: "quiz", prompt: "What did the father do when the prodigal son walked back down the road?", options: ["Ran with compassion, hugged him, and threw a feast", "Locked the gate", "Charged him double rent", "Made him wait a month"], answer: 0, explain: "Luke 15 pictures God's overflowing joy when someone comes home." },
      { type: "quiz", prompt: "Who was the very first witness to tell the disciples Jesus had risen?", options: ["Mary Magdalene", "Nicodemus", "Pilate", "Thomas"], answer: 0, explain: "Jesus gently called Mary by name and sent her with the joyful news." }
    ]
  },

  // ERA 9: THE EARLY CHURCH
  {
    id: "ch-27", eraId: "era-9", num: 27, title: "Pentecost & Bold Peter", ref: "Acts 2, 4",
    unlockPerson: "peter", bookId: "acts",
    story: "Waiting together in prayer as Jesus promised, the disciples heard a rushing wind and saw gentle tongues of fire as the Holy Spirit filled them. Peter—who weeks earlier had denied Jesus in fear—stepped forward and preached boldly to crowds from every nation. Three thousand believed that very day, forming a generous, joyful family that shared meals and cared for every need.",
    verse: "You will receive power when the Holy Spirit comes on you; and you will be my witnesses.", verseRef: "Acts 1:8",
    lesson: "God loves turning fearful, stumbling hearts into brave witnesses filled with generous community.",
    challenges: [
      { type: "quiz", prompt: "What miracle amazed visitors from many nations on Pentecost?", options: ["Everyone heard God's wonders in their own language", "The temple roof opened", "Gold rained down", "A river parted"], answer: 0, explain: "God's good news immediately welcomed every culture and tongue." },
      { type: "quiz", prompt: "How did the first believers treat those who lacked food or shelter?", options: ["Shared generously so no one went without", "Told them to fend for themselves", "Sent them away", "Kept charity secret"], answer: 0, explain: "Radical generosity made their love unmistakably real." },
      { type: "wisdom", prompt: "Peter went from denying Jesus to preaching courageously. That teaches us:", options: ["Grace restores past failures for future purpose", "One mistake disqualifies you forever", "Fear never heals", "Only quiet people lead"], answer: 0, explain: "With the Spirit's help, our weakest moments become testimony." }
    ]
  },
  {
    id: "ch-28", eraId: "era-9", num: 28, title: "Damascus Road & Philippi", ref: "Acts 9, 16",
    unlockPerson: "lydia", bookId: "acts",
    story: "Fierce persecutor Saul marched toward Damascus—until blinding light and Jesus' voice stopped him in his tracks: 'Why do you persecute me?' Transformed by grace and welcomed by Barnabas, Saul became Paul, crossing the sea to Europe. By a quiet riverbank in Philippi, merchant Lydia opened her heart and home—becoming Europe's first church—and soon after, Paul and Silas sang hymns at midnight inside a shaking prison.",
    verse: "The Lord opened her heart to respond to Paul's message.", verseRef: "Acts 16:14",
    lesson: "No heart is too hardened for grace—and everyday hospitality and midnight praise open prison doors.",
    challenges: [
      { type: "quiz", prompt: "Who courageously vouched for newly converted Saul when Jerusalem believers feared him?", options: ["Barnabas", "Herod", "Pilate", "Ananias of Corinth"], answer: 0, explain: "Barnabas lived up to his nickname 'Son of Encouragement.'" },
      { type: "quiz", prompt: "What trade did Lydia practice in Philippi?", options: ["Merchant of purple cloth", "Tentmaker", "Fisherwoman", "Baker"], answer: 0, explain: "Purple dye was prized luxury fabric; Lydia used her resources generously." },
      { type: "wisdom", prompt: "Locked in chains at midnight, Paul and Silas chose to pray and sing hymns. Why is that powerful?", options: ["Praise anchors joy when circumstances look locked shut", "They wanted to annoy guards", "They knew Rome would apologize", "They forgot they were hurt"], answer: 0, explain: "Their peace ultimately led the jailer and his family to faith." }
    ]
  },

  // ERA 10: LETTERS & NEW CREATION
  {
    id: "ch-29", eraId: "era-10", num: 29, title: "Grace, Love & Fruit", ref: "Romans – 2 Timothy",
    unlockPerson: "paul", bookId: "romans",
    story: "Through letters carried across dusty roads and rocky seas, Paul, James, Peter, and John taught young churches how to live like Jesus. Romans anchored them in unbreakable grace; 1 Corinthians crowned love as the greatest way; Galatians pictured a heart growing nine fruits of the Spirit; Ephesians suited believers in the Armor of God; and Timothy reminded every generation to lead boldly by example.",
    verse: "And now these three remain: faith, hope and love. But the greatest of these is love.", verseRef: "1 Corinthians 13:13",
    lesson: "Christian growth isn't about earning love—it's resting in God's grace until His love overflows from you.",
    challenges: [
      { type: "quiz", prompt: "According to 1 Corinthians 13, what is the greatest of faith, hope, and love?", options: ["Love", "Knowledge", "Speaking loudly", "Miracles"], answer: 0, explain: "Love endures forever and gives meaning to every spiritual gift." },
      { type: "quiz", prompt: "Which of these is part of the Fruit of the Spirit in Galatians 5?", options: ["Patience, kindness, and self-control", "Rivalry and pride", "Harshness and speed", "Wealth and luck"], answer: 0, explain: "The Spirit grows Christ-like character inside us gradually." },
      { type: "verse", prompt: "Complete Romans 8:39: 'Nothing will be able to separate us from the ______ of God.'", options: ["love", "law", "buildings", "scrolls"], answer: 0, explain: "Neither height, depth, trouble, nor tomorrow can break God's hold." }
    ]
  },
  {
    id: "ch-30", eraId: "era-10", num: 30, title: "All Things Made New", ref: "Revelation 5, 21–22",
    unlockPerson: "john", bookId: "revelation",
    story: "Exiled on the rocky island of Patmos, elderly apostle John received a soaring glimpse behind history's curtain. Every nation and language gathered singing to the victorious Lamb. Best of all, God brought heaven down to earth—wiping away every tear, ending death and mourning forever, and letting the sparkling River of Life flow beneath fruit-bearing trees. The Bible ends where it began—in a restored garden city, with God dwelling lovingly among His people.",
    verse: "He will wipe every tear from their eyes. There will be no more death or mourning or crying or pain.", verseRef: "Revelation 21:4",
    lesson: "From Genesis to Revelation, God's story moves unmistakably toward healing, joy, and home.",
    challenges: [
      { type: "quiz", prompt: "How does Revelation 21 picture God's relationship with humanity in the new creation?", options: ["God Himself dwells right among His people", "He stays hidden behind clouds", "Only angels live there", "The world ends in silence"], answer: 0, explain: "Genesis' Eden intimacy is beautifully restored forever." },
      { type: "quiz", prompt: "What flows through the center of the New Jerusalem in Revelation 22?", options: ["The crystal-clear river of the water of life", "A moat of fire", "A canyon of stone", "A dry desert road"], answer: 0, explain: "Alongside the river grows the tree of life with leaves for healing nations." },
      { type: "wisdom", prompt: "What is the single thread tying all 66 books from Genesis 1 to Revelation 22 together?", options: ["God's rescuing love making broken things whole again", "Human perfection saving the world", "Rules alone without grace", "Random disconnected legends"], answer: 0, explain: "Creation, promise, cross, church, and new creation form one unified story of grace!" }
    ]
  },
];
