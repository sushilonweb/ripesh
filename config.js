/* ================================================================
   config.js — EDIT THIS FILE TO CUSTOMIZE THE WEBSITE
   ================================================================

   This is the only file you need to edit!
   Change names, messages, passcode, gifts, and letter here.
   ================================================================ */

const CONFIG = {

  /* ----------------------------------------------------------
     PASSCODE
     The 4-digit code parina must enter to unlock the site.
     Default: 1605 (Baisakh 16 
  ---------------------------------------------------------- */
  PASSCODE: "3103",


  /* ----------------------------------------------------------
     NAMES
  ---------------------------------------------------------- */
  HER_NAME:  "parina",   // girlfriend's name
  YOUR_NAME: "sushil",     // your name (shown in letter signature)


  /* ----------------------------------------------------------

  ---------------------------------------------------------- */
  BIRTHDAY: new Date(2026, 6, 15),   // july 15, 2026


  /* ----------------------------------------------------------
     GIFT MESSAGES
     3 messages revealed when each gift box is clicked.
     Change these to personal messages for parina.
  ---------------------------------------------------------- */
  GIFTS: [
    "You are my sunshine ☀️",
    "I love you endlessly 💜",
    "My heart is yours forever 💖"
  ],


  /* ----------------------------------------------------------
     LOVE LETTER
     Edit the letter shown inside the envelope.
     Use \n for a new paragraph.
  ---------------------------------------------------------- */
  LETTER: {
    greeting: "Dearest parina,",
    body: `The love I have for you is the calm I always looked for. I just want you to know that I'm really happy with you, and I want to keep choosing you every single day.

You are not just my girlfriend you are my home, my peace, my favourite person in the whole world.

On your birthday, I wish you all the happiness you deserve.`,
    signature: "forever yours 💜"
  },


  /* ----------------------------------------------------------
     FINAL POEM (shown on countdown page)
  ---------------------------------------------------------- */
  POEM: `May this year bring you endless joy,<br>
soft mornings and golden evenings,<br>
and everything your heart has ever wished for.`,


  /* ----------------------------------------------------------
     PHOTOS SECTION CAPTION
  ---------------------------------------------------------- */
  PHOTO_TITLE: "I MISS US",
  PHOTO_SUB:   "TOGETHER",

};
