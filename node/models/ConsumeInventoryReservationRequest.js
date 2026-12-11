import { d254 as c0 } from '../descriptors/data/12.js?sdk=9cce36067fcbabaa3d72c83d39034ab385c24cbfc9954bad694b49328717c584';
import { d9911 as c1 } from '../descriptors/data/457.js?sdk=9cce36067fcbabaa3d72c83d39034ab385c24cbfc9954bad694b49328717c584';
import { d9831 as c2, d9827 as c3, d9828 as c4, d9829 as c5, d9832 as c8, d9833 as c9, d9834 as c10, d9830 as c11 } from '../descriptors/data/453.js?sdk=9cce36067fcbabaa3d72c83d39034ab385c24cbfc9954bad694b49328717c584';
import { d9899 as c6, d9900 as c7 } from '../descriptors/data/456.js?sdk=9cce36067fcbabaa3d72c83d39034ab385c24cbfc9954bad694b49328717c584';
import { d254 as d254 } from '../descriptors/data/12.js?sdk=9cce36067fcbabaa3d72c83d39034ab385c24cbfc9954bad694b49328717c584';
import { lazyCodec, preparedCodec } from '../descriptor-source.js';
const read = d254;
let prepared;
function codec() { return prepared ??= preparedCodec(read(), {["ConsumeInventoryReservationRequest"]:c0(),["InventoryProvenanceRequest"]:c1(),["InventorySourceSystemRequest"]:c2(),["SharedCodec1520"]:c3(),["SharedCodec1521"]:c4(),["SharedCodec1522"]:c5(),["SharedCodec363"]:c6(),["SharedCodec364"]:c7(),["SharedCodec484"]:c8(),["SharedCodec485"]:c9(),["SharedCodec486"]:c10(),["SharedCodec487"]:c11()}); }
export { codec as _validate };
import { modelFromCodec } from '../runtime.js';
export function makeConsumeInventoryReservationRequest(value) { return modelFromCodec(value, {...codec(), constraints: true}); }
