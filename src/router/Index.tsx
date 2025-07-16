import React, { Suspense, useEffect } from "react"
import { createBrowserRouter, Navigate, useNavigate } from "react-router-dom"
import type { RouteObject } from 'react-router-dom';
import { jwtDecode } from 'jwt-decode';

// import App from "../App"
import App from "../App"
import LoginModule from "../props/Login/LoginModule"
import Index from "../props/Taber/Index/Index"
import Message from "../props/Taber/Message/Message"
import Faxian from "../props/Taber/Faxian/Faxian"
import Wd from "../props/Taber/Wd/Wd"
import BianjiModule from "../props/Taber/Wd/component/BianjiModule"
import FabuModule from "../props/Taber/Index/components/Fb/FabuModule"
import XqingModule from "../props/Taber/Index/components/XiangModule/XqingModule";
import Liaotian from "../props/Taber/Message/compones/Liaotian/Liaotian";
import Qunliao from "../props/Taber/Message/compones/qunliao/Qunliao";
import Fabuplues from "../props/Taber/Faxian/component/Fabuplues";
import Shipin from "../props/Taber/Message/compones/Liaotian/components/Shipin";
//

export function useAuthGuard() {
  const navigate = useNavigate();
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
}

const router:RouteObject[] =  [
    {path:"/",element:<App></App>,children:[
        {index: true, element:<Navigate to={'/index'}></Navigate>},
        {path:"index",element:<Index></Index>},
        {path:"message",element:<Message></Message>},
        {path:"Faxian",element:<Faxian></Faxian>},
        {path:"Wd",element:<Wd></Wd>}
    ]},
    {path:"/login",element:<LoginModule></LoginModule>},
    {path:"/bj",element:<BianjiModule></BianjiModule>},
    {path:"/fabu",element:<FabuModule></FabuModule>},
    {path:"/xqing",element:<XqingModule></XqingModule>},
    {path:"/Chat",element:<Liaotian></Liaotian>},
    {path:"/qun",element:<Qunliao></Qunliao>},
    {path:"/fabus",element:<Fabuplues></Fabuplues>},
    {path:"/shipin",element:<Shipin></Shipin>}
]

export  default  router