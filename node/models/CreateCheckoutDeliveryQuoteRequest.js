import { d9057 as c0, d9058 as c1, d9062 as c7, d9063 as c9, d9064 as c10, d9065 as c11, d9066 as c12, d9067 as c13, d9068 as c14 } from '../descriptors/data/411.js?sdk=f47eab873dc35a2bcd2e384eb5054b0a47a80db0745757dbaad0a1270b2e1645';
import { d248 as c2 } from '../descriptors/data/11.js?sdk=f47eab873dc35a2bcd2e384eb5054b0a47a80db0745757dbaad0a1270b2e1645';
import { d8977 as c3 } from '../descriptors/data/406.js?sdk=f47eab873dc35a2bcd2e384eb5054b0a47a80db0745757dbaad0a1270b2e1645';
import { d8978 as c4, d8983 as c5, d8979 as c20, d8984 as c21, d8985 as c22, d8980 as c23, d8981 as c24 } from '../descriptors/data/407.js?sdk=f47eab873dc35a2bcd2e384eb5054b0a47a80db0745757dbaad0a1270b2e1645';
import { d589 as c6 } from '../descriptors/data/34.js?sdk=f47eab873dc35a2bcd2e384eb5054b0a47a80db0745757dbaad0a1270b2e1645';
import { d8185 as c8 } from '../descriptors/data/359.js?sdk=f47eab873dc35a2bcd2e384eb5054b0a47a80db0745757dbaad0a1270b2e1645';
import { d9069 as c15, d9070 as c16, d9071 as c17, d9072 as c18, d9073 as c19 } from '../descriptors/data/412.js?sdk=f47eab873dc35a2bcd2e384eb5054b0a47a80db0745757dbaad0a1270b2e1645';
import { d248 as d248 } from '../descriptors/data/11.js?sdk=f47eab873dc35a2bcd2e384eb5054b0a47a80db0745757dbaad0a1270b2e1645';
import { lazyCodec, preparedCodec } from '../descriptor-source.js';
const read = d248;
let prepared;
function codec() { return prepared ??= preparedCodec(read(), {["CallerSuppliedDeliveryMethodResultRequest"]:c0(),["CallerSuppliedDeliveryOutcomeRequest"]:c1(),["CreateCheckoutDeliveryQuoteRequest"]:c2(),["DeliveryAddressRequest"]:c3(),["DeliveryBuyerLocationRequest"]:c4(),["DeliveryCoordinateRequest"]:c5(),["DeliveryInventoryAssignmentRequest"]:c6(),["DeliveryWindowRequest"]:c7(),["MoneyValue"]:c8(),["SharedCodec191"]:c9(),["SharedCodec192"]:c10(),["SharedCodec193"]:c11(),["SharedCodec194"]:c12(),["SharedCodec195"]:c13(),["SharedCodec196"]:c14(),["SharedCodec197"]:c15(),["SharedCodec198"]:c16(),["SharedCodec199"]:c17(),["SharedCodec200"]:c18(),["SharedCodec201"]:c19(),["SharedCodec806"]:c20(),["SharedCodec812"]:c21(),["SharedCodec813"]:c22(),["SharedCodec814"]:c23(),["SharedCodec815"]:c24()}); }
export { codec as _validate };
import { modelFromCodec } from '../runtime.js';
export function makeCreateCheckoutDeliveryQuoteRequest(value) { return modelFromCodec(value, {...codec(), constraints: true}); }
