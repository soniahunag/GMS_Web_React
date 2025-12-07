//notification atoms
import {FiX} from 'react-icons/fi';
//notice: one notification data, read only
//onRead: called by been clicked to tell parents component set it as read, will see a function with onRead(notice.id)
//onClear: onClear(notice.id) to tell parents component set it as clear

export default function NotificationItem({notice, onRead, onClear})
{
    const handleClear = (e) =>{
        e.stopPropagation(); //avoid triggering event to parent layer - onread and remove
        onClear?.(notice.id); //only clear specific id
    }
    return(
        <div className={`notification-item ${notice.read ? "read":"unread"}`}
        onClick={()=> onRead(notice.id)}>
          <span className='notification-dot' aria-hidden/>
          <span className='notification-date'>
            {notice.ts ? new Date(notice.ts).toLocaleString() :""}
          </span>
          <span className='notification-msg'>{notice.text}</span>
          <FiX className='notification-clear' onClick={handleClear}/>
        </div>
    )
}