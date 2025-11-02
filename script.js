function addTrans(amount, type){
    let table = document.getElementById("trans-table");
    let new_row = document.createElement("tr");

    //getting the current time
    const now = new Date();    
    
    new_row.className = `border-${type=="Deposit"?'success':'error'} border-b-1`;
    new_row.innerHTML = 
    `<th>
        <div>${now.getDate()}/${now.getMonth()+1}/${now.getFullYear()}</div>
        <div>${now.getHours()}:${now.getMinutes()}:${now.getSeconds()}</div>
    </th>
    <td>${amount}</td>
    <td>${type}</td>
    <td><svg id="dlt" xmlns="http://www.w3.org/2000/svg" viewBox="0 0 640 640"><!--!Font Awesome Free v7.1.0 by @fontawesome - https://fontawesome.com License - https://fontawesome.com/license/free Copyright 2025 Fonticons, Inc.--><path fill="#f00000" d="M232.7 69.9L224 96L128 96C110.3 96 96 110.3 96 128C96 145.7 110.3 160 128 160L512 160C529.7 160 544 145.7 544 128C544 110.3 529.7 96 512 96L416 96L407.3 69.9C402.9 56.8 390.7 48 376.9 48L263.1 48C249.3 48 237.1 56.8 232.7 69.9zM512 208L128 208L149.1 531.1C150.7 556.4 171.7 576 197 576L443 576C468.3 576 489.3 556.4 490.9 531.1L512 208z"/></svg>
    </td>
    </tr>`
    table.appendChild(new_row);
}

document.getElementById("btn-dp").addEventListener("click", function(){
    const dep_amnt = parseFloat(document.getElementById("inp-dp").value);
    if(dep_amnt<0){
        document.getElementById("dp-value-warning").classList.remove("hidden");
    }
    else{
        const total_amnt = parseFloat(document.getElementById("bal").innerHTML);
        let new_amnt = dep_amnt+total_amnt;
        document.getElementById("bal").innerHTML = new_amnt;
        addTrans(dep_amnt, "Deposit");
        document.getElementById("inp-dp").value = "";
    }
})


document.getElementById("btn-wd").addEventListener("click", function(){
    const wd_amnt = parseFloat(document.getElementById("inp-wd").value);
    const total_amnt = parseFloat(document.getElementById("bal").innerHTML);
    if(wd_amnt<0 || wd_amnt > total_amnt){
        document.getElementById("wd-value-warning").classList.remove("hidden");
    }
    else{
        let new_amnt = total_amnt - wd_amnt;
        document.getElementById("bal").innerHTML = new_amnt;
        addTrans(wd_amnt, "Withdraw");
        document.getElementById("inp-wd").value = "";
    }
})


document.getElementById("trans-table").addEventListener("click", function (e) {
  if (e.target.closest("svg")) {
    const row = e.target.closest("tr");
    row.remove();
  }
});

