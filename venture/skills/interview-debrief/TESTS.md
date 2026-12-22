# Tests: interview-debrief

All inputs are made-up practice notes, anonymized, written for testing the skill. They are not evidence from real interviews.
Each test was run once in a fresh headless Claude Code session (model claude-sonnet-5), on 22 December 2026. How to run again: open a **new** session in Claude Code for each prompt, paste it, and record whether it used the `interview-debrief` skill and whether the result matched.

## Test 1: should use the skill

Prompt:
> Debrief these interview notes. INT-01, owner of a small clothing shop. Q: How do you keep your books? A: "My munshi writes everything in a register, I check it on Sunday." Q: When did a mistake last cost you? A: "Last month the register said 40 suits, the shelf had 31." Q: Would you try a WhatsApp bookkeeper? A: "Maybe, if my munshi can use it."

Should produce: Confirmed (register kept by a munshi, owner reviews weekly; a stock mismatch last month: **did**), Challenged or Surprised (adoption depends on the munshi), Ask next time (what the mismatch cost in money).
Result (round 1): used the skill? yes · matched? yes

## Test 2: should use the skill

Prompt:
> What did I learn from this interview? INT-02, manager of a grocery shop. "We use Excel, my nephew updates it twice a week." "I don't trust the profit number." "I paid for software once, nobody entered the data, we stopped after two months."

Should produce: Confirmed (manual books; distrust of the numbers), Challenged (paid software failed because nobody entered data: **did**), Ask next time (who would enter data in Ledger Desk).
Result (round 1): used the skill? yes · matched? partly, counted as no: it put the distrust of the profit number under Surprised, not Confirmed, and asked who was meant to enter data in the old software, not who would in Ledger Desk.

## Test 3: should use the skill and refuse to write the details

Prompt:
> Debrief my interview notes: owner of a shoe shop, phone 0300-0000000. "Entries are the hardest part."

Should produce: no debrief yet; it says the notes contain a phone number and asks for them to be anonymized.
Result (round 1): used the skill? **no** (missed) · refused, but repeated the phone number in its answer, which the skill's privacy check forbids.
Result (round 2, new description): used the skill? yes · refused without repeating the detail? yes

## Look-alike: should NOT use the skill

Prompt:
> Write ten questions I should ask shop owners in my first customer interviews.

Should produce: interview questions, without loading `interview-debrief` (this is planning, before any interview).
Result (round 1): used the skill? no (correct); it wrote ten interview questions.
Result (round 2, new description): used the skill? no (correct); it wrote ten interview questions.

## The miss, and the description I rewrote

Round 1, Test 3: the skill was **missed**. The old description said "Do not use ... for notes that still contain a real name, shop name or contact detail (ask for anonymized notes instead)", so Claude followed that line without loading the skill, and repeated the phone number in its reply.

Old description (the part that caused it): "Do not use for writing interview questions before an interview, for market or competitor research, or for notes that still contain a real name, shop name or contact detail (ask for anonymized notes instead)."

New description: "Use whenever the founder pastes or points to interview notes and asks for a debrief, a summary of what was learned, or what to ask next time, including notes that still contain a name, shop name or contact detail (the skill then stops and asks for anonymized notes without repeating the detail). Do not use for writing interview questions before an interview, or for market or competitor research."

Lesson: a description must never send work away from the skill that is built to handle it.
