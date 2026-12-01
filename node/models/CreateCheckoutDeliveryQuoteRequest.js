import { d9047 as c0, d9048 as c1, d9052 as c7, d9053 as c9, d9054 as c10, d9055 as c11, d9056 as c12, d9057 as c13, d9058 as c14 } from '../descriptors/data/410.js?sdk=8e67d31e97003655175dda6580ab1fb1cb8375d7ad90a356caa3afc6697b3761';
import { d248 as c2 } from '../descriptors/data/11.js?sdk=8e67d31e97003655175dda6580ab1fb1cb8375d7ad90a356caa3afc6697b3761';
import { d8967 as c3 } from '../descriptors/data/405.js?sdk=8e67d31e97003655175dda6580ab1fb1cb8375d7ad90a356caa3afc6697b3761';
import { d8968 as c4, d8973 as c5, d8969 as c20, d8974 as c21, d8975 as c22, d8970 as c23, d8971 as c24 } from '../descriptors/data/406.js?sdk=8e67d31e97003655175dda6580ab1fb1cb8375d7ad90a356caa3afc6697b3761';
import { d588 as c6 } from '../descriptors/data/34.js?sdk=8e67d31e97003655175dda6580ab1fb1cb8375d7ad90a356caa3afc6697b3761';
import { d8180 as c8 } from '../descriptors/data/359.js?sdk=8e67d31e97003655175dda6580ab1fb1cb8375d7ad90a356caa3afc6697b3761';
import { d9059 as c15, d9060 as c16, d9061 as c17, d9062 as c18, d9063 as c19 } from '../descriptors/data/411.js?sdk=8e67d31e97003655175dda6580ab1fb1cb8375d7ad90a356caa3afc6697b3761';
import { d248 as d248 } from '../descriptors/data/11.js?sdk=8e67d31e97003655175dda6580ab1fb1cb8375d7ad90a356caa3afc6697b3761';
import { lazyCodec, preparedCodec } from '../descriptor-source.js';
const read = d248;
let prepared;
function codec() { return prepared ??= preparedCodec(read(), {["CallerSuppliedDeliveryMethodResultRequest"]:c0(),["CallerSuppliedDeliveryOutcomeRequest"]:c1(),["CreateCheckoutDeliveryQuoteRequest"]:c2(),["DeliveryAddressRequest"]:c3(),["DeliveryBuyerLocationRequest"]:c4(),["DeliveryCoordinateRequest"]:c5(),["DeliveryInventoryAssignmentRequest"]:c6(),["DeliveryWindowRequest"]:c7(),["MoneyValue"]:c8(),["SharedCodec191"]:c9(),["SharedCodec192"]:c10(),["SharedCodec193"]:c11(),["SharedCodec194"]:c12(),["SharedCodec195"]:c13(),["SharedCodec196"]:c14(),["SharedCodec197"]:c15(),["SharedCodec198"]:c16(),["SharedCodec199"]:c17(),["SharedCodec200"]:c18(),["SharedCodec201"]:c19(),["SharedCodec803"]:c20(),["SharedCodec809"]:c21(),["SharedCodec810"]:c22(),["SharedCodec811"]:c23(),["SharedCodec812"]:c24()}); }
export { codec as _validate };
import { modelFromCodec } from '../runtime.js';
export function makeCreateCheckoutDeliveryQuoteRequest(value) { return modelFromCodec(value, {...codec(), constraints: true}); }
