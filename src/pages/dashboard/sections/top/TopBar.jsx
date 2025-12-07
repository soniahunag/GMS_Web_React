import NotificationList from "../../components/NotificationList";
import SystemConnection  from "../../components/SystemConnection";
import { FiTrash2 } from "react-icons/fi";
export default function TopBar({ notifications, onNotificationMarkRead,onNotificationClearOne, onNotificationClearAll})
{
     return(
        <div className="dashboard-top">
            <div className="topbar-left">
              
                <button className="btn-clear-notification"
                onClick={onNotificationClearAll}
                title="Clear All"
                >
                    <FiTrash2 className="icon-clear-notification"
                    aria-label="Clear All"/>
                </button>
                 <div className="notification-view">
                    <NotificationList 
                        items={notifications}
                        onItemRead={onNotificationMarkRead}
                        onItemClear={onNotificationClearOne}
                    /> 
                </div>
            </div>
            <div className="topbar-right">
                <SystemConnection
                    //statusUrl="/api/health"
                    //endpoint={{realtime:"/api/rt",historical:"/api/his",control:"api/ctrl"}}
                    pollMs={5000}
                    timeoutMs={3500}  
                />
                
            </div>
        </div>
     )
}