import { d9852 as c0 } from '../descriptors/data/454.js?sdk=fa43ac0ad1a9d4e145584fafeccbb4d0d57b36932c02b6280e53b67555b00a94';
import { d9831 as c1, d9827 as c2, d9828 as c3, d9829 as c4, d9832 as c5, d9833 as c6, d9834 as c7, d9830 as c8 } from '../descriptors/data/453.js?sdk=fa43ac0ad1a9d4e145584fafeccbb4d0d57b36932c02b6280e53b67555b00a94';
import { d8314 as c9 } from '../descriptors/data/351.js?sdk=fa43ac0ad1a9d4e145584fafeccbb4d0d57b36932c02b6280e53b67555b00a94';
import { d8314 as d8314 } from '../descriptors/data/351.js?sdk=fa43ac0ad1a9d4e145584fafeccbb4d0d57b36932c02b6280e53b67555b00a94';
import { lazyCodec, preparedCodec } from '../descriptor-source.js';
const read = d8314;
let prepared;
function codec() { return prepared ??= preparedCodec(read(), {["InventoryCountObservationRequest"]:c0(),["InventorySourceSystemRequest"]:c1(),["SharedCodec1520"]:c2(),["SharedCodec1521"]:c3(),["SharedCodec1522"]:c4(),["SharedCodec484"]:c5(),["SharedCodec485"]:c6(),["SharedCodec486"]:c7(),["SharedCodec487"]:c8(),["UpdateInventoryCountRequest"]:c9()}); }
export { codec as _validate };
import { modelFromCodec } from '../runtime.js';
export function makeUpdateInventoryCountRequest(value) { return modelFromCodec(value, {...codec(), constraints: true}); }
