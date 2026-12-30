
from flask import Flask, render_template, jsonify, request
from database import (
    create_tables,
    insert_products,
    get_products,
    save_order
)

app = Flask(__name__)

# Initialize database
create_tables()
insert_products()


@app.route("/")
def home():
    return render_template("index.html")


@app.route("/api/products")
def products():
    all_products = get_products()

    product_list = []

    for product in all_products:
        product_list.append({
            "id": product[0],
            "name": product[1],
            "price": product[2]
        })

    return jsonify(product_list)


@app.route("/api/orders", methods=["POST"])
def create_order():

    data = request.get_json(silent=True)

    if not isinstance(data, dict):
        return jsonify({"error": "Invalid request"}), 400

    cart = data.get("cart")

    if not isinstance(cart, list) or not cart:
        return jsonify({"error": "Your cart is empty"}), 400

    try:
        order_id, total = save_order(cart)

        return jsonify({
            "message": "Order saved successfully!",
            "order_id": order_id,
            "total": total
        })

    except (ValueError, TypeError, KeyError):
        return jsonify({"error": "Invalid order information"}), 400

    except Exception:
        app.logger.exception("Could not save order")
        return jsonify({"error": "Could not save order"}), 500


if __name__ == "__main__":
    app.run(debug=True)
