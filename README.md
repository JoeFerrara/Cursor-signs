# Street Sign Studio

Street Sign Studio is a static web learning tool for students who are practicing U.S.
street sign recognition. It combines:

- A searchable sign library with 24 common U.S. regulatory, warning, guide, work zone,
  and pedestrian signs.
- Plain-language explanations of what drivers should do and what pedestrians should
  watch for.
- Visual memory clues based on sign shape, color, and purpose.
- A mini traffic simulator that compares safe behavior with risky behavior. Risky runs
  include randomized near misses, crashes, and police-enforcement outcomes.
- A short quiz for recognition practice.

## Run locally

Open `index.html` in a browser, or serve the folder with any static file server:

```bash
python3 -m http.server 8000
```

Then visit `http://localhost:8000`.

## Files

- `index.html` - page structure and learning sections.
- `styles.css` - responsive layout, sign artwork, cars, pedestrians, and simulator
  animation.
- `app.js` - sign lesson data, filtering, quiz logic, and randomized simulator outcomes.

This is an educational prototype. Students should always follow current local traffic
laws, official driver manuals, and instructions from law enforcement or crossing guards.
