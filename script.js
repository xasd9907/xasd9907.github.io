const cover = document.getElementById("cover");
const letter = document.getElementById("letter");
const letter1 = document.getElementById("letter1");
const letter2 = document.getElementById("letter2");
const poem = document.getElementById("poem");
const poem1 = document.getElementById("poem1");
const poem2 = document.getElementById("poem2");
const end = document.getElementById("end");

var isCoverHidden = false;
var isLetterHidden = true;
var isLetter1Hidden = true;
var isLetter2Hidden = true;
var isPoemHidden = true;
var isPoem1Hidden = true;
var isPoem2Hidden = true;

function transition() {
	if (!isCoverHidden) {
		cover.classList.toggle("y");
		letter.classList.toggle("x");
		letter1.classList.toggle("a");
		isCoverHidden = true;
		isLetterHidden = false;
		isLetter1Hidden = false;
	} else if (!isLetterHidden && !isLetter1Hidden) {
		letter1.classList.toggle("b");
		letter2.classList.toggle("a");
		isLetter1Hidden = true;
		isLetter2Hidden = false;
	} else if (!isLetter2Hidden) {
		letter.classList.toggle("y");
		poem.classList.toggle("x");
		poem1.classList.toggle("a");
		isLetterHidden = true;
		isLetter2Hidden = true;
		isPoemHidden = false;
		isPoem1Hidden = false;
	} else if (!isPoemHidden && !isPoem1Hidden) {
		poem1.classList.toggle("b");
		poem2.classList.toggle("a");
		isPoem1Hidden = true;
		isPoem2Hidden = false;
	} else if (!isPoem2Hidden) {
		poem.classList.toggle("y");
		end.classList.toggle("x");
		isPoemHidden = true;
		isPoem2Hidden = true;
	}
}

function reset() {
	// cover.classList.toggle("cover-hidden");
	letter.classList.toggle("letter-hidden");
	poem.classList.toggle("poem-hidden");
}

document.body.addEventListener("click", transition);