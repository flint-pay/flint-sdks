import { d9977 as c0, d9978 as c1, d9979 as c2 } from '../descriptors/data/460.js?sdk=9cce36067fcbabaa3d72c83d39034ab385c24cbfc9954bad694b49328717c584';
import { d8505 as c3 } from '../descriptors/data/374.js?sdk=9cce36067fcbabaa3d72c83d39034ab385c24cbfc9954bad694b49328717c584';
import { d8975 as c4, d8976 as c5, d8977 as c6, d8978 as c7, d8979 as c8, d8980 as c9, d8981 as c10 } from '../descriptors/data/404.js?sdk=9cce36067fcbabaa3d72c83d39034ab385c24cbfc9954bad694b49328717c584';
import { d9997 as c11, d9998 as c12, d9999 as c13, d10000 as c14, d10001 as c15, d10002 as c16, d10003 as c17, d10004 as c18, d10005 as c19, d10006 as c20, d10007 as c21, d10008 as c22, d10009 as c23, d10010 as c24, d10011 as c25, d10012 as c26, d10013 as c27, d10014 as c28 } from '../descriptors/data/461.js?sdk=9cce36067fcbabaa3d72c83d39034ab385c24cbfc9954bad694b49328717c584';
import { d9979 as d9979 } from '../descriptors/data/460.js?sdk=9cce36067fcbabaa3d72c83d39034ab385c24cbfc9954bad694b49328717c584';
import { lazyCodec, preparedCodec } from '../descriptor-source.js';
const read = d9979;
let prepared;
function codec() { return prepared ??= preparedCodec(read(), {["InvoiceScheduleAmountSpecificationRequest"]:c0(),["InvoiceScheduleDueWrite"]:c1(),["InvoiceScheduleEntryWrite"]:c2(),["MoneyValue"]:c3(),["SharedCodec1796"]:c4(),["SharedCodec1797"]:c5(),["SharedCodec1798"]:c6(),["SharedCodec1799"]:c7(),["SharedCodec1800"]:c8(),["SharedCodec1801"]:c9(),["SharedCodec1802"]:c10(),["SharedCodec1817"]:c11(),["SharedCodec1818"]:c12(),["SharedCodec1819"]:c13(),["SharedCodec1820"]:c14(),["SharedCodec1821"]:c15(),["SharedCodec1826"]:c16(),["SharedCodec1827"]:c17(),["SharedCodec1828"]:c18(),["SharedCodec1829"]:c19(),["SharedCodec1830"]:c20(),["SharedCodec1831"]:c21(),["SharedCodec1832"]:c22(),["SharedCodec1833"]:c23(),["SharedCodec1834"]:c24(),["SharedCodec1835"]:c25(),["SharedCodec1836"]:c26(),["SharedCodec1837"]:c27(),["SharedCodec1838"]:c28()}); }
export { codec as _validate };
import { modelFromCodec } from '../runtime.js';
export function makeInvoiceScheduleEntryWrite(value) { return modelFromCodec(value, {...codec(), constraints: true}); }
