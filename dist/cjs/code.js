"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.ErrorCode = void 0;
var ErrorCode;
(function (ErrorCode) {
    ErrorCode[ErrorCode["Success"] = 0] = "Success";
    // 设备正在受控
    ErrorCode[ErrorCode["UsedError"] = -41] = "UsedError";
    // 网络错误
    ErrorCode[ErrorCode["NetworkError"] = -3] = "NetworkError";
    // 请求失败
    ErrorCode[ErrorCode["CallbackError"] = -1] = "CallbackError";
    // 设备请求响应超时
    ErrorCode[ErrorCode["DeviceTimeout"] = 10] = "DeviceTimeout";
    // 设备不在线
    ErrorCode[ErrorCode["DeviceOffline"] = 11] = "DeviceOffline";
    // 设备数据参数校验非法，在设备控制参数校验失败时，返回App或者云端
    ErrorCode[ErrorCode["ValidateError"] = 12] = "ValidateError";
    // 网络错误 - 服务器
    ErrorCode[ErrorCode["HilinkNetworkError"] = 14] = "HilinkNetworkError";
    // 自定义 格式化异常
    ErrorCode[ErrorCode["JsonError"] = 996] = "JsonError";
})(ErrorCode || (exports.ErrorCode = ErrorCode = {}));
