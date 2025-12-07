import { useEffect } from "react";
import "@/styles/EqCard.css"

/**props: eqId(string),taskId(string),carrierId(string),status,onClose,position */
export default function EqCard({eqId, taskId, carrierId, status,onClose,position}){
    //Esc
    useEffect(()=>{
        const onKey=(e)=>{if(e.key==="Escape") onClose?.();};
        window.addEventListener("keydown",onKey);
        return()=> window.removeEventListener("keydown",onKey);
    },[onClose]);

    const style =position?{position:"absolute", left: position.x, top:position.y}:undefined;
    return(
        <div className ={`eqcard-root${position?"absolute":"fixed"}`} style={style}>
            <div className="eqcard">
                <div className="eqcard-header">
                    <span className="eqcard-eqid">{eqId}</span>
                    <button className="eqcard-close" onClick={onClose} aria-label="Close">x</button>
                </div>
                <div class="eqcard-body">
                    <div class="row">
                        <span className="row-key">Carrier ID</span>
                        <span className="row-value">{carrierId??"-"}</span>
                    </div>
                    <div class="row">
                        <span className="row-key">Dispatch ID</span>
                        <span className="row-value">{taskId??"-"}</span>
                    </div>
                    <div class="row">
                        <span className="row-key">Status</span>
                        <span className="row-value">{status??"-"}</span>
                    </div>
                </div>
            </div>
        </div>
    );
}