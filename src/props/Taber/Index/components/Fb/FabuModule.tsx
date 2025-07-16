import React, { useState } from 'react';
import style from './style/FabuModule.module.css'
import axios from 'axios';
import service from '../../../../../utils/axios';
import { useNavigate } from 'react-router-dom';
import { jwtDecode } from 'jwt-decode';


interface ArticleData {
  title: string;
  cover_image: string;
  user_id: string;
  content: string;
  status: number; // 1: 已发布, 2: 审核中, 3: 已拒绝
  visibility: number; // 1: 公开, 2: 仅好友, 3: 私密
  titlecode: string[]; // 文章标签分类
  showForm: number; // 1: 原预览方案, 2: 新预览方案
  created_at: string;
  updated_at: string;
}

// 预定义的标签选项
const tagOptions = [
  { value: '社会', label: '社会', color: '#ff6b6b' },
  { value: '5G', label: '5G', color: '#4ecdc4' },
  { value: '科技', label: '科技', color: '#45b7d1' },
  { value: '娱乐', label: '娱乐', color: '#96ceb4' },
  { value: '体育', label: '体育', color: '#feca57' },
  { value: '财经', label: '财经', color: '#ff9ff3' },
  { value: '教育', label: '教育', color: '#54a0ff' },
  { value: '健康', label: '健康', color: '#5f27cd' },
  { value: '旅游', label: '旅游', color: '#00d2d3' },
  { value: '美食', label: '美食', color: '#ff9f43' }
];

interface token {
  exp: number
  iat: number
  userId: string
}

export default function FabuModule() {
  const navigate = useNavigate()

  const user:token = jwtDecode(localStorage.getItem('token') as string)
  const [articleData, setArticleData] = useState<ArticleData>({
    title: '',
    cover_image: '',
    user_id: user.userId, // 模拟用户ID
    content: '',
    status: 2, // 默认审核中
    visibility: 1, // 默认公开
    titlecode: [], // 文章标签
    showForm: 1, // 默认使用原预览方案
    created_at: new Date().toISOString(),
    updated_at: new Date().toISOString()
  });

  const [isSubmitting, setIsSubmitting] = useState(false);
  const [previewImage, setPreviewImage] = useState<string>('');

  // 处理输入变化
  const handleInputChange = (field: keyof ArticleData, value: string | number) => {
    setArticleData(prev => ({
      ...prev,
      [field]: value,
      updated_at: new Date().toISOString()
    }));
  };

  // 处理标签选择
  const handleTagToggle = (tagValue: string) => {
    setArticleData(prev => {
      const currentTags = prev.titlecode;
      const newTags = currentTags.includes(tagValue)
        ? currentTags.filter(tag => tag !== tagValue)
        : [...currentTags, tagValue];
      
      return {
        ...prev,
        titlecode: newTags,
        updated_at: new Date().toISOString()
      };
    });
  };

  // 处理图片上传
  const handleImageUpload = async (event: React.ChangeEvent<HTMLInputElement>) => {
    const file = event.target.files?.[0];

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
      setPreviewImage(url);
      handleInputChange('cover_image', url);
    }
  };

  // 处理发布提交
  const handleSubmit = async () => {
    if (!articleData.title.trim() || !articleData.content.trim()) {
      alert('请填写标题和内容');
      return;
    }

    if (articleData.titlecode.length === 0) {
      alert('请至少选择一个标签');
      return;
    }

    setIsSubmitting(true);
    
    try {
      // 准备发送给后端的数据
      const submitData = {
        ...articleData,
        titlecode: articleData.titlecode, // 确保标签数组正确传递
        cover_image: previewImage || articleData.cover_image
      };

      console.log('发布文章数据:', submitData);
      
      // 这里可以调用真实的后端API
      await  service({
        url: '/fb/addFb',
        method: 'POST',
        data: submitData
      })
      
      alert('文章发布成功！正在审核中...');
      navigate('/index')
      // 重置表单
      setArticleData({
        title: '',
        cover_image: '',
        user_id: '',
        content: '',
        status: 2,
        visibility: 1,
        titlecode: [],
        showForm: 1,
        created_at: new Date().toISOString(),
        updated_at: new Date().toISOString()
      });
      setPreviewImage('');
    } catch (error) {
      console.error('发布失败:', error);
      alert('发布失败，请重试');
    } finally {
      setIsSubmitting(false);
    }
  };

  // 渲染原预览方案
  const renderOriginalPreview = () => (
    <div className={style.previewContent}>
      {previewImage && (
        <img src={previewImage} alt="封面" className={style.previewCover} />
      )}
      <h2>{articleData.title || '未设置标题'}</h2>
      
      {/* 显示选中的标签 */}
      {articleData.titlecode.length > 0 && (
        <div className={style.previewTags}>
          {articleData.titlecode.map((tag) => {
            const tagOption = tagOptions.find(option => option.value === tag);
            return (
              <span
                key={tag}
                className={style.previewTag}
                style={{ backgroundColor: tagOption?.color }}
              >
                {tagOption?.label || tag}
              </span>
            );
          })}
        </div>
      )}
      
      <p>{articleData.content || '暂无内容'}</p>
      <div className={style.previewMeta}>
        <span>状态: {articleData.status === 2 ? '审核中' : '已发布'}</span>
        <span>可见性: {
          articleData.visibility === 1 ? '公开' :
          articleData.visibility === 2 ? '仅好友' : '私密'
        }</span>
        <span>标签: {articleData.titlecode.join(', ') || '无'}</span>
      </div>
    </div>
  );

  // 渲染新预览方案
  const renderNewPreview = () => (
    <div className={style.previewContentNew}>
      <div className={style.previewHeader}>
        <h2>{articleData.title || '未设置标题'}</h2>
        
        {/* 显示选中的标签 */}
        {articleData.titlecode.length > 0 && (
          <div className={style.previewTags}>
            {articleData.titlecode.map((tag) => {
              const tagOption = tagOptions.find(option => option.value === tag);
              return (
                <span
                  key={tag}
                  className={style.previewTag}
                  style={{ backgroundColor: tagOption?.color }}
                >
                  {tagOption?.label || tag}
                </span>
              );
            })}
          </div>
        )}
        
        <p className={style.previewContentText}>{articleData.content || '暂无内容'}</p>
      </div>
      
      {/* 图片在下方 */}
      {previewImage && (
        <div className={style.previewImageContainer}>
          <img src={previewImage} alt="封面" className={style.previewCoverNew} />
        </div>
      )}
      
      <div className={style.previewMeta}>
        <span>状态: {articleData.status === 2 ? '审核中' : '已发布'}</span>
        <span>可见性: {
          articleData.visibility === 1 ? '公开' :
          articleData.visibility === 2 ? '仅好友' : '私密'
        }</span>
        <span>标签: {articleData.titlecode.join(', ') || '无'}</span>
      </div>
    </div>
  );

  return (
    <div className={style.container}>
      <div className={style.header}>
        <h1>发布文章</h1>
        <p>分享你的想法和见解</p>
      </div>

      <div className={style.form}>
        {/* 标题输入 */}
        <div className={style.formGroup}>
          <label className={style.label}>文章标题 *</label>
          <input
            type="text"
            className={style.titleInput}
            placeholder="请输入文章标题..."
            value={articleData.title}
            onChange={(e) => handleInputChange('title', e.target.value)}
            maxLength={100}
          />
          <span className={style.charCount}>{articleData.title.length}/100</span>
        </div>

        {/* 标签选择 */}
        <div className={style.formGroup}>
          <label className={style.label}>文章标签 *</label>
          <div className={style.tagContainer}>
            {tagOptions.map((tag) => (
              <button
                key={tag.value}
                type="button"
                className={`${style.tagButton} ${
                  articleData.titlecode.includes(tag.value) ? style.tagSelected : ''
                }`}
                onClick={() => handleTagToggle(tag.value)}
                style={{
                  '--tag-color': tag.color
                } as React.CSSProperties}
              >
                {tag.label}
              </button>
            ))}
          </div>
          <div className={style.selectedTags}>
            {articleData.titlecode.length > 0 && (
              <span className={style.tagCount}>已选择 {articleData.titlecode.length} 个标签</span>
            )}
          </div>
        </div>

        {/* 封面图片 */}
        <div className={style.formGroup}>
          <label className={style.label}>封面图片</label>
          <div className={style.imageUpload}>
            <input
              type="file"
              id="cover-image"
              accept="image/*"
              onChange={handleImageUpload}
              className={style.fileInput}
            />
            <label htmlFor="cover-image" className={style.uploadButton}>
              {previewImage ? (
                <img src={previewImage} alt="封面预览" className={style.previewImage} />
              ) : (
                <div className={style.uploadPlaceholder}>
                  <span className={style.uploadIcon}>📷</span>
                  <span>点击上传封面图片</span>
                </div>
              )}
            </label>
          </div>
        </div>

        {/* 内容输入 */}
        <div className={style.formGroup}>
          <label className={style.label}>文章内容 *</label>
          <textarea
            className={style.contentInput}
            placeholder="请输入文章内容..."
            value={articleData.content}
            onChange={(e) => handleInputChange('content', e.target.value)}
            rows={10}
            maxLength={5000}
          />
          <span className={style.charCount}>{articleData.content.length}/5000</span>
        </div>

        {/* 可见性设置 */}
        <div className={style.formGroup}>
          <label className={style.label}>可见性设置</label>
          <div className={style.visibilityOptions}>
            <label className={style.radioOption}>
              <input
                type="radio"
                name="visibility"
                value={1}
                checked={articleData.visibility === 1}
                onChange={(e) => handleInputChange('visibility', Number(e.target.value))}
              />
              <span>公开可见</span>
            </label>
            <label className={style.radioOption}>
              <input
                type="radio"
                name="visibility"
                value={2}
                checked={articleData.visibility === 2}
                onChange={(e) => handleInputChange('visibility', Number(e.target.value))}
              />
              <span>仅好友可见</span>
            </label>
            <label className={style.radioOption}>
              <input
                type="radio"
                name="visibility"
                value={3}
                checked={articleData.visibility === 3}
                onChange={(e) => handleInputChange('visibility', Number(e.target.value))}
              />
              <span>私密</span>
            </label>
          </div>
        </div>

        {/* 预览方案选择 */}
        <div className={style.formGroup}>
          <label className={style.label}>预览方案</label>
          <div className={style.previewOptions}>
            <label className={style.radioOption}>
              <input
                type="radio"
                name="showForm"
                value={1}
                checked={articleData.showForm === 1}
                onChange={(e) => handleInputChange('showForm', Number(e.target.value))}
              />
              <span>原预览方案</span>
            </label>
            <label className={style.radioOption}>
              <input
                type="radio"
                name="showForm"
                value={2}
                checked={articleData.showForm === 2}
                onChange={(e) => handleInputChange('showForm', Number(e.target.value))}
              />
              <span>新预览方案</span>
            </label>
          </div>
        </div>

        {/* 发布按钮 */}
        <div className={style.submitArea}>
          <button
            className={`${style.submitButton} ${isSubmitting ? style.submitting : ''}`}
            onClick={handleSubmit}
            disabled={isSubmitting}
          >
            {isSubmitting ? '发布中...' : '发布文章'}
          </button>
        </div>
      </div>

      {/* 预览区域 */}
      {articleData.title || articleData.content ? (
        <div className={style.preview}>
          <h3>预览</h3>
          {articleData.showForm === 1 ? renderOriginalPreview() : renderNewPreview()}
        </div>
      ) : null}
    </div>
  );
}

