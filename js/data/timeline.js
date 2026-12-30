// 10 curated chronological Timeline Builder rounds spanning Genesis to Revelation.
// Each `events` array is stored in TRUE chronological order; the game shuffles them for the player.

export const TIMELINE_ROUNDS = [
  {
    id: "tl-1",
    title: "The Very Beginning",
    era: "Genesis",
    explain: "Genesis unfolds from Creation to Noah's Ark, Babel's scattering, Abraham's covenant call, and finally Joseph rescuing his family in Egypt.",
    events: [
      { id: "a", text: "God speaks light and life into Creation", ref: "Genesis 1" },
      { id: "b", text: "Noah builds the ark and survives the great flood", ref: "Genesis 6–9" },
      { id: "c", text: "Languages are confused at the Tower of Babel", ref: "Genesis 11" },
      { id: "d", text: "God calls Abraham to journey to a promised land", ref: "Genesis 12" },
      { id: "e", text: "Joseph rises in Egypt and saves his family from famine", ref: "Genesis 41–45" }
    ]
  },
  {
    id: "tl-2",
    title: "From Slavery to Canaan",
    era: "Exodus – Joshua",
    explain: "God frees Israel through Moses, gives His covenant at Sinai, sustains them for 40 wilderness years, and brings them across the Jordan with Joshua.",
    events: [
      { id: "a", text: "God speaks to Moses from the burning bush", ref: "Exodus 3" },
      { id: "b", text: "Israel crosses safely through the parted Red Sea", ref: "Exodus 14" },
      { id: "c", text: "Moses receives the Ten Commandments at Sinai", ref: "Exodus 20" },
      { id: "d", text: "The walls of Jericho collapse after seven days", ref: "Joshua 6" }
    ]
  },
  {
    id: "tl-3",
    title: "Judges to Royal Throne",
    era: "Judges – 1 Kings",
    explain: "After the era of judges like Deborah and Gideon, Samuel anoints Saul and then David, whose son Solomon builds the temple.",
    events: [
      { id: "a", text: "Deborah leads Israel to victory over iron chariots", ref: "Judges 4" },
      { id: "b", text: "Gideon's 300 rout Midian with trumpets and lamps", ref: "Judges 7" },
      { id: "c", text: "Ruth loyally stays with Naomi and marries Boaz", ref: "Ruth 1–4" },
      { id: "d", text: "Young David defeats Goliath with a sling", ref: "1 Samuel 17" },
      { id: "e", text: "King Solomon dedicates the Jerusalem temple", ref: "1 Kings 8" }
    ]
  },
  {
    id: "tl-4",
    title: "Prophets, Exile & Return",
    era: "1 Kings – Nehemiah",
    explain: "Elijah calls the kingdom back before exile sends Daniel to Babylon; later Cyrus allows return, Esther saves her people, and Nehemiah rebuilds the walls.",
    events: [
      { id: "a", text: "Elijah calls down fire on Mount Carmel", ref: "1 Kings 18" },
      { id: "b", text: "Daniel is protected inside the lions' den", ref: "Daniel 6" },
      { id: "c", text: "Queen Esther risks her life before the Persian king", ref: "Esther 5" },
      { id: "d", text: "Nehemiah rebuilds Jerusalem's walls in 52 days", ref: "Nehemiah 6" }
    ]
  },
  {
    id: "tl-5",
    title: "The Story of Jesus",
    era: "Matthew – John",
    explain: "The Gospels move from Jesus' birth in Bethlehem, baptism by John, teaching and miracles, to His cross, empty tomb, and ascension.",
    events: [
      { id: "a", text: "Jesus is born in Bethlehem and visited by shepherds", ref: "Luke 2" },
      { id: "b", text: "John baptizes Jesus in the Jordan River", ref: "Matthew 3" },
      { id: "c", text: "Jesus delivers the Sermon on the Mount", ref: "Matthew 5–7" },
      { id: "d", text: "Jesus feeds 5,000 from five loaves and two fish", ref: "John 6" },
      { id: "e", text: "Mary Magdalene discovers the risen Jesus", ref: "John 20" }
    ]
  },
  {
    id: "tl-6",
    title: "Birth of the Early Church",
    era: "Acts",
    explain: "After Pentecost empowers the apostles, the gospel spreads from Jerusalem through Stephen's witness, Saul's conversion, and Paul's journeys to Europe and Rome.",
    events: [
      { id: "a", text: "The Holy Spirit fills believers at Pentecost", ref: "Acts 2" },
      { id: "b", text: "Stephen becomes the first martyr of the church", ref: "Acts 7" },
      { id: "c", text: "Saul encounters Jesus on the Damascus road", ref: "Acts 9" },
      { id: "d", text: "Lydia welcomes the gospel in Philippi", ref: "Acts 16" },
      { id: "e", text: "Paul sails through a shipwreck on the way to Rome", ref: "Acts 27" }
    ]
  },
  {
    id: "tl-7",
    title: "Grand Sweep of the Bible",
    era: "Genesis – Revelation",
    explain: "Scripture tells one continuous story: Creation, covenant with Israel, the coming of Christ, the global church, and God making all things new.",
    events: [
      { id: "a", text: "Creation and the Garden of Eden", ref: "Genesis 1–2" },
      { id: "b", text: "The Exodus and covenant at Mount Sinai", ref: "Exodus 14–20" },
      { id: "c", text: "King David's reign and the Psalms", ref: "2 Samuel / Psalms" },
      { id: "d", text: "Jesus' life, death, and resurrection", ref: "The Gospels" },
      { id: "e", text: "The New Heaven, New Earth, and River of Life", ref: "Revelation 21–22" }
    ]
  },
  {
    id: "tl-8",
    title: "Order of the Books",
    era: "Whole Canon",
    explain: "Reading through the Bible moves from the Law (Exodus), to History (Ruth), Poetry (Psalms), Major Prophets (Isaiah), and New Testament Letters (Romans).",
    events: [
      { id: "a", text: "Exodus", ref: "Book 2 of 66" },
      { id: "b", text: "Ruth", ref: "Book 8 of 66" },
      { id: "c", text: "Psalms", ref: "Book 19 of 66" },
      { id: "d", text: "Isaiah", ref: "Book 23 of 66" },
      { id: "e", text: "Romans", ref: "Book 45 of 66" }
    ]
  },
  {
    id: "tl-9",
    title: "New Testament Journey",
    era: "Gospels – Prophecy",
    explain: "The New Testament opens with the Gospels, continues with Acts, teaches through the Letters, and closes with John's vision in Revelation.",
    events: [
      { id: "a", text: "Luke's Gospel", ref: "Book 42" },
      { id: "b", text: "Book of Acts", ref: "Book 44" },
      { id: "c", text: "Galatians (Fruit of the Spirit)", ref: "Book 48" },
      { id: "d", text: "James (Faith in Action)", ref: "Book 59" },
      { id: "e", text: "Revelation (All Things New)", ref: "Book 66" }
    ]
  },
  {
    id: "tl-10",
    title: "Songs of Hope Across Scripture",
    era: "Exodus – Revelation",
    explain: "From Miriam by the Red Sea to the angels at Bethlehem and the new song in heaven, God's people celebrate rescue with song.",
    events: [
      { id: "a", text: "Miriam sings after crossing the Red Sea", ref: "Exodus 15" },
      { id: "b", text: "David sings 'The Lord is my shepherd'", ref: "Psalm 23" },
      { id: "c", text: "Mary sings the Magnificat praising God's mercy", ref: "Luke 1" },
      { id: "d", text: "Paul and Silas sing hymns in a midnight prison", ref: "Acts 16" },
      { id: "e", text: "Every nation sings a new song before the throne", ref: "Revelation 5" }
    ]
  }
];
