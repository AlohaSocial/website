---
title: What's new
description: "The latest Aloha Social releases in plain words: what changed for the people who use it and the people who run it."
layout: whats-new
# One entry per release, newest first. Copy the highlights from the release
# notes on GitHub and say them in plain words; link the full notes.
releases:
  - version: "1.0"
    title: Aloha Social 1.0, the big one
    tint: sun
    changelog: true
    url: https://github.com/AlohaSocial/social/blob/main/CHANGELOG.md
    intro: Everything since version 0.24.1, and there's a lot of it. These are the changes you'll notice most.
    sections:
      - title: Bluesky and Eurosky, built in
        highlights:
          - Every account is also an account on the AT Protocol network of Bluesky and Eurosky, hosted on your own server. Follow, reply, quote and send direct messages across both worlds.
          - Bluesky apps can sign in to your server, with clear, fine-grained permissions.
          - Move a Bluesky account here, or away again, and keep your followers. Your own domain can be your handle.
          - Custom feeds, lists, starter packs, bookmarks, mutes and pinned posts stay the same in Aloha Social and in Bluesky apps.
      - title: A calmer app
        highlights:
          - Like, boost and follower numbers are hidden, unless you choose to see them.
          - You decide who may reach you. Notifications from strangers wait quietly, and the bell can wait for a digest or for your quiet hours.
          - After 30 minutes of scrolling, the app suggests a break. You set it once and it works in all your apps.
          - Hide posts made with AI, and mark your own.
          - A calmer feed, with rows instead of cards and the controls out of the way.
          - The For you feed ranks posts for you, says why they are there, and only learns from what you do if you say yes.
      - title: Photos, Shorts and video
        highlights:
          - A composer made for Shorts, and 24-hour Shorts at the top of the Shorts feed.
          - Watch videos one at a time. Videos are converted automatically before the post goes out.
          - 881 animated emoji, kept by your own server instead of a GIF service.
          - Follow blogs and channels, and read what they publish.
      - title: Moving in, moving on
        highlights:
          - A Migration page of its own. Every import runs in the background and shows how far it has got.
          - Move here with nothing but your old handle. Bookmarks and blocked domains come along too.
          - Automatic daily or weekly backups of your account into your own Files.
      - title: Finding people
        highlights:
          - Discover asks other servers and directories who is there and what they are talking about.
          - Suggestions from the people you follow, and Bluesky’s trends right on Discover.
          - Subscribe to shared lists that mute or block everyone on them, and import block lists.
          - Your server can offer its search to other Aloha Social servers through the Aloha Directory.
      - title: For the people who run a server
        highlights:
          - A tidy administration page in six groups, with a search, and the time each background job last ran.
          - Works with Nextcloud 36.
          - Safer federation. Limits per server and per account, stricter signature checks, and slow servers can no longer hold things up.
          - People without an account can get a social-only account.
  - version: "0.24.1"
    date: 2026-09-17
    title: Smoother timelines and a calmer composer
    tint: coral
    url: https://github.com/AlohaSocial/social/releases/tag/v0.24.1
    highlights:
      - Posts that mention you show up on your Home timeline again.
      - A filtered Home timeline that was empty now recovers instead of staying blank.
      - Polls, content warnings, link previews and the place picker close cleanly when you dismiss them.
      - Leaving a half-written post no longer gets the composer into a muddle.
      - Settings shortcuts now sit next to your other account actions.
      - Upgrades run in small batches, so they also work on the smallest servers.
  - version: "0.23.0"
    date: 2026-09-16
    title: Edits, polls and real threads
    tint: sea
    url: https://github.com/AlohaSocial/social/releases/tag/v0.23.0
    highlights:
      - Following and talking to people on Mastodon, Pixelfed and PeerTube is much more reliable.
      - Edit and delete your posts, with a visible edit history.
      - Replies are shown as real conversations.
      - Content warnings, scheduled posts, polls and quote posts that respect the author's choice.
      - Follow hashtags and see what is trending.
      - Lock your account and approve followers; block or mute people, also for a while.
      - Relays bring public posts from other servers into a new server's timeline.
      - Links to posts unfold nicely in your workspace's chat, documents and boards.
---
