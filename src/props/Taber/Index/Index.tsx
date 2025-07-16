import { useEffect, useState } from 'react';
import style from './style/Index.module.css';
import { useNavigate } from 'react-router-dom';
import service from '../../../utils/axios';
import { Tabs } from 'antd-mobile';
import { jwtDecode } from 'jwt-decode';
import { useAuthGuard } from '../../../router/Index';


const tabs = [
  '推荐', '热门', '榜单', '5G', '社会',
  '美食', '旅游', '健康', '教育', '财经', '科技', '娱乐'
];
const feedList = [
  {
    avatar: 'data:image/svg+xml;base64,PHN2ZyB3aWR0aD0iMjAwIiBoZWlnaHQ9IjIwMCIgdmlld0JveD0iMCAwIDIwMCAyMDAiIGZpbGw9Im5vbmUiIHhtbG5zPSJodHRwOi8vd3d3LnczLm9yZy8yMDAwL3N2ZyI+CjxyZWN0IHdpZHRoPSIyMDAiIGhlaWdodD0iMjAwIiBmaWxsPSIjZmY4MjAwIi8+CjxjaXJjbGUgY3g9IjEwMCIgY3k9IjEwMCIgcj0iNDAiIGZpbGw9IiNmZmZmZmYiLz4KPHN2ZyB4PSI4MCIgeT0iODAiIHdpZHRoPSI0MCIgaGVpZ2h0PSI0MCIgdmlld0JveD0iMCAwIDI0IDI0IiBmaWxsPSJub25lIiB4bWxucz0iaHR0cDovL3d3dy53My5vcmcvMjAwMC9zdmciPgo8cGF0aCBkPSJNMTIgMTJDMTRuMjEgMTIgMTIgMTQgMTIgMTJaIiBmaWxsPSIjZmY4MjAwIi8+CjxwYXRoIGQ9Ik0xMiAyQzYuNDggMiAyIDYuNDggMiAxMkMyIDE3LjUyIDYuNDggMjIgMTIgMjJDMzUuNTIgMjIgMjIgMTcuNTIgMjIgMTJDMjIgNi40OCAxNy41MiAyIDEyIDJaIiBmaWxsPSJub25lIiBzdHJva2U9IiNmZmZmZmYiIHN0cm9rZS13aWR0aD0iMiIvPgo8L3N2Zz4KPC9zdmc+',
    nickname: '苍穹山派',
    v: true,
    desc: '知名书法博主 已编辑',
    content: [
      { type: 'topic', text: '#我和我的祖国#' },
      { type: 'text', text: '一刻也不能分割' },
      { type: 'br' },
      { type: 'text', text: 'cr.unsplash' },
      { type: 'br' },
      { type: 'topic', text: '#书画新浪潮#' },
      { type: 'topic', text: '#书写的力量#' },
      { type: 'at', text: '@微博书法@兰米字库' },
    ],
    img: 'data:image/svg+xml;base64,PHN2ZyB3aWR0aD0iNTAwIiBoZWlnaHQ9IjMwMCIgdmlld0JveD0iMCAwIDUwMCAzMDAiIGZpbGw9Im5vbmUiIHhtbG5zPSJodHRwOi8vd3d3LnczLm9yZy8yMDAwL3N2ZyI+CjxyZWN0IHdpZHRoPSI1MDAiIGhlaWdodD0iMzAwIiBmaWxsPSIjNGVjZGM0Ii8+Cjx0ZXh0IHg9IjI1MCIgeT0iMTUwIiBmb250LWZhbWlseT0iQXJpYWwiIGZvbnQtc2l6ZT0iMjQiIGZpbGw9IiNmZmZmZmYiIHRleHQtYW5jaG9yPSJtaWRkbGUiPuekuuS+i+WbvueJhzwvdGV4dD4KPC9zdmc+',
  },
];

export default function Index() {
  useAuthGuard();
  const navigate = useNavigate()

  // 路由守卫：token 不存在或已过期跳转登录页
  useEffect(() => {
    const token = localStorage.getItem('token');
    if (!token) {
      navigate('/login', { replace: true });
      return;
    }
    try {
      const decoded = jwtDecode(token);
      // @ts-ignore
      if (decoded.exp && Date.now() >= decoded.exp * 1000) {
        localStorage.removeItem('token');
        navigate('/login', { replace: true });
      }
    } catch (e) {
      navigate('/login', { replace: true });
    }
  }, [navigate]);

  interface UserData {
    _id: number;
    name: string;
    title: string;
    cover_image: string;
    user_id: any;
    content: string;
    titlecode: Object;
    create_time: Date
    update_time: string | null;
    status: number;
    visibility: number;
    showForm: number;
    __v: number;
  }

  interface user {
    userId:string
  }

  const [activeTab] = useState(1); // 默认热门
  const [iconTilted, setIconTilted] = useState(false);
  const [showPublishBox, setShowPublishBox] = useState(false);
  const [loading] = useState(false);

  const handleIconClick = () => {
    setIconTilted(v => !v);
    setShowPublishBox(v => !v);
  };


  const navbutton = () => {
    navigate('/fabu')
  }


  const [date, setDate] = useState<UserData[]>([])
  let myUserId = '';
  try {
    const token = localStorage.getItem('token');
    if (token) {
      const decoded:user = jwtDecode(token);
      myUserId = decoded.userId;
    }
  } catch {}
  const [friendIds, setFriendIds] = useState<string[]>([]);
  async function getList () {
    const res = await service({
      url:'/hy/index',
      method:'GET'
    })
    setFriendIds(res.data)
  }
  useEffect (() =>{
    getList()
  }, []);

  async function getDate () {
    const res = await service({
      url:'/fb/index',
      method:'GET'
    })
    console.log(res.data)
    setDate(res.data)
  }

  useEffect(() => {
    getDate()
  }, [])


  const xqbutton = () => {
    navigate('/xqing')
  }

  
  const button = (id: string) => {
    const context = '你好'
    const data = { id, context }
    console.log(data)
    service({
        url: '/hys/addhaoyou',
        method: 'POST',
        data: data
    })
  }
  const [values,setValues] = useState('')
  const [showA,setShowA] = useState(0)
  const sbutton = () => {
    setShowA(1)
  }
  const bbutton = () => {
    setShowA(0)
  }
  const souButton = () => {
    
  }
  return (
    <div className={style.page}>
      <div className={style.addButtonContainer}>
        <div className={ showA === 0?style.roundInput:style.roundInputs}>
          <input type='text' style={{border:"none",outline:'none'}} onBlur={bbutton} onFocus={sbutton}  placeholder='搜索发布者或标题名' value={values} onChange={item=>{setValues(item.target.value)}}/>
          <span style={{borderLeft:"1px solid black",padding:'5px 10px'}} onClick={()=>{souButton()}}>搜索</span>
        </div>
        <span
          className={`${style.iconfont} ${style['icon-tianjia']}`}
          onClick={handleIconClick}
          style={{
            transition: 'transform 0.3s',
            transform: iconTilted ? 'rotate(45deg)' : 'none'
          }}
        ></span>

        {/* 发布盒子 */}
        {showPublishBox && (
          <div className={style.publishBox}>
            <span onClick={navbutton} className={style.span}>发布</span>
          </div>
        )}
      </div>
      <div className={style.tabbar}>
      <Tabs defaultActiveKey='1'>
          <Tabs.Tab title='推荐' key='1'></Tabs.Tab>
          <Tabs.Tab title='热门' key='2'></Tabs.Tab>
          <Tabs.Tab title='榜单' key='3'></Tabs.Tab>
          <Tabs.Tab title='5G' key='4'></Tabs.Tab>
          <Tabs.Tab title='社会' key='5'></Tabs.Tab>
          <Tabs.Tab title='美食' key='6'></Tabs.Tab>
          <Tabs.Tab title='旅游' key='7'></Tabs.Tab>
          <Tabs.Tab title='健康' key='8'></Tabs.Tab>
          <Tabs.Tab title='教育' key='9'></Tabs.Tab>
          <Tabs.Tab title='财经' key='10'></Tabs.Tab>
          <Tabs.Tab title='科技' key='11'></Tabs.Tab>
          <Tabs.Tab title='娱乐' key='12'></Tabs.Tab>
        </Tabs>
      </div>
      <div className={style.feedList}>
        {loading && (
          <div className={style.loadingContainer}>
            <div className={style.loadingSpinner}></div>
            <span>加载中...</span>
          </div>
        )}

        {!loading && date.length === 0 && (
          <div className={style.emptyContainer}>
            <span className="iconfont icon-empty"></span>
            <p>暂无发布内容</p>
          </div>
        )}

        {feedList.map((item, i) => (
          <div className={style.feedItem} key={i}>
            <div className={style.feedHeader}>
              <img
                className={style.avatar}
                src={item.avatar}
                alt="avatar"
                onClick={(e) => {
                  e.stopPropagation(); 
                  navigate('/gexqing');
                }}
              />
              <div className={style.userInfo}>
                <span className={style.nickname}>{item.nickname}</span>
                {item.v && <span className={style.vBadge}>V</span>}
                <span className={style.desc}>{item.desc}</span>
              </div>
              <button 
                className={style.followBtn}
                onClick={(e) => {
                  e.stopPropagation(); 
                  console.log('关注');
                }}
              >+ 关注</button>
            </div>
            <div className={style.feedContent}>
              {item.content.map((c, idx) => {
                if (c.type === 'topic') return <span key={idx} className={style.topic}>{c.text}</span>;
                if (c.type === 'at') return <span key={idx} className={style.at}>{c.text}</span>;
                if (c.type === 'br') return <br key={idx} />;
                return <span key={idx}>{c.text}</span>;
              })}
            </div>
            {/* <img 
              className={style.feedImg} 
              src={item.img} 
              alt="feed" 
              onError={(e) => {
                e.currentTarget.src = 'data:image/svg+xml;base64,PHN2ZyB3aWR0aD0iNTAwIiBoZWlnaHQ9IjMwMCIgdmlld0JveD0iMCAwIDUwMCAzMDAiIGZpbGw9Im5vbmUiIHhtbG5zPSJodHRwOi8vd3d3LnczLm9yZy8yMDAwL3N2ZyI+CjxyZWN0IHdpZHRoPSI1MDAiIGhlaWdodD0iMzAwIiBmaWxsPSIjY2NjY2NjIi8+Cjx0ZXh0IHg9IjI1MCIgeT0iMTUwIiBmb250LWZhbWlseT0iQXJpYWwiIGZvbnQtc2l6ZT0iMjQiIGZpbGw9IiNmZmZmZmYiIHRleHQtYW5jaG9yPSJtaWRkbGUiPuekuuS+i+WbvueJhPC90ZXh0Pgo8L3N2Zz4=';
              }}
            /> */}
            <div className={style.feedActions}>
              <span 
                className="iconfont icon-comment"
                onClick={(e) => {
                  e.stopPropagation(); 
                  console.log('评论');
                }}
              >评论</span>
              <span 
                className="iconfont icon-share"
                onClick={(e) => {
                  e.stopPropagation(); 
                  console.log('分享');
                }}
              >分享</span>
              <span 
                className="iconfont icon-like"
                onClick={(e) => {
                  e.stopPropagation();
                  console.log('点赞');
                }}
              >点赞</span>
            </div>
          </div>
        ))}
        {
          date.filter(item => {
            if (item.visibility === 1) return true;
            if (item.visibility === 2) {
              // 仅自己和自己的好友可见
              return item.user_id._id === myUserId || friendIds.includes(item.user_id._id);
            }
            if (item.visibility === 3) return item.user_id._id === myUserId;
            return false;
          }).filter(item => {
            // tab筛选：热门、推荐、榜单不过滤，其它tab需titlecode包含当前tab
            const tabNames = ['推荐', '热门', '榜单'];
            if (tabNames.includes(tabs[activeTab])) return true;
            // titlecode 可能为数组或对象，需兼容
            const codeArr = Array.isArray(item.titlecode) ? item.titlecode : Object.values(item.titlecode || {});
            return codeArr.includes(tabs[activeTab]);
          }).map(item => {
            const isFriend = friendIds.some((f: any) => f.userId._id === item.user_id._id);
            return <div className={style.feedItem} key={item._id} onClick={xqbutton}>
              <div className={style.feedHeader}>
                <img
                  className={style.avatar}
                  src={item.user_id.image}
                  alt="avatar"
                  onClick={(e) => {
                    e.stopPropagation(); // 阻止事件冒泡
                    navigate('/gexqing');
                  }}
                />
                <div className={style.userInfo}>
                  <span className={style.nickname}>{item.user_id.name}</span>
                  <span className={style.desc}>
                    {new Date(item.create_time).toLocaleDateString('zh-CN', {
                      year: 'numeric',
                      month: 'short',
                      day: 'numeric',
                      hour: '2-digit',
                      minute: '2-digit'
                    })}
                  </span>
                  {item.visibility === 1 && <span className={style.visibilityBadge}>公开</span>}
                  {item.visibility === 2 && <span className={style.visibilityBadgePrivates}>仅好友</span>}
                  {item.visibility === 3 && <span className={style.visibilityBadgePrivate}>私密</span>}
                </div>
                <button className={style.followBtn}>+ 关注</button>
                {!isFriend && (
                  <>
                    { item.user_id._id === myUserId? null:
                    <button 
                    onClick={(e) => {
                      e.stopPropagation();
                      button(item.user_id._id);
                    }} 
                    className={style.followBtn}
                  >
                    加好友
                  </button> }
                  </>
                )}
              </div>

              <div className={style.feedContent}>
                <h3 className={style.postTitle}>{item.title}</h3>
                <p className={style.postContent}>{item.content}</p>
                {item.cover_image && (
                  <img
                    className={style.feedImg}
                    src={item.cover_image}
                    alt="cover"
                    onError={(e) => {
                      e.currentTarget.src = 'data:image/svg+xml;base64,PHN2ZyB3aWR0aD0iNTAwIiBoZWlnaHQ9IjMwMCIgdmlld0JveD0iMCAwIDUwMCAzMDAiIGZpbGw9Im5vbmUiIHhtbG5zPSJodHRwOi8vd3d3LnczLm9yZy8yMDAwL3N2ZyI+CjxyZWN0IHdpZHRoPSI1MDAiIGhlaWdodD0iMzAwIiBmaWxsPSIjY2NjY2NjIi8+Cjx0ZXh0IHg9IjI1MCIgeT0iMTUwIiBmb250LWZhbWlseT0iQXJpYWwiIGZvbnQtc2l6ZT0iMjQiIGZpbGw9IiNmZmZmZmYiIHRleHQtYW5jaG9yPSJtaWRkbGUiPuekuuS+i+WbvueJhPC90ZXh0Pgo8L3N2Zz4=';
                    }}
                  />
                )}
              </div>

              <div className={style.feedActions}>
                <span className="iconfont icon-comment">评论</span>
                <span className="iconfont icon-share">分享</span>
                <span className="iconfont icon-like">点赞</span>
              </div>
            </div>
          })
        }
      </div>
      <>

      </>
    </div>
  );
}
