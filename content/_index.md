---
title: Aloha Social
layout: home
# "How it works": what the organisation running a server decides.
inside:
  - term: Who can join
    note: Sign-up can be open, need approval or work by invitation. Members, customers or the public can get a social-only account.
  - term: Moderation
    note: Warn, mark sensitive, silence, take down or suspend. Every action names the moderator and is kept in an audit log.
  - term: Where data lives
    note: Posts, media and statistics stay on the organisation's own server, under its own backup and retention rules.
  - term: Free to leave
    note: Everyone can export all their posts and media, or move their account to another server and take their followers along.
# Compatible services and networks that work with Aloha Social
compatibleServices:
  - name: ActivityPub
    description: Fediverse identities and federated content
  - name: Mastodon
    description: Follow, reply and use Mastodon apps
  - name: Pixelfed
    description: Photos and stories
  - name: PeerTube
    description: Video channels in both directions
  - name: GoToSocial
    description: ActivityPub interoperability
  - name: Akkoma
    description: ActivityPub interoperability
  - name: Bluesky
    description: Optional, when the administrator sets it up
  - name: Eurosky
    description: Optional, when the administrator sets it up
# Why-Aloha-Social highlights, linked to their reasons on /why.
highlights:
  - href: /why#big-picture
    preview: /img/readme/profile.jpg
    icon: key-round
    title: One login, nothing new to learn
    body: Everyone on your server gets a social address like @you@your.cloud and signs in with the login they already have, including single sign-on and two-factor.
  - href: /why#calm-social-media
    preview: /img/readme/notifications.jpg
    icon: bell
    title: Nothing begging for attention
    body: Like and follower counts are hidden, strangers can't make your phone buzz, and the “For you” feed tells you why each post is in it.
  - href: /why#privacy-by-default
    preview: /img/readme/composer.jpg
    icon: lock
    title: Private by default
    body: There are no ads and no tracking code, and no map or GIF service gets to watch what you do. Your photos' location data is removed before anyone else sees them.
  - href: /why#big-picture
    preview: /img/readme/admin.jpg
    icon: users
    title: Works for organisations
    body: Several people can post from one team account, outsiders can get a social-only account, and every moderation step goes into an audit log.
# Where each kind of visitor should go.
pathways:
  - icon: users
    title: I want to use it
    body: Find a friendly server in the Aloha Directory, or join through your organisation or community.
    href: /clients
    label: Get started
  - icon: server
    title: I run a server
    body: Install the app, connect it to the Fediverse, and moderate it day to day.
    href: /docs/admin
    label: For administrators
  - icon: code2
    title: I build on it
    body: The client API, the federation protocol, operations and architecture are all documented on GitHub.
    href: https://github.com/AlohaSocial/social/tree/main/docs
    label: For developers
  - icon: shield-check
    title: I want the details
    body: How a post travels, what the server signs, and what it keeps.
    href: https://github.com/AlohaSocial/social/blob/main/docs/Architecture.md
    label: How it works
hello: Aloha!
postcard:
  title: One account, many islands.
  lede: Your server is home. Posts sail out to friends on other networks, and their replies sail back.
  note: every boat carries a post ♡
  center: Your Aloha Social server
  label: "A postcard: your Aloha Social server in the middle, connected to Mastodon, Akkoma, Bluesky, Eurosky, PeerTube, Pixelfed and GoToSocial, with boats carrying posts between them."
counts_demo:
  eyebrow: Try it
  title: Flip the switch.
  lede: On most networks every post comes with a scoreboard. Try the same post with one and without.
  note: go on, flip it!
  switch: Show like counts
  post_label: An example post
  # Jonas Weber from the demo cast (free Unsplash photo by Danielle MacInnes).
  avatar: /img/demo/jonas.jpg
  name: Jonas Weber
  handle: "@jonas@your.cloud"
  text: Sunset swim with the kids today. The water was perfect.
  thought_on: "Hmm. Is that enough likes? Should I post again?"
  thought_off: "Phew. Just a sunset, and the people who enjoyed it."
---
