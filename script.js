 function arvutus(){
            let ben100 = document.getElementById("100km").value;
            let hind = document.getElementById("hind").value;
            let Vahemaa = document.getElementById("Vahemaa").value;
            let vastus = ben100/100*Vahemaa*hind;
            document.getElementById("vastus").innerHTML = vastus;
        }    