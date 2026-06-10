gsap.registerPlugin(SplitText);

const split = SplitText.create(".text", {
	type: "chars, words, lines",
});

// gsap.from(split.lines, {
// 	y: 100,
// 	opacity: 0,
// 	duration: 1,
// 	stagger: 0.1,
// 	ease: "power4.out",
// });

// gsap.from(split.words, {
// 	y: 100,
// 	opacity: 0,
// 	duration: 1,
// 	stagger: 0.1,
// 	ease: "power4.out",
// });

gsap.from(split.chars, {
	y: 100,
	opacity: 0,
	duration: 1,
	stagger: 0.1,
	ease: "power4.out",
});
