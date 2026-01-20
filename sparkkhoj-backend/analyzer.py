import cv2
import mediapipe as mp
import os
import numpy as np

mp_pose = mp.solutions.pose
mp_drawing = mp.solutions.drawing_utils

# --- Naya Function: 3 points ke beech ka angle nikalne ke liye ---
def calculate_angle(a, b, c):
    a = np.array(a) # First point (e.g., Hip)
    b = np.array(b) # Mid point (e.g., Knee)
    c = np.array(c) # End point (e.g., Ankle)
    
    radians = np.arctan2(c[1]-b[1], c[0]-b[0]) - np.arctan2(a[1]-b[1], a[0]-b[0])
    angle = np.abs(radians*180.0/np.pi)
    
    if angle > 180.0:
        angle = 360-angle
        
    return angle

def analyze_and_draw_skeleton(input_video_path, output_folder):
    filename = os.path.basename(input_video_path)
    output_path = os.path.join(output_folder, "analyzed_" + filename)
    
    cap = cv2.VideoCapture(input_video_path)
    width = int(cap.get(cv2.CAP_PROP_FRAME_WIDTH))
    height = int(cap.get(cv2.CAP_PROP_FRAME_HEIGHT))
    fps = cap.get(cv2.CAP_PROP_FPS)
    
    fourcc = cv2.VideoWriter_fourcc(*'mp4v')
    out = cv2.VideoWriter(output_path, fourcc, fps, (width, height))

    with mp_pose.Pose(min_detection_confidence=0.5, min_tracking_confidence=0.5) as pose:
        while cap.isOpened():
            ret, frame = cap.read()
            if not ret: break

            # Frame ko RGB mein convert karein
            rgb_frame = cv2.cvtColor(frame, cv2.COLOR_BGR2RGB)
            results = pose.process(rgb_frame)

            if results.pose_landmarks:
                # 1. Skeleton Draw Karein (Purana Code)
                mp_drawing.draw_landmarks(frame, results.pose_landmarks, mp_pose.POSE_CONNECTIONS,
                                        mp_drawing.DrawingSpec(color=(245,117,66), thickness=2, circle_radius=2),
                                        mp_drawing.DrawingSpec(color=(245,66,230), thickness=2, circle_radius=2))

                # 2. Angle Calculation (Naya Logic)
                try:
                    landmarks = results.pose_landmarks.landmark
                    
                    # Points nikalna: Hip, Knee, Ankle
                    hip = [landmarks[mp_pose.PoseLandmark.LEFT_HIP.value].x, landmarks[mp_pose.PoseLandmark.LEFT_HIP.value].y]
                    knee = [landmarks[mp_pose.PoseLandmark.LEFT_KNEE.value].x, landmarks[mp_pose.PoseLandmark.LEFT_KNEE.value].y]
                    ankle = [landmarks[mp_pose.PoseLandmark.LEFT_ANKLE.value].x, landmarks[mp_pose.PoseLandmark.LEFT_ANKLE.value].y]
                    
                    angle = calculate_angle(hip, knee, ankle)

                    # 3. Video par Angle likhna
                    cv2.putText(frame, f"Knee Angle: {int(angle)} deg", 
                               tuple(np.multiply(knee, [width, height]).astype(int)), 
                               cv2.FONT_HERSHEY_SIMPLEX, 0.7, (255, 255, 255), 2, cv2.LINE_AA)
                    
                    # Form feedback based on angle
                    if angle < 140:
                        cv2.putText(frame, "LOW KNEE DRIVE", (50, 50), cv2.FONT_HERSHEY_SIMPLEX, 1, (0, 0, 255), 2)
                    else:
                        cv2.putText(frame, "GOOD FORM", (50, 50), cv2.FONT_HERSHEY_SIMPLEX, 1, (0, 255, 0), 2)

                except Exception as e:
                    pass

            out.write(frame)

    cap.release()
    out.release()
    
    # Score calculation logic (Aap isse real metrics se link kar sakte hain)
    final_score = 88.5 
    
    return output_path, final_score