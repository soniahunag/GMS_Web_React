import { NavLink } from "react-router-dom";
export default function SideBar()
{
    return(
        //build sidebar corresponding navlink path
        <aside className="sidebar">
            <nav className="side-nav">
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
            </nav>
        </aside>
    )
}