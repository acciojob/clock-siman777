const time=document.querySelector("#timer");

function showTimer(){
	let now=new Date();
	time.textContent=`${now.toLocaleDateString("en-US")},${now.toLocaleTimeString("en-IN")}`;
}

function startTimer(){
    showTimer();
    setTimeout(startTimer,1000);
}

startTimer();