import os
import sqlite3
from flask import Flask, render_template, request, jsonify, session
from dotenv import load_dotenv

load_dotenv()

app = Flask(__name__)
app.secret_key = os.getenv('SECRET_KEY', 'dev-secret-key-change-in-production')

DATABASE = 'scores.db'

def get_db():
    conn = sqlite3.connect(DATABASE)
    conn.row_factory = sqlite3.Row
    return conn

def init_db():
    conn = get_db()
    conn.execute('''
        CREATE TABLE IF NOT EXISTS scores (
            id INTEGER PRIMARY KEY AUTOINCREMENT,
            initials TEXT NOT NULL,
            score INTEGER NOT NULL,
            created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
        )
    ''')
    conn.commit()
    conn.close()

init_db()

@app.route('/')
def index():
    return render_template('index.html')

@app.route('/score', methods=['POST'])
def save_score():
    data = request.get_json()
    initials = data.get('initials', '').strip().upper()[:3]
    score = data.get('score', 0)
    if not initials or not isinstance(score, int):
        return jsonify({'error': 'Invalid data'}), 400
    conn = get_db()
    conn.execute('INSERT INTO scores (initials, score) VALUES (?, ?)', (initials, score))
    conn.commit()
    conn.close()
    return jsonify({'success': True})

@app.route('/leaderboard')
def leaderboard():
    conn = get_db()
    rows = conn.execute('SELECT initials, score FROM scores ORDER BY score DESC LIMIT 10').fetchall()
    conn.close()
    return jsonify([dict(row) for row in rows])

if __name__ == '__main__':
    app.run(debug=True)
# fix later
