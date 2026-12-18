# mount-surprisius

<img src="image.webp" alt="Mount Surprisius" width="600">

## Change of order of child components

/#positional-change-headline

## Key change

## Component type change

## Effects rerun on reorder of keyed components (fixed in React 19.3)

In StrictMode, swapping keyed siblings would rerun the effect of one of the swapped components, even though the components weren't remounted. It was fixed in React 19.3.

Issue: https://github.com/react/react/issues/29585
