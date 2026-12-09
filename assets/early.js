/* runs before the page draws: applies the calm look if it was chosen earlier */
try{if(localStorage.getItem('afterglow-calm')==='1')document.documentElement.classList.add('calm');}catch(e){}
