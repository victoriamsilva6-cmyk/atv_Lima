function resultadoImc() { 
    // parseFloat garante que valores com decimais (como altura de 1.75) funcionem corretamente
    let peso = parseFloat(document.getElementById("peso").value); 
    let altura = parseFloat(document.getElementById("altura").value); 
    
    // Calcula o IMC: peso dividido pela altura ao quadrado
    let resultados = peso / (altura * altura); 
    
    // Exibe o valor numérico do IMC formatado com duas casas decimais
    document.getElementById("resultados").innerHTML = "resultado = " + resultados.toFixed(2); 
    
    // Avalia a categoria do IMC com a lógica corrigida
    if (resultados < 18.5) { 
        document.getElementById("resposta").textContent = "Magreza"; 
    } else if (resultados >= 18.5 && resultados <= 24.9) { 
        document.getElementById("resposta").textContent = "Normal"; 
    } else if (resultados >= 25.0 && resultados <= 29.9) { 
        document.getElementById("resposta").textContent = "Sobrepeso"; 
    } else if (resultados >= 30.0 && resultados <= 34.9) { 
        document.getElementById("resposta").textContent = "Obesidade grau I"; 
    } else if (resultados >= 35.0 && resultados <= 39.9) { 
        document.getElementById("resposta").textContent = "Obesidade grau II"; 
    } else if (resultados >= 40.0) { 
        document.getElementById("resposta").textContent = "Obesidade grau III"; 
    } 
}
