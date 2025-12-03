from flask import Flask, jsonify, request
from flask_cors import CORS

import posts

app = Flask(__name__)
CORS(app)

@app.route("/posts", methods=["POST"])
def create_post():
    data = request.get_json()

    return jsonify(posts.insert(data)), 200

@app.route("/posts", methods=["GET"])
def list_posts():
    list_filter = {
        "title" : request.args.get("title", default=""),
        "tags": request.args.get("tags", default="")
    }

    return jsonify(posts.list(list_filter)), 200

@app.route("/posts/<id>", methods=["PATCH"])
def update_post(id):
    data = request.get_json()
    result = posts.update(data, id)

    if result["status"] == "ok":
        return "", 204
    else:
        return jsonify(result), 404

@app.route("/posts/<id>", methods=["DELETE"])
def delete_post(id):
    result = posts.delete(id)

    if result["status"] == "ok":
        return "", 204
    else:
        return jsonify(result), 404

@app.route("/posts/<id>", methods=["GET"])
def get_post(id):
    result = posts.get(id)

    if result["status"] == "ok":
        return jsonify(result["data"]), 200
    else:
        return jsonify(result), 404

if __name__ == '__main__':
    app.run(host='0.0.0.0', port=5000, debug=True)
