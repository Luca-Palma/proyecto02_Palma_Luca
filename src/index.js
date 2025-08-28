document.getElementById("resultado").style.display = "none";

document.getElementById("calcular").onclick = function() {
    horas = parseInt(document.getElementById("horas").value);
    pago = parseFloat(document.getElementById("pago").value);
    let resultado = horas * pago;
    document.getElementById("resultado").innerText = resultado;
    document.getElementById("resultado").style.display = "inline";
}