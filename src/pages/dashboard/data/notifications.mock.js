// build a mock data for notification content
//model attribute: id, ts(time), txt, read(boolean)
const notificationSeed =[
    {id: 'n1', ts:'2025-10-26 00:00:00', text:'AMR001 disconnected', read:false},
    {id: 'n2', ts:'2025-10-26 00:01:00', text:'AMR002 disconnected', read:true},
]
export default notificationSeed; //must have, otherwise, import error.