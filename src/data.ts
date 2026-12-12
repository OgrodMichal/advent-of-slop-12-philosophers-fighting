// The cast and their "deep" statements. The statements are parody; the facts the owl gives are real.

export type PhilosopherId = 'socrates' | 'diogenes' | 'descartes' | 'kant' | 'nietzsche' | 'camus' | 'beauvoir';

export interface Statement {
  /** The "I'm 14 and this is deep" version of something the philosopher is known for. */
  deep: string;
  /** The reply that actually refutes it. */
  rebuttal: string;
  /** Two replies on the same subject that sound deep and refute nothing. */
  shallow: [string, string];
  /** What the owl says afterwards: the real reference. */
  fact: string;
}

export interface Philosopher {
  id: PhilosopherId;
  name: string;
  tagline: string;
  intro: string;
  gloat: string;
  defeat: string;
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
    statements: [
      {
        deep: 'The only thing I know is that I know nothing. So technically I am the smartest person here.',
        rebuttal: "If you know nothing, how do you know you're the smartest?",
        shallow: ["Knowing nothing is the new knowing everything. Schools hate this.", "I also know nothing, and you don't see me bragging. That makes me smarter."],
        fact: 'In Plato\'s "Apology" Socrates only says he does not think he knows what he does not know. "I know that I know nothing" is a later paraphrase.',
      },
      {
        deep: "I never wrote a book. Real wisdom can't be screenshotted.",
        rebuttal: "Convenient. So every quote of yours is really Plato's fan fiction?",
        shallow: ["Books are just trees that were forced to have opinions.", "Real wisdom is the screenshots we never took along the way."],
        fact: 'Socrates left no writings. We know him through Plato, Xenophon and a comedy by Aristophanes that makes fun of him.',
      },
      {
        deep: "The unexamined life is not worth living. That's why I stare out of bus windows when it rains.",
        rebuttal: 'Examining meant cross-questioning people in the market, not looking sad near glass.',
        shallow: ["The rain on the window is examining you back. Think about it.", "I examined my life once. It left me on read."],
        fact: 'The line comes from his trial in 399 BC (Apology 38a). His method, the elenchus, was questioning people until their claims fell apart.',
      },
      {
        deep: 'They sentenced me to death for asking questions. Society fears those who think.',
        rebuttal: 'The charges were impiety and corrupting the youth, and the vote was fairly close.',
        shallow: ["They can kill the questioner, but they can't kill the question mark.", "Society has always feared thinkers. That's why I keep my thoughts on airplane mode."],
        fact: 'Plato has Socrates remark that if only thirty votes had gone the other way, he would have been acquitted (Apology 36a).',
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
    statements: [
      {
        deep: 'I live in a jar, because houses are just boxes society puts you in.',
        rebuttal: 'A jar is also a box. Just rounder, and in the middle of the marketplace.',
        shallow: ["We are all living in a jar. Yours just has a mortgage.", "Houses have walls so you can't see how free you could be."],
        fact: 'Diogenes is said to have lived in a pithos, a large ceramic storage jar, in Athens. The "barrel" came from later translations.',
      },
      {
        deep: 'I carry a lamp in daylight, looking for an honest man. All I find is followers.',
        rebuttal: 'You are holding a lamp at noon so people look at you. That is content creation.',
        shallow: ["The honest man was inside you the whole time. Turn the lamp around.", "Followers walk behind you because they are afraid of your light."],
        fact: 'In Diogenes Laertius the line is just "I am looking for a man". The word "honest" was added by later retellings.',
      },
      {
        deep: 'The most powerful man alive offered me anything. I told him to move, he was blocking my sun. Stay humble.',
        rebuttal: 'Retelling how humble you were to a king is not humble.',
        shallow: ["Kings can block your sun, but never your shine.", "The sun doesn't ask who is powerful. It burns everyone equally."],
        fact: 'The story is about Alexander the Great at Corinth. Plutarch adds that Alexander said: "If I were not Alexander, I would wish to be Diogenes."',
      },
      {
        deep: 'Plato said man is a featherless biped. I plucked a chicken. Checkmate, education system.',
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
    statements: [
      {
        deep: "I think, therefore I am. You scroll, therefore you aren't.",
        rebuttal: 'Scrolling still needs someone doing it. By your own argument, I am.',
        shallow: ["I scroll, therefore I am tired. Checkmate, philosophy.", "You think too much. That's why you are, and why you're sad."],
        fact: '"Cogito, ergo sum" is from the "Discourse on the Method" (1637). The point is that even doubting proves there is a doubter.',
      },
      {
        deep: 'What if everything is a dream and an evil demon runs it all? Wake up, sheeple.',
        rebuttal: "The demon was your thought experiment. You used it once, then went back to trusting the world.",
        shallow: ["What if the demon is also dreaming, and we are his alarm clock?", "I woke up once. Reality had worse graphics."],
        fact: 'In the "Meditations" (1641) the evil demon is a tool for doubting as hard as possible, not something Descartes believed in.',
      },
      {
        deep: "My mind and my body are two separate things. That's why I'm here physically, but not mentally.",
        rebuttal: 'Then how does your mind move your arm? Princess Elisabeth asked first, and you never really answered.',
        shallow: ["My body goes to work. My mind called in sick years ago.", "The mind is a ghost driving a meat car without a licence."],
        fact: 'Elisabeth of Bohemia pressed him on this in letters from 1643. His best guess was that the two meet in the pineal gland.',
      },
      {
        deep: 'I doubt everything. Trust no one. Not even this quote.',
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
    statements: [
      {
        deep: "Act only as you'd want everyone to act. That's why I never reply to texts.",
        rebuttal: "If nobody ever replied, texting wouldn't exist. Your rule fails your own test.",
        shallow: ["A text left on read is the only honest answer.", "If everyone acted like me, the world would finally be quiet."],
        fact: 'The categorical imperative, "Groundwork" (1785): act only on a maxim you could will to become a universal law.',
      },
      {
        deep: 'You can never know the real me. You only see what your mind lets you see.',
        rebuttal: 'That is true of tables as well. It is about all experience, not your mysterious personality.',
        shallow: ["Nobody knows the real anyone. We are all login screens.", "My mind lets me see the real you, and I wish it didn't."],
        fact: 'In the "Critique of Pure Reason" (1781) we know things as they appear to us (phenomena), never the thing in itself.',
      },
      {
        deep: 'I never left my hometown. Real ones travel inside their minds.',
        rebuttal: 'You also lectured on geography for decades, about places you never saw.',
        shallow: ["The longest journey is from your bed to your potential.", "Travel is just running away with better photos."],
        fact: 'Kant spent his whole life in and around Königsberg, and taught a popular course on physical geography there for about forty years.',
      },
      {
        deep: 'Never lie. Not even to a murderer at the door. Fake people are the real murderers.',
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
    statements: [
      {
        deep: "God is dead. And we killed him. Anyway, I don't believe in labels.",
        rebuttal: 'That was a warning shouted by a madman in your book, not a victory lap.',
        shallow: ["Labels are dead too. And we killed them. With labels.", "If God is dead, then who keeps leaving me on read?"],
        fact: '"The Gay Science" (1882), section 125: a madman in the marketplace asks how we will ever cope with what we have done.',
      },
      {
        deep: "What doesn't kill me makes me stronger. Except Mondays.",
        rebuttal: 'You wrote that in 1888 and collapsed a few months later. Some things just weaken you.',
        shallow: ["Mondays don't kill you. They make you wish for a stronger Friday.", "What doesn't kill you just comes back with a calendar invite."],
        fact: 'The line is from "Twilight of the Idols", written in 1888. Nietzsche had his breakdown in Turin in January 1889.',
      },
      {
        deep: "If you stare into the abyss, the abyss stares back. That's why I don't make eye contact.",
        rebuttal: 'The first half of that line is about not becoming a monster while fighting monsters. You skipped it.',
        shallow: ["I stared into the abyss and it asked how I was. I said \"fine\".", "Eyes are windows to the soul. Mine are closed for renovation."],
        fact: '"Beyond Good and Evil" (1886), section 146. The warning is about what a fight does to the fighter.',
      },
      {
        deep: "I am the Übermensch. I'm built different.",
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
    statements: [
      {
        deep: "One must imagine Sisyphus happy. That's me at my job, except I'm dead inside.",
        rebuttal: 'Dead inside is the opposite. Your Sisyphus is happy because he owns his rock.',
        shallow: ["We are all pushing a rock. Mine has a login and a manager.", "The rock rolls back down because it also hates Mondays."],
        fact: 'The last line of "The Myth of Sisyphus" (1942). The struggle itself is enough to fill a heart.',
      },
      {
        deep: "Life is meaningless. So nothing matters. So I didn't do the homework.",
        rebuttal: 'You said the absurd is where you start, not where you give up. Homework included.',
        shallow: ["Homework is meaningless. But so is the teacher, and the school, and the bell.", "If nothing matters, a zero is just a circle with nothing to prove."],
        fact: 'Camus argued against nihilism: his answers to the absurd are revolt, freedom and passion.',
      },
      {
        deep: "I'm an existentialist. I wear black, and existence is my whole personality.",
        rebuttal: 'You spent years telling everyone you were not an existentialist.',
        shallow: ["Black isn't a colour. It's what is left when the colours stop pretending.", "Existence is everyone's personality. Most people just haven't noticed."],
        fact: 'In a 1945 interview he said, "No, I am not an existentialist." He and Sartre fell out for good in 1952.',
      },
      {
        deep: "In the midst of winter I found within me an invincible summer. So I don't need a jacket.",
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
    statements: [
      {
        deep: 'One is not born a woman, one becomes one. Labels are for jars.',
        rebuttal: "That line isn't against labels. It says society shapes what \"woman\" means, which is worth naming.",
        shallow: ["Jars have labels and are still empty inside. Like people.", "One is not born anything. One just gets tagged in it."],
        fact: 'The opening of the second volume of "The Second Sex" (1949).',
      },
      {
        deep: "I'm free, so I do what I want. Rules are a cage and I am the bird.",
        rebuttal: "You argued my freedom needs everyone else's. Doing whatever you want doesn't qualify.",
        shallow: ["A bird in a cage still sings. A human with rules just posts about it.", "The cage was never locked. We just like having somewhere to hang the mirror."],
        fact: '"The Ethics of Ambiguity" (1947): to will oneself free is also to will others free.',
      },
      {
        deep: 'Sartre and I never married. Love is just a contract written by society.',
        rebuttal: 'You two wrote your own pact and kept renewing it for 51 years. That is still a contract.',
        shallow: ["Marriage is a ring. A ring is a circle. A circle is a zero.", "True love needs no paper. Only two people and a lot of unread messages."],
        fact: 'They made the pact in 1929, at first as a two-year "lease". It lasted until Sartre died in 1980.',
      },
      {
        deep: "I'm not like other philosophers. I write novels.",
        rebuttal: 'Sartre and Camus wrote novels too. And yours won the Goncourt, so own it.',
        shallow: ["Everyone is a novel. Most people are just the blurb.", "Other philosophers write theories. I write feelings with page numbers."],
        fact: '"The Mandarins" won the Prix Goncourt in 1954.',
      },
    ],
  },
];

export const OWL_WRONG: string[] = [
  'That is not an argument. That is a caption.',
  'Very deep. Sadly, depth is not evidence.',
  'Hoo. Save it for your profile bio.',
  'The court asked for a rebuttal and got a mood.',
];
