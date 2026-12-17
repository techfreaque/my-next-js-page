import type { translations as enTranslations } from "../en";

export const translations: typeof enTranslations = {
  errorTypes: {
    validation_error: "वैलिडेशन एरर",
    bad_request: "ग़लत रिक्वेस्ट",
    unauthorized: "अनधिकृत",
    forbidden: "प्रतिबंधित",
    not_found: "नहीं मिला",
    conflict: "टकराव",
    too_many_requests: "बहुत ज़्यादा अनुरोध। थोड़ी देर रुककर फिर कोशिश करें।",
    external_service_error: "बाहरी सर्विस एरर",
    internal_error: "आंतरिक एरर",
    unknown_error: "अज्ञात एरर",
  },
  errors: {
    invalid_request_data: "रिक्वेस्ट डेटा अमान्य है",
    invalidLocaleDetail: 'अमान्य लोकेल "{{locale}}"',
    invalidRequestDataDetail: "रिक्वेस्ट डेटा अमान्य है: {{error}}",
    internalDetail: "आंतरिक एरर: {{error}}",
  },
};
