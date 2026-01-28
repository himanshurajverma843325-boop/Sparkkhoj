import cv2
import mediapipe.solutions as mp_solutions
import os
import numpy as np

mp_pose = mp_solutions.pose
mp_drawing = mp_solutions.drawing_utils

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

def analyze_and_draw_skeleton(input_video_path, output_folder, sport_type="Sprint"):
    filename = os.path.basename(input_video_path)
    output_path = os.path.join(output_folder, "analyzed_" + filename)
    
    cap = cv2.VideoCapture(input_video_path)
    width = int(cap.get(cv2.CAP_PROP_FRAME_WIDTH))
    height = int(cap.get(cv2.CAP_PROP_FRAME_HEIGHT))
    fps = cap.get(cv2.CAP_PROP_FPS)
    
    fourcc = cv2.VideoWriter_fourcc(*'mp4v')
    out = cv2.VideoWriter(output_path, fourcc, fps, (width, height))

    knee_angles = []
    # Cricket specific tracking
    bowling_angles = [] # Store angles only during delivery phase
    is_bowling_phase = False

    with mp_pose.Pose(min_detection_confidence=0.5, min_tracking_confidence=0.5) as pose:
        while cap.isOpened():
            ret, frame = cap.read()
            if not ret: break

            # Frame ko RGB mein convert karein
            rgb_frame = cv2.cvtColor(frame, cv2.COLOR_BGR2RGB)
            results = pose.process(rgb_frame)

            if results.pose_landmarks:
                # 1. Skeleton Draw Karein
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
                    
                    # Sport specific joint selection
                    if sport_type.lower() == "cricket":
                        # Track Right Arm (Shoulder, Elbow, Wrist) for bowling
                        # In a full app, we would detect left/right handedness automatically
                        p1 = [landmarks[mp_pose.PoseLandmark.RIGHT_SHOULDER.value].x, landmarks[mp_pose.PoseLandmark.RIGHT_SHOULDER.value].y]
                        p2 = [landmarks[mp_pose.PoseLandmark.RIGHT_ELBOW.value].x, landmarks[mp_pose.PoseLandmark.RIGHT_ELBOW.value].y]
                        p3 = [landmarks[mp_pose.PoseLandmark.RIGHT_WRIST.value].x, landmarks[mp_pose.PoseLandmark.RIGHT_WRIST.value].y]
                        
                        angle = calculate_angle(p1, p2, p3)
                        label = "Elbow Angle"
                        
                        # Delivery Stride Detection: Only analyze when Wrist (p3) is higher than Shoulder (p1)
                        # Note: In OpenCV/MediaPipe, Y increases downwards. So Higher means y is smaller.
                        if p3[1] < p1[1]: 
                            bowling_angles.append(angle)
                            cv2.putText(frame, "DELIVERY PHASE", (50, 100), cv2.FONT_HERSHEY_SIMPLEX, 0.8, (0, 255, 255), 2)
                            
                    else:
                        # Default to Left Leg for Sprint/Jump
                        angle = calculate_angle(hip, knee, ankle)
                        label = "Knee Angle"

                    knee_angles.append(angle)

                    # 3. Video par Angle likhna
                    cv2.putText(frame, f"{label}: {int(angle)} deg", 
                               tuple(np.multiply(knee, [width, height]).astype(int)), 
                               cv2.FONT_HERSHEY_SIMPLEX, 0.7, (255, 255, 255), 2, cv2.LINE_AA)
                    
                    # Form feedback based on angle
                    if sport_type.lower() == "sprint":
                        if angle < 140:
                            cv2.putText(frame, "LOW KNEE DRIVE", (50, 50), cv2.FONT_HERSHEY_SIMPLEX, 1, (0, 0, 255), 2)
                        else:
                            cv2.putText(frame, "GOOD FORM", (50, 50), cv2.FONT_HERSHEY_SIMPLEX, 1, (0, 255, 0), 2)

                except Exception as e:
                    # Log the error for debugging purposes instead of silently passing
                    print(f"Error processing frame: {e}")

            out.write(frame)

    cap.release()
    out.release()

    # Score calculation logic
    # Use Percentiles to handle outliers/noise (ignore top/bottom 5%)
    if knee_angles and len(knee_angles) > 10:  # Require at least 10 frames for analysis
        min_knee_angle = np.percentile(knee_angles, 5)
        max_knee_angle = np.percentile(knee_angles, 95)
    else:
        # Insufficient data or no angles detected
        min_knee_angle = 180
        max_knee_angle = 0
        final_score = 10
        strengths = ["Basic video detected"]
        improvements = ["Upload a proper performance video for accurate analysis"]
        ai_analysis = {"strengths": strengths, "improvements": improvements}
        return output_path, final_score, knee_angles, ai_analysis

    strengths = []
    improvements = []

    # --- SCORING LOGIC BASED ON SPORT ---
    sport_key = sport_type.lower()
    
    if sport_key == "sprint":
        # Sprinting Logic: Range of Motion (ROM) is key.
        # 1. Drive Phase: Lower minimum knee angle is better (heel to butt). Target ~40-50 deg.
        drive_score = 0
        if min_knee_angle <= 50:
            drive_score = 50
            strengths.append("Excellent knee drive (heel close to glute)")
        elif min_knee_angle >= 100:
            drive_score = 10
            improvements.append("Drive knees higher to generate more power")
        else:
            drive_score = 50 - ((min_knee_angle - 50) * (40/50))
            if drive_score < 30: improvements.append("Focus on lifting knees higher")

        # 2. Extension Phase: Higher maximum knee angle is better. Target ~175-180 deg.
        extension_score = 0
        if max_knee_angle >= 175:
            extension_score = 50
            strengths.append("Full leg extension achieved")
        elif max_knee_angle <= 140:
            extension_score = 10
            improvements.append("Extend leg fully during push-off")
        else:
            extension_score = 10 + ((max_knee_angle - 140) * (40/35))

        final_score = round(drive_score + extension_score, 2)

        # Additional check for range of motion
        rom = max_knee_angle - min_knee_angle
        if rom < 50:
            final_score = min(final_score, 25)
            improvements.append("Limited range of motion - perform full sprint cycle")

    elif sport_key == "squat":
        # Squat Logic
        # 1. Depth: Knee angle should be < 90 (parallel or below).
        depth_score = 0
        if min_knee_angle <= 80:
            depth_score = 50
            strengths.append("Great depth (below parallel)")
        elif min_knee_angle <= 100:
            depth_score = 40
            strengths.append("Good depth")
        else:
            depth_score = max(10, 50 - ((min_knee_angle - 100)))
            improvements.append("Go deeper (try to break parallel)")

        # 2. Extension: Should return to standing (~170-180).
        extension_score = 0
        if max_knee_angle >= 165:
            extension_score = 50
            strengths.append("Full lockout at the top")
        else:
            extension_score = max(10, (max_knee_angle / 170) * 50)
            improvements.append("Stand up fully between reps")

        final_score = round(depth_score + extension_score, 2)

    elif sport_key == "cricket":
        # Cricket Bowling Logic (Arm Straightness)
        # We only look at the angles collected during the "Delivery Phase" (bowling_angles)
        
        if bowling_angles:
            # Find the minimum angle (most bent) during the delivery stride
            min_delivery_angle = min(bowling_angles)
            max_delivery_angle = max(bowling_angles)
        else:
            # Fallback if no high-arm phase detected
            min_delivery_angle = min_knee_angle 
        
        straightness_score = 0
        if min_delivery_angle > 170:
            straightness_score = 50
            strengths.append("Perfectly straight bowling arm")
        elif min_delivery_angle > 160:
            straightness_score = 40
            strengths.append("Good arm extension")
        else:
            straightness_score = max(10, (min_delivery_angle / 160) * 40)
            improvements.append(f"Arm bent to {int(min_delivery_angle)}° during delivery (Check for chucking)")

        # Consistency score (Max angle should also be high)
        consistency_score = 50 if max_knee_angle > 175 else 30
        final_score = round(straightness_score + consistency_score, 2)

    else:
        # Generic scoring for other sports (placeholder logic)
        # Uses general mobility (ROM) as a proxy for athleticism
        rom = max_knee_angle - min_knee_angle
        final_score = round(min(100, (rom / 130) * 100), 2)
        improvements.append("Generic analysis: Focus on Range of Motion")
    
    ai_analysis = {
        "strengths": strengths,
        "improvements": improvements
    }
    
    return output_path, final_score, knee_angles, ai_analysis
