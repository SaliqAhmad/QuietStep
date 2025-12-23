// Content library for QuietStep - challenges, AI responses, and UI copy
import { Challenge, Struggle } from '../types';

// Struggles for onboarding
export const struggles: { id: Struggle; label: string; icon: string }[] = [
    { id: 'strangers', label: 'Talking to strangers', icon: 'users' },
    { id: 'phone-calls', label: 'Phone calls', icon: 'phone' },
    { id: 'public-places', label: 'Public places', icon: 'map-pin' },
    { id: 'group-conversations', label: 'Group conversations', icon: 'message-circle' },
    { id: 'eye-contact', label: 'Eye contact', icon: 'eye' },
    { id: 'work-class', label: 'Work / class interactions', icon: 'briefcase' },
];

// Situation options
export const situations = [
    { id: 'social-interaction', label: 'Social interaction', icon: 'users' },
    { id: 'public-place', label: 'Public place', icon: 'map-pin' },
    { id: 'work-class', label: 'Work / class', icon: 'briefcase' },
    { id: 'phone-online', label: 'Phone / online', icon: 'smartphone' },
    { id: 'something-else', label: 'Something else', icon: 'help-circle' },
];

// Micro-challenges organized by difficulty
export const challenges: Challenge[] = [
    // LOW difficulty (anxiety 1-3)
    {
        id: 'low-1',
        text: 'Take three slow, deep breaths while noticing something around you.',
        permission: 'You can stop anytime you want.',
        difficulty: 'low',
    },
    {
        id: 'low-2',
        text: 'Look at someone nearby for just a moment, then look away.',
        permission: 'There\'s no pressure to hold the gaze.',
        difficulty: 'low',
    },
    {
        id: 'low-3',
        text: 'Smile briefly at someone — even if they don\'t see it.',
        permission: 'It\'s okay if it feels small.',
        difficulty: 'low',
    },
    {
        id: 'low-4',
        text: 'Say "thank you" to one person today — a cashier, a colleague, anyone.',
        permission: 'Even a quiet thank you counts.',
        difficulty: 'low',
    },
    {
        id: 'low-5',
        text: 'Notice one thing you like about your surroundings right now.',
        permission: 'This is just for you.',
        difficulty: 'low',
    },

    // MEDIUM difficulty (anxiety 4-6)
    {
        id: 'med-1',
        text: 'Ask someone a simple question — like the time or directions.',
        permission: 'You can walk away after. That\'s okay.',
        difficulty: 'medium',
    },
    {
        id: 'med-2',
        text: 'Hold eye contact for 2-3 seconds during a conversation.',
        permission: 'Looking away is always allowed.',
        difficulty: 'medium',
    },
    {
        id: 'med-3',
        text: 'Order something at a counter without rehearsing first.',
        permission: 'It doesn\'t have to be perfect.',
        difficulty: 'medium',
    },
    {
        id: 'med-4',
        text: 'Say "hi" or wave to someone you recognize.',
        permission: 'Even a small wave counts.',
        difficulty: 'medium',
    },
    {
        id: 'med-5',
        text: 'Sit in a public place for 5 minutes without your phone.',
        permission: 'You can leave whenever you need to.',
        difficulty: 'medium',
    },

    // GROUNDING (anxiety 7-10) - observation only, no interaction required
    {
        id: 'ground-1',
        text: 'Name 5 things you can see around you right now.',
        permission: 'Take your time. There\'s no rush.',
        difficulty: 'grounding',
    },
    {
        id: 'ground-2',
        text: 'Feel your feet on the ground. Notice the weight and pressure.',
        permission: 'Just notice. Nothing more is needed.',
        difficulty: 'grounding',
    },
    {
        id: 'ground-3',
        text: 'Take 5 slow breaths. Count each one gently.',
        permission: 'This is your moment to pause.',
        difficulty: 'grounding',
    },
    {
        id: 'ground-4',
        text: 'Touch something nearby. Notice its texture.',
        permission: 'This is just about being present.',
        difficulty: 'grounding',
    },
    {
        id: 'ground-5',
        text: 'Listen to 3 different sounds in your environment.',
        permission: 'Close your eyes if it helps.',
        difficulty: 'grounding',
    },
];

// AI Response templates - calm, non-judgmental, permission-giving
export const aiResponses = {
    completed: [
        "You took a step. That's all that matters right now.",
        "Whatever happened, you showed up. That takes courage.",
        "This moment counts. You don't need to do anything more.",
        "You tried. That in itself is something.",
        "It's okay to feel however you're feeling right now.",
    ],
    skipped: [
        "Skipping is okay. You're still here.",
        "Sometimes not doing something is exactly what you need.",
        "Knowing your limits is wisdom, not weakness.",
        "You can always come back later. Or not. Both are fine.",
        "Rest is part of the journey too.",
    ],
    easier: [
        "Good for you for asking for what you need.",
        "Finding your own pace is part of the process.",
        "There's no shame in taking it slow.",
        "Every path looks different. This is yours.",
        "Gentleness with yourself is a strength.",
    ],
    declined: [
        "That's okay. You're still here, and that matters.",
        "Not today doesn't mean not ever.",
        "You know yourself best right now.",
        "This is your space. There's no pressure here.",
        "Coming back is always an option.",
    ],
    worse: [
        "Sometimes things feel harder after trying. That's okay.",
        "Feeling this way doesn't mean you failed.",
        "You're still here. That's enough for now.",
        "Be gentle with yourself. Today was hard.",
        "It's okay to not be okay right now.",
    ],
};

// Get random response by outcome
export const getAiResponse = (outcome: 'completed' | 'skipped' | 'easier' | 'declined', feelingAfter?: 'better' | 'same' | 'worse'): string => {
    if (feelingAfter === 'worse') {
        const responses = aiResponses.worse;
        return responses[Math.floor(Math.random() * responses.length)];
    }

    const responses = aiResponses[outcome];
    return responses[Math.floor(Math.random() * responses.length)];
};

// Get challenge by difficulty
export const getChallengeByDifficulty = (anxietyLevel: number, usedIds: string[] = []): Challenge => {
    let difficulty: 'low' | 'medium' | 'grounding';

    if (anxietyLevel <= 3) {
        difficulty = 'low';
    } else if (anxietyLevel <= 6) {
        difficulty = 'medium';
    } else {
        difficulty = 'grounding';
    }

    const availableChallenges = challenges.filter(
        c => c.difficulty === difficulty && !usedIds.includes(c.id)
    );

    // If all challenges of this difficulty have been used, allow any
    const pool = availableChallenges.length > 0
        ? availableChallenges
        : challenges.filter(c => c.difficulty === difficulty);

    return pool[Math.floor(Math.random() * pool.length)];
};

// Get easier challenge
export const getEasierChallenge = (currentDifficulty: 'low' | 'medium' | 'grounding', usedIds: string[] = []): Challenge => {
    let newDifficulty: 'low' | 'medium' | 'grounding' = 'grounding';

    if (currentDifficulty === 'medium') {
        newDifficulty = 'low';
    }
    // If already low or grounding, stay at grounding

    return getChallengeByDifficulty(newDifficulty === 'low' ? 1 : newDifficulty === 'medium' ? 5 : 10, usedIds);
};
