import { Outlet } from "react-router-dom";
import SideBar from '../components/SideBar'

export default function AppLayout()
{
    return(
        //定義AppLayout 放SideBar & 功能頁面
        <div className="app-shell">
            <SideBar/>
            <main className="app-content">
                <Outlet/>  {/*功能頁面放進來的地方*/}
            </main>
        </div>
    )
}