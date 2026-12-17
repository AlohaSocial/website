---
title: Aloha Social for the terminal
description: "aloha is the command-line client of Aloha Social: read, post, reply and moderate from your terminal, script it with JSON, or use the full-screen client. For macOS, Linux and Windows, and over SSH."
layout: cli
eyebrow: Command line
hero_title: Aloha Social in your terminal.
lede: "aloha reads, posts, replies and moderates from the command line. Script it like any other tool, or open the full-screen client and keep your hands on the keyboard."
sticker: Works over SSH
install_label: Get aloha
source_label: Source on GitHub
hero_alt: "The aloha full-screen client: a sidebar with My Feed, For you, Local, Global, Photos, Videos, Activities and Direct messages, and a feed of posts with their photo descriptions"
hero_caption: "aloha tui — the full-screen client, driven by the keyboard."

benefits_eyebrow: Why you'll like it
benefits_title: Small, quick and made for the keyboard.
benefits:
  - icon: terminal
    tint: coral
    title: Quick
    body: One command shows your feed, one more answers a post. No tabs, no pages to load, and nothing you have already seen.
  - icon: braces
    tint: sea
    title: Made for scripts
    body: "Every command can answer in JSON, and its exit code tells a script what happened. Post your release notes from CI, or pipe your saved posts into `jq`."
  - icon: layout-list
    tint: sun
    title: A full-screen client, too
    body: "`aloha tui` has the web app's keyboard shortcuts, threads beside your feed, a composer and live updates."
  - icon: key-round
    tint: sea
    title: Signs in anywhere
    body: You approve a short code on your phone or laptop, so no browser is needed on the machine you are on. Your sign-in stays in your system's keychain.
  - icon: scan-eye
    tint: sun
    title: Easy to read
    body: "Photo descriptions are always shown, pictures appear right in terminals that can draw them, and `--plain` gives screen readers clean text without colours or symbols."
  - icon: gavel
    tint: coral
    title: For moderators
    body: Reports, account actions and blocked domains can all be handled from the terminal.

tour_eyebrow: A quick tour
tour_title: Everything you do in the apps, one line at a time.
tour_lede: "Every list numbers what it shows, so @1, @2 and @3 point at what you just saw: `aloha like @2` likes the second post."
tour:
  - title: Read your feed
    body: My Feed, For you, Local and Global, a hashtag, a list or your saved posts. Photos come with their descriptions.
    commands: ["aloha feed -n 3", "aloha feed local", "aloha feed tag photography"]
    src: /img/cli/feed.png
    width: 1200
    height: 560
    alt: "aloha feed printing three posts with their authors, times, texts, photo descriptions and counts"
  - title: Follow a conversation
    body: A post and all its replies, as a tree. Answer any of them by its number.
    commands: ["aloha show @4", "aloha reply @4 \"Count me in!\""]
    src: /img/cli/thread.png
    width: 1200
    height: 680
    alt: "aloha show printing a post and its replies as an indented tree"
  - title: Post, like and save
    body: Type your post on the line, pipe it in, or write it in your editor. Photos get their descriptions, and drafts and scheduled posts work as in the apps.
    commands: ["aloha post --media sea.jpg --alt \"A calm violet sea\" \"Last light 🌅\"", "aloha like @1 && aloha save @1"]
    src: /img/cli/post.gif
    width: 1200
    height: 640
    alt: "Posting a photo with its description, seeing it at the top of the feed, then liking and saving it"
  - title: Stay on top of your Activities
    body: "Mentions, boosts and new followers in one list. Answer follow requests and direct messages, or let `aloha watch` show what is new as it happens."
    commands: ["aloha activities --unread", "aloha messages send @ben \"Lunch tomorrow?\"", "aloha watch activities"]
    src: /img/cli/activities.png
    width: 1200
    height: 540
    alt: "aloha activities listing mentions with their text, and boosts of your posts"
  - title: Script it
    body: "`--json` gives you the server's own answer, ready for `jq`. A token in an environment variable is all a bot needs."
    commands: ["aloha feed global --json | jq -r '.[].url'", "ALOHA_TOKEN=… aloha post \"v2.1 is out\""]
    src: /img/cli/json.png
    width: 1200
    height: 470
    alt: "aloha feed with --json piped into jq, printing accounts and links"
  - title: The full-screen client
    body: "Move with j and k, open a thread with Enter, like with l, reply with r. On a wide terminal the thread opens beside your feed."
    commands: ["aloha tui"]
    src: /img/cli/tui-thread.png
    width: 1640
    height: 900
    alt: "The full-screen client with the sidebar, My Feed in the middle and an open thread on the right"
  - title: Sign in from anywhere
    body: aloha shows a short code and a QR code. Approve it on any device where you are signed in, and you are done — even on a server you reached over SSH.
    commands: ["aloha login your.server"]
    src: /img/cli/login.png
    width: 1200
    height: 760
    alt: "aloha login showing a short code, a link and a QR code to approve the sign-in"

install:
  eyebrow: Install
  title: Get aloha.
  lede: One small program for macOS, Linux and Windows, on Intel and ARM. The first release is on its way; until then, build it with Go and sign in.
  now:
    - go install github.com/alohasocial/cli/cmd/aloha@latest
    - aloha login your.server
  requirements: "Building needs Go 1.26 or newer. aloha works with every Aloha Social server, and with other Mastodon-compatible servers too, without the Aloha Social extras. The [README](https://github.com/AlohaSocial/cli#readme) has every command."
  soon_title: With the first release
  soon:
    - { label: "macOS and Linux (Homebrew)", command: "brew install alohasocial/tap/aloha" }
    - { label: Windows, command: "winget install AlohaSocial.CLI" }
    - { label: "Windows (Scoop)", command: "scoop install aloha" }
    - { label: "Debian, Ubuntu, Fedora", command: ".deb and .rpm packages" }
  soon_note: Coming soon

cta:
  title: One account, in every app.
  body: aloha signs in to the same account as the web app and the apps for your phone, tablet and computer.
  primary: See all apps
---
