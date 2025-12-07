import { useEffect,useState,useRef,useMemo } from "react";
import { useAsyncValue } from "react-router-dom";
/**
 * Props
 * statusUrl? : 用於回傳全部狀態的API (一個api 一次取得所有需要的連線狀態)
 * endpoint? : API 連結
 * pollMs? : 輪詢
 * timeoutMs? : 逾時
 */
export default function SystemConnection({statusUrl,endpoint,pollMs=5000,timeoutMs=3500})
{
    const [status, setStatus] = useState({realtime:"unknown",historical:"unknown",control:"unknown"});
    const timeRef = useRef(null);
    const useBulk = !!statusUrl && !endpoint;   //取值模式 : 有提供單一API，且沒有個別API時，就會用到一次回傳全部狀態
    const fetchWithTimeout = async(url,{signal})=>{
        const ctrl= new AbortController();  //用於中斷一個進行中的非同步工作
        const id = setTimeout(()=>ctrl.abort,timeoutMs);
        try{  //取得連線狀態的資料
            const res = await fetch(url, {signal: signal?? ctrl.signal});
            if(!res.ok) throw new Error(`HTTP ${res.status}`);
            const data= await res.json();
            return data;
        }
        finally
        {
            clearTimeout(id);  //最後重置Timeout 的計算，讓下一次輪詢重新開始計算
        }
    };
    
    const readStatuses = useMemo(()=> {
        if(useBulk)
        {
               return async(abortsignal) =>{
                try
                {
                    const data = await fetchWithTimeout(statusUrl, {signal:abortsignal});
                    setStatus({realtime: data.realtime ?"ok":"down",
                        historical:data.historical?"ok":"down",
                        control:data.control?"ok":"down",    
                    });    
                }   
                catch{
                    setStatus((prev)=>({
                        realtime:"unknown",
                        historical:"unknown",
                        control:"unnknown",
                    }));
                }
               };
        }
        //另一種跑法: 各自API
        return async(abortsignal)=>{
            try
            {
                const[r,h,c]=  await Promise.all(
                    [
                        fetchWithTimeout(endpoint.realtime,{signal:abortsignal}).catch(()=>null),
                        fetchWithTimeout(endpoint.historical,{signal:abortsignal}).catch(()=>null),
                        fetchWithTimeout(endpoint.control,{signal:abortsignal}).catch(()=>null),
                    ]
                );
                const toState =(val) => val == null ?"unknown": (val.ok??val)? "ok" :"down";
                setStatus({
                    realtime: toState(r),
                    historical: toState(h),
                    control: toState(c),
                });
            }
            catch
            {
                setStatus({realtime:"unknown",historical:"unknown",control:"unknown"});
            }
        };
        
    },[useBulk,statusUrl,endpoint,timeoutMs]);

    useEffect(()=>{
        const abort = new AbortController();
        readStatuses(abort.signal);
        timeRef.current = setInterval(()=>{
            readStatuses(abort.signal);
        },pollMs);
        return ()=>{
            abort.abort();
            if(timeRef.current) clearInterval(timeRef.current);
        };
    },[readStatuses,pollMs]);
    return(
        <div className="system-connection">
            <div className="conn-panel">
                {/* <ConnItem label="RealTime DB" state={status.realtime}/>
                <ConnItem label="Historical DB" state={status.historical}/>
                <ConnItem label="AGVC Control" state={status.control}/> */}
                <ConnItem label="RealTime DB" state="ok"/>
                <ConnItem label="Historical DB" state="ok"/>
                <ConnItem label="AGVC Control" state="ok"/>
            </div>
        </div>
    );
} 
function ConnItem({label,state})
{
    return(
        <div className="conn-item" aria-live="polite">
            <span className={`conn-dot ${state}`} aria-hidden/>
            <span className="conn-text">{label}</span>
        </div>
    );
}