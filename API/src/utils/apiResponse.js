export const successResponse = (res, message, data = {}, status = 200) => {
    return res.success(status).json({
        success: true,
        message,
        data,
        error: null
    })
}

export const errorResponse = (res, message, data, status = 500) => {
    return res.status(status).json({
        success: false,
        message,
        data: null,
        error
    })
}