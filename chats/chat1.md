# Vocal repo landing page

_Started 2026-06-23 10:17 UTC_

---

## User

https://github.com/Batmanfi/vocal/tree/main

can you create a landing page for this repo? 

here are some design references. the CTA and structure should be like this site https://www.2manydms.com/

main CTA should always be a prompt to install it using claude code

ask me Qs before you start

## Assistant

Let me look at the repo and reference images before asking questions.

_[tool: github_read_file]_

_[tool: github_get_tree]_

_[tool: view_image]_

_[tool: view_image]_

Got it — Vocal is a local macOS push-to-talk dictation app, and the references are that gorgeous deep-blue/black Concorde "speed + light trails" aesthetic. A few questions before I build:

_[tool: questions_v2]_

## User

Questions answered:
- aesthetic_direction: Feature a Concorde-style hero image prominently (I'll drop in the actual image)
- speed_metaphor: Privacy / fully local (audio never leaves your Mac)
- sections: How it works (hold key → speak → paste), Features (history, shortcuts, spoken numbers, recording window), Requirements (Apple Silicon, macOS 13+)
- tone: Punchy and minimal (like 2manydms)
- variations: Just one strong direction
- secondary_cta: Yes — a 'View on GitHub' link
- cta_exact: Install Vocal, a local push-to-talk dictation app for macOS, from this repo:
https://github.com/Batmanfi/vocal

Please do the full setup for me, end to end:

1. Check my Mac qualifies: Apple Silicon (M1 or newer) and macOS 13 (Ventura)
   or later. If it's an Intel Mac, stop and tell me it isn't supported.
2. Make sure the Xcode command-line tools are installed (`xcode-select -p`);
   if they're missing, run `xcode-select --install` and wait for it to finish.
3. Clone the repo and run its installer at `script/install.sh`. This builds the
   native app, embeds its own Python and the speech-recognition engine inside the
   app bundle, signs it, and installs it to /Applications. It does not need a
   separate Python, Homebrew, or any virtualenv I have to manage.
4. When it finishes, confirm Vocal.app is in /Applications and launch it.

Please also explain these to me as you go:
- It's built from source on my own machine, so there's no "unidentified
  developer" Gatekeeper warning and no Apple notarization required.
- On first launch it downloads the speech model (~2.3 GB) one time, then runs
  fully offline. The app window shows the download progress.
- It will request Microphone, Input Monitoring, and Accessibility permissions so
  it can record and paste text at my cursor — walk me through granting them.
- Afterward I can open it any time from Spotlight (⌘Space → "Vocal").

If any step fails, show me the exact error and how to fix it before moving on.

## Assistant

Got it. Building one strong direction: deep-blue/black Concorde aesthetic, prominent image slot for you to drop the hero in, punchy minimal copy, with the Claude Code install prompt as the main CTA.

_[tool: update_todos]_

_[tool: copy_starter_component]_

Geist Sans/Mono are on Google Fonts; Geist Pixel isn't yet. Let me grab the Pixel font file from Vercel's repo so I can self-host it.

_[tool: github_get_tree]_

_[tool: web_search]_

_[tool: github_get_tree]_

_[tool: github_import_files]_

_[tool: copy_files]_

Now building the page. Geist Sans/Mono from Google Fonts, self-hosted Geist Pixel Square for the headline, electric-blue/black Concorde aesthetic, with the install-via-Claude-Code prompt as the primary CTA.

_[tool: dc_write]_

_[tool: show_html]_

_[tool: update_todos]_

Landing page is built. Recording the final state before pausing.

_[tool: ready_for_verification]_

_[tool: update_todos]_

Done. **`Vocal.dc.html`** is built and live.

**What's there:**
- **Hero** — pixel-font "TALK. IT TYPES." headline (self-hosted Geist Pixel Square), Geist Sans/Mono body, electric-blue/black Concorde glow, and a tall **image slot** on the right — drag your Concorde shot onto it and it persists.
- **Primary CTA** — a "Paste into Claude Code" prompt card with a copy button, repeated as a full end-to-end setup prompt in the **Install** section. Secondary "View on GitHub" link alongside.
- **Sections** — How it works (hold → speak → release), a "Nothing leaves your Mac" privacy band, Features (history, shortcuts, spoken numbers, recording window), Requirements, footer with credits.
- **Tweaks** — accent color, pixel-vs-sans headline, and glow on/off.

**Next:** drop the Concorde image into the hero slot. Verifier is running in the background.

## User

remove this entirely. and centerly align the rest of the hero content.

## Assistant

_[tool: update_todos]_

## Assistant

_[tool: dc_html_str_replace]_

## Assistant

## Assistant

## Assistant

## Assistant

## Assistant

## Assistant

## Assistant

## Assistant

## User

continue pls

## Assistant

## Assistant

## Assistant

## Assistant

## Assistant

_[tool: read_file]_

_[tool: read_file]_

_[tool: dc_html_str_replace]_

_[tool: ready_for_verification]_

Image slot is gone and the hero is now centered — headline can breathe at full width. Let me know what you'd like to tweak next!

## User

can you make it more graphical by adding icons etc? also the cards should be done better

## Assistant

Let me read the current sections to refine the cards and add icons.

_[tool: read_file]_

I'll add icon tiles to every card and give them more depth and hover states.

_[tool: str_replace_edit]_

The Release icon got messy — let me clean it and do the Features + Requirements cards.

_[tool: str_replace_edit]_

Now let me add an icon to the privacy band heading and a small shield motif. Let me screenshot to check the current state first.

_[tool: show_html]_

_[tool: show_html]_

Hero looks great. Let me scroll down to check the cards and icons.

_[tool: save_screenshot]_

_[tool: multi_screenshot]_

scrollIntoView isn't moving the iframe. Let me scroll by pixel offset.

_[tool: multi_screenshot]_

The screenshot tool re-renders from the top regardless of scroll, so I can't see the cards this way — the verifier agent can probe them properly. The icon markup is valid SVG. Handing off.

_[tool: ready_for_verification]_

Added icon tiles throughout: keyboard / mic / cursor-paste glyphs on the **How it works** steps, and history, command-key, hash, and waveform icons on the **Features** cards (now icon-left layout). All cards got a gradient fill, rounded corners, and a hover lift with an accent-blue border glow. **Requirements** rows each got a small icon too (chip, display, wrench). Verifier is checking it now.

