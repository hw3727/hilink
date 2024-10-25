export declare enum ErrorCode {
    Success = 0,
    UsedError = -41,
    NetworkError = -3,
    CallbackError = -1,
    DeviceTimeout = 10,
    DeviceOffline = 11,
    ValidateError = 12,
    HilinkNetworkError = 14,
    JsonError = 996
}
export interface IDeviceError {
    errcode?: ErrorCode;
}
