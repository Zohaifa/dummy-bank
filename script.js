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
    <td><i class="fa fa-trash" aria-hidden="true"></i></td>
    </tr>`
    table.appendChild(new_row);
}

document.getElementById("btn-dp").addEventListener("click", function(){
    const dep_amnt = parseFloat(document.getElementById("inp-dp").value);
    if(dep_amnt<0){
        document.getElementById("value-warning").classList.remove("hidden");
    }
    else{
        const total_amnt = parseFloat(document.getElementById("bal").innerHTML);
        let new_amnt = dep_amnt+total_amnt;
        document.getElementById("bal").innerHTML = new_amnt;
        addTrans(new_amnt, "Deposit");
        document.getElementById("inp-dp").value = "";
    }
})


document.getElementById("btn-wd").addEventListener("click", function(){
    const dep_amnt = parseFloat(document.getElementById("inp-dp").value);
    const wd_amnt = parseFloat(document.getElementById("inp-wd").value);
    if(wd_amnt<0 || wd_amnt > dep_amnt){
        document.getElementById("value-warning").classList.remove("hidden");
    }
    else{
        const total_amnt = parseFloat(document.getElementById("bal").innerHTML);
        let new_amnt = total_amnt - wd_amnt;
        document.getElementById("bal").innerHTML = new_amnt;
        addTrans(new_amnt, "Withdraw");
        document.getElementById("inp-wd").value = "";
    }
})

