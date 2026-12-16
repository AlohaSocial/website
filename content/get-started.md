---
title: Get started
description: Use Aloha Social on a server your organisation runs, or set it up on your own server.
layout: get-started
paths:
  - number: "01"
    icon: book-open
    title: I want to use Aloha Social
    summary: You need an account on a server that runs Aloha Social. Ask your organisation or community whether they have one — and if not, send them this page.
    steps:
      - Ask your organisation or community whether it operates an Aloha Social server and accepts accounts.
      - Before signing up, check the server’s registration rules and community policies.
      - Open the web app in any browser, or install the native app for Android or an Apple device — it is the same account and the same timeline.
    links:
      - { label: Read the user guide, href: /docs/user, primary: true }
      - { label: See apps and downloads, href: /clients, primary: false }
  - number: "02"
    icon: wrench
    title: I want to set up Aloha Social
    summary: Install the app, run the checks, and your server is a social network. It needs Nextcloud 34 to 36 with PHP 8.3 to 8.5.
    steps:
      - Install Aloha Social from the Nextcloud app store, or build it from source.
      - Set the public URL, enable WebFinger and schedule the background jobs.
      - Run `occ social:check:install` and test federation before inviting people.
    links:
      - { label: Read the administrator guide, href: /docs/admin, primary: true }
---
