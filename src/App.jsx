import { Routes, Route, Navigate, Outlet } from "react-router-dom";  /*website not only have one page , so define the import elements*/
/* import custom-made content*/
import AppLayout from './layouts/AppLayout'  /*menu bar*/

/*use lazy to import all pages */
/* dynamic loading the component with file at first time , 
Suspense : waiting boundary for before the lazy component load complete, show fallback*/
import { lazy, Suspense } from "react";  
//test branch
/* main page */
const Dashboard = lazy(()=> import ('./pages/dashboard'))
/* realtime function pages */
const JobManagement =lazy(()=> import('./pages/realtime/JobManagement'))
const AMRDataManagement = lazy(()=>import('./pages/realtime/AMRDataManagement'))
/* historical data pages */
const TransferTaskHis = lazy(()=>import('./pages/historical_data/TransferTaskHis'))
const AMRStatusHis = lazy(()=>import('./pages/historical_data/AMRStatusHis'))
const AlarmHistory = lazy(()=>import('./pages/historical_data/AlarmHistory'))
const GMSLog = lazy(()=>import('./pages/historical_data/GMSLog'))
/* maintenance pages */
const AMRSetting = lazy(()=>import('./pages/maintenance/AMRSetting'))
const MapConfiguration = lazy(()=>import('./pages/maintenance/MapConfiguration'))
const AlarmListUpdate = lazy(()=>import('./pages/maintenance/AlarmListUpdate'))
const TaskParamSetting = lazy(()=>import('./pages/maintenance/TaskParamSettings'))
/* system manage */
const UserPermission = lazy(()=>import('./pages/system_manage/UserPermission'))
/* generate an empty contatiner to contain the sub pages route, 
for example, realtime is a parent node which contains two sub function,
 the empty is for realtime*/
const EmptyLayout = () => <Outlet/>
/*build function App */
export default function APP()
{
  return( 
    <Suspense fallback={<div style={{padding:24}}>Loading...</div>}>  
      {/* Suspense 是用來顯示 lazy 載入時的 Loading  替代內容*/}
      <Routes>
        {/* 建立外層共用版型（左側選單和右側內容） */}
        <Route element={<AppLayout />}>
        {/* 主頁面要 Dashboard*/}
          <Route index element = {<Navigate to="dashboard" replace />} />
          <Route path ="dashboard" element={<Dashboard/>}/>
        {/* 建立功能列表要導向的Route-realtime*/} 
          <Route path="realtime" element={<EmptyLayout />}>
        {/* 建立功能列表要導向的Route-realtime 群組內的子功能*/}  
          <Route index element = {<Navigate to="job" replace/>}/>
            <Route path="job" element={< JobManagement/>} />
            <Route path="amr-data" element={< AMRDataManagement/>}/>
          </Route> 
          <Route path="historical_data" element={<EmptyLayout/>}>
            <Route index element = {<Navigate to="transfer-task" replace/>} />
            <Route path="transfer-task" element={< TransferTaskHis/>}/>
            <Route path="amr-status" element={< AMRStatusHis/>}/>
            <Route path="alarm-his" element={< AlarmHistory/>}/>
            <Route path="gms-log" element={< GMSLog/>}/>
          </Route>   
          <Route path="maintenance" element={<EmptyLayout/>}>
            <Route index element = {<Navigate to="amr-setting" replace/>} />
            <Route path="amr-setting" element={< AMRSetting/>}/>
            <Route path="map-config" element={< MapConfiguration/>}/>
            <Route path="alarm-update" element={< AlarmListUpdate/>}/>
            <Route path="task-setting" element={< TaskParamSetting/>}/>
          </Route>
          <Route path="system_manage" element={<EmptyLayout/>}>
            <Route index element = {<Navigate to="user-permission" replace/>} />
            <Route path="user-permission" element={< UserPermission/>}/>
          </Route>
          <Route path="*" element={<div style={{padding: 24}}>Page Not Found</div>}>
          </Route>           
        </Route>
      </Routes>
    </Suspense>
  )

}

