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
            feedback TEXT,
            
            timestamp DATETIME DEFAULT CURRENT_TIMESTAMP
        )
    ''')
    
    # 2. Migrations: Agar purana database file (.db) use ho raha hai,
    # toh ye ensure karega ki naye columns add ho jayein bina crash kiye.
    columns_to_add = [
        ('max_knee_angle', 'REAL DEFAULT 0'),
        ('avg_speed', 'REAL DEFAULT 0'),
        ('feedback', 'TEXT'),
        ('state', "TEXT DEFAULT 'Unknown'"),
        ('district', "TEXT DEFAULT 'Unknown'"),
        ('sport_type', "TEXT DEFAULT 'Sprint'")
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