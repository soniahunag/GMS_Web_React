import NotificationItem  from "./NotificatitonItem";  //list need to combine all atoms of notification item
//items : data array into array
//onItemRead : onRead
//onItemClear : onClear
export default function NotificationList({items, onItemRead, onItemClear})
{
    if(!items||items.length===0){
        return <div className = "notification-empty" style ={{padding:16, opacity:0.8}}>
            No notifications
        </div>
    }
    
    return(
        <div className="notitfication-list">
            {items.map((n)=>(
                <NotificationItem 
                key={n.id}
                notice={n}
                onRead={onItemRead}
                onClear={onItemClear}/>
            ))}
        </div>
    );
}