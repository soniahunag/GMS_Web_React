import { useEffect,useState,useRef, useReducer, useLayoutEffect } from "react";
import NotificationList  from "./NotificationList";
import { FiBell } from "react-icons/fi";

//Props : items(array<notice>),onItemRead(id),onItemClear(id), onClearAll
export default function NotificationBell({items=[], onItemRead,onItemClear,onClearAll})
{
    const[open, setOpen]= useState(false);
    const wrapperRef = useRef(null)    //build dynamic reference, and point to container which contain the notification list
    const hasUnread = items.some((n)=>!n.read); //query array items, one match condition will return true, scan all items if one is not read then return true
    //add for fixed display notification-panel
    const buttonRef =useRef(null);
    const [panelPos, setPanelPos] = useState({top:0,left:0});
    const PANEL_WIDTH = 360;
    const recalcPanelPos = () => 
        {
            if(!buttonRef.current) return;
            const rect = buttonRef.current.getBoundingClientRect();
            let left=rect.right- PANEL_WIDTH;
            const top = rect.bottom +8;
            const pad = 8;
            left = Math.min(window.innerWidth-PANEL_WIDTH-pad, Math.max(pad,left));
            setPanelPos({top,left});
        };
    useLayoutEffect(()=>{
        if(!open) return;
        recalcPanelPos();
        const onResize =()=>recalcPanelPos();
        const onScroll = ()=> recalcPanelPos();
        window.addEventListener("resize",onResize);
        window.addEventListener("scroll",onScroll,{passive:true});
        return()=>{
            window.removeEventListener("resize", onResize);
            window.removeEventListener("scroll",onScroll);
        }
    },[open]);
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
            ref={buttonRef}
            onClick={(e)=>{
                e.preventDefault();   //prevent catch by other layer link
                e.stopPropagation();  //prevent pop to other Navlink
                setOpen((o)=>{ const next = !o
                    if(!o) recalcPanelPos(); //record the pos when open at first time
                    return next;
                });
            } }
            onMouseDown={(e)=> {e.preventDefault(); e.stopPropagation();}}  //prevent to go other page from mouse event
            onClickCapture={(e)=>{e.stopPropagation();}} //prevent to go other page from mouse event
            style={{position:"relative",display:"inline-flex",alignItems:"center", justifyContent:"center", color:"#E5E7EB",
                width:"32px", height:"32px", padding:"4px", background: "transparent",
                border:"none", cursor:"pointer"
            }}>
            <FiBell size={20} color="#e5e7eb"/>
            {hasUnread && (
                <span className="notification-dot" aria-hidden style={{position:"absolute", top:16, right:4, width:8, height:8,borderRadius:9999,background:"#ef4444"}}/>
            )}
            </button>
            {open && (
                <div className="notification-panel"
                role="menu"
                style={{
                    position:"fixed",
                    top:panelPos.top,
                    left:panelPos.left,
                    width:PANEL_WIDTH,
                    maxHeight:420,
                    overflow:"auto",
                    background:"#111827",
                    color:"#e5e7eb" ,
                    border:"1px solid rgba(255,255,255,.08)",
                    borderRadius:12, boxShadow:"0 8px 24px rgba(0,0,0,.35)",
                    zIndex:2000,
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