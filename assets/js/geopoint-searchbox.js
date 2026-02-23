/*
------------------------------------------------------------
Function to activate form button to open the slider.
------------------------------------------------------------
*/
function close_panel() {
	slideIt();
	var a = document.getElementById("sidebar");
	a.setAttribute("id", "sidebar1");
	a.setAttribute("onclick", "open_panel()");
	var sbToggle = document.getElementById("sidebar-toggle");
	sbToggle.setAttribute("src", "assets/img/gpe-widget-search.png");
}
/*
------------------------------------------------------------
Function to slide the sidebar form (open form)
------------------------------------------------------------
*/
function slideIt() {
	var slidingDiv = document.getElementById("slider");
	var stopPosition = -342;
	if (parseInt(slidingDiv.style.left) > stopPosition) {
		slidingDiv.style.left = parseInt(slidingDiv.style.left) - 4 + "px";
		setTimeout(slideIt, 1);
	}
}
/*
------------------------------------------------------------
Function to activate form button to close the slider.
------------------------------------------------------------
*/
function open_panel() {
	slideIn();
	a = document.getElementById("sidebar1");
	a.setAttribute("id", "sidebar");
	a.setAttribute("onclick", "close_panel()");
	var sbToggle = document.getElementById("sidebar-toggle");
	sbToggle.setAttribute("src", "assets/img/gpe-widget-collapse.png");
}
/*
------------------------------------------------------------
Function to slide the sidebar form (slide in form)
------------------------------------------------------------
*/
function slideIn() {
	var slidingDiv = document.getElementById("slider");
	var stopPosition = -10;
	if (parseInt(slidingDiv.style.left) < stopPosition) {
		slidingDiv.style.left = parseInt(slidingDiv.style.left) + 4 + "px";
		setTimeout(slideIn, 1);
	}
}