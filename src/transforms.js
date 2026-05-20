// ─── Brainrotify Tone Transformation Engine ───
// Each tone has: name, emoji, description, and a transform(text) function

const wrap = (text, fn) => {
  const sentences = text.match(/[^.!?]+[.!?]*/g) || [text]
  return sentences.map(fn).join(' ').trim()
}

const replaceWords = (text, map) => {
  let out = text
  for (const [from, to] of Object.entries(map)) {
    out = out.replace(new RegExp(`\\b${from}\\b`, 'gi'), to)
  }
  return out
}

const randomPick = (arr) => arr[Math.floor(Math.random() * arr.length)]

export const TONES = [
  {
    id: 'gen-z',
    name: 'Gen Z',
    emoji: '✨',
    desc: 'no cap fr fr bestie',
    color: '#00D4FF',
    transform(text) {
      const subs = {
        'very': 'so', 'really': 'lowkey', 'good': 'bussin', 'bad': 'mid',
        'amazing': 'absolutely sending me', 'understand': 'fw',
        'think': 'feel like', 'I': 'I', 'cool': 'based', 'weird': 'unhinged',
        'friend': 'bestie', 'great': 'it\'s giving', 'okay': 'it\'s giving', 'fine': 'no thoughts',
        'happy': 'living for this', 'sad': 'not okay', 'stupid': 'brain rot',
        'meeting': 'slay session', 'work': 'grind', 'difficult': 'not it chief',
      }
      let out = replaceWords(text, subs)
      const openers = ['no cap,', 'bestie,', 'okay but real talk,', 'not me thinking']
      const closers = [' no cap fr fr', ' and that\'s on period', ' bestie', ' it\'s giving everything', ' slay', ' lowkey obsessed']
      return `${randomPick(openers)} ${out.charAt(0).toLowerCase() + out.slice(1)}${randomPick(closers)} ✨`
    },
  },
  {
    id: 'villain',
    name: 'Villain Monologue',
    emoji: '🦹',
    desc: 'You DARE question me?',
    color: '#FF006E',
    transform(text) {
      const subs = {
        'I': 'I', 'will': 'WILL', 'want': 'DEMAND', 'need': 'require',
        'please': '', 'thank you': 'as is my RIGHT', 'sorry': 'I am never sorry',
        'help': 'serve', 'can you': 'you WILL', 'could you': 'you SHALL',
        'problem': 'trivial obstacle', 'issue': 'pathetic inconvenience',
        'meeting': 'council of reckoning', 'work': 'my grand design',
      }
      let out = replaceWords(text, subs)
      const openers = [
        'You dare bring this to my attention?',
        'Silence. Listen well.',
        'Fools. You still do not understand.',
        'The time has come.',
      ]
      const closers = [
        ' There is no alternative. My will SHALL be done.',
        ' You cannot stop what has already begun.',
        ' Resistance is... adorable.',
        ' Consider this your only warning.',
      ]
      return `${randomPick(openers)} ${out.toUpperCase().replace(/[.!?]+$/, '')}. ${randomPick(closers).trim()}`
    },
  },
  {
    id: 'corporate',
    name: 'Corporate Speak',
    emoji: '💼',
    desc: 'Let\'s circle back on the synergies',
    color: '#7C3AED',
    transform(text) {
      const subs = {
        'do': 'action', 'make': 'leverage', 'use': 'utilize', 'help': 'provide value-add support',
        'talk': 'have a touch-base', 'meet': 'synergize', 'change': 'pivot',
        'problem': 'pain point', 'idea': 'strategic initiative', 'plan': 'roadmap',
        'soon': 'in the near-term', 'now': 'at this juncture', 'think': 'ideate',
        'want': 'have bandwidth for', 'start': 'kick off', 'end': 'sunset',
        'good': 'best-in-class', 'team': 'cross-functional stakeholders',
        'check': 'circle back on', 'find': 'surface',
      }
      let out = replaceWords(text, subs)
      const prefix = randomPick([
        'Per my last communication,',
        'Moving forward and going forward,',
        'In order to move the needle,',
        'From a high-level perspective,',
        'To ensure we\'re aligned,',
      ])
      const suffix = randomPick([
        ' Let\'s take this offline and circle back EOD.',
        ' Happy to hop on a quick call to align on this.',
        ' Please advise at your earliest convenience.',
        ' Let me know if you need me to action this.',
      ])
      return `${prefix} ${out.trim()}${suffix}`
    },
  },
  {
    id: 'npc',
    name: 'NPC Mode',
    emoji: '🤖',
    desc: 'Ah, a visitor. Welcome.',
    color: '#00D4FF',
    transform(text) {
      const responses = [
        'QUEST ACCEPTED. Processing your request.',
        'I AM AN NPC. I do not have thoughts on this.',
        'DIALOGUE OPTION SELECTED:',
        'Loading NPC response...',
        '[NPC ACTIVATED]',
      ]
      const closers = [
        ' [Press A to continue]',
        ' MAIN QUEST UPDATED.',
        ' Return to me once you have gathered the required items.',
        ' I will be standing here indefinitely.',
        ' [You have no more dialogue options]',
      ]
      const truncated = text.slice(0, 80).replace(/[.!?,]/g, '').trim().toUpperCase()
      return `${randomPick(responses)} "${truncated}." ${randomPick(closers)}`
    },
  },
  {
    id: 'uwu',
    name: 'Uwu Soft',
    emoji: '🌸',
    desc: 'hewwo fwiend uwu',
    color: '#FF006E',
    transform(text) {
      const uwuify = (t) =>
        t.replace(/r/g, 'w')
         .replace(/R/g, 'W')
         .replace(/l/g, 'w')
         .replace(/L/g, 'W')
         .replace(/n([aeiou])/g, 'ny$1')
         .replace(/N([aeiou])/g, 'Ny$1')
         .replace(/ove/g, 'uv')
         .replace(/th/g, 'd')
      const emotes = ['uwu', 'owo', '(˘▽˘>ԅ( ˘⌣˘)', '≧◡≦', '(*≧ω≦)', '(｡♥‿♥｡)']
      const closers = [' uwu~', ' owo', ' hehe~', ' :3', ' (´• ω •`)']
      return `${uwuify(text).trim()}~ ${randomPick(emotes)}${randomPick(closers)}`
    },
  },
  {
    id: 'dark-academia',
    name: 'Dark Academia',
    emoji: '📚',
    desc: 'Brooding intellectualism and fog',
    color: '#7C3AED',
    transform(text) {
      const subs = {
        'good': 'tragically beautiful', 'bad': 'hauntingly melancholic', 'said': 'uttered softly',
        'went': 'wandered', 'I': 'one', 'you': 'thee', 'the': 'the',
        'think': 'contemplate', 'want': 'yearn for', 'need': 'desperately seek',
        'work': 'intellectual pursuit', 'meeting': 'gathering of minds',
        'problem': 'existential inquiry', 'done': 'completed, though completion itself is a myth',
      }
      const out = replaceWords(text, subs)
      const prefix = randomPick([
        'As the rain fell against the library windows,',
        'Wrapped in the melancholy of October afternoons,',
        'Between dog-eared pages and cold cups of tea,',
        'In the amber light of the reading room,',
      ])
      return `${prefix} ${out.trim()} There is a certain tragedy to all of it.`
    },
  },
  {
    id: 'pirate',
    name: 'Pirate',
    emoji: '🏴‍☠️',
    desc: 'Arr, shiver me timbers',
    color: '#00D4FF',
    transform(text) {
      const subs = {
        'I am': 'I be', 'is': 'be', 'are': 'be', 'you': 'ye', 'your': 'yer',
        'the': 'th\'', 'my': 'me', 'friend': 'matey', 'hello': 'ahoy',
        'yes': 'aye', 'no': 'nay', 'very': 'mighty', 'find': 'plunder',
        'go': 'sail', 'here': 'aboard', 'look': 'spy with me eye',
        'money': 'doubloons', 'good': 'shipshape', 'bad': 'bilge rat',
      }
      const out = replaceWords(text, subs)
      const prefix = randomPick(['Arr,', 'Shiver me timbers,', 'Blimey,', 'By Davy Jones\' locker,'])
      const suffix = randomPick([' Arr!', ', says I!', ' — or walk the plank, landlubber.', ', by the sea!'])
      return `${prefix} ${out.trim()}${suffix}`
    },
  },
  {
    id: 'shakespeare',
    name: 'Shakespearean',
    emoji: '🎭',
    desc: 'Hark! What light through yonder inbox breaks?',
    color: '#FF006E',
    transform(text) {
      const subs = {
        'you': 'thou', 'your': 'thy', 'are': 'art', 'have': 'hast', 'do': 'dost',
        'will': 'shalt', 'I am': 'I am', 'can': 'canst', 'is': 'is',
        'very': 'most', 'good': 'fair', 'bad': 'foul', 'said': 'spake',
        'want': 'desire', 'need': 'require', 'go': 'venture forth',
        'look': 'behold', 'see': 'perceive', 'know': 'knowest',
      }
      const out = replaceWords(text, subs)
      const openers = ['Hark!', 'Prithee,', 'Hear me well:', 'Forsooth,', 'O, what folly!']
      const closers = [
        ' Thus do I conclude my missive.',
        ' Henceforth, let it be known.',
        ' The stars themselves have decreed it.',
        ' Exit, pursued by ambition.',
      ]
      return `${randomPick(openers)} ${out.trim()}${randomPick(closers)}`
    },
  },
  {
    id: 'sports',
    name: 'Sports Commentator',
    emoji: '🎙️',
    desc: 'AND IT\'S GOING ALL THE WAY',
    color: '#00D4FF',
    transform(text) {
      const openers = [
        'AND WE ARE LIVE,',
        'UNBELIEVABLE SCENES HERE,',
        'THE CROWD GOES ABSOLUTELY WILD AS',
        'WHAT A MOMENT IN HISTORY,',
        'YOU CANNOT WRITE THIS SCRIPT,',
      ]
      const closers = [
        ' THE CROWD IS ON THEIR FEET! INCREDIBLE!',
        ' HE\'S DONE IT! THE STATS DON\'T LIE!',
        ' AND THAT\'S WHY THEY PLAY THE GAME, FOLKS!',
        ' WE ARE WITNESSING GREATNESS IN REAL TIME!',
      ]
      return `${randomPick(openers)} ${text.toUpperCase().trim()}!!!${randomPick(closers)}`
    },
  },
  {
    id: 'therapist',
    name: 'Therapist',
    emoji: '🛋️',
    desc: 'And how does that make you feel?',
    color: '#7C3AED',
    transform(text) {
      const openers = [
        'I really hear you. It sounds like',
        'Thank you for sharing that. It seems like',
        'I\'m noticing that what you\'re expressing is',
        'What I\'m hearing underneath this is',
        'There\'s a lot to unpack here. It appears that',
      ]
      const closers = [
        ' How does sitting with that feel right now?',
        ' And what would it look like to honor that feeling?',
        ' I wonder — where do you feel that in your body?',
        ' What do you think this is really about, at its core?',
        ' That\'s a very valid response to have.',
      ]
      return `${randomPick(openers)} ${text.toLowerCase().replace(/[.!?]$/, '').trim()}.${randomPick(closers)}`
    },
  },
  {
    id: 'tech-bro',
    name: 'Tech Bro',
    emoji: '🚀',
    desc: 'We\'re disrupting the disruption space',
    color: '#00D4FF',
    transform(text) {
      const subs = {
        'make': 'ship', 'build': 'ship', 'do': 'execute', 'good': '10x',
        'bad': 'not scalable', 'problem': 'whitespace opportunity',
        'plan': 'go-to-market thesis', 'idea': 'moonshot',
        'talk': 'async', 'meet': 'sync up', 'work': 'hustle',
        'understand': 'grok', 'change': 'pivot', 'money': 'runway',
        'everyone': 'all stakeholders', 'try': 'iterate on',
      }
      const out = replaceWords(text, subs)
      const prefix = randomPick([
        'So look, at the end of the day, we\'re basically',
        'Here\'s the thing — we\'re not just',
        'The way I see it, the real unlock here is',
        'What if I told you we could 10x this? Basically,',
      ])
      const suffix = randomPick([
        ' This is how we win. Full stop.',
        ' That\'s the whole thesis.',
        ' We need to move fast on this.',
        ' The market timing is perfect right now.',
      ])
      return `${prefix} ${out.trim()}.${suffix}`
    },
  },
  {
    id: 'motivational',
    name: 'Motivational Speaker',
    emoji: '🔥',
    desc: 'YOU WERE BORN FOR THIS MOMENT',
    color: '#FF006E',
    transform(text) {
      const subs = {
        'I': 'YOU', 'me': 'YOU', 'my': 'YOUR', 'want': 'DESERVE',
        'need': 'NEED AND DESERVE', 'can\'t': 'HAVEN\'T YET',
        'problem': 'OPPORTUNITY', 'fail': 'LEARN',
        'hard': 'BUILDING CHARACTER', 'difficult': 'A LESSON IN DISGUISE',
      }
      const out = replaceWords(text, subs)
      const prefix = randomPick([
        'LISTEN TO ME RIGHT NOW.',
        'THIS IS YOUR MOMENT.',
        'GET UP. STAND UP.',
        'CHAMPIONS ARE MADE ON DAYS LIKE THIS.',
      ])
      const suffix = randomPick([
        ' THE WORLD IS WAITING FOR YOU. GO GET IT.',
        ' YOU WERE BUILT FOR THIS. PERIOD.',
        ' WRITE THAT DOWN. LIVE IT.',
        ' YOUR FUTURE SELF IS WATCHING. DO NOT QUIT.',
      ])
      return `${prefix} ${out.toUpperCase().trim()}!!!!${suffix}`
    },
  },
  {
    id: 'boomer',
    name: 'Boomer',
    emoji: '📰',
    desc: 'Back in my day...',
    color: '#7C3AED',
    transform(text) {
      const subs = {
        'internet': 'the cyber', 'phone': 'the cellular', 'email': 'electronic mail',
        'computer': 'the machine', 'app': 'application program', 'website': 'webpage',
        'cool': 'groovy', 'okay': 'hunky-dory', 'problem': 'situation',
        'young people': 'the youths', 'work': 'honest work', 'AI': 'the computer brain',
      }
      const out = replaceWords(text, subs)
      const prefix = randomPick([
        'Back in my day,',
        'I don\'t understand why everything has to be so complicated.',
        'Well, if you ask me,',
        'I saw something on Facebook about this —',
      ])
      const suffix = randomPick([
        ' My grandkids tried to explain this to me.',
        ' Things were simpler in 1987.',
        ' Have you tried turning it off and back on?',
        ' This is exactly what\'s wrong with kids today.',
      ])
      return `${prefix} ${out.trim()}.${suffix}`
    },
  },
  {
    id: 'poet',
    name: 'Poet',
    emoji: '🌙',
    desc: 'In the space between words...',
    color: '#00D4FF',
    transform(text) {
      const words = text.trim().replace(/[.!?,]/g, '').split(' ')
      const mid = Math.floor(words.length / 2)
      const line1 = words.slice(0, mid).join(' ')
      const line2 = words.slice(mid).join(' ')
      const openers = ['In the', 'Between', 'Like', 'Somewhere in']
      const closers = [
        '\n\n(and isn\'t that everything)',
        '\n\nthe silence after says the rest',
        '\n\n— a small, true thing',
        '\n\nyou will understand this, eventually',
      ]
      return `${randomPick(openers)} ${line1} —\n${line2}${randomPick(closers)}`
    },
  },
  {
    id: 'conspiracy',
    name: 'Conspiracy Theorist',
    emoji: '🧠',
    desc: 'Wake up, sheeple',
    color: '#FF006E',
    transform(text) {
      const subs = {
        'the government': 'THEM', 'company': 'the elites', 'people': 'sheeple',
        'said': 'want you to believe', 'think': 'have been PROGRAMMED to think',
        'news': 'mainstream propaganda', 'fact': 'so-called "fact"',
        'study': 'funded study', 'science': 'the "official" science',
        'new': 'suspiciously timed', 'change': 'agenda',
      }
      const out = replaceWords(text, subs)
      const prefix = randomPick([
        'Wake up, sheeple. Do your RESEARCH.',
        'They don\'t want you to know this, but',
        'I\'ve been doing my own research and',
        'Connect the dots — it\'s not a coincidence that',
      ])
      const suffix = randomPick([
        ' Follow the money. Always follow the money.',
        ' This is bigger than any of us realize.',
        ' Share before this gets taken down.',
        ' They\'re watching. Stay woke.',
      ])
      return `${prefix} ${out.trim()}.${suffix}`
    },
  },
]

export const getToneById = (id) => TONES.find(t => t.id === id) || TONES[0]
