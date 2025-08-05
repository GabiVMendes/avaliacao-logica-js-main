function calcular() {
    let valor = parseInt(document.getElementById("venda").value);
    let pagamento = document.getElementById("pagamento").value;


    if (pagamento == "avista") {
        valor = valor * 0,95;
    }

    document.getElementById("resultado_venda").innerHTML = valor;
    let confirm = confirm("Esse foi o total da venda:"+ valor + "deseja confirmar a compra");
    if (confirm){
        alert("Compra concluida com sucesso!")
    } else {
        alert("Compra cancelada com sucesso!")
    }
}
