# Worked examples and prompts

These are original practice cases. The facts in each brief are all the agent has. Each blockquote is a prompt someone can paste into their own assistant.

## A chat question with a deciding detail

**Brief.** Jo asks whether to print 30 or 50 programmes. There are 32 confirmed guests. The printer offers only those two quantities.

**Draft.** “There are several factors to consider, including attendance, budget and potential waste.”

**Send.** “Order 50. We have 32 confirmed guests, so 30 leaves two people without a programme.”

> Answer the question in this thread using the facts below. Include the detail that decides it. If neither choice follows from the facts, tell me what would decide it.

## An approval email with a missing attachment

**Brief.** The team needs Sam to approve an extra £240 for captioning by Thursday. The draft says the quote is attached. Sam needs it to approve the expense. No quote was supplied.

**Draft.** “Please review the attached materials and share any feedback.”

**Return to the sender.** “Can you attach the captioning quote? Sam needs it to approve the extra £240.” Once the file is present, the email can say “Sam, can you approve the extra £240 for captioning by Thursday? The supplier’s quote is attached.”

> Draft my approval request from these notes and files. Name the amount, purpose and deadline where given. If the approver needs a document you cannot find, ask me for that document.

## A research claim that changes its denominator

**Brief.** The pilot tracker records 60 invitees and 12 replies. Nine respondents chose weekly delivery. The team is deciding whether to change the default for everyone.

**Draft.** “75% of customers want weekly delivery. Make it the default.”

**Send.** “Nine of the 12 people who replied chose weekly delivery. We invited 60. We don’t know what the other 48 prefer, so I’d offer weekly delivery as an option for now.” The final sentence is a recommendation. The tracker establishes only the counts.

> Check my recommendation against the supplied table. Recalculate the figure, say who it describes and identify any gap that changes the decision. If the evidence supports a narrower recommendation, write that version.

## Meeting notes that quietly create a commitment

**Brief.** Minutes say “Mia suggested Tuesday. Venue team to confirm access.” Nobody accepted a booking task.

**Draft.** “Mia will book the venue for Tuesday.”

**Send.** “Mia suggested Tuesday. The venue team still needs to confirm access before we can set the date.”

> Turn these notes into a team update. Preserve the difference between a suggestion and an agreement. Include a person’s name as an owner only when the notes assign them the work.

## Someone asks for the prompt

**Brief.** A colleague repeats a ticket summary each week. They ask for the prompt so they can use their own export. It contains ticket ID, category and summary. They need the three most frequent categories and an example ID for each.

**Draft.** “Here is our 900-word analysis of last week’s tickets.”

**Hand over this runnable prompt.**

> I’ll supply this week’s ticket export below. Count distinct ticket IDs by category. Return the three most frequent categories with their counts and one example ID each. Show ties at the cutoff. If the same ID has conflicting categories, list it separately for me to resolve. Use only the supplied export. [Paste a shareable export here.]

This transfers the method without including last week’s private tickets. If the colleague instead asks which category led this week and supplies the export, calculate the answer.

## A polished poster people can actually use

**Brief.** A repair workshop takes place on Friday 12 June at 14:00 in Room 3. Bring the item to be repaired.

**Draft.** “Unlock a new world of possibility. Join us for an inspiring experience.”

**Put on the poster.** “Repair workshop · Friday 12 June · 14:00 · Room 3. Bring the item you want to fix.”

> Write the text for a poster someone will see while walking past. Use the event details below. Check whether they can tell what it is, where to go, when to arrive and what to bring.

## A thesaurus edit that changes an instruction

**Brief.** An operator must turn a valve by hand until it clicks. The click tells them when to stop.

**Draft.** “Manually actuate the mechanism until auditory confirmation is obtained.”

**Send.** “Turn the valve by hand until it clicks.” Cutting this to “Turn the valve” would remove the stop condition.

> Rewrite this instruction for the person doing the job. Use familiar words. Preserve the part name, sequence and cue that tells them they’re finished.

## A useful FYI that should stay short

**Brief and draft.** “The lift on King Street is working again. The Oak Street entrance still has steps.”

**Keep it.** The update already lets visitors choose an entrance. Adding an action owner or asking everyone to confirm receipt creates work.

> Check this update from the reader’s point of view. Keep it as written if they already have what they need.

## Repairing an answer someone already used

**Brief.** A sender reported 30 open requests and recommended a weekend shift for anything above 25. A colleague spots duplicate rows. The corrected count is 18 distinct open requests.

**Recipient.** “Could you count distinct request IDs? I’m using this to decide whether to book the weekend shift.”

**Sender.** “I counted rows twice. There are 18 open requests, below our threshold of 25. I withdraw my recommendation for the weekend shift.” If the shift was already booked, ask whoever controls the rota whether it can still be changed.

> Correct my earlier message using the revised facts. State what changed and whether the original recommendation still holds. Give me a draft to send to the people relying on it.

## Plain technical English

**A procedure.** The screen has an **Export CSV** button. It becomes available when the status is **Ready**.

Draft: “Following the successful completion of processing, initiate the extraction of the requisite file.”

Send: “When the status is **Ready**, select **Export CSV**.”

**An error.** Uploads must be smaller than 10 MB. The selected file is 12 MB. No information about compression or supported formats was supplied.

Draft: “File ingestion was unsuccessful due to size constraints.”

Send: “This file is 12 MB. Choose a file smaller than 10 MB.” Keep “smaller than”. Changing it to “10 MB or less” would give the wrong instruction at the limit.

**A status update.** The payment processor accepted the refund request. The customer has not yet received the money.

Draft: “Your refund has been successfully finalised.”

Send: “The payment processor accepted your refund request. We’re waiting for confirmation that the money reached your account.”
