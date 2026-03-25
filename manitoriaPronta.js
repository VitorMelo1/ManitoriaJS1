/**
 * Manitoria — JavaScript básico para demonstração em aula.
 * Cada bloco está separado e comentado em português.
 */

// --- 1) console.log: mostrar mensagens (no DevTools → aba Console; aqui simulamos na tela) ---
const btnLog = document.getElementById("btnLog");
const outLog = document.getElementById("outLog");

if (btnLog && outLog) {
  btnLog.addEventListener("click", () => {
    const mensagem = "Olá! Isso veio do JavaScript.";
    // Na prática, console.log vai para a aba Console do navegador (F12).
    console.log(mensagem);
    outLog.textContent = "[simulação] " + mensagem + "\n(Dica: abra F12 → Console para ver o log real.)";
  });
}

// --- 2) Mudar texto: selecionar elemento e alterar propriedade .textContent ---
const btnTexto = document.getElementById("btnTexto");
const textoDinamico = document.getElementById("textoDinamico");

if (btnTexto && textoDinamico) {
  let alternar = false;
  btnTexto.addEventListener("click", () => {
    alternar = !alternar;
    textoDinamico.textContent = alternar
      ? "O JavaScript leu o clique e mudou este texto."
      : "Este texto pode mudar de novo.";
  });
}

// --- 3) Variável let e número: guardar estado e atualizar a tela ---
const btnContar = document.getElementById("btnContar");
const valorContador = document.getElementById("valorContador");

if (btnContar && valorContador) {
  let contagem = 0;
  btnContar.addEventListener("click", () => {
    contagem = contagem + 1;
    valorContador.textContent = String(contagem);
  });
}

// --- 4) if / else: decisão com base em uma condição ---
const btnParOuImpar = document.getElementById("btnParOuImpar");
const outParImpar = document.getElementById("outParImpar");

if (btnParOuImpar && outParImpar) {
  btnParOuImpar.addEventListener("click", () => {
    const n = Math.floor(Math.random() * 20) + 1;
    // % é o resto da divisão: par → resto 0 ao dividir por 2
    if (n % 2 === 0) {
      outParImpar.textContent = `Número: ${n} → é PAR.`;
    } else {
      outParImpar.textContent = `Número: ${n} → é ÍMPAR.`;
    }
  });
}
