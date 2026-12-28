# Product

<!-- impeccable:product-schema 1 -->

## Platform

web

## Users
Players and parents on phones who land on the site and tap through to download a game from the App Store. Secondary: anyone checking the studio is legitimate (App Store reviewers, press, collaborators) via the contact email and privacy page.

## Product Purpose
Furyfish Studio's landing page. It presents the studio's games and sends visitors to their App Store listings. Success is a visitor tapping through to a game's App Store page.

## Positioning
A free-to-play, tiny solo indie studio: small, personal and approachable. Hand-drawn art and a cozy feel appear in the current copy, but the user named "free, tiny solo studio" as the real differentiator.

## Operating Context
Games are listed in `games.json` and rendered by `main.js`. `update_games.py` finds new apps on the developer account and refreshes name, icon, genres, subtitle and price from the App Store API. Hosted on GitHub Pages. Contact is by email (furyfish.studio@gmail.com).

## Capabilities and Constraints
- Static site on GitHub Pages: plain HTML/CSS/JS, no build step.
- Languages: EN, DE, VI, with translations in `main.js` and a language switcher. Chinese (ZH) was removed.
- Light and dark themes with a toggle.
- Current games: Doodle Chef (AI-powered drawing kitchen), Coral Smash (brick breaker), Ant Smash: Bug Smasher, Emo Kat (camera/face tracking), Toy-Box Royale (online battle royale). Current app: Mein Pass (German citizenship test prep).
- `privacy.html` and `app-ads.txt` must stay, and the privacy page must keep covering Emo Kat's camera/face tracking.
- README and MEMORY.md are written in Vietnamese.

## Brand Commitments
The name "Furyfish Studio" and the fish identity stay as they are.

## Evidence on Hand
- Five games and one app with App Store URLs and icons in `games.json`; illustrations in `assets/` (`doodle_chef.webp`, `coral_smash.webp`, `ant_smash.webp`, `emo_kat.webp`, `toy_box_royale.jpg`, `mein_pass.jpg`).
- Not on hand, so future work must not invent them: testimonials, download counts, ratings, press, team bios. The "Games & Apps on App Store" stat is counted from `games.json`.

## Product Principles
1. The App Store tap is the goal; every game card gets the visitor there quickly.
2. Stay small and personal: the studio is a few people, not a corporation.
3. Free to play is a promise the page can state plainly.
4. All three languages stay in step with the copy.
5. Claim only what the games and listings show.

## Accessibility & Inclusion
No specific standard recorded. The page already has a skip link and a language switcher; keep both.
