import Ajv from 'ajv'

export function validateJsonSchema(responseBody: object, jsonSchema: object) {
    const ajv = new Ajv();
    const validate = ajv.compile(jsonSchema);
    const validateResult = validate(responseBody);
    const result = {
        'result': validateResult,
        'errors': ajv.errorsText(validate.errors)
    }
    return result;

}