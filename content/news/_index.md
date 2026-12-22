---
title: News
description: "Everything new in Aloha Social, newest first: release notes in plain words, press releases and other announcements. Also as an RSS feed."
layout: news
# The page lives at /news (news/index.html) and the feed at /news/index.xml.
# Both are in English only: every language links to them, and every page of the
# site names the feed in its <head> (layouts/_partials/head.html).
outputs: [html, rss]
feedTitle: "Aloha Social news"
# The old release notes page.
aliases: [whats-new, de/whats-new]
# One file per news item in this folder, newest first by date. "newsType" is
#   release  release notes: version, date, title, tint, notes (link to the full notes),
#            changelog (notes links the changelog), intro, highlights or sections;
#            "upcoming: true" without a date for one that is not out yet
#   press    a press release: date, title, description (the lead), Markdown body
#   news     anything else: date, title, description, Markdown body
# A future publishDate keeps an item out of every build until that moment
# (embargoed press releases).
cascade:
  layout: news-item
---
