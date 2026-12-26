# Contrast Desk

Compare a palette, sort readable color pairs and copy foreground and background CSS.

![Contrast Desk sample palette](preview.png)

Open **index.html** in a browser and paste two to twelve hex colors separated by
spaces or commas. Use **Compare** to see the highest-contrast combinations first.
Swap the text and background to preview a dark surface. Copy CSS puts declarations
on the clipboard or shows them for manual copying when clipboard access is unavailable.

The tool expands shorthand hex, removes duplicates, computes relative luminance
for opaque sRGB values and compares the unrounded ratios. Gradients, transparency
and font characteristics need separate evaluation.

Try a strip from [Daily Palettes](https://github.com/klicq/daily-palettes).
No external services, build step or account are required.

## Tests

Run `node --test` in the project directory with Node.js 20+.
