import { d9374 as c0, d9375 as c1, d9371 as c21, d9372 as c23, d9373 as c24 } from '../descriptors/data/425.js?sdk=29af859137aa97b8a7bcf7cc7568eb390228d4b03feff91d2e08d21024b25537';
import { d8660 as c2, d8661 as c6 } from '../descriptors/data/385.js?sdk=29af859137aa97b8a7bcf7cc7568eb390228d4b03feff91d2e08d21024b25537';
import { d8530 as c3 } from '../descriptors/data/375.js?sdk=29af859137aa97b8a7bcf7cc7568eb390228d4b03feff91d2e08d21024b25537';
import { d10766 as c4 } from '../descriptors/data/507.js?sdk=29af859137aa97b8a7bcf7cc7568eb390228d4b03feff91d2e08d21024b25537';
import { d10775 as c5 } from '../descriptors/data/508.js?sdk=29af859137aa97b8a7bcf7cc7568eb390228d4b03feff91d2e08d21024b25537';
import { d8780 as c7 } from '../descriptors/data/392.js?sdk=29af859137aa97b8a7bcf7cc7568eb390228d4b03feff91d2e08d21024b25537';
import { d10820 as c8, d10821 as c9, d10822 as c10, d10823 as c11, d10824 as c12, d10825 as c13, d10826 as c14, d10827 as c15, d10828 as c16, d10829 as c17, d10830 as c19 } from '../descriptors/data/510.js?sdk=29af859137aa97b8a7bcf7cc7568eb390228d4b03feff91d2e08d21024b25537';
import { d10657 as c18 } from '../descriptors/data/501.js?sdk=29af859137aa97b8a7bcf7cc7568eb390228d4b03feff91d2e08d21024b25537';
import { d9379 as c20, d9380 as c22 } from '../descriptors/data/426.js?sdk=29af859137aa97b8a7bcf7cc7568eb390228d4b03feff91d2e08d21024b25537';
import { d10874 as c25, d10875 as c26, d10876 as c27 } from '../descriptors/data/512.js?sdk=29af859137aa97b8a7bcf7cc7568eb390228d4b03feff91d2e08d21024b25537';
import { d8588 as c28 } from '../descriptors/data/379.js?sdk=29af859137aa97b8a7bcf7cc7568eb390228d4b03feff91d2e08d21024b25537';
import { d8348 as c29 } from '../descriptors/data/354.js?sdk=29af859137aa97b8a7bcf7cc7568eb390228d4b03feff91d2e08d21024b25537';
import { d8348 as d8348 } from '../descriptors/data/354.js?sdk=29af859137aa97b8a7bcf7cc7568eb390228d4b03feff91d2e08d21024b25537';
import { lazyCodec, preparedCodec } from '../descriptor-source.js';
const read = d8348;
let prepared;
function codec() { return prepared ??= preparedCodec(read(), {["LineItemFulfillmentOriginRequestModel"]:c0(),["LineItemFulfillmentRequestModel"]:c1(),["MetadataRequest"]:c2(),["MoneyValue"]:c3(),["OrderCalculatedLineItemTaxRequest"]:c4(),["OrderLineItemModifierRequestModel"]:c5(),["SharedCodec3326"]:c6(),["SharedCodec3329"]:c7(),["SharedCodec3370"]:c8(),["SharedCodec3371"]:c9(),["SharedCodec3372"]:c10(),["SharedCodec3373"]:c11(),["SharedCodec3374"]:c12(),["SharedCodec3375"]:c13(),["SharedCodec3376"]:c14(),["SharedCodec3377"]:c15(),["SharedCodec3378"]:c16(),["SharedCodec3379"]:c17(),["SharedCodec3380"]:c18(),["SharedCodec3381"]:c19(),["SharedCodec534"]:c20(),["SharedCodec535"]:c21(),["SharedCodec536"]:c22(),["SharedCodec537"]:c23(),["SharedCodec538"]:c24(),["TaxCalculationRequestRequest"]:c25(),["TaxComponentRequestRequest"]:c26(),["TaxJurisdictionRequest"]:c27(),["TextModifierRequest"]:c28(),["UpdateLineItemRequest"]:c29()}); }
export { codec as _validate };
import { modelFromCodec } from '../runtime.js';
export function makeUpdateLineItemRequest(value) { return modelFromCodec(value, {...codec(), constraints: true}); }
