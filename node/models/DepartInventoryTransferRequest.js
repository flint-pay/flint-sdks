import { d788 as c0 } from '../descriptors/data/44.js?sdk=f8a1395fb0776474dd2170888d750d905fc77cfa15ee13aff70881317c000e9c';
import { d9953 as c1, d9960 as c3, d9961 as c4 } from '../descriptors/data/458.js?sdk=f8a1395fb0776474dd2170888d750d905fc77cfa15ee13aff70881317c000e9c';
import { d9873 as c2, d9869 as c5, d9870 as c6, d9871 as c7, d9874 as c8, d9875 as c9, d9876 as c10, d9872 as c11 } from '../descriptors/data/454.js?sdk=f8a1395fb0776474dd2170888d750d905fc77cfa15ee13aff70881317c000e9c';
import { d788 as d788 } from '../descriptors/data/44.js?sdk=f8a1395fb0776474dd2170888d750d905fc77cfa15ee13aff70881317c000e9c';
import { lazyCodec, preparedCodec } from '../descriptor-source.js';
const read = d788;
let prepared;
function codec() { return prepared ??= preparedCodec(read(), {["DepartInventoryTransferRequest"]:c0(),["InventoryProvenanceRequest"]:c1(),["InventorySourceSystemRequest"]:c2(),["SharedCodec1228"]:c3(),["SharedCodec1229"]:c4(),["SharedCodec1549"]:c5(),["SharedCodec1550"]:c6(),["SharedCodec1551"]:c7(),["SharedCodec510"]:c8(),["SharedCodec511"]:c9(),["SharedCodec512"]:c10(),["SharedCodec513"]:c11()}); }
export { codec as _validate };
import { modelFromCodec } from '../runtime.js';
export function makeDepartInventoryTransferRequest(value) { return modelFromCodec(value, {...codec(), constraints: true}); }
