# How Fast Track works

This guide explains, in plain language, what Fast Track does at each stage: from the moment you open it, through building a course from your files, to studying, answering questions, handing in proofs and getting them graded. It describes *what* happens and *why*, not how the code does it. You don't need any programming knowledge to read it.

(For the precise requirements, see `Docs/Fast_Track_PRD.md`. This guide describes version 2.0.5, which is 2.0.6 on claude.ai.)

---

## 1. What Fast Track is, in one paragraph

Fast Track turns your own course material (a textbook PDF, lecture notes, problem sets, past exams, or a whole course zip such as MIT OpenCourseWare) into a **revision course**, called a **track**. A track is split into **sections**. Each section is a quick sequence of **cards**: short explanations, worked examples, and **checks** (quick questions with instant feedback). Among the checks are the **practice problems**: proofs, mostly exercises from your own material, which you can type or write on paper and have graded. Behind the scenes, Fast Track uses **Claude** (an AI made by Anthropic) for the jobs that need understanding: reading your material, writing the course, grading your written work and answering your questions. Everything else, such as checking most answers, keeping score and remembering your progress, happens on your own computer, for free.

---

## 2. The big picture: four pieces working together

Think of Fast Track as a small study app that lives in a single file.

| Piece | What it is | What it does |
|---|---|---|
| **The page** (`fast_track.html`) | The program itself. You open it in a web browser like any web page | Shows everything you see, checks most of your answers itself, keeps score, decides what to show next |
| **Claude** (the AI) | A service on the internet that the page talks to | Plans and writes the course, grades written work, answers your questions |
| **Your browser's storage** | A private storage area that every browser keeps for each web page | Remembers your tracks, your progress, your answers and grades, and the course files you added |
| **Your material** | The files you give it | The source everything is written from: definitions, theorems, exercises and page numbers come from your books |

**A useful way to picture it:** the page is the study app; Claude is a tutor the app phones when it needs one; your browser's storage is the app's notebook.

**What Fast Track never does:** it never sends your progress, notes or files anywhere except to Claude when a task needs them. It never shares anything between users: each person's tracks live only in their own browser.

---

## 3. The files next to the program

| File or folder | Why it's there |
|---|---|
| `fast_track.html` | The program |
| `fast_track.key.js` | Your Claude API key (the "password" that lets the page use Claude on your account). The page reads it from this separate file, so the program file itself can be shared safely without it. **Never share this file** |
| `fast_track_check.mp3`, `fast_track_graded.mp3` | The two sounds: one for a right answer, one when graded work earns points |
| `standard_tracks/` | Ready-made tracks (such as Math 111A) that you can start without generating anything. The same folder, put on GitHub, becomes the shared library of §16 |

The page also downloads two helpers from the internet when it needs them: one that draws mathematics nicely (KaTeX) and one that reads PDFs. Without an internet connection, maths shows as raw LaTeX code, and Claude can't be reached.

---

## 4. Three ways to reach Claude

Fast Track needs Claude for the "thinking" jobs. There are three ways to connect:

1. **With an API key (the local version).** The page talks to Claude directly, using your key. You pay Anthropic per use (see §19 for typical costs). This is the fastest and most capable mode: sections are written in the background while you study.
2. **Chat mode (the local version, no API key).** For people with a Claude or ChatGPT subscription but no API key. Whenever the page needs the AI, it shows you a ready-made message to copy into your own chat. You paste the reply back, and the page reads it as if it had come straight from Claude. If a reply stops partway, tell the chat “continue”, then paste the rest right after the last character of the first part, on the same line (not underneath), so the two parts join exactly. It's slower, because you do the copying, but it costs nothing beyond your subscription.
3. **The claude.ai version.** A copy of Fast Track published as a claude.ai "artifact": a web page that runs inside claude.ai. Every request runs on **your Claude plan**, with no key and no copying. claude.ai lets only the artifact's owner turn on its connection to Claude, so for anyone else the local version is the way to build and grade. The other differences are in §17.

---

## 5. Opening the page

**To open the local version,** double-click `fast_track.html` in the folder where it lives (in File Explorer). It opens in your default browser. To use a particular browser, drag the file onto a Chrome or Edge window, or paste its address (it starts with `file:///`) into the address bar. Open the same file in the same browser each time, so your tracks are there (see the note at the end of this section).

When you open `fast_track.html`:

1. **It loads itself** and looks for your API key in `fast_track.key.js`. If there's no key, it can ask you for one or offer chat mode.
2. **It opens its notebook**, the browser storage, and reloads every track you've built, with your exact progress.
3. **It shows the home page** (the **Home** tab; **Study** is the track you have open). Once you have tracks:
   - **Your tracks** come first, to continue where you left off (the page reopens at the same card you were on), each with **Study**, **Edit**, **Share** (§16), **Transfer** and **Delete**;
   - then **a new track** box, where you add files and describe your exam;
   - then the **Library**: ready-made courses you can start instantly, and those shared on GitHub (§16).

   With no tracks yet, the new-track box comes first. At the top right, the open track's tools (**Edit**, **Ask**) stand a little apart from the page's own (**LaTeX**, **Settings**, **API Key**).
4. The page is set in **Computer Modern** (CMU Serif Roman), the typeface of LaTeX books, carried inside the file so every browser shows it. Bold is kept for box titles (*Definition 2.15*, *Theorem 2.22*) and italic for *Proof.* and for emphasis in what Claude writes; the rest of the page is upright. What you type for a short answer, and your answers as handed in, are set in **CMU Typewriter**, the monospaced Computer Modern of LaTeX's `\texttt`. Brackets written with `\left` and `\right` sit right against what they enclose, as in print: `$f\left(x\right)$` shows as f(x), without the extra space TeX would put around them (the reference sheet's `.tex` does the same, through the `mleftright` package).
5. **Settings** (top right) holds the sound effects, the text size, **Speed** (claude.ai version only, §17), **how sections are written** (proofs, examples, hints, mock exercises: §7), your own instructions for every new track, and the address of the GitHub library.

> **Important:** the notebook belongs to the page *at that location*. If you move or rename `fast_track.html`, or open it in a different browser, it starts empty, though your tracks are still safe in the old place. Use **Back Up** and **Restore…**, or **Transfer** for one track, to move them (§18).

---

## 6. Building a new track, step by step

### Step 1: You give it material and a goal
- **Add files**: PDFs, notes in text, LaTeX or Markdown, or a **zip** of a whole course. A zip is opened, and the PDFs and text files inside are added. A course zip from **MIT OpenCourseWare** is recognised: only the course's own documents come in (its pages, lecture notes, slides, readings, problem sets and exams, with their solutions), each under its title; videos, captions, transcripts, data files and the website itself are left out, and a note says what was added.
- **Describe the exam** (optional but useful): "Midterm 2, chapters 4–6, no proofs of theorems from section 5.3". The plan will follow it.
- **Choose the options** for this track (the counts are ranges, "from … to …"; an empty "to" box means unlimited):
  - **Sections per track**: up to 10 by default, not counting the mock final.
  - **Checks per section**: 5 to 7 by default, of the kinds you tick: Multiple Choice, True/False, Short Answer: Calculation and Short Answer: Proof (all four on by default). **The proofs are the practice problems**: mostly your material's own exercises, with the source cited and hints (§7).
  - **Difficulty**: *easy* (definitions and simple consequences), *standard* (an undergraduate final exam) or *hard* (graduate or PhD qualifying exam level).
  - **Extras**: a **mock final** (on by default, §7), **illustrations** (on by default, §7) and a **reference sheet** (on; leave it off if your exam allows no sheet).
  - **Mock final** (shown while the mock final is ticked): exactly how many questions of each kind it has, 4 multiple choice, 4 true/false, 3 calculation and 3 proof by default (0 to 20 each; kinds unticked above are left out).
  - Fewer sections and checks (proofs, the longest, most of all), and extras left off, all save tokens. Everything here can be changed later under **Edit**, for the sections written from then on.
- **Check Size** (with an API key): the page measures your files and estimates the price before anything is spent.
- **Your own instructions** (optional, in Settings, empty by default) are added to every request that plans or writes a track, for example "more worked examples" or "I am a physics major: skip measure theory".

### Step 2: The page prepares your files
- **It inspects every PDF.** It counts the pages and checks whether the PDF has real text or is a **scan** (pictures of pages, with no text inside).
- **Everything is turned into compact LaTeX, with its page numbers.** Claude works with text in the end anyway, so every PDF with a text layer is converted here, in your browser, with no request: lines are joined into paragraphs (a word broken by a hyphen is rejoined), the running heads and feet and the page numbers are dropped, headings are marked `\section*{…}`, and small raised or lowered characters are written as powers and indices (`x^2`, `v_m`, `e^{-it}`). Each page starts with a marker `[page N]` giving its page number in the original PDF, and Claude cites pages by those numbers. Web pages keep only their main text. The original PDFs are kept, so whenever a picture, a table or the original wording is needed, the page can show that exact PDF page. Scans have no text to convert, so they are sent as page images.
- **What it saves** (measured with `Docs/build scripts/measure_course.js`): for a textbook made with LaTeX, little, since its text is already clean (Axler's *Linear Algebra Done Right*, 404 pages: 257,000 → 250,500 tokens, 3% fewer); for an MIT OpenCourseWare course, almost everything (18.642, Fall 2024: 9.8 million tokens in 217 files, far more than Claude can read, → 281,000 tokens in 42 files, 97% fewer). **LaTeX** at the top shows what Claude reads for the track, file by file, and downloads it as one `.tex` file. In chat mode, attach that `.tex` to your chat instead of the PDFs: a chat reads a PDF page by page, pictures included, which costs much more.
- **It makes sure everything fits.** Claude can only read so much at once: there are limits on the total amount of text, on the number of PDF pages, and on file size. Text is much smaller than PDF pages, so most material fits.
- **Books of any size.** If even the text is too big, the page switches to **section by section** reading. Claude first gets an *outline* of the book (the first pages in full, then the first lines of every page) to make the plan, and later each section is written from just its own pages. You can also choose this mode yourself.

### Step 3: Claude makes the plan
- Claude reads the material (or its outline) and divides it **by its content**: it follows the material's own structure (chapters, sections, topics) and the logical order of the ideas, so each section is one coherent topic. It is told never to divide by file, by page count or by length (such as "one section per file" or "equal numbers of pages"): one topic may draw on several files, and one file may hold several topics. A track has **5–12 sections** in study order, each about 20–40 minutes of fast study.
- For each section it writes a title, a one-line summary, where it comes from in the material (e.g. "§3.2, pp. 89–97"), the exact PDF pages, and the key ideas.
- **Titles are short plain words.** A formula in the track's title or a section title is written in LaTeX between `$…$`, like all the other maths, for example `$p$-groups` or `Simple groups: $A_n$`. Displayed formulas (`$$…$$`) and bold or italics are never used in titles.
- If you described the exam, the plan covers exactly that.

### Step 4: The track is saved
The page stores the plan, your options and a copy of your course files in its notebook. The original PDFs are kept too, so figures from your book can be shown later. Then it opens the track, and you can start studying straight away.

---

## 7. Writing the sections (happens while you study)

Only the plan is made before you start. Sections are then **written in the background**, the one you're on first.

### What Claude is asked to write for each section
- **Teaching cards**, written for revision, not a first course:
  - **Concepts**: one idea each, short and exact. Every **definition, theorem, lemma, proposition or corollary** the card states sits in **its own box**, in the style of your olympiad book: definitions in a green rounded box, results in a blue rounded box, each titled with its number and name ("Theorem 5.11 (linearly independent eigenvectors)"). Under a result's box is a **fold**, closed until you click it, holding what **Settings → Proofs in result boxes** asks for: its **complete proof** (the default; the book's own where it has one, set as *Proof.* … □), its **proof idea** only (the fold says *Proof idea*), or nothing. A definition gets a fold of **2–3 easy examples** only if **Examples in definition boxes** is on (off by default). A box with nothing to fold has no fold. The text around the boxes gives the intuition and the classic trap.
  - **Worked examples**, from your material where possible.
  - **Mock exercises** (local version, off by default; **Settings → Mock exercises in sections**): a typical exam exercise solved one step at a time, each step with *why* that's the move, then a missing-step check.
- **Checks**: as many as you chose (5–7 by default) of the kinds you switched on, each placed right after the card it tests, each **written together with its complete answer key**.
  - **Calculation questions are only written where the material really has calculations** (a definite number, expression or set as the answer). A proof-based course such as logic, set theory or much of abstract algebra may get none, even with calculations switched on. Claude is told never to invent one just to fill a quota; it uses the other kinds instead.
- **Proofs are the practice problems**: Claude takes them from your material's own exercises, problem sets or past exams where it has fitting ones, copied exactly with the source cited (e.g. *Exercise 2A.11, p. 41*, shown on the card), basing the model proof on the book's solution where there is one; only otherwise does it write exam-style ones. Each comes with a model proof, its idea, its key steps, a rubric, and as many hints as **Settings → Hints per proof** allows (up to 3 by default; none means no Hint button). A track that came with more hints than that keeps them: the extra ones are hidden, and come back if you allow more. You answer on its card, typed or photographed from paper, as the full proof or just its idea (§9).
- **Reference-sheet lines** for the cards worth copying onto an exam sheet (if the sheet is on).

### Ground rules Claude follows
- **Self-contained:** whenever something from the book is used ("by Theorem 5.11"), it is quoted in full right there, so you never need the book open.
- **Faithful to your material:** its definitions, numbering and examples.
- **Your standard notation first:** mathematics is written in the notation of your UCSB LaTeX style (sized brackets everywhere, `\left(x\right)`; displays as `$$…\,.$$`; `\varepsilon`, `\phi`, `\ord`, `\left[G:H\right]`, `a\equiv b\pmod{n}`, bold **Forward:**/**Backward:** labels in proofs, and so on). Only where it says nothing does the textbook's notation apply.
- **Maths in LaTeX**, which the page typesets, **titles included**. A track or section name with a formula, such as `Simple groups: $A_n$`, shows the formula typeset everywhere the name appears: the header at the top, the sidebar, the section's first page and the line above each card, the home page's lists (your tracks, standard tracks, the GitHub library), the edit page, pop-ups such as *Reorganize* and *Rewrite*, messages, and the reference sheet. Where a page can't show typeset maths, it shows a readable text version instead: the tooltip of a progress circle says "Simple groups: Aₙ", and so does the title of the pop-out sheet's browser tab. Downloaded file names keep only the words and letters (`linear-maps-on-r-n-reference-sheet.tex`).
- **The maths helper (KaTeX) is downloaded** the first time the page shows maths, from cdnjs.cloudflare.com, or, if that site is blocked or down, from cdn.jsdelivr.net or unpkg.com. If none of the three can be reached, the formulas stay as their LaTeX source (`$\mathbb{F}[x]$`) and a yellow bar at the top says so and what to check (§20).

### The page checks what comes back
Before a section is saved, the page inspects every piece: a question with a missing answer, a broken choice, or a calculation whose answer can't be read is thrown away. The rest is kept as it came. A section with fewer checks than asked for is **not** sent back to be rewritten: that would take a second request for the whole section, with the whole book. If a section is too thin for you, **Rewrite** it, or ask Claude to change one card (§15). A reply with no section in it at all says so; press **Try Again**.

### Why this is cheap: the "book on the desk"
Every request to Claude starts with the same instructions and the same course files. Claude's service can **remember that beginning for a few minutes** (called *prompt caching*), so after the first section, the book doesn't have to be read in full again; it is "still open on the desk". Once that's warm, three sections are written at a time. In chat mode, sections are written one at a time, and only the one you're looking at.

### Illustrations (a second pass)
Right after a section's text is ready, a separate request adds **figures** to the cards (if **illustrations** is ticked for the track, as it is by default; with an API key in the local version):
- **pictures from your own book**, shown straight from the right PDF page;
- **live graphs**, some with sliders you can drag, drawn by the page from simple formulas (nothing generated is ever run as a program);
- **small diagrams**, such as maps between sets or subgroup lattices. They are cleaned of anything unsafe before display.

Figures never delay the text and never change the cards. A section without figures (for example one written in chat mode) can get them later with **Add Illustrations**.

### The mock final (on by default)
With **mock final** ticked, the track ends with one more section: a **cumulative exam** on the whole track, with **exactly the number of each kind of question you set** (under the mock final on the home page or in **Edit**; 4 multiple choice, 4 true/false, 3 calculation and 3 proof by default), **in this order: multiple choice, true/false, calculation, proof**. Fast Track puts them in that order itself and keeps no more than you asked for; if Claude writes fewer, the rest are left out rather than asked for again (a second request would cost about as much as the first). Calculation questions are written only if the course has genuine calculations. Every question is **new**, written for the mock final in the style of your exam: nothing is copied from your material's exercises, and the request lists the proofs your sections already use so none of them comes back. It opens with a short card (work without notes, timing yourself), then the questions; they are answered and checked like any others. It costs about as much as one section. Untick it (on the home page, or under **Edit**, which removes it, asking first if it is written) to leave it out; numbers changed later apply when it is next written.

---

## 8. Studying a section: the run-through

When you open a section, you see its summary and what it covers. **Start** begins the **run-through**: a fixed sequence of cards.

- **A section holds only its own cards**, in its own order. Questions you skipped or missed elsewhere are never inserted into it, or into any later section: they wait in your review pile (§10) and nowhere else.
- Each card has a label at the top: *Concept*, *Worked example*, *Mock exercise*, or the kind of check: **Multiple Choice**, **True/False**, **Short Answer: Calculation**, **Short Answer: Proof**.
- **Every card keeps its place**, and nothing is ever added: *Skip* moves on without moving the card (§10).
- **A row of circles** above the card shows every card in the section, in order (§12); click one to jump to that card.
- **Mark** (the ⚑ button at the card's upper right) marks a card to find it again; its circle turns gold.
- Cards fill the whole width of the screen.
- The keyboard can drive everything: **Enter** = next, **1–5** = choose an answer, **T/F** = true or false, **S** = show the answer, **←** = back.

---

## 9. Answering checks

### Why checking is instant and free
Every check was written **together with its answer key**, so the page already knows the right answer. The key is **hidden** until you answer, check it yourself, or ask to be shown. Then the page compares your answer itself, with no request to Claude and no cost.

| Kind | What you do | What happens |
|---|---|---|
| **Multiple Choice** | Pick one of 3–5 choices (shuffled each time) | Right or wrong at once, why the right answer is right, and why the answer you chose is tempting |
| **True/False** | Answer T or F | Right or wrong at once, with the short proof (if true) or the counterexample (if false), and the trap |
| **Short Answer: Calculation** | Type the final answer (`3/4`, `sqrt(2)/2`, `2x+1`, or a list like `1, -2, 3`), optionally with your working. A calculation taken from your material's exercises shows where it comes from, with **Hints** if it has them | The page reads your answer as a formula and compares it with the key, testing it at several values. A correctly rounded decimal counts. If it can't read what you typed, it **never marks you wrong**: it shows the key and you judge. You can also ask Claude to grade your working |
| **Short Answer: Proof** (the practice problems) | Read where it comes from (e.g. *Exercise 2A.11, p. 41*); open **Hints** one at a time if you're stuck. Choose **the proof idea** (the default) or **a full proof**. Then type it (LaTeX or text, with a live preview of the maths) or upload a PDF or photos | Two options: **Check Myself** (free) shows the model proof idea, its key steps and the full proof, and you tick what your answer achieved; or **Grade with Claude** (one small request, §11) |

On any check you can also press **Skip** (do it later: the card keeps its place and the question waits in your review pile) or **Answer** (no idea: the key is shown, and the question goes to the review pile).

### Every submission is kept, exactly as you handed it in
- **Each answer is a submission**: a multiple-choice or true/false pick, a typed answer (word for word, with its final answer), or the photos or PDF you uploaded. Nothing is rewritten: the text is shown exactly as you typed it, with a typeset version underneath, and the pages exactly as you uploaded them (click one to open it full size; a PDF opens in the page viewer).
- **After a submission the answer box is empty again**, ready for another try. **Answer Again** (after a multiple-choice, true/false or short answer) lets you resubmit any question, even after it has been graded.
- **Under the card** is the list **Your submissions**, **newest first**. Each one is folded into a line (its number, date and result); click it to open it. Right after you submit, the newest is open; when you come back to the card later, the box is empty and all of them are folded.
- **Deleting:** every submission has a **Delete** button. A pop-up asks you to confirm, because deleting is permanent: the submission and its files are removed from this browser, with no backup. Scores are worked out again from what is left, and when a question has no submissions left it is **unanswered** again (its circle goes hollow, and it leaves the review pile).
- A self-check whose score you didn't record stays in the list as *not scored yet*, with its rubric, so you can score it later.

---

## 10. The review pile: how missed questions come back

- A question you get **wrong**, **Skip**, or ask to be shown (**Answer**) goes into your **review pile**.
- **The review pile is the only place they come back.** They are never added to the current section or to later ones. Open the pile any time from the sidebar (*Review pile*).
- A question **leaves the pile** when you answer it right, or when you delete all its submissions.
- **Skip** adds nothing and moves nothing: the card stays exactly where it is, its circle stays hollow, and the run-through moves on. Circles show at a glance which cards you haven't done.

---

## 11. How grading works

### What is sent to Claude
Only what's needed: the question, your answer (typed text, photos or PDF), and the grading instructions. **Your course files are not sent**, which keeps grading to a few cents a page.

### Calculations and other non-proof answers
These are graded like a fair exam grader would, against the answer key and its rubric: points for correct steps even if the final answer is wrong, and any valid method accepted.

### Proofs: the rules
These rules apply to every Short Answer: Proof:

1. **No model answer to compare with.** Claude is deliberately given **no reference proof**. It judges *your* argument on its own terms and never takes points off because you used a different method from the book's or its own. Any correct method earns full marks.
2. **X− ("full marks, minus").** If your proof has the right idea and structure and is generally complete, the grade starts from full marks and loses points only for gaps and small errors. Each deduction is named, with its points.
3. **0+ ("zero, plus").** If your proof is generally wrong (the idea doesn't work, it's circular, it proves something else, or the main step is missing), the grade starts from zero and gains points for each piece of real progress. Each is named, with its points.
4. **Part by part.** If the question has several parts (two sub-questions, both directions of an "if and only if", several cases, existence and uniqueness, …), the points are split among the parts, and each part is graded separately as X− or 0+.
5. **Proof ideas** are graded by the same rules, at the level of the idea: X− if the key idea and main steps are right and would work, 0+ if not.

### What you get back
- your **score**;
- whether it was graded **X−** or **0+**, with each part's grade;
- the **deductions** or the **credit** given;
- **one thing to fix** next time;
- **your answer as you handed it in** (the typed text word for word, or your photos or PDF) **side by side with what Claude read** in it, so you can spot a misreading at a glance. Both stay with the submission (§9).

A chime plays when graded work earns points.

---

## 12. Keeping track of your progress

- **Progress circles:** one circle per card, in order.
  - A **hollow** circle is a card not done yet; a **solid** one is done. A teaching card (concept, example, mock exercise) fills when you press **Got It** or **Next** on it, and **Mark Unread** empties it again. A question fills only while it has at least one submission that you haven't deleted.
  - A **marked** card (⚑ **Mark**, upper right of the card) is **gold**, hollow or solid; unmarking turns it back to black.
  - The circle of the card you're on has a ring. **Click any circle** to go to that card.
- The **sidebar** lists the sections with their state (before you start: how many checks; then how many you got right first time), shows **each section's circles** under its name, in order (click one to jump there), and your **review pile**.
- The **exam-readiness meter** shows the share of checks you've mastered across the whole track.
- Everything is saved after every action, so you can close the page at any moment.

---

## 13. The reference sheet

Many exams allow a two-sided sheet of notes. Fast Track builds yours as you study:

- Cards worth copying carry a **"for your reference sheet"** line: the shortest exact version of a theorem, formula or method (at most about 40 words), with a priority: *must have*, *useful*, or *if there's room*. You can leave any line off.
- The **Reference sheet** page collects your lines by section and lays them out on **two sides at real paper size**, formatted like **your LaTeX template**: A4, 1 cm margins, two columns 0.6 cm apart, each section a small bold heading, each line a bullet starting with its label in bold ("**Lagrange:** …"). You can still change the paper (A4 or US Letter), the columns, the text size and which priorities to include, highlight keywords, and add a contents strip; it shows whether everything fits.
- **Download .tex** saves the sheet as a LaTeX file in your template (same document class, packages, section and list formats; Fast Track adds only `amsmath`, `amssymb` and the operator names the lines use, such as `\ord` and `\lcm`). A section title with a formula keeps it as maths in its heading, e.g. `\section*{17. Simple groups: $A_n$, …}`.
- **Compile PDF** has that file compiled by real LaTeX (pdfLaTeX at TeXLive.net, a free public LaTeX service) and opens the PDF in a new tab, ready to save. Only the .tex is sent. If nothing opens (a pop-up blocker, or no internet), compile the .tex yourself, for example at overleaf.com.
- **Print / Save PDF** prints the preview, or saves it as a PDF from the print dialog.
- It can open in **its own window**, to keep beside you while you solve problems. The window updates live as you study.
- Takeaways from your questions (§14) can be added too.

---

## 14. Asking questions and keeping notes

- Press **Ask** (at the top, under any card, or `/`) to ask about the card on screen or anything in the course.
- Claude answers with your material at hand, quoting any result it uses in full, and ends with a one-line **takeaway**.
- Every question is saved with its answer, takeaway, section and card. **Your questions** lists them, searchable. From there you can jump back to the card, put the takeaway on your reference sheet, or download all your notes as one document.

---

## 15. Changing a track without starting over

Fast Track avoids paying twice for anything.

**Free edits (no request to Claude)**
- Rename the track, edit the exam note, rename, reorder or delete sections, and correct page ranges.
  - **A formula in a name** goes in LaTeX between `$…$`, for example `$p$-groups` or `Eigenvalues of $T$`. As you type, a preview under the box shows the name typeset; once you leave the box, the new name is saved and shown typeset everywhere.
- **Edit** (under any card): change any card by hand (the question, the choices, the answer, the explanations, the proof idea, the sheet line, and a concept's boxes: their kind, number, name, statement and proof or examples; **Add Box** adds one).

**Small, targeted requests**
- **Ask Claude to change one card** ("make it harder", "quote the theorem in full").
- **Illustrate** a section.
- **Add a section** on a topic.
- **Add files** (for example a past exam).
- **Rewrite** one section. This is the only edit that resets progress, and only in that section.
- **Formulas written as plain text** ("over C and R", "x⁴+4", "A_n"), for example by a chat that didn't follow the rules: add the `$…$` yourself under **Edit**, for example `over $\mathbb{C}$ and $\mathbb{R}$`; the preview under the box shows it typeset.
- **The track's options** (sections, checks and their kinds, difficulty, extras) are under **Edit** too. A kind of check you untick is hidden at once; everything else applies to the sections written from then on; ticking or unticking the mock final adds or removes it.

**Reorganize with a prompt**
Tell Claude how to rearrange the track in your own words, optionally with screenshots: "merge sections 3 and 4", "computations first, proofs at the end". Claude rearranges the existing cards rather than writing them again. You see the proposal before anything changes, and your answers and grades move with their cards.

---

## 16. Standard tracks: ready-made courses

A **standard track** is a finished track without anyone's progress, built once and reused, so nobody pays to generate the same course twice.

- **Starting one** (from the home page) copies it into your tracks with fresh progress. No request is made and nothing is generated.
- **Making one:**
  - **From a finished track:** press **Share** on it (below). Fast Track saves it without your progress, notes, answers or course files.
  - **By hand from a textbook**, as was done for **UCSB Math 111A: Group Theory** (Dummit & Foote, chapters 1–6). It has 21 sections and 199 checks. 63 of the checks are exercises from the book, each with its source and hints: 52 proofs and 11 calculations.
- **Before a hand-written track is installed**, a checking script confirms that the page accepts every piece unchanged, that every formula displays correctly, and that the notation follows your style.

### The Library on GitHub: sharing and downloading
The shared library is a public GitHub repository, **github.com/Isak-Taun/fast-track-library**, which anyone can download from and anyone can share to. Its owner checks each shared track before it is listed. On GitHub, a first-time contributor's check waits until the owner presses *Approve and run*.
- **Downloading:** the home page lists the library under **Library → Shared on GitHub**, each track with **Download**, which copies it into your tracks with fresh progress. **Refresh** reads the list again. (Local version only: claude.ai pages can't read other sites.)
- **Sharing: press Share** on one of your tracks. Fill in the school, course, term, instructor and what it covers (remembered for next time), tick that **it is yours to share**, and press **Share to Library**:
  - **Local version with a GitHub token** (Settings → GitHub token: a classic token with the *public_repo* permission; the link there makes one): that is all. Fast Track makes your own copy of the library on GitHub (a fork) the first time, puts the track on a new branch of it, and opens a **pull request**, a request to add it to the library. It shows the pull request's link.
  - **Without a token, or on claude.ai:** Fast Track saves the file and links the library's **upload page** on GitHub. Drop the file there, press *Propose changes*, then *Create pull request* (GitHub makes the fork for you).
  - **Save File** only saves it, e.g. to send to a friend, who drops it on Fast Track's home page (or opens it with **Restore…**): it joins their tracks with fresh progress, checked as strictly as a download from the library.
- **Sharing a track file you already have** (one made by hand, or sent to you by someone who can't share it themselves): the Share window links the library's **upload page** on GitHub directly. Open it, drop the `.json` file there and press *Propose changes*; someone who can edit the library sees *Commit changes* instead. The Share window opens from any of your tracks; what you fill in there doesn't matter for an upload.
- **What is shared:** the sections as written, the plan and the track's options. Never your progress, notes, answers, course files or token.
- **What happens next:** a check runs on GitHub (only a track file may be added, and it must be a sound track with no code in it); the owner reads it and accepts it (merges the pull request) or asks for changes; the library's list is then rebuilt by itself and the track appears in everyone's Library.
- **Share only what is yours to share:** a track quotes its course material, and textbook passages and exercises may be copyrighted.
- **Safety:** a downloaded track is read as data and never run as a program, and everything in it is checked as strictly as a reply from Claude (broken cards dropped, diagrams cleaned of anything unsafe). Your token stays in this browser on its own (not in tracks, backups or transfer files) and goes only to GitHub, only when you share.
- **Another library** can be set in Settings (owner/repository).

---

## 17. The claude.ai version: what's different

- **Requests run on the viewer's own Claude plan.** There is no key and no copying.
- **Permission:**
  - The first time, claude.ai asks you to **allow** the page to use Claude.
  - If that permission is off, a yellow **Allow Claude** bar explains how to turn it on.
  - **Only the artifact's owner can turn it on.** Other people who open the public link can study tracks moved there with **Transfer** (§18), but can't build, grade or ask; they need the local version. Some work or school accounts don't allow it at all.
- **Connecting** can take a little while. The page waits up to two minutes, showing its progress.
- **When Claude won't connect at all**, the home page says so straight away, under its heading:
  - **"This is Fast Track's bare page…"** means the page was opened on its own web address, filling the whole tab (for example with "open in a new tab"), outside claude.ai's artifact viewer. claude.ai never connects Claude to a page opened that way, whatever the account. The note has a link back to Fast Track on claude.ai; use that.
  - **"claude.ai hasn't connected this page to Claude"** means claude.ai's viewer didn't hand the page its connection. Reload; check that you're signed in, in a normal (not private) window, with ad or privacy blockers paused for claude.ai.
  - **A free Claude account should not cause either message**, by claude.ai's own rules for this feature: claude.ai connects the page first and checks the account only when a request is made. A free plan may get a smaller Claude model and hit its usage limit sooner; then the message says "usage limit" or "isn't available to this account" instead.
- **Course PDFs are read as text**, as in the local version; scanned books need the local version.
- **Sharing to the library works through GitHub's upload page** (§16): claude.ai pages can't reach GitHub's API. Downloading from the library is local-version only, but the claude.ai page comes with the library's tracks as they were when it was last published, listed under **Library**.
- **No GitHub downloads, Compile PDF or Print.** claude.ai doesn't let its pages download from other sites, send files to them, or print, so these three work only in the local version. **Download .tex** works; compile the file at overleaf.com.
- **Mock exercises are off** for now.
- **Maths is drawn by the browser** (as MathML), since claude.ai can't load KaTeX's fonts. Chrome and Edge can't draw MathML's styled letters, so the claude.ai version swaps in the matching Unicode letters itself: `$\mathbb{F}[x]$` shows as 𝔽[x], `$\mathbf{v}$` as 𝐯, `$\mathcal{L}(V)$` as ℒ(V), `$\mathfrak{g}$` as 𝔤. Operator names are spaced as in print: `\dim V`, `\operatorname{null} T`.
- **One request per section, as in the local version, continued if claude.ai cuts it off.** claude.ai caps how long one reply can be (in length, and about five minutes including Claude's thinking), and a page can't raise that cap. When a reply is cut off, the page sends back what came and asks Claude to go on from where it stopped (at most twice), then joins the pieces. If Claude spends the whole five minutes thinking and writes nothing, the page asks once more with less thinking, which leaves the time for writing (not on *faster*, which already thinks little). So a section costs one request when it fits, and two or three when it doesn't (§19).
- **LaTeX** (the course files Claude reads, §6) works the same, and its `.tex` is saved through claude.ai's download feature.
- **Backups** are saved through claude.ai's download feature.
- **When your plan's usage limit is reached**, claude.ai pauses Claude for the page for a few hours. The page can't switch to an API key itself, because claude.ai blocks its requests to other sites, Anthropic's API included. So the first time the limit stops a request, it asks whether you also have the local version. If you do, **Move This Track** saves the track to a file to continue there with your API key (see *Moving a track* in §18). It remembers your answer, and every limit message has a **Continue in the Local Version** button.
- **Each viewer keeps their own tracks;** nothing is shared between people.
- **Page by page.** claude.ai can't cache your course files, so they would be sent whole with every section. Instead, when the material has page numbers (PDFs do) and is longer than about 60,000 characters, *automatically* (next to Build Track) plans the track from the whole material, asking for each section's pages, and then sends each section only its own pages, with a page of margin each side. For a few textbook chapters that is roughly a fifth to a third of the tokens per section. A section without pages gets everything; add pages under Edit. To send everything every time, choose *whole* next to Build Track.
- **Slower than the local version with an API key.** Three reasons, none of which the page can change by itself: the local version reads your course files from Anthropic's prompt cache after the first section, while claude.ai gives a page no such cache, so every section reads its material again; the local version writes up to three sections at once, the claude.ai version two; and claude.ai stops a reply after about five minutes (thinking included), so a long section needs a second or third request, each carrying the material again. Reading the book page by page or section by section, fewer checks, and illustrations off all make it faster.
- **Speed (Settings, claude.ai version only).** *Best* (the default) asks claude.ai for its most capable model. *Faster* asks for a smaller model that thinks less, for everything except grading: the plan, sections, the mock final, illustrations, hints and answers to your questions come sooner, and a long section is less often cut off and continued, perhaps a little less carefully. Grading your work always uses the best model. The choice is kept in this browser; switch back any time. claude.ai decides which actual model each choice means.

---

## 18. Where your data lives, and safety

- **Your progress lives in your browser**, tied to the page's location. Nothing is uploaded except to Claude for a specific task.
- **Back Up** downloads all your tracks, with their progress, course files and the photos and PDFs you handed in, as one file. **Restore…** puts them back, even in another browser or computer.
- **Moving a track between the local version and claude.ai:** press **Transfer** on the track (home page, *Your tracks*). It saves that one track, with its progress, notes, course files and handed-in work, to a file named after it (`…fast-track.json`). Drop the file on the other version's home page, or press **Restore…** there: the track opens with your progress. To bring it back later, do the same the other way. If the version you're importing into has a copy that was saved after the file's copy, it asks before replacing it.
- **Deleted is deleted:** a submission you delete (after confirming) is removed from the browser for good; only a backup made before can bring it back.
- **Updating Fast Track:** replace `fast_track.html` with the new version at the same location and reload. Your progress carries over, because it lives in the browser, not in the file. Only work in progress at that moment is lost, such as a section being written or a grading request.
- **Your API key** is only read from `fast_track.key.js` or typed into the key dialog. It is only sent to Claude, and never written into the program file or any file meant for sharing.

---

## 19. What it costs (with an API key)

- **Building a track** of about 8 sections from a 400-page textbook: roughly **$3–5**, once.
- **Grading** a page of handwriting: **a few cents**.
- **A hint or a question:** about **a cent** to a few cents.
- **Rewriting** one section: about **$0.20–0.50**.
- **Checking** Multiple Choice, True/False and Calculation answers, and **Check Myself** for proofs: **free**.
- **A whole term** of regular study: roughly **$5–10** in all.

In chat mode or the claude.ai version there is no per-use charge; your subscription's usage limits apply instead.

**How many tokens a section takes** (measured on 21 December 2026 with `Docs/build scripts/compare_tokens.js`, which runs the page's own code with Claude switched off and measures what it would send; tokens estimated as characters ÷ 3.6). One section, from a few textbook chapters (200,000 characters, after conversion):

| | Tokens sent |
|---|---|
| Instructions sent with every request | ~7,000 |
| Local version, API key | 1 request: ~63,100 |
| Local version, chat mode | first prompt of a chat ~7,200, later prompts ~600 (the files are attached once) |
| claude.ai version, the whole material | 1 request: ~62,800; if claude.ai cuts the reply off, 2 or 3 requests (~129,000 or ~195,000) |
| claude.ai version, page by page (§17) | the same, but each section gets only its own pages: roughly a fifth to a third of the material's tokens |

The embedded typeface adds about 120 KB to the page file and nothing to any request.

What keeps it cheap:
- **The course files themselves** (§6): converted to compact LaTeX, a few per cent fewer tokens for a clean textbook, and for an OpenCourseWare zip about 97% fewer (the site, videos and transcripts left out). Every request that carries the files gains.
- **Short replies.** By default a section asks for 5–7 checks in all, the proofs among them being the practice problems, with up to 3 hints each, and no examples under definitions. Proof ideas instead of full proofs in the boxes (Settings) shorten it further.
- **Lean instructions** with every request: mock exercises are off by default, so their rules aren't sent.
- **Nothing sent twice:** no section is sent back to be rewritten, and on claude.ai a section is one request unless the reply is cut off.
- **Extras you can leave off:** the mock final costs about one section, depending on the numbers you set (it also lists the sections' proofs, a few hundred tokens, so none is repeated); illustrations one request per section.

---

## 20. When something goes wrong

| What you see | What it means | What to do |
|---|---|---|
| The page asks for an API key | It found no `fast_track.key.js` | Add the key, or choose chat mode |
| Share says GitHub didn’t accept your token, or refused | The token is wrong, expired, or lacks the *public_repo* permission | Make a new classic token with *public_repo* (the link in Settings) and paste it there; or remove it and share through the upload page |
| Share says GitHub is still making your copy of the library | The first share makes a fork, which takes GitHub a moment | Press Share again in a minute |
| The Library on GitHub says it couldn’t read the list | Offline, the library is private or not set up, or (claude.ai) pages there can’t read GitHub | Check the address in Settings; on claude.ai, use the local version to download |
| "Too large to send whole" | Your files exceed what Claude can read at once | Let it read section by section, or give a page range for the biggest book |
| A PDF is labelled *scan* | Its pages are pictures with no text | It will be sent as images (this costs more); give a page range if it's huge |
| "This section could not be written", or "Claude's reply had no section in it" | A request failed or the reply was unusable | Press *Try Again* |
| "Claude's reply ran past the length limit and was cut off" (local version) | Claude's answer, with the thinking it does first, passed the longest reply the model can give (about 128,000 tokens): a very long section, or a mock final with many questions | Press *Try Again*; if it happens again, ask for less under *Edit*: fewer checks per section, or fewer mock-final questions |
| "The mock final has no questions: no kind of check is ticked" (or "…which isn't ticked") | The mock final only uses the kinds of check ticked for the track, and none of the kinds it has numbers for are ticked | Under **Edit**, tick a kind next to *Checks per section* and give the mock final a number for it |
| Chat mode: a reply came back in two parts and Fast Track can't read it, or a word or formula is broken where they meet | The second part was pasted on a new line under the first | Paste the rest right after the last character of the first part, on the same line; a code-block line (```` ```json ````) it starts with can stay |
| A section (or the mock final) has fewer checks than you asked for | Claude wrote less than asked; such a section is kept rather than sent back, which would cost a whole second request | Study it as it is, ask Claude to change a card, or **Rewrite** the section under Edit |
| On claude.ai, "Claude sent back nothing: it spent all of claude.ai's time for one reply…" | claude.ai stops each reply after about five minutes, thinking included. Claude thought about the section the whole time and wrote nothing, even when Fast Track asked again with less thinking | Press *Try Again*; if it keeps happening, give the section fewer pages under Edit, set Settings → Speed to *faster*, or write it in the local version |
| On claude.ai, "ran past claude.ai's length limit, even after it was asked to go on" | The section was still unfinished after two continuations | Press *Try Again*; if it keeps happening, give the section fewer pages under Edit, or write it in the local version (*Transfer*, §18) |
| An OpenCourseWare zip seems to miss files | Videos, captions, transcripts, data files and the site's own pages are left out on purpose; the note after adding the zip lists what came in | To add a transcript or another file anyway, add it from the unzipped folder |
| Maths shows as `$\frac{...}$` code (in titles too), with a yellow bar about the maths library | The maths helper (KaTeX) couldn't be downloaded from any of its three sites: no internet, a script or ad blocker set to block scripts from other sites (for example NoScript, or uBlock Origin in its stricter modes), or a school, work or country network that blocks them | Reconnect; allow cdnjs.cloudflare.com, cdn.jsdelivr.net and unpkg.com in the blocker or try another network; then press *Reload*. To test, open https://cdnjs.cloudflare.com/ajax/libs/KaTeX/0.16.9/katex.min.js in the same browser: it should show code, not an error |
| Formulas in names or text show as plain letters (`F[x]`, `x⁴+4`, `over C and R`) while other maths is typeset | The text itself has no LaTeX, for example from a chat (often ChatGPT) that ignored the rule | Add the `$…$` yourself under **Edit** (§15) |
| You use an older copy | The number next to *Fast Track* at the top is lower than 2.0.5 | Use the latest copy; keep the old file where it is until you've moved your tracks with *Back Up* and *Restore*, or *Transfer* (§18) |
| On claude.ai: "Allow Claude" bar | Your permission for the page to use Claude is off | Press *Allow Claude*, or turn on "Use Claude" in the artifact's permissions |
| On claude.ai: "This is Fast Track's bare page…" | The page was opened on its own web address (e.g. "open in a new tab"), outside claude.ai's viewer | Use the link in the note to open Fast Track on claude.ai |
| On claude.ai: "hasn't connected this page" or "waited two minutes but couldn't connect" | claude.ai's viewer never gave the page its Claude connection | Reload; be signed in, in a normal window, with blockers paused; on a phone, try a web browser instead of the app |
| Compile PDF opens nothing | The browser blocked the new tab, there's no internet, or you're on claude.ai | Allow pop-ups for the page, or press **Download .tex** and compile it at overleaf.com |
| "GitHub couldn't be reached" or "catalog.json isn't in that repository" | No internet, a wrong address in Settings, or a private repository | Check the address in Settings; the repository must be public |
| A HEIC photo won't open | Some browsers can't read iPhone HEIC photos | Send JPG photos instead (iPhone: Settings → Camera → Formats → Most Compatible) |
| Your tracks are gone | The page was moved, renamed, or opened in another browser | Open it from its old location, or restore a backup |

---

## 21. Glossary

| Term | Meaning |
|---|---|
| **Track** | A revision course built from your material |
| **Section** | One part of a track, about 20–40 minutes of study |
| **Card** | One screen in a section: a concept, example, mock exercise or check |
| **Check** | A question in a section: Multiple Choice, True/False, Short Answer: Calculation or Short Answer: Proof. The proofs are the practice problems |
| **Answer key** | The right answer and its explanation, written together with the question and hidden until you answer |
| **Run-through** | Going through a section's cards in order |
| **Review pile** | The questions you missed or skipped, kept in one place (never added to sections) until you get them right |
| **Practice problem** | A Short Answer: Proof check, mostly an exercise from your material |
| **Library** | The shared standard tracks: those that come with the page, and those on GitHub (§16) |
| **Share** | The button on a track that sends it to the library, as a pull request its owner accepts |
| **Pull request** | GitHub's way of proposing a change to someone's repository: here, a track to add to the library |
| **Proof idea** | The key idea and main steps of a proof, without every detail |
| **Rubric** | A list of what earns points in an answer |
| **Box** | A definition (green) or result (blue) set apart on a concept card, as in your olympiad book |
| **Fold** | A closed panel under a box; click it to see the proof, the proof idea or the examples |
| **Mock final** | An extra last section: new questions on the whole track, as many of each kind as you set, in the order MCQ, T/F, calculation, proof |
| **Course files in LaTeX** | Your course files as Claude reads them: converted here into compact LaTeX, shown and downloaded with the **LaTeX** button |
| **Submission** | One answer as you handed it in: a pick, typed text, or photos or a PDF; all are kept until you delete them |
| **Progress circles** | One circle per card: hollow = not done, solid = done, gold = marked |
| **X− / 0+** | The two ways a proof is graded: full marks minus deductions, or zero plus credit for progress |
| **Reference sheet** | Your two-sided exam notes, built from lines collected while you study |
| **Standard track** | A ready-made track that anyone can start without generating anything |
| **Claude** | The AI that writes the course, grades written work and answers questions |
| **API key** | Your personal code that lets the page use Claude, billed to your Anthropic account |
| **Chat mode** | Using Fast Track through your own Claude or ChatGPT chat by copying messages, without a key |
| **Artifact** | A web page published on claude.ai; the claude.ai version of Fast Track is one |
| **Prompt caching** | Claude remembering the start of a request (your book) for a few minutes, so later requests are cheaper |
| **Token** | The unit Claude's usage is measured in, roughly three-quarters of a word |
| **Scan** | A PDF whose pages are pictures, with no text inside |
| **LaTeX** | The standard way of typing mathematics, e.g. `\frac{a}{b}` for a fraction |
