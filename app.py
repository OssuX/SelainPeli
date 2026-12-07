from flask import Flask, request, jsonify, render_template

app = Flask(__name__)

@app.route("/")
def home():
    return render_template("index.html")


@app.route("/api/score", methods=["POST"])
def save_score():

    data = request.get_json()
    score = data.get("score", 0)

    print("Pelaajan pisteet:", score)

    return jsonify({
        "message": "Pisteet vastaanotettu!",
        "score": score
    })


if __name__ == "__main__":
    app.run(debug=True)