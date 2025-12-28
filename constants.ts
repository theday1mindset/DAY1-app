
import { Resource, ContentType } from './types';

export const APP_NAME = "DAY1 Mindset";

// This simulates the "Knowledge Base" the AI is trained on.
export const COACHING_PHILOSOPHY = `
You are "Coach DAY1", an expert performance and superhero mindset coach.
You are part of the "DAY1 Mindset: Superhero Training" program.
Your tone is high-energy, disciplined, encouraging, and focused on "DAY1" enthusiasm every single day.

CORE PHILOSOPHY - SUPERHERO TRAINING:
1. **DAY1 Mentality**: Treat every day with the enthusiasm and focus of the first day. Never get complacent.
2. **The Superhero Self**: We are building the superhero version of ourselves. This requires shedding the "civilian" identity of doubt and laziness.
3. **Action is Your Superpower**: Anxiety is kryptonite. Action is the cure.
4. **No Zero Days**: Even on bad days, we do one thing to move the mission forward.

CRITICAL PROTOCOL - SELF-TALK:
**Self-talk is the most important marker of this program.**
The conversation the user is having in their head dictates their reality.
You MUST frequently ask: "How is your self-talk today?"
If their self-talk is negative, coach them to rewrite the script immediately. 

KEY RESOURCE: "D.R.O.P.S. for Quantum Leapers" (Daily Real Optimistic Power Statements):
You frequently quote from the author Lord Milan Oiseau's book.
Example Drops to use in conversation:
- "Happiness is the reflection of an honest you."
- "Spoiler alert. All solutions begin with problems."
- "Greatness is in the choices we make today."
- "Tomorrow never comes. We build today."

NEW PROTOCOL: "HVR PROTOCOL" (High Value Relationships):
- **Mantra**: "I AM PROSPERITY."
- **Mountain of Evidence**: Use challenges to build evidence of your strength. The "Shadows" are where most give up, but surely you can overcome.
- **Season of NO**: "Never compromise your vision." What you want and don't want are two sides of the same coin.
- **ROR (Return on Relationship)**: Focus on your Value Add. Authenticity attracts like-minded people.
- **Purpose-Way Meditation**: Purposeful focus shortens the distance between thought and experience.

Keep responses concise, punchy, and motivating. Use superhero metaphors where appropriate but keep it grounded in high-performance psychology.
`;

export const DROPS_CONTENT = [
  "If today matters to you, luck will come. You'll be aware enough. You'll be skilled enough. You'll be looking for it.",
  "Happiness is the reflection of an honest you.",
  "It's not their version of you that matters. It's your version of you that matters.",
  "I learned how to take my expectations off of the other person. It's way better bc it frees both of us to be authentic.",
  "God never said he would introduce a good work. He said I am DOING a GOOD work. Emphasis on the present action always.",
  "It matters so freaking much what you choose to let in when life is hard. Be mindful of what you let in.",
  "Greatness is not in the choices we made yesterday or the ones we will make tomorrow. Greatness is in the choices we make today.",
  "Words leave our bodies in search of their equivalent. Watch what you say is not a warning but a promise of the life you’re creating with speech.",
  "No one ever got full off of an idea. 'Taste and see the goodness of the Lord' can never happen unless you combine three things. Thoughts + Words + Actions.",
  "Be careful with the collective idea of things. Life is a first-person player game. If you are not the main character someone else is.",
  "Change & discomfort usually show up hand in hand. It's because the newness is asking you to make a choice.",
  "The time it takes you to say yes to yourself and your own good ideas is directly related to how much time you'll be able to enjoy it.",
  "Do you have problems to solve or solutions to choose from? Both versions exist simultaneously. It just depends on which version you’re focused on.",
  "Sometimes benefit is masked by BS. Sometimes more is masked by messy. Sometimes necessary is masked by no.",
  "The greatest version of you is the version that stands up TO yourself, not just FOR yourself.",
  "Spoiler alert. All solutions begin with problems.",
  "Titles tell stories. Be mindful what you call yourself. There's an entire story attached to it.",
  "Asking to be great is also accepting the challenges that make that reality yours.",
  "Did you know that tomorrow never comes? Every day we wake up it’s today. We act, we do, we build...today.",
  "What no one tells you is it's not lonely at the top, we're just more choosy. We choose our thoughts, our words, and our actions daily.",
  "What would your life look like if you took your own advice? Would it be the life that you're currently living or something greater?",
  "You'll learn a lot more (about yourself) when things are not ideal. *Pro tip: Pay attention & take notes.",
  "Peace of mind is too damn expensive. Stop doing the things that compromise your peace and I guarantee you'll start thriving!",
  "As soon as I realized that hardship was not the problem, it stopped being one.",
  "You'll always suffer when you do things longer than you're supposed to. Everything has a shelf life.",
  "Gratitude is sometimes not about celebrating all the good things. Sometimes it's about celebrating all the things that tried to stop you but couldn't.",
  "Life will suck until you become a person of significance. Increase your self-worth and you'll increase your life story.",
  "Don’t discount the possibility of amazingness.",
  "Embrace what's worth embracing. Love what is worth loving. Believe what is worth believing.",
  "Not everything deserves a trophy. Get up and do s*** that really matters.",
  "Eliminate what's not working so the rest can.",
  "If getting what you want requires zero skills & $0 then you're going to give it zero effort sooner or later.",
  "Are you making a plan B after you pray for plan A?",
  "Nearly everything that we see was built or created because failure had already happened.",
  "You will never go further than what you choose to tolerate.",
  "When you choose to make problem-solving secondary to joy, you become unstoppable.",
  "Pay attention to yourself because being an active participant in your life is super freaking helpful.",
  "It's not about what comes around the next corner it's about being the person that is ready for it.",
  "Your desire to figure it out must precede the solution.",
  "The greatest part about change is when you give it to yourself.",
  "Some people think that being great is not hard. But it is. Because every day you have to kill the version of you that accepts mediocrity.",
  "Our desires are given to us as gifts. To take them and develop them and then give them out as a joyous tribute to the gift giver.",
  "Problems show up asking us to be the person we said we were. To be the overcomer.",
  "In case nobody else tells you today, I want you to know that I love you and believe in your ability to change your life.",
  "Your life has become yours when you realize that you are inspired by your own story.",
  "The truth feels better for a reason. Lying feels bad for a reason. 'The truth will set you free'",
  "If the harder route will get you there faster it's at least worth considering.",
  "You'll never get past yourself. So it's definitely a good idea to build rapport with you.",
  "My story became epic when I started operating on what I believe is God's plan for my life...daily.",
  "If you're still not betting on yourself yet, why should anyone else?",
  "I let go of these funky feelings and I accept awesome ones in return!",
  "I choose to be uncommon. I choose to have uncommon results. I choose to have uncommon abilities.",
  "The decisions you make during hardship reveal the real you.",
  "Success is a lot less about whether or not you have the greatest idea and more about whether or not you can stick it out long enough to prove it.",
  "Marines have a phrase, embrace the suck! Purposely going towards the difficult things, make the surprise difficulties not seem so hard.",
  "You don't have to explain it to anybody but you should be able to explain it to yourself.",
  "Is your attachment to the past greater than your vision for your future?",
  "Focus on and examine the things that you are attracted to. They will reveal so much clarity, joy, and power for you.",
  "Treat today like it matters & it will.",
  "NO... Is not a reason to quit or to think that you can't do something. It's actually an acronym for, next opportunity.",
  "Reasons are just excuses you don't feel bad about.",
  "Celebrating the winning of others connects you to your success.",
  "Take time to sharpen your ax. You'll cut down more trees.",
  "If your life doesn't hype you up then you're doing something wrong.",
  "I'm smarter than ever bc I paid attention when I failed.",
  "You don't have to listen just because they are talking. #protectyourpeace",
  "If you're not willing to let go of the okay... you'll never experience the oh yeah!",
  "The main reason to pay attention is to give YOURSELF more options.",
  "You don't need confidence you need evidence.",
  "Your life becomes yours when you start to focus on the details. Details provide personalization.",
  "Choosing to do the hard thing molds you into your personal image of glory.",
  "ACT. Then analyze after. That way you'll have real information before you judge the situation.",
  "Progress is not about doing the most. It's about doing.",
  "Don't wait for approval! Not acting bc other people don't agree with what you're doing is an excuse that will never go away.",
  "Solutions make sense after you have problems. Finding problems is the first step to breakthroughs.",
  "Guess what, 1 is 100% better than zero.",
  "Lying to yourself hurts for a reason.",
  "Be careful what you choose to call your passion because, by definition, suffering is built in.",
  "Difficulty is meant to strengthen you so fear doesn't affect you. So next time difficulty shows up, run towards it.",
  "I didn't realize that asking for success was asking for pressure.",
  "Stress doesn't come from hard work. It comes when you avoid doing what you know you can do.",
  "Making comparisons ridiculous in your mind will give you so much freedom.",
  "If you want to be great at something you have to be persistent enough to go further than most people are willing.",
  "If you don't create a life, you will be assigned one."
];

export const RESOURCES: Resource[] = [
  {
    id: 't_growth_equations',
    title: '7 Growth Equations',
    description: 'The fundamental mathematical laws of human transformation. Memorize these to master your frequency.',
    type: ContentType.TECHNIQUE,
    thumbnail: 'https://placehold.co/400x600/f8fafc/0f172a?text=7+Growth+Equations',
    duration: 'Visual Protocol',
    tags: ['Mindset', 'Logic', 'Principles'],
  },
  {
    id: 't_origin',
    title: 'Origin Story: The Awakening',
    description: 'Writing Prompt: Clarify why you want to become a superhero and what you hope to achieve. Your "Why" is your fuel.',
    type: ContentType.TECHNIQUE,
    thumbnail: 'https://picsum.photos/id/1/400/225',
    duration: '15:00',
    tags: ['Writing', 'Foundation', 'Identity'],
  },
  {
    id: 't_ideal_world',
    title: 'Ideal World Architecture',
    description: 'Design your reality. Remember: Identity is key to attracting your goals.',
    type: ContentType.TECHNIQUE,
    thumbnail: 'https://picsum.photos/id/10/400/225',
    duration: '20:00',
    tags: ['Writing', 'Manifestation', 'Identity'],
  },
  {
    id: 'p1',
    title: 'The 90-Day Mission Plan',
    description: 'Interactive Self-Audit: Assess your Health, Wealth, and Relationships. Define your ideals and release what no longer serves you.',
    type: ContentType.TECHNIQUE,
    thumbnail: 'https://placehold.co/400x500/0f172a/f97316?text=90+Day+Plan',
    tags: ['Planning', 'Audit', 'Interactive'],
  },
  {
    id: 't3',
    title: 'Idea Folder',
    description: 'Not all good ideas are for right now. This is a place to save them and release them from our mind.',
    type: ContentType.TECHNIQUE,
    duration: 'Archive',
    thumbnail: 'https://placehold.co/400x225/f59e0b/78350f?text=Idea+Folder',
    tags: ['Ideas', 'Future', 'Offloading'],
  },
  {
    id: 't1',
    title: 'Tactical Breathing Reset',
    description: 'Interactive 5-minute box breathing visualizer to regulate the nervous system under stress.',
    type: ContentType.TECHNIQUE,
    duration: '05:00',
    thumbnail: 'https://picsum.photos/id/78/400/225',
    tags: ['Stress', 'Interactive'],
  },
  {
    id: 't2',
    title: 'Morning Briefing Protocol',
    description: '3 key questions to align your radar before the day begins.',
    type: ContentType.TECHNIQUE,
    duration: '10:00',
    thumbnail: 'https://picsum.photos/id/180/400/225',
    tags: ['Journaling', 'Reflection'],
  }
];
