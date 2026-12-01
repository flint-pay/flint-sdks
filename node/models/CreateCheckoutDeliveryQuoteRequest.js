import { d9038 as c0, d9039 as c1, d9043 as c7, d9044 as c9, d9045 as c10, d9046 as c11, d9047 as c12, d9048 as c13, d9049 as c14 } from '../descriptors/data/410.js?sdk=1a04db2176c0dc3e9575cf8fe0574f9adc9b504bf74d10cc0a1998b9eb10cfaa';
import { d248 as c2 } from '../descriptors/data/11.js?sdk=1a04db2176c0dc3e9575cf8fe0574f9adc9b504bf74d10cc0a1998b9eb10cfaa';
import { d8958 as c3 } from '../descriptors/data/405.js?sdk=1a04db2176c0dc3e9575cf8fe0574f9adc9b504bf74d10cc0a1998b9eb10cfaa';
import { d8959 as c4, d8964 as c5, d8960 as c20, d8965 as c21, d8966 as c22, d8961 as c23, d8962 as c24 } from '../descriptors/data/406.js?sdk=1a04db2176c0dc3e9575cf8fe0574f9adc9b504bf74d10cc0a1998b9eb10cfaa';
import { d588 as c6 } from '../descriptors/data/34.js?sdk=1a04db2176c0dc3e9575cf8fe0574f9adc9b504bf74d10cc0a1998b9eb10cfaa';
import { d8171 as c8 } from '../descriptors/data/359.js?sdk=1a04db2176c0dc3e9575cf8fe0574f9adc9b504bf74d10cc0a1998b9eb10cfaa';
import { d9050 as c15, d9051 as c16, d9052 as c17, d9053 as c18, d9054 as c19 } from '../descriptors/data/411.js?sdk=1a04db2176c0dc3e9575cf8fe0574f9adc9b504bf74d10cc0a1998b9eb10cfaa';
import { d248 as d248 } from '../descriptors/data/11.js?sdk=1a04db2176c0dc3e9575cf8fe0574f9adc9b504bf74d10cc0a1998b9eb10cfaa';
import { lazyCodec, preparedCodec } from '../descriptor-source.js';
const read = d248;
let prepared;
function codec() { return prepared ??= preparedCodec(read(), {["CallerSuppliedDeliveryMethodResultRequest"]:c0(),["CallerSuppliedDeliveryOutcomeRequest"]:c1(),["CreateCheckoutDeliveryQuoteRequest"]:c2(),["DeliveryAddressRequest"]:c3(),["DeliveryBuyerLocationRequest"]:c4(),["DeliveryCoordinateRequest"]:c5(),["DeliveryInventoryAssignmentRequest"]:c6(),["DeliveryWindowRequest"]:c7(),["MoneyValue"]:c8(),["SharedCodec191"]:c9(),["SharedCodec192"]:c10(),["SharedCodec193"]:c11(),["SharedCodec194"]:c12(),["SharedCodec195"]:c13(),["SharedCodec196"]:c14(),["SharedCodec197"]:c15(),["SharedCodec198"]:c16(),["SharedCodec199"]:c17(),["SharedCodec200"]:c18(),["SharedCodec201"]:c19(),["SharedCodec803"]:c20(),["SharedCodec809"]:c21(),["SharedCodec810"]:c22(),["SharedCodec811"]:c23(),["SharedCodec812"]:c24()}); }
export { codec as _validate };
import { modelFromCodec } from '../runtime.js';
export function makeCreateCheckoutDeliveryQuoteRequest(value) { return modelFromCodec(value, {...codec(), constraints: true}); }
