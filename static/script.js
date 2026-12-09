
async function buscarPokemon() {

    const identificador = document
        .getElementById("pokemonId")
        .value.trim();

    const mensagem = document.getElementById("mensagem");
    const resultado = document.getElementById("resultado");

    if (!identificador) {
        mensagem.textContent = "Digite um ID ou nome!";
        resultado.hidden = true;
        return;
    }

    mensagem.textContent = "Buscando Pokémon...";
    resultado.hidden = true;

    try {

        const resposta = await fetch(
            `/api/pokemon/${encodeURIComponent(identificador)}`
        );

        const dados = await resposta.json();

        if (!resposta.ok) {
            throw new Error(dados.erro);
        }

        document.getElementById("imagem").src = dados.imagem;
        document.getElementById("nome").textContent = dados.nome;
        document.getElementById("id").textContent = `ID: #${dados.id}`;
        document.getElementById("altura").textContent =
            `Altura: ${dados.altura} m`;
        document.getElementById("peso").textContent =
            `Peso: ${dados.peso} kg`;
        document.getElementById("tipos").textContent =
            `Tipos: ${dados.tipos.join(", ")}`;
        document.getElementById("experiencia").textContent =
            `Experiência: ${dados.experiencia}`;
        document.getElementById("habilidades").textContent =
            `Habilidades: ${dados.habilidades.join(", ")}`;

        resultado.hidden = false;
        mensagem.textContent = "";

    } catch (erro) {

        mensagem.textContent = erro.message;
        resultado.hidden = true;

    }
}
