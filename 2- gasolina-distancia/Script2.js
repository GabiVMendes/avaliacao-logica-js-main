function calculo() {
    let distancia = parseInt(document.getElementById("distancia").value);
    let consumo = parseInt(document.getElementById("consumo").value);
    let preco = parseInt(document.getElementById("preco").value);
    let passageiros = parseInt(document.getElementById("passageiros").value);

    let totalgasolina = distancia / consumo;
    let totalconsumo = totalgasolina * preco;
    let totalpassageiros = totalconsumo / passageiros;


    document.getElementById("resultado_custo").innerHTML = totalconsumo; 
    document.getElementById("resultado_gasolina_litros").innerHTML = totalgasolina;
    document.getElementById("resultado_custo_pessoa").innerHTML = totalpassageiros;  

}