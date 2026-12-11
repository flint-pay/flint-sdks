import { d10095 as c0 } from '../descriptors/data/465.js?sdk=9cce36067fcbabaa3d72c83d39034ab385c24cbfc9954bad694b49328717c584';
import { d11701 as c1 } from '../descriptors/data/563.js?sdk=9cce36067fcbabaa3d72c83d39034ab385c24cbfc9954bad694b49328717c584';
import { d1215 as c2 } from '../descriptors/data/62.js?sdk=9cce36067fcbabaa3d72c83d39034ab385c24cbfc9954bad694b49328717c584';
import { d8505 as c3 } from '../descriptors/data/374.js?sdk=9cce36067fcbabaa3d72c83d39034ab385c24cbfc9954bad694b49328717c584';
import { d11640 as c4, d11641 as c5, d11642 as c6, d11643 as c7, d11644 as c8, d11645 as c9 } from '../descriptors/data/561.js?sdk=9cce36067fcbabaa3d72c83d39034ab385c24cbfc9954bad694b49328717c584';
import { d9071 as c10, d9072 as c11 } from '../descriptors/data/409.js?sdk=9cce36067fcbabaa3d72c83d39034ab385c24cbfc9954bad694b49328717c584';
import { d8745 as c12, d8746 as c13 } from '../descriptors/data/391.js?sdk=9cce36067fcbabaa3d72c83d39034ab385c24cbfc9954bad694b49328717c584';
import { d1215 as d1215 } from '../descriptors/data/62.js?sdk=9cce36067fcbabaa3d72c83d39034ab385c24cbfc9954bad694b49328717c584';
import { lazyCodec, preparedCodec } from '../descriptor-source.js';
const read = d1215;
let prepared;
function codec() { return prepared ??= preparedCodec(read(), {["InvoicePaymentOptionLimitRequest"]:c0(),["InvoiceReminderRule"]:c1(),["InvoiceSettingsPatch"]:c2(),["MoneyValue"]:c3(),["SharedCodec1841"]:c4(),["SharedCodec1842"]:c5(),["SharedCodec1843"]:c6(),["SharedCodec1844"]:c7(),["SharedCodec1845"]:c8(),["SharedCodec1846"]:c9(),["SharedCodec1847"]:c10(),["SharedCodec1848"]:c11(),["SharedCodec2"]:c12(),["SharedCodec3"]:c13()}); }
export { codec as _validate };
import { modelFromCodec } from '../runtime.js';
export function makeInvoiceSettingsPatch(value) { return modelFromCodec(value, {...codec(), constraints: true}); }
