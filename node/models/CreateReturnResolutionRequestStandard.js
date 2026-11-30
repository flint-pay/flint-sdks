import { d412 as c0 } from '../descriptors/data/25.js?sdk=1a04db2176c0dc3e9575cf8fe0574f9adc9b504bf74d10cc0a1998b9eb10cfaa';
import { d8997 as c1, d8998 as c2 } from '../descriptors/data/407.js?sdk=1a04db2176c0dc3e9575cf8fe0574f9adc9b504bf74d10cc0a1998b9eb10cfaa';
import { d8301 as c3 } from '../descriptors/data/369.js?sdk=1a04db2176c0dc3e9575cf8fe0574f9adc9b504bf74d10cc0a1998b9eb10cfaa';
import { d8171 as c4 } from '../descriptors/data/359.js?sdk=1a04db2176c0dc3e9575cf8fe0574f9adc9b504bf74d10cc0a1998b9eb10cfaa';
import { d8999 as c5, d9000 as c6, d9001 as c7 } from '../descriptors/data/408.js?sdk=1a04db2176c0dc3e9575cf8fe0574f9adc9b504bf74d10cc0a1998b9eb10cfaa';
import { d11004 as c8, d11005 as c9, d11007 as c10, d11008 as c14, d11001 as c24 } from '../descriptors/data/526.js?sdk=1a04db2176c0dc3e9575cf8fe0574f9adc9b504bf74d10cc0a1998b9eb10cfaa';
import { d10058 as c11, d10059 as c12 } from '../descriptors/data/469.js?sdk=1a04db2176c0dc3e9575cf8fe0574f9adc9b504bf74d10cc0a1998b9eb10cfaa';
import { d9109 as c13 } from '../descriptors/data/414.js?sdk=1a04db2176c0dc3e9575cf8fe0574f9adc9b504bf74d10cc0a1998b9eb10cfaa';
import { d11009 as c15, d11010 as c16, d11011 as c17, d11012 as c18, d11013 as c19, d11014 as c20, d11015 as c21, d11016 as c22, d11017 as c23 } from '../descriptors/data/527.js?sdk=1a04db2176c0dc3e9575cf8fe0574f9adc9b504bf74d10cc0a1998b9eb10cfaa';
import { d412 as d412 } from '../descriptors/data/25.js?sdk=1a04db2176c0dc3e9575cf8fe0574f9adc9b504bf74d10cc0a1998b9eb10cfaa';
import { lazyCodec, preparedCodec } from '../descriptor-source.js';
const read = d412;
let prepared;
function codec() { return prepared ??= preparedCodec(read(), {["CreateReturnResolutionRequestStandard"]:c0(),["LineItemFulfillmentOriginRequestModel"]:c1(),["LineItemFulfillmentRequestModel"]:c2(),["MetadataRequest"]:c3(),["MoneyValue"]:c4(),["OrderDraftLineItemTaxCalculationRequestModel"]:c5(),["OrderDraftTaxComponentRequestModel"]:c6(),["OrderDraftTaxJurisdictionRequestModel"]:c7(),["ReturnReplacementLineItemRequest"]:c8(),["ReturnReplacementTaxRequest"]:c9(),["ReturnResolutionAdjustmentRequest"]:c10(),["ReturnResolutionLineItemRequest"]:c11(),["SharedCodec101"]:c12(),["SharedCodec185"]:c13(),["SharedCodec2892"]:c14(),["SharedCodec2893"]:c15(),["SharedCodec2894"]:c16(),["SharedCodec2895"]:c17(),["SharedCodec2896"]:c18(),["SharedCodec2898"]:c19(),["SharedCodec2899"]:c20(),["SharedCodec2900"]:c21(),["SharedCodec574"]:c22(),["SharedCodec575"]:c23(),["SharedCodec577"]:c24()}); }
export { codec as _validate };
import { modelFromCodec } from '../runtime.js';
export function makeCreateReturnResolutionRequestStandard(value) { return modelFromCodec(value, {...codec(), constraints: true}); }
