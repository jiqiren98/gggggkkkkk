import React, { useState } from 'react';
import style from "./style/Login.module.css";
import { request } from '../../utils/axios';
import { useNavigate } from 'react-router-dom';

export default function LoginModule() {
  type user = {
    username: string,
    password: string,
    confirmPassword?: string,
    email?: string,
  }
  const navigate = useNavigate()
  const [active, setActive] = useState(1); // 1: 登录, 0: 注册
  const [formData, setFormData] = useState<user>({
    username: '',
    password: '',
    confirmPassword: '', // 仅注册用
    email: '', // 仅注册用
  });
  const [errors, setErrors] = useState({
    username: '',
    password: '',
    confirmPassword: '',
    email: '',
  });
  const [agreeToTerms, setAgreeToTerms] = useState(false); // 协议同意状态

  const handleChange = (e: any) => {
    const { name, value } = e.target;
    console.log(name, value)
    setFormData({
      ...formData,
      [name]: value,
    });
    // 清除当前字段的错误
    setErrors({
      ...errors,
      [name]: '',
    });
  };

  const validateForm = () => {
    let valid = true;
    const newErrors = { ...errors };

    // 用户名校验
    if (!formData.username.trim()) {
      newErrors.username = '用户名不能为空';
      valid = false;
    } else if (formData.username.length < 4) {
      newErrors.username = '用户名至少4个字符';
      valid = false;
    } else {
      newErrors.username = '';
    }

    // 密码校验
    if (!formData.password) {
      newErrors.password = '密码不能为空';
      valid = false;
    } else if (formData.password.length < 6) {
      newErrors.password = '密码至少6个字符';
      valid = false;
    } else {
      newErrors.password = '';
    }

    // 确认密码校验
    if (!formData.confirmPassword) {
      newErrors.confirmPassword = '请再次输入密码';
      valid = false;
    } else if (formData.password !== formData.confirmPassword) {
      newErrors.confirmPassword = '两次密码不一致';
      valid = false;
    } else {
      newErrors.confirmPassword = '';
    }

    setErrors(newErrors);
    return valid;
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (active === 0 && validateForm()) {
      // 注册逻辑
      console.log('注册数据:', formData);
      login()
      setActive(1)
      // 清空表单或跳转
    } else {
      // // 检查是否同意协议
      if (!agreeToTerms) {
        alert('请先同意用户协议和隐私政策');
        return;
      }
      // 登录逻辑
      console.log('登录数据:', formData);
      logins()
      // navigate('/as') 跳转路由
      // 清空表单或跳转
    }
  };

  async function login() {
    try {
      const res = await request({
        url: '/login/loginpost',
        method: 'POST',
        data: { username: formData.username, password: formData.password }
      })
      console.log(res.data)
    } catch (err) {
      console.error(err)
    }
  }

  async function logins() {
    try {
      const res = await request({
        url: `/login/index?user=${formData.username}&password=${formData.password}`,
        method: 'GET',
        data: { username: formData.username, password: formData.password }
      })
      localStorage.setItem('token', JSON.stringify(res.data)) //添加token存储
      navigate('/index')
    } catch (err) {
      console.error(err)
    }
  }

  return (
    <div className={style.login}>
      {/* 浮动背景方块 */}
      <div className={`${style.bgSquare} ${style.bgSquare1}`}></div>
      <div className={`${style.bgSquare} ${style.bgSquare2}`}></div>
      <div className={`${style.bgSquare} ${style.bgSquare3}`}></div>
      <div className={`${style.bgSquare} ${style.bgSquare4}`}></div>
      <div className={`${style.bgSquare} ${style.bgSquare5}`}></div>
      <div className={style.login_box}>
        <div className={style.login_height}>
          {/* 灰色背景板 */}
          <div
            className={style.bg}
            style={{
              transform: `translateX(${active * 100}%)`
            }}
          />
          <span
            className={style.size}
            aria-selected={active === 1}
            onClick={() => setActive(1)}
          >登录</span>
          <span
            className={style.size}
            aria-selected={active === 0}
            onClick={() => setActive(0)}
          >注册</span>
        </div>
        <div className={style.login_bottome}>
          <form onSubmit={handleSubmit}>
            {active === 1 && (<>
              {/* 用户名 */}
              <div className={style.form_group}>
                <input
                  type="text"
                  name="username"
                  placeholder="用户名"
                  value={formData.username}
                  onChange={handleChange}
                  className={errors.username ? style.error_input : ''}
                />
                {errors.username && <span className={style.error_text}>{errors.username}</span>}
              </div>

              {/* 密码 */}
              <div className={style.form_group}>
                <input
                  type="password"
                  name="password"
                  placeholder="密码"
                  value={formData.password}
                  onChange={handleChange}
                  className={errors.password ? style.error_input : ''}
                />
                {errors.password && <span className={style.error_text}>{errors.password}</span>}
              </div>
            </>)}

            {/* 注册时才显示的字段 */}
            {active === 0 && (
              <>
                {/* 用户名 */}
                <div className={style.form_group}>
                  <input
                    type="text"
                    name="username"
                    placeholder="用户名"
                    value={formData.username}
                    onChange={handleChange}
                    className={errors.username ? style.error_input : ''}
                    autoComplete="username"
                  />
                  {errors.username && <span className={style.error_text}>{errors.username}</span>}
                </div>

                {/* 密码 */}
                <div className={style.form_group}>
                  <input
                    type="password"
                    name="password"
                    placeholder="密码"
                    value={formData.password}
                    onChange={handleChange}
                    className={errors.password ? style.error_input : ''}
                    autoComplete="new-password"
                  />
                  {errors.password && <span className={style.error_text}>{errors.password}</span>}
                </div>

                {/* 确认密码 */}
                <div className={style.form_group}>
                  <input
                    type="password"
                    name="confirmPassword"
                    placeholder="确认密码"
                    value={formData.confirmPassword}
                    onChange={handleChange}
                    className={errors.confirmPassword ? style.error_input : ''}
                    autoComplete="new-password"
                  />
                  {errors.confirmPassword && (
                    <span className={style.error_text}>{errors.confirmPassword}</span>
                  )}
                </div>
              </>
            )}

            {/* 协议同意复选框 */}
            {active === 1 && (
              <div className={style.agreement_container}>
                <label className={style.agreement_label}>
                  <input
                    type="checkbox"
                    checked={agreeToTerms}
                    onChange={(e) => setAgreeToTerms(e.target.checked)}
                    className={style.agreement_checkbox}
                  />
                  <span className={style.agreement_text}>
                    我已阅读并同意
                    <a href="#" className={style.agreement_link} onClick={(e) => e.preventDefault()}>
                      《用户协议》
                    </a>
                    和
                    <a href="#" className={style.agreement_link} onClick={(e) => e.preventDefault()}>
                      《隐私政策》
                    </a>
                  </span>
                </label>
              </div>
            )}

            <button
              type="submit"
              className={`${style.submit_btn} ${active === 1 && !agreeToTerms ? style.disabled_btn : ''}`}
              disabled={active === 1 && !agreeToTerms}
            >
              {active === 1 ? '登录' : '注册'}
            </button>
          </form>
        </div>
      </div>
    </div>
  );
}