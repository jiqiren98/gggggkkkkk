import { useEffect, useState } from 'react'
import service, { request } from '../../../utils/axios'
import { useNavigate } from 'react-router-dom';
import { Toast, Checkbox, Modal } from 'antd-mobile';


interface UserData {
  _id: string;
  userId: any,
  beuserID: any,
  context: string,
  __v: number;
}

interface UserDatas {
  _id: string;
  userId: any,
  beuserID: any,
  content: any,
  __v: number;
}

export default function Message() {
  const [tab, setTab] = useState<'friend' | 'pending'>('friend')
  const [friends, setFriends] = useState<UserDatas[]>([])
  const [pending, setPending] = useState<UserData[]>([])
  const navgiate = useNavigate()
  const [showGroupDialog, setShowGroupDialog] = useState(false);
  const [groupName, setGroupName] = useState('');
  const [selectedMembers, setSelectedMembers] = useState<string[]>([]);
  // 获取群聊列表
  const [groups, setGroups] = useState<any[]>([]);

  // 你可以用接口替换模拟数据  申请好友
  async function getDate() {
    const res = await request<UserData[]>({
      url: '/hys/indexs',
      method: 'GET',
    })
    setPending(res.data)
  }



  // 好友表
  async function getList() {
    const res = await request({
      url: '/hy/index',
      method: 'GET',
    })
    setFriends(res.data)
  }

  // 获取群聊列表
  async function getGroups() {
    const res = await request({ url: '/hy/qun', method: 'GET' });
    setGroups(res.data);
  }


  // 拿消息
  const [num,setNum] = useState(null)
  async function getLists () {
    const res = await service({
      url:'/hy/indexs',
      method:'GET'
    })
    setNum(res.data)
  }
  // 回收消息
  function getDates () {
    service({
      url: '/hy/jiu',
      method: 'POST',
      data:num
    })
  }


  useEffect(() => {
    getDate();
    getList();
    getGroups();
    getLists()
  }, []);

  useEffect(()=>{
    getDates()
  },[num])
  


  const tybutton = async (id: string) => {
    const list = pending.filter(item => {
      return item._id = id
    })
    const params = { id: list[0]._id, userId: list[0].userId._id, beuserID: list[0].beuserID._id, content: list[0].context }
    await request<UserData[]>({
      url: '/hy/addhy',
      method: 'POST',
      data: params
    })
  }

  const navButton = (item: any) => {
    localStorage.setItem('user', JSON.stringify(item.userId._id))
    navgiate('/Chat')
  }

  // 创建群聊
  const handleCreateGroup = async () => {
    if (!groupName.trim() || selectedMembers.length === 0) {
      Toast.show({ content: '请输入群聊名称并选择成员' });
      return;
    }
    await request({
      url: '/hy/createQun',
      method: 'POST',
      data: {
        qunname: groupName,
        Member: selectedMembers.map(id => ({ userId: id }))
      }
    });
    setShowGroupDialog(false);
    setGroupName('');
    setSelectedMembers([]);
    getGroups();
  };

  return (
    <div>
      {/* Tab导航 */}
      <div style={{ display: 'flex', borderBottom: '1px solid #eee', marginBottom: 16 }}>
        <div
          style={{ flex: 1, textAlign: 'center', padding: 12, cursor: 'pointer', fontWeight: tab === 'friend' ? 'bold' : 'normal', borderBottom: tab === 'friend' ? '2px solid #ff8200' : 'none' }}
          onClick={() => setTab('friend')}
        >
          好友
        </div>
        <div
          style={{ flex: 1, textAlign: 'center', padding: 12, cursor: 'pointer', fontWeight: tab === 'pending' ? 'bold' : 'normal', borderBottom: tab === 'pending' ? '2px solid #ff8200' : 'none' }}
          onClick={() => setTab('pending')}
        >
          未通过
        </div>
      </div>

      {/* Tab内容区 */}
      {tab === 'friend' ? (
        <div>
          <div style={{display:'flex',justifyContent:'right'}}>
            <span style={{padding:'5px 10px', backgroundColor:'#e67300',color:'#FFF'}} onClick={() => setShowGroupDialog(true)}>创建群聊</span>
          </div>
          {friends.length === 0 ? <div style={{ color: '#aaa', textAlign: 'center' }}>暂无好友</div> :
            friends.map(f => (
              <div onClick={() => { navButton(f) }} key={f._id} style={{ display: 'flex', alignItems: 'center', padding: 12, borderBottom: '1px solid #f5f5f5' }}>
                <img src={f.userId.image} alt="avatar" style={{ width: 40, height: 40, borderRadius: '50%', marginRight: 12 }} />
                <div>
                  <div style={{ fontWeight: 500 }}>{f.userId.username}</div>
                  {/* <div style={{ color: '#888', fontSize: 12 }}>{f.sign}</div> */}
                </div>
              </div>
            ))}
        </div>
      ) : (
        <div>
          {pending.length === 0 ? <div style={{ color: '#aaa', textAlign: 'center' }}>暂无未通过申请</div> :
            pending.map(p => (
              <div key={p._id} style={{ display: 'flex', alignItems: 'center', padding: 12, borderBottom: '1px solid #f5f5f5' }}>
                {/* <img src={p.avatar || 'https://via.placeholder.com/40x40/ccc/fff?text=头像'} alt="avatar" style={{ width: 40, height: 40, borderRadius: '50%', marginRight: 12 }} /> */}
                <div style={{ flex: 1 }}>
                  <div style={{ fontWeight: 500 }}>{p.userId.username}</div>
                  <div style={{ color: '#888', fontSize: 12 }}>{p.context}</div>
                  {/* <div style={{ color: '#bbb', fontSize: 11 }}>申请时间：{p.applyTime}</div> */}
                </div>
                <button onClick={() => { tybutton(p._id) }}>同意</button>
                <button>取消</button>
              </div>
            ))}
        </div>
      )}
      
      {/* 群聊创建对话框 */}
      <Modal
        visible={showGroupDialog}
        content={
          <div>
            <div style={{marginBottom:8}}>群聊名称：</div>
            <input style={{width:'100%',marginBottom:12}} value={groupName} onChange={e => setGroupName(e.target.value)} placeholder="请输入群聊名称" />
            <div style={{marginBottom:8}}>选择成员：</div>
            <div style={{maxHeight:200,overflowY:'auto'}}>
              {friends.map(f => (
                <div key={f.userId._id}>
                  <Checkbox
                    checked={selectedMembers.includes(f.userId._id)}
                    onChange={v => {
                      setSelectedMembers(prev => v ? [...prev, f.userId._id] : prev.filter(id => id !== f.userId._id));
                    }}
                  >{f.userId.username}</Checkbox>
                </div>
              ))}
            </div>
          </div>
        }
        closeOnMaskClick
        onClose={() => setShowGroupDialog(false)}
        actions={[{ key: 'ok', text: '创建', onClick: handleCreateGroup }]}
      />

      {/* 好友表和群聊表合并显示 */}
      {tab === 'friend' ?
        <>
          {groups.map(g => (
            <div onClick={()=>{navgiate(`/qun?qunname=${g.qunname}`)}} key={g._id} style={{ display: 'flex', alignItems: 'center', padding: 12, borderBottom: '1px solid #f5f5f5', background: '#f7f7f7' }}>
              <div style={{ width: 40, height: 40, borderRadius: '50%', background: '#e67300', color: '#fff', display: 'flex', alignItems: 'center', justifyContent: 'center', marginRight: 12, fontWeight: 'bold' }}>群</div>
              <div>
                <div style={{ fontWeight: 500 }}>{g.qunname}</div>
                <div style={{ color: '#888', fontSize: 12 }}>群成员数：{g.Member.length}</div>
              </div>
            </div>
          ))}
        </>
      :
      ''}
      


      
    </div>
  )
}
