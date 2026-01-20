import json
from flask import Flask, request, jsonify, send_from_directory
from flask_cors import CORS
import os
import sqlite3
import database as db
from analyzer import analyze_and_draw_skeleton

app = Flask(__name__)
CORS(app, resources={r"/*": {"origins": "*"}}) 

# Folder setup
BASE_DIR = os.path.dirname(os.path.abspath(__file__))
UPLOAD_FOLDER = os.path.join(BASE_DIR, 'uploads')
STATIC_ANALYZED = os.path.join(BASE_DIR, 'static/videos')

os.makedirs(UPLOAD_FOLDER, exist_ok=True)
os.makedirs(STATIC_ANALYZED, exist_ok=True)

# --- Real India Data Loader ---
def load_india_data():
    json_path = os.path.join(BASE_DIR, 'india_data.json')
    try:
        if not os.path.exists(json_path):
            print(f"❌ ERROR: File nahi mili: {json_path}")
            return {"states": []}
            
        with open(json_path, 'r', encoding='utf-8') as f:
            data = json.load(f)
            print(f"✅ Success: {len(data['states'])} states loaded.")
            return data
    except Exception as e:
        print(f"❌ Error loading JSON: {e}")
        return {"states": []}

INDIA_DATA = load_india_data()

@app.route('/')
def home():
    return "SparkKhoj AI Backend is Running!"

@app.route('/states', methods=['GET'])
def get_states():
    try:
        states = [s['state'] for s in INDIA_DATA['states']]
        return jsonify(sorted(states))
    except Exception as e:
        return jsonify({"status": "Error", "message": str(e)}), 500

@app.route('/districts/<state_name>', methods=['GET'])
def get_districts(state_name):
    try:
        for s in INDIA_DATA['states']:
            if s['state'] == state_name:
                return jsonify(sorted(s['districts']))
        return jsonify([])
    except Exception as e:
        return jsonify({"status": "Error", "message": str(e)}), 500

# --- UPDATED UPLOAD ROUTE FOR FITNESS + SPORT ---
@app.route('/upload', methods=['POST'])
def upload():
    try:
        # Check for both files
        if 'fitness_video' not in request.files or 'sport_video' not in request.files:
            return jsonify({"status": "Error", "message": "Both Fitness and Sport videos are required"}), 400
            
        fitness_file = request.files['fitness_video']
        sport_file = request.files['sport_video']
        
        name = request.form.get('name', 'Athlete')
        state = request.form.get('state', 'Unknown')
        district = request.form.get('district', 'Unknown')
        sport_type = request.form.get('sport_type', 'Sprint') 
        
        # 1. Save and Analyze Fitness Video
        fitness_input = os.path.join(UPLOAD_FOLDER, f"fit_{fitness_file.filename}")
        fitness_file.save(fitness_input)
        _, fitness_score = analyze_and_draw_skeleton(fitness_input, STATIC_ANALYZED)

        # 2. Save and Analyze Sport Video
        sport_input = os.path.join(UPLOAD_FOLDER, f"sport_{sport_file.filename}")
        sport_file.save(sport_input)
        analyzed_path, sport_score = analyze_and_draw_skeleton(sport_input, STATIC_ANALYZED)
        
        # 3. Calculate FINAL COMBINED SCORE
        # Logic: 40% Fitness + 60% Sports Technique
        final_score = round((fitness_score * 0.4) + (sport_score * 0.6), 2)

        # Frontend ke liye path
        video_filename = os.path.basename(analyzed_path)
        relative_url = f"static/videos/{video_filename}"

        # 4. Save to Database
        conn = sqlite3.connect(os.path.join(BASE_DIR, 'sparkkhoj.db'))
        conn.execute('''
            INSERT INTO athletes (name, score, video_path, sport_type, state, district) 
            VALUES (?, ?, ?, ?, ?, ?)
        ''', (name, final_score, relative_url, sport_type, state, district))
        conn.commit()
        conn.close()

        return jsonify({
            "status": "Success", 
            "score": final_score, 
            "fitness_score": fitness_score,
            "sport_score": sport_score,
            "video_url": relative_url
        })
    except Exception as e:
        print(f"Detailed Error: {str(e)}")
        return jsonify({"status": "Error", "message": str(e)}), 500

@app.route('/leaderboard', methods=['GET'])
def get_leaderboard():
    try:
        conn = sqlite3.connect(os.path.join(BASE_DIR, 'sparkkhoj.db'))
        conn.row_factory = sqlite3.Row
        athletes = conn.execute('SELECT * FROM athletes ORDER BY score DESC LIMIT 10').fetchall()
        conn.close()
        return jsonify([dict(row) for row in athletes])
    except Exception as e:
        return jsonify([])

@app.route('/static/videos/<path:filename>')
def serve_video(filename):
    return send_from_directory(STATIC_ANALYZED, filename)

if __name__ == '__main__':
    db.init_db() 
    app.run(host='0.0.0.0', port=5000, debug=True)