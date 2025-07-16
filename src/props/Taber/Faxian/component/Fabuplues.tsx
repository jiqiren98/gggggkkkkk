import React, { useState } from 'react'
import axios from 'axios'
import service from '../../../../utils/axios'; 


const CHUNK_SIZE = 2 * 1024 * 1024; // 2MB

function getFileHash(file: File): Promise<string> {
  // 简单 hash: 文件名+大小+lastModified
  return Promise.resolve(
    `${file.name}_${file.size}_${file.lastModified}`
  );
}


export default function Fabuplues() {
  const [title, setTitle] = useState('')
  const [desc, setDesc] = useState('')
  const [type, setType] = useState('')
  const [file, setFile] = useState<File | null>(null)
  const [progress, setProgress] = useState(0)
  const [uploading, setUploading] = useState(false)
  const [urls,setUrls] = useState('')

  // 分片上传主流程
  const handleFileChange = async (e: React.ChangeEvent<HTMLInputElement>) => {
    const f = e.target.files?.[0]
    if (!f) return
    setFile(f)
    setProgress(0)
    setUploading(true)
    // 1. 生成 fileHash
    const fileHash = await getFileHash(f)
    // 2. 查询已上传分片
    const checkRes = await axios.get('http://localhost:3000/fbs/check', { params: { fileHash } })
    const uploadedChunks: string[] = checkRes.data.data || []
    // 3. 切片并上传
    const totalChunks = Math.ceil(f.size / CHUNK_SIZE)
    let uploaded = 0
    for (let i = 0; i < totalChunks; i++) {
      if (uploadedChunks.includes(i.toString())) {
        uploaded++
        setProgress(Math.round((uploaded / totalChunks) * 100))
        continue // 跳过已上传分片
      }
      const chunk = f.slice(i * CHUNK_SIZE, (i + 1) * CHUNK_SIZE)
      const formData = new FormData()
      formData.append('file', chunk)
      formData.append('filename', f.name)
      formData.append('chunkIndex', i.toString())
      formData.append('totalChunks', totalChunks.toString())
      formData.append('fileHash', fileHash)
      await axios.post('http://localhost:3000/fbs/upload', formData)
      uploaded++
      setProgress(Math.round((uploaded / totalChunks) * 100))
    }
    
    await axios.post('http://localhost:3000/fbs/merge', {
      filename: f.name,
      fileHash,
      totalChunks
    }).then(res => {
      setUrls(res.data.data.url)
    })
    setUploading(false)
    setProgress(100)
    alert('上传成功！')
  }



  const addButton = () => {
    const params  = { url:urls,content:desc,types:type,title:title }
    service({
      url: '/fb/addSiP',
      method: 'POST',
      data: params
    })
  }

  return (
    <div style={{ maxWidth: 480, margin: '0 auto', padding: 20, background: '#fff', borderRadius: 12, boxShadow: '0 2px 8px rgba(0,0,0,0.06)', marginTop: 24 }}>
      <h2 style={{ textAlign: 'center', marginBottom: 24 }}>发布视频</h2>
      <div style={{ marginBottom: 16 }}>
        <label style={{ display: 'block', marginBottom: 6 }}>标题</label>
        <input
          style={{ width: '100%', padding: 8, borderRadius: 6, border: '1px solid #ddd', fontSize: 16 }}
          value={title}
          onChange={e => setTitle(e.target.value)}
          placeholder="请输入视频标题"
        />
      </div>
      <div style={{ marginBottom: 16 }}>
        <label style={{ display: 'block', marginBottom: 6 }}>视频文案</label>
        <textarea
          style={{ width: '100%', padding: 8, borderRadius: 6, border: '1px solid #ddd', fontSize: 16, minHeight: 60 }}
          value={desc}
          onChange={e => setDesc(e.target.value)}
          placeholder="请输入视频文案"
        />
      </div>
      <div style={{ marginBottom: 16 }}>
        <label style={{ display: 'block', marginBottom: 6 }}>视频类型</label>
        <select
          style={{ width: '100%', padding: 8, borderRadius: 6, border: '1px solid #ddd', fontSize: 16 }}
          value={type}
          onChange={e => setType(e.target.value)}
        >
          <option value="">请选择类型</option>
          <option value="vlog">Vlog</option>
          <option value="旅游">旅游</option>
          <option value="美食">美食</option>
          <option value="科技">科技</option>
          <option value="娱乐">娱乐</option>
        </select>
      </div>
      <div style={{ marginBottom: 24 }}>
        <label style={{ display: 'block', marginBottom: 6 }}>上传视频</label>
        <input
          type="file"
          accept="video/*"
          onChange={handleFileChange}
          disabled={uploading}
        />
        {file && <div style={{ marginTop: 8, color: '#4ecdc4' }}>已选择：{file.name}</div>}
        {uploading && (
          <div style={{ marginTop: 8 }}>
            <div style={{ height: 8, background: '#eee', borderRadius: 4, overflow: 'hidden' }}>
              <div style={{ width: `${progress}%`, height: 8, background: '#4ecdc4', transition: 'width 0.2s' }} />
            </div>
            <div style={{ fontSize: 14, color: '#888', marginTop: 4 }}>{progress}%</div>
          </div>
        )}
      </div>
      <button
        style={{ width: '100%', background: '#4ecdc4', color: '#fff', border: 'none', borderRadius: 8, padding: 12, fontSize: 18, cursor: 'pointer' }}
        onClick={() => { addButton() }}
        disabled={uploading}
      >
        发布
      </button>
    </div>
  )
}
