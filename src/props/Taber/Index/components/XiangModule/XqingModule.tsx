import React, { useEffect, useState } from 'react'
import style from './style/xq.module.css'
import { useNavigate } from 'react-router-dom'
import { request } from '../../../../../utils/axios'
import dayjs from 'dayjs'

// 模拟评论数据
const initialComments = [
    { id: 1, user: '李四', text: '写得很好，受教了！', time: '2024-01-15 11:00' },
    { id: 2, user: '王五', text: '有实际代码示例就更好了。', time: '2024-01-15 11:10' }
]

interface UserData {
    _id: number;
    name: string;
    title: string;
    cover_image: string;
    user_id: any;
    content: string;
    titlecode: Array<string>;
    create_time: String
    update_time: string | null;
    status: number;
    visibility: number;
    showForm: number;
    __v: number;
}

export default function XqingModule() {
    const navigate = useNavigate()
    const [comments, setComments] = useState(initialComments)
    const [input, setInput] = useState('')
    const [isSubmitting, setIsSubmitting] = useState(false)

    // 获取评论者信息
    const [date, setDate] = useState<UserData[]>([])
    async function getDate() {

            const res = await request<UserData[]>({
                url: "/fb/index",
                method: "GET",
            })
            setDate(res.data)
            console.log(res.data)
    }
    useEffect(()=>{
        getDate()
    },[])

    const handleComment = async () => {
        if (!input.trim() || isSubmitting) return

        setIsSubmitting(true)

        // 模拟提交延迟
        setTimeout(() => {
            setComments([
                ...comments,
                {
                    id: Date.now(),
                    user: '你',
                    text: input,
                    time: new Date().toLocaleString('zh-CN', {
                        year: 'numeric',
                        month: 'short',
                        day: 'numeric',
                        hour: '2-digit',
                        minute: '2-digit'
                    })
                }
            ])
            setInput('')
            setIsSubmitting(false)
        }, 500)
    }

    const handleKeyPress = (e: React.KeyboardEvent) => {
        if (e.key === 'Enter' && !e.shiftKey) {
            e.preventDefault()
            handleComment()
        }
    }

    return (
        <div className={style.detailPage}>
            {/* 头部用户信息区域 */}
            <div className={style.headerSection}>
                <img
                    onClick={() => navigate('/wd')}
                    className={style.userAvatar}
                    src={date[0]?.user_id.image}
                    alt="用户头像"
                />
                <button className={style.followBtn}>+ 关注</button>
            </div>

            {/* 文章内容区域 */}
            <div className={style.articleSection}>
                <h1 className={style.title}>{date[0]?.title}</h1>
                <div className={style.meta}>
                    <span className={style.author}>{date[0]?.user_id.name}</span>
                    <span className={style.time}>{dayjs(date[0]?.create_time as string).format('YYYY-MM-DD HH:mm:ss')}</span>
                    <div className={style.tags}>
                        {date[0]?.titlecode.map((tag,index) => (
                            <span key={index} className={style.tag}>{tag}</span>
                        ))}
                    </div>
                </div>
                <img
                    className={style.cover}
                    src={date[0]?.cover_image}
                    alt="封面图片"
                    onError={(e) => {
                        e.currentTarget.src = 'data:image/svg+xml;base64,PHN2ZyB3aWR0aD0iNTAwIiBoZWlnaHQ9IjMwMCIgdmlld0JveD0iMCAwIDUwMCAzMDAiIGZpbGw9Im5vbmUiIHhtbG5zPSJodHRwOi8vd3d3LnczLm9yZy8yMDAwL3N2ZyI+CjxyZWN0IHdpZHRoPSI1MDAiIGhlaWdodD0iMzAwIiBmaWxsPSIjY2NjY2NjIi8+Cjx0ZXh0IHg9IjI1MCIgeT0iMTUwIiBmb250LWZhbWlseT0iQXJpYWwiIGZvbnQtc2l6ZT0iMjQiIGZpbGw9IiNmZmZmZmYiIHRleHQtYW5jaG9yPSJtaWRkbGUiPuekuuS+i+WbvueJhPC90ZXh0Pgo8L3N2Zz4=';
                    }}
                />
                <div className={style.content}>
                    {date[0]?.content}
                </div>
            </div>

            {/* 评论区 */}
            <div className={style.commentSection}>
                <h2 className={style.commentTitle}>评论区 ({comments.length})</h2>

                {comments.length === 0 ? (
                    <div className={style.emptyState}>
                        <div className={style.emptyStateIcon}>💬</div>
                        <p className={style.emptyStateText}>暂无评论，快来发表第一条评论吧！</p>
                    </div>
                ) : (
                    <div className={style.commentList}>
                        {comments.map(comment => (
                            <div key={comment.id} className={style.commentItem}>
                                <span className={style.commentUser}>{comment.user}</span>
                                <span className={style.commentText}>{comment.text}</span>
                                <span className={style.commentTime}>{comment.time}</span>
                            </div>
                        ))}
                    </div>
                )}

                <div className={style.commentInputBox}>
                    <textarea
                        className={style.commentInput}
                        value={input}
                        onChange={e => setInput(e.target.value)}
                        onKeyPress={handleKeyPress}
                        placeholder="写下你的评论... (按Enter发送，Shift+Enter换行)"
                        rows={3}
                    />
                    <button
                        className={style.commentBtn}
                        onClick={handleComment}
                        disabled={!input.trim() || isSubmitting}
                    >
                        {isSubmitting ? '发送中...' : '发表评论'}
                    </button>
                </div>
            </div>
        </div>
    )
}
