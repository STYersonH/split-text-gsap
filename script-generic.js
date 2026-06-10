gsap.registerPlugin(SplitText);

// const split = SplitText.create(".text");
// console.log("split", split);

// gsap.from(split.chars, {
// 	y: 100,
// 	opacity: 0,
// 	duration: 1,
// 	stagger: 0.05,
// 	ease: "power4.out",
// });

gsap.to(".text", {
	y: 100,
	opacity: 0,
	duration: 1,
	stagger: 0.05,
	ease: "power4.out",
});
