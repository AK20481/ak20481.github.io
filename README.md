# that's my website
# specification
```
website (do not go beyond the specification, do not think about edge cases)(just a single html and single css and single js file)(read the entire thing thoroughly)
	monospace font (just query the operating system)
	text color is exact inverse of bg (the strip documented below)
	for 0px (documented below), measure the actual drawn glyph pixels in JS rather than css text box
	the strips are clickable as links, and links open in new tab
	links (lowercase exactly as written, no underline)
		github (24292E) https://github.com/AK20481
		youtube (FF0033) https://www.youtube.com/@rank201altaccount7
		spotify (1DB954) https://open.spotify.com/user/ltxfg6y4hz777jtcyntoc1npg?si=20adede348ab451b
		pixiv (0096FA) https://www.pixiv.net/en/users/70595637
		soundcloud (FF5500) https://soundcloud.com/user-756685775
		imdb (F5C518) https://www.imdb.com/user/ur182244939/watchlist/?view=grid
		spacehey (1D4ED8) https://spacehey.com/profile?id=4232720
	get the screen size and rotation (literally the browser viewport size auto recheck)
		black background
		get the height of the tallest word (combine letter height in both directions, positive and negative, to get the height)
			that is now the height of a strip (0px difference) that will be placed before every word, with the colors shown
			this strip also stretches to the screen width
		get the length of the longest word
			scale that word to the largest font size that can fit in the display length, in math only
			next, calculate the height of the tallest letter with that font size in the words
		if that height times number of words is taller than the display
			we will the font size smaller until it's the exact height of display. then apply it to all words.
			this leads to complete coverage of the strips, no black background
			the position of the word in the strip is in the center, both height (if not tallest word) and width
		if that height times number of words is shorter than the display
			we will make the font size larger until the longest word is the display length (0px difference), this time actually. then apply it to all words.
			this leads to the strips on a black background
			the position of the word in the strip is in the center, both height and width (if not longest word)
			the position of the strips is equal-spacing between each other (in height). that equal spacing also begins on top and bottom, meaning the strips won't touch the top and bottom of display
```
