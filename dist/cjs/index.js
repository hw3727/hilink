"use strict";
var __importDefault = (this && this.__importDefault) || function (mod) {
    return (mod && mod.__esModule) ? mod : { "default": mod };
};
Object.defineProperty(exports, "__esModule", { value: true });
exports.ThemeMode = void 0;
exports.deviceEventCallback = deviceEventCallback;
exports.init = init;
exports.parse = parse;
exports.t2t = t2t;
exports.ts2t = ts2t;
exports.t2ht = t2ht;
exports.getPhoneInfo = getPhoneInfo;
const dayjs_1 = __importDefault(require("dayjs"));
class Hilink {
    getDevCacheAll(devId, json_body, cb) {
        var _a;
        window.hilinkCb.getDevCacheAll = (res) => cb(parse(res));
        return (_a = window.hilink) === null || _a === void 0 ? void 0 : _a.getDevCacheAll(devId, json_body, "hilinkCb.getDevCacheAll");
    }
    getDevInfo(devId, sid, json_body, cb) {
        var _a;
        window.hilinkCb.getDevInfo = (res) => cb(parse(res));
        return (_a = window.hilink) === null || _a === void 0 ? void 0 : _a.getDevInfo(devId, sid, json_body, "hilinkCb.getDevInfo");
    }
    getDevInfoWithProdId(devId, sid, json_body, cb) {
        var _a;
        window.hilinkCb.getDevInfoWithProdId = (res) => cb(parse(res));
        return (_a = window.hilink) === null || _a === void 0 ? void 0 : _a.getDevInfoWithProdId(devId, sid, json_body, "hilinkCb.getDevInfoWithProdId");
    }
    setDeviceInfo(devId, json_body, cb) {
        var _a;
        window.hilinkCb.setDeviceInfo = (res) => cb(parse(res));
        return (_a = window.hilink) === null || _a === void 0 ? void 0 : _a.setDeviceInfo(devId, json_body, "hilinkCb.setDeviceInfo");
    }
    setMultipleDeviceInfo(devId, json_body, isParallel, isWaitAll, cb) {
        var _a;
        window.hilinkCb.setMultipleDeviceInfo = (res) => cb(parse(res));
        return (_a = window.hilink) === null || _a === void 0 ? void 0 : _a.setMultipleDeviceInfo(devId, json_body, isParallel, isWaitAll, "hilinkCb.setMultipleDeviceInfo");
    }
    setDeviceInfoWithProdId(devId, json_body, cb) {
        var _a;
        window.hilinkCb.setDeviceInfoWithProdId = (res) => cb(parse(res));
        return (_a = window.hilink) === null || _a === void 0 ? void 0 : _a.setDeviceInfoWithProdId(devId, json_body, "hilinkCb.setDeviceInfoWithProdId");
    }
    setLongPressDeviceInfo(devId, json_body, cb, isLongPressInProgress) {
        var _a;
        window.hilinkCb.setLongPressDeviceInfo = (res) => cb(parse(res));
        return (_a = window.hilink) === null || _a === void 0 ? void 0 : _a.setLongPressDeviceInfo(devId, json_body, "hilinkCb.setLongPressDeviceInfo", isLongPressInProgress);
    }
    setDeviceServiceLoop(devId, serivceId, json_body, loopFlag, intervalTime, cb) {
        var _a;
        window.hilinkCb.setDeviceServiceLoop = (res) => cb(parse(res));
        return (_a = window.hilink) === null || _a === void 0 ? void 0 : _a.setDeviceServiceLoop(devId, serivceId, json_body, loopFlag, intervalTime, "hilinkCb.setDeviceServiceLoop");
    }
    setDeviceInfoWithoutCallback(devId, json_body) {
        var _a;
        return (_a = window.hilink) === null || _a === void 0 ? void 0 : _a.setDeviceInfoWithoutCallback(devId, json_body);
    }
    getDevHistory(devId, pageNo, pageSize, startTime, endTime, sid, character, cb) {
        var _a;
        window.hilinkCb.getDevHistory = (res) => cb(parse(res));
        return (_a = window.hilink) === null || _a === void 0 ? void 0 : _a.getDevHistory(devId, pageNo + "", pageSize + "", startTime, endTime, sid, character, "hilinkCb.getDevHistory");
    }
    deleteDeviceHistory(devId, serviceId, cursor, json_body) {
        var _a;
        return (_a = window.hilink) === null || _a === void 0 ? void 0 : _a.deleteDeviceHistory(devId, serviceId, cursor, json_body);
    }
    registerInfraredHubDevice(json_body, cb) {
        var _a;
        window.hilinkCb.registerInfraredHubDevice = (res) => cb(parse(res));
        return (_a = window.hilink) === null || _a === void 0 ? void 0 : _a.registerInfraredHubDevice(json_body, "hilinkCb.registerInfraredHubDevice");
    }
    regiterInfraredHubDevice(json_body, cb) {
        var _a;
        window.hilinkCb.regiterInfraredHubDevice = (res) => cb(parse(res));
        return (_a = window.hilink) === null || _a === void 0 ? void 0 : _a.regiterInfraredHubDevice(json_body, "hilinkCb.regiterInfraredHubDevice");
    }
    deleteInfraredHubDevice(devId, cb) {
        var _a;
        window.hilinkCb.deleteInfraredHubDevice = (res) => cb(parse(res));
        return (_a = window.hilink) === null || _a === void 0 ? void 0 : _a.deleteInfraredHubDevice(devId, "hilinkCb.deleteInfraredHubDevice");
    }
    postDeviceExtendData(json_body, cb) {
        var _a;
        window.hilinkCb.postDeviceExtendData = (res) => cb(parse(res));
        return (_a = window.hilink) === null || _a === void 0 ? void 0 : _a.postDeviceExtendData(json_body, "hilinkCb.postDeviceExtendData");
    }
    postDeviceExtendDataById(devId, cb) {
        var _a;
        window.hilinkCb.postDeviceExtendDataById = (res) => cb(parse(res));
        return (_a = window.hilink) === null || _a === void 0 ? void 0 : _a.postDeviceExtendDataById(devId, "hilinkCb.postDeviceExtendDataById");
    }
    getDeviceExtendData(type, cb) {
        var _a;
        window.hilinkCb.getDeviceExtendData = (res) => cb(parse(res));
        return (_a = window.hilink) === null || _a === void 0 ? void 0 : _a.getDeviceExtendData(type, "hilinkCb.getDeviceExtendData");
    }
    getDeviceExtendDataById(json_body, cb) {
        var _a;
        window.hilinkCb.getDeviceExtendDataById = (res) => cb(parse(res));
        return (_a = window.hilink) === null || _a === void 0 ? void 0 : _a.getDeviceExtendDataById(json_body, "hilinkCb.getDeviceExtendDataById");
    }
    deleteDeviceExtendData(type, cb) {
        var _a;
        window.hilinkCb.deleteDeviceExtendData = (res) => cb(parse(res));
        return (_a = window.hilink) === null || _a === void 0 ? void 0 : _a.deleteDeviceExtendData(type, "hilinkCb.deleteDeviceExtendData");
    }
    deleteDeviceExtendDataById(devId, type, cb) {
        var _a;
        window.hilinkCb.deleteDeviceExtendDataById = (res) => cb(parse(res));
        return (_a = window.hilink) === null || _a === void 0 ? void 0 : _a.deleteDeviceExtendDataById(devId, type, "hilinkCb.deleteDeviceExtendDataById");
    }
    reportDeviceProfileImpermanency(devId, json_body, cb) {
        var _a;
        window.hilinkCb.reportDeviceProfileImpermanency = (res) => cb(parse(res));
        return (_a = window.hilink) === null || _a === void 0 ? void 0 : _a.reportDeviceProfileImpermanency(devId, json_body, "hilinkCb.reportDeviceProfileImpermanency");
    }
    deleteDevice(isAssociate, cb) {
        var _a;
        window.hilinkCb.deleteDevice = (res) => cb(parse(res));
        return (_a = window.hilink) === null || _a === void 0 ? void 0 : _a.deleteDevice(isAssociate, "hilinkCb.deleteDevice");
    }
    modifyDeviceName(deviceName, cb) {
        var _a;
        window.hilinkCb.modifyDeviceName = (res) => cb(parse(res));
        return (_a = window.hilink) === null || _a === void 0 ? void 0 : _a.modifyDeviceName(deviceName, "hilinkCb.modifyDeviceName");
    }
    modifyDeviceRoomName(chooseRoomString, cb) {
        var _a;
        window.hilinkCb.modifyDeviceRoomName = (res) => cb(parse(res));
        return (_a = window.hilink) === null || _a === void 0 ? void 0 : _a.modifyDeviceRoomName(chooseRoomString, "hilinkCb.modifyDeviceRoomName");
    }
    getDeviceInfo(cb) {
        var _a;
        window.hilinkCb.getDeviceInfo = (res) => cb(parse(res));
        return (_a = window.hilink) === null || _a === void 0 ? void 0 : _a.getDeviceInfo("hilinkCb.getDeviceInfo");
    }
    uploadObjectReq(file, additionInfo, cb) {
        var _a;
        window.hilinkCb.uploadObjectReq = (res) => cb(parse(res));
        return (_a = window.hilink) === null || _a === void 0 ? void 0 : _a.uploadObjectReq(file, additionInfo, "hilinkCb.uploadObjectReq");
    }
    downloadObjectReq(request, cb) {
        var _a;
        window.hilinkCb.downloadObjectReq = (res) => cb(parse(res));
        return (_a = window.hilink) === null || _a === void 0 ? void 0 : _a.downloadObjectReq(request, "hilinkCb.downloadObjectReq");
    }
    deleteObjectReq(request, cb) {
        var _a;
        window.hilinkCb.deleteObjectReq = (res) => cb(parse(res));
        return (_a = window.hilink) === null || _a === void 0 ? void 0 : _a.deleteObjectReq(request, "hilinkCb.deleteObjectReq");
    }
    getUserList(devId, cb) {
        var _a;
        window.hilinkCb.getUserList = (res) => cb(parse(res));
        return (_a = window.hilink) === null || _a === void 0 ? void 0 : _a.getUserList(devId, "hilinkCb.getUserList");
    }
    setUserList(userInfo, cb) {
        var _a;
        window.hilinkCb.setUserList = (res) => cb(parse(res));
        return (_a = window.hilink) === null || _a === void 0 ? void 0 : _a.setUserList(userInfo, "hilinkCb.setUserList");
    }
    updateUserList(userInfo, cb) {
        var _a;
        window.hilinkCb.updateUserList = (res) => cb(parse(res));
        return (_a = window.hilink) === null || _a === void 0 ? void 0 : _a.updateUserList(userInfo, "hilinkCb.updateUserList");
    }
    getDevStatisticsDataWithQuery(devId, request, cb) {
        var _a;
        window.hilinkCb.getDevStatisticsDataWithQuery = (res) => cb(parse(res));
        return (_a = window.hilink) === null || _a === void 0 ? void 0 : _a.getDevStatisticsDataWithQuery(devId, request, "hilinkCb.getDevStatisticsDataWithQuery");
    }
    getDevScalarData(devId, serviceId, characteristicName, cb) {
        var _a;
        window.hilinkCb.getDevScalarData = (res) => cb(parse(res));
        return (_a = window.hilink) === null || _a === void 0 ? void 0 : _a.getDevScalarData(devId, serviceId, characteristicName, "hilinkCb.getDevScalarData");
    }
    getDeviceProfile(cb) {
        var _a;
        window.hilinkCb.getDeviceProfile = (res) => cb(parse(res));
        return (_a = window.hilink) === null || _a === void 0 ? void 0 : _a.getDeviceProfile("hilinkCb.getDeviceProfile");
    }
    getBridgeSubclassRegisteredDevices(cb) {
        var _a;
        window.hilinkCb.getBridgeSubclassRegisteredDevices = (res) => cb(parse(res));
        return (_a = window.hilink) === null || _a === void 0 ? void 0 : _a.getBridgeSubclassRegisteredDevices("hilinkCb.getBridgeSubclassRegisteredDevices");
    }
    getSubDeviceUrl(productId, cb) {
        var _a;
        window.hilinkCb.getSubDeviceUrl = (res) => cb(parse(res));
        return (_a = window.hilink) === null || _a === void 0 ? void 0 : _a.getSubDeviceUrl(productId, "hilinkCb.getSubDeviceUrl");
    }
    getHilinkConnection(deviceId, cb) {
        var _a;
        window.hilinkCb.getHilinkConnection = (res) => cb(parse(res));
        return (_a = window.hilink) === null || _a === void 0 ? void 0 : _a.getHilinkConnection(deviceId, "hilinkCb.getHilinkConnection");
    }
    getDevInfoAll(deviceId, extendData, cb) {
        var _a;
        window.hilinkCb.getDevInfoAll = (res) => cb(parse(res));
        return (_a = window.hilink) === null || _a === void 0 ? void 0 : _a.getDevInfoAll(deviceId, extendData, "hilinkCb.getDevInfoAll");
    }
    getRoomList(cb) {
        var _a;
        window.hilinkCb.getRoomList = (res) => cb(parse(res));
        return (_a = window.hilink) === null || _a === void 0 ? void 0 : _a.getRoomList("hilinkCb.getRoomList");
    }
    getRules(condition, cb) {
        var _a;
        window.hilinkCb.getRules = (res) => cb(parse(res));
        return (_a = window.hilink) === null || _a === void 0 ? void 0 : _a.getRules(condition, "hilinkCb.getRules");
    }
    getSingleRule(ruleId, cb) {
        var _a;
        window.hilinkCb.getSingleRule = (res) => cb(parse(res));
        return (_a = window.hilink) === null || _a === void 0 ? void 0 : _a.getSingleRule(ruleId, "hilinkCb.getSingleRule");
    }
    createRule(rule, cb) {
        var _a;
        window.hilinkCb.createRule = (res) => cb(parse(res));
        return (_a = window.hilink) === null || _a === void 0 ? void 0 : _a.createRule(rule, "hilinkCb.createRule");
    }
    updateRule(rule, cb) {
        var _a;
        window.hilinkCb.updateRule = (res) => cb(parse(res));
        return (_a = window.hilink) === null || _a === void 0 ? void 0 : _a.updateRule(rule, "hilinkCb.updateRule");
    }
    deleteRules(ruleIds, cb) {
        var _a;
        window.hilinkCb.deleteRules = (res) => cb(parse(res));
        return (_a = window.hilink) === null || _a === void 0 ? void 0 : _a.deleteRules(ruleIds, "hilinkCb.deleteRules");
    }
    deleteSingleRule(ruleId, cb) {
        var _a;
        window.hilinkCb.deleteSingleRule = (res) => cb(parse(res));
        return (_a = window.hilink) === null || _a === void 0 ? void 0 : _a.deleteSingleRule(ruleId, "hilinkCb.deleteSingleRule");
    }
    controlRuleActive(ruleId, active, cb) {
        var _a;
        window.hilinkCb.controlRuleActive = (res) => cb(parse(res));
        return (_a = window.hilink) === null || _a === void 0 ? void 0 : _a.controlRuleActive(ruleId, active, "controlRuleActive");
    }
    getDeviceRuleEvents(cursor, pageSize, startTime, endTime, cb) {
        var _a;
        window.hilinkCb.getDeviceRuleEvents = (res) => cb(parse(res));
        return (_a = window.hilink) === null || _a === void 0 ? void 0 : _a.getDeviceRuleEvents(cursor, pageSize, startTime, endTime, "hilinkCb.getDeviceRuleEvents");
    }
    getAutoRuleSize(cb) {
        var _a;
        window.hilinkCb.getAutoRuleSize = (res) => cb(parse(res));
        return (_a = window.hilink) === null || _a === void 0 ? void 0 : _a.getAutoRuleSize("hilinkCb.getAutoRuleSize");
    }
    gotoVmall(suffix) {
        var _a;
        return (_a = window.hilink) === null || _a === void 0 ? void 0 : _a.gotoVmall(suffix);
    }
    gotoNative(typeString, cb) {
        var _a;
        window.hilinkCb.gotoNative = (res) => cb(parse(res));
        return (_a = window.hilink) === null || _a === void 0 ? void 0 : _a.gotoNative(typeString, "hilinkCb.gotoNative");
    }
    showDelayInfoDialog() {
        var _a;
        return (_a = window.hilink) === null || _a === void 0 ? void 0 : _a.showDelayInfoDialog();
    }
    jumpTo(uri, cb) {
        var _a, _b, _c, _d, _e;
        switch (uri) {
            case "com.huawei.smarthome.addSmartlockActivity":
                window.hilinkCb.jumpToAddSmartlockActivity = (res) => cb(parse(res));
                return (_a = window.hilink) === null || _a === void 0 ? void 0 : _a.jumpTo(uri, "hilinkCb.jumpToAddSmartlockActivity");
            case "com.huawei.smarthome.deviceNetinfoActivity":
                window.hilinkCb.jumpToDeviceNetinfoActivity = (res) => cb(parse(res));
                return (_b = window.hilink) === null || _b === void 0 ? void 0 : _b.jumpTo(uri, "hilinkCb.jumpToDeviceNetinfoActivity");
            case "com.huawei.smarthome.deviceSettingActivity":
                window.hilinkCb.jumpToDeviceSettingActivity = (res) => cb(parse(res));
                return (_c = window.hilink) === null || _c === void 0 ? void 0 : _c.jumpTo(uri, "hilinkCb.jumpToDeviceSettingActivity");
            case "com.huawei.smarthome.deviceinfoactivity":
                window.hilinkCb.jumpToDeviceinfoactivity = (res) => cb(parse(res));
                return (_d = window.hilink) === null || _d === void 0 ? void 0 : _d.jumpTo(uri, "hilinkCb.jumpToDeviceinfoactivity");
            case "com.huawei.smarthome.timerPage":
                window.hilinkCb.jumpToTimerPage = (res) => cb(parse(res));
                return (_e = window.hilink) === null || _e === void 0 ? void 0 : _e.jumpTo(uri, "hilinkCb.jumpToTimerPage");
            default:
                break;
        }
    }
    jumpToOfflineHelpActivity(deviceId, hotline, cb) {
        var _a;
        window.hilinkCb.jumpToOfflineHelpActivity = (res) => cb(parse(res));
        return (_a = window.hilink) === null || _a === void 0 ? void 0 : _a.jumpToOfflineHelpActivity(deviceId, hotline, "hilinkCb.jumpToOfflineHelpActivity");
    }
    jumpToSelfOfflineHelpActivity(deviceId, message, cb) {
        var _a;
        window.hilinkCb.jumpToSelfOfflineHelpActivity = (res) => cb(parse(res));
        return (_a = window.hilink) === null || _a === void 0 ? void 0 : _a.jumpToSelfOfflineHelpActivity(deviceId, message, "hilinkCb.jumpToSelfOfflineHelpActivity");
    }
    startApp(packageName, cb) {
        var _a;
        window.hilinkCb.startApp = (res) => cb(parse(res));
        return (_a = window.hilink) === null || _a === void 0 ? void 0 : _a.startApp(packageName, "hilinkCb.startApp");
    }
    jumpToH5Device(listCount, cb) {
        var _a;
        window.hilinkCb.jumpToH5Device = (res) => cb(parse(res));
        return (_a = window.hilink) === null || _a === void 0 ? void 0 : _a.jumpToH5Device(listCount, "hilinkCb.jumpToH5Device");
    }
    modifyTitleBar(uri, argb, cb) {
        var _a;
        window.hilinkCb.modifyTitleBar = (res) => cb(parse(res));
        return (_a = window.hilink) === null || _a === void 0 ? void 0 : _a.modifyTitleBar(uri, argb, "hilinkCb.modifyTitleBar");
    }
    setTitleEnable(uri, cb) {
        var _a;
        window.hilinkCb.setTitleEnable = (res) => cb(parse(res));
        return (_a = window.hilink) === null || _a === void 0 ? void 0 : _a.setTitleEnable(uri, "hilinkCb.setTitleEnable");
    }
    setTitleVisible(uri, cb) {
        var _a;
        window.hilinkCb.setTitleVisible = (res) => cb(parse(res));
        return (_a = window.hilink) === null || _a === void 0 ? void 0 : _a.setTitleVisible(uri, "hilinkCb.setTitleVisible");
    }
    addMessage(json_body, cb) {
        var _a;
        window.hilinkCb.addMessage = (res) => cb(parse(res));
        return (_a = window.hilink) === null || _a === void 0 ? void 0 : _a.addMessage(json_body, "hilinkCb.addMessage");
    }
    removeMessage(json_body, cb) {
        var _a;
        window.hilinkCb.removeMessage = (res) => cb(parse(res));
        return (_a = window.hilink) === null || _a === void 0 ? void 0 : _a.removeMessage(json_body, "hilinkCb.removeMessage");
    }
    setMessageVisible(uri, cb) {
        var _a;
        window.hilinkCb.setMessageVisible = (res) => cb(parse(res));
        return (_a = window.hilink) === null || _a === void 0 ? void 0 : _a.setMessageVisible(uri, "hilinkCb.setMessageVisible");
    }
    changeTitleStyle(styleValue) {
        var _a;
        return (_a = window.hilink) === null || _a === void 0 ? void 0 : _a.changeTitleStyle(styleValue);
    }
    showTitleBarIcons(json_body, buttonClick, isVisible, cb) {
        var _a;
        window.hilinkCb.showTitleBarIcons = (res) => cb(parse(res));
        return (_a = window.hilink) === null || _a === void 0 ? void 0 : _a.showTitleBarIcons(json_body, buttonClick, isVisible, "hilinkCb.showTitleBarIcons");
    }
    getStatusBarHeight(cb) {
        var _a;
        window.hilinkCb.getStatusBarHeight = (res) => cb(parse(res));
        return (_a = window.hilink) === null || _a === void 0 ? void 0 : _a.getStatusBarHeight("hilinkCb.getStatusBarHeight");
    }
    toast(time, body) {
        var _a;
        return (_a = window.hilink) === null || _a === void 0 ? void 0 : _a.toast(time + "", body);
    }
    getPadLandscape() {
        var _a;
        return (_a = window.hilink) === null || _a === void 0 ? void 0 : _a.getPadLandscape();
    }
    finishDeviceActivity() {
        var _a;
        return (_a = window.hilink) === null || _a === void 0 ? void 0 : _a.finishDeviceActivity();
    }
    printLogDebug(isSaveLog, tag, msg) {
        var _a;
        return (_a = window.hilink) === null || _a === void 0 ? void 0 : _a.printLogDebug(isSaveLog, tag, msg);
    }
    printLog(isSaveLog, tag, msg) {
        var _a;
        return (_a = window.hilink) === null || _a === void 0 ? void 0 : _a.printLog(isSaveLog, tag, msg);
    }
    overrideBackPressed(enable, cb) {
        var _a;
        window.hilinkCb.overrideBackPressed = (res) => cb(parse(res));
        return (_a = window.hilink) === null || _a === void 0 ? void 0 : _a.overrideBackPressed(enable, "hilinkCb.overrideBackPressed");
    }
    overrideSettingClick(enable, cb) {
        var _a;
        window.hilinkCb.overrideSettingClick = (res) => cb(parse(res));
        return (_a = window.hilink) === null || _a === void 0 ? void 0 : _a.overrideSettingClick(enable, "hilinkCb.overrideSettingClick");
    }
    requestThirdPartConfig(json_body, cb) {
        var _a;
        window.hilinkCb.requestThirdPartConfig = (res) => cb(parse(res));
        return (_a = window.hilink) === null || _a === void 0 ? void 0 : _a.requestThirdPartConfig(json_body, "hilinkCb.requestThirdPartConfig");
    }
    setH5Info(key, value, cb) {
        var _a;
        window.hilinkCb.setH5Info = (res) => cb(parse(res));
        return (_a = window.hilink) === null || _a === void 0 ? void 0 : _a.setH5Info(key, value, "hilinkCb.setH5Info");
    }
    setStorageSync(key, value, cb) {
        var _a;
        window.hilinkCb.setStorageSync = (res) => cb(parse(res));
        return (_a = window.hilink) === null || _a === void 0 ? void 0 : _a.setStorageSync(key, value, "hilinkCb.setStorageSync");
    }
    getVersion(cb) {
        var _a;
        window.hilinkCb.getVersion = (res) => cb(parse(res));
        return (_a = window.hilink) === null || _a === void 0 ? void 0 : _a.getVersion("hilinkCb.getVersion");
    }
    refreshWebView() {
        var _a;
        return (_a = window.hilink) === null || _a === void 0 ? void 0 : _a.refreshWebView();
    }
    verifyPassword(cb) {
        var _a;
        window.hilinkCb.verifyPassword = (res) => cb(parse(res));
        return (_a = window.hilink) === null || _a === void 0 ? void 0 : _a.verifyPassword("hilinkCb.verifyPassword");
    }
    getAppVersionCode(cb) {
        var _a;
        window.hilinkCb.getAppVersionCode = (res) => cb(parse(res));
        return (_a = window.hilink) === null || _a === void 0 ? void 0 : _a.getAppVersionCode("hilinkCb.getAppVersionCode");
    }
    getUserRole(cb) {
        var _a;
        window.hilinkCb.getUserRole = (res) => cb(parse(res));
        return (_a = window.hilink) === null || _a === void 0 ? void 0 : _a.getUserRole("hilinkCb.getUserRole");
    }
    reportH5SingleDevBiInfo(biKey, biH5Info) {
        var _a;
        return (_a = window.hilink) === null || _a === void 0 ? void 0 : _a.reportH5SingleDevBiInfo(biKey, biH5Info);
    }
    takePhoto(fileName, cb) {
        var _a;
        window.hilinkCb.takePhoto = (res) => cb(parse(res));
        return (_a = window.hilink) === null || _a === void 0 ? void 0 : _a.takePhoto(fileName, "hilinkCb.takePhoto");
    }
    getAppLanguageSync() {
        var _a;
        return (_a = window.hilink) === null || _a === void 0 ? void 0 : _a.getAppLanguageSync();
    }
    getDarkMode(cb) {
        var _a, _b;
        // IOS
        if (navigator.userAgent.toLocaleLowerCase().includes("like mac os x")) {
            window.hilinkCb.getDarkMode = cb;
            (_a = window.hilink) === null || _a === void 0 ? void 0 : _a.getDarkMode("hilinkCb.getDarkMode");
            return;
        }
        // 安卓 其他
        const mode = (_b = window.hilink) === null || _b === void 0 ? void 0 : _b.getDarkMode();
        cb(mode);
    }
    setGuideDialogEnable(enabled, cb) {
        var _a;
        window.hilinkCb.setGuideDialogEnable = (res) => cb(parse(res));
        return (_a = window.hilink) === null || _a === void 0 ? void 0 : _a.setGuideDialogEnable(enabled, "hilinkCb.setGuideDialogEnable");
    }
    isScreenSpreaded() {
        var _a;
        return (_a = window.hilink) === null || _a === void 0 ? void 0 : _a.isScreenSpreaded();
    }
    createShortCut(deviceId, productId, deviceName, cb = () => "") {
        var _a;
        window.hilinkCb.createShortCut = (res) => cb(parse(res));
        return (_a = window.hilink) === null || _a === void 0 ? void 0 : _a.createShortCut(deviceId, productId, deviceName, "hilinkCb.createShortCut");
    }
    doHttpsRequest(jsonBody, cb) {
        var _a;
        window.hilinkCb.doHttpsRequest = (res) => cb(parse(res));
        return (_a = window.hilink) === null || _a === void 0 ? void 0 : _a.doHttpsRequest(jsonBody, "hilinkCb.doHttpsRequest");
    }
    refuseSharedDevice(cb) {
        var _a;
        window.hilinkCb.refuseSharedDevice = (res) => cb(parse(res));
        return (_a = window.hilink) === null || _a === void 0 ? void 0 : _a.refuseSharedDevice("hilinkCb.refuseSharedDevice");
    }
}
function deviceEventCallback(cb) {
    window.deviceEventCallback = (res) => cb(parse(res));
}
function init() {
    if (!window.deviceEventCallback) {
        window.deviceEventCallback = () => { };
    }
    if (!window.onPause) {
        window.onPause = () => { };
    }
    if (!window.onResume) {
        window.onResume = () => { };
    }
    if (!window.onNetworkChanged) {
        window.onNetworkChanged = () => { };
    }
}
/**
 * 转换设备数据返回JSON结构
 * @param result
 * @returns
 */
function parse(result) {
    // 去除object外多余的 "
    try {
        return JSON.parse(result);
    }
    catch (err) {
        console.warn(err);
        try {
            const _result = result
                .replace(/"{/g, "{")
                .replace(/}"/g, "}")
                .replace(/\\|\n|\r|\t|\f|\t/g, "");
            return JSON.parse(_result);
        }
        catch (e) {
            console.warn(e);
            return { errcode: 996, msg: result };
        }
    }
}
window.onDeviceEventCallback = () => { };
window.hilinkCb = {
    getDevCacheAll() { },
    getDevInfo() { },
    getDevInfoWithProdId() { },
    setDeviceInfo() { },
    setMultipleDeviceInfo() { },
    setDeviceInfoWithProdId() { },
    setLongPressDeviceInfo() { },
    setDeviceServiceLoop() { },
    registerInfraredHubDevice() { },
    regiterInfraredHubDevice() { },
    deleteInfraredHubDevice() { },
    postDeviceExtendData() { },
    postDeviceExtendDataById() { },
    getDeviceExtendData() { },
    getDeviceExtendDataById() { },
    deleteDeviceExtendData() { },
    deleteDeviceExtendDataById() { },
    reportDeviceProfileImpermanency() { },
    deleteDevice() { },
    modifyDeviceName() { },
    modifyDeviceRoomName() { },
    getDeviceInfo() { },
    uploadObjectReq() { },
    downloadObjectReq() { },
    deleteObjectReq() { },
    getUserList() { },
    setUserList() { },
    updateUserList() { },
    getDevStatisticsDataWithQuery() { },
    getDevScalarData() { },
    getDeviceProfile() { },
    getBridgeSubclassRegisteredDevices() { },
    getSubDeviceUrl() { },
    getHilinkConnection() { },
    getDevInfoAll() { },
    getRoomList() { },
    getRules() { },
    getSingleRule() { },
    createRule() { },
    updateRule() { },
    deleteRules() { },
    deleteSingleRule() { },
    controlRuleActive() { },
    getDeviceRuleEvents() { },
    getAutoRuleSize() { },
    gotoNative() { },
    jumpToTimerPage() { },
    jumpToDeviceinfoactivity() { },
    jumpToDeviceNetinfoActivity() { },
    jumpToAddSmartlockActivity() { },
    jumpToDeviceSettingActivity() { },
    jumpToOfflineHelpActivity() { },
    jumpToSelfOfflineHelpActivity() { },
    startApp() { },
    jumpToH5Device() { },
    modifyTitleBar() { },
    setTitleEnable() { },
    setTitleVisible() { },
    addMessage() { },
    removeMessage() { },
    setMessageVisible() { },
    showTitleBarIcons() { },
    getStatusBarHeight() { },
    overrideBackPressed() { },
    overrideSettingClick() { },
    requestThirdPartConfig() { },
    setH5Info() { },
    setStorageSync() { },
    getVersion() { },
    verifyPassword() { },
    getAppVersionCode() { },
    getUserRole() { },
    takePhoto() { },
    getDarkMode() { },
    setGuideDialogEnable() { },
    createShortCut() { },
    doHttpsRequest() { },
    refuseSharedDevice() { },
    getDevHistory() { },
};
var ThemeMode;
(function (ThemeMode) {
    // 1:正常模式 2:dark模式
    ThemeMode[ThemeMode["Default"] = 1] = "Default";
    ThemeMode[ThemeMode["Dark"] = 2] = "Dark";
})(ThemeMode || (exports.ThemeMode = ThemeMode = {}));
/**
 * 将华为世界时间格式转换为正常北京时间格式
 * 20150501T010203Z => 2015-05-01 01:02:03
 * @param t
 */
function t2t(t) {
    const matchArr = t.match(/^(\d{4})(\d{2})(\d{2})T(\d{2})(\d{2})(\d{2})Z$/);
    if (!matchArr)
        return "";
    const [_, y, mm, d, h, m, s] = matchArr;
    const yymm = `${y}-${mm}-${d} ${h}:${m}:${s}`;
    return (0, dayjs_1.default)(yymm).add(8, "hour").format("YYYY-MM-DD HH:mm:ss");
}
/**
 * 将华为时间戳格式转为正常时间戳格式
 * @param t
 * @returns number
 */
function ts2t(t) {
    return Number(t) || 0;
}
/**
 * 将北京正常时间转为华为时间
 * @param t
 * @returns
 */
function t2ht(t) {
    return (0, dayjs_1.default)(t).subtract(8, "hour").format("YYYYMMDDTHHmmss") + "Z";
}
const hilink = new Hilink();
/**
 * desc 获取手机信息，包含系统和屏幕
 * @param option
 */
function getPhoneInfo() {
    let type = "android";
    let version = "10.0.0";
    let isPad = false;
    let isFold = false;
    let isPortrait = hilink.getPadLandscape() !== 0;
    let isDarkMode = false;
    let font;
    let changeScreen = false;
    let deviceType = "";
    try {
        let ua = navigator.userAgent.toLowerCase();
        let reg, matchInfo;
        if (ua.indexOf("like mac os x") > 0) {
            reg = /os [\d._]+/gi;
            type = "ios";
        }
        else if (ua.indexOf("android") > 0) {
            reg = /android [\d._]+/gi;
            type = "android";
        }
        else if (ua.indexOf("harmony") > 0) {
            reg = /harmony [\d._]+/gi;
            type = "harmony";
        }
        reg && (matchInfo = ua.match(reg));
        version = String(matchInfo)
            .replace(/[^0-9|_.]/gi, "")
            .replace(/_/gi, ".");
        let isUaPad = /(?:ipad|playbook)/.test(ua) || (["android", "harmony"].indexOf(type) !== -1 && !/(?:mobile)/.test(ua));
        let getPadLandscape = hilink.getPadLandscape() || 0;
        let isScreenSpreaded = hilink.isScreenSpreaded(); // 折叠屏展开
        isPad = isUaPad || getPadLandscape === 1 || getPadLandscape === 0;
        let browserWidth = document.documentElement.clientWidth;
        if (isPad) {
            if (isPortrait || getPadLandscape === 1) {
                // 10为rem换算单位，编写样式尺寸=（设计稿尺寸/10）rem
                // 平板竖屏设计稿宽度为800
                font = (browserWidth / 800) * 10;
                deviceType = "pad-S";
                changeScreen = true;
            }
            else {
                // 平板横屏设计稿宽度为422.752
                font = (browserWidth / 422.752) * 10;
                deviceType = "phone";
            }
        }
        else {
            if (window.screen.width > 500 || isScreenSpreaded) {
                // 折叠屏设计稿宽度为677
                font = (browserWidth / 677) * 10;
                // isFold = deviceType = "phone-FoldSreen";
                changeScreen = true;
            }
            else {
                //手机设计稿宽度为360
                font = (browserWidth / 360) * 10;
                deviceType = "phone";
            }
        }
        document.documentElement.style.fontSize = font + "px";
        hilink.getDarkMode((res) => {
            if (res === 2) {
                isDarkMode = true;
            }
        });
    }
    catch (err) {
        console.log("通过 navigator.userAgent 获取系统类型和版本报错,使用默认配置android 和 10");
    }
    return { type, version, isPad, isDarkMode, isFold, isPortrait, changeScreen, deviceType };
}
exports.default = hilink;
