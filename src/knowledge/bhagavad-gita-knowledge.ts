// Bhagavad Gita Knowledge Base
// Comprehensive teachings organized by themes for goal-based reasoning

export interface GitaVerse {
  chapter: number;
  verse: number;
  sanskrit?: string;
  translation: string;
  theme: string[];
}

export interface GitaChapter {
  number: number;
  name: string;
  description: string;
  keyTeachings: string[];
}

export const GITA_CHAPTERS: GitaChapter[] = [
  {
    number: 1,
    name: "Arjuna Vishada Yoga",
    description: "The Yoga of Arjuna's Dejection",
    keyTeachings: ["Facing life's dilemmas", "Emotional crisis", "Seeking guidance"]
  },
  {
    number: 2,
    name: "Sankhya Yoga",
    description: "The Yoga of Knowledge",
    keyTeachings: ["Nature of the soul", "Eternal vs temporary", "Performing duty without attachment"]
  },
  {
    number: 3,
    name: "Karma Yoga",
    description: "The Yoga of Action",
    keyTeachings: ["Selfless service", "Action without desire for fruits", "Work as worship"]
  },
  {
    number: 4,
    name: "Jnana Karma Sanyasa Yoga",
    description: "The Yoga of Knowledge and Action",
    keyTeachings: ["Divine incarnations", "Wisdom through action", "Sacrifice and knowledge"]
  },
  {
    number: 5,
    name: "Karma Sanyasa Yoga",
    description: "The Yoga of Renunciation",
    keyTeachings: ["Renunciation in action", "True detachment", "Inner peace"]
  },
  {
    number: 6,
    name: "Dhyana Yoga",
    description: "The Yoga of Meditation",
    keyTeachings: ["Mind control", "Meditation practice", "Self-realization"]
  },
  {
    number: 7,
    name: "Jnana Vijnana Yoga",
    description: "The Yoga of Knowledge and Wisdom",
    keyTeachings: ["Divine nature", "Material and spiritual energy", "Path to the Supreme"]
  },
  {
    number: 8,
    name: "Aksara Brahma Yoga",
    description: "The Yoga of the Imperishable Brahman",
    keyTeachings: ["Life after death", "Remembering the divine", "Ultimate destination"]
  },
  {
    number: 9,
    name: "Raja Vidya Raja Guhya Yoga",
    description: "The Yoga of Royal Knowledge and Royal Secret",
    keyTeachings: ["Supreme knowledge", "Devotion", "Divine manifestations"]
  },
  {
    number: 10,
    name: "Vibhuti Yoga",
    description: "The Yoga of Divine Glories",
    keyTeachings: ["Divine manifestations", "Glory of God", "Infinite nature"]
  },
  {
    number: 11,
    name: "Vishvarupa Darshana Yoga",
    description: "The Yoga of the Vision of the Universal Form",
    keyTeachings: ["Universal form", "Divine vision", "Surrender to the Supreme"]
  },
  {
    number: 12,
    name: "Bhakti Yoga",
    description: "The Yoga of Devotion",
    keyTeachings: ["Pure devotion", "Characteristics of devotees", "Path of love"]
  },
  {
    number: 13,
    name: "Ksetra Ksetrajna Vibhaga Yoga",
    description: "The Yoga of Distinction between Field and Knower",
    keyTeachings: ["Body and soul", "Matter and spirit", "True knowledge"]
  },
  {
    number: 14,
    name: "Gunatraya Vibhaga Yoga",
    description: "The Yoga of the Three Modes of Nature",
    keyTeachings: ["Three gunas", "Transcending material nature", "Liberation"]
  },
  {
    number: 15,
    name: "Purushottama Yoga",
    description: "The Yoga of the Supreme Person",
    keyTeachings: ["Supreme being", "Tree of material existence", "True wisdom"]
  },
  {
    number: 16,
    name: "Daivasura Sampad Vibhaga Yoga",
    description: "The Yoga of Division between Divine and Demoniac",
    keyTeachings: ["Divine qualities", "Demonic qualities", "Path to liberation"]
  },
  {
    number: 17,
    name: "Shraddhatraya Vibhaga Yoga",
    description: "The Yoga of Three Kinds of Faith",
    keyTeachings: ["Types of faith", "Austerity, charity, and sacrifice", "Om Tat Sat"]
  },
  {
    number: 18,
    name: "Moksha Sanyasa Yoga",
    description: "The Yoga of Liberation through Renunciation",
    keyTeachings: ["Perfect renunciation", "Conclusion", "Final instruction - surrender"]
  }
];

export const KEY_VERSES: GitaVerse[] = [
  {
    chapter: 2,
    verse: 47,
    translation: "You have a right to perform your prescribed duty, but you are not entitled to the fruits of action. Never consider yourself to be the cause of the results of your activities, and never be attached to not doing your duty.",
    theme: ["karma yoga", "detachment", "duty", "action without expectation"]
  },
  {
    chapter: 2,
    verse: 20,
    translation: "For the soul there is neither birth nor death at any time. He has not come into being, does not come into being, and will not come into being. He is unborn, eternal, ever-existing and primeval.",
    theme: ["soul", "immortality", "eternal nature", "death"]
  },
  {
    chapter: 2,
    verse: 14,
    translation: "O son of Kunti, the nonpermanent appearance of happiness and distress, and their disappearance in due course, are like the appearance and disappearance of winter and summer seasons. They arise from sense perception, and one must learn to tolerate them without being disturbed.",
    theme: ["suffering", "tolerance", "equanimity", "detachment"]
  },
  {
    chapter: 3,
    verse: 21,
    translation: "Whatever action a great man performs, common men follow. And whatever standards he sets by exemplary acts, all the world pursues.",
    theme: ["leadership", "example", "influence", "responsibility"]
  },
  {
    chapter: 4,
    verse: 7,
    translation: "Whenever and wherever there is a decline in religious practice and a predominant rise of irreligion, at that time I descend Myself.",
    theme: ["divine intervention", "dharma", "righteousness", "hope"]
  },
  {
    chapter: 6,
    verse: 5,
    translation: "Elevate yourself through the power of your mind, and not degrade yourself, for the mind can be the friend and also the enemy of the self.",
    theme: ["mind control", "self-improvement", "mental strength", "discipline"]
  },
  {
    chapter: 6,
    verse: 35,
    translation: "The mind is restless, turbulent, obstinate and very strong. To control it is more difficult than controlling the wind. But it is possible by suitable practice and by detachment.",
    theme: ["mind control", "practice", "detachment", "perseverance"]
  },
  {
    chapter: 9,
    verse: 22,
    translation: "To those who are constantly devoted and who worship Me with love, I give the understanding by which they can come to Me.",
    theme: ["devotion", "guidance", "divine grace", "love"]
  },
  {
    chapter: 12,
    verse: 13-14,
    translation: "One who is not envious but is a kind friend to all living entities, who does not think himself a proprietor, who is free from false ego, equal in happiness and distress, forgiving, always satisfied, self-controlled.",
    theme: ["compassion", "humility", "forgiveness", "contentment"]
  },
  {
    chapter: 18,
    verse: 66,
    translation: "Abandon all varieties of religion and just surrender unto Me. I shall deliver you from all sinful reactions. Do not fear.",
    theme: ["surrender", "faith", "liberation", "fearlessness"]
  },
  {
    chapter: 2,
    verse: 62,
    translation: "While contemplating the objects of the senses, a person develops attachment for them, and from such attachment lust develops, and from lust anger arises.",
    theme: ["desire", "anger", "attachment", "mind control"]
  },
  {
    chapter: 2,
    verse: 63,
    translation: "From anger, delusion arises, and from delusion bewilderment of memory. When memory is bewildered, intelligence is lost, and when intelligence is lost, one falls down again into the material pool.",
    theme: ["anger", "delusion", "wisdom", "downfall"]
  },
  {
    chapter: 3,
    verse: 37,
    translation: "It is lust only, which is born of contact with the material mode of passion and later transformed into wrath, and which is the all-devouring sinful enemy of this world.",
    theme: ["lust", "passion", "enemy", "sin"]
  },
  {
    chapter: 4,
    verse: 38,
    translation: "In this world, there is nothing so sublime and pure as transcendental knowledge. Such knowledge is the mature fruit of all mysticism.",
    theme: ["knowledge", "wisdom", "purity", "spiritual growth"]
  },
  {
    chapter: 5,
    verse: 18,
    translation: "The humble sages, by virtue of true knowledge, see with equal vision a learned and gentle brahmana, a cow, an elephant, a dog and a dog-eater.",
    theme: ["equality", "wisdom", "non-discrimination", "vision"]
  },
  {
    chapter: 6,
    verse: 17,
    translation: "He who is temperate in his habits of eating, sleeping, working and recreation can mitigate all sorrows by practicing the yoga system.",
    theme: ["balance", "moderation", "discipline", "well-being"]
  },
  {
    chapter: 16,
    verse: 1-3,
    translation: "Fearlessness, purification of one's existence, cultivation of spiritual knowledge, charity, self-control, sacrifice, study of the Vedas, austerity, simplicity, nonviolence, truthfulness, freedom from anger.",
    theme: ["divine qualities", "virtues", "character", "spiritual development"]
  }
];

export const LIFE_PROBLEM_GUIDANCE = {
  anxiety_fear: {
    themes: ["fear", "fearlessness", "courage", "faith"],
    guidance: "The Gita teaches that fear arises from attachment and ignorance of our eternal nature. Understanding that the soul is immortal and surrendering to the divine brings fearlessness.",
    relevantVerses: [{ chapter: 2, verse: 20 }, { chapter: 18, verse: 66 }]
  },
  anger_frustration: {
    themes: ["anger", "mind control", "equanimity", "tolerance"],
    guidance: "Anger stems from unfulfilled desires and attachment to outcomes. Practice detachment and understand the fleeting nature of worldly experiences.",
    relevantVerses: [{ chapter: 2, verse: 62 }, { chapter: 2, verse: 63 }, { chapter: 2, verse: 14 }]
  },
  failure_disappointment: {
    themes: ["detachment", "action without expectation", "equanimity"],
    guidance: "Focus on performing your duty to the best of your ability without attachment to results. Success and failure are beyond your control, but effort is within your power.",
    relevantVerses: [{ chapter: 2, verse: 47 }, { chapter: 2, verse: 14 }]
  },
  relationships: {
    themes: ["compassion", "love", "forgiveness", "equality"],
    guidance: "True relationships are built on compassion, understanding, and seeing the divine in all. Practice forgiveness and let go of expectations.",
    relevantVerses: [{ chapter: 12, verse: 13 }, { chapter: 5, verse: 18 }]
  },
  purpose_meaning: {
    themes: ["dharma", "duty", "self-realization", "spiritual growth"],
    guidance: "Each person has their unique dharma. Your purpose is found in performing your natural duty with dedication while progressing spiritually.",
    relevantVerses: [{ chapter: 3, verse: 21 }, { chapter: 4, verse: 38 }]
  },
  stress_overwhelm: {
    themes: ["balance", "moderation", "mind control", "meditation"],
    guidance: "Practice moderation in all aspects of life. Control the mind through meditation and remember that external circumstances are temporary.",
    relevantVerses: [{ chapter: 6, verse: 17 }, { chapter: 6, verse: 5 }]
  },
  self_doubt: {
    themes: ["self-improvement", "mind control", "knowledge", "courage"],
    guidance: "The mind can be your greatest friend or enemy. Cultivate it through practice and knowledge. Remember your divine nature.",
    relevantVerses: [{ chapter: 6, verse: 5 }, { chapter: 6, verse: 35 }]
  },
  addiction_attachment: {
    themes: ["detachment", "desire", "mind control", "discipline"],
    guidance: "Attachment and desire lead to suffering. Practice detachment not by suppression but by redirecting focus to the eternal and spiritual.",
    relevantVerses: [{ chapter: 2, verse: 62 }, { chapter: 3, verse: 37 }]
  },
  confusion_decisions: {
    themes: ["wisdom", "knowledge", "guidance", "clarity"],
    guidance: "Seek knowledge and wisdom through study, meditation, and devotion. The divine guides those who sincerely seek.",
    relevantVerses: [{ chapter: 4, verse: 38 }, { chapter: 9, verse: 22 }]
  },
  grief_loss: {
    themes: ["soul", "immortality", "eternal nature", "acceptance"],
    guidance: "Nothing is truly lost in the eternal sense. The soul never dies, only the body changes. What appears as loss is transformation.",
    relevantVerses: [{ chapter: 2, verse: 20 }, { chapter: 2, verse: 14 }]
  }
};

export const SPIRITUAL_PRACTICES = {
  karma_yoga: {
    name: "Karma Yoga - Path of Selfless Action",
    description: "Performing one's duty without attachment to results",
    practices: [
      "Act with full dedication but without expectation of rewards",
      "Offer the fruits of all actions to the divine",
      "Maintain equanimity in success and failure",
      "See work as worship and service"
    ]
  },
  bhakti_yoga: {
    name: "Bhakti Yoga - Path of Devotion",
    description: "Surrendering to and loving the divine with pure devotion",
    practices: [
      "Regular prayer and remembrance of the divine",
      "Cultivate love and devotion through kirtan and bhajan",
      "See the divine in all beings",
      "Practice complete surrender"
    ]
  },
  jnana_yoga: {
    name: "Jnana Yoga - Path of Knowledge",
    description: "Discriminating between the eternal and temporary, real and unreal",
    practices: [
      "Study of sacred texts and scriptures",
      "Contemplation on the nature of reality",
      "Self-inquiry and introspection",
      "Understanding the distinction between body and soul"
    ]
  },
  dhyana_yoga: {
    name: "Dhyana Yoga - Path of Meditation",
    description: "Controlling the mind through meditation and concentration",
    practices: [
      "Regular meditation practice",
      "Breath control and pranayama",
      "Concentration on a single point",
      "Observing thoughts without attachment"
    ]
  }
};

export const DIVINE_QUALITIES = [
  "Fearlessness",
  "Purity of heart",
  "Charity",
  "Self-control",
  "Sacrifice",
  "Study of scriptures",
  "Austerity",
  "Simplicity",
  "Non-violence",
  "Truthfulness",
  "Freedom from anger",
  "Renunciation",
  "Tranquility",
  "Absence of fault-finding",
  "Compassion to all beings",
  "Freedom from greed",
  "Gentleness",
  "Modesty",
  "Steadiness",
  "Vigor",
  "Forgiveness",
  "Fortitude",
  "Cleanliness",
  "Freedom from malice",
  "Absence of pride"
];
