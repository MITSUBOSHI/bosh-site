# bosh project website

## Purpose

Help a visitor understand what bosh does, try the experimental release on a supported platform, and find implementation documentation. The structure takes inspiration from fishshell.com's feature/download/documentation flow; its branding, copy and assets are not reused.

## Content and visual direction

Use English to match project documentation. Lead with simple, security-focused operation and explicit trust boundaries. Environment provenance is supporting evidence, not the primary product concept. Use an original cool-white/navy/orange palette, strong typography, a terminal example, and clear numbered sections. No external fonts, trackers, stock imagery or runtime APIs. All content, links and install instructions work without JavaScript. JavaScript progressively enhances platform tabs and copy controls.

## Accuracy

v0.1.1 is experimental. POSIX conformance and zsh compatibility are incomplete. Ubuntu 24.04 and Arch Linux x86_64 installation was tested in local containers; this must not be presented as completed GitHub CI. macOS Apple Silicon/Intel compile checks passed, but native runtime and Homebrew installation validation remain pending. No APT repository or AUR listing exists. The custom use-restricted license must never be labelled standard MIT or OSI-approved open source.

Examples are static, labelled as examples, and never execute a shell in the browser. Environment explanations redact values but this does not imply that every shell command or file viewer hides secrets. Persisted history is opt-in and no claim of automatic secret detection is made.

## Architecture and deployment

Plain HTML, CSS and small browser JavaScript; a Node script stages only site/ into dist/. Relative asset URLs support the /bosh-site/ project path. Pin browser test dependencies and commit the npm lockfile. GitHub Pages publishes through a single owner-approved workflow; deploy steps execute only on main, after checks. PRs run the same tests without deployment. MITSUBOSHI is the sole code owner and environment reviewer, with the existing owner-only main push exception. Never approve CI through automation.

## Verification

Browser tests cover platform switching and keyboard controls, correct commands and warnings, clipboard success/failure, navigation anchors, no-JavaScript fallback, responsive overflow, console errors and accessibility. Test at 320, 768, 1024 and 1440 pixels. Inspect actual desktop/mobile screenshots before publishing. External release assets and documentation links are checked separately against the source repository.

A restrictive self-only Content Security Policy and no-referrer policy protect the static page. GitHub Pages does not support custom response headers here; frame-ancestors is not claimed via a meta tag. Security language must distinguish design defenses from sandboxing or certification. npm lifecycle scripts are disabled; browser installation is a reviewed explicit CI step.
