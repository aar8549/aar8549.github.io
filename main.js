let quote = document.querySelector('.quote');
let open = false;

function quoteReveal() {
	quote.textContent = '"All we have to do is decide what to do with the time that is given to us." - J.R.R. Tolkien';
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