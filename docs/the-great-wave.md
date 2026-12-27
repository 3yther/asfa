# The Great Wave home screen

`/wave-theme`, chosen in System under "The ASFA logo opens".

**The picture.** *Under the Wave off Kanagawa*, Katsushika Hokusai, about 1831. The scan is The Metropolitan Museum of Art's
(object 45434, JP1847), which the museum marks as public domain under its Open Access policy.

**The three files in `static/img/`**, all made from that scan:

- `wave.webp`: the inks with the paper grain taken out.
- `wave-maps.webp`: two masks, one above the other. Top: where the sky is. Bottom: the line block.
- `wave-paper.webp`: the grain of the sheet, from an empty part of the sky.

**How it moves** (`frontend/wave.js`). The ink is bent by a handful of slow swells, one for the crest, one for the claws, one for each boat
and so on, while the grain stays put. The title, his signature and Mount Fuji are held still. It prints itself block by block the first
time in a session, and from the line block after that. Choosing a page runs it backwards: the colours lift off, then ink spreads from
where you pressed until the sheet is the colour of the page. The colours follow the sun over Britain: day, dusk, and an indigo night.

`window.wave` is there for checking it: `wave.light(-20)` is night, `wave.light(2)` is dusk, `wave.light(30)` is day.
