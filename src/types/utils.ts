
export const checkRequiredFields = <T extends object>(body: T, object: T | {}, requiredFieldsList: string[]=[]): boolean => {
    if (!body || typeof body !== 'object') {
        return false;
    }
    const requiredFields = requiredFieldsList.length > 0 ? requiredFieldsList : Object.keys(object).filter(key => key !== 'id')
    return requiredFields.every(field => body.hasOwnProperty(field));
}