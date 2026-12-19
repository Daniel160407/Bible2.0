---
tags: [data, quirks, indexing]
---

# Book Indexing

> The single trickiest thing in the codebase. Get the direction wrong and English
> previews select the wrong book. Defined in `src/lib/constants.js`.

## The problem
The app uses a **canonical (Georgian-order) book index** internally. The
[[holybible.ge API]] orders books differently per language, along two
independent axes (verified against the live API, 2026-12-19):

| language | `w` param & `wigni` | `bibleNames` list | Psalms |
|---|---|---|---|
| geo, russian | Georgian | Georgian | Septuagint |
| ua | Georgian | **English** | Septuagint |
| eng, fr, tr, es | English | English | Masoretic |
| gr | English | English, shifted +1 (junk `"d"` at index 4, 70 entries) | Masoretic |

The orders agree for books 4–47 and diverge for the epistles (48–68): in the
Georgian canon James…Jude come *before* Romans.

`tavi[0].cc` and `muxli[0].cc` are **always computed from the Georgian book at
that `w`**, whatever the language — English Romans (`w=48`) reports James's 5
chapters. `tavi` is also wrong for Leviticus (says 40). So chapter counts come
from the static `CHAPTER_COUNTS` table in `src/lib/versification.js`, and verse
counts from `bibleData.length`.

## The mapping (`ENGLISH_BOOK_INDEXES`)
Maps canonical (Georgian-order) index → English-order index:

```
48→62 49→63 50→64 51→65 52→66 53→67 54→68   (James..Jude move later)
55→48 56→49 57→50 58→51 59→52 60→53 61→54   (Romans.. move earlier)
62→55 63→56 64→57 65→58 66→59 67→60 68→61
```

`CANONICAL_BOOK_INDEXES` is the inverse. It is **not** an involution.

## Helpers (use these, don't hand-roll)
| Helper | Direction |
|---|---|
| `mapBookIndexForLanguage(idx, apiCode)` | canonical → `w` for that language (`chapterQueryOptions` applies it; pass canonical ids there) |
| `canonicalBookIndex(w, apiCode)` | `w`/`wigni` → canonical |
| `bookNameForLanguage(books, idx, apiCode)` | canonical → display name |
| `bookListForLanguage(books, apiCode)` | the 66 books as `{ bookIndex, name }` in the language's list order |

## Psalms (`src/lib/psalms.js`)
Canonical numbering is Septuagint. `toCanonicalReference` / `fromCanonicalReference`
convert per verse (LXX 9 = Heb 9+10, LXX 10–112 = Heb +1, LXX 113 = Heb 114+115,
LXX 114+115 = Heb 116, LXX 116–145 = Heb +1, LXX 146+147 = Heb 147). The
[[Projector Panel]] uses them, so Georgian Ps 22 shows as English Ps 23. `display`
and search hits carry their source `language` for this.

Also recall `FIRST_BOOK_INDEX = 4` (headers occupy 0–2; `w` = list index + 1) and
search results use `wigni` → `parseInt(wigni)+3` — see [[holybible.ge API]].

## Where it matters
- [[Search Panel]] / [[Bible Page]] — book selection & display.
- [[Projector Panel]] — re-fetching a passage per language.
- [[Verse Search]] — tagging results with `canonicalBookIndex`.

## Related
- [[holybible.ge API]] · [[Constants & Data Model]]
