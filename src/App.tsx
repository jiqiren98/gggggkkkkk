import React, { useEffect, useState } from 'react';
import { TabBar } from 'antd-mobile';
import { Outlet, useNavigate } from 'react-router-dom';
import style from './App.module.css'
import service from './utils/axios';

export default function App() {
  const navgiate = useNavigate()

  const setRouteActive = (value:string) => {
    navgiate(value)
  }

  const [num,setNum] = useState(null)
  async function getList () {
    const res = await service({
      url:'/hy/indexs',
      method:'GET'
    })
    setNum(res.data.length)
    console.log(res.data.length)
  }
  useEffect(()=>{ getList() },[])

  const tabs = [
    {
        key: '/index',
        title: '首页',
        icon: <span className={`${style.iconfont} ${style['icon-shouye']}`}></span>,
    },
    {
        key: '/Faxian',
        title: '发现',
        icon: <span className={`${style.iconfont} ${style['icon-u138']}`}></span>,
        badge: '5',
    },
    {
        key: '/message',
        title: '消息',
        icon: <span className={`${style.iconfont} ${style['icon-xiaoxi3']}`}></span>,
        badge: `${num}`,
    },
    {
        key: '/Wd',
        title: '我的',
        icon: <span className={`${style.iconfont} ${style['icon-weibiaoti--']}`}></span>,
    },
];
const [activeKey, setActiveKey] = useState<string>('todo');

  return (
    <div>
      <Outlet></Outlet>
        <div>
        <TabBar className={style.tabBar} onChange={value => setRouteActive(value)}>
            {tabs.map(item => (<TabBar.Item key={item.key} icon={item.icon} title={item.title} badge={item.badge}/>))}
        </TabBar>
        </div>
    </div>
  )
}
