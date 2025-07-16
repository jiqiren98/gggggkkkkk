import React, { useState, useRef, useEffect } from 'react'
import style from './style/Qunliao.module.css'
import { jwtDecode } from 'jwt-decode';
import { NavBar, Toast } from 'antd-mobile';
import { useNavigate,useLocation } from 'react-router-dom';
import { request } from '../../../../../utils/axios';

interface token {
  exp: number
  iat: number
  userId: string
}

export default function Qunliao() {
  const [messages, setMessages] = useState<any[]>([])
  const navigate = useNavigate()
  const location = useLocation()
  const qunname = decodeURIComponent(location.search.slice(9))
  const [input, setInput] = useState('')
  const chatRef = useRef<HTMLDivElement>(null)
  const [socket, setSocket] = useState<WebSocket | null>(null);
  const user: token = jwtDecode(localStorage.getItem('token') as string)
  const myId = user.userId

  // 封装获取群消息的函数
  const fetchGroupMessages = async () => {
    const res = await request({
      url: `/hy/qunMessages?qunname=${qunname}`,
      method: 'GET'
    })
    setMessages(res.data)
  }

  useEffect(() => {
    // 创建WebSocket连接
    const ws = new WebSocket(`ws://localhost:3000`)

    ws.onopen = () => {
      ws.send(JSON.stringify({ type: 'joinGroup', qunname: qunname }));
      setSocket(ws)
    }

    ws.onmessage = (data) => {
      console.log('服务器被触发了')
      console.log('服务器返回了信息：', JSON.parse(data.data))
      // 收到群消息后刷新消息列表
      fetchGroupMessages()
    }

    ws.onerror = error => {
      console.log('出现了错误，被触发了:', error)
    }

    ws.onclose = () => {
      console.log('关闭服务器时触发')
    }

    // 清理函数 - 在组件卸载时执行
    return () => {
      if (ws && ws.readyState === WebSocket.OPEN) {
        ws.close()
        console.log('WebSocket连接已关闭')
      }
    }
  }, [qunname]) // 依赖qunname

  // 页面加载时获取群消息
  useEffect(() => {
    fetchGroupMessages()
  }, [qunname])

  // 发送群消息
  const handleSend = () => {
    if (!input.trim()) return
    socket?.send(JSON.stringify({
      type: 'group',
      qunname: qunname,
      userId: myId,
      content: input,
    }));
    setInput('')
    setTimeout(fetchGroupMessages, 200) // 发送后稍作延迟再刷新
  }

  // 回车发送
  const handleKeyDown = (e: React.KeyboardEvent<HTMLInputElement>) => {
    if (e.key === 'Enter') handleSend()
  }

  // 滚动到底部
  useEffect(() => {
    chatRef.current?.scrollTo({ top: chatRef.current.scrollHeight, behavior: 'smooth' })
  }, [messages])

  const back = () => {
    Toast.show({
      content: '点击了返回区域',
      duration: 1000,
    })
    navigate('/message')
  };

  return (
    <div className={style.chatWrapper}>
      {/* 标题栏 */}
      <NavBar onBack={back}>{qunname}</NavBar>

      {/* 聊天内容区 */}
      <div className={style.chatBody} ref={chatRef}>
        {messages.map((msg, idx) => {
          // 登录人发的消息放右侧，其他人发的消息放左侧
          const isMe = msg.userId === myId;
          return (
            <div
              key={idx}
              className={isMe ? style.bubbleMe : style.bubbleOther}
            >
              <div className={style.bubbleText}>{msg.content}</div>
              <div className={style.bubbleTime}>{msg.time}</div>
            </div>
          )
        })}
      </div>
      {/* 底部输入区 */}
      <div className={style.inputBar}>
        <input
          className={style.input}
          value={input}
          onChange={e => setInput(e.target.value)}
          onKeyDown={handleKeyDown}
          placeholder="输入消息..."
        />
        <button className={style.sendBtn} onClick={handleSend}>发送</button>
      </div>
    </div>
  )
}
