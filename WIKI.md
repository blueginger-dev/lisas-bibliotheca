# Lisa's Bibliotheca — Wiki

> **Version:** 3.0 | Single-file browser app | No server or account required

---

## Table of Contents

1. [Overview](#overview)
2. [Getting Started](#getting-started)
3. [Book Management](#book-management)
4. [Cover Images](#cover-images)
5. [Auto-Fill Book Info](#auto-fill-book-info)
6. [Search & Filtering](#search--filtering)
7. [Statistics](#statistics)
8. [Reports](#reports)
9. [Recommendations](#recommendations)
10. [Bulk Update Mode](#bulk-update-mode)
11. [Import & Export](#import--export)
12. [Auto-Backup](#auto-backup)
13. [Synopsis Management](#synopsis-management)
14. [Display & Layout](#display--layout)
15. [Data Storage](#data-storage)
16. [Tech Stack](#tech-stack)
17. [API Integrations](#api-integrations)
18. [Changelog](#changelog)

---

## Overview

Lisa's Bibliotheca is a personal book tracking web app that runs entirely in the browser — no server, no sign-in, no dependencies. Open `index.html` and start tracking.

**Core capabilities:**
- Track books with rich metadata: title, author, format, genre, cover, synopsis, and reading status
- Auto-fill book details from Open Library, Google Books, and Internet Archive
- Search, filter, and sort your library in real time
- View reading statistics and streaks
- Generate multi-dimensional reports with bar charts and pivot tables
- Get personalised recommendations based on your reading history
- Bulk-mark planned books as read in one action
- Import and export your library as JSON

---

## Getting Started

1. Open `index.html` in any modern browser (Chrome, Firefox, Safari, Edge)
2. No build step, no server, no API keys needed
3. Your library saves automatically to the browser's IndexedDB storage

To serve via a local HTTP server:

```bash
python -m http.server 8000
# visit http://localhost:8000
```

**Requirements:** JavaScript enabled and a browser with IndexedDB (all modern browsers). Auto-fill and recommendations need an internet connection.

---

## Book Management

### Adding a Book

Click **"+ Add Book"** to open the form. Fields appear in this order:

| Field | Required | Notes |
|-------|----------|-------|
| Title | Yes | Auto-capitalises to proper case |
| Author | Yes | Auto-capitalises to proper case |
| *Auto-fill Book Info* | | Button directly under Title and Author (see [Auto-Fill](#auto-fill-book-info)) |
| Genre | Yes | Auto-capitalises; dropdown of previously used genres |
| Date Read | Yes | Month/year picker; defaults to the current month |
| Format | Yes | Physical, Electronic, or Audio |
| Status | Yes | "Read" (default) or "Planning to Read" |
| Cover Image | No | Thumbnail box beside a URL field (see [Cover Images](#cover-images)) |
| Synopsis | No | Up to 1,000 characters; counter shown beside the label |

Click **Save Book**, or press **Ctrl+Enter** (Cmd+Enter on Mac) from any field.

**Quickest way to add a book:** type the title and author, click **Auto-fill Book Info**, check the genre, cover and synopsis it fills in, then press Ctrl+Enter.

### Form layout

- **Save and Cancel are always visible.** The form's title bar and buttons stay fixed; only the fields scroll. This applies to every popup in the app.
- **Two columns on wider screens.** Title and Author share a row, as do Genre and Date Read. On screens narrower than 560px, every field gets its own row.
- **Compact synopsis box.** Two lines tall. Longer text scrolls inside the box, or drag the bottom-right corner to make it taller.

### Genre dropdown

Click or tab into the Genre field to see every genre already in your library. Typing narrows the list to genres containing what you've typed, anywhere in the name. If the field already holds a saved genre (after Auto-fill, or when editing), the full list still shows, so you can switch genres without clearing the field first.

Pick a genre with the mouse, or with the **up/down arrows** and **Enter**. **Escape** closes the list without closing the form. A genre that isn't in the list can be typed in as normal.

### Keyboard shortcuts

| Key | Action |
|-----|--------|
| Ctrl+Enter / Cmd+Enter | Save the book (from any field) |
| Enter (in Title, Author or Genre) | Apply auto-capitalisation; does not save |
| Up / Down, then Enter (in Genre) | Choose a genre from the dropdown |
| Escape (in Genre) | Close the genre dropdown |

### Editing a Book

Click the **Edit** button on any book card to reopen the form pre-filled with that book's data. All fields can be changed.

### Deleting a Book

Click the **Delete** button on a card. A confirmation dialog appears before the book is permanently removed.

---

## Cover Images

Three ways to set a cover:

1. **URL**: paste or type a direct image link into the Cover Image field
2. **Clipboard paste**: copy an image, then press **Ctrl+V** either in the URL field or after clicking the dashed thumbnail box beside it. The image is converted to a base64 data URL stored locally. Pasting text into the URL field works as normal.
3. **Auto-fill**: the lookup feature fetches a cover from the book APIs automatically (see below)

The cover shows as a book-shaped thumbnail to the left of the URL field. If the URL doesn't load an image, the box goes back to its "Paste image" prompt.

If no cover is set, a **colour-coded default tile** is generated using the first letter of the title.

> **Storage note:** Base64-encoded covers are much larger than external URLs. IndexedDB has plenty of room for a personal library, but pasted covers make exported backup files noticeably bigger.

---

## Auto-Fill Book Info

Click **"Auto-Fill Book Info"** after entering a title and author. The button sits directly under those two fields, above the Genre, Cover and Synopsis fields it fills in. The app cascades through sources in order, stopping at the first successful match:

| Priority | Source | Method |
|----------|--------|--------|
| 1 | Open Library | Field-based search by title + author |
| 2 | Google Books | Broad search with title validation |
| 3 | Internet Archive | Advanced text search |
| 4 | Google Books (title only) | Last resort |

Auto-fills **genre**, **cover image**, and **synopsis** (up to 1,000 chars). Rate-limit responses (HTTP 429) are caught automatically and the next source is tried.

No API keys required.

---

## Search & Filtering

### Search

Type in the search bar to filter by **title** or **author** in real time (300 ms debounce). Click **X** to clear.

### Filters

| Filter | Options |
|--------|---------|
| Format | All / Physical / Electronic / Audio |
| Genre | All + any genre present in your library |
| Status | All / Read / Planning to Read |

All active filters stack simultaneously.

### Sorting

| Option | Behaviour |
|--------|-----------|
| Newest First | By date read, descending (default) |
| Oldest First | By date read, ascending |
| By Title | Alphabetical A–Z |
| By Author | Alphabetical A–Z |

---

## Statistics

Four counters are shown at the top of the main view:

| Stat | Definition |
|------|------------|
| Total Books | All books in the library |
| This Month | Books with a read date in the current calendar month |
| This Year | Books with a read date in the current calendar year |
| Reading Streak | Consecutive months containing at least one read book |

---

## Reports

Open the **Reports** panel to analyse your library visually.

### Dimensions

Choose a **primary** and optional **secondary** dimension from:
- Format
- Genre
- Year
- Month

### Status Scope

Filter reports to: All Books, Read Only, or Planned Only.

### Single-Dimension Reports

Bar charts showing count and percentage for each value of the chosen dimension.

### Multi-Dimension Reports

A pivot table cross-tabulating two dimensions with row totals, column totals, and a grand total.

### Export

Click **Export** to download the current report as a JSON file with embedded metadata (timestamp, filters applied, dimensions, data).

---

## Recommendations

Click **"Get Recommendations"** to receive personalised suggestions based on your reading history.

**How it works:**
1. Looks only at books with status **Read**, and finds your **top 3 genres** (ignoring "Other") and **top 3 authors**
2. Queries **Open Library**:
   - For each top genre, the 20 newest works in the matching Open Library subject (e.g. "Science Fiction" becomes `science_fiction`)
   - For your **top 2 authors**, their 10 newest English-language books
3. Keeps titles that were first published within the **last 8 years** and aren't already in your library (matched by title)
4. Returns up to **12 results** with cover, title, author, genre and publication year. Author results are labelled "By Favourite Author" and have no description.

Click **"Add to Planning"** on any result to add it with "Planning to Read" status. The book is saved with format **Physical** and the **current month** as its date (the same defaults as the Add Book form), so edit it afterwards if either is wrong. A book with the same title and author can't be added twice.

If a genre name doesn't match an Open Library subject, that genre returns nothing. Broad genres (Fiction, Thriller, Mystery, Biography) work best.

---

## Bulk Update Mode

Use this to mark multiple planned books as read in one action:

1. Click **"Mark Planning as Read"** — the view filters to Planning to Read books and checkboxes appear
2. Select the books you finished
3. Pick a **single date** to apply to all selected books
4. Confirm — all selected books are updated at once

---

## Import & Export

### Export Backup

Click **Export** to download your entire library as a timestamped JSON file (e.g. `book-tracker-backup-20260322.json`).

### Import Backup

Click **Import** and select a previously exported JSON file.

| Mode | Behaviour |
|------|-----------|
| **Replace** | Overwrites the entire library with the imported data |
| **Merge** | Adds only new books; skips duplicates matched by title + author + date |

Imported files are validated before processing — invalid entries are filtered out.

---

## Auto-Backup

There is no automatic backup copy any more. Earlier versions saved a second copy of the library in localStorage (`bookTracker_lastBackup`) on every save. Version 3.0 moved storage to IndexedDB and removes that old copy during migration.

Use **Export** regularly to keep your own backup file. Clearing your browser's site data deletes the library, and there is no other copy.

---

## Synopsis Management

A utility can scan your library for books with truncated synopses (those cut at ~490–500 characters during a previous lookup) and attempt to fetch fuller versions from the book APIs.

---

## Display & Layout

- Books are **grouped by month** (e.g., "March 2026") with a book count per group
- Each card shows: cover, title, author, format badge, genre badge, date badge, and synopsis preview
- Long synopses have a **"Read more / Read less"** toggle (truncated to 150 characters by default)
- Empty states display helpful messages when no books exist or no filters match
- Layout is **responsive** — single column on mobile, multi-column on desktop

---

## Data Storage

All data is stored in the browser's **IndexedDB**. There is no cloud sync or external database. Data belongs to the browser and device it was saved on, so a different browser or computer starts with an empty library (use Export and Import to move it).

| Item | Value |
|------|-------|
| Database | `bookTrackerDB` (version 1) |
| Object store | `books`, keyed by each book's `id` |

Every save rewrites the whole `books` store in one transaction, so a failed save leaves the previous data intact.

### Migration from localStorage

Versions before 3.0 stored the library in localStorage under `bookTracker_books`, either as plain JSON or compressed with `lz-string`. The first time version 3.0 loads with an empty IndexedDB, it:

1. Reads `bookTracker_books` from localStorage, decompressing it if needed
2. Saves the books into IndexedDB
3. Only if that save succeeds, deletes `bookTracker_books` and `bookTracker_lastBackup` from localStorage

This runs once per browser. After that, localStorage is no longer used.

### Book object schema

```json
{
  "id": "string (timestamp + random suffix)",
  "title": "string",
  "author": "string",
  "format": "physical | electronic | audio",
  "dateRead": "YYYY-MM",
  "genre": "string",
  "coverUrl": "string (URL or base64 data URL)",
  "status": "read | planned",
  "synopsis": "string (max 1000 chars)",
  "addedTimestamp": 1700000000000
}
```

**Storage limit:** IndexedDB has no fixed 5 MB cap like localStorage. Browsers allow a large share of free disk space, which is far more than a personal library needs.

---

## Tech Stack

| Layer | Technology |
|-------|------------|
| Language | Vanilla JavaScript (ES6+) |
| Markup | HTML5 |
| Styling | CSS3 with custom properties |
| Storage | Browser IndexedDB |
| Packaging | Single `index.html`, no build step |
| HTTP | Native Fetch API |
| Image input | FileReader API (clipboard paste) |
| Dependencies | [`lz-string` 1.5.0](https://github.com/pieroxy/lz-string), loaded from cdnjs; only used to read compressed data during migration from localStorage |

---

## API Integrations

All APIs are public and require no keys.

### Open Library
- Auto-fill: `https://openlibrary.org/search.json?title=…&author=…&limit=3`
- Recommendations by genre: `https://openlibrary.org/subjects/{subject}.json?limit=20&sort=new`
- Recommendations by author: `https://openlibrary.org/search.json?author=…&sort=new&limit=10&language=eng`
- Covers: `https://covers.openlibrary.org/b/id/{id}-L.jpg` (auto-fill) and `-M.jpg` (recommendations)
- Extended descriptions fetched from `/works/{id}.json`

### Google Books
- Endpoint: `https://www.googleapis.com/books/v1/volumes?q=…&langRestrict=en&printType=books`
- Rate-limit handling: HTTP 429 is caught and the next API is tried

### Internet Archive
- Endpoint: `https://archive.org/advancedsearch.php?q=…&output=json&mediatype=texts`
- Covers: `https://archive.org/services/img/{identifier}`

---

## Changelog

| Version | Change |
|---------|--------|
| 3.0 | Fixed "Add to Planning" saving books that couldn't be edited or deleted, had no format and no month; existing affected books are repaired automatically on load. Recommendations panel now states the real 8-year window |
| 3.0 | Storage moved from localStorage to IndexedDB with one-time automatic migration; localStorage backup copy removed |
| 3.0 | Book form rework: Save/Cancel pinned in view, Auto-fill moved under Title/Author, two-column layout, compact cover thumbnail with paste into the URL field, smaller synopsis box, Ctrl+Enter to save, custom genre dropdown that shows all genres even when the field is filled |
| 2.9 | Reordered lookup cascade: Open Library first; removed strict Google Books matching |
| 2.8 | Clipboard paste support for cover images |
| 2.7 | Genre dropdown suggestions from previously used genres |
| 2.6 | English-language filter for recommendations |
| 2.5 | Rate-limit handling and relaxed Open Library matching |
| 2.4 | Bulk update mode |
| 2.3 | Multi-dimensional reporting system |
| 2.0 | Major release — full feature set |
| 1.0 | Initial release |
