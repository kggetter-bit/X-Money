import {addMonths,round} from './core.js';
export function validPeriod(r,due){if(!/^\d{4}-\d{2}-\d{2}$/.test(due)||due<r.start||(r.end&&due>r.end))return false;const months=(+due.slice(0,4)-+r.start.slice(0,4))*12+(+due.slice(5,7)-+r.start.slice(5,7));return months>=0&&months%r.interval===0&&addMonths(r.start,months)===due;}
export function offsetSummary(s,recurringId,due,{asOf='9999-12-31'}={}){
 const r=s.recurring.find(r=>r.id===recurringId);if(!r||!validPeriod(r,due))throw Error('งวดไม่ตรงกับแผนรายจ่าย');
 const allocations=(s.offsets||[]).filter(o=>o.recurringId===r.id&&o.due===due);
 const confirmed=round(allocations.filter(o=>o.status==='confirmed'&&s.transactions.find(t=>t.id===o.transactionId)?.date<=asOf).reduce((n,o)=>n+o.amount,0));
 const pending=round(allocations.filter(o=>o.status==='pending').reduce((n,o)=>n+o.amount,0));
 const paid=round(s.transactions.filter(t=>t.recurringId===r.id&&t.due===due&&t.date<=asOf).reduce((n,t)=>n+t.amount,0));
 return {base:r.amount,confirmed,pending,paid,remaining:Math.max(0,round(r.amount-confirmed-paid)),allocations};
}
export function validateOffsets(s){
 const ids=new Set(),sourceTotals=new Map(),periodTotals=new Map();
 for(const o of s.offsets||[]){
  const t=s.transactions.find(t=>t.id===o.transactionId),r=s.recurring.find(r=>r.id===o.recurringId);
  if(!o.id||ids.has(o.id)||!t||t.type!=='expense'||t.recurringId||t.billId||!r||r.type!=='expense'||!validPeriod(r,o.due)||t.date>o.due||!Number.isFinite(o.amount)||o.amount<=0||!['pending','confirmed'].includes(o.status))throw Error('รายการหักกลบไม่ถูกต้อง หรือมีการลบ/แก้ไขรายการที่อ้างอิง');
  ids.add(o.id);sourceTotals.set(t.id,round((sourceTotals.get(t.id)||0)+o.amount));
  const k=r.id+'|'+o.due;periodTotals.set(k,round((periodTotals.get(k)||0)+o.amount));
 }
 for(const [id,total] of sourceTotals)if(total>s.transactions.find(t=>t.id===id).amount)throw Error('ยอดนำไปหักกลบรวมเกินยอดสำรองจ่าย');
 for(const [k,total] of periodTotals){const [id,due]=k.split('|'),r=s.recurring.find(r=>r.id===id);const paid=s.transactions.filter(t=>t.recurringId===id&&t.due===due).reduce((n,t)=>n+t.amount,0);const confirmed=(s.offsets||[]).filter(o=>o.recurringId===id&&o.due===due&&o.status==='confirmed').reduce((n,o)=>n+o.amount,0);if(total>r.amount||round(confirmed+paid)>r.amount)throw Error('ยอดหักกลบและยอดจ่ายรวมเกินยอดประจำงวด ให้ลดหรือยกเลิกรายการก่อน');}
 for(const t of s.transactions.filter(t=>t.recurringId&&(s.offsets||[]).some(o=>o.recurringId===t.recurringId))){const r=s.recurring.find(r=>r.id===t.recurringId);if(!r||!validPeriod(r,t.due)||t.type!==r.type||t.from!==r.accountId)throw Error('การชำระรายการหักกลบไม่ตรงกับแผน');}
 return true;
}
