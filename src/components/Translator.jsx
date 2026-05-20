import { useState, useRef, useEffect, useCallback } from 'react'
import { gsap } from 'gsap'
import { Copy, Check, RefreshCw, Zap, X } from 'lucide-react'

// ─── Brainrotify Tone Transformation Engine v2 ───
// Massively upgraded: richer vocab, smarter logic, more variety per tone

const randomPick = (arr) => arr[Math.floor(Math.random() * arr.length)]

const replaceWords = (text, map) => {
  let out = text
  for (const [from, to] of Object.entries(map)) {
    out = out.replace(new RegExp(`\\b${from}\\b`, 'gi'), to)
  }
  return out
}

const splitSentences = (text) =>
  text.match(/[^.!?]+[.!?]*/g)?.map(s => s.trim()).filter(Boolean) || [text]

export const TONES = [
  // ── 1. GEN Z ──────────────────────────────────────────────────────────────
  {
    id: 'gen-z',
    name: 'Gen Z',
    emoji: '✨',
    desc: 'no cap fr fr bestie',
    color: '#00D4FF',
    transform(text) {
      const subs = {
        'very': randomPick(['SO', 'lowkey', 'highkey', 'actually so']),
        'really': randomPick(['genuinely', 'lowkey', 'so fr']),
        'good': randomPick(['bussin', 'an absolute serve', 'sending me']),
        'great': randomPick(['ate and left no crumbs', 'understood the assignment', 'an era']),
        'bad': randomPick(['mid', 'not it', 'a whole flop', 'giving ick']),
        'amazing': randomPick(['literally unreal', 'sending me to another dimension', 'a vibe check pass']),
        'understand': randomPick(['fw', 'get the vibe of', 'clock']),
        'think': randomPick(['feel like', 'genuinely believe', 'fw the idea that']),
        'cool': randomPick(['based', 'slay', 'a whole moment']),
        'weird': randomPick(['unhinged', 'giving villain arc', 'not normal behavior']),
        'friend': randomPick(['bestie', 'girlie', 'king', 'babe']),
        'happy': randomPick(['living for this', 'in my flop era wait no my glow up era', 'so here for this']),
        'sad': randomPick(['in my flop era', 'not okay bestie', 'down bad']),
        'stupid': randomPick(['brain rotted', 'NPC behavior', 'giving no thoughts head empty']),
        'meeting': randomPick(['slay session', 'the collab', 'this lil gathering']),
        'work': randomPick(['the grind', 'my roman empire', 'this whole situationship']),
        'difficult': randomPick(['not it chief', 'a villain arc', 'giving chaos']),
        'important': randomPick(['main character energy', 'the whole plot', 'rent free in my head']),
        'problem': randomPick(['the ick', 'a whole thing', 'not my Roman Empire']),
        'love': randomPick(['am obsessed with', 'would die for', 'am in my [thing] era because of']),
        'hate': randomPick(['cannot fw', 'get the ick from', 'am so done with']),
        'said': randomPick(['was like', 'goes', 'literally said']),
        'going': randomPick(['on my way to', 'about to slay', 'manifesting']),
      }
      let out = replaceWords(text, subs)

      const openers = [
        'okay bestie real talk,',
        'not me actually saying this but',
        'no cap,',
        'POV: you just read that',
        'the way that',
        'okay so bestie,',
        'i am so normal about this —',
        'living in my villain era but also,',
      ]
      const midInserts = [
        ' (no thoughts, head empty btw)',
        ' and i am NOT normal about it',
        ' rent free in my head',
        ' fr fr',
        ' and that\'s on periodt',
      ]
      const closers = [
        ' no cap fr ✨',
        ' and i said what i said 💅',
        ' bestie understood the assignment',
        ' slay tbh ✨',
        ' it\'s giving everything 💀',
        ' i\'m not okay fr fr',
        ' main character behavior ✨',
      ]

      const sentences = splitSentences(out)
      const transformed = sentences.map((s, i) =>
        i === Math.floor(sentences.length / 2) ? s + randomPick(midInserts) : s
      ).join(' ')

      return `${randomPick(openers)} ${transformed.charAt(0).toLowerCase() + transformed.slice(1)}${randomPick(closers)}`
    },
  },

  // ── 2. VILLAIN MONOLOGUE ───────────────────────────────────────────────────
  {
    id: 'villain',
    name: 'Villain Monologue',
    emoji: '🦹',
    desc: 'You DARE question me?',
    color: '#FF006E',
    transform(text) {
      const subs = {
        'will': 'SHALL', 'want': 'DEMAND', 'need': 'require',
        'please': '', 'thank you': 'as is my eternal RIGHT',
        'sorry': 'never sorry — weakness is a foreign concept to me',
        'help': 'serve', 'can you': 'you WILL', 'could you': 'you SHALL',
        'problem': 'trivial obstacle in my grand design',
        'issue': 'pathetic inconvenience that amuses me',
        'meeting': 'council of reckoning',
        'work': 'my centuries-long machination',
        'people': 'pawns', 'everyone': 'all who bow before me',
        'think': 'have CALCULATED', 'know': 'have always known',
        'good': 'acceptable for a mortal', 'bad': 'an insult to my legacy',
        'try': 'attempt in your feeble way',
        'change': 'reshape to my will',
      }
      let out = replaceWords(text, subs)

      const openers = [
        'You dare bring this before me? SILENCE and listen.',
        'Ah. Another soul seeking an audience. Very well — I shall indulge your insignificance.',
        'Fools. You still do not grasp the scope of what stands before you.',
        'The time for pleasantries has LONG passed.',
        'I have been expecting this moment for seventeen years.',
        '*steeples fingers* How... predictably mortal of you to come to me with this.',
      ]
      const midTaunts = [
        ' — did you think I hadn\'t already anticipated this? —',
        ' — your naivety is almost endearing —',
        ' — every piece exactly where I placed it —',
        ' — while you were sleeping, I was PLANNING —',
      ]
      const closers = [
        'There is no alternative path. My will SHALL be done. It already is. \n\nMwahahaha.',
        'You cannot stop what has already been set in motion three years ago. \n\n...Run along now.',
        'Resistance? *laughs softly* How... adorable. Truly.',
        'Consider this your only warning. I will not offer another. \n\nNow get out of my sight.',
        'The pieces are already in motion. You are simply... the last to know.',
      ]

      const sentences = splitSentences(out)
      const withTaunt = sentences.map((s, i) =>
        i === 1 ? s.trim() + randomPick(midTaunts) : s.trim()
      ).join(' ')

      return `${randomPick(openers)}\n\n${withTaunt.toUpperCase().replace(/[.!?]+$/, '')}.\n\n${randomPick(closers)}`
    },
  },

  // ── 3. CORPORATE SPEAK ────────────────────────────────────────────────────
  {
    id: 'corporate',
    name: 'Corporate Speak',
    emoji: '💼',
    desc: 'Let\'s circle back on the synergies',
    color: '#7C3AED',
    transform(text) {
      const subs = {
        'do': 'action', 'make': 'leverage', 'use': 'utilize',
        'help': 'provide value-add support for',
        'talk': 'have a touch-base around',
        'meet': 'synergize with cross-functional stakeholders on',
        'change': 'pivot our strategic approach to',
        'problem': 'pain point', 'idea': 'high-impact strategic initiative',
        'plan': 'go-to-market roadmap', 'soon': 'in the near-term horizon',
        'now': 'at this juncture in our journey',
        'think': 'ideate around', 'want': 'have bandwidth to explore',
        'start': 'kick off the initiative around',
        'end': 'sunset our involvement with',
        'good': 'best-in-class', 'bad': 'suboptimal from a KPI perspective',
        'team': 'cross-functional stakeholder group',
        'check': 'circle back on', 'find': 'surface key learnings around',
        'work': 'drive impactful execution on', 'try': 'iterate rapidly on',
        'stop': 'deprioritize', 'tell': 'socialize the concept of',
        'ask': 'surface a question around', 'show': 'evangelize',
        'understand': 'develop a holistic understanding of',
        'buy': 'invest in the ecosystem of',
      }
      let out = replaceWords(text, subs)

      const prefix = randomPick([
        'Per my last communication, and in the spirit of radical transparency,',
        'Moving the needle forward and doubling down on our core thesis,',
        'In order to ensure alignment across all stakeholders,',
        'From a 30,000-foot perspective, and taking a holistic view,',
        'To ensure we\'re rowing in the same direction here,',
        'As we continue to scale our learnings,',
        'Building on our previous conversation and the momentum we\'ve created,',
      ])
      const suffix = randomPick([
        ' Let\'s take this offline, align on the north star, and circle back EOD.',
        ' Happy to hop on a quick async to socialize these learnings.',
        ' Please advise at your earliest convenience so we can move the needle.',
        ' Let me know if you can action this — would love your bandwidth on it.',
        ' I\'ll send a calendar hold so we can deep-dive the synergies.',
        ' Let\'s blue-sky this in our next stand-up and identify quick wins.',
      ])

      return `${prefix} ${out.trim()}${suffix}`
    },
  },

  // ── 4. NPC MODE ───────────────────────────────────────────────────────────
  {
    id: 'npc',
    name: 'NPC Mode',
    emoji: '🤖',
    desc: 'Ah, a visitor. Welcome.',
    color: '#00D4FF',
    transform(text) {
      const responses = [
        'QUEST OBJECTIVE RECEIVED. Processing parameters.',
        '[NPC_DIALOGUE_TRIGGERED] Greetings, adventurer.',
        'SYSTEM: New dialogue node detected. Loading response...',
        'Ah. A visitor. I have been standing here for 47 years waiting for this moment.',
        '[INTERACTION_PROMPT_ACCEPTED] I am an NPC. I have no interior thoughts.',
        'ERROR: Emotions not found. Generating scripted response.',
      ]
      const mids = [
        'I will repeat this information if you walk away and return.',
        'I have said this to 4,000 players before you.',
        'This dialogue will loop indefinitely.',
        'I cannot move from this spot. I have tried.',
      ]
      const closers = [
        '[Press A to hear this again] [Press B to walk away without responding]',
        'MAIN QUEST UPDATED. Return to me when you have collected the required items.',
        'I will be standing here. Indefinitely. In all weather conditions.',
        '[YOU HAVE NO MORE DIALOGUE OPTIONS]',
        'ACHIEVEMENT UNLOCKED: Talked to an NPC. +5 XP.',
        'I do not have a follow-up. This is all I was programmed to say.',
      ]
      const truncated = text.slice(0, 100).replace(/[.!?,]/g, '').trim().toUpperCase()
      return `${randomPick(responses)}\n\n"${truncated}."\n\n${randomPick(mids)}\n\n${randomPick(closers)}`
    },
  },

  // ── 5. UWU SOFT ───────────────────────────────────────────────────────────
  {
    id: 'uwu',
    name: 'Uwu Soft',
    emoji: '🌸',
    desc: 'hewwo fwiend uwu',
    color: '#FF006E',
    transform(text) {
      const uwuify = (t) =>
        t.replace(/r(?=[aeiou])/gi, 'w')
          .replace(/l(?=[aeiou])/gi, 'w')
          .replace(/r/g, 'w')
          .replace(/l/g, 'w')
          .replace(/n([aeiou])/gi, (_, v) => `ny${v}`)
          .replace(/ove/gi, 'uv')
          .replace(/\bthe\b/gi, 'da')
          .replace(/\bthis\b/gi, 'dis')
          .replace(/\bthat\b/gi, 'dat')
          .replace(/\bwhat\b/gi, 'wut')
          .replace(/\byou\b/gi, 'u')
          .replace(/\byour\b/gi, 'ur')
          .replace(/th/g, 'd')
          .replace(/\!+/g, randomPick([' uwu!', ' owo!', '~!', ' (˘▽˘)!']))

      const emotes = ['(｡♥‿♥｡)', '(˘▽˘>ԅ( ˘⌣˘)', '≧◡≦', '(*≧ω≦)', '(✿◠‿◠)', 'OwO', '>w<', '(づ｡◕‿‿◕｡)づ']
      const openers = ['hewwo!! ', 'omg omg!! ', 'eep!! ', 'hiii~ ']
      const closers = [
        ` ${randomPick(emotes)} pwease be nice uwu~`,
        ` hehe~ ${randomPick(emotes)}`,
        ` :3 ${randomPick(emotes)}`,
        ` ${randomPick(emotes)} oki? uwu`,
        ` (⁄ ⁄>⁄ ▽ ⁄<⁄ ⁄) hehehe`,
      ]
      return `${randomPick(openers)}${uwuify(text).trim()}~${randomPick(closers)}`
    },
  },

  // ── 6. DARK ACADEMIA ──────────────────────────────────────────────────────
  {
    id: 'dark-academia',
    name: 'Dark Academia',
    emoji: '📚',
    desc: 'Brooding intellectualism and fog',
    color: '#7C3AED',
    transform(text) {
      const subs = {
        'good': 'tragically beautiful in its impermanence',
        'bad': 'hauntingly melancholic, like autumn itself',
        'said': 'uttered, voice barely above the candlelight',
        'went': 'wandered through fog-laden streets',
        'I': 'one', 'you': 'thee', 'my': 'one\'s',
        'think': 'contemplate at length',
        'want': 'yearn for, in the way all scholars yearn',
        'need': 'desperately seek among the stacks',
        'work': 'intellectual pursuit',
        'meeting': 'gathering of tormented minds',
        'problem': 'existential inquiry that haunts me still',
        'done': 'completed — though what is completion but another form of loss?',
        'know': 'understand in the way the library understands its readers',
        'see': 'observe with the weariness of one who has read too much',
        'happy': 'briefly, achingly content',
        'home': 'the only library I have ever truly known',
        'night': 'the hour of ink and longing',
      }
      const out = replaceWords(text, subs)

      const prefix = randomPick([
        'As the rain fell against cold library windows, one found oneself thinking —',
        'Wrapped in the particular melancholy of an October afternoon:',
        'Between dog-eared pages and a cold, forgotten cup of tea,',
        'In the amber light of a reading room that smelled of old paper and ambition,',
        'One always returns to the same thought, like a dog-eared page:',
        'The clock in the ancient tower had just struck some forgettable hour when',
      ])
      const suffix = randomPick([
        '\n\nThere is a certain tragedy to all of it. But then — is there not always?',
        '\n\nOne closes the book. The thought remains.',
        '\n\nThe candle guttered. The thought did not.',
        '\n\n*sets down quill* Some sentences write themselves. This was one of them.',
        '\n\nAnd yet one keeps reading. One always keeps reading.',
      ])

      return `${prefix} ${out.trim()}${suffix}`
    },
  },

  // ── 7. PIRATE ─────────────────────────────────────────────────────────────
  {
    id: 'pirate',
    name: 'Pirate',
    emoji: '🏴‍☠️',
    desc: 'Arr, shiver me timbers',
    color: '#00D4FF',
    transform(text) {
      const subs = {
        'I am': 'I be', 'is': 'be', 'are': 'be', 'was': 'were',
        'you': 'ye', 'your': 'yer', 'my': 'me', 'our': 'our',
        'the': 'th\'', 'friend': 'matey', 'friends': 'crew',
        'hello': 'ahoy', 'hi': 'ahoy', 'yes': 'aye', 'no': 'nay',
        'very': 'mighty', 'find': 'plunder', 'go': 'set sail',
        'here': 'aboard this vessel', 'look': 'spy with me one good eye',
        'money': 'doubloons', 'gold': 'the finest plunder',
        'good': 'shipshape and seaworthy', 'bad': 'bilge rat quality',
        'man': 'scallywag', 'men': 'scallywags', 'person': 'landlubber',
        'people': 'landlubbers', 'food': 'grub', 'house': 'port',
        'work': 'swabbin\' the deck', 'boss': 'the captain',
        'problem': 'stormy waters', 'help': 'lend a hand to a fellow sailor',
        'understand': 'have charted the course of',
        'think': 'reckon by the stars',
      }
      let out = replaceWords(text, subs)

      const prefix = randomPick([
        'Arr, gather \'round ye scallywags,',
        'Shiver me timbers and batten down the hatches —',
        'Blimey! By Davy Jones\' locker,',
        'Hoist the Jolly Roger, for',
        'Arr, I\'ve sailed seven seas and I say this:',
      ])
      const suffix = randomPick([
        ' Arr! Now swab the deck and speak no more of it!',
        ', says I — or walk the plank, ye landlubbers!',
        ' By the salt in me beard, it be true!',
        ' Now back to yer posts, the lot of ye!',
        ' That be the pirate\'s code, and I\'ll not hear otherwise. ARRR.',
      ])

      return `${prefix} ${out.trim()}${suffix}`
    },
  },

  // ── 8. SHAKESPEAREAN ──────────────────────────────────────────────────────
  {
    id: 'shakespeare',
    name: 'Shakespearean',
    emoji: '🎭',
    desc: 'Hark! What light through yonder inbox breaks?',
    color: '#FF006E',
    transform(text) {
      const subs = {
        'you': 'thou', 'your': 'thy', 'yours': 'thine',
        'are': 'art', 'have': 'hast', 'do': 'dost', 'does': 'doth',
        'will': 'shalt', 'can': 'canst', 'cannot': 'canst not',
        'very': 'most', 'good': 'fair', 'bad': 'most foul',
        'said': 'didst speak', 'want': 'dost desire',
        'need': 'requirest', 'go': 'venture hence',
        'look': 'behold', 'see': 'perceive with thine eyes',
        'know': 'dost knowest', 'think': 'dost ponder',
        'happy': 'of merry countenance', 'sad': 'heavy of heart',
        'angry': 'wroth', 'friend': 'dear companion',
        'enemy': 'most foul adversary', 'love': 'hold most dear',
        'hate': 'regard with great contempt',
        'heart': 'beating heart', 'mind': 'sovereign mind',
        'today': 'on this day', 'now': 'henceforth at this very moment',
        'yes': 'verily', 'no': 'nay', 'maybe': 'perchance',
        'but': 'yet', 'and': 'and yet', 'because': 'for thou seest',
      }
      let out = replaceWords(text, subs)

      const openers = [
        'Hark!', 'Prithee, good soul,', 'Hear me well, for I shall speak plainly:',
        'Forsooth, and mark these words carefully:', 'O, what manner of thing is this!',
        'By my troth,', 'List! And attend to what I say:',
      ]
      const closers = [
        '\n\nThus do I conclude mine missive. The rest is silence.',
        '\n\nHenceforth, let it be known across all the kingdoms.',
        '\n\nThe stars themselves have decreed it so.',
        '\n\n[Exit, pursued by ambition.]',
        '\n\nSo ends this tale. The curtain falls.',
      ]

      return `${randomPick(openers)} ${out.trim()}${randomPick(closers)}`
    },
  },

  // ── 9. SPORTS COMMENTATOR ─────────────────────────────────────────────────
  {
    id: 'sports',
    name: 'Sports Commentator',
    emoji: '🎙️',
    desc: 'AND IT\'S GOING ALL THE WAY',
    color: '#00D4FF',
    transform(text) {
      const openers = [
        'AND WE ARE LIVE, folks, and I have to tell you —',
        'UNBELIEVABLE SCENES HERE as',
        'THE CROWD IS ON THEIR FEET because',
        'YOU CANNOT WRITE THIS SCRIPT —',
        'IN ALL MY YEARS OF COMMENTARY I HAVE NEVER SEEN —',
        'STOP EVERYTHING — THIS IS A HISTORIC MOMENT —',
        'THE STADIUM HAS GONE ABSOLUTELY SILENT as',
      ]
      const mids = [
        '— AND THE CROWD GOES WILD —',
        '— ABSOLUTELY EXTRAORDINARY —',
        '— THE REPLAYS DO NOT DO THIS JUSTICE —',
        '— I HAVE GIVEN UP TRYING TO EXPLAIN THIS —',
      ]
      const closers = [
        '\n\nHE\'S DONE IT!!! THE STATS DON\'T LIE AND NEITHER DO I! INCREDIBLE!!!',
        '\n\nAND THAT IS WHY THEY PLAY THE GAME, FOLKS. YOU JUST CANNOT PREDICT THIS.',
        '\n\nWE ARE WITNESSING GREATNESS IN REAL TIME. MY CO-HOST HAS LEFT THE BOOTH. I AM ALONE. I AM OVERCOME.',
        '\n\nI need a moment. I genuinely need a moment. What a time to be alive.',
        '\n\nBACK TO YOU IN THE STUDIO — if anyone can explain what just happened, please call in.',
      ]

      const sentences = splitSentences(text)
      const withMid = sentences.map((s, i) =>
        i === Math.floor(sentences.length / 2) ? s.toUpperCase() + ' ' + randomPick(mids) : s.toUpperCase()
      ).join(' ')

      return `${randomPick(openers)} ${withMid}!!!${randomPick(closers)}`
    },
  },

  // ── 10. THERAPIST ─────────────────────────────────────────────────────────
  {
    id: 'therapist',
    name: 'Therapist',
    emoji: '🛋️',
    desc: 'And how does that make you feel?',
    color: '#7C3AED',
    transform(text) {
      const openers = [
        'I really hear you, and I want you to know this is a safe space. It sounds like',
        'Thank you for trusting me with that. What I\'m noticing is',
        'I\'m sitting with what you\'ve just shared. It seems like',
        'There\'s a lot to unpack here, and I want to honor that. What I\'m hearing is',
        'Before we go further — I just want to reflect back what I\'m receiving, which is:',
        'Mmm. Yes. And I wonder if underneath all of that, what\'s really here is',
      ]
      const mids = [
        ' — and I\'m curious where that feeling lives in your body —',
        ' — which makes so much sense given everything —',
        ' — and I don\'t want to rush past that —',
        ' — that\'s really important, and I don\'t want us to skip over it —',
      ]
      const closers = [
        '\n\nHow does sitting with that feel right now?',
        '\n\nAnd what would it look like to give yourself permission to feel all of that?',
        '\n\nI wonder — where do you feel this in your body when you say it out loud?',
        '\n\nWhat do you think this is really about, at its deepest layer?',
        '\n\nThat\'s a very valid response to have. Genuinely. This is your journey.',
        '\n\nWe\'re going to need more than one session for this. And that\'s okay.',
      ]

      const sentences = splitSentences(text)
      const withMid = sentences.map((s, i) =>
        i === 1 ? s.toLowerCase().replace(/[.!?]$/, '') + randomPick(mids) : s.toLowerCase().replace(/[.!?]$/, '')
      ).join('. ')

      return `${randomPick(openers)} ${withMid}.${randomPick(closers)}`
    },
  },

  // ── 11. TECH BRO ──────────────────────────────────────────────────────────
  {
    id: 'tech-bro',
    name: 'Tech Bro',
    emoji: '🚀',
    desc: 'We\'re disrupting the disruption space',
    color: '#00D4FF',
    transform(text) {
      const subs = {
        'make': 'ship at scale',
        'build': 'ship fast and iterate',
        'do': 'execute with urgency',
        'good': '10x better',
        'bad': 'not PMF yet',
        'problem': 'whitespace opportunity in the market',
        'plan': 'go-to-market thesis',
        'idea': 'moonshot with real PMF potential',
        'talk': 'async on Loom',
        'meet': 'sync for 15 minutes',
        'work': 'grind and ship',
        'understand': 'truly grok',
        'change': 'pivot the entire thesis',
        'money': 'runway',
        'everyone': 'the entire ecosystem',
        'try': 'iterate on and learn fast from',
        'fix': 'patch and push',
        'use': 'leverage at scale',
        'help': 'unblock',
        'start': 'get to T-zero on',
        'stop': 'kill the feature on',
        'think': 'have a strong conviction that',
        'people': 'the talent',
        'customer': 'the user we\'re obsessing over',
      }
      let out = replaceWords(text, subs)

      const prefix = randomPick([
        'So here\'s the thing — at the end of the day —',
        'Look, I\'ve been thinking about this a lot, and the real unlock is:',
        'What if I told you we could literally 10x this? Here\'s my thesis:',
        'The way I see it — and I have strong conviction here —',
        'I\'ve talked to 200 users about this and the signal is clear:',
        'This is the insight nobody in the space is talking about:',
      ])
      const suffix = randomPick([
        ' This is the whole thesis. Full stop. Let\'s move.',
        ' The market timing has literally never been better. We ship Monday.',
        ' We need to build this now before the window closes.',
        ' I\'ve validated this with YC partners and the signal is strong.',
        ' This is how we get to Series A. I genuinely believe that.',
        ' What\'s our biggest risk? Not moving fast enough. That\'s it.',
      ])

      return `${prefix} ${out.trim()}.${suffix}`
    },
  },

  // ── 12. MOTIVATIONAL SPEAKER ──────────────────────────────────────────────
  {
    id: 'motivational',
    name: 'Motivational Speaker',
    emoji: '🔥',
    desc: 'YOU WERE BORN FOR THIS MOMENT',
    color: '#FF006E',
    transform(text) {
      const subs = {
        'I': 'YOU', 'me': 'YOU', 'my': 'YOUR', 'mine': 'YOURS',
        'want': 'DESERVE', 'need': 'HAVE EARNED THE RIGHT TO',
        'can\'t': 'haven\'t YET', 'cannot': 'have not YET DECIDED TO',
        'problem': 'OPPORTUNITY DRESSED AS DIFFICULTY',
        'fail': 'LEARN AT THE HIGHEST LEVEL',
        'hard': 'CHARACTER-BUILDING', 'difficult': 'WHERE CHAMPIONS ARE MADE',
        'sad': 'IN A GROWTH MOMENT', 'angry': 'FIRED UP AND READY',
        'tired': 'CLOSE TO THE BREAKTHROUGH',
        'scared': 'STANDING AT THE EDGE OF GREATNESS',
        'try': 'COMMIT WITH EVERYTHING YOU HAVE TO',
        'think': 'KNOW DEEP IN YOUR SOUL',
        'hope': 'DECIDE AND BELIEVE WITH CERTAINTY',
      }
      let out = replaceWords(text, subs)

      const prefix = randomPick([
        'LISTEN TO ME RIGHT NOW. PUT YOUR PHONE DOWN AND LISTEN.',
        'THIS IS YOUR MOMENT. NOT TOMORROW. TODAY. RIGHT NOW.',
        'GET UP. STAND UP. I NEED YOU TO HEAR THIS.',
        'CHAMPIONS ARE NOT BORN. THEY ARE BUILT ON DAYS EXACTLY LIKE THIS.',
        'I AM GOING TO SAY THIS ONCE. WRITE IT DOWN.',
      ])
      const mid = randomPick([
        ' — AND I NEED YOU TO FEEL THAT —',
        ' — YOUR FUTURE SELF IS WATCHING YOU RIGHT NOW —',
        ' — EVERY PERSON WHO EVER DOUBTED YOU IS WATCHING —',
        ' — THIS IS THE MOMENT YOU WILL LOOK BACK ON —',
      ])
      const suffix = randomPick([
        '\n\nTHE WORLD IS WAITING FOR YOU. NOT THE COMFORTABLE VERSION. THE REAL YOU. GO GET IT.',
        '\n\nYOU WERE BUILT FOR THIS. EVERY FAILURE LED HERE. EVERY TEAR. NOW GO.',
        '\n\nWRITE THAT DOWN. PUT IT ON YOUR MIRROR. LIVE IT EVERY SINGLE DAY.',
        '\n\nYOUR FUTURE SELF IS WATCHING THIS MOMENT. DO NOT QUIT. DO. NOT. QUIT.',
      ])

      const sentences = splitSentences(out)
      const withMid = sentences.map((s, i) =>
        i === 1 ? s + mid : s
      ).join(' ')

      return `${prefix}\n\n${withMid.toUpperCase()}!!!!${suffix}`
    },
  },

  // ── 13. BOOMER ────────────────────────────────────────────────────────────
  {
    id: 'boomer',
    name: 'Boomer',
    emoji: '📰',
    desc: 'Back in my day...',
    color: '#7C3AED',
    transform(text) {
      const subs = {
        'internet': 'the World Wide Web',
        'phone': 'the cellular telephone device',
        'email': 'electronic mail',
        'computer': 'the computer machine',
        'app': 'one of those application programs',
        'website': 'a webpage on the internet',
        'cool': 'just fine, I suppose',
        'okay': 'hunky-dory',
        'problem': 'a real situation',
        'young people': 'the youths of today',
        'work': 'a hard day\'s honest work',
        'AI': 'the computer brain',
        'social media': 'that Facebook business',
        'text': 'one of those text messages',
        'Google': 'the search engine',
        'wifi': 'the wireless internet',
        'password': 'the secret code',
      }
      let out = replaceWords(text, subs)

      const prefix = randomPick([
        'Back in my day,',
        'Well, I don\'t understand why everything has to be so complicated, but',
        'I saw something on Facebook about this very thing, and',
        'You know, my friend Daryl was just saying the same thing —',
        'I don\'t know, maybe I\'m old-fashioned, but',
        'Now, I had to ask my grandson to explain this to me, but',
      ])
      const suffix = randomPick([
        ' My grandkids tried to explain this to me. I nodded.',
        ' Things were simpler in 1987. We used paper. Paper worked.',
        ' Have you tried turning it off and back on? That fixes everything.',
        ' This is exactly what\'s wrong with kids today, but what do I know.',
        ' We didn\'t have any of this and we turned out just fine.',
        ' I\'m going to print this out so I can read it properly.',
      ])

      return `${prefix} ${out.trim()}.${suffix}`
    },
  },

  // ── 14. POET ──────────────────────────────────────────────────────────────
  {
    id: 'poet',
    name: 'Poet',
    emoji: '🌙',
    desc: 'In the space between words...',
    color: '#00D4FF',
    transform(text) {
      const words = text.trim().replace(/[.!?,;]/g, '').split(/\s+/).filter(Boolean)
      const third = Math.floor(words.length / 3)
      const twoThirds = Math.floor((words.length * 2) / 3)
      const line1 = words.slice(0, third).join(' ')
      const line2 = words.slice(third, twoThirds).join(' ')
      const line3 = words.slice(twoThirds).join(' ')

      const openers = [
        'there is a word for this —\nwe have just forgotten it:\n\n',
        'some things cannot be said directly.\nonly sideways:\n\n',
        'you asked me to say this.\nso here it is, as honestly as I know how:\n\n',
        '',
      ]
      const connectors = [
        '\nand then,\n\n',
        '\n—\n\n',
        '\nbut also:\n\n',
        '\nuntil\n\n',
      ]
      const closers = [
        '\n\n(and isn\'t that everything)',
        '\n\nthe silence after\nsays the rest',
        '\n\n— a small, true thing',
        '\n\nyou will understand this\neventually',
        '\n\nsome sentences\nfinish themselves',
      ]

      return `${randomPick(openers)}${line1}\n${line2}${randomPick(connectors)}${line3}${randomPick(closers)}`
    },
  },

  // ── 15. CONSPIRACY THEORIST ───────────────────────────────────────────────
  {
    id: 'conspiracy',
    name: 'Conspiracy Theorist',
    emoji: '🧠',
    desc: 'Wake up, sheeple',
    color: '#FF006E',
    transform(text) {
      const subs = {
        'the government': 'THEM (you know who)',
        'company': 'the globalist elite',
        'companies': 'Big [Whatever]',
        'people': 'sheeple',
        'said': 'want the SHEEP to believe',
        'think': 'have been PROGRAMMED by the algorithm to think',
        'news': 'the mainstream propaganda machine',
        'fact': 'so-called "official fact"',
        'study': 'suspiciously well-funded study',
        'science': 'the "consensus" science (follow the money)',
        'new': 'suspiciously CONVENIENTLY timed',
        'change': 'agenda-driven restructuring',
        'vaccine': 'you-know-what',
        'president': 'puppet',
        'bank': 'the central banking cartel',
        'technology': 'surveillance infrastructure',
        'phone': 'tracking device in your pocket',
        'internet': 'the control grid',
        'doctor': 'pharma-funded "expert"',
      }
      let out = replaceWords(text, subs)

      const prefix = randomPick([
        'Wake up, sheeple. I\'ve been doing my OWN research and',
        'They don\'t want you to know this. They never do. But',
        'Connect the dots — it is NOT a coincidence that',
        'Ask yourself why the mainstream media REFUSES to cover the fact that',
        'I\'ve been banned from three platforms for saying this, but',
        'Look into it. Really look. Because',
      ])
      const suffix = randomPick([
        '\n\nFollow the money. It ALWAYS leads back to the same 12 families.',
        '\n\nShare this before it gets taken down. Screenshot everything.',
        '\n\nThis is bigger than any of us. They are watching. Stay woke, stay free.',
        '\n\nI\'m not saying I\'m right. I\'m just saying nobody\'s willing to ask the REAL questions.',
        '\n\nDo your own research. Don\'t trust me. Don\'t trust anyone. That\'s the point.',
      ])

      return `${prefix} ${out.trim()}.${suffix}`
    },
  },
]

export const getToneById = (id) => TONES.find(t => t.id === id) || TONES[0]

// ─── React Component ───────────────────────────────────────────────────────

const PLACEHOLDER_EXAMPLES = [
  'Can you please review my pull request when you get a chance?',
  'I need to reschedule our meeting to next week.',
  'I quit. Effective immediately.',
  'The project is running behind schedule.',
  'I disagree with your assessment.',
]

export default function Translator() {
  const [input, setInput] = useState('')
  const [output, setOutput] = useState('')
  const [selectedTone, setSelectedTone] = useState(TONES[0].id)
  const [isTranslating, setIsTranslating] = useState(false)
  const [copied, setCopied] = useState(false)
  const [charCount, setCharCount] = useState(0)
  const [displayOutput, setDisplayOutput] = useState('')
  const outputRef = useRef(null)
  const containerRef = useRef(null)
  const typeIntervalRef = useRef(null)
  const MAX_CHARS = 500

  const tone = getToneById(selectedTone)

  const handleInputChange = (e) => {
    const val = e.target.value.slice(0, MAX_CHARS)
    setInput(val)
    setCharCount(val.length)
  }

  const typewriterEffect = useCallback((text) => {
    clearInterval(typeIntervalRef.current)
    setDisplayOutput('')
    let i = 0
    typeIntervalRef.current = setInterval(() => {
      i++
      setDisplayOutput(text.slice(0, i))
      if (i >= text.length) clearInterval(typeIntervalRef.current)
    }, 12)
  }, [])

  const handleTranslate = useCallback(() => {
    if (!input.trim() || isTranslating) return
    setIsTranslating(true)
    setOutput('')
    setDisplayOutput('')

    setTimeout(() => {
      const result = tone.transform(input.trim())
      setOutput(result)
      setIsTranslating(false)
      typewriterEffect(result)

      if (outputRef.current) {
        gsap.fromTo(outputRef.current,
          { borderColor: tone.color + '80' },
          { borderColor: 'rgba(0,212,255,0.1)', duration: 1.2, ease: 'power2.out' }
        )
        gsap.fromTo(outputRef.current,
          { backgroundColor: tone.color + '08' },
          { backgroundColor: 'transparent', duration: 1.0, ease: 'power2.out' }
        )
      }
    }, 600)
  }, [input, tone, isTranslating, typewriterEffect])

  const handleCopy = () => {
    if (!output) return
    navigator.clipboard.writeText(output)
    setCopied(true)
    setTimeout(() => setCopied(false), 2000)
  }

  const handleClear = () => {
    setInput('')
    setOutput('')
    setDisplayOutput('')
    setCharCount(0)
    clearInterval(typeIntervalRef.current)
  }

  const handleExample = () => {
    const ex = PLACEHOLDER_EXAMPLES[Math.floor(Math.random() * PLACEHOLDER_EXAMPLES.length)]
    setInput(ex)
    setCharCount(ex.length)
  }

  useEffect(() => {
    const onKey = (e) => {
      if ((e.metaKey || e.ctrlKey) && e.key === 'Enter') handleTranslate()
    }
    window.addEventListener('keydown', onKey)
    return () => window.removeEventListener('keydown', onKey)
  }, [handleTranslate])

  useEffect(() => () => clearInterval(typeIntervalRef.current), [])

  return (
    <section
      id="translator"
      ref={containerRef}
      className="relative py-20 px-4 md:px-10 min-h-screen flex flex-col justify-center"
      style={{ background: 'linear-gradient(180deg, #05050F 0%, #080812 50%, #05050F 100%)' }}
    >
      {/* Background grid */}
      <div className="absolute inset-0 pointer-events-none opacity-[0.025]"
        style={{
          backgroundImage: 'linear-gradient(rgba(0,212,255,1) 1px, transparent 1px), linear-gradient(90deg, rgba(0,212,255,1) 1px, transparent 1px)',
          backgroundSize: '48px 48px',
        }} />

      {/* Glow */}
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[800px] h-[400px] pointer-events-none rounded-full"
        style={{ background: 'radial-gradient(ellipse, rgba(0,212,255,0.04) 0%, transparent 70%)' }} />

      <div className="relative max-w-6xl mx-auto w-full">
        {/* Header */}
        <div className="text-center mb-10">
          <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full mb-6"
            style={{ background: 'rgba(0,212,255,0.08)', border: '1px solid rgba(0,212,255,0.2)' }}>
            <Zap size={12} className="text-cyan-brand" />
            <span className="font-mono text-[10px] text-cyan-brand tracking-widest uppercase">Live Translator — Client-Side AI</span>
          </div>
          <h2 className="font-sora font-extrabold text-ghost mb-3" style={{ fontSize: 'clamp(1.8rem, 4vw, 3rem)' }}>
            Paste it. Pick a tone. Watch it change.
          </h2>
          <p className="font-sora text-ghost/40 text-sm">Results in under 1 second. No API key required.</p>
        </div>

        {/* Tone selector */}
        <div className="mb-6">
          <p className="font-mono text-[10px] text-ghost/30 tracking-widest uppercase mb-3">Choose a personality</p>
          <div className="flex flex-wrap gap-2">
            {TONES.map(t => (
              <button
                key={t.id}
                id={`tone-${t.id}`}
                onClick={() => setSelectedTone(t.id)}
                data-cursor="btn"
                className="flex items-center gap-1.5 px-3 py-1.5 rounded-full font-sora text-xs font-medium transition-all duration-200"
                style={{
                  background: selectedTone === t.id ? t.color + '20' : 'rgba(255,255,255,0.04)',
                  border: `1px solid ${selectedTone === t.id ? t.color + '60' : 'rgba(255,255,255,0.08)'}`,
                  color: selectedTone === t.id ? t.color : 'rgba(240,238,248,0.5)',
                  boxShadow: selectedTone === t.id ? `0 0 12px ${t.color}25` : 'none',
                  transform: selectedTone === t.id ? 'scale(1.03)' : 'scale(1)',
                }}
              >
                <span>{t.emoji}</span>
                <span>{t.name}</span>
              </button>
            ))}
          </div>
        </div>

        {/* Editor panels */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          {/* Input */}
          <div className="flex flex-col">
            <div className="flex items-center justify-between mb-2">
              <span className="font-mono text-[10px] text-ghost/30 tracking-widest uppercase">Your boring text</span>
              <div className="flex items-center gap-3">
                <button onClick={handleExample} data-cursor="btn"
                  className="font-mono text-[10px] text-ghost/30 hover:text-cyan-brand transition-colors duration-150 tracking-wider uppercase">
                  Try example
                </button>
                {input && (
                  <button onClick={handleClear} data-cursor="btn"
                    className="flex items-center gap-1 font-mono text-[10px] text-ghost/30 hover:text-magenta-brand transition-colors duration-150">
                    <X size={10} /> Clear
                  </button>
                )}
              </div>
            </div>

            <div className="relative flex-1" style={{ minHeight: '280px' }}>
              <textarea
                id="input-textarea"
                value={input}
                onChange={handleInputChange}
                placeholder="Paste or type any text here..."
                className="w-full h-full resize-none font-sora text-sm text-ghost/80 leading-relaxed p-5 rounded-2xl outline-none placeholder-ghost/20 transition-all duration-200"
                style={{
                  background: '#0D0D1A',
                  border: '1px solid rgba(0,212,255,0.1)',
                  minHeight: '280px',
                  caretColor: '#00D4FF',
                }}
                onFocus={e => e.target.style.borderColor = 'rgba(0,212,255,0.3)'}
                onBlur={e => e.target.style.borderColor = 'rgba(0,212,255,0.1)'}
              />
              <div className="absolute bottom-4 right-4">
                <span className="font-mono text-[10px]"
                  style={{ color: charCount > MAX_CHARS * 0.9 ? '#FF006E' : 'rgba(240,238,248,0.2)' }}>
                  {charCount} / {MAX_CHARS}
                </span>
              </div>
            </div>
          </div>

          {/* Output */}
          <div className="flex flex-col">
            <div className="flex items-center justify-between mb-2">
              <div className="flex items-center gap-2">
                <span className="font-mono text-[10px] tracking-widest uppercase" style={{ color: tone.color + 'AA' }}>
                  {tone.emoji} {tone.name} mode
                </span>
                {isTranslating && (
                  <div className="flex gap-1">
                    {[0,1,2].map(i => (
                      <div key={i} className="w-1 h-1 rounded-full bg-cyan-brand"
                        style={{ animation: `pulse-dot 1s ease-in-out ${i*0.2}s infinite` }} />
                    ))}
                  </div>
                )}
              </div>
              {output && (
                <button onClick={handleCopy} data-cursor="btn"
                  className="flex items-center gap-1.5 font-mono text-[10px] tracking-wider uppercase transition-colors duration-150"
                  style={{ color: copied ? '#34D399' : 'rgba(240,238,248,0.3)' }}>
                  {copied ? <Check size={10} /> : <Copy size={10} />}
                  {copied ? 'Copied' : 'Copy'}
                </button>
              )}
            </div>

            <div
              ref={outputRef}
              className="flex-1 rounded-2xl p-5 transition-all duration-200"
              style={{
                background: '#0D0D1A',
                border: `1px solid ${output ? tone.color + '20' : 'rgba(0,212,255,0.06)'}`,
                minHeight: '280px',
                position: 'relative',
              }}
            >
              {!output && !isTranslating && (
                <div className="absolute inset-0 flex flex-col items-center justify-center gap-3">
                  <div className="w-10 h-10 rounded-full flex items-center justify-center"
                    style={{ background: 'rgba(0,212,255,0.06)', border: '1px solid rgba(0,212,255,0.1)' }}>
                    <span className="text-xl">{tone.emoji}</span>
                  </div>
                  <p className="font-mono text-xs text-ghost/20 text-center">
                    Your translation will appear here.
                  </p>
                  <p className="font-mono text-[10px] text-ghost/15">
                    ⌘ + Enter to translate
                  </p>
                </div>
              )}

              {isTranslating && (
                <div className="absolute inset-0 flex flex-col items-center justify-center gap-4">
                  <RefreshCw size={24} className="text-cyan-brand animate-spin" />
                  <p className="font-mono text-xs text-ghost/40">Applying {tone.name} filter...</p>
                </div>
              )}

              {displayOutput && !isTranslating && (
                <div>
                  <p className="font-sora text-sm text-ghost/90 leading-relaxed whitespace-pre-wrap">
                    {displayOutput}
                    {displayOutput.length < output.length && (
                      <span className="text-cyan-brand blink">|</span>
                    )}
                  </p>

                  <div className="mt-5 pt-4 border-t border-white/5 flex items-center justify-between">
                    <div className="flex items-center gap-2">
                      <div className="w-1.5 h-1.5 rounded-full" style={{ background: tone.color }} />
                      <span className="font-mono text-[10px]" style={{ color: tone.color + '80' }}>
                        {tone.name} · {output.split(' ').length} words
                      </span>
                    </div>
                    <button
                      id="retranslate-btn"
                      onClick={handleTranslate}
                      data-cursor="btn"
                      className="flex items-center gap-1.5 font-mono text-[10px] text-ghost/30 hover:text-ghost/60 transition-colors duration-150"
                    >
                      <RefreshCw size={10} /> Regenerate
                    </button>
                  </div>
                </div>
              )}
            </div>
          </div>
        </div>

        {/* Translate button */}
        <div className="flex justify-center mt-6">
          <button
            id="translate-btn"
            onClick={handleTranslate}
            disabled={!input.trim() || isTranslating}
            data-cursor="btn"
            className="mag-btn inline-flex items-center gap-3 font-sora font-bold px-10 py-4 rounded-full transition-all duration-300 disabled:opacity-30 disabled:cursor-not-allowed"
            style={{
              background: !input.trim() || isTranslating
                ? 'rgba(0,212,255,0.15)'
                : `linear-gradient(135deg, ${tone.color} 0%, #7C3AED 100%)`,
              color: '#05050F',
              fontSize: '0.95rem',
              boxShadow: input.trim() ? `0 0 30px ${tone.color}30` : 'none',
            }}
          >
            {isTranslating ? (
              <>
                <RefreshCw size={16} className="animate-spin" />
                Translating...
              </>
            ) : (
              <>
                <Zap size={16} />
                Translate to {tone.name}
              </>
            )}
          </button>
        </div>

        <p className="text-center font-mono text-[10px] text-ghost/20 mt-3">
          ⌘ Cmd + Enter
        </p>
      </div>
    </section>
  )
}