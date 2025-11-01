//notification atoms
import {FiX} from 'react-icons/fi';
//notice: one notification data, read only
//onRead: called by been clicked to tell parents component set it as read, will see a function with onRead(notice.id)
//onClear: onClear(notice.id) to tell parents component set it as clear
export default function NotificationItem({notice, onRead, onClear})
{
    return(
        <div className={`notification-item ${notice.read ? "read":"unread"}`}
        onClick={()=> onRead(notice.id)}>
            <div className="notification-text">{notice.text}</div>
            <div className="notitfication-footer">
                <span className="notification-date">{notice.ts?new Date(notice.ts).toLocaleString():''}</span>
                <FiX className="notification-clear" 
                    onClick={(e)=>{ e.stopPropagation();  //avoid to trigger onRead at the same time
                    onClear?.(notice.id)}}/>
            </div>
        </div>
    )
}