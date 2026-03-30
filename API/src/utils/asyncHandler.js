export const asyncHandler = (fn) => (res, res, next) =>
    Promise.resolve(fn(req, res, next)).catch(next);