import { Outlet } from "react-router-dom";
import SideBar from '../components/SideBar'
import { useState } from 'react'

export default function AppLayout()
{
    const [lang, setLang] = useState('zh-TW')
    const user = {id:'sonia' , isAuthenticated : true}
    return(
        //定義AppLayout 放SideBar & 功能頁面
        <div className="app-shell">
            <SideBar 
            user={user}
            onLogin={()=>console.log('login')}
            onLogout={()=>console.log('logout')}
            lang={lang}
            OnChangeLang={setLang}/>
            <main className="app-content">
                <Outlet/>  {/*功能頁面放進來的地方*/}
            </main>
        </div>
    )
}