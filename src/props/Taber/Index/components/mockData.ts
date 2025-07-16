// 模拟文章数据
export interface ArticleData {
  id: number;
  title: string;
  cover_image: string;
  user_id: number;
  content: string;
  status: number; // 1: 已发布, 2: 审核中, 3: 已拒绝
  visibility: number; // 1: 公开, 2: 仅好友, 3: 私密
  created_at: string;
  updated_at: string;
  author_name: string;
  author_avatar: string;
  likes_count: number;
  comments_count: number;
  shares_count: number;
}

// 模拟用户数据
export const mockUsers = [
  {
    id: 1,
    name: "张三",
    avatar: "data:image/svg+xml;base64,PHN2ZyB3aWR0aD0iMjAwIiBoZWlnaHQ9IjIwMCIgdmlld0JveD0iMCAwIDIwMCAyMDAiIGZpbGw9Im5vbmUiIHhtbG5zPSJodHRwOi8vd3d3LnczLm9yZy8yMDAwL3N2ZyI+CjxyZWN0IHdpZHRoPSIyMDAiIGhlaWdodD0iMjAwIiBmaWxsPSIjZmY4MjAwIi8+CjxjaXJjbGUgY3g9IjEwMCIgY3k9IjEwMCIgcj0iNDAiIGZpbGw9IiNmZmZmZmYiLz4KPHN2ZyB4PSI4MCIgeT0iODAiIHdpZHRoPSI0MCIgaGVpZ2h0PSI0MCIgdmlld0JveD0iMCAwIDI0IDI0IiBmaWxsPSJub25lIiB4bWxucz0iaHR0cDovL3d3dy53My5vcmcvMjAwMC9zdmciPgo8cGF0aCBkPSJNMTIgMTJDMTRuMjEgMTIgMTIgMTQgMTIgMTJaIiBmaWxsPSIjZmY4MjAwIi8+CjxwYXRoIGQ9Ik0xMiAyQzYuNDggMiAyIDYuNDggMiAxMkMyIDE3LjUyIDYuNDggMjIgMTIgMjJDMzUuNTIgMjIgMjIgMTcuNTIgMjIgMTJDMjIgNi40OCAxNy41MiAyIDEyIDJaIiBmaWxsPSJub25lIiBzdHJva2U9IiNmZmZmZmYiIHN0cm9rZS13aWR0aD0iMiIvPgo8L3N2Zz4KPC9zdmc+",
    bio: "热爱写作的程序员"
  },
  {
    id: 2,
    name: "李四",
    avatar: "data:image/svg+xml;base64,PHN2ZyB3aWR0aD0iMjAwIiBoZWlnaHQ9IjIwMCIgdmlld0JveD0iMCAwIDIwMCAyMDAiIGZpbGw9Im5vbmUiIHhtbG5zPSJodHRwOi8vd3d3LnczLm9yZy8yMDAwL3N2ZyI+CjxyZWN0IHdpZHRoPSIyMDAiIGhlaWdodD0iMjAwIiBmaWxsPSIjNGVjZGM0Ii8+CjxjaXJjbGUgY3g9IjEwMCIgY3k9IjEwMCIgcj0iNDAiIGZpbGw9IiNmZmZmZmYiLz4KPHN2ZyB4PSI4MCIgeT0iODAiIHdpZHRoPSI0MCIgaGVpZ2h0PSI0MCIgdmlld0JveD0iMCAwIDI0IDI0IiBmaWxsPSJub25lIiB4bWxucz0iaHR0cDovL3d3dy53My5vcmcvMjAwMC9zdmciPgo8cGF0aCBkPSJNMTIgMTJDMTRuMjEgMTIgMTIgMTQgMTIgMTJaIiBmaWxsPSIjNGVjZGM0Ii8+CjxwYXRoIGQ9Ik0xMiAyQzYuNDggMiAyIDYuNDggMiAxMkMyIDE3LjUyIDYuNDggMjIgMTIgMjJDMzUuNTIgMjIgMjIgMTcuNTIgMjIgMTJDMjIgNi40OCAxNy41MiAyIDEyIDJaIiBmaWxsPSJub25lIiBzdHJva2U9IiNmZmZmZmYiIHN0cm9rZS13aWR0aD0iMiIvPgo8L3N2Zz4KPC9zdmc+",
    bio: "设计师兼摄影师"
  }
];

// 模拟已发布的文章
export const mockArticles: ArticleData[] = [
  {
    id: 1,
    title: "React开发最佳实践分享",
    cover_image: "data:image/svg+xml;base64,PHN2ZyB3aWR0aD0iNTAwIiBoZWlnaHQ9IjMwMCIgdmlld0JveD0iMCAwIDUwMCAzMDAiIGZpbGw9Im5vbmUiIHhtbG5zPSJodHRwOi8vd3d3LnczLm9yZy8yMDAwL3N2ZyI+CjxyZWN0IHdpZHRoPSI1MDAiIGhlaWdodD0iMzAwIiBmaWxsPSIjZmY4MjAwIi8+Cjx0ZXh0IHg9IjI1MCIgeT0iMTUwIiBmb250LWZhbWlseT0iQXJpYWwiIGZvbnQtc2l6ZT0iMjQiIGZpbGw9IiNmZmZmZmYiIHRleHQtYW5jaG9yPSJtaWRkbGUiPlJlYWN0IOWbvueJhzwvdGV4dD4KPC9zdmc+",
    user_id: 1,
    content: `# React开发最佳实践分享

作为一名前端开发者，我想和大家分享一些React开发中的最佳实践。

## 1. 组件设计原则
- 单一职责原则
- 可复用性
- 可测试性

## 2. 状态管理
- 合理使用useState和useEffect
- 考虑使用Context API
- 复杂状态考虑Redux

## 3. 性能优化
- 使用React.memo
- 合理使用useCallback和useMemo
- 避免不必要的重渲染

希望这些经验对大家有帮助！`,
    status: 1,
    visibility: 1,
    created_at: "2024-01-15T10:30:00Z",
    updated_at: "2024-01-15T10:30:00Z",
    author_name: "张三",
    author_avatar: "data:image/svg+xml;base64,PHN2ZyB3aWR0aD0iMjAwIiBoZWlnaHQ9IjIwMCIgdmlld0JveD0iMCAwIDIwMCAyMDAiIGZpbGw9Im5vbmUiIHhtbG5zPSJodHRwOi8vd3d3LnczLm9yZy8yMDAwL3N2ZyI+CjxyZWN0IHdpZHRoPSIyMDAiIGhlaWdodD0iMjAwIiBmaWxsPSIjZmY4MjAwIi8+CjxjaXJjbGUgY3g9IjEwMCIgY3k9IjEwMCIgcj0iNDAiIGZpbGw9IiNmZmZmZmYiLz4KPHN2ZyB4PSI4MCIgeT0iODAiIHdpZHRoPSI0MCIgaGVpZ2h0PSI0MCIgdmlld0JveD0iMCAwIDI0IDI0IiBmaWxsPSJub25lIiB4bWxucz0iaHR0cDovL3d3dy53My5vcmcvMjAwMC9zdmciPgo8cGF0aCBkPSJNMTIgMTJDMTRuMjEgMTIgMTIgMTQgMTIgMTJaIiBmaWxsPSIjZmY4MjAwIi8+CjxwYXRoIGQ9Ik0xMiAyQzYuNDggMiAyIDYuNDggMiAxMkMyIDE3LjUyIDYuNDggMjIgMTIgMjJDMzUuNTIgMjIgMjIgMTcuNTIgMjIgMTJDMjIgNi40OCAxNy41MiAyIDEyIDJaIiBmaWxsPSJub25lIiBzdHJva2U9IiNmZmZmZmYiIHN0cm9rZS13aWR0aD0iMiIvPgo8L3N2Zz4KPC9zdmc+",
    likes_count: 128,
    comments_count: 32,
    shares_count: 15
  },
  {
    id: 2,
    title: "设计思维在产品开发中的应用",
    cover_image: "data:image/svg+xml;base64,PHN2ZyB3aWR0aD0iNTAwIiBoZWlnaHQ9IjMwMCIgdmlld0JveD0iMCAwIDUwMCAzMDAiIGZpbGw9Im5vbmUiIHhtbG5zPSJodHRwOi8vd3d3LnczLm9yZy8yMDAwL3N2ZyI+CjxyZWN0IHdpZHRoPSI1MDAiIGhlaWdodD0iMzAwIiBmaWxsPSIjNGVjZGM0Ii8+Cjx0ZXh0IHg9IjI1MCIgeT0iMTUwIiBmb250LWZhbWlseT0iQXJpYWwiIGZvbnQtc2l6ZT0iMjQiIGZpbGw9IiNmZmZmZmYiIHRleHQtYW5jaG9yPSJtaWRkbGUiPuekuuS+i+WbvueJhzwvdGV4dD4KPC9zdmc+",
    user_id: 2,
    content: `# 设计思维在产品开发中的应用

设计思维不仅仅是一种方法论，更是一种思维方式。在产品开发中，它能够帮助我们更好地理解用户需求，创造更好的用户体验。

## 核心要素
1. **同理心** - 深入理解用户
2. **定义问题** - 明确要解决的问题
3. **创意构思** - 产生创新想法
4. **原型制作** - 快速验证想法
5. **测试反馈** - 持续改进

## 实践案例
通过设计思维，我们成功改进了产品的用户界面，用户满意度提升了40%。

让我们一起用设计思维创造更好的产品！`,
    status: 1,
    visibility: 1,
    created_at: "2024-01-14T14:20:00Z",
    updated_at: "2024-01-14T14:20:00Z",
    author_name: "李四",
    author_avatar: "data:image/svg+xml;base64,PHN2ZyB3aWR0aD0iMjAwIiBoZWlnaHQ9IjIwMCIgdmlld0JveD0iMCAwIDIwMCAyMDAiIGZpbGw9Im5vbmUiIHhtbG5zPSJodHRwOi8vd3d3LnczLm9yZy8yMDAwL3N2ZyI+CjxyZWN0IHdpZHRoPSIyMDAiIGhlaWdodD0iMjAwIiBmaWxsPSIjNGVjZGM0Ii8+CjxjaXJjbGUgY3g9IjEwMCIgY3k9IjEwMCIgcj0iNDAiIGZpbGw9IiNmZmZmZmYiLz4KPHN2ZyB4PSI4MCIgeT0iODAiIHdpZHRoPSI0MCIgaGVpZ2h0PSI0MCIgdmlld0JveD0iMCAwIDI0IDI0IiBmaWxsPSJub25lIiB4bWxucz0iaHR0cDovL3d3dy53My5vcmcvMjAwMC9zdmciPgo8cGF0aCBkPSJNMTIgMTJDMTRuMjEgMTIgMTIgMTQgMTIgMTJaIiBmaWxsPSIjNGVjZGM0Ii8+CjxwYXRoIGQ9Ik0xMiAyQzYuNDggMiAyIDYuNDggMiAxMkMyIDE3LjUyIDYuNDggMjIgMTIgMjJDMzUuNTIgMjIgMjIgMTcuNTIgMjIgMTJDMjIgNi40OCAxNy41MiAyIDEyIDJaIiBmaWxsPSJub25lIiBzdHJva2U9IiNmZmZmZmYiIHN0cm9rZS13aWR0aD0iMiIvPgo8L3N2Zz4KPC9zdmc+",
    likes_count: 89,
    comments_count: 18,
    shares_count: 7
  }
];


export const mockApi = {
  // 发布文章
  publishArticle: async (articleData: Omit<ArticleData, 'id' | 'author_name' | 'author_avatar' | 'likes_count' | 'comments_count' | 'shares_count'>): Promise<ArticleData> => {
    await new Promise(resolve => setTimeout(resolve, 1000));
    
    const newArticle: ArticleData = {
      ...articleData,
      id: Date.now(),
      author_name: mockUsers.find(user => user.id === articleData.user_id)?.name || "未知用户",
      author_avatar: mockUsers.find(user => user.id === articleData.user_id)?.avatar || "",
      likes_count: 0,
      comments_count: 0,
      shares_count: 0
    };
    
    // 模拟添加到文章列表
    mockArticles.unshift(newArticle);
    
    return newArticle;
  },
  
  // 获取文章列表
  getArticles: async (): Promise<ArticleData[]> => {
    await new Promise(resolve => setTimeout(resolve, 500));
    return mockArticles.filter(article => article.status === 1); // 只返回已发布的文章
  },
  
  // 获取用户信息
  getUser: async (userId: number) => {
    await new Promise(resolve => setTimeout(resolve, 200));
    return mockUsers.find(user => user.id === userId);
  }
}; 