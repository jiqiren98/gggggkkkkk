import { useState } from 'react'
import { useNavigate } from 'react-router-dom'
import style from './Faxian.module.css'
import { Tabs } from 'antd-mobile';



// 示例视频数据
const videoList = [
  {
    id: 1,
    title: '极光下的夜空',
    author: '旅行者A',
    cover: 'https://images.unsplash.com/photo-1506744038136-46273834b3fb?auto=format&fit=crop&w=400&q=80',
    url: 'https://www.w3schools.com/html/mov_bbb.mp4',
  },
  {
    id: 2,
    title: '城市风光延时',
    author: '摄影师B',
    cover: 'https://images.unsplash.com/photo-1465101046530-73398c7f28ca?auto=format&fit=crop&w=400&q=80',
    url: 'https://www.w3schools.com/html/movie.mp4',
  },
  {
    id: 3,
    title: '海边日落',
    author: '旅拍C',
    cover: 'https://images.unsplash.com/photo-1507525428034-b723cf961d3e?auto=format&fit=crop&w=400&q=80',
    url: 'https://www.w3schools.com/html/mov_bbb.mp4',
  },
]

export default function Faxian() {
  const [playingId, setPlayingId] = useState<number | null>(null)
  const navigate = useNavigate()

  return (
    <div className={style.page}>
      <div className={style.tabbar}>
      <Tabs defaultActiveKey='1'>
          <Tabs.Tab title='推荐' key='1'></Tabs.Tab>
          <Tabs.Tab title='热门' key='2'></Tabs.Tab>
          <Tabs.Tab title='发现' key='3'></Tabs.Tab>
        </Tabs>
      </div>
      <div style={{display:'flex',justifyContent:'right'}}>
        <button className={style.publishBtn} onClick={() => navigate('/fabus')}>创作</button>
      </div>
      <div className={style.videoList}>
        {videoList.map(video => (
          <div className={style.videoCard} key={video.id}>
            <div className={style.coverWrapper}>
              {playingId === video.id ? (
                <video
                  className={style.video}
                  src={video.url}
                  controls
                  autoPlay
                  onEnded={() => setPlayingId(null)}
                  poster={video.cover}
                />
              ) : (
                <img
                  className={style.cover}
                  src={video.cover}
                  alt={video.title}
                  onClick={() => setPlayingId(video.id)}
                />
              )}
              {playingId !== video.id && (
                <button className={style.playBtn} onClick={() => setPlayingId(video.id)}>
                  ▶
                </button>
              )}
            </div>
            <div className={style.info}>
              <div className={style.title}>{video.title}</div>
              <div className={style.author}>by {video.author}</div>
            </div>
          </div>
        ))}
      </div>
    </div>
  )
}
