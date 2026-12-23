# Easy paper reader extension
While reading neuroscience papers, I often swtich between multiple tabs - one tab for figures, one for methods, one for references, one for actually reading the text. This extension is an attempt towards solving this small load. 

## While reading paper, 
1. Highlight the figure number to see the figure
![Fig from a nature paper](./images/nat_f.png)
![Fig from a science paper](./images/sci_f.png)
2. Highlight methods word to see Methods 
![Methods from a nature paper](./images/nat_m.png)
3. Highlight reference number to see paper - title, authors abstract
![References from a nature paper](./images/nat_ref.png)
![References from a science paper](./images/science_ref.png)

## Journals
1. Nature: Figures, Methods, References
2. Science: Figures, References 

## Package for the Chrome Web Store

Update the version in `manifest.json` and run `npm run package` from the project root with Node.js and the `zip` command installed. Upload the ZIP from `dist/` to the existing Easy Paper Reader listing. The package contains only the manifest and its content scripts. No npm dependencies are needed.
