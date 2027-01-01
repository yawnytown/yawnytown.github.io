# The Yawnytown website

[Yawnytown](https://boia-games.itch.io/yawnytown) is a cozy, hand-drawn village builder that runs in the browser. This is its website, in English and Italian. The game's code is not here.

## Changing a text

- Short texts, links and the roadmap: `content/words.mjs`
- Longer pages and news: the `.md` files in `content/en` and `content/it`, with the same file names in both languages
- New post: one file in `content/en/news` and one in `content/it/news`. The name starts with a number and the lowest comes first.

Then build the site again:

    npm install
    npm run build

`docs` is the finished site, made by the build, so don't edit it by hand.
