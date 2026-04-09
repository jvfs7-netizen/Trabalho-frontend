const countries = document.getElementById('countrySelection');
const state = document.getElementById('stateSelection');

function changeSelect() {
    var states = ['Pernambuco', 'Sergipe', 'Texas', 'California', 'Berlin', 'Bremen'];
    var siglas = ['PE','SE','TX','CA','BER','BRE']

    state.innerHTML = '<option value="">Estado</option>';

    for (let i = 0; i < 2; i++) { 
        if (countries.value == "BR") {
        state.add(new Option(states[i], siglas[i]));
        }else if (countries.value == "US") {
        state.add(new Option(states[2+i], siglas[2+i]));
        }else if (countries.value == "GER") {
        state.add(new Option(states[4+i], siglas[4+i]));
        }
    }
}

let editando = null;

function registration() { 
    const answer = document.getElementById('senderArea');
    const texting = document.getElementById('textInput');
    const country = document.getElementById('countrySelection');
    const state = document.getElementById('stateSelection');

    const valor = texting.value;
    if (valor === "") return;

    const paisTexto = country.options[country.selectedIndex].text;
    const estadoTexto = state.options[state.selectedIndex].text;

    if (editando) {
        editando.textContent = valor + " - " + paisTexto + " / " + estadoTexto;
        editando = null;
        texting.value = "";
        return;
    }

    const container = document.createElement("div");

    const resposta = document.createElement("span");
    resposta.textContent = valor + " - " + paisTexto + " / " + estadoTexto;

    const erase = document.createElement("button");
    erase.textContent = "Excluir";

    erase.addEventListener("click", function () {
        container.remove();

        country.selectedIndex = 0;
        state.innerHTML = '<option value="">State</option>';
    });

    const edit = document.createElement("button");
    edit.textContent = "Editar";

    edit.addEventListener("click", function () {
        texting.value = valor;

        editando = resposta;
    });

    container.appendChild(resposta);
    container.appendChild(edit);
    container.appendChild(erase);

    answer.appendChild(container);

    texting.value = "";
}