import sqlite3

DATABASE = 'sparkkhoj.db'

def init_db():
    conn = sqlite3.connect(DATABASE)
    cursor = conn.cursor()
    
    # 1. Athletes table create karna (saare columns ke saath)
    cursor.execute('''
        CREATE TABLE IF NOT EXISTS athletes (
            id INTEGER PRIMARY KEY AUTOINCREMENT,
            name TEXT NOT NULL,
            state TEXT NOT NULL,
            district TEXT NOT NULL,
            score REAL NOT NULL,
            video_path TEXT,
            sport_type TEXT DEFAULT 'Sprint',
            
            -- AI Metrics
            max_knee_angle REAL DEFAULT 0,
            avg_speed REAL DEFAULT 0,
            knee_angles_json TEXT,
            ai_analysis TEXT,
            feedback TEXT,
            
            timestamp DATETIME DEFAULT CURRENT_TIMESTAMP
        )
    ''')

    # 2. Users table (Coach/Admin login ke liye)
    cursor.execute('''
        CREATE TABLE IF NOT EXISTS users (
            id INTEGER PRIMARY KEY AUTOINCREMENT,
            username TEXT UNIQUE NOT NULL,
            password TEXT NOT NULL,
            role TEXT DEFAULT 'coach'
        )
    ''')

    # 3. Pro Videos table (Comparison ke liye)
    cursor.execute('''
        CREATE TABLE IF NOT EXISTS pro_videos (
            id INTEGER PRIMARY KEY AUTOINCREMENT,
            sport_type TEXT UNIQUE NOT NULL,
            video_path TEXT NOT NULL,
            athlete_name TEXT
        )
    ''')
    
    # Seed Data (Example)
    cursor.execute("SELECT count(*) FROM pro_videos")
    if cursor.fetchone()[0] == 0:
        cursor.execute("INSERT INTO pro_videos (sport_type, video_path, athlete_name) VALUES (?, ?, ?)", 
                       ('sprint', 'static/videos/pro_sprint.mp4', 'Usain Bolt'))
        cursor.execute("INSERT INTO pro_videos (sport_type, video_path, athlete_name) VALUES (?, ?, ?)", 
                       ('cricket', 'static/videos/pro_bowling.mp4', 'Brett Lee'))
    
    # 4. Migrations: Agar purana database file (.db) use ho raha hai,
    # toh ye ensure karega ki naye columns add ho jayein bina crash kiye.
    columns_to_add = [
        ('max_knee_angle', 'REAL DEFAULT 0'),
        ('avg_speed', 'REAL DEFAULT 0'),
        ('feedback', 'TEXT'),
        ('state', "TEXT DEFAULT 'Unknown'"),
        ('district', "TEXT DEFAULT 'Unknown'"),
        ('sport_type', "TEXT DEFAULT 'Sprint'"),
        ('knee_angles_json', "TEXT"),
        ('ai_analysis', "TEXT")
    ]
    
    for column_name, column_type in columns_to_add:
        try:
            cursor.execute(f'ALTER TABLE athletes ADD COLUMN {column_name} {column_type}')
            print(f"Column {column_name} added successfully.")
        except sqlite3.OperationalError:
            # Iska matlab column pehle se hai, toh skip karein
            pass
        
    conn.commit()
    conn.close()
    print("Database Initialized Successfully.")

if __name__ == "__main__":
    init_db()