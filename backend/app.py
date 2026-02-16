from flask import Flask, request, jsonify
from flask_cors import CORS
from models import db, User, Feedback
from sentiment_model import predict_sentiment
import bcrypt
from sqlalchemy.exc import IntegrityError

app = Flask(__name__)
CORS(app)

# ---------------- CONFIG ----------------
app.config['SQLALCHEMY_DATABASE_URI'] = 'sqlite:///database.db'
app.config['SQLALCHEMY_TRACK_MODIFICATIONS'] = False

db.init_app(app)

with app.app_context():
    db.create_all()

@app.route("/")
def home():
    return "Backend is running!"


# ---------------- SIGNUP ----------------
@app.route("/signup", methods=["POST"])
def signup():
    data = request.json

    try:
        hashed_pw = bcrypt.hashpw(
            data["password"].encode("utf-8"),
            bcrypt.gensalt()
        )

        new_user = User(
            username=data["username"],
            email=data["email"],
            password=hashed_pw.decode("utf-8")
        )

        db.session.add(new_user)
        db.session.commit()

        return jsonify({"status": "success", "message": "User created successfully"})

    except IntegrityError:
        db.session.rollback()
        return jsonify({"status": "failed", "message": "Username or email already exists"}), 400

    except Exception as e:
        db.session.rollback()
        return jsonify({"status": "failed", "message": f"Error: {str(e)}"}), 500


# ---------------- LOGIN ----------------
@app.route("/login", methods=["POST"])
def login():
    data = request.json
    user = User.query.filter_by(username=data["username"]).first()

    if user and bcrypt.checkpw(
        data["password"].encode("utf-8"),
        user.password.encode("utf-8")
    ):
        return jsonify({"status": "success", "user_id": user.id})

    return jsonify({"status": "failed", "message": "Invalid username or password"}), 401


# ---------------- FEEDBACK ----------------
@app.route("/feedback", methods=["POST"])
def feedback():
    data = request.json

    try:
        sentiment = predict_sentiment(data["comment"])

        new_feedback = Feedback(
            user_id=data["user_id"],
            rating=data["rating"],
            comment=data["comment"],
            sentiment=sentiment
        )

        db.session.add(new_feedback)
        db.session.commit()

        return jsonify({"status": "success", "message": "Feedback submitted", "sentiment": sentiment})

    except Exception as e:
        db.session.rollback()
        return jsonify({"status": "failed", "message": f"Error: {str(e)}"}), 500


# ---------------- ADMIN LOGIN ----------------
@app.route("/admin/login", methods=["POST"])
def admin_login():
    data = request.json
    if data["username"] == "admin" and data["password"] == "admin123":
        return jsonify({"status": "success"})
    return jsonify({"status": "failed", "message": "Invalid admin credentials"}), 401


# ---------------- ADMIN FEEDBACK LIST ----------------
@app.route("/admin/feedbacks", methods=["GET"])
def get_feedbacks():
    feedbacks = Feedback.query.all()

    result = []

    for f in feedbacks:
        user = User.query.get(f.user_id)

        result.append({
            "username": user.username if user else "Unknown",
            "rating": f.rating,
            "comment": f.comment,
            "sentiment": f.sentiment
        })

    positive = sum(1 for f in feedbacks if f.sentiment == "positive")
    negative = sum(1 for f in feedbacks if f.sentiment == "negative")
    neutral = sum(1 for f in feedbacks if f.sentiment == "neutral")

    return jsonify({
        "feedbacks": result,
        "summary": {
            "total": len(feedbacks),
            "positive": positive,
            "negative": negative,
            "neutral": neutral
        }
    })


if __name__ == "__main__":
    app.run(port=5000, debug=True)
