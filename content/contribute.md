---
title: Contribute
description: "Help build Aloha Social: report bugs, suggest ideas, translate, design, write code or improve the docs. Everything happens in the open on GitHub."
layout: contribute
ways:
  - icon: bug
    tint: coral
    title: Report a bug
    body: Spotted something odd? Tell us what you did, what you expected and what happened instead. The issue template walks you through it.
    href: https://github.com/AlohaSocial/social/issues/new/choose
    label: Open an issue
  - icon: lightbulb
    tint: sun
    title: Suggest an idea
    body: Missing something? Tell us what you'd like and why. If it's a bigger change, open an issue first so we can talk it through before anyone writes code.
    href: https://github.com/AlohaSocial/social/issues/new/choose
    label: Share an idea
  - icon: languages
    tint: sea
    title: Translate
    body: Translations are done on Transifex, where lots of volunteers already work. Pick your language and start with a few strings.
    href: https://app.transifex.com/nextcloud/
    label: Join on Transifex
  - icon: code2
    tint: coral
    title: Write code
    body: The server and web app, the Android app and the Apple app all take pull requests. Issues labelled “good first issue” are a good place to start.
    href: https://github.com/AlohaSocial/social/labels/good%20first%20issue
    label: Find a first issue
  - icon: palette
    tint: sun
    title: Design
    body: Sketch a calmer screen, polish an icon, or test a flow and tell us where it felt clumsy. Design questions carry the “design” label.
    href: https://github.com/AlohaSocial/social/labels/design
    label: See design issues
  - icon: book-open
    tint: sea
    title: Improve the docs
    body: The guides live in the repository next to the code. A clearer sentence or a fixed typo is a pull request like any other.
    href: https://github.com/AlohaSocial/social/tree/main/docs
    label: Browse the docs
steps:
  - title: Find something to do
    body: Pick an issue labelled “good first issue” or “help wanted”, or open one for your own idea. Say hello in the issue so nobody does the same work twice.
  - title: Fork and branch
    body: Fork the repository on GitHub, clone your fork and create a branch for your change.
  - title: Make it, with a test
    body: A fix comes with a test that fails without it. If you add a command, setting or route, update the docs in the same pull request.
  - title: Sign off and commit
    body: "Sign off every commit with `git commit -s`. That line certifies you may contribute the change. Commit messages use a scope: `fix(timeline): …`."
  - title: Open a pull request
    body: One concern per pull request. The automated checks run, a maintainer reviews, and together you get it ready to merge.
repos:
  - name: Server and web app
    repo: AlohaSocial/social
    body: The app itself, with the web client that comes with it. Federation, the client API, moderation and everything you see in the browser.
    chips: [PHP, Vue, JavaScript, AGPL-3.0]
    check: composer run test:unit
    guide: https://github.com/AlohaSocial/social/blob/main/CONTRIBUTING.md
  - name: Aloha for Android
    repo: AlohaSocial/Android
    body: A native app for phones, tablets and foldables that keeps working offline. It uses Material Design.
    chips: [Kotlin, Jetpack Compose, MIT]
    check: ./gradlew alohaUnitTests
    guide: https://github.com/AlohaSocial/Android/blob/main/CONTRIBUTING.md
  - name: Aloha for Apple platforms
    repo: AlohaSocial/Apple
    body: One app for iPhone, iPad, Mac, Vision Pro, Apple Watch and Apple TV, with no third-party code in it.
    chips: [Swift 6, SwiftUI, MIT]
    check: swift test
    guide: https://github.com/AlohaSocial/Apple/blob/main/CONTRIBUTING.md
rules:
  - title: Sign off every commit
    body: "`git commit -s` adds the Developer Certificate of Origin line. Only you can add it."
  - title: One concern per pull request
    body: Small, focused changes are reviewed faster and merged sooner.
  - title: Tests come with the change
    body: The checks you run locally are the ones CI runs, so nothing surprises you later.
  - title: Used an AI tool? Say so.
    body: "Add an `Assisted-by:` trailer and mention it in the pull request. A person stays responsible for every line."
  - title: Be kind and patient
    body: There's a person on the other side of every review. The app repositories have a code of conduct, and it applies everywhere in the project.
---
