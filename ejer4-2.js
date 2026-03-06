function myFunction(){
    
    document.getElementById("quali").innerHTML = "";
    let not = document.getElementById("nota").value;

    if(not<0){
        document.getElementById("quali").innerHTML = "error";
    }

    else if (not<=10){
    document.getElementById("quali").innerHTML = "correcte";
    }

    else if (not>10){
        document.getElementById("quali").innerHTML = "t'has pasat"
    }
}
