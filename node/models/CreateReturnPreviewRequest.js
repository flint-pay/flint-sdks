import { d10038 as c0, d10040 as c9, d10042 as c10, d10046 as c15, d10048 as c18, d10050 as c19, d10051 as c20, d10052 as c21 } from '../descriptors/data/468.js?sdk=1a04db2176c0dc3e9575cf8fe0574f9adc9b504bf74d10cc0a1998b9eb10cfaa';
import { d399 as c1 } from '../descriptors/data/24.js?sdk=1a04db2176c0dc3e9575cf8fe0574f9adc9b504bf74d10cc0a1998b9eb10cfaa';
import { d10987 as c2 } from '../descriptors/data/525.js?sdk=1a04db2176c0dc3e9575cf8fe0574f9adc9b504bf74d10cc0a1998b9eb10cfaa';
import { d8997 as c3, d8998 as c4 } from '../descriptors/data/407.js?sdk=1a04db2176c0dc3e9575cf8fe0574f9adc9b504bf74d10cc0a1998b9eb10cfaa';
import { d8171 as c5 } from '../descriptors/data/359.js?sdk=1a04db2176c0dc3e9575cf8fe0574f9adc9b504bf74d10cc0a1998b9eb10cfaa';
import { d8999 as c6, d9000 as c7, d9001 as c8 } from '../descriptors/data/408.js?sdk=1a04db2176c0dc3e9575cf8fe0574f9adc9b504bf74d10cc0a1998b9eb10cfaa';
import { d11004 as c11, d11005 as c12, d11007 as c13, d11008 as c22, d10997 as c30, d10998 as c31, d10999 as c34, d11001 as c35, d11000 as c36, d11002 as c37, d11003 as c38 } from '../descriptors/data/526.js?sdk=1a04db2176c0dc3e9575cf8fe0574f9adc9b504bf74d10cc0a1998b9eb10cfaa';
import { d10058 as c14, d10059 as c16, d10057 as c39 } from '../descriptors/data/469.js?sdk=1a04db2176c0dc3e9575cf8fe0574f9adc9b504bf74d10cc0a1998b9eb10cfaa';
import { d9109 as c17 } from '../descriptors/data/414.js?sdk=1a04db2176c0dc3e9575cf8fe0574f9adc9b504bf74d10cc0a1998b9eb10cfaa';
import { d11009 as c23, d11010 as c24, d11011 as c25, d11012 as c26, d11013 as c27, d11014 as c28, d11015 as c29, d11016 as c32, d11017 as c33 } from '../descriptors/data/527.js?sdk=1a04db2176c0dc3e9575cf8fe0574f9adc9b504bf74d10cc0a1998b9eb10cfaa';
import { d399 as d399 } from '../descriptors/data/24.js?sdk=1a04db2176c0dc3e9575cf8fe0574f9adc9b504bf74d10cc0a1998b9eb10cfaa';
import { lazyCodec, preparedCodec } from '../descriptor-source.js';
const read = d399;
let prepared;
function codec() { return prepared ??= preparedCodec(read(), {["CreateReturnEligibilityPreviewRequest"]:c0(),["CreateReturnPreviewRequest"]:c1(),["CreateReturnResolutionPreviewRequest"]:c2(),["LineItemFulfillmentOriginRequestModel"]:c3(),["LineItemFulfillmentRequestModel"]:c4(),["MoneyValue"]:c5(),["OrderDraftLineItemTaxCalculationRequestModel"]:c6(),["OrderDraftTaxComponentRequestModel"]:c7(),["OrderDraftTaxJurisdictionRequestModel"]:c8(),["ReturnEligibilityLineItemRequestModel"]:c9(),["ReturnEligibilitySelectionRequest"]:c10(),["ReturnReplacementLineItemRequest"]:c11(),["ReturnReplacementTaxRequest"]:c12(),["ReturnResolutionAdjustmentRequest"]:c13(),["ReturnResolutionLineItemRequest"]:c14(),["SharedCodec100"]:c15(),["SharedCodec101"]:c16(),["SharedCodec185"]:c17(),["SharedCodec2780"]:c18(),["SharedCodec2782"]:c19(),["SharedCodec2783"]:c20(),["SharedCodec2784"]:c21(),["SharedCodec2892"]:c22(),["SharedCodec2893"]:c23(),["SharedCodec2894"]:c24(),["SharedCodec2895"]:c25(),["SharedCodec2896"]:c26(),["SharedCodec2898"]:c27(),["SharedCodec2899"]:c28(),["SharedCodec2900"]:c29(),["SharedCodec572"]:c30(),["SharedCodec573"]:c31(),["SharedCodec574"]:c32(),["SharedCodec575"]:c33(),["SharedCodec576"]:c34(),["SharedCodec577"]:c35(),["SharedCodec578"]:c36(),["SharedCodec579"]:c37(),["SharedCodec580"]:c38(),["SharedCodec98"]:c39()}); }
export { codec as _validate };
import { modelFromCodec } from '../runtime.js';
export function makeCreateReturnPreviewRequest(value) { return modelFromCodec(value, {...codec(), constraints: true}); }
