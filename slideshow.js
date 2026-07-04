auto = false;
timer = false;
controlDiv = null;
bigScreen = null;
mainImg = null;
bigIndex = 0;
images = [];
bigArray = [];
littleIndex = 0;
timer = null;


function gebi(obj) {
	return document.getElementById(obj);
}

function toggleTimer() {
	if ( gebi("autoTick").checked == true  ) {
		timer = window.setInterval( function() { next(); }, 7000);
	} else {
		window.clearInterval(timer);
		timer = null;
	}
}

function toggleShuffle() {
	if ( gebi("shuffleTick").checked == false ) {
		bigIndex = bigArray[ littleIndex ];
		return;
	}
	bigArray = [];
	q = Math.floor( Math.random() * images.length );
	bigArray.push(q);
	for ( i = 0; i < 100; i++ ) {
		r = Math.floor( Math.random() * images.length );
		while ( r == q ) {
			r = Math.floor( Math.random() * images.length );
		}
		q = r;
		bigArray.push(r);
	}
}

function next() {
	bigIndex = bigIndex + 1;
	littleIndex = littleIndex + 1;
	if ( littleIndex >= bigArray.length ) { littleIndex = 0; }
	if ( bigIndex >= images.length ) { bigIndex = 0; }
	if ( gebi("shuffleTick").checked ) {
		mainImg.src = images[ bigArray[littleIndex] ];
	} else {
		mainImg.src = images[bigIndex];
	}
	bigScreen.focus();
}

function prev() {
	bigIndex = bigIndex - 1;
	littleIndex = littleIndex - 1;
	if ( littleIndex < 0 ) { littleIndex = bigArray.length - 1; }
	if ( bigIndex < 0 ) { bigIndex = images.length - 1; }
	if ( gebi("shuffleTick").checked ) {
		mainImg.src = images[ bigArray[littleIndex] ];
	} else {
		mainImg.src = images[bigIndex];
	}
	bigScreen.focus();
}

function toggleExpand(e) {
	div = gebi("ssdiv");
	if ( div.getAttribute("expanded") == "true" ) {
		gebi("autoTick").checked = false;
		window.clearInterval(timer);
		timer = null;

		div.setAttribute("expanded", false);
		div.removeChild( controlDiv );
		document.body.removeChild(bigScreen);
	} else {
		div.setAttribute("expanded", true);
		div.appendChild( controlDiv );
		document.body.appendChild(bigScreen);
		bigScreen.focus();
	}
}

function setup() {
	imageTags = document.getElementsByTagName("img");
	for ( i = 0; i < imageTags.length; i++ ) {
		images.push( imageTags[i].src );
	}

	controlDiv = document.createElement("div");
	autoTick = document.createElement("input");
	autoTick.type="checkbox";
	autoTick.id="autoTick";
	autoTick.name="autoTick";
	autoLabel = document.createElement("label");
	autoLabel.innerText = "auto";
	autoLabel.htmlFor = "autoTick";
	autoTick.addEventListener("change", function() { toggleTimer(); });

	shuffleTick = document.createElement("input");
	shuffleTick.type="checkbox";
	shuffleTick.id="shuffleTick";
	shuffleTick.name="shuffleTick";
	shuffleLabel = document.createElement("label");
	shuffleLabel.innerText = "shuffle";
	shuffleLabel.htmlFor = "shuffleTick";
	shuffleTick.addEventListener("change", function() { toggleShuffle(); });

	nextLink = document.createElement("a");
	nextLink.innerHTML = "&rarr;";
	nextLink.addEventListener("click", function() { next(); });
	prevLink = document.createElement("a");
	prevLink.innerHTML = "&larr;";
	prevLink.addEventListener("click", function() { prev(); });

	controlDiv.appendChild(prevLink);
	controlDiv.appendChild(nextLink);
	controlDiv.appendChild(autoTick);
	controlDiv.appendChild(autoLabel);
	controlDiv.appendChild(shuffleTick);
	controlDiv.appendChild(shuffleLabel);

	bigScreen = document.createElement("div");
	bigScreen.style.zIndex = 999999;
	bigScreen.style.position="fixed";
	bigScreen.style.top = 0;
	bigScreen.style.left = 0;
	bigScreen.style.width="100%";
	bigScreen.style.height="100%";
	bigScreen.style.backgroundColor = "rgba(0,0,0,0.7)";
	bigScreen.style.paddingTop = "5em";
	bigScreen.style.textAlign = "center";
	mainImg = document.createElement("img");
	mainImg.style.maxWidth = "75%";
	mainImg.style.maxHeight = "75%";
	bigScreen.appendChild(mainImg);
	mainImg.src = document.getElementsByTagName("img")[0].src;
	bigScreen.addEventListener("keyup", function(e) {
		if ( e.key == "ArrowLeft" ) {
			prev();
		} else if ( e.key == "Escape" ) {
			toggleExpand(null);
		} else {
			next();
		}
		e.stopPropagation();
	});
	bigScreen.tabIndex = 0;
	bigScreen.addEventListener("click", function(e) { next(); });

	div = document.createElement("div");
	div.style.zIndex = 1000000;
	div.style.textAlign = "center";
	anchor = document.createElement("a");
	anchor.innerText = "=S=";
	div.style.position = "fixed";
	div.style.top = "0px";
	div.style.right = "0px";
	div.style.padding = "1em";
	div.id = "ssdiv";
	div.style.backgroundColor = "#000";
	div.style.color = "#FFF";
	anchor.style.color="#FFF";
	div.setAttribute("expanded", false);
	anchor.addEventListener("click", function(e) { toggleExpand(e); });
	div.appendChild(anchor);
	document.body.appendChild(div);
}


window.addEventListener("load", function(e) {
	setup();
});
