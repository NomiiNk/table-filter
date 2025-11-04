let inputEl = document.getElementById('myInput');

let tableEl = document.getElementById('myTable');


function country() {
    let getTr = tableEl.childNodes[1].childNodes
    // console.log(getTr)
    for (let i = 0; i < getTr.length; i++) {
        if (getTr[i].nodeType == '1') {
            if (getTr[i].innerHTML.toLowerCase().indexOf(inputEl.value.toLowerCase()) !== -1) {
                getTr[i].style.display = '';
                console.log(getTr[i])
            }
            else {
                getTr[i].style.display = 'none'
                console.log('this codition come from eles')
            }
        }
    }
}