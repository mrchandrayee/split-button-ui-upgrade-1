# Split Button UI Upgrade

Complete responsive reconstruction of the **SPLIT BUTTON UI UPGRADE** shown in the supplied 10.43-second video.

## UI recreated from the video
- Header: **SPLIT BUTTON UI UPGRADE**
- Subtitle: **HTML | CSS | JS**
- **BASIC SPLIT BUTTON UI**: blue Send button with a separated dropdown-chevron segment.
- **PREMIUM SPLIT BUTTON UI**: blue-to-purple gradient Send button, matching split dropdown segment and soft shadow.
- Both dropdowns contain:
  - Schedule for letter
  - Delete
  - Save Draft
- Dark HTML, CSS and JavaScript preview panels.

## Interactions implemented
- Main Send segment triggers a send-action confirmation.
- Chevron opens and closes the corresponding action menu.
- Selecting Schedule for letter, Delete or Save Draft updates the button label and displays a status message.
- Basic and Premium menus operate independently.
- Clicking outside closes an open menu.
- Escape closes menus.
- Arrow Up/Down keyboard navigation works inside an open menu.
- `aria-expanded`, `aria-haspopup` and menu roles support assistive technology.
- Responsive layout and reduced-motion support.

## Run locally
No dependencies or build step required.

```bash
python3 -m http.server 8000
```

Open http://localhost:8000.

## Project structure
```text
split-button-ui-upgrade/
├── index.html
├── css/
│   └── styles.css
├── js/
│   └── app.js
└── README.md
```

## Source fidelity and behavior notes
The source code panels in the video are too small to transcribe every original line accurately. This is a complete working reconstruction of the visible UI and interactions, not a byte-for-byte extraction of the creator's original source. The Send, Schedule, Delete and Save Draft actions are local demo behaviors; they do not send or delete real messages or schedule a real letter.
