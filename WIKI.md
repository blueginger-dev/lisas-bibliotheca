# Lisa's Bibliotheca — Wiki

> **Version:** 2.9 | Single-file browser app | No server or account required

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
- Auto-backup on every save

---

## Getting Started

1. Open `index.html` in any modern browser (Chrome, Firefox, Safari, Edge)
2. No build step, no server, no API keys needed
3. Your library saves automatically to browser localStorage

To serve via a local HTTP server:

```bash
python -m http.server 8000
# visit http://localhost:8000
```

**Requirements:** JavaScript enabled, ~5 MB localStorage free

---

## Book Management

### Adding a Book

Click **"+ Add Book"** to open the form.

| Field | Required | Notes |
|-------|----------|-------|
| Title | Yes | Auto-capitalises to proper case |
| Author | Yes | Auto-capitalises to proper case |
| Format | Yes | Physical, Electronic, or Audio |
| Status | Yes | "Read" or "Planning to Read" |
| Date Read | Yes | Month/year picker |
| Genre | Yes | Auto-capitalises; suggests previously used genres |
| Cover Image | No | Enter a URL or paste an image from clipboard |
| Synopsis | No | Up to 1,000 characters with live counter |

Click **Save Book** to add.

### Editing a Book

Click the **Edit** button on any book card to reopen the form pre-filled with that book's data. All fields can be changed.

### Deleting a Book

Click the **Delete** button on a card. A confirmation dialog appears before the book is permanently removed.

---

## Cover Images

Three ways to set a cover:

1. **URL** — paste or type a direct image link into the Cover Image field
2. **Clipboard paste** — click the dashed paste zone in the form and press **Ctrl+V** with an image copied; it is converted to a base64 data URL stored locally
3. **Auto-fill** — the lookup feature fetches a cover from the book APIs automatically (see below)

If no cover is set, a **colour-coded default tile** is generated using the first letter of the title.

> **Storage note:** Base64-encoded covers consume significantly more localStorage space than external URLs. Prefer URLs for large libraries.

---

## Auto-Fill Book Info

Click **"Auto-Fill Book Info"** after entering a title and author. The app cascades through sources in order, stopping at the first successful match:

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
1. Identifies your **top 3 genres** and **top 3 authors** from read books
2. Queries Google Books for titles that are:
   - English language only
   - Published within the last 5 years
   - Not already in your library
3. Returns up to **12 results** with cover, title, author, genre, and description

Click **"Add to Planning"** on any result to add it with "Planning to Read" status. Duplicate detection prevents adding a book twice.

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

Every save (add, edit, delete, import) writes an automatic backup to localStorage under a separate key (`bookTracker_lastBackup`). This protects against accidental data loss within the same browser session.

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

All data is stored in the browser's **localStorage**. There is no cloud sync or external database.

| Key | Contents |
|-----|----------|
| `bookTracker_books` | Array of all book objects |
| `bookTracker_lastBackup` | Object with timestamp and books array |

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

**localStorage limit:** ~5 MB per browser origin. Base64 cover images use more space than external URLs.

---

## Tech Stack

| Layer | Technology |
|-------|------------|
| Language | Vanilla JavaScript (ES6+) |
| Markup | HTML5 |
| Styling | CSS3 with custom properties |
| Storage | Browser `localStorage` |
| Packaging | Single `index.html` — no build step |
| HTTP | Native Fetch API |
| Image input | FileReader API (clipboard paste) |
| Dependencies | None |

---

## API Integrations

All APIs are public and require no keys.

### Open Library
- Endpoint: `https://openlibrary.org/search.json?title=…&author=…&limit=3`
- Covers: `https://covers.openlibrary.org/b/id/{id}-L.jpg`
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
| 2.9 | Reordered lookup cascade: Open Library first; removed strict Google Books matching |
| 2.8 | Clipboard paste support for cover images |
| 2.7 | Genre dropdown suggestions from previously used genres |
| 2.6 | English-language filter for recommendations |
| 2.5 | Rate-limit handling and relaxed Open Library matching |
| 2.4 | Bulk update mode |
| 2.3 | Multi-dimensional reporting system |
| 2.0 | Major release — full feature set |
| 1.0 | Initial release |
