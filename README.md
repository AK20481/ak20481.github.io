# that's my website
# specification
```
website (do not go beyond the specification, do not think about edge cases)(just a single html and single css and single js file)(read the entire thing thoroughly)
	monospace font (just query the operating system)
	for 0px (documented below), measure the actual drawn glyph pixels in JS rather than css text box
	the strips are clickable as links, and links open in new tab
		links, lowercase exactly as written, no underline
			BG,FONT_COLOR
			brand links are there for my reference
		github
			#101411,#0FBF3E
			https://brand.github.com/foundations/color
			https://github.com/AK20481
		youtube
			#FF0033,#FFFFFF
			https://brand.youtube/color
			https://www.youtube.com/@rank201altaccount7
		spotify
			#1ED760,#121212
			https://developer.spotify.com/images/guidelines/design/colors.svg
			https://open.spotify.com/user/ltxfg6y4hz777jtcyntoc1npg?si=20adede348ab451b
		pixiv
			#FFFFFF,#0096FA
			pixiv.co.jp/news/press-kit
			https://www.pixiv.net/en/users/70595637
		soundcloud
			#FF5500,#121212
			https://soundcloud.com/company/media-kit/
			https://soundcloud.com/user-756685775
		imdb
			#f5c518,#161616
			https://brand.imdb.com/
			https://www.imdb.com/user/ur182244939/watchlist/?view=grid
		spacehey
			#1D4ED8,#FFFFFF
			https://spacehey.com/brand
			https://spacehey.com/profile?id=4232720
	get the screen size and rotation (literally the browser viewport size auto recheck)
		no black bars (strips completely cover the display)
		each word sits on a strip with the colors shown, stretching to the display width and equal shares of the display height (display height divided by number of words)
		get the height of the tallest word (combine letter height in both directions, positive and negative, to get the height)
		get the length of the longest word
			scale that word to the largest font size that can fit in the display length, in math only
			next, calculate the height of the tallest letter with that font size in the words
		if that height times number of words is taller than the display
			make the font size smaller until the tallest word height equals the strip height (0px difference), then apply it to all words
		if that height times number of words is shorter than the display
			make the font size larger until the longest word equals the display width (0px difference), without exceeding the strip height, then apply it to all words
		the position of each word in its strip is in the center, both height and width
```
