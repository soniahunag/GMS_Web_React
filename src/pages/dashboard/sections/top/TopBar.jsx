import NotificationBell  from "../../components/NotificationBell";

export default function TopBar({ notifications, onNotificaationMarkRead,onNotificationClearOne, onNotificationClearAll})
{
     return(
        <div className="dashboard-top">
            <div className="system-connection">

            </div>
            <div className="notification">
                <NotificationBell 
                items={notifications} 
                onItemRead={onNotificaationMarkRead}
                onItemClear={onNotificationClearOne}
                onClearAll={onNotificationClearAll}/>
            </div>
        </div>
     )
}