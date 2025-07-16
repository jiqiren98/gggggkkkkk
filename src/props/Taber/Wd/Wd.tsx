import { useEffect, useState } from 'react'
import style from './style/Wd.module.css'
import { useNavigate } from 'react-router-dom'
import { request } from '../../../utils/axios';
import styles from '../Index/style/Index.module.css'
import { jwtDecode } from 'jwt-decode';


interface UserData {
  _id: number;
  username: string;
  password: string | null;
  name: string | null;
  image: any | null;
  desc: string | null;
  sex: Object | null;
  srTime: Date | null
  diqu: string | null;
  __v: number;
}

interface UserDatas {
  _id: number;
  name: string;
  title:string;
  cover_image:string;
  user_id:any;
  content:string;
  titlecode:Object;
  create_time:Date
  update_time:string | null;
  status:number;
  visibility:number;
  showForm:number;
  __v:number;
}

interface user {
  userId:string
}

export default function Wd() {
  const navigate = useNavigate()
  const token = localStorage.getItem('token');
  const decoded:user = jwtDecode(token as string);

  const navButton = () => {
    navigate('/bj')
  }


  const [date, setDate] = useState<UserDatas[]>([])
  async function getDate() {
    const res = await request<UserDatas[]>({
      url: "/fb/index",
      method: "GET",
    })
    const list = res.data.filter(item => {
      return item.user_id._id === decoded.userId
    })
    setDate(list)
  }

  const [user, setUser] = useState<UserData[]>([])
  async function getUser() {
    const res = await request<UserData[]>({
      url: "/wd/index",
      method: "GET",
    })
    console.log(res.data)
    setUser(res.data)
  }

  useEffect(() => {
    getDate()
    getUser()
  }, [])


  const xqbutton = () => {
    navigate('/xqing')
  }


  return (
    <div className={style.container}>
      {/* 顶部栏 */}
      <div className={style.header}>
        <img className={style.avatar} src={user[0]?.image} alt="头像" />
        <div className={style.userInfo}>
          <div className={style.nickname}>
            沉默的老铁
            <span className={style.vip}>会员</span>
          </div>
          <div className={style.desc}>简介：叮叮当当，不袄不伤；滴滴答答，...</div>
        </div>
        <span className={style.span} onClick={navButton}>
          编辑
        </span>
      </div>

      {/* 统计栏 */}
      <div className={style.stats}>
        <div>
          <div className={style.statsNum}>10</div>
          <div className={style.statsLabel}>微博</div>
        </div>
        <div>
          <div className={style.statsNum}>10</div>
          <div className={style.statsLabel}>关注</div>
        </div>
        <div>
          <div className={style.statsNum}>100</div>
          <div className={style.statsLabel}>粉丝</div>
        </div>
      </div>

      {/* 九宫格功能区 */}
      <div className={style.grid}>
        <div className={style.gridItem}><span className={style.icon}>🖼️</span>我的相册</div>
        <div className={style.gridItem}><span className={style.icon}>📖</span>我的故事</div>
        <div className={style.gridItem}><span className={style.icon}>👍</span>我的赞</div>
        <div className={style.gridItem}><span className={style.icon}>📄</span>粉丝服务</div>
        <div className={style.gridItem}><span className={style.icon}>💰</span>我的钱包</div>
        <div className={style.gridItem}><span className={style.icon}>⭐</span>微博优选</div>
        <div className={style.gridItem}><span className={style.icon}>📰</span>粉丝头条</div>
        <div className={style.gridItem}><span className={style.icon}>🎧</span>客服中心</div>
      </div>

      {/* 签到/任务区 */}
      {/* <div className={style.signinBox}>
        <div className={style.signinTitle}>签到领红包</div>
        <div className={style.signinDesc}>连续签到有大额奖励，断签就要重新开始哦~</div>
        <div className={style.signinContent}>
          <img className={style.signinImg} src="https://img1.baidu.com/it/u=1234567890,1234567890&fm=253&fmt=auto&app=138&f=JPEG?w=500&h=500" alt="签到" />
          <div className={style.signinInfo}>
            <div className={style.signinNum}>5个</div>
            <div className={style.signinLabel}>今日待签到</div>
            <div className={style.signinTask}>还可完成任务</div>
          </div>
        </div>
        <button className={style.signinBtn}>立即领取</button>
      </div> */}
      <>
      {
          date.map(item => {
            return <div className={styles.feedItem} key={item._id} onClick={xqbutton}>
              <div className={styles.feedHeader}>
                <img
                  className={styles.avatar} 
                  src={item.user_id.image}
                  alt="avatar" 
                />
                <div className={styles.userInfo}>
                  <span className={styles.nickname}>{item.user_id.name}</span>
                  <span className={styles.desc}>
                    {new Date(item.create_time).toLocaleDateString('zh-CN', {
                      year: 'numeric',
                      month: 'short',
                      day: 'numeric',
                      hour: '2-digit',
                      minute: '2-digit'
                    })}
                  </span>
                  {item.visibility === 1 && <span className={styles.visibilityBadge}>公开</span>}
                  {item.visibility === 2 && <span className={styles.visibilityBadgePrivate}>仅好友</span>}
                  {item.visibility === 3 && <span className={styles.visibilityBadgePrivate}>私密</span>}
                </div>
                <button className={styles.followBtn}>+ 关注</button>
              </div>
              
              <div className={styles.feedContent}>
                <h3 className={styles.postTitle}>{item.title}</h3>
                <p className={styles.postContent}>{item.content}</p>
                {item.cover_image && (
                  <img 
                    className={styles.feedImg} 
                    src={item.cover_image} 
                    alt="cover" 
                    onError={(e) => {
                      e.currentTarget.src = 'data:image/svg+xml;base64,PHN2ZyB3aWR0aD0iNTAwIiBoZWlnaHQ9IjMwMCIgdmlld0JveD0iMCAwIDUwMCAzMDAiIGZpbGw9Im5vbmUiIHhtbG5zPSJodHRwOi8vd3d3LnczLm9yZy8yMDAwL3N2ZyI+CjxyZWN0IHdpZHRoPSI1MDAiIGhlaWdodD0iMzAwIiBmaWxsPSIjY2NjY2NjIi8+Cjx0ZXh0IHg9IjI1MCIgeT0iMTUwIiBmb250LWZhbWlseT0iQXJpYWwiIGZvbnQtc2l6ZT0iMjQiIGZpbGw9IiNmZmZmZmYiIHRleHQtYW5jaG9yPSJtaWRkbGUiPuekuuS+i+WbvueJhPC90ZXh0Pgo8L3N2Zz4=';
                    }}
                  />
                )}
              </div>
              
              <div className={styles.feedActions}>
                <span className="iconfont icon-comment">评论</span>
                <span className="iconfont icon-share">分享</span>
                <span className="iconfont icon-like">点赞</span>
              </div>
            </div>
          })
        }
      </>
    </div>
  )
}
