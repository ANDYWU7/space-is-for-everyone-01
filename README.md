# Space is for everyone

A classroom website that connects six school subjects to space exploration. Each mission includes a lesson, an activity, and a final challenge. The site uses plain HTML, CSS, JavaScript, and original SVG illustrations, with no libraries, build tools, accounts, or backend.

## Open locally

Open `index.html` directly, or serve this folder with any static HTTP server. For example, if Python is installed:

```sh
python -m http.server 8000
```

Visit `http://localhost:8000`. All asset paths are relative, so project subpaths on GitHub Pages work.

## Publish on GitHub Pages

1. Push these files to your GitHub repository, keeping `index.html` in the root.
2. In the repository, open **Settings → Pages**.
3. Choose **Deploy from a branch**, select your branch and **/ (root)**, and save.
4. Open the URL GitHub provides after deployment finishes.

The `.nojekyll` file marks this as a plain static site. No package install or build is needed.

## Classroom use

- The illustrated subject index opens lessons with a click, tap, or keyboard.
- To reorder the timeline, drag a dotted handle with a pointer or use the arrow buttons. A line marks where the event will land.
- Suggested starting audience: grades 3–6, with teacher support or extensions as needed.
- Missions take approximately 8–12 minutes each; actual time varies with discussion.
- Each mission includes retry feedback and earns a subject badge.
- Open the teacher guide and select **Saved student work** to see the latest choices, answers, activity settings, drafts, and saved reports.
- Students can use **Save report** for any nonempty response. The teacher can review it later in the same browser.
- Progress and work are stored in this browser. Students sharing a browser share the same work. If browser storage is unavailable, work lasts for the current visit.
- Use **Start over** in the teacher guide to clear all six missions, badges, and saved work in this browser.
- The site bundles Literata and its license. The pages load all assets locally.

## Files

- `index.html`: page structure and dialogs
- `styles.css`: responsive layout, themes, and reduced-motion support
- `app.js`: lesson content, activities, progress, and badges
- `assets/`: original SVG space illustration and favicon

Accessibility includes semantic navigation, keyboard-operable activities, native modal dialogs, visible focus states, text feedback, alternatives to drag-and-drop, and a reduced-motion setting.
