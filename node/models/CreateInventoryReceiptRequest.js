import { d343 as c0 } from '../descriptors/data/18.js?sdk=f8a1395fb0776474dd2170888d750d905fc77cfa15ee13aff70881317c000e9c';
import { d9920 as c1 } from '../descriptors/data/456.js?sdk=f8a1395fb0776474dd2170888d750d905fc77cfa15ee13aff70881317c000e9c';
import { d9873 as c2, d9869 as c3, d9870 as c4, d9871 as c5, d9874 as c6, d9875 as c7, d9876 as c8, d9872 as c9 } from '../descriptors/data/454.js?sdk=f8a1395fb0776474dd2170888d750d905fc77cfa15ee13aff70881317c000e9c';
import { d343 as d343 } from '../descriptors/data/18.js?sdk=f8a1395fb0776474dd2170888d750d905fc77cfa15ee13aff70881317c000e9c';
import { lazyCodec, preparedCodec } from '../descriptor-source.js';
const read = d343;
let prepared;
function codec() { return prepared ??= preparedCodec(read(), {["CreateInventoryReceiptRequest"]:c0(),["InventoryReceiptLineRequest"]:c1(),["InventorySourceSystemRequest"]:c2(),["SharedCodec1549"]:c3(),["SharedCodec1550"]:c4(),["SharedCodec1551"]:c5(),["SharedCodec510"]:c6(),["SharedCodec511"]:c7(),["SharedCodec512"]:c8(),["SharedCodec513"]:c9()}); }
export { codec as _validate };
import { modelFromCodec } from '../runtime.js';
export function makeCreateInventoryReceiptRequest(value) { return modelFromCodec(value, {...codec(), constraints: true}); }
