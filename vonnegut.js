let quote = document.querySelector('.quote');
let open = false;

function quoteReveal() {
	quote.textContent = '"It is in fact a crime for an American to be poor, even though America is a nation of poor." - Kurt Vonnegut, Jr.';
	quote.style.textDecoration = "none";
	quote.style.fontWeight = "normal";
	open = true;
}

function quoteHide() {
	quote.textContent= 'Quote'
	quote.style.textDecoration = "underline";
	quote.style.fontWeight = "bold"
	open = false;
}

function quoteChange() {
	if (open == false) {
		quoteReveal()
	} else {
		quoteHide()
	}
}

quote.addEventListener('pointerdown', quoteChange);