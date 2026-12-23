import { d10017 as c0 } from '../descriptors/data/461.js?sdk=f8a1395fb0776474dd2170888d750d905fc77cfa15ee13aff70881317c000e9c';
import { d9008 as c1, d9009 as c2, d9011 as c3, d9013 as c4 } from '../descriptors/data/405.js?sdk=f8a1395fb0776474dd2170888d750d905fc77cfa15ee13aff70881317c000e9c';
import { d10032 as c5, d10033 as c6, d10034 as c7, d10035 as c8, d10036 as c9, d10037 as c10, d10038 as c11 } from '../descriptors/data/462.js?sdk=f8a1395fb0776474dd2170888d750d905fc77cfa15ee13aff70881317c000e9c';
import { d10017 as d10017 } from '../descriptors/data/461.js?sdk=f8a1395fb0776474dd2170888d750d905fc77cfa15ee13aff70881317c000e9c';
import { lazyCodec, preparedCodec } from '../descriptor-source.js';
const read = d10017;
let prepared;
function codec() { return prepared ??= preparedCodec(read(), {["InvoicePaymentDueRequest"]:c0(),["SharedCodec1771"]:c1(),["SharedCodec1772"]:c2(),["SharedCodec1774"]:c3(),["SharedCodec1776"]:c4(),["SharedCodec1779"]:c5(),["SharedCodec1780"]:c6(),["SharedCodec1787"]:c7(),["SharedCodec1788"]:c8(),["SharedCodec1789"]:c9(),["SharedCodec1790"]:c10(),["SharedCodec1791"]:c11()}); }
export { codec as _validate };
import { modelFromCodec } from '../runtime.js';
export function makeInvoicePaymentDueRequest(value) { return modelFromCodec(value, {...codec(), constraints: true}); }
