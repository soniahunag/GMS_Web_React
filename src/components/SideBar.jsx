import { NavLink, useLocation } from "react-router-dom";  //import NavLink for create link for every function page
import { useEffect,useState } from "react"; //import useEffect to be listener monitor the state and action
import { FiChevronRight, FiActivity, FiClock,FiTool, FiSettings,FiUser,FiLogIn,FiLogOut,FiGlobe} from "react-icons/fi"
//build Group component for SideBar with parent node & child nodes.
function Group ({ title, basePath, items, Icon}) 
{
    const {pathname} = useLocation()  //get pathname from useLocation
    const [open, setOpen] = useState(false)  //get open state and setOpen function from useState
    //自動展開的function, Effect 起自動監控的作用
    useEffect(()=>
        {
            //將傳進來的basePath先做初始化
            const norm =(p='') => (p?.endsWith('/') ? p.slice(0,-1):p)
            const root = norm(basePath)
            // 1) 這裡放「副作用」：發 API / 訂閱 / 設置事件 / 設定標題...
            // 2) 這段會在「初次渲染」+「依賴變化」後執行 
            //useEffect(() => { ... }, [pathname, basePath])
            //useEffect：bathPath依賴陣列(群組父路徑)：只要 pathname 或 basePath 改變，就會再跑一次裡面的函式。
            //當前路徑剛好等於父節點（例如 /realtime），或是以它為前綴（例如 /realtime/job）時，open = true，否則 false。
            // 用到了你提到的 ===（嚴格相等）與字串方法 startsWith()，也就是判斷目前網址是否屬於該群組，是就open。
            setOpen(pathname === root || pathname.startsWith(root+'/'))  // '/': 正規化，沒有加會變//
        },[pathname,basePath])
    return(
       <div className="group">
            <button type="button"
            className="group-header"
            onClick={()=>setOpen(o=> !o)}
            aria-expanded={open}>
                <FiChevronRight className={`chev ${open ? 'open' : ''}`} size={14} aria-hidden/>
                {Icon ? <Icon size ={16} className="group-icon" aria-hidden/>:null}
                <span className="group-title">{title}</span>
            </button>
            {/*條件渲染，當open 成立時要做的事情。items.map : items 接收傳進來的子項目
            ，並把每個item包在NavLink, key 存的是 Group中to的值，作為React 追蹤項目的識別碼 */}
            { open && (
                <nav className="subnav">
                    {items.map(it =>(  
                        <NavLink key={it.to} to={it.to} className="side-link">
                            {it.icon ? <it.icon size={14} className="mr-1" aria-hidden/>:null}
                            {it.label}
                        </NavLink>
                    ))}
                </nav>
            )}
       </div> 
    )

}
export default function SideBar({user = {id:'sonia', isAuthenticated: true},
onLogin =()=>{},
onLogout =()=>{},
lang='zh-TW',
onChangeLang = ()=>{}
})
{
    return(
        //build sidebar corresponding navlink path
        <aside className="sidebar">
            <div className="brand"> GMS </div>
            <div className="lang">
                <FiGlobe/>
                <select aria-label="Language" value={lang} onChange={(e)=> onChangeLang(e.target.value)}>
                    <option value="zh-TW">中文</option>
                    <option value="en-US">EN</option>
                </select>
            </div>
            {/*功能選單允許滾動，所以要建立一個div包起來*/}
            <div className="side-scroll">
            {/*首頁*/}
            <nav className="side-nav">
                <NavLink to="/dashboard" className="side-link">DashBoard</NavLink>
            </nav>
            {/*Real Time Module*/}
            <Group title="RealTime Info" basePath ="/realtime"
            Icon={FiActivity} items={[
                {to:'/realtime/job', label:'Job Management'},
                {to:'/realtime/amr-data', label:'AMR Data Management'},
            ]}/>
            {/*Historical Data */}
            <Group title="Historical Data" basePath="/historical-data"
            Icon ={FiClock} items={[
                {to: '/historical-data/transfer-task', label :'Transfer Task History'},
                {to: '/historical-data/amr-status', label:'AMR Status History'},
                {to: '/historical-data/alarm-his', label:'Alarm History'},
                {to: '/historical-data/gms-log', label:'GMS Log'},
            ]}/>
            {/*Maintenance*/}
            <Group title ="Maintenance" basePath="/maintenance"
            Icon={FiTool} items={[
                {to: '/maintenance/amr-setting', label:'AMR Settings'},
                {to: '/maintenance/map-config', label:'Map Configuration'},
                {to: '/maintenance/alarm-update', label:'AlarmList Update'},
                {to: '/maintenance/task-setting', label:'Task Params Settings'},
            ]}/>
            {/*System Manangement*/}
            <Group title="System Management" basePath="/system_manage"
            Icon={FiSettings} items={[
                {to: '/system_manage/user-permission' ,label:'User and Permission'}
            ]}/>
            {/* <nav className="side-nav">
                <NavLink to="/" className="side-link">DashBoard</NavLink>
                <NavLink to="/realtime/job" className="side-link">Job Management</NavLink>
                <NavLink to="/realtime/amr-data"className="side-link">AMR Data Management</NavLink>
                <NavLink to="/historical-data/transfer-task" className="side-link">TransferTask History</NavLink>
                <NavLink to="/historical-data/amr-status" className="side-link">AMR Status History</NavLink>
                <NavLink to="/historical-data/alarm-his" className="side-link">Alarm History</NavLink>
                <NavLink to="/historical-data/gms-log" className="side-link">GMS Log</NavLink>
                <NavLink to="/maintenance/amr-setting" className="side-link">AMR Setting</NavLink>
                <NavLink to="/maintenance/map-config" className="side-link">Map Configuration</NavLink>   
                <NavLink to="/maintenance/alarm-update" className="side-link">AlarmList Update</NavLink>
                <NavLink to="/maintenance/task-setting" className="side-link">Task Params Settings</NavLink>
                <NavLink to="/system_manage/user-permission" className="side-link">User and Permission</NavLink>
            </nav> */}
            </div>
            <div className="side-footer">
                <div className="user-row">
                    <FiUser size={16} aria-hidden/>
                    <span className="user-id">{user?.id??'-'}</span>
                    <div className="spacer">
                        {user?.isAuthenticated ? (
                            <button className="link-btn" onClick={onLogout}>
                                <FiLogOut aria-hidden/> Logout
                            </button>        
                        ):(
                            <button className="link-btn" onClick={onLogin}>
                                <FiLogIn aria-hidden/> Login
                            </button>
                        )}
                    </div>
                </div>
                <div className="copyright"> Sonia Huang 2025</div>    
            </div>
        </aside>
    )
}