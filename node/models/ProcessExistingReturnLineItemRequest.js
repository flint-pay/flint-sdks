import { d8997 as c0, d8998 as c1 } from '../descriptors/data/407.js?sdk=1a04db2176c0dc3e9575cf8fe0574f9adc9b504bf74d10cc0a1998b9eb10cfaa';
import { d8301 as c2 } from '../descriptors/data/369.js?sdk=1a04db2176c0dc3e9575cf8fe0574f9adc9b504bf74d10cc0a1998b9eb10cfaa';
import { d8171 as c3 } from '../descriptors/data/359.js?sdk=1a04db2176c0dc3e9575cf8fe0574f9adc9b504bf74d10cc0a1998b9eb10cfaa';
import { d8999 as c4, d9000 as c5, d9001 as c6 } from '../descriptors/data/408.js?sdk=1a04db2176c0dc3e9575cf8fe0574f9adc9b504bf74d10cc0a1998b9eb10cfaa';
import { d11080 as c7 } from '../descriptors/data/531.js?sdk=1a04db2176c0dc3e9575cf8fe0574f9adc9b504bf74d10cc0a1998b9eb10cfaa';
import { d11087 as c8, d11088 as c9, d11089 as c10, d11091 as c11 } from '../descriptors/data/532.js?sdk=1a04db2176c0dc3e9575cf8fe0574f9adc9b504bf74d10cc0a1998b9eb10cfaa';
import { d11004 as c12, d11005 as c13, d11007 as c14, d11008 as c18 } from '../descriptors/data/526.js?sdk=1a04db2176c0dc3e9575cf8fe0574f9adc9b504bf74d10cc0a1998b9eb10cfaa';
import { d9109 as c15 } from '../descriptors/data/414.js?sdk=1a04db2176c0dc3e9575cf8fe0574f9adc9b504bf74d10cc0a1998b9eb10cfaa';
import { d11096 as c16, d11097 as c17 } from '../descriptors/data/533.js?sdk=1a04db2176c0dc3e9575cf8fe0574f9adc9b504bf74d10cc0a1998b9eb10cfaa';
import { d11009 as c19, d11010 as c20, d11011 as c21, d11012 as c22, d11013 as c23, d11014 as c24, d11015 as c25, d11016 as c26, d11017 as c27 } from '../descriptors/data/527.js?sdk=1a04db2176c0dc3e9575cf8fe0574f9adc9b504bf74d10cc0a1998b9eb10cfaa';
import { d11080 as d11080 } from '../descriptors/data/531.js?sdk=1a04db2176c0dc3e9575cf8fe0574f9adc9b504bf74d10cc0a1998b9eb10cfaa';
import { lazyCodec, preparedCodec } from '../descriptor-source.js';
const read = d11080;
let prepared;
function codec() { return prepared ??= preparedCodec(read(), {["LineItemFulfillmentOriginRequestModel"]:c0(),["LineItemFulfillmentRequestModel"]:c1(),["MetadataRequest"]:c2(),["MoneyValue"]:c3(),["OrderDraftLineItemTaxCalculationRequestModel"]:c4(),["OrderDraftTaxComponentRequestModel"]:c5(),["OrderDraftTaxJurisdictionRequestModel"]:c6(),["ProcessExistingReturnLineItemRequest"]:c7(),["ReturnProcessDecision"]:c8(),["ReturnProcessDispositionRequest"]:c9(),["ReturnProcessInspectionRequest"]:c10(),["ReturnProcessResolutionRequest"]:c11(),["ReturnReplacementLineItemRequest"]:c12(),["ReturnReplacementTaxRequest"]:c13(),["ReturnResolutionAdjustmentRequest"]:c14(),["SharedCodec185"]:c15(),["SharedCodec2817"]:c16(),["SharedCodec2818"]:c17(),["SharedCodec2892"]:c18(),["SharedCodec2893"]:c19(),["SharedCodec2894"]:c20(),["SharedCodec2895"]:c21(),["SharedCodec2896"]:c22(),["SharedCodec2898"]:c23(),["SharedCodec2899"]:c24(),["SharedCodec2900"]:c25(),["SharedCodec574"]:c26(),["SharedCodec575"]:c27()}); }
export { codec as _validate };
import { modelFromCodec } from '../runtime.js';
export function makeProcessExistingReturnLineItemRequest(value) { return modelFromCodec(value, {...codec(), constraints: true}); }
