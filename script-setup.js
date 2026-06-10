gsap.registerPlugin(SplitText);

// const split = new SplitText(".text");
const split = SplitText.create(".text", {
	type: "chars, words, lines",
	linesClass: "line",
	// wordsClass: "word",
	// charsClass: "char",
});
