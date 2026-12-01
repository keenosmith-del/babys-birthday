export interface LoveLetterContent {
  date: string;
  salutation: string;
  paragraphs: readonly string[];
  birthdayMessage: string;
  closing: string;
  postscript: string;
}

export const loveLetterGiftId = "birthday-love-letter";

export const loveLetter: LoveLetterContent = {
  date: "2 December 2026",

  salutation: "Dear baby",

  paragraphs: [
    "I come from a family that collectively does not have one empathetic bone to share amongst them. When I met you, I felt your kindness and warmth immediately. There was something about you that made me feel comfortable enough to just be myself. All of myself.",

    "You take all the dark parts of myself that I hate and you shine your light on them. You silence all the voices in my head that remind me of my own inadequacies. You silence all the noise in the world. Somehow, even from the other side of the world, you manage to make everything feel a little less overwhelming.",

    "You're just so fucking amazing. You're everything to me.",

    "I thought writing love letters was supposed to be hard, but when I started writing this, the words just came out of me so easily. I think the difficult part is knowing when to stop because there is so much about you that I love and so much that I want you to know.",

    "Thank you for being my little bag of sunshine.",

    "I hope that I can make you feel even half as loved as you make me feel. I want to be someone you can come to with absolutely anything. Whether it's something that has made you incredibly happy or something that you don't quite know how to put into words yet. I want to hear all of it.",

    "I promise to hold you tight and allow you to be soft. You don't always have to be strong, baby. You don't have to have everything figured out. You don't have to apologise for feeling things deeply. You are never too much for me.",

    "I will always stand by you. I will always have your back. And I want you to know that you deserve the same kindness, patience and warmth that you so willingly give to everyone else.",

    "I've made so many mistakes and I've done so many things wrong. You saw all of that and still decided to stay. Thank you for seeing me for more than just my shortcomings. I don't ever want to take your love or your patience for granted. I want to continue becoming a better person, not just for myself, but for you and for us.",

    "We joke about being made for each other but fuck if I don't believe that with everything in me.",

    "I wish I could be there today. I wish I could hold you, kiss your forehead, spoil you and watch your little reactions to everything I've gotten you. Instead, here I am, on the other side of the world, trying to squeeze all my love for you into a fucking application.",

    "I can't wait for the day when I don't have to miss you all the time. When I can just turn over in bed and there you are. When birthdays, dinner dates, movie nights and all the little things in between are things we get to experience together without having to count down the days until we see each other again.",

    "I hope this next year of your life is kind to you. I hope you get to experience all the things you've been dreaming about. I hope you realise just how capable you are and how much you have to offer this world. And I hope that, through all of it, I get to be right there beside you.",

    "I'm so proud of you, baby. I'm so grateful for you. And I'm so incredibly happy that out of all the people in this world, somehow, I found you.",
  ],

  birthdayMessage: "Happy Birthday Jillian Martlouw!",

  closing: "I love you ♥️",

  postscript: "(I promise the game is almost done)",
};

export function formatLoveLetter(
  letter: LoveLetterContent = loveLetter,
): string {
  return [
    letter.date,
    letter.salutation,
    ...letter.paragraphs,
    letter.birthdayMessage,
    letter.closing,
    letter.postscript,
  ].join("\n\n");
}
