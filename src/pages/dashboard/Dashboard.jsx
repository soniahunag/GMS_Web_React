import {FiBell,FiPlus,FiMinus} from 'react-icons/fi';
import TopBar from './sections/top/TopBar';
import { useState } from 'react';
import notificationseed from './data/notifications.mock'
import '../../styles/dashboard.css';

export default function Dashboard()
{
    const [notifications, setNotifications] = useState(notificationseed);
    console.log('notificationseed=',notificationseed)
    const markNoticeRed =(id) => setNotifications(prev => prev.map(n=>n.id === id? {...n,read:true}:n));
    const clearNoteiceOne = (id) => setNotifications(prev=> prev.filter(n=>n.id !==id));
    const clearNoticeAll = ()=> setNotifications([]);

    return(
        <div className="dashboard">
            <TopBar 
            notifications={notifications}
            onNotificationMarkRead={markNoticeRed}
            onNotificationClearOne={clearNoteiceOne}
            onNotificationClearAll={clearNoticeAll}/>

            <div className="dashboard-map"></div>
            <div className="dashboard-bottom"></div>
        </div>
    )
    //return <h6>Dashboard</h6>
    // return (
    //     <div className="dashboard">
    //         <div className="dashboard-top">
    //             <div className="system-connection"></div>
    //             <div className="notification">
    //                 <FiBell/>
    //             </div>
    //         </div>
    //         <div className="dashboard-map">
    //             <div className="map-tool">
    //                 <FiPlus/>
    //                 <button> 100% </button>
    //                 <FiMinus/>
    //             </div>
    //             <div className="agv-league">
    //                 <span className = "agv-league-run">RUN</span>
    //                 <span className = "agv-league-down">DOWN</span>
    //                 <span className = "agv-league-idle">IDLE</span>
    //                 <span className = "agv-league-charge">CHARGE</span>
    //             </div>
    //             <div className="map-container">
    //                 <div className="eq">EQ001</div>
    //                 <div className="charger">CHG001</div>
    //             </div>
    //             <div className="agv">
    //                 <img></img>
    //                 <span className="agvid" id="agv-id"></span>
    //             </div>
    //             <div className="taskCard" aria-hidden>
    //                 <span className="EQID" id="eq-id">EQ001</span>
    //                 <span className="dispatch">
    //                     <span className="dispatchID-title">DispatchID</span>
    //                     <span className="dispatchID-value" id="dispatch-id">xxx</span>
    //                 </span>
    //                 <span className="status">
    //                     <span className="status-title">Status</span>
    //                     <span className="status-value" id="currentstate">xxx</span>
    //                 </span>
    //                  <span className="command">
    //                     <span className="command-title">Command</span>
    //                     <span className="command-value" id="command">xxx</span>
    //                 </span>
    //             </div>
    //             <div className="agvCard" aria-hidden>
    //                 <div className="agvCard-title-area">
    //                     <span className="agvid-title" id="agvid">AGVID</span>
    //                     <span className="agv-wifi" id="agvwifi">
    //                         <img></img>
    //                     </span>
    //                     <span className="agv-runmode" id="agvrunmode">OnlineLocal</span>
    //                     <span className="agv-battery" id="agvbattery">90%</span>
    //                 </div>
    //                 <h4>AGV Info</h4>
    //                 <div className="agvCard-info-area">
    //                     <span className="agv-wifi-content">
    //                         <span className="agv-wifi-title">Wifi</span>
    //                         <span className="agv-wifi-value" id="agvwifivalue">xx</span>
    //                     </span>
    //                     <span className="agv-group-content">
    //                         <span className="agv-group-title">Group</span>
    //                         <span className="agv-group-value" id="agvgroupvalue">xx</span>
    //                     </span>
    //                     <span className="agv-error-content">
    //                         <span className="agv-error-title">Error</span>
    //                         <span className="agv-error-value" id = "agverrormsg">xx</span>
    //                     </span>
    //                 </div>
    //                 <h4>Task Info</h4>
    //                 <div className="agvCard-task-area">
    //                      <span className="agv-taskid-content">
    //                         <span className="agv-taskid-title">DispatchID</span>
    //                         <span className="agv-taskid-value" id ="taskcard-dispatchid">xx</span>
    //                     </span>
    //                     <span className="agv-taskfrom-content">
    //                         <span className="agv-taskfrom-title">From</span>
    //                         <span className="agv-taskfrom-value" id="taskcard-from">xx</span>
    //                     </span>
    //                     <span className="agv-taskto-content">
    //                         <span className="agv-taskto-title">To</span>
    //                         <span className="agv-taskto-value" id = "taskcard-to">xx</span>
    //                     </span>
    //                      <span className="agv-taskcarrierid-content">
    //                         <span className="agv-taskcarrierid-title">CarrierID</span>
    //                         <span className="agv-taskcarrierid-value" id="taskcard-carrierid">xx</span>
    //                     </span>
    //                     <span className="agv-taskcommand-content">
    //                         <span className="agv-taskcommand-title">Command</span>
    //                         <span className="agv-taskcommand-value" id="taskcard-command">xx</span>
    //                     </span>
    //                 </div>
    //                 <h4>AGV Port Info</h4>
    //                 <div className ="agvportinfo">
    //                     <span className="agv-port-id" id = "agvportid">AMR0101</span>
    //                     <span className="agv-carrier-id" id= "agvcarrierid">xxx</span>
    //                 </div>
    //             </div>
    //         </div>
    //         <div className="dashbaord-bottom">
    //             <div className="JobRatio">
    //                 <h6>Job Status</h6>
    //                 <div className="Waiting-Jobs" id="waitingjobs"></div>
    //                 <div className="Executing-Jobs" id="executingjobs"></div>
    //                 <table className="job-list" id="JobList"></table>
    //             </div>
    //              <div className="AGVRatio">
    //                 <h6>AGV Status</h6>
    //                 <span className="agv-status-count" id="agvstatuscount"> RUN:- DOWN:- IDLE:- CHARGE:-</span>
    //                 <div className="agv-ratio" id="agvratio">
    //                     <div className="agv-circle"></div>
    //                     <span className="agv-ratio-text">Run Ratio</span>
    //                 </div>
    //                 <div className="agv-down-list" id="agvsdownlist">
    //                     <span className="agv-down-id" id="agvdownid">AMR001 <img></img> </span>
    //                     <span className="agv-down-text" id="agvdowntext">xxx</span>
    //                 </div>
    //                 <table className="agv-port-list" id="agvexecuteport"></table>
    //             </div>
    //         </div>
    //     </div>
    //)
    
}