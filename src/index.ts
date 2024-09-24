import { IHilink } from "./hilink";

const defaultHilink: IHilink = {
  getDevCacheAll(devId: "0", json_body: string, cb: Function) {
    window.hilinkCb.getDevCacheAll = cb;
    return window.hilink?.getDevCacheAll(devId, json_body, "hilinkCb.getDevCacheAll");
  },
  getDevInfo(devId: "0", sid: string, json_body: string, cb: Function) {
    window.hilinkCb.getDevInfo = cb;
    return window.hilink?.getDevInfo(devId, sid, json_body, "hilinkCb.getDevInfo");
  },
  getDevInfoWithProdId(devId: "0", sid: string, json_body: string, cb: Function) {
    window.hilinkCb.getDevInfoWithProdId = cb;
    return window.hilink?.getDevInfoWithProdId(devId, sid, json_body, "hilinkCb.getDevInfoWithProdId");
  },
  setDeviceInfo(devId: "0", json_body: string, cb: Function) {
    window.hilinkCb.setDeviceInfo = cb;
    return window.hilink?.setDeviceInfo(devId, json_body, "hilinkCb.setDeviceInfo");
  },
  setMultipleDeviceInfo(devId: string, json_body: string, isParallel: string, isWaitAll: string, cb: Function) {
    window.hilinkCb.setMultipleDeviceInfo = cb;
    return window.hilink?.setMultipleDeviceInfo(
      devId,
      json_body,
      isParallel,
      isWaitAll,
      "hilinkCb.setMultipleDeviceInfo"
    );
  },
  setDeviceInfoWithProdId(devId: string, json_body: string, cb: Function) {
    window.hilinkCb.setDeviceInfoWithProdId = cb;
    return window.hilink?.setDeviceInfoWithProdId(devId, json_body, "hilinkCb.setDeviceInfoWithProdId");
  },
  setLongPressDeviceInfo(devId: string, json_body: string, cb: Function, isLongPressInProgress: boolean) {
    window.hilinkCb.setLongPressDeviceInfo = cb;
    return window.hilink?.setLongPressDeviceInfo(
      devId,
      json_body,
      "hilinkCb.setLongPressDeviceInfo",
      isLongPressInProgress
    );
  },

  setDeviceServiceLoop(
    devId: string,
    serivceId: string,
    json_body: string,
    loopFlag: string,
    intervalTime: string,
    cb: Function
  ) {
    window.hilinkCb.setDeviceServiceLoop = cb;
    return window.hilink?.setDeviceServiceLoop(
      devId,
      serivceId,
      json_body,
      loopFlag,
      intervalTime,
      "hilinkCb.setDeviceServiceLoop"
    );
  },
  setDeviceInfoWithoutCallback(devId: "0", json_body: string) {
    return window.hilink?.setDeviceInfoWithoutCallback(devId, json_body);
  },

  getDevHistory(
    devId: "0",
    pageNo: string,
    pageSize: string,
    startTime: string,
    endTime: string,
    sid: string,
    character: string,
    json_body: string
  ) {
    return window.hilink?.getDevHistory(devId, pageNo, pageSize, startTime, endTime, sid, character, json_body);
  },
  deleteDeviceHistory(devId: "0", serviceId: string, cursor: string | null, json_body: string) {
    return window.hilink?.deleteDeviceHistory(devId, serviceId, cursor, json_body);
  },
  registerInfraredHubDevice(json_body: string, cb: Function) {
    window.hilinkCb.registerInfraredHubDevice = cb;
    return window.hilink?.registerInfraredHubDevice(json_body, "hilinkCb.registerInfraredHubDevice");
  },
  regiterInfraredHubDevice(json_body: string, cb: Function) {
    window.hilinkCb.regiterInfraredHubDevice = cb;
    return window.hilink?.regiterInfraredHubDevice(json_body, "hilinkCb.regiterInfraredHubDevice");
  },
  deleteInfraredHubDevice(devId: "0", cb: Function) {
    window.hilinkCb.deleteInfraredHubDevice = cb;
    return window.hilink?.deleteInfraredHubDevice(devId, "hilinkCb.deleteInfraredHubDevice");
  },
  postDeviceExtendData(json_body: string, cb: Function) {
    window.hilinkCb.postDeviceExtendData = cb;
    return window.hilink?.postDeviceExtendData(json_body, "hilinkCb.postDeviceExtendData");
  },
  postDeviceExtendDataById(devId: string, cb: Function) {
    window.hilinkCb.postDeviceExtendDataById = cb;
    return window.hilink?.postDeviceExtendDataById(devId, "hilinkCb.postDeviceExtendDataById");
  },
  getDeviceExtendData(type: string, cb: Function) {
    window.hilinkCb.getDeviceExtendData = cb;
    return window.hilink?.getDeviceExtendData(type, "hilinkCb.getDeviceExtendData");
  },
  getDeviceExtendDataById(json_body: string, cb: Function) {
    window.hilinkCb.getDeviceExtendDataById = cb;
    return window.hilink?.getDeviceExtendDataById(json_body, "hilinkCb.getDeviceExtendDataById");
  },
  deleteDeviceExtendData(type: string, cb: Function) {
    window.hilinkCb.deleteDeviceExtendData = cb;
    return window.hilink?.deleteDeviceExtendData(type, "hilinkCb.deleteDeviceExtendData");
  },
  deleteDeviceExtendDataById(devId: string, type: string, cb: Function) {
    window.hilinkCb.deleteDeviceExtendDataById = cb;
    return window.hilink?.deleteDeviceExtendDataById(devId, type, "hilinkCb.deleteDeviceExtendDataById");
  },
  reportDeviceProfileImpermanency(devId: "0", json_body: string, cb: Function) {
    window.hilinkCb.reportDeviceProfileImpermanency = cb;
    return window.hilink?.reportDeviceProfileImpermanency(devId, json_body, "hilinkCb.reportDeviceProfileImpermanency");
  },
  deleteDevice(isAssociate: string, cb: Function) {
    window.hilinkCb.deleteDevice = cb;
    return window.hilink?.deleteDevice(isAssociate, "hilinkCb.deleteDevice");
  },
  modifyDeviceName(deviceName: string, cb: Function) {
    window.hilinkCb.modifyDeviceName = cb;
    return window.hilink?.modifyDeviceName(deviceName, "hilinkCb.modifyDeviceName");
  },
  modifyDeviceRoomName(chooseRoomString: string, cb: Function) {
    window.hilinkCb.modifyDeviceRoomName = cb;
    return window.hilink?.modifyDeviceRoomName(chooseRoomString, "hilinkCb.modifyDeviceRoomName");
  },
  getDeviceInfo(cb: Function) {
    window.hilinkCb.getDeviceInfo = cb;
    return window.hilink?.getDeviceInfo("hilinkCb.getDeviceInfo");
  },
  uploadObjectReq(file: string, additionInfo: string, cb: Function) {
    window.hilinkCb.uploadObjectReq = cb;
    return window.hilink?.uploadObjectReq(file, additionInfo, "hilinkCb.uploadObjectReq");
  },
  downloadObjectReq(request: string, cb: Function) {
    window.hilinkCb.downloadObjectReq = cb;
    return window.hilink?.downloadObjectReq(request, "hilinkCb.downloadObjectReq");
  },
  deleteObjectReq(request: string, cb: Function) {
    window.hilinkCb.deleteObjectReq = cb;
    return window.hilink?.deleteObjectReq(request, "hilinkCb.deleteObjectReq");
  },
  getUserList(devId: string, cb: Function) {
    window.hilinkCb.getUserList = cb;
    return window.hilink?.getUserList(devId, "hilinkCb.getUserList");
  },
  setUserList(userInfo: string, cb: Function) {
    window.hilinkCb.setUserList = cb;
    return window.hilink?.setUserList(userInfo, "hilinkCb.setUserList");
  },
  updateUserList(userInfo: string, cb: Function) {
    window.hilinkCb.updateUserList = cb;
    return window.hilink?.updateUserList(userInfo, "hilinkCb.updateUserList");
  },
  getDevStatisticsDataWithQuery(devId: string, request: string, cb: Function) {
    window.hilinkCb.getDevStatisticsDataWithQuery = cb;
    return window.hilink?.getDevStatisticsDataWithQuery(devId, request, "hilinkCb.getDevStatisticsDataWithQuery");
  },
  getDevScalarData(devId: string, serviceId: string, characteristicName: string, cb: Function) {
    window.hilinkCb.getDevScalarData = cb;
    return window.hilink?.getDevScalarData(devId, serviceId, characteristicName, "hilinkCb.getDevScalarData");
  },
  getDeviceProfile(cb: Function) {
    window.hilinkCb.getDeviceProfile = cb;
    return window.hilink?.getDeviceProfile("hilinkCb.getDeviceProfile");
  },
  getBridgeSubclassRegisteredDevices(cb: Function) {
    window.hilinkCb.getBridgeSubclassRegisteredDevices = cb;
    return window.hilink?.getBridgeSubclassRegisteredDevices("hilinkCb.getBridgeSubclassRegisteredDevices");
  },
  getSubDeviceUrl(productId: string, cb: Function) {
    window.hilinkCb.getSubDeviceUrl = cb;
    return window.hilink?.getSubDeviceUrl(productId, "hilinkCb.getSubDeviceUrl");
  },
  getHilinkConnection(deviceId: string, cb: Function) {
    window.hilinkCb.getHilinkConnection = cb;
    return window.hilink?.getHilinkConnection(deviceId, "hilinkCb.getHilinkConnection");
  },
  getDevInfoAll(deviceId: string, extendData: string, cb: Function) {
    window.hilinkCb.getDevInfoAll = cb;
    return window.hilink?.getDevInfoAll(deviceId, extendData, "hilinkCb.getDevInfoAll");
  },
  getRoomList(cb: Function) {
    window.hilinkCb.getRoomList = cb;
    return window.hilink?.getRoomList("hilinkCb.getRoomList");
  },
  getRules(condition: string, cb: Function) {
    window.hilinkCb.getRules = cb;
    return window.hilink?.getRules(condition, "hilinkCb.getRules");
  },
  getSingleRule(ruleId: string, cb: Function) {
    window.hilinkCb.getSingleRule = cb;
    return window.hilink?.getSingleRule(ruleId, "hilinkCb.getSingleRule");
  },
  createRule(rule: string, cb: Function) {
    window.hilinkCb.createRule = cb;
    return window.hilink?.createRule(rule, "hilinkCb.createRule");
  },
  updateRule(rule: string, cb: Function) {
    window.hilinkCb.updateRule = cb;
    return window.hilink?.updateRule(rule, "hilinkCb.updateRule");
  },
  deleteRules(ruleIds: string, cb: Function) {
    window.hilinkCb.deleteRules = cb;
    return window.hilink?.deleteRules(ruleIds, "hilinkCb.deleteRules");
  },
  deleteSingleRule(ruleId: string, cb: Function) {
    window.hilinkCb.deleteSingleRule = cb;
    return window.hilink?.deleteSingleRule(ruleId, "hilinkCb.deleteSingleRule");
  },
  controlRuleActive(ruleId: string, active: string, cb: Function) {
    window.hilinkCb.controlRuleActive = cb;
    return window.hilink?.controlRuleActive(ruleId, active, "controlRuleActive");
  },
  getDeviceRuleEvents(cursor: string, pageSize: string, startTime: string, endTime: string, cb: Function) {
    window.hilinkCb.getDeviceRuleEvents = cb;
    return window.hilink?.getDeviceRuleEvents(cursor, pageSize, startTime, endTime, "hilinkCb.getDeviceRuleEvents");
  },
  getAutoRuleSize(cb: Function) {
    window.hilinkCb.getAutoRuleSize = cb;
    return window.hilink?.getAutoRuleSize("hilinkCb.getAutoRuleSize");
  },
  gotoVmall(suffix: string) {
    return window.hilink?.gotoVmall(suffix);
  },
  gotoNative(typeString: string, cb: Function) {
    window.hilinkCb.gotoNative = cb;
    return window.hilink?.gotoNative(typeString, "hilinkCb.gotoNative");
  },
  showDelayInfoDialog() {
    return window.hilink?.showDelayInfoDialog();
  },
  jumpTo(
    uri:
      | "com.huawei.smarthome.timerPage"
      | "com.huawei.smarthome.deviceSettingActivity"
      | "com.huawei.smarthome.addSmartlockActivity"
      | "com.huawei.smarthome.deviceinfoactivity"
      | "com.huawei.smarthome.deviceNetinfoActivity",
    cb: Function
  ) {
    switch (uri) {
      case "com.huawei.smarthome.addSmartlockActivity":
        window.hilinkCb.jumpToAddSmartlockActivity = cb;
        return window.hilink?.jumpTo(uri, "hilinkCb.jumpToAddSmartlockActivity");
      case "com.huawei.smarthome.deviceNetinfoActivity":
        window.hilinkCb.jumpToDeviceNetinfoActivity = cb;
        return window.hilink?.jumpTo(uri, "hilinkCb.jumpToDeviceNetinfoActivity");
      case "com.huawei.smarthome.deviceSettingActivity":
        window.hilinkCb.jumpToDeviceSettingActivity = cb;
        return window.hilink?.jumpTo(uri, "hilinkCb.jumpToDeviceSettingActivity");
      case "com.huawei.smarthome.deviceinfoactivity":
        window.hilinkCb.jumpToDeviceinfoactivity = cb;
        return window.hilink?.jumpTo(uri, "hilinkCb.jumpToDeviceinfoactivity");
      case "com.huawei.smarthome.timerPage":
        window.hilinkCb.jumpToTimerPage = cb;
        return window.hilink?.jumpTo(uri, "hilinkCb.jumpToTimerPage");
      default:
        break;
    }
  },

  jumpToOfflineHelpActivity(deviceId: string, hotline: string, cb: Function) {
    window.hilinkCb.jumpToOfflineHelpActivity = cb;
    return window.hilink?.jumpToOfflineHelpActivity(deviceId, hotline, "hilinkCb.jumpToOfflineHelpActivity");
  },
  jumpToSelfOfflineHelpActivity(deviceId: string, message: string, cb: Function) {
    window.hilinkCb.jumpToSelfOfflineHelpActivity = cb;
    return window.hilink?.jumpToSelfOfflineHelpActivity(deviceId, message, "hilinkCb.jumpToSelfOfflineHelpActivity");
  },
  startApp(packageName: string, cb: Function) {
    window.hilinkCb.startApp = cb;
    return window.hilink?.startApp(packageName, "hilinkCb.startApp");
  },
  jumpToH5Device(listCount: number, cb: Function) {
    window.hilinkCb.jumpToH5Device = cb;
    return window.hilink?.jumpToH5Device(listCount, "hilinkCb.jumpToH5Device");
  },
  modifyTitleBar(uri: boolean, argb: string, cb: Function) {
    window.hilinkCb.modifyTitleBar = cb;
    return window.hilink?.modifyTitleBar(uri, argb, "hilinkCb.modifyTitleBar");
  },
  setTitleEnable(uri: boolean, cb: Function) {
    window.hilinkCb.setTitleEnable = cb;
    return window.hilink?.setTitleEnable(uri, "hilinkCb.setTitleEnable");
  },
  setTitleVisible(uri: boolean, cb: Function) {
    window.hilinkCb.setTitleVisible = cb;
    return window.hilink?.setTitleVisible(uri, "hilinkCb.setTitleVisible");
  },
  addMessage(json_body: string, cb: Function) {
    window.hilinkCb.addMessage = cb;
    return window.hilink?.addMessage(json_body, "hilinkCb.addMessage");
  },
  removeMessage(json_body: string, cb: Function) {
    window.hilinkCb.removeMessage = cb;
    return window.hilink?.removeMessage(json_body, "hilinkCb.removeMessage");
  },
  setMessageVisible(uri: boolean, cb: Function) {
    window.hilinkCb.setMessageVisible = cb;
    return window.hilink?.setMessageVisible(uri, "hilinkCb.setMessageVisible");
  },
  changeTitleStyle(styleValue: number) {
    return window.hilink?.changeTitleStyle(styleValue);
  },
  showTitleBarIcons(json_body: string, buttonClick: string, isVisible: boolean, cb: Function) {
    window.hilinkCb.showTitleBarIcons = cb;
    return window.hilink?.showTitleBarIcons(json_body, buttonClick, isVisible, "hilinkCb.showTitleBarIcons");
  },
  getStatusBarHeight(cb: Function) {
    window.hilinkCb.getStatusBarHeight = cb;
    return window.hilink?.getStatusBarHeight("hilinkCb.getStatusBarHeight");
  },
  toast(time: string, body: string) {
    return window.hilink?.toast(time, body);
  },
  getPadLandscape() {
    return window.hilink?.getPadLandscape();
  },
  finishDeviceActivity() {
    return window.hilink?.finishDeviceActivity();
  },
  printLogDebug(isSaveLog: boolean, tag: string, msg: string) {
    return window.hilink?.printLogDebug(isSaveLog, tag, msg);
  },
  printLog(isSaveLog: boolean, tag: string, msg: string) {
    return window.hilink?.printLog(isSaveLog, tag, msg);
  },
  overrideBackPressed(enable: boolean, cb: Function) {
    window.hilinkCb.overrideBackPressed = cb;
    return window.hilink?.overrideBackPressed(enable, "hilinkCb.overrideBackPressed");
  },
  overrideSettingClick(enable: boolean, cb: Function) {
    window.hilinkCb.overrideSettingClick = cb;
    return window.hilink?.overrideSettingClick(enable, "hilinkCb.overrideSettingClick");
  },
  requestThirdPartConfig(json_body: string, cb: Function) {
    window.hilinkCb.requestThirdPartConfig = cb;
    return window.hilink?.requestThirdPartConfig(json_body, "hilinkCb.requestThirdPartConfig");
  },
  setH5Info(key: string, value: string, cb: Function) {
    window.hilinkCb.setH5Info = cb;
    return window.hilink?.setH5Info(key, value, "hilinkCb.setH5Info");
  },
  setStorageSync(key: string, value: string, cb: Function) {
    window.hilinkCb.setStorageSync = cb;
    return window.hilink?.setStorageSync(key, value, "hilinkCb.setStorageSync");
  },
  getVersion(cb: Function) {
    window.hilinkCb.getVersion = cb;
    return window.hilink?.getVersion("hilinkCb.getVersion");
  },
  refreshWebView() {
    return window.hilink?.refreshWebView();
  },
  verifyPassword(cb: Function) {
    window.hilinkCb.verifyPassword = cb;
    return window.hilink?.verifyPassword("hilinkCb.verifyPassword");
  },
  getAppVersionCode(cb: Function) {
    window.hilinkCb.getAppVersionCode = cb;
    return window.hilink?.getAppVersionCode("hilinkCb.getAppVersionCode");
  },
  getUserRole(cb: Function) {
    window.hilinkCb.getUserRole = cb;
    return window.hilink?.getUserRole("hilinkCb.getUserRole");
  },
  reportH5SingleDevBiInfo(biKey: string, biH5Info: string) {
    return window.hilink?.reportH5SingleDevBiInfo(biKey, biH5Info);
  },
  takePhoto(fileName: string, cb: Function) {
    window.hilinkCb.takePhoto = cb;
    return window.hilink?.takePhoto(fileName, "hilinkCb.takePhoto");
  },
  getAppLanguageSync() {
    return window.hilink?.getAppLanguageSync();
  },
  getDarkMode(cb: Function) {
    window.hilinkCb.getDarkMode = cb;
    return window.hilink?.getDarkMode("hilinkCb.getDarkMode");
  },
  setGuideDialogEnable(enabled: boolean, cb: Function) {
    window.hilinkCb.setGuideDialogEnable = cb;
    return window.hilink?.setGuideDialogEnable(enabled, "hilinkCb.setGuideDialogEnable");
  },
  isScreenSpreaded() {
    return window.hilink?.isScreenSpreaded();
  },
  createShortCut(deviceId: string, productId: string, deviceName: string, cb: Function = () => "") {
    window.hilinkCb.createShortCut = cb;
    return window.hilink?.createShortCut(deviceId, productId, deviceName, "hilinkCb.createShortCut");
  },
  doHttpsRequest(jsonBody: string, cb: Function) {
    window.hilinkCb.doHttpsRequest = cb;
    return window.hilink?.doHttpsRequest(jsonBody, "hilinkCb.doHttpsRequest");
  },
};

export function deviceEventCallback(cb: Function) {
  window.onDeviceEventCallback = () => cb();
  window.deviceEventCallback?.("onDeviceEventCallback");
}

export function init() {
  window.onPause = () => {};
  window.onResume = () => {};
  window.onNetworkChanged = () => {};
}

window.onDeviceEventCallback = () => {};
window.deviceEventCallback?.("onDeviceEventCallback");

window.hilinkCb = {
  getDevCacheAll() {},
  getDevInfo() {},
  getDevInfoWithProdId() {},
  setDeviceInfo() {},
  setMultipleDeviceInfo() {},
  setDeviceInfoWithProdId() {},
  setLongPressDeviceInfo() {},
  setDeviceServiceLoop() {},
  registerInfraredHubDevice() {},
  regiterInfraredHubDevice() {},
  deleteInfraredHubDevice() {},
  postDeviceExtendData() {},
  postDeviceExtendDataById() {},
  getDeviceExtendData() {},
  getDeviceExtendDataById() {},
  deleteDeviceExtendData() {},
  deleteDeviceExtendDataById() {},
  reportDeviceProfileImpermanency() {},
  deleteDevice() {},
  modifyDeviceName() {},
  modifyDeviceRoomName() {},
  getDeviceInfo() {},
  uploadObjectReq() {},
  downloadObjectReq() {},
  deleteObjectReq() {},
  getUserList() {},
  setUserList() {},
  updateUserList() {},
  getDevStatisticsDataWithQuery() {},
  getDevScalarData() {},
  getDeviceProfile() {},
  getBridgeSubclassRegisteredDevices() {},
  getSubDeviceUrl() {},
  getHilinkConnection() {},
  getDevInfoAll() {},
  getRoomList() {},
  getRules() {},
  getSingleRule() {},
  createRule() {},
  updateRule() {},
  deleteRules() {},
  deleteSingleRule() {},
  controlRuleActive() {},
  getDeviceRuleEvents() {},
  getAutoRuleSize() {},
  gotoNative() {},
  jumpToTimerPage() {},
  jumpToDeviceinfoactivity() {},
  jumpToDeviceNetinfoActivity() {},
  jumpToAddSmartlockActivity() {},
  jumpToDeviceSettingActivity() {},
  jumpToOfflineHelpActivity() {},
  jumpToSelfOfflineHelpActivity() {},
  startApp() {},
  jumpToH5Device() {},
  modifyTitleBar() {},
  setTitleEnable() {},
  setTitleVisible() {},
  addMessage() {},
  removeMessage() {},
  setMessageVisible() {},
  showTitleBarIcons() {},
  getStatusBarHeight() {},

  overrideBackPressed() {},
  overrideSettingClick() {},
  requestThirdPartConfig() {},
  setH5Info() {},
  setStorageSync() {},
  getVersion() {},
  verifyPassword() {},
  getAppVersionCode() {},
  getUserRole() {},
  takePhoto() {},
  getDarkMode() {},
  setGuideDialogEnable() {},
  createShortCut() {},
  doHttpsRequest() {},
};

export default defaultHilink;
