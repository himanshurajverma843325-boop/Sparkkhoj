import json
from flask import Flask, request, jsonify, send_from_directory
from flask_cors import CORS
import os
import sqlite3
import shutil
import database as db

try:
    from analyzer import analyze_and_draw_skeleton
    ANALYZER_AVAILABLE = True
except ImportError:
    ANALYZER_AVAILABLE = False
    print("Warning: AI analyzer not available, using mock analysis")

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
            print(f"ERROR: File not found: {json_path}")
            return {"states": []}

        with open(json_path, 'r', encoding='utf-8') as f:
            data = json.load(f)
            print(f"Success: {len(data['states'])} states loaded.")
            return data
    except Exception as e:
        print(f"Error loading JSON: {e}")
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
        # 1. Handle Single Video Upload (Frontend se 'video' key aati hai)
        if 'video' not in request.files:
            return jsonify({"status": "Error", "message": "Video file is required"}), 400
            
        file = request.files['video']
        
        name = request.form.get('name', 'Athlete')
        state = request.form.get('state', 'Unknown')
        district = request.form.get('district', 'Unknown')
        sport_type = request.form.get('sport_type', 'Sprint') 
        
        # 2. Save Video
        input_path = os.path.join(UPLOAD_FOLDER, file.filename)
        file.save(input_path)

        # 3. AI Analysis & Score Generation
        if ANALYZER_AVAILABLE:
            analyzed_path, final_score, knee_angles, ai_analysis = analyze_and_draw_skeleton(input_path, STATIC_ANALYZED, sport_type)
        else:
            # Mock analysis when AI is not available
            analyzed_path = os.path.join(STATIC_ANALYZED, file.filename)
            shutil.copy(input_path, analyzed_path)
            # Generate score based on sport type (mock performance-based scoring)
            if sport_type.lower() == 'sprint':
                final_score = 65.0  # Lower for poor form mock
            elif sport_type.lower() == 'long-jump':
                final_score = 72.5
            elif sport_type.lower() == 'high-jump':
                final_score = 58.0
            elif sport_type.lower() == 'cricket':
                final_score = 45.0
            else:
                final_score = 60.0
            knee_angles = [110, 125, 135, 145]
            ai_analysis = {"strengths": ["Basic movement detected"], "improvements": ["Need proper form analysis"]}
        
        # 4. Prepare Response Data
        video_filename = os.path.basename(analyzed_path)
        relative_url = f"static/videos/{video_filename}"

        knee_angles_json = json.dumps(knee_angles)
        ai_analysis_json = json.dumps(ai_analysis)

        # 4. Save to Database
        conn = sqlite3.connect(os.path.join(BASE_DIR, 'sparkkhoj.db'))
        cursor = conn.execute('''
            INSERT INTO athletes (name, score, video_path, sport_type, state, district, knee_angles_json, ai_analysis) 
            VALUES (?, ?, ?, ?, ?, ?, ?, ?)
        ''', (name, final_score, relative_url, sport_type, state, district, knee_angles_json, ai_analysis_json))
        new_id = cursor.lastrowid
        conn.commit()
        conn.close()

        return jsonify({
            "status": "Success", 
            "id": new_id,
            "score": final_score, 
            "video_url": relative_url,
            "knee_angles": knee_angles,
            "ai_analysis": ai_analysis
        })
    except Exception as e:
        print(f"Detailed Error: {str(e)}")
        return jsonify({"status": "Error", "message": str(e)}), 500

@app.route('/leaderboard', methods=['GET'])
def get_leaderboard():
    # Filters: level (national, state, district) and region name
    level = request.args.get('level', 'national')
    region = request.args.get('region', '')

    try:
        conn = sqlite3.connect(os.path.join(BASE_DIR, 'sparkkhoj.db'))
        conn.row_factory = sqlite3.Row
        
        query = "SELECT * FROM athletes"
        params = []

        if level == 'state' and region:
            query += " WHERE state = ?"
            params.append(region)
        elif level == 'district' and region:
            query += " WHERE district = ?"
            params.append(region)
            
        query += " ORDER BY score DESC LIMIT 50"
        
        athletes = conn.execute(query, params).fetchall()
        conn.close()
        return jsonify([dict(row) for row in athletes])
    except Exception as e:
        return jsonify([])

@app.route('/static/videos/<path:filename>')
def serve_video(filename):
    return send_from_directory(STATIC_ANALYZED, filename)

@app.route('/dashboard/<name>')
def dashboard(name):
    conn = sqlite3.connect(os.path.join(BASE_DIR, 'sparkkhoj.db'))
    conn.row_factory = sqlite3.Row

    rows = conn.execute(
        "SELECT * FROM athletes WHERE name=? ORDER BY id DESC",
        (name,)
    ).fetchall()

    video_count = len(rows)

    # Calculate rank based on highest score
    rank = None
    if rows:
        max_score = max(row['score'] for row in rows)
        # Count users with higher score + 1 for position
        higher_count = conn.execute(
            "SELECT COUNT(*) FROM athletes WHERE score > ?",
            (max_score,)
        ).fetchone()[0]
        rank = higher_count + 1

    conn.close()
    return jsonify({
        "stats": {
            "video_count": video_count,
            "rank": rank
        },
        "history": [dict(r) for r in rows]
    })

@app.route('/athlete/<int:id>', methods=['GET'])
def get_athlete_by_id(id):
    try:
        conn = sqlite3.connect(os.path.join(BASE_DIR, 'sparkkhoj.db'))
        conn.row_factory = sqlite3.Row
        row = conn.execute("SELECT * FROM athletes WHERE id=?", (id,)).fetchone()
        conn.close()
        if row:
            athlete_data = dict(row)
            # Parse JSON string back to list
            if athlete_data.get('knee_angles_json'):
                athlete_data['knee_angles'] = json.loads(athlete_data['knee_angles_json'])
            else:
                athlete_data['knee_angles'] = []
            
            if athlete_data.get('ai_analysis'):
                athlete_data['ai_analysis'] = json.loads(athlete_data['ai_analysis'])

            return jsonify(athlete_data)
        else:
            return jsonify({"status": "Error", "message": "Athlete not found"}), 404
    except Exception as e:
        return jsonify({"status": "Error", "message": str(e)}), 500

@app.route('/feedback/<int:id>', methods=['POST'])
def add_feedback(id):
    try:
        data = request.json
        feedback = data.get('feedback', '')
        
        conn = sqlite3.connect(os.path.join(BASE_DIR, 'sparkkhoj.db'))
        conn.execute("UPDATE athletes SET feedback = ? WHERE id = ?", (feedback, id))
        conn.commit()
        conn.close()
        
        return jsonify({"status": "Success", "message": "Feedback updated"})
    except Exception as e:
        return jsonify({"status": "Error", "message": str(e)}), 500

@app.route('/login', methods=['POST'])
def login():
    try:
        data = request.json
        username = data.get('username')
        password = data.get('password')
        
        # Simple check (In production, use hashed passwords!)
        conn = sqlite3.connect(os.path.join(BASE_DIR, 'sparkkhoj.db'))
        conn.row_factory = sqlite3.Row
        user = conn.execute("SELECT * FROM users WHERE username=?", (username,)).fetchone()
        conn.close()
        
        if user and user['password'] == password:
            return jsonify({
                "status": "Success",
                "user": {
                    "username": user['username'],
                    "role": user['role']
                }
            })
        else:
            return jsonify({"status": "Error", "message": "Invalid credentials"}), 401
    except Exception as e:
        return jsonify({"status": "Error", "message": str(e)}), 500

@app.route('/signup', methods=['POST'])
def signup():
    try:
        data = request.json
        username = data.get('username')
        password = data.get('password')
        role = data.get('role', 'athlete') # Default to athlete
        
        conn = sqlite3.connect(os.path.join(BASE_DIR, 'sparkkhoj.db'))
        try:
            conn.execute("INSERT INTO users (username, password, role) VALUES (?, ?, ?)", (username, password, role))
            conn.commit()
            return jsonify({"status": "Success", "message": "User created successfully"})
        except sqlite3.IntegrityError:
            return jsonify({"status": "Error", "message": "Username already exists"}), 400
        finally:
            conn.close()
    except Exception as e:
        return jsonify({"status": "Error", "message": str(e)}), 500

@app.route('/pro-video/<sport_type>', methods=['GET'])
def get_pro_video(sport_type):
    try:
        conn = sqlite3.connect(os.path.join(BASE_DIR, 'sparkkhoj.db'))
        conn.row_factory = sqlite3.Row
        # Case insensitive search
        row = conn.execute("SELECT * FROM pro_videos WHERE lower(sport_type)=?", (sport_type.lower(),)).fetchone()
        conn.close()
        
        if row:
            return jsonify(dict(row))
        else:
            return jsonify({"video_path": "", "athlete_name": "Unknown"})
    except Exception as e:
        return jsonify({"status": "Error", "message": str(e)}), 500

@app.route('/coach/athletes', methods=['GET'])
def get_coach_athletes():
    try:
        conn = sqlite3.connect(os.path.join(BASE_DIR, 'sparkkhoj.db'))
        conn.row_factory = sqlite3.Row
        # Fetch latest 50 submissions
        rows = conn.execute("SELECT * FROM athletes ORDER BY timestamp DESC LIMIT 50").fetchall()
        conn.close()
        return jsonify([dict(r) for r in rows])
    except Exception as e:
        return jsonify({"status": "Error", "message": str(e)}), 500

if __name__ == '__main__':
    db.init_db() 
    app.run(host='0.0.0.0', port=5000, debug=True)
