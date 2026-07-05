function calcularIMC(){

    let peso = Number(document.getElementById("peso").value);

    let altura = Number(document.getElementById("altura").value);

    if(peso==0 || altura==0){

        alert("Preencha todos os campos!");

        return;
    }

    let imc = peso/(altura*altura);

    document.getElementById("valor").innerHTML = imc.toFixed(2);

    let texto = document.getElementById("classificacao");

    texto.className="";

    if(imc<18.5){

        texto.innerHTML="Abaixo do peso";
        texto.classList.add("baixo");

    }

    else if(imc<25){

        texto.innerHTML="Peso Normal";
        texto.classList.add("normal");

    }

    else if(imc<30){

        texto.innerHTML="Sobrepeso";
        texto.classList.add("sobrepeso");

    }

    else{

        texto.innerHTML="Obesidade";
        texto.classList.add("obesidade");

    }

}

function limparCampos(){

    document.getElementById("peso").value="";
    document.getElementById("altura").value="";

    document.getElementById("valor").innerHTML="";
    document.getElementById("classificacao").innerHTML="";
    document.getElementById("classificacao").className="";
}