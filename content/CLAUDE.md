# Writing blog posts

How to write and edit posts in `content/blog/`. The file format is in the “Publish a post” section of `README.md`.

Maxi writes this blog. English is not his first language, and the posts should sound like a real person telling a friend about something he did.

## Voice

- **Always first person singular.** “I built”, “I tried”, “my printer”. Don’t switch to “we”, “one” or “the author” halfway through.
- Tell steps as what I did (“I set the iron to 210 °C”), not as orders to the reader. Say “you” only if a post is really a how-to guide, and then only in the instructions.
- **Friendly and honest.** Say what was hard, what broke and what I still don’t like.
- A small joke is fine. One or two per post is enough.
- Before writing, read one or two recent posts to match the tone.

## Words

- **Correct English, simple words.** Use “use”, not “leverage”. Use “help”, not “facilitate”.
- Short sentences, one idea each. If a sentence needs two commas, split it.
- Avoid idioms and phrases that are hard to translate.
- Use contractions: “I’m”, “didn’t”, “it’s”.
- Don’t explain common technical words, like insert, resistor or SSH. Assume the reader knows them.
- Fix grammar when editing, but keep Maxi’s own phrases when they are clear.

## Don’t sound like a machine

- No “In today’s world”, “Let’s dive in”, “game-changer”, “seamless”, “delve” or “In conclusion”.
- No “It’s not just X, it’s Y”.
- Don’t put things in groups of three every time.
- Avoid long dashes. Use a full stop or a comma.
- Don’t end every section with a clever line. Most sections can just stop.
- Be specific. “It took two days” is better than “it was a quick project”.

## Easy to read

- Aim for 3 to 5 minutes, about 600 to 1,000 words.
- Say what I made and why in the first lines.
- Know the point of the post before writing. If it’s not clear, ask Maxi. Leave out steps that were easy or don’t help that point.
- For a project, use numbered steps and list the parts, sizes and settings that worked, so a reader can repeat it.
- Paragraphs of one to three sentences. Never a wall of text.
- A heading every few paragraphs, in plain words.
- Lists only for things that are really a list.
- Bold only for the few words that matter.

## Photos and drawings

- Put each image next to the text it belongs to. Prefer real photos, even messy ones.
- Put weak or very close-up photos together in one small row, so the rough details don’t stand out.
- Don’t place several images one after another without text between them.
- Write alt text that says what is in the picture.
- Say so when an image is a render or a drawing and could be taken for a photo.
- Keep a post’s images in `public/blog/<post>/`, about 1200 to 1600 px wide, under 300 KB each.
- For detailed drawings, link the image to itself so it opens full size.

## Facts

- **Never invent anything:** no feelings, quotes, numbers or events. If something is missing, ask Maxi.
- Check numbers, settings and names against the source.
- Leave out private things: IP addresses, passwords, network names, addresses, and location data inside photos.
- Ask before naming people. “My girlfriend” is fine.

## Before showing it

1. Read it out loud. Rewrite anything Maxi wouldn’t say.
2. Check that it stays in first person all the way.
3. Look at it in the browser on desktop and phone sizes, with every image loading.
4. Check that `excerpt` is complete sentences, and that `readingTime` fits the length.
5. Let Maxi read it before committing.
