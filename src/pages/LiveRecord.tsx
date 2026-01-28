import { useRef, useState, useEffect } from "react";
import axios from "axios";
import { Pose, POSE_CONNECTIONS } from "@mediapipe/pose";
import { Camera } from "@mediapipe/camera_utils";
import { drawConnectors, drawLandmarks } from "@mediapipe/drawing_utils";

export default function LiveRecord() {
  const videoRef = useRef(null);
  const canvasRef = useRef(null);
  const mediaRecorder = useRef(null);
  const [recording, setRecording] = useState(false);
  const [pose, setPose] = useState(null);
  const [camera, setCamera] = useState(null);
  const [angle, setAngle] = useState(0);
  const [feedback, setFeedback] = useState("");
  const chunks = useRef([]);

  const calculateAngle = (a, b, c) => {
    const radians = Math.atan2(c[1] - b[1], c[0] - b[0]) - Math.atan2(a[1] - b[1], a[0] - b[0]);
    let angle = Math.abs((radians * 180.0) / Math.PI);
    if (angle > 180.0) angle = 360 - angle;
    return angle;
  };

  const onResults = (results) => {
    console.log("onResults called");
    const canvasElement = canvasRef.current;
    const canvasCtx = canvasElement.getContext("2d");

    canvasCtx.save();
    canvasCtx.clearRect(0, 0, canvasElement.width, canvasElement.height);
    canvasCtx.drawImage(results.image, 0, 0, canvasElement.width, canvasElement.height);

    console.log("Pose results received:", results.poseLandmarks ? "Landmarks detected" : "No landmarks");

    if (results.poseLandmarks) {
      drawConnectors(canvasCtx, results.poseLandmarks, POSE_CONNECTIONS, {
        color: "#00FF00",
        lineWidth: 4,
      });
      drawLandmarks(canvasCtx, results.poseLandmarks, {
        color: "#FF0000",
        lineWidth: 2,
      });

      // Calculate knee angle for sprint
      try {
        const landmarks = results.poseLandmarks;
        const hip = [landmarks[23].x * canvasElement.width, landmarks[23].y * canvasElement.height]; // left hip
        const knee = [landmarks[25].x * canvasElement.width, landmarks[25].y * canvasElement.height]; // left knee
        const ankle = [landmarks[27].x * canvasElement.width, landmarks[27].y * canvasElement.height]; // left ankle

        const kneeAngle = calculateAngle(hip, knee, ankle);
        setAngle(kneeAngle);

        if (kneeAngle < 140) {
          setFeedback("LOW KNEE DRIVE");
        } else {
          setFeedback("GOOD FORM");
        }

        canvasCtx.fillStyle = "white";
        canvasCtx.font = "20px Arial";
        canvasCtx.fillText(`Knee Angle: ${Math.round(kneeAngle)}°`, knee[0] + 10, knee[1] - 10);
        canvasCtx.fillText(feedback, 50, 50);
      } catch (e) {
        console.error("Error calculating angle:", e);
      }
    }

    canvasCtx.restore();
  };

  const startCamera = async () => {
    try {
      const stream = await navigator.mediaDevices.getUserMedia({
        video: { width: 640, height: 480 },
        audio: false
      });
      videoRef.current.srcObject = stream;
      await videoRef.current.play();

      const poseInstance = new Pose({
        locateFile: (file) => {
          return `https://cdn.jsdelivr.net/npm/@mediapipe/pose/${file}`;
        },
      });
      poseInstance.setOptions({
        modelComplexity: 1,
        smoothLandmarks: true,
        enableSegmentation: false,
        smoothSegmentation: false,
        minDetectionConfidence: 0.1,
        minTrackingConfidence: 0.1,
      });
      poseInstance.onResults(onResults);

      await poseInstance.initialize();
      console.log("Pose initialized successfully");

      const cameraInstance = new Camera(videoRef.current, {
        onFrame: async () => {
          await poseInstance.send({ image: videoRef.current });
        },
        width: 640,
        height: 480,
      });
      console.log("Starting camera instance");
      cameraInstance.start();
      console.log("Camera started successfully");

      setPose(poseInstance);
      setCamera(cameraInstance);
      console.log("Camera and pose detection started successfully");
    } catch (error) {
      console.error("Error starting camera or pose detection:", error);
      alert("Error accessing camera or initializing pose detection: " + error.message);
    }
  };

  const startRecording = () => {
    if (!videoRef.current.srcObject) {
      alert("Camera not started. Please start camera first.");
      return;
    }
    try {
      mediaRecorder.current = new MediaRecorder(videoRef.current.srcObject, {
        mimeType: 'video/webm;codecs=vp8'
      });
    } catch (e) {
      console.error("MediaRecorder with vp8 failed, trying default:", e);
      // Fallback if vp8 not supported
      mediaRecorder.current = new MediaRecorder(videoRef.current.srcObject);
    }
    mediaRecorder.current.ondataavailable = e => {
      console.log("Chunk received, size:", e.data.size);
      chunks.current.push(e.data);
    };
    mediaRecorder.current.onstop = async () => {
      console.log("Recording stopped, chunks:", chunks.current.length);
      if (chunks.current.length === 0) {
        alert("No video data recorded. Please check camera and try again.");
        setRecording(false);
        return;
      }

      const blob = new Blob(chunks.current, { type: "video/webm" });
      const file = new File([blob], "live.webm");
      console.log("Blob size:", blob.size);

      const form = new FormData();
      form.append("video", file);
      form.append("sport_type", "Sprint");

      try {
        const res = await axios.post(
          "http://localhost:5000/upload",
          form
        );
        alert("Score: " + res.data.score);
      } catch (error) {
        console.error("Upload failed:", error);
        alert("Upload failed: " + error.message);
      } finally {
        chunks.current = [];
        setRecording(false);
      }
    };
    mediaRecorder.current.start();
    console.log("MediaRecorder started");
    setRecording(true);
  };

  const stopRecording = () => {
    if (mediaRecorder.current) {
      mediaRecorder.current.stop();
    }
  };

  useEffect(() => {
    return () => {
      if (camera) camera.stop();
    };
  }, [camera]);

  return (
    <div>
      <div style={{ position: "relative" }}>
        <video ref={videoRef} autoPlay style={{ display: "none" }} />
        <canvas ref={canvasRef} width={640} height={480} />
      </div>
      <button onClick={startCamera}>Start Camera</button>
      {!recording
        ? <button onClick={startRecording}>Record</button>
        : <button onClick={stopRecording}>Stop</button>}
      <p>Current Knee Angle: {Math.round(angle)}°</p>
      <p>Feedback: {feedback}</p>
    </div>
  );
}
