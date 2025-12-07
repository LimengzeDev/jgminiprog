var e, t, o, r = require("../../@babel/runtime/helpers/typeof");

module.exports = (e = {}, o = function(t, o) {
    if (!e[t]) return require(o);
    if (!e[t].status) {
        var a = e[t].m;
        a._exports = a._tempexports;
        var n = Object.getOwnPropertyDescriptor(a, "exports");
        n && n.configurable && Object.defineProperty(a, "exports", {
            set: function(e) {
                "object" === r(e) && e !== a._exports && (a._exports.__proto__ = e.__proto__, Object.keys(e).forEach(function(t) {
                    a._exports[t] = e[t];
                })), a._tempexports = e;
            },
            get: function() {
                return a._tempexports;
            }
        }), e[t].status = 1, e[t].func(e[t].req, a, a.exports);
    }
    return e[t].m.exports;
}, (t = function(t, o, r) {
    e[t] = {
        status: 0,
        func: o,
        req: r,
        m: {
            exports: {},
            _tempexports: {}
        }
    };
})(1620617438741, function(e, t, o) {
    o.__esModule || Object.defineProperty(o, "__esModule", {
        value: !0
    });
    var r = e("./promise");
    Object.defineProperty(o, "promisify", {
        enumerable: !0,
        configurable: !0,
        get: function() {
            return r.promisify;
        }
    }), Object.defineProperty(o, "promisifyAll", {
        enumerable: !0,
        configurable: !0,
        get: function() {
            return r.promisifyAll;
        }
    });
}, function(e) {
    return o({
        "./promise": 1620617438742
    }[e], e);
}), t(1620617438742, function(e, t, o) {
    var a = e("./method").asyncMethods;
    function n(e) {
        if (!e || "object" !== r(e)) return !1;
        for (var t = 0, o = [ "success", "fail", "complete" ]; t < o.length; t++) if ("function" == typeof e[o[t]]) return !0;
        return !1;
    }
    function i(e) {
        return "function" != typeof e ? fn : function() {
            var t = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : {};
            return new Promise(function(o, r) {
                e(Object.assign(t, {
                    success: o,
                    fail: r
                }));
            });
        };
    }
    o.__esModule || Object.defineProperty(o, "__esModule", {
        value: !0
    }), o.promisifyAll = function() {
        var e = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : {}, t = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : {};
        Object.keys(e).forEach(function(o) {
            var r = e[o];
            "function" == typeof r && a.indexOf(o) >= 0 ? t[o] = function(e) {
                if (!n(e)) return i(r)(e);
                r(e);
            } : t[o] = r;
        });
    }, o.__esModule || Object.defineProperty(o, "__esModule", {
        value: !0
    }), o.promisify = i;
}, function(e) {
    return o({
        "./method": 1620617438743
    }[e], e);
}), t(1620617438743, function(e, t, o) {
    o.__esModule || Object.defineProperty(o, "__esModule", {
        value: !0
    }), o.asyncMethods = [ "canvasGetImageData", "canvasPutImageData", "canvasToTempFilePath", "setEnableDebug", "startAccelerometer", "stopAccelerometer", "getBatteryInfo", "getClipboardData", "setClipboardData", "startCompass", "stopCompass", "addPhoneContact", "startGyroscope", "stopGyroscope", "startBeaconDiscovery", "stopBeaconDiscovery", "getBeacons", "startLocalServiceDiscovery", "stopLocalServiceDiscovery", "startDeviceMotionListening", "stopDeviceMotionListening", "getNetworkType", "makePhoneCall", "scanCode", "getSystemInfo", "vibrateShort", "vibrateLong", "getExtConfig", "chooseLocation", "getLocation", "openLocation", "chooseMessageFile", "loadFontFace", "chooseImage", "previewImage", "getImageInfo", "saveImageToPhotosAlbum", "compressImage", "chooseVideo", "saveVideoToPhotosAlbum", "downloadFile", "request", "connectSocket", "closeSocket", "sendSocketMessage", "uploadFile", "login", "checkSession", "chooseAddress", "authorize", "addCard", "openCard", "chooseInvoice", "chooseInvoiceTitle", "getUserInfo", "requestPayment", "getWeRunData", "showModal", "showToast", "hideToast", "showLoading", "hideLoading", "showActionSheet", "pageScrollTo", "startPullDownRefresh", "stopPullDownRefresh", "setBackgroundColor", "setBackgroundTextStyle", "setTabBarBadge", "removeTabBarBadge", "showTabBarRedDot", "hideTabBarRedDot", "showTabBar", "hideTabBar", "setTabBarStyle", "setTabBarItem", "setTopBarText", "saveFile", "openDocument", "getSavedFileList", "getSavedFileInfo", "removeSavedFile", "getFileInfo", "getStorage", "setStorage", "removeStorage", "clearStorage", "getStorageInfo", "closeBLEConnection", "closeBluetoothAdapter", "createBLEConnection", "getBLEDeviceCharacteristics", "getBLEDeviceServices", "getBluetoothAdapterState", "getBluetoothDevices", "getConnectedBluetoothDevices", "notifyBLECharacteristicValueChange", "openBluetoothAdapter", "readBLECharacteristicValue", "startBluetoothDevicesDiscovery", "stopBluetoothDevicesDiscovery", "writeBLECharacteristicValue", "getHCEState", "sendHCEMessage", "startHCE", "stopHCE", "getScreenBrightness", "setKeepScreenOn", "setScreenBrightness", "connectWifi", "getConnectedWifi", "getWifiList", "setWifiList", "startWifi", "stopWifi", "getBackgroundAudioPlayerState", "playBackgroundAudio", "pauseBackgroundAudio", "seekBackgroundAudio", "stopBackgroundAudio", "getAvailableAudioSources", "startRecord", "stopRecord", "setInnerAudioOption", "playVoice", "pauseVoice", "stopVoice", "getSetting", "openSetting", "getShareInfo", "hideShareMenu", "showShareMenu", "updateShareMenu", "checkIsSoterEnrolledInDevice", "checkIsSupportSoterAuthentication", "startSoterAuthentication", "navigateBackMiniProgram", "navigateToMiniProgram", "setNavigationBarTitle", "showNavigationBarLoading", "hideNavigationBarLoading", "setNavigationBarColor", "redirectTo", "reLaunch", "navigateTo", "switchTab", "navigateBack" ];
}, function(e) {
    return o({}[e], e);
}), o(1620617438741));