# Adding a proof

Add a proof to the end of `belles-preuves.md`, using a unique number and an
availability date in `YYYY-MM-DD` format:

```markdown
### Proof 29 — Title

**Available from:** 2026-12-01

**Statement.** The problem statement.

**Proof.** The proof.
```

Place any notation and references before the statement. State any results from
the cited papers that are used without proof before `**Proof.**`, and put the
proof after that marker. Choose an availability date no earlier than the day
after publication, using Paris time. Do not change the numbers, dates, or
contents of proofs that have already been published: doing so could change
statements or solutions that have already been displayed.

Then run `git add belles-preuves.md`, `git commit`, and `git push`.
The proof will only be selected starting on its availability date.

Solutions are not displayed on the page on the same day as their statements,
but remain accessible in the Markdown file and this public repository's
history.

# CITI daily proofs

`citi.html` uses the same daily rotation as the home page, but reads
`CITI-belles-preuves.md`. Add new entries to that file using the same numbered
format, including a `**Why this is a beautiful proof.**` section after the
proof. Set the availability date no earlier than the day after publication.
On the collection's first day, there is no previous proof to reveal.

The full proofs remain accessible in the Markdown file and repository history
even before they appear on the page.

# The Daily Board

`tableau.html` displays an announcement from `contenuTableau.md` each day.
Only the text under `## Annonce` is displayed that day; the `### Statement`
and `### Answer` sections appear with it the following day. The two initial
entries are examples: replace them with your own announcements before launch.

Append each new announcement to the end of the file:

```markdown
## Annonce — Titre

**Available from:** 2026-12-10

The announcement.

### Statement

A detail.

### Answer

Another detail.
```

Give each new announcement an availability date in `YYYY-MM-DD` format, no
earlier than the day after publication (Paris time). Keep the existing entries
in the same order and do not change their dates or contents after publication;
otherwise a past selection or its text could change. The selection is shared
by all visitors and changes at midnight in Paris. When only one announcement
is available, its details are not shown alongside that same announcement;
add another announcement to enable the next-day reveal.

The complete Markdown file and repository history are public: the delayed
display is not a way to keep the details secret.
