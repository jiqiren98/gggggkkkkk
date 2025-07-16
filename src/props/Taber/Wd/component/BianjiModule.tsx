import React, { useEffect, useRef, useState } from 'react'
import style from './style/Bianji.module.css';
import { Toast, NavBar, Button, Dialog } from 'antd-mobile'
import { useNavigate } from 'react-router-dom';
import { request } from '../../../../utils/axios';
import axios from 'axios';



interface UserData {
  _id: string;
  username: string;
  password: string;
  name: string;
  image: string;
  sex: string,
  srTime:number,
  desc:string,
  diqu:string,
  __v:number,
}


export default function BianjiModule() {
  const navigate = useNavigate()

  const [data,setData] = useState<UserData | undefined>(undefined)
  async function getUser() {
    const res = await request<UserData[]>({
      url:`/wd/index?token=${(localStorage.getItem('token'))}`,
      method:'GET'
    })
    console.log(res.data)
    setData(res.data[0])
  }
  useEffect(()=>{
    getUser()
  },[])

  useEffect(()=>{
  },[data])



  const [form, setForm] = useState({
    avatar: '', // base64 or url
    nickname: '',
    bio: '',
    gender: '',
    birthday: '',
    location: ''
  });

  // data加载后同步到form，避免受控/非受控切换
  useEffect(() => {
    if (data) {
      setForm({
        avatar: data.image || '',
        nickname: data.name || '',
        bio: data.desc || '',
        gender: data.sex || '',
        birthday: data.srTime ? String(data.srTime) : '',
        location: data.diqu || ''
      });
    }
  }, [data]);

  const fileInputRef = useRef<HTMLInputElement>(null);
  const [selectedAvatar, setSelectedAvatar] = useState(form.avatar);

  // 头像上传（主页面input）
  const handleAvatarChange = async (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (file) {
      console.log(file)
    }
  };

  // 统一表单变更
  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement>) => {
    const { name, value } = e.target;
    setForm((prev) => ({ ...prev, [name]: value }));
  };

  // 提交
  const tisibuttono = async (e: React.FormEvent) => {
    e.preventDefault();
    await request({
      url: '/wd/upuUser',
      method: 'PUT',
      data: {
        avatar: form.avatar,
        nickname: form.nickname,
        bio: form.bio,
        gender: form.gender,
        birthday: form.birthday,
        location: form.location
      },
      headers: {
        Authorization: `Bearer ${localStorage.getItem('token')}`
      }
    });
    Toast.show({
      icon: 'success',
      content: '保存成功',
    });
    navigate('/wd');
  };

  const back = () => {
    Toast.show({
      content: '点击了返回区域',
      duration: 1000,
    })
    navigate('/wd')
  }
  const images = ['', './img1.png', './img2.png', './img3.png'];

  // 头像选择弹窗
  const showButton = () => {
    let tempAvatar = selectedAvatar || form.avatar;
    let dialogFileInputRef = React.createRef<HTMLInputElement>();
    Dialog.show({
      content: (
        <div>
          <div className={style.box_bianji_img}>
            {/* 第一个为自定义上传按钮 */}
            <div
              className={tempAvatar && !images.includes(tempAvatar) ? style.selectedAvatar : style.customAvatarBtn}
              style={{
                display: 'inline-flex',
                alignItems: 'center',
                justifyContent: 'center',
                width: 60,
                height: 60,
                borderRadius: '50%',
                border: tempAvatar && !images.includes(tempAvatar) ? '2px solid #1890ff' : '2px dashed #bbb',
                margin: 4,
                cursor: 'pointer',
                fontSize: 32,
                color: '#bbb',
                background: '#f5f5f5',
                position: 'relative',
              }}
              onClick={() => {
                if (dialogFileInputRef.current) dialogFileInputRef.current.click();
              }}
              title="自定义上传"
            >
              +
              <input
                type="file"
                accept="image/*"
                ref={dialogFileInputRef}
                style={{ display: 'none' }}
                onChange={async e => {
                  const file = e.target.files?.[0];
                  if (file) {
                    const formData = new FormData();
                    formData.append('file', file as Blob);
                    const res = await axios.post('http://localhost:3000/wd/upload', formData, {
                      headers: {
                        'Content-Type': 'multipart/form-data',
                        'Authorization': `Bearer ${localStorage.getItem('token')}`
                      }
                    });
                    const url = res.data.path;
                    form.avatar = url
                    tempAvatar = url;
                    setSelectedAvatar(url);
                    setForm((prev) => ({ ...prev, avatar: url }));
                  }
                }}
              />
            </div>
            {/* 其余为预设图片 */}
            {images.slice(1).map((item) => (
              <img
                key={item}
                src={item}
                alt="预设头像"
                className={tempAvatar === item ? style.selectedAvatar : style.img}
                style={{
                  border: tempAvatar === item ? '2px solid #1890ff' : 'none',
                  borderRadius: '50%',
                  margin: 4,
                  width: 60,
                  height: 60,
                  cursor: 'pointer'
                }}
                onClick={() => {
                  tempAvatar = item;
                  setSelectedAvatar(item);
                  setForm((prev) => ({ ...prev, avatar: item }));
                }}
              />
            ))}
          </div>
        </div>
      ),
      closeOnAction: true,
      actions: [
        [
          {
            key: 'cancel',
            text: '保存',
            onClick: () => {
              setForm((prev) => ({ ...prev, avatar: tempAvatar }));
              setSelectedAvatar(tempAvatar);
            }
          },
          {
            key: 'delete',
            text: '取消'
          }
        ]
      ]
    });
  };

  // 保证主页面头像和选中头像同步
  useEffect(() => {
    setSelectedAvatar(form.avatar);
  }, [form.avatar]);

  return (
    <>
      <NavBar onBack={back}>编辑</NavBar>
      <div className={style.editContainer}>
        <form className={style.form}>
          {/* 头像 */}
          <div className={style.formGroup}>
            <label className={style.label}>头像</label>
            <div className={style.avatarBox} >
              <img
                onClick={showButton}
                src={form.avatar || 'https://images.unsplash.com/photo-1620476214170-1d8080f65cdb?ixid=MnwxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8&ixlib=rb-1.2.1&auto=format&fit=crop&w=3150&q=80'}
                alt="头像"
                className={style.avatar}
              />
              <input
                type="file"
                accept="image/*"
                ref={fileInputRef}
                style={{ display: 'none' }}
                onChange={handleAvatarChange}
              />
            </div>
          </div>
          {/* 昵称 */}
          <div className={style.formGroup}>
            <label className={style.label}>昵称</label>
            <input
              className={style.input}
              name="nickname"
              value={form.nickname}
              onChange={handleChange}
              maxLength={16}
              required
            />
          </div>
          {/* 简介 */}
          <div className={style.formGroup}>
            <label className={style.label}>简介</label>
            <textarea
              className={style.textarea}
              name="bio"
              value={form.bio}
              onChange={handleChange}
              maxLength={60}
              rows={3}
            />
          </div>
          {/* 性别 */}
          <div className={style.formGroup}>
            <label className={style.label}>性别</label>
            <select
              className={style.select}
              name="gender"
              value={form.gender}
              onChange={handleChange}
            >
              <option value="male">男</option>
              <option value="female">女</option>
              <option value="other">保密</option>
            </select>
          </div>
          {/* 生日 */}
          <div className={style.formGroup}>
            <label className={style.label}>生日</label>
            <input
              className={style.input}
              type="date"
              name="birthday"
              value={form.birthday}
              onChange={handleChange}
            />
          </div>
          {/* 地区 */}
          <div className={style.formGroup}>
            <label className={style.label}>地区</label>
            <input
              className={style.input}
              name="location"
              value={form.location}
              onChange={handleChange}
              placeholder="如：北京"
            />
          </div>
          {/* 提交按钮 */}
          <button onClick={tisibuttono} className={style.submitBtn} type="submit">保存</button>
        </form>
        <Button
          block
          
        >
        </Button>
      </div>
    </>
  );
}
