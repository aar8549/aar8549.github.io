let quote = document.querySelector('.quote');
let open = false;

function quoteReveal() {
	quote.textContent = '"One of the great secrets of life – to cure the soul by means of the senses, and the senses by means of the soul." - Oscar Wilde';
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