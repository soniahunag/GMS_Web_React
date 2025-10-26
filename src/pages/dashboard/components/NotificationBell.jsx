import { useEffect,useState,useRef } from "react";
import NotificationList  from "./NotificationList";
import { FiBell } from "react-icons/fi";
import { data } from "react-router-dom";

//Props : items(array<notice>),onItemRead(id),onItemClear(id), onClearAll
export default function NotificationBell({items=[], onItemRead,onItemClear,onClearAll})
{
    const[open, setOpen]= useState(false);
    const wrapperRef = useRef(null)    //build dynamic reference, and point to container which contain the notification list
    const hasUnread = items.some((n)=>!n.read); //query array items, one match condition will return true, scan all items if one is not read then return true

    //click blank /other area to close the list 
    useEffect(()=>{
        function handle(e){
            if(!wrapperRef.current) return;
            if(!wrapperRef.current.contains(e.target)) setOpen(false)
        }
        document.addEventListener("mousedown",handle);
        return()=> document.removeEventListener("mousedown",handle)
    },[])
    useEffect(()=>{
        function onKey(e){
            if(e.key==="Escape")setOpen(false)
        }
        if(open) window.addEventListener("keydown",onKey);
        return()=> window.removeEventListener("keydown",onKey)
    },[open])

    return(
        <div className="notification" ref={wrapperRef} style={{position:"relative"}}>
            <button type="button"
            className="notification-bell"
            aria-label="Notifications"
            aria-haspopup="menu"
            aria-expanded={open}
            onClick={()=>setOpen((o)=>!o)}
            style={{position:"relative",display:"inline-flex",alignItems:"center", justifyContent:"center"}}>
            <FiBell/>
            {hasUnread && (
                <span className="notification-dot" aria-hidden style={{position:"absolute", top:-2, right:-2, width:10, height:10,borderRadius:9999,background:"#ef4444"}}/>
            )}
            </button>
            {open && (
                <div className="notification-panel"
                role="menu"
                style={{position:"absolute",right:0,top:"calc(100%+8px)",
                    width:360,maxHeight:420,overflow:"auto",background:"#111827",
                    color:"#e5e7eb" ,border:"1px solid rgba(255,255,255,.08)",
                    borderRadius:12, boxShadow:"0 8px 24px rgba(0,0,0,.35)",
                    zIndex:50,
                }}>
                   <div style={{padding:"8px 12px", display:"flex",alignItems:"center",justifyContent:"space-between"}}>
                    <div style={{fontWeight:600}}>Notifications</div>
                        <button onClick={onClearAll} style={{fontSize:12,opacity:0.8}}>ClearAll</button>
                    </div>  
                    <NotificationList items={items} onItemRead={onItemRead} onItemClear={onItemClear}/>   
                </div>
            )}
        </div>
    )
}