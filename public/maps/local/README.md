# Local Battlemaps (Gitignored)

Drop your legally owned local battlemaps (e.g., *TessaPresentsMaps* or *Heroic Maps* packs) into subdirectories here, such as `public/maps/local/veor/`.

**Everything in `public/maps/local/` is gitignored** (except this README) so copyrighted map artwork is never committed to the repository.

## Filename Convention for Auto-Attach

Name map files with a leading chapter number (`ch01-` through `ch11-`, or `ch1-` through `ch11-`) in `.png`, `.jpg`, `.jpeg`, or `.webp` format:

```text
public/maps/local/veor/
  ch01-neverdeath-catacombs.webp
  ch01-dolindar-tomb.webp
  ch02-webs-edge.webp
  ch03-lambent-zenith.webp
  ch04-landro-colossus.webp
  ch05-death-house.webp
  ch06-three-moons-vault.webp
  ch07-tomb-of-wayward-souls.webp
  ch08-red-belvedere.webp
  ch09-pandesmos-outlook.webp
  ch10-ruinous-citadel.webp
  ch11-cave-of-shattered-reflection.webp
```

## Attaching Maps to an Existing Campaign's Chapter Guide

```bash
# Dry run (default — nothing written)
npm run attach:maps -- <campaignId> public/maps/local/veor

# Apply (idempotently attaches/updates map sections on matching chapters)
npm run attach:maps -- <campaignId> public/maps/local/veor --apply
```

Each attached map renders directly inside `/campaigns/<campaignId>/guide` with a click-to-open full-resolution link.
