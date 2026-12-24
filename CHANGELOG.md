# Changelog

## 2026-12-24
### Fixed
- Loading the store export (or switching the game) after entering stock no longer leaves entries under outdated keys.
  Before, such an entry could not be deleted, and entering the same card again exported the product twice. If two
  entries turn out to be the same store product, the last one counts and the UI lists the ignored one.

## 2026-12-17
### Added
- One Piece finishes: *Normal* (no suffix), *Alternate Art* (`AA`), *Full Art* (`FA`) with a single title format:
  `One Piece - <Name> (<Code>) (<Rarity>) [<Lang>] (Alternate Art)`. `noFinish` config option for a finish that changes nothing.
- `finishMetafield: false` config option: the finish is not written to `custom.yuzey` (used by One Piece; the metafield
  is Pokémon-only for now).

### Changed
- Store matching falls back to the SKU: when the handle is not in the store export but the SKU belongs to exactly
  one store product, stock is added to that product (shown as "SKU ile eşleşti"). Prevents duplicates when the card
  pool's handle format changes (e.g. `optcg-op15-008-krieg-op15-008-en` -> `optcg-op15-008-krieg-en`).

## 2026-11-10
### Added
- Optional Shopify product export input: stock is added to products that already exist (matched by handle) instead
  of overwriting them. All other columns and image rows of those products are passed through unchanged.
- Warning when a handle exists in the store with a different SKU (for example promo vs regular card).
- Warning for duplicate SKUs in the store export and for new-product SKUs already used by another handle.
- Yu-Gi-Oh! support (`yugiohConfig.js`).
- Pokémon finish SKU codes: Regular `REG`, Reverse Holo `REV`, Holo `HOLO`, Pokeball `POKE`, Masterball `MASTER`,
  ex `EX`, Full-Art `FA` (`finishCodes` in `pokemonConfig.js`). Handles keep the full finish name.
- Search: a bare number (`12`, `012`) finds `SET-012`; promo SKUs (`P-OP05-007-EN`) are parsed correctly.
- Candidate picker when several cards share a code (parallels, rarities); nothing is saved silently.
- Entry list with remove buttons, card and total-quantity counters.
- Export file name with timestamp (`<game>_stock_entries_YYYYMMDD-HHmm.csv`); export disabled with no entries.
- Browser warning before closing the page with unexported entries.
- Game auto-detected from the `tcg:<slug>` tag.

### Changed
- Existing-stock matching uses the product handle (what Shopify uses), not the SKU.
- Output contains only the entered cards; untouched store products are never included.
