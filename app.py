
from flask import Flask, jsonify, render_template
import requests

app = Flask(__name__)

@app.route("/")
def home():
    return render_template("index.html")


@app.route("/api/pokemon/<pokemon_id>")
def buscar_pokemon(pokemon_id):

    url = f"https://pokeapi.co/api/v2/pokemon/{pokemon_id.lower()}"

    resposta = requests.get(url, timeout=10)

    if resposta.status_code == 200:

        dados = resposta.json()

        pokemon = {
            "id": dados["id"],
            "nome": dados["name"].capitalize(),
            "altura": dados["height"] / 10,
            "peso": dados["weight"] / 10,
            "tipos": [
                item["type"]["name"]
                for item in dados["types"]
            ],
            "imagem": (
                dados["sprites"]["other"]["official-artwork"]["front_default"]
                or dados["sprites"]["front_default"]
            ),
            "experiencia": dados["base_experience"],
            "habilidades": [
                item["ability"]["name"]
                for item in dados["abilities"]
            ]
        }

        return jsonify(pokemon)

    elif resposta.status_code == 404:
        return jsonify({"erro": "Pokémon não encontrado!"}), 404

    else:
        return jsonify({"erro": "Erro ao consultar a PokéAPI."}), 502


if __name__ == "__main__":
    app.run(debug=True)
