import { useState, useRef, useEffect } from 'react';
import { jwtDecode } from 'jwt-decode';
import style from './style/Shipin.module.css'


interface token {
    exp: number
    iat: number
    userId: string
  }

export default function Shipin() {
  const [callStatus, setCallStatus] = useState<'waiting' | 'accepted' | 'ended'>('waiting');
  const localVideoRef = useRef<HTMLVideoElement>(null);
  const remoteVideoRef = useRef<HTMLVideoElement>(null);
  const peerConnectionRef = useRef<RTCPeerConnection | null>(null);
  const socketRef = useRef<WebSocket | null>(null);
  const [myId, setMyId] = useState<string>('');
  const [otherId, setOtherId] = useState<string>('');
  

  // 初始化WebSocket和身份
  useEffect(() => {
    const user: token = jwtDecode(localStorage.getItem('token') as string)
    // 优先 callFrom（被叫），否则 callTo（主叫）
    const other = localStorage.getItem('callFrom') || localStorage.getItem('callTo') || '';
    setMyId(user.userId);
    setOtherId(other);

    const ws = new WebSocket('ws://localhost:3000');
    socketRef.current = ws;

    ws.onopen = () => {
      ws.send(JSON.stringify({ type: 'login', id: user.userId }));
    };

    ws.onmessage = async (event) => {
      const msg = JSON.parse(event.data);
      if (msg.type === 'SP') {
        setCallStatus('waiting');
      }
      if (msg.type === 'offer') {
        await handleReceiveOffer(msg.sdp, msg.from);
      }
      if (msg.type === 'answer') {
        await handleReceiveAnswer(msg.sdp);
      }
      if (msg.type === 'candidate') {
        await handleReceiveCandidate(msg.candidate);
      }
    };

    return () => {
      ws.close();
      peerConnectionRef.current?.close();
    }
  }, []);

  // 发起方：点击电话后自动发起
  useEffect(() => {
    if (localStorage.getItem('callTo')) {
      startCall();
      localStorage.removeItem('callTo');
    }
  }, []);

  // 接收方：点击接听
  const handleAccept = async () => {
    setCallStatus('accepted');
    // 等待 offer 到来后 handleReceiveOffer 会自动处理
  };

  // 发起方：创建 offer
  const startCall = async () => {
    setCallStatus('accepted');
    const localStream = await navigator.mediaDevices.getUserMedia({ video: true, audio: true });
    if (localVideoRef.current) localVideoRef.current.srcObject = localStream;

    const pc = new RTCPeerConnection({ iceServers: [{ urls: 'stun:stun.l.google.com:19302' }] });
    peerConnectionRef.current = pc;
    localStream.getTracks().forEach(track => pc.addTrack(track, localStream));

    pc.onicecandidate = (event) => {
      if (event.candidate) {
        socketRef.current?.send(JSON.stringify({
          type: 'candidate',
          candidate: event.candidate,
          to: otherId,
          from: myId
        }));
      }
    };

    pc.ontrack = (event) => {
      if (remoteVideoRef.current) remoteVideoRef.current.srcObject = event.streams[0];
    };

    const offer = await pc.createOffer();
    await pc.setLocalDescription(offer);

    socketRef.current?.send(JSON.stringify({
      type: 'offer',
      sdp: offer,
      to: otherId,
      from: myId
    }));
  };

  // 接收方：收到 offer
  const handleReceiveOffer = async (offer: any, from: any) => {
    setOtherId(from);
    setCallStatus('accepted');
    const localStream = await navigator.mediaDevices.getUserMedia({ video: true, audio: true });
    if (localVideoRef.current) localVideoRef.current.srcObject = localStream;

    const pc = new RTCPeerConnection({ iceServers: [{ urls: 'stun:stun.l.google.com:19302' }] });
    peerConnectionRef.current = pc;
    localStream.getTracks().forEach(track => pc.addTrack(track, localStream));

    pc.onicecandidate = (event) => {
      if (event.candidate) {
        socketRef.current?.send(JSON.stringify({
          type: 'candidate',
          candidate: event.candidate,
          to: from,
          from: myId
        }));
      }
    };

    pc.ontrack = (event) => {
      if (remoteVideoRef.current) remoteVideoRef.current.srcObject = event.streams[0];
    };

    await pc.setRemoteDescription(new RTCSessionDescription(offer));
    const answer = await pc.createAnswer();
    await pc.setLocalDescription(answer);

    socketRef.current?.send(JSON.stringify({
      type: 'answer',
      sdp: answer,
      to: from,
      from: myId
    }));
  };

  // 双方都要处理 answer/candidate
  const handleReceiveAnswer = async (answer: any) => {
    await peerConnectionRef.current?.setRemoteDescription(new RTCSessionDescription(answer));
  };
  const handleReceiveCandidate = async (candidate: any) => {
    await peerConnectionRef.current?.addIceCandidate(new RTCIceCandidate(candidate));
  };

  // 挂断
  const handleReject = () => {
    setCallStatus('ended');
    peerConnectionRef.current?.close();
    // 可通过WebSocket通知对方挂断
  };

  return (
    <div className={style.container}>
    {/* 对方视频全屏 */}
    <video ref={remoteVideoRef} autoPlay className={style.remoteVideo} />

    {/* 自己视频悬浮右上角 */}
    <video ref={localVideoRef} autoPlay muted className={style.localVideo} />

    {/* 状态文本 */}
    <div className={style.statusText}>
      {callStatus === 'waiting' && '有来电请求...'}
      {callStatus === 'accepted' && '通话中...'}
      {callStatus === 'ended' && '通话已挂断'}
    </div>

    {/* 按钮组 */}
    {callStatus === 'waiting' && (
      <div className={style.buttonGroup}>
        <button className={`${style.roundBtn} ${style.accept}`} onClick={handleAccept}>✔</button>
        <button className={`${style.roundBtn} ${style.reject}`} onClick={handleReject}>✖</button>
      </div>
    )}
    {callStatus === 'accepted' && (
      <div className={style.buttonGroup}>
        <button className={`${style.roundBtn} ${style.reject}`} onClick={handleReject}>✖</button>
      </div>
    )}
  </div>
  );
}
