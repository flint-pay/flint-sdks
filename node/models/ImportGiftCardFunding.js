import { d9820 as c0 } from '../descriptors/data/451.js?sdk=ae46117fe5d76970734d715366a244d3292c8a0a103096e185fa01b7651d1440';
import { d8552 as c1 } from '../descriptors/data/376.js?sdk=ae46117fe5d76970734d715366a244d3292c8a0a103096e185fa01b7651d1440';
import { d9832 as c2, d9833 as c3 } from '../descriptors/data/452.js?sdk=ae46117fe5d76970734d715366a244d3292c8a0a103096e185fa01b7651d1440';
import { d9743 as c4, d9744 as c5, d9745 as c6, d9746 as c7, d9747 as c8, d9748 as c9, d9749 as c10, d9750 as c11, d9751 as c12, d9752 as c13, d9753 as c14, d9754 as c15, d9755 as c16, d9756 as c17, d9757 as c18, d9758 as c19 } from '../descriptors/data/448.js?sdk=ae46117fe5d76970734d715366a244d3292c8a0a103096e185fa01b7651d1440';
import { d9759 as c20, d9760 as c21, d9761 as c22, d9762 as c23 } from '../descriptors/data/449.js?sdk=ae46117fe5d76970734d715366a244d3292c8a0a103096e185fa01b7651d1440';
import { d9820 as d9820 } from '../descriptors/data/451.js?sdk=ae46117fe5d76970734d715366a244d3292c8a0a103096e185fa01b7651d1440';
import { lazyCodec, preparedCodec } from '../descriptor-source.js';
const read = d9820;
let prepared;
function codec() { return prepared ??= preparedCodec(read(), {["ImportGiftCardFunding"]:c0(),["MoneyValue"]:c1(),["SharedCodec1543"]:c2(),["SharedCodec1544"]:c3(),["SharedCodec478"]:c4(),["SharedCodec479"]:c5(),["SharedCodec481"]:c6(),["SharedCodec482"]:c7(),["SharedCodec483"]:c8(),["SharedCodec484"]:c9(),["SharedCodec485"]:c10(),["SharedCodec486"]:c11(),["SharedCodec487"]:c12(),["SharedCodec488"]:c13(),["SharedCodec489"]:c14(),["SharedCodec490"]:c15(),["SharedCodec491"]:c16(),["SharedCodec492"]:c17(),["SharedCodec493"]:c18(),["SharedCodec494"]:c19(),["SharedCodec495"]:c20(),["SharedCodec496"]:c21(),["SharedCodec497"]:c22(),["SharedCodec498"]:c23()}); }
export { codec as _validate };
import { modelFromCodec } from '../runtime.js';
export function makeImportGiftCardFunding(value) { return modelFromCodec(value, {...codec(), constraints: true}); }
