class parquissimo{
    constructor(){
        this.precos = [
            {valor: 1.00, tempo: 30},
            {valor: 1.75, tempo: 60},
            {valor: 3.00, tempo: 120}
        ];
    }

    calctemp(valorDado){
        const valorMinimo = this.precos[0].valor;
        if (valorDado < valorMinimo){
            return {error: `Valor minimo é R$ ${valorMinimo}.`};
        }

        let tempoCorr = 0;
        let tempoPrec = 0;

        for (let i =this.precos.length - 1; i>= 0; i--){
            const fala = this.precos[i];

            if (valorDado >= fala.valor){
                tempoCorr = fala.tempo;
                tempoPrec = fala.valor;
                break;
            }
        }

        const troco = valorDado - tempoPrec;

        return {
            tempo: tempoCorr,
            troco: troco
        };
}   
}
document.addEventListener(`DOMContentLoaded`, () => {
    const paquimesso = new parquissimo();

    const valorinput = document.getElementById("valorEsta");
    const calcbutao = document.getElementById("calculiro");
    const resolveno = document.getElementById("resolveno");

    calcbutao.addEventListener(`click`, () => {
        const valor = parseFloat(valorinput.value);
        
        if (isNaN(valor) || valor < 1){
            resolveno.textContent = "Por favor, insira um valor valido";
            resolveno.className = "error";
            return;
        }

        const resolucao = paquimesso.calctemp(valor);

        resolveno.className= "";

        if(resolucao.error) {
            resolveno.textcontent = resolucao.error;
            resolveno.classList.add("error");
        } else{
            const dizendo = `
            Tempo: <strong>${resolucao.tempo} minutos</strong>.
            <br>
            Troco: <strong> R$ ${resolucao.troco.toFixed(2)}</strong>.
            `;
            resolveno.innerHTML = dizendo;
            resolveno.classList.add("sucess");
        }
    }
)}
)

