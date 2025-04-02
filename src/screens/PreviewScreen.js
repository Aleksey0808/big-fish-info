import React, { useEffect, useState } from 'react';
import {
  Text,
  StyleSheet,
  StatusBar, 
  View,
  Platform,
  KeyboardAvoidingView,
  ImageBackground,
  Image,
} from 'react-native';
import * as Updates from "expo-updates";
import axios from 'axios';
import {WebView} from 'react-native-webview';
import appsFlyer from "react-native-appsflyer";
import {OneSignal} from "react-native-onesignal";
import * as ScreenOrientation from "expo-screen-orientation";
import AsyncStorage from '@react-native-async-storage/async-storage';
import { PlayInstallReferrer } from 'react-native-play-install-referrer';
import { SafeAreaView } from 'react-native-safe-area-context';
import { useFont } from '../context/FontContext';

const PreviewScreen = ({ navigation }) => {
  const fonts = useFont();

    const navigateToWelcome = () => {
      navigation.replace('Welcome');
    };

  const [urlStatus, setUrlStatus] = useState(false);
  const [urlString, setUrlString] = useState("");

  async function updatestart() {
    const res = await Updates.checkForUpdateAsync();
    if (res.isAvailable) {
      await Updates.fetchUpdateAsync();
      await Updates.reloadAsync();
    }
  }

  const getAppsUID = () => {
    return new Promise((resolve, reject) => {
        appsFlyer.getAppsFlyerUID((err, appsUID) => {
            if (err) {
                reject(err);
            } else {
                resolve(appsUID);
            }
        });
    });
  };

  const checkAsyncStorage = async () => {
    try {
        const checkAnswer = await AsyncStorage.getItem('answer');
        if (checkAnswer) {
            setUrlString(checkAnswer);
            setUrlStatus(true);
        } else {
          checkDeepLink();
        }
    } catch (error) {
        checkDeepLink();
    }
}

const checkStatus = async (param) => {
    try {
        const response = await axios.get(param);
        setUrlString(param);
        setUrlStatus(true);
        await AsyncStorage.setItem('answer', param);
        console.log('URL status:', response.status);
    } catch (error) {
      console.log('catch', error.response)
        await AsyncStorage.removeItem('answer');
        if (error.response) {
            console.log('URL status:', error.response.status);
        }
        navigateToWelcome();
        return;
    }
};

const withTimeout = (promise, timeout = 8000) => {
  return new Promise((resolve, reject) => {
    const timer = setTimeout(() => {
      reject(new Error('Timeout: Operation did not complete in time.'));
    }, timeout);

    promise
      .then((result) => {
        clearTimeout(timer);
        resolve(result);
      })
      .catch((err) => {
        clearTimeout(timer);
        reject(err);
      });
  });
};

const awaitConversionData = async () => {
  return withTimeout(
    new Promise((resolve, reject) => {
      appsFlyer.onInstallConversionData(
        (conversion_data) => {
          resolve(conversion_data?.data || {appsFlyerData: 'No data'});
        },
        (error) => {
          reject(error || new Error('AppsFlyer conversion data error.'));
        }
      );
    }),
    8000
  ).catch((err) => {
    console.warn("Conversion data failed:", err.message);
    return {appsFlyerData: 'No data'};
  });
};

const assetaceReferrer = () => {
  return withTimeout(
    new Promise((resolve, reject) => {
      PlayInstallReferrer.getInstallReferrerInfo((installReferrerInfo, error) => {
        if (!error && installReferrerInfo) {
          resolve(installReferrerInfo);
        } else {
          reject(new Error("Install referrer info error."));
        }
      });
    }),
    8000
  ).catch((err) => {
    console.warn("Referrer info failed:", err.message);
    return {installReferrerInfo: 'No data'};
  });
};

async function fetchData(data) {
  try {
    const appHead = {
      "Content-Type": "application/json",
      Accept: "application/json",
    };
    const techLink = 'https://gitfitzz.top/bigfishbonanza-tech';
   
  const result = await axios.post(techLink, data, {
    headers: appHead,
  });
    return result.data.status;
  } catch (error) {
    console.log("Error during fetchData:", error);
  }
};

const checkDeepLink = async () => {
  const appuid = await getAppsUID();
  let storedExternalId = await AsyncStorage.getItem('external_id');
  let appsFlyerData = await awaitConversionData();
  let sourceData = {
    app_id: "",
    appsflyer_id: `${appuid}`,
    package_id: "com.big.fish.bonasfdfvvnza.sfgsdmre",
    dev_key: "sVAY9B5WwZrCkpMCEozbyB",
    onesignal_app_id: "9d5123c2-797d-49a4-bb0e-b1d6844ade90",
    onesignal_external_id: `${storedExternalId}`,
    app_name: "bigfishbonanza"
  };

  const fullData = { ...sourceData, ...appsFlyerData };

  if (Platform.OS === 'ios') {
    fullData.platform = 'ios';
    fullData.app_id = "id6743475744";
    fullData.package_id = "com.big.fish.bonasfdfvvnza.sfgsdmre";
    fullData.dev_key = 'sVAY9B5WwZrCkpMCEozbyB';
    fullData.onesignal_app_id = "9d5123c2-797d-49a4-bb0e-b1d6844ade90";
    let deepLinkData = {};
    appsFlyer.onDeepLink((res) => {
      deepLinkData.deepLinkStatus = res.deepLinkStatus;
      deepLinkData.deepLinkStatusFull = res.status;
      deepLinkData = { ...deepLinkData, ...res.data };
    });
    const iosData = { ...fullData, ...deepLinkData };
    const result = await fetchData(iosData);
    checkStatus(result);
  } else if (Platform.OS === 'android') {
    fullData.platform = 'android';
    fullData.package_id = "com.big.fish.bonasfdfvvnza.sfgsdmre";
    fullData.dev_key = 'sVAY9B5WwZrCkpMCEozbyB';
    fullData.onesignal_app_id = "9d5123c2-797d-49a4-bb0e-b1d6844ade90";
    const assetaceIInfo = await assetaceReferrer();
    const androidData = { ...fullData, ...assetaceIInfo };
    const result = await fetchData(androidData);
    checkStatus(result);
  } else {
    console.log('Platform not recognized');
    return;
  }
}

const initializeExternalId = async () => {
  try {
  let storedExternalId = await AsyncStorage.getItem('external_id');
  if (!storedExternalId) {
      storedExternalId = Date.now().toString();
      OneSignal.login(storedExternalId);
      await AsyncStorage.setItem('external_id', storedExternalId);
  } 
  } catch (error) {
    console.error('Error generating or retrieving external_id:', error);
  }
};

const initParams = () => {
  const options = {
    isDebug: false,
    devKey: "sVAY9B5WwZrCkpMCEozbyB",
    onInstallConversionDataListener: true,
    onDeepLinkListener: true,
    timeToWaitForATTUserAuthorization: 10,
    appId: "",
  };
  if (Platform.OS === 'ios') {
    options.devKey = 'sVAY9B5WwZrCkpMCEozbyB';
    options.appId = '6743475744';
  } else if (Platform.OS === 'android') {
    options.devKey = 'sVAY9B5WwZrCkpMCEozbyB';
  } 
  return options
}

    useEffect(() => {
      const updateOptions = initParams();
      updatestart();
      ScreenOrientation.lockAsync(ScreenOrientation.OrientationLock.DEFAULT);
      OneSignal.initialize("9d5123c2-797d-49a4-bb0e-b1d6844ade90");
      OneSignal.Notifications.requestPermission(true);
      initializeExternalId();
      checkAsyncStorage();
      appsFlyer.initSdk(updateOptions);
    }, [])

    return (
      <SafeAreaView style={styles.safeContainer}>
        <KeyboardAvoidingView
          style={styles.keyboardContainer}
          behavior={'padding'}
          keyboardVerticalOffset={0} 
        >
          <StatusBar
            hidden={true}
            backgroundColor="#000"
            barStyle="light-content"
          />
            {urlStatus ? (
              <WebView
                source={{ uri: urlString }}
                style={styles.webView}
              />
            ) : (
              <ImageBackground
                source={require('../../assets/loading.png')}
                  style={styles.backgroundImg}
                >
                <Text style={[styles.text, { fontFamily: fonts.bold }]}>loading...</Text> 
              </ImageBackground>
            )}
        </KeyboardAvoidingView>
      </SafeAreaView>
    );
  };
  
  export default PreviewScreen;
  
  const styles = StyleSheet.create({
    safeContainer: {
      flex: 1,
      backgroundColor: '#000',
    },
    keyboardContainer: {
      flex: 1,
    },
    webView: {
      flex: 1,
    },
    backgroundImg: {
      flex: 1,
      justifyContent: 'flex-end',
      alignItems: 'center',
    },
    text: {
      fontSize: 36,
      color: "#fff",
      fontWeight: 900,
      marginBottom: 80,
    },
    img: {
      height: 120, 
      width: 120,
      borderRadius: 60,
      borderWidth: 3, 
      borderColor: '#FFFFFF',
      marginTop: 60,
    },
  });
