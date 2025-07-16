import React, { useState, useRef, useEffect } from 'react'
import style from './style/Liaotian.module.css'
import { jwtDecode } from 'jwt-decode';
import { NavBar, Toast } from 'antd-mobile';

import { useNavigate } from 'react-router-dom';
import { request } from '../../../../../utils/axios';


interface token {
  exp: number
  iat: number
  userId: string
}

export default function Liaotian() {
  const [messages, setMessages] = useState<any[]>([])
  const [lishi, setLishi] = useState<any[]>([])
  const navigate = useNavigate()
  const [input, setInput] = useState('')
  const chatRef = useRef<HTMLDivElement>(null)
  const [socket, setSocket] = useState<WebSocket | null>(null);
  const user: token = jwtDecode(localStorage.getItem('token') as string)
  const myId = user.userId
  const otherId = JSON.parse(localStorage.getItem('user') as string)

  // 封装获取消息的函数
  const fetchMessages = async () => {
    const res = await request({
      url: `/hy/biao?userId=${otherId}`,
      method: 'GET'
    })
    const filtered = res.data.filter((msg: any) => (
      (msg.userIdA === myId && msg.userIdB === otherId) ||
      (msg.userIdA === otherId && msg.userIdB === myId)
    ))
    setMessages(filtered)
  }

  // 获取历史消息
  // setLishi
  const getLishi = async () => {
    const res = await request({
      url: `/hy/jindexs?userId=${otherId}`,
      method: 'GET'
    })
    const filtered = res.data.filter((msg: any) => (
      (msg.userIdA === myId && msg.userIdB === otherId) ||
      (msg.userIdA === otherId && msg.userIdB === myId)
    ))
    setLishi(filtered)
  }


  useEffect(() => {
    // 创建WebSocket连接
    const ws = new WebSocket(`ws://localhost:3000`)

    ws.onopen = () => {
      ws.send(JSON.stringify({ type: 'login', id: myId }));
      setSocket(ws)
    }

    ws.onmessage = (data) => {
      const date = JSON.parse(data.data)
      if (date.type == "private") {
        const params = { userIdB: otherId, content: JSON.parse(data.data).content, time: Date.now() }
        request({
          url: '/xx/addXiaoxi',
          method: 'POST',
          data: params
        }).then(() => {
          fetchMessages();
        })
      }
      if (date.type == 'SP') {
        navigate('/shipin')
      }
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
  }, [myId]) // 空依赖数组，只在组件挂载时执行一次

  // 页面加载时获取消息
  useEffect(() => {
    getLishi()
    fetchMessages()
  }, [myId, otherId])

  const [username] = useState(JSON.parse(localStorage.getItem('user') as string))

  // 发送消息
  const handleSend = () => {
    if (!input.trim()) return
    socket?.send(JSON.stringify({
      type: 'private',
      userId: user.userId,
      receiverId: username,  // 目标用户名称
      content: input,
    }));
    setInput('')
    setTimeout(fetchMessages, 200) // 发送后稍作延迟再刷新
  }

  // 发送通话请求
  const handleCall = () => {
    socket?.send(JSON.stringify({
      type: 'SP',
      from: myId,
      to: otherId
    }));
    localStorage.setItem('callTo', otherId);
    navigate('/shipin');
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

  const [showB, setShowB] = useState(true)
  const buttons = () => {
    setShowB(!showB)
  }

  return (
    <div className={style.chatWrapper}>
      <NavBar onBack={back}>标题</NavBar>

      {/* 聊天内容区 */}
      <div className={style.chatBody} ref={chatRef}>
        {/* 先渲染历史消息 */}
        {lishi.map((msg, idx) => {
          const isMe = msg.userIdA === myId;
          return (
            <div
              key={`history-${idx}`}
              className={isMe ? style.bubbleOther : style.bubbleMe}
            >
              <div className={style.bubbleText}>{msg.content}</div>
              <div className={style.bubbleTime}>{msg.time}</div>
            </div>
          );
        })}
        {messages.map((msg, idx) => {
          // 登录人发的消息放右侧，对方发的消息放左侧
          const isMe = msg.userIdA === myId;
          return (
            <div
              key={idx}
              className={isMe ? style.bubbleOther : style.bubbleMe}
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
        <span className={`${style.iconfont} ${style['icon-tianjia']}`} onClick={() => { buttons() }} onBlur={() => { setShowB(true) }}></span>
        <div className={showB === true ? style.boxs : style.boxss}>
          <button className={style.callBtn} onClick={handleCall}>📞 电话</button>
        </div>
      </div>
    </div>
  )
}
