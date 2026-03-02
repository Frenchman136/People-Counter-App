let count = 0;

function increment () {
    count++;
    document.getElementById('counter').textContent = count;
    
}

function save () {
    let countStr = count + ' - ';
    document.getElementById('save-el').textContent += countStr;
    document.getElementById('counter').textContent = 0;
    count = 0;
}


