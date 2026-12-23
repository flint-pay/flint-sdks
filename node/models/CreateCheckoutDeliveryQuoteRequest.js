import { d9429 as c0 } from '../descriptors/data/427.js?sdk=f8a1395fb0776474dd2170888d750d905fc77cfa15ee13aff70881317c000e9c';
import { d9430 as c1, d9434 as c7, d9435 as c10, d9436 as c11, d9437 as c12, d9438 as c13, d9439 as c14, d9440 as c15, d9441 as c16, d9442 as c17 } from '../descriptors/data/428.js?sdk=f8a1395fb0776474dd2170888d750d905fc77cfa15ee13aff70881317c000e9c';
import { d268 as c2 } from '../descriptors/data/12.js?sdk=f8a1395fb0776474dd2170888d750d905fc77cfa15ee13aff70881317c000e9c';
import { d9358 as c3, d9353 as c5, d9359 as c20, d9354 as c21, d9355 as c22, d9351 as c24 } from '../descriptors/data/424.js?sdk=f8a1395fb0776474dd2170888d750d905fc77cfa15ee13aff70881317c000e9c';
import { d9349 as c4, d9350 as c23 } from '../descriptors/data/423.js?sdk=f8a1395fb0776474dd2170888d750d905fc77cfa15ee13aff70881317c000e9c';
import { d617 as c6 } from '../descriptors/data/35.js?sdk=f8a1395fb0776474dd2170888d750d905fc77cfa15ee13aff70881317c000e9c';
import { d8537 as c8 } from '../descriptors/data/375.js?sdk=f8a1395fb0776474dd2170888d750d905fc77cfa15ee13aff70881317c000e9c';
import { d9452 as c9, d9443 as c18, d9444 as c19 } from '../descriptors/data/429.js?sdk=f8a1395fb0776474dd2170888d750d905fc77cfa15ee13aff70881317c000e9c';
import { d268 as d268 } from '../descriptors/data/12.js?sdk=f8a1395fb0776474dd2170888d750d905fc77cfa15ee13aff70881317c000e9c';
import { lazyCodec, preparedCodec } from '../descriptor-source.js';
const read = d268;
let prepared;
function codec() { return prepared ??= preparedCodec(read(), {["CallerSuppliedDeliveryMethodResultRequest"]:c0(),["CallerSuppliedDeliveryOutcomeRequest"]:c1(),["CreateCheckoutDeliveryQuoteRequest"]:c2(),["DeliveryAddressRequest"]:c3(),["DeliveryBuyerLocationRequest"]:c4(),["DeliveryCoordinateRequest"]:c5(),["DeliveryInventoryAssignmentRequest"]:c6(),["DeliveryWindowRequest"]:c7(),["MoneyValue"]:c8(),["SharedCodec227"]:c9(),["SharedCodec228"]:c10(),["SharedCodec229"]:c11(),["SharedCodec230"]:c12(),["SharedCodec231"]:c13(),["SharedCodec232"]:c14(),["SharedCodec233"]:c15(),["SharedCodec234"]:c16(),["SharedCodec235"]:c17(),["SharedCodec236"]:c18(),["SharedCodec237"]:c19(),["SharedCodec861"]:c20(),["SharedCodec867"]:c21(),["SharedCodec868"]:c22(),["SharedCodec869"]:c23(),["SharedCodec870"]:c24()}); }
export { codec as _validate };
import { modelFromCodec } from '../runtime.js';
export function makeCreateCheckoutDeliveryQuoteRequest(value) { return modelFromCodec(value, {...codec(), constraints: true}); }
