let links = document.querySelectorAll('nav');
let article1 = document.querySelector('.intro');
let article2 = document.querySelector('.elaboration');
let article3 = document.querySelector('.analysis');

function articleHighlight() {
	article1.style.backgroundColor = "#6d4a91";
	article2.style.backgroundColor = "#6d4a91";
	article3.style.backgroundColor = "#6d4a91";
}

function articleReset() {
	article1.style.backgroundColor = 'revert-layer';
	article2.style.backgroundColor = 'revert-layer';
	article3.style.backgroundColor = 'revert-layer';
}

links[0].addEventListener('pointerover', articleHighlight);
links[0].addEventListener('pointerout', articleReset);