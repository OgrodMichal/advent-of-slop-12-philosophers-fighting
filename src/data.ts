// The cast and their "deep" statements. The statements are parody; the facts the owl gives are real.

export type PhilosopherId = 'socrates' | 'plato' | 'diogenes' | 'descartes' | 'kant' | 'nietzsche' | 'camus' | 'beauvoir' | 'teen';

export interface Statement {
  /** The "I'm 14 and this is deep" version of something the philosopher is known for. */
  deep: string;
  /** A few words lifted from it, for the replies that quote it back. */
  key: string;
  /** The reply that actually refutes it. */
  rebuttal: string;
  /** Two replies on the same subject that sound deep and refute nothing. */
  shallow: [string, string];
  /** What the owl says afterwards: the real reference. */
  fact: string;
}

export interface Ability {
  /** eliminate: remove one wrong reply. shrug: the first wrong reply costs nothing. double: the first rebuttal counts twice. */
  kind: 'eliminate' | 'shrug' | 'double';
  name: string;
}

export const ABILITY_TEXT: Record<Ability['kind'], string> = {
  eliminate: 'strike out one wrong reply',
  shrug: 'your first slip costs nothing',
  double: 'your first rebuttal counts twice',
};

export interface Philosopher {
  id: PhilosopherId;
  name: string;
  tagline: string;
  intro: string;
  gloat: string;
  defeat: string;
  /** How this philosopher starts a final reply when the player is playing them. */
  opener: string;
  /** What playing them gives you, once per debate. */
  ability: Ability;
  /** Their real method, as a question. "{k}" is replaced by the statement's key. The right move when pressing. */
  press: string[];
  /** Their own catchphrases turned into captions. The wrong move when pressing. */
  pose: string[];
  /** How they wriggle out when pressed, as the opponent. */
  dodge: string[];
  statements: Statement[];
}

export const PHILOSOPHERS: Philosopher[] = [
  {
    id: 'socrates',
    name: 'Socrates',
    tagline: 'Athens, 5th century BC. Asks questions.',
    intro: "I'm just asking questions. You wouldn't get it.",
    gloat: 'And what IS an argument? You don\'t know. Nobody does.',
    defeat: "Fine. I'll drink to that.",
    opener: "Then help me understand. ",
    ability: { kind: "eliminate", name: "Socratic irony" },
    press: [
      "You say \"{k}\". What exactly do you mean by it?",
      "Help me, I am slow. If \"{k}\" is true, what follows from it?",
      "Would you still say \"{k}\" if a stranger in the market said it to you?",
    ],
    pose: [
      "\"{k}\" is a question pretending to be an answer. Like all of us.",
      "I asked the oracle about \"{k}\". She left me on read.",
      "\"{k}\"... I know nothing about it, which is why I win.",
      "The wisest reply to \"{k}\" is silence. Loud silence.",
    ],
    dodge: [
      "And what is \"{k}\", really? See, you can't say either.",
      "I am only asking questions about \"{k}\". Answers are your problem.",
      "Interesting. But have you examined why \"{k}\" upsets you?",
    ],
    statements: [
      {
        deep: 'The only thing I know is that I know nothing. So technically I am the smartest person here.',
        key: "I know nothing",
        rebuttal: "If you know nothing, how do you know you're the smartest?",
        shallow: ["Knowing nothing is the new knowing everything. Schools hate this.", "I also know nothing, and you don't see me bragging. That makes me smarter."],
        fact: 'In Plato\'s "Apology" Socrates only says he does not think he knows what he does not know. "I know that I know nothing" is a later paraphrase.',
      },
      {
        deep: "I never wrote a book. Real wisdom can't be screenshotted.",
        key: "real wisdom",
        rebuttal: "Convenient. So every quote of yours is really Plato's fan fiction?",
        shallow: ["Books are just trees that were forced to have opinions.", "Real wisdom is the screenshots we never took along the way."],
        fact: 'Socrates left no writings. We know him through Plato, Xenophon and a comedy by Aristophanes that makes fun of him.',
      },
      {
        deep: "The unexamined life is not worth living. That's why I stare out of bus windows when it rains.",
        key: "the unexamined life",
        rebuttal: 'Examining meant cross-questioning people in the market, not looking sad near glass.',
        shallow: ["The rain on the window is examining you back. Think about it.", "I examined my life once. It left me on read."],
        fact: 'The line comes from his trial in 399 BC (Apology 38a). His method, the elenchus, was questioning people until their claims fell apart.',
      },
      {
        deep: 'They sentenced me to death for asking questions. Society fears those who think.',
        key: "society fears those who think",
        rebuttal: 'The charges were impiety and corrupting the youth, and the vote was fairly close.',
        shallow: ["They can kill the questioner, but they can't kill the question mark.", "Society has always feared thinkers. That's why I keep my thoughts on airplane mode."],
        fact: 'Plato has Socrates remark that if only thirty votes had gone the other way, he would have been acquitted (Apology 36a).',
      },
    ],
  },
  {
    id: 'plato',
    name: 'Plato',
    tagline: 'Athens, 4th century BC. Left the cave.',
    intro: 'Everything you see is a cheap copy. Including you.',
    gloat: 'A shadow of an argument. I have seen better on cave walls.',
    defeat: 'This is only the shadow of a defeat. The real one is elsewhere.',
    opener: 'Step out of the cave. ',
    ability: { kind: 'eliminate', name: 'Recollection' },
    press: [
      'Is "{k}" the thing itself, or only one example of it?',
      'You have given me "{k}". Now give me the definition that covers every case.',
      'Who taught you "{k}"? Did they know it, or only believe it?',
    ],
    pose: [
      '"{k}" is a shadow. The real "{k}" is in another realm.',
      'I knew "{k}" before I was born. I just forgot.',
      '"{k}" would never happen in my republic.',
      'The ideal "{k}" exists. You have just never seen it. Sad.',
    ],
    dodge: [
      'That is only the shadow of "{k}". The Form of it agrees with me.',
      'You would understand "{k}" if you had left the cave.',
      'In my republic, "{k}" is simply the law.',
    ],
    statements: [
      {
        deep: "We are all prisoners in a cave, staring at shadows. That's why I deleted social media.",
        key: 'prisoners in a cave',
        rebuttal: 'In your story the one who gets out has to go back down for the others. You just logged off.',
        shallow: ['The shadows on the wall have more followers than the sun.', 'I left the cave once. The light had a paywall.'],
        fact: '"Republic", Book VII: the freed prisoner is obliged to return to the cave and help those still chained there.',
      },
      {
        deep: 'This chair is just a shadow of the perfect Chair. Nothing in this room is real.',
        key: 'nothing in this room is real',
        rebuttal: 'Your own dialogue "Parmenides" tears into the Forms, and your best student never bought them.',
        shallow: ['The perfect Chair exists. It is just always taken.', 'Nothing is real except the feeling of sitting alone.'],
        fact: 'In the "Parmenides" Plato has his theory of Forms taken apart, and Aristotle argues against it at length in the "Metaphysics".',
      },
      {
        deep: "Philosophers should be kings. I'm not saying it should be me. But it should be me.",
        key: 'philosophers should be kings',
        rebuttal: 'You tried to coach a ruler in Syracuse, twice. It went so badly you barely got home.',
        shallow: ['A crown is just a hat that makes people listen.', 'Kings rule lands. Philosophers rule the group chat.'],
        fact: 'Plato went to Syracuse to advise the young tyrant Dionysius II, in 367 and again in 361 BC. Both visits failed; the "Seventh Letter" tells the story.',
      },
      {
        deep: "Platonic love is the purest love. That's what I tell myself in the friend zone.",
        key: 'the purest love',
        rebuttal: 'In your "Symposium" love starts with one beautiful body and climbs to Beauty itself. "Just friends" is not in there.',
        shallow: ['The friend zone is just a cave with better lighting.', 'True love is a shadow. Mine does not text back either.'],
        fact: 'The ladder of love is Diotima\'s speech in the "Symposium". The phrase "Platonic love" was coined by Marsilio Ficino in the 15th century.',
      },
    ],
  },
  {
    id: 'diogenes',
    name: 'Diogenes',
    tagline: 'Sinope, 4th century BC. Lives in a jar.',
    intro: "I'm not homeless. I'm home-free.",
    gloat: 'I have owned nothing my whole life, and now I own you.',
    defeat: "Whatever. Move. You're in my sun.",
    opener: "Hah! ",
    ability: { kind: "shrug", name: "Shamelessness" },
    press: [
      "\"{k}\"? Show me. Right here, in the street. I'll wait.",
      "Say \"{k}\" again, but without the audience. Does it still work?",
      "What does \"{k}\" cost you? If nothing, it is decoration.",
    ],
    pose: [
      "\"{k}\" is what dogs would say if they wanted followers.",
      "I had \"{k}\" once. I threw it away with my cup.",
      "\"{k}\" doesn't fit in my jar, so it isn't real.",
      "Bark. That is my whole answer to \"{k}\".",
    ],
    dodge: [
      "\"{k}\" is how I live. You only quote things.",
      "Move. Your question about \"{k}\" is blocking my sun.",
      "I answered \"{k}\" by owning nothing. Where is your answer?",
    ],
    statements: [
      {
        deep: 'I live in a jar, because houses are just boxes society puts you in.',
        key: "boxes society puts you in",
        rebuttal: 'A jar is also a box. Just rounder, and in the middle of the marketplace.',
        shallow: ["We are all living in a jar. Yours just has a mortgage.", "Houses have walls so you can't see how free you could be."],
        fact: 'Diogenes is said to have lived in a pithos, a large ceramic storage jar, in Athens. The "barrel" came from later translations.',
      },
      {
        deep: 'I carry a lamp in daylight, looking for an honest man. All I find is followers.',
        key: "an honest man",
        rebuttal: 'You are holding a lamp at noon so people look at you. That is content creation.',
        shallow: ["The honest man was inside you the whole time. Turn the lamp around.", "Followers walk behind you because they are afraid of your light."],
        fact: 'In Diogenes Laertius the line is just "I am looking for a man". The word "honest" was added by later retellings.',
      },
      {
        deep: 'The most powerful man alive offered me anything. I told him to move, he was blocking my sun. Stay humble.',
        key: "stay humble",
        rebuttal: 'Retelling how humble you were to a king is not humble.',
        shallow: ["Kings can block your sun, but never your shine.", "The sun doesn't ask who is powerful. It burns everyone equally."],
        fact: 'The story is about Alexander the Great at Corinth. Plutarch adds that Alexander said: "If I were not Alexander, I would wish to be Diogenes."',
      },
      {
        deep: 'Plato said man is a featherless biped. I plucked a chicken. Checkmate, education system.',
        key: "checkmate",
        rebuttal: "You beat one definition, not education. Plato's school just added \"with broad flat nails\".",
        shallow: ["The chicken was more human than most people I know.", "School plucks your feathers, then asks why you can't fly."],
        fact: 'Diogenes Laertius tells it: he brought the plucked bird to the Academy and said "Here is Plato\'s man", and the definition was amended.',
      },
    ],
  },
  {
    id: 'descartes',
    name: 'Descartes',
    tagline: 'France, 17th century. Doubts everything.',
    intro: "I think, therefore I'm better than you.",
    gloat: 'I doubt you will recover from that.',
    defeat: 'I doubt that just happened.',
    opener: "Let us be clear and distinct. ",
    ability: { kind: "eliminate", name: "Methodic doubt" },
    press: [
      "Let me doubt \"{k}\" for a moment. What part of it could not be false?",
      "Break \"{k}\" into its smallest pieces. Which piece is actually certain?",
      "Is \"{k}\" clear and distinct, or does it only feel that way?",
    ],
    pose: [
      "I doubt \"{k}\". I doubt you. I doubt this debate. I win.",
      "\"{k}\" is what the evil demon wants you to think.",
      "I think about \"{k}\", therefore it is. That is how it works.",
      "\"{k}\" is a dream, and I am the only one awake.",
    ],
    dodge: [
      "I doubted \"{k}\" already, by a stove. It survived. Probably.",
      "You cannot be certain I am wrong about \"{k}\". Therefore I am right.",
      "\"{k}\" is clear and distinct to me. Your perception is the problem.",
    ],
    statements: [
      {
        deep: "I think, therefore I am. You scroll, therefore you aren't.",
        key: "therefore I am",
        rebuttal: 'Scrolling still needs someone doing it. By your own argument, I am.',
        shallow: ["I scroll, therefore I am tired. Checkmate, philosophy.", "You think too much. That's why you are, and why you're sad."],
        fact: '"Cogito, ergo sum" is from the "Discourse on the Method" (1637). The point is that even doubting proves there is a doubter.',
      },
      {
        deep: 'What if everything is a dream and an evil demon runs it all? Wake up, sheeple.',
        key: "an evil demon",
        rebuttal: "The demon was your thought experiment. You used it once, then went back to trusting the world.",
        shallow: ["What if the demon is also dreaming, and we are his alarm clock?", "I woke up once. Reality had worse graphics."],
        fact: 'In the "Meditations" (1641) the evil demon is a tool for doubting as hard as possible, not something Descartes believed in.',
      },
      {
        deep: "My mind and my body are two separate things. That's why I'm here physically, but not mentally.",
        key: "not mentally here",
        rebuttal: 'Then how does your mind move your arm? Princess Elisabeth asked first, and you never really answered.',
        shallow: ["My body goes to work. My mind called in sick years ago.", "The mind is a ghost driving a meat car without a licence."],
        fact: 'Elisabeth of Bohemia pressed him on this in letters from 1643. His best guess was that the two meet in the pineal gland.',
      },
      {
        deep: 'I doubt everything. Trust no one. Not even this quote.',
        key: "trust no one",
        rebuttal: 'You doubted everything once, on purpose, next to a stove, to keep what survived.',
        shallow: ["I doubt that you doubt. Doubt is just trust wearing sunglasses.", "Trust is a mirror. Once it cracks, you see seven of you lying."],
        fact: 'His doubt was a method, not a mood. The "Discourse" describes him working it out in 1619, shut in a stove-heated room.',
      },
    ],
  },
  {
    id: 'kant',
    name: 'Kant',
    tagline: 'Königsberg, 18th century. Never late.',
    intro: "I don't have a schedule. The schedule has me.",
    gloat: 'If everyone argued like you, there would be no arguments. Universalize that.',
    defeat: 'If everyone lost like this... it would actually be fine.',
    opener: "Strictly speaking: ",
    ability: { kind: "double", name: "Categorical imperative" },
    press: [
      "Suppose everyone lived by \"{k}\". Would it still be possible at all?",
      "Is \"{k}\" a rule for every rational being, or just for you today?",
      "What makes \"{k}\" possible in the first place? Start there.",
    ],
    pose: [
      "\"{k}\" is my duty. Duty is \"{k}\". I walk at half past three.",
      "No one can know \"{k}\" in itself. So I am right by default.",
      "\"{k}\" is categorical. I don't make the rules. I am the rules.",
      "\"{k}\" is sublime, like the stars above me and the me within me.",
    ],
    dodge: [
      "\"{k}\" holds universally. I checked, from Königsberg.",
      "You only see the appearance of \"{k}\". The real one agrees with me.",
      "It is my duty to stand by \"{k}\". Feelings don't enter into it.",
    ],
    statements: [
      {
        deep: "Act only as you'd want everyone to act. That's why I never reply to texts.",
        key: "never reply",
        rebuttal: "If nobody ever replied, texting wouldn't exist. Your rule fails your own test.",
        shallow: ["A text left on read is the only honest answer.", "If everyone acted like me, the world would finally be quiet."],
        fact: 'The categorical imperative, "Groundwork" (1785): act only on a maxim you could will to become a universal law.',
      },
      {
        deep: 'You can never know the real me. You only see what your mind lets you see.',
        key: "the real me",
        rebuttal: 'That is true of tables as well. It is about all experience, not your mysterious personality.',
        shallow: ["Nobody knows the real anyone. We are all login screens.", "My mind lets me see the real you, and I wish it didn't."],
        fact: 'In the "Critique of Pure Reason" (1781) we know things as they appear to us (phenomena), never the thing in itself.',
      },
      {
        deep: 'I never left my hometown. Real ones travel inside their minds.',
        key: "travel inside the mind",
        rebuttal: 'You also lectured on geography for decades, about places you never saw.',
        shallow: ["The longest journey is from your bed to your potential.", "Travel is just running away with better photos."],
        fact: 'Kant spent his whole life in and around Königsberg, and taught a popular course on physical geography there for about forty years.',
      },
      {
        deep: 'Never lie. Not even to a murderer at the door. Fake people are the real murderers.',
        key: "never lie",
        rebuttal: "So you would tell the murderer where your friend is hiding? That's your actual essay, and people still argue with it.",
        shallow: ["The murderer at the door is more honest than a friend who texts \"on my way\".", "A lie has many faces. The truth has one, and no friends."],
        fact: 'The essay is "On a Supposed Right to Lie from Philanthropy" (1797), and it is still one of his most disputed positions.',
      },
    ],
  },
  {
    id: 'nietzsche',
    name: 'Nietzsche',
    tagline: 'Germany, 19th century. The mustache.',
    intro: "You can't handle my mustache, let alone my truth.",
    gloat: 'Weak. I have seen stronger arguments from a herd animal.',
    defeat: "That did not kill me. Sadly, it didn't make me stronger either.",
    opener: "Listen, last man. ",
    ability: { kind: "double", name: "The hammer" },
    press: [
      "Who needs \"{k}\" to be true? What does believing it do for you?",
      "Would you say \"{k}\" again, and again, forever? Then say it louder.",
      "Is \"{k}\" your own, or did the herd hand it to you?",
    ],
    pose: [
      "\"{k}\" is dead. And we killed it.",
      "\"{k}\" is for the weak. I only speak in italics.",
      "Beyond \"{k}\" and evil, there is only my mustache.",
      "I stared into \"{k}\". It blinked first.",
    ],
    dodge: [
      "\"{k}\" is beyond good and evil. And beyond you.",
      "Only the weak ask what \"{k}\" means. The strong just feel it.",
      "I said \"{k}\" with a hammer. Did you not hear it?",
    ],
    statements: [
      {
        deep: "God is dead. And we killed him. Anyway, I don't believe in labels.",
        key: "God is dead",
        rebuttal: 'That was a warning shouted by a madman in your book, not a victory lap.',
        shallow: ["Labels are dead too. And we killed them. With labels.", "If God is dead, then who keeps leaving me on read?"],
        fact: '"The Gay Science" (1882), section 125: a madman in the marketplace asks how we will ever cope with what we have done.',
      },
      {
        deep: "What doesn't kill me makes me stronger. Except Mondays.",
        key: "makes me stronger",
        rebuttal: 'You wrote that in 1888 and collapsed a few months later. Some things just weaken you.',
        shallow: ["Mondays don't kill you. They make you wish for a stronger Friday.", "What doesn't kill you just comes back with a calendar invite."],
        fact: 'The line is from "Twilight of the Idols", written in 1888. Nietzsche had his breakdown in Turin in January 1889.',
      },
      {
        deep: "If you stare into the abyss, the abyss stares back. That's why I don't make eye contact.",
        key: "the abyss",
        rebuttal: 'The first half of that line is about not becoming a monster while fighting monsters. You skipped it.',
        shallow: ["I stared into the abyss and it asked how I was. I said \"fine\".", "Eyes are windows to the soul. Mine are closed for renovation."],
        fact: '"Beyond Good and Evil" (1886), section 146. The warning is about what a fight does to the fighter.',
      },
      {
        deep: "I am the Übermensch. I'm built different.",
        key: "built different",
        rebuttal: "The Übermensch is a goal Zarathustra announces for humanity. Nobody gets to claim the title, least of all you.",
        shallow: ["Everyone is built different. That makes us all the same.", "I'm not built different. I'm just unfinished, like everything beautiful."],
        fact: 'From "Thus Spoke Zarathustra" (1883 to 1885). Nietzsche never called himself one.',
      },
    ],
  },
  {
    id: 'camus',
    name: 'Camus',
    tagline: 'Algeria and France, 20th century. The absurd.',
    intro: "Nothing matters. Anyway, here's my opening statement.",
    gloat: 'Your argument rolled back down the hill. Push it again.',
    defeat: 'One must imagine me happy about this.',
    opener: "Let's be honest. ",
    ability: { kind: "shrug", name: "Absurd shrug" },
    press: [
      "Fine, \"{k}\". And then what do you do tomorrow morning?",
      "Does \"{k}\" help anyone live, or is it just a pose with a cigarette?",
      "Say \"{k}\" to someone who is actually suffering. Still true?",
    ],
    pose: [
      "\"{k}\" is absurd. Everything is. Coffee?",
      "One must imagine \"{k}\" happy.",
      "\"{k}\" doesn't matter. Nothing does. That is my whole argument.",
      "I would answer \"{k}\", but the sun was in my eyes.",
    ],
    dodge: [
      "\"{k}\" is absurd, yes. That is the point. You wouldn't get it.",
      "I said \"{k}\" while leaning on a wall. That makes it true.",
      "One must imagine \"{k}\" making sense.",
    ],
    statements: [
      {
        deep: "One must imagine Sisyphus happy. That's me at my job, except I'm dead inside.",
        key: "dead inside",
        rebuttal: 'Dead inside is the opposite. Your Sisyphus is happy because he owns his rock.',
        shallow: ["We are all pushing a rock. Mine has a login and a manager.", "The rock rolls back down because it also hates Mondays."],
        fact: 'The last line of "The Myth of Sisyphus" (1942). The struggle itself is enough to fill a heart.',
      },
      {
        deep: "Life is meaningless. So nothing matters. So I didn't do the homework.",
        key: "nothing matters",
        rebuttal: 'You said the absurd is where you start, not where you give up. Homework included.',
        shallow: ["Homework is meaningless. But so is the teacher, and the school, and the bell.", "If nothing matters, a zero is just a circle with nothing to prove."],
        fact: 'Camus argued against nihilism: his answers to the absurd are revolt, freedom and passion.',
      },
      {
        deep: "I'm an existentialist. I wear black, and existence is my whole personality.",
        key: "existentialist",
        rebuttal: 'You spent years telling everyone you were not an existentialist.',
        shallow: ["Black isn't a colour. It's what is left when the colours stop pretending.", "Existence is everyone's personality. Most people just haven't noticed."],
        fact: 'In a 1945 interview he said, "No, I am not an existentialist." He and Sartre fell out for good in 1952.',
      },
      {
        deep: "In the midst of winter I found within me an invincible summer. So I don't need a jacket.",
        key: "an invincible summer",
        rebuttal: 'It is about resilience you found going back to Tipasa, not a weather forecast.',
        shallow: ["The coldest winter is a room full of people in jackets with no warmth.", "Inside me there is a summer too. It is cancelled due to weather."],
        fact: 'From the essay "Return to Tipasa" (1952), published in the collection "Summer".',
      },
    ],
  },
  {
    id: 'beauvoir',
    name: 'de Beauvoir',
    tagline: 'Paris, 20th century. Freedom, for everyone.',
    intro: "I don't follow trends. I define the situation.",
    gloat: 'One is not born wrong. One becomes it. You just did.',
    defeat: 'One is not born a loser. One becomes one. Apparently today.',
    opener: "Look at the situation. ",
    ability: { kind: "eliminate", name: "Situation check" },
    press: [
      "\"{k}\" for whom? Who gets to say that, and who doesn't?",
      "Is \"{k}\" a fact, or something people were taught to accept?",
      "If \"{k}\" is true for you, does it leave anyone else less free?",
    ],
    pose: [
      "\"{k}\" is a social construct. So is this debate. So are you.",
      "One is not born \"{k}\". One becomes it.",
      "I discussed \"{k}\" in a café once. It was very important.",
      "\"{k}\" is just ambiguity wearing a nice scarf.",
    ],
    dodge: [
      "\"{k}\" is my lived situation. You can't argue with a situation.",
      "One is not born agreeing with \"{k}\". One becomes it. Give it time.",
      "I wrote 800 pages on \"{k}\". Read them, then we talk.",
    ],
    statements: [
      {
        deep: 'One is not born a woman, one becomes one. Labels are for jars.',
        key: "labels are for jars",
        rebuttal: "That line isn't against labels. It says society shapes what \"woman\" means, which is worth naming.",
        shallow: ["Jars have labels and are still empty inside. Like people.", "One is not born anything. One just gets tagged in it."],
        fact: 'The opening of the second volume of "The Second Sex" (1949).',
      },
      {
        deep: "I'm free, so I do what I want. Rules are a cage and I am the bird.",
        key: "I do what I want",
        rebuttal: "You argued my freedom needs everyone else's. Doing whatever you want doesn't qualify.",
        shallow: ["A bird in a cage still sings. A human with rules just posts about it.", "The cage was never locked. We just like having somewhere to hang the mirror."],
        fact: '"The Ethics of Ambiguity" (1947): to will oneself free is also to will others free.',
      },
      {
        deep: 'Sartre and I never married. Love is just a contract written by society.',
        key: "love is just a contract",
        rebuttal: 'You two wrote your own pact and kept renewing it for 51 years. That is still a contract.',
        shallow: ["Marriage is a ring. A ring is a circle. A circle is a zero.", "True love needs no paper. Only two people and a lot of unread messages."],
        fact: 'They made the pact in 1929, at first as a two-year "lease". It lasted until Sartre died in 1980.',
      },
      {
        deep: "I'm not like other philosophers. I write novels.",
        key: "not like other philosophers",
        rebuttal: 'Sartre and Camus wrote novels too. And yours won the Goncourt, so own it.',
        shallow: ["Everyone is a novel. Most people are just the blurb.", "Other philosophers write theories. I write feelings with page numbers."],
        fact: '"The Mandarins" won the Prix Goncourt in 1954.',
      },
    ],
  },
];

/** The last opponent. Not a philosopher and not selectable: he takes over the final. */
export const BOSS: Philosopher = {
  id: 'teen',
  name: 'Kai (14)',
  tagline: 'The internet, this year. Knows everything.',
  intro: "I'm 14 and I already figured out everything you guys wrote. It's not that deep. Actually it is. You wouldn't get it.",
  gloat: "Cope. I'm literally built for this.",
  defeat: "Whatever. I wasn't even trying.",
  opener: '',
  ability: { kind: 'eliminate', name: 'Main character' },
  press: [],
  pose: [],
  dodge: [
    '"{k}" is literally common knowledge. Do your own research.',
    'You are too old to get "{k}". No offence. Some offence.',
    'I already explained "{k}" in a 40-minute video. It is unlisted.',
  ],
  statements: [
    {
      deep: 'Nietzsche said nothing matters. I read half a Wikipedia page, so I basically have a degree.',
      key: 'nothing matters',
      rebuttal: 'Nietzsche spent his life warning against nihilism. You would know if you had read the other half.',
      shallow: ["Nothing matters, and I'm the only one brave enough to not care out loud.", 'Wikipedia is just a cave wall with citations.'],
      fact: 'In his notebooks Nietzsche calls nihilism "the uncanniest of all guests". He wanted it overcome, not adopted.',
    },
    {
      deep: 'Schopenhauer said life is suffering. He would have loved my playlist.',
      key: 'life is suffering',
      rebuttal: 'He also said music is what lifts us out of it, and he played the flute every day. Your playlist is his cure, not his gloom.',
      shallow: ['Suffering is just happiness that got older.', 'My playlist has more pain in it than your whole bookshelf.'],
      fact: 'Schopenhauer, "The World as Will and Representation" (1818): music gives a pause from the endless striving of the will. He did play the flute daily.',
    },
    {
      deep: "Adults are all sheep. I'm the only one who's awake. Plato's cave, look it up.",
      key: "the only one who's awake",
      rebuttal: 'In the cave, everybody is sure they are the one seeing clearly. That is the whole trap.',
      shallow: ["Sheep don't know they're sheep. Wolves don't have bedtimes.", "I woke up once and nobody noticed. That's society."],
      fact: '"Republic", Book VII: the prisoners take the shadows for reality and would laugh at anyone who came back to tell them otherwise.',
    },
    {
      deep: "Nobody understands me. Socrates was misunderstood too, so basically we're the same person.",
      key: 'nobody understands me',
      rebuttal: 'Socrates went out and asked other people questions all day. You have muted everyone.',
      shallow: ['Being understood is for people with nothing going on inside.', "They didn't understand the ocean either, and it's still deep."],
      fact: 'In the "Apology" Socrates describes going round the politicians, poets and craftsmen of Athens, questioning each of them.',
    },
  ],
};

export const OWL_WRONG: string[] = [
  'That is not an argument. That is a caption.',
  'Very deep. Sadly, depth is not evidence.',
  'Hoo. Save it for your profile bio.',
  'The court asked for a rebuttal and got a mood.',
];
