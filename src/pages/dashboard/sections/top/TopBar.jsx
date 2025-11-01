import NotificationBell  from "../../components/NotificationBell";
import SystemConnection  from "../../components/SystemConnection";

export default function TopBar({ notifications, onNotificationMarkRead,onNotificationClearOne, onNotificationClearAll})
{
     return(
        <div className="dashboard-top">
            <div className="topbar-left"> </div>
            <div className="topbar-right">
                <SystemConnection
                    //statusUrl="/api/health"
                    //endpoint={{realtime:"/api/rt",historical:"/api/his",control:"api/ctrl"}}
                    pollMs={5000}
                    timeoutMs={3500}  
                />
                {/* <NotificationBell 
                items={notifications} 
                onItemRead={onNotificationMarkRead}
                onItemClear={onNotificationClearOne}
                onClearAll={onNotificationClearAll}/> */}
            </div>
        </div>
     )
}