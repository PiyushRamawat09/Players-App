import React, { Component } from "react";
import {
  Text,
  Linking,
  BackHandler,
  SafeAreaView,
  Platform,
  StatusBar,
  KeyboardAvoidingView,
  Alert,
  View,
  StyleSheet,
  Keyboard,
  Dimensions,
  ImageBackground,
  TouchableOpacity,
  Image,
  Modal,
  FlatList,
  ScrollView,
  RadioButton,
  Button,
  TextInput,
} from "react-native";
import {
  config,
  msgProvider,
  localStorage,
  apifuntion,
  msgText,
  msgTitle,
  consolepro,
  Lang_chg,
  Font,
  Colors,
  mobileH,
  mobileW,
  localimag,
  notification,
} from "../Provider/utilslib/Utils";
import { KeyboardAwareScrollView } from "react-native-keyboard-aware-scroll-view";
import Share from "react-native-share";
import LinearGradient from "react-native-linear-gradient";

class T_Settings extends Component {
  _didFocusSubscription;
  _willBlurSubscription;

  constructor(props) {
    super(props);
    this.state = {
      user_id: 0,
      logoutModal: false,
      rateappurl: "",
      sharemsg: "",
      type: this.props.route.params.type,
    };
  }

  componentDidMount() {
    consolepro.consolelog("I am on settings page");
    this.getUserId();
    if (config.app_status == 1) {
      this.getContent();
    }
  }
  //-------------- function for get content arr--------------//
  getContent = async () => {
    let url =
      config.baseURL + "get_all_content.php?user_id=0" + "&user_type=" + 2;
    consolepro.consolelog("url", url);
    apifuntion
      .getApi(url, 1)
      .then((obj) => {
        consolepro.consolelog(obj);
        if (obj.success == "true") {
          consolepro.consolelog("content_obj", obj);
          var data = obj.content_arr;
          if (data != "NA") {
            content_arr = obj.content_arr;
            consolepro.consolelog("global content arr", content_arr);

            var rateappurl = "";

            if (config.device_type == "ios") {
              rateappurl = obj.content_arr[5].content[0];
            }
            if (config.device_type == "android") {
              rateappurl = obj.content_arr[4].content[0];
            }
            consolepro.consolelog("sharemsg", obj.content_arr[5].content[0]);
            this.setState({ sharemsg: obj.content_arr[6].content[0] });
            consolepro.consolelog("rateapp", rateappurl);
            this.setState({ rateappurl: rateappurl });
          }
        } else {
          msgProvider.alert(
            msgTitle.information[config.language],
            obj.msg[config.language],
            false
          );
          return false;
        }
      })
      .catch((error) => {
        consolepro.consolelog("-------- error ------- " + error);
        msgProvider.alert(
          msgTitle.internet[config.language],
          msgText.networkconnection[config.language],
          false
        );
      });
  };

  //-------------------------get user details-------------------
  getUserId = async () => {
    let result = await localStorage.getItemObject("user_arr");
    consolepro.consolelog("result", result);
    if (result != null) {
      let user_id_get = 0;
      if (result != null) {
        user_id_get = result.user_id;
      }
      this.setState({
        user_id: user_id_get,
      });
    }
  };
  //--------for logout ---------//
  logoutbtn = () => {
    Alert.alert(
      Lang_chg.Logout_txt[config.language],
      Lang_chg.are_you_logout[config.language],
      [
        {
          text: Lang_chg.no_txt[config.language],
          onPress: () => {
            consolepro.consolelog("nothing");
          },
        },
        {
          text: Lang_chg.yes_txt[config.language],
          onPress: () => config.AppLogout(this.props.navigation),
        },
      ],
      { cancelable: false }
    );
  };
  //--------rate us ------------------==
  rate_app = () => {
    consolepro.consolelog("I am in rate app ");
    consolepro.consolelog("this.state.rateappurl)", this.state.rateappurl);

    Linking.openURL(this.state.rateappurl).catch((err) =>
      alert("Please check for the Google Play Store")
    );
  };

  //------------------function for share app message-------------------
  shareappbtn = () => {
    console.log(this.state.sharemsg);

    let shareOptions = {
      message: this.state.sharemsg,
      failOnCancel: false,
    };
    Share.open(shareOptions);
  };

  render() {
    return (
      <View style={styles.container}>
        <SafeAreaView style={{}}>
          <StatusBar
            hidden={false}
            // backgroundColor={Colors.back_color}
            translucent={false}
            barStyle="dark-content"
            networkActivityIndicatorVisible={true}
          />
          {/* Header start */}
          <View
            style={{
              width: (mobileW * 90) / 100,
              alignSelf: "center",
              flexDirection: "row",
              marginTop: (mobileW * 2) / 100,
            }}
          >
            <TouchableOpacity
              onPress={() => {
                this.props.navigation.goBack();
              }}
              style={{ width: (mobileW * 10) / 100, alignSelf: "center" }}
            >
              <Image
                source={localimag.BackArrow}
                resizeMode="cover"
                style={{
                  width: (mobileW * 4.5) / 100,
                  height: (mobileW * 4.5) / 100,
                }}
              ></Image>
            </TouchableOpacity>

            <View style={{ width: (mobileW * 70) / 100, alignSelf: "center" }}>
              <Text
                style={{
                  fontSize: (mobileW * 4.5) / 100,
                  fontFamily: Font.FontBold,
                  color: Colors.black_color,
                  marginTop: (mobileH * 0.5) / 100,
                  textAlign: "center",
                }}
              >
                {Lang_chg.settings[config.language]}
              </Text>
            </View>
            <View
              style={{ width: (mobileW * 10) / 100, alignSelf: "center" }}
            ></View>
          </View>
          {/* Header end*/}
          <View style={{ width: (mobileW * 90) / 100, alignSelf: "center" }}>
            {/* <ScrollView 
                    style={{backgroundColor: '#fff' }} 
                           contentContainerStyle={{ flexGrow: 1,paddingBottom:mobileH*70/100 }} 
                           keyboardDismissMode='interactive' 
                           keyboardShouldPersistTaps='always' 
                           showsVerticalScrollIndicator={false}>  */}
            {/* -----------subcription history----------- */}
            <TouchableOpacity
              onPress={() =>
                this.props.navigation.navigate("SubscriptionHistory")
              }
              style={{
                width: (mobileW * 90) / 100,
                alignSelf: "center",
                paddingVertical: (mobileW * 2) / 100,
                flexDirection: "row",
                marginTop: (mobileW * 8) / 100,
              }}
            >
              <View
                style={{
                  width: (mobileW * 58) / 100,
                  //alignSelf:'center',
                  paddingTop: (mobileW * 2) / 100,
                  paddingBottom: (mobileW * 2) / 100,
                }}
              >
                <Text style={styles.text}>
                  {Lang_chg.SubscriptionHistory[config.language]}
                </Text>
              </View>
              <View
                style={{
                  width: (mobileW * 30) / 100,
                  paddingTop: (mobileW * 2) / 100,
                  paddingBottom: (mobileW * 2) / 100,
                  flexDirection: "row",
                  justifyContent: "flex-end",
                }}
              >
                <Image
                  style={styles.image}
                  source={localimag.leftArrow}
                ></Image>
              </View>
            </TouchableOpacity>
            {/* line */}
            <View style={styles.line}></View>
            {/* -----------payment history----------- */}
            <TouchableOpacity
              onPress={() => this.props.navigation.navigate("T_PaymentHistory")}
              style={{
                width: (mobileW * 90) / 100,
                alignSelf: "center",
                paddingVertical: (mobileW * 2) / 100,
                flexDirection: "row",
              }}
            >
              <View
                style={{
                  width: (mobileW * 58) / 100,
                  //alignSelf:'center',
                  paddingTop: (mobileW * 2) / 100,
                  paddingBottom: (mobileW * 2) / 100,
                }}
              >
                <Text style={styles.text}>
                  {Lang_chg.PaymentHistory[config.language]}
                </Text>
              </View>
              <View
                style={{
                  width: (mobileW * 30) / 100,
                  paddingTop: (mobileW * 2) / 100,
                  paddingBottom: (mobileW * 2) / 100,
                  flexDirection: "row",
                  justifyContent: "flex-end",
                }}
              >
                <Image
                  style={styles.image}
                  source={localimag.leftArrow}
                ></Image>
              </View>
            </TouchableOpacity>
            {/* line */}
            <View style={styles.line}></View>
            {/* change Password */}
            <TouchableOpacity
              onPress={() => this.props.navigation.navigate("Changepassword")}
              style={{
                width: (mobileW * 90) / 100,
                alignSelf: "center",
                paddingVertical: (mobileW * 2) / 100,
                flexDirection: "row",
              }}
            >
              <View
                style={{
                  width: (mobileW * 58) / 100,
                  //alignSelf:'center',
                  paddingTop: (mobileW * 2) / 100,
                  paddingBottom: (mobileW * 2) / 100,
                }}
              >
                <Text style={styles.text}>
                  {Lang_chg.changepassword_txt[config.language]}
                </Text>
              </View>
              <View
                style={{
                  width: (mobileW * 30) / 100,
                  paddingTop: (mobileW * 2) / 100,
                  paddingBottom: (mobileW * 2) / 100,
                  flexDirection: "row",
                  justifyContent: "flex-end",
                }}
              >
                <Image
                  style={styles.image}
                  source={localimag.leftArrow}
                ></Image>
              </View>
            </TouchableOpacity>
            {/* line */}
            <View style={styles.line}></View>
            {/* contact us */}
            <TouchableOpacity
              onPress={() => this.props.navigation.navigate("Contactus")}
              style={{
                width: (mobileW * 90) / 100,
                alignSelf: "center",
                paddingVertical: (mobileW * 2) / 100,
                flexDirection: "row",
              }}
            >
              <View
                style={{
                  width: (mobileW * 58) / 100,
                  //alignSelf:'center',
                  paddingTop: (mobileW * 2) / 100,
                  paddingBottom: (mobileW * 2) / 100,
                }}
              >
                <Text style={styles.text}>
                  {Lang_chg.Contactus[config.language]}
                </Text>
              </View>
              <View
                style={{
                  width: (mobileW * 30) / 100,
                  paddingTop: (mobileW * 2) / 100,
                  paddingBottom: (mobileW * 2) / 100,
                  flexDirection: "row",
                  justifyContent: "flex-end",
                }}
              >
                <Image
                  style={styles.image}
                  source={localimag.leftArrow}
                ></Image>
              </View>
            </TouchableOpacity>
            {/* line */}
            <View style={styles.line}></View>
            {/* about us */}
            <TouchableOpacity
              onPress={() =>
                this.props.navigation.navigate("Contentpage", {
                  pagename: Lang_chg.about_us_txt[config.language],
                  contentpage: 0,
                  type: this.state.type,
                })
              }
              style={{
                width: (mobileW * 90) / 100,
                alignSelf: "center",
                paddingVertical: (mobileW * 2) / 100,
                flexDirection: "row",
              }}
            >
              <View
                style={{
                  width: (mobileW * 58) / 100,
                  //alignSelf:'center',
                  paddingTop: (mobileW * 2) / 100,
                  paddingBottom: (mobileW * 2) / 100,
                }}
              >
                <Text style={styles.text}>
                  {Lang_chg.about_us_txt[config.language]}
                </Text>
              </View>
              <View
                style={{
                  width: (mobileW * 30) / 100,
                  paddingTop: (mobileW * 2) / 100,
                  paddingBottom: (mobileW * 2) / 100,
                  flexDirection: "row",
                  justifyContent: "flex-end",
                }}
              >
                <Image
                  style={styles.image}
                  source={localimag.leftArrow}
                ></Image>
              </View>
            </TouchableOpacity>
            {/* line */}
            <View style={styles.line}></View>
            {/* rate app */}
            <TouchableOpacity
              onPress={() => this.rate_app()}
              style={{
                width: (mobileW * 90) / 100,
                alignSelf: "center",
                paddingVertical: (mobileW * 2) / 100,
                flexDirection: "row",
              }}
            >
              <View
                style={{
                  width: (mobileW * 58) / 100,
                  //alignSelf:'center',
                  paddingTop: (mobileW * 2) / 100,
                  paddingBottom: (mobileW * 2) / 100,
                }}
              >
                <Text style={styles.text}>
                  {Lang_chg.rate_app[config.language]}
                </Text>
              </View>
              <View
                style={{
                  width: (mobileW * 30) / 100,
                  paddingTop: (mobileW * 2) / 100,
                  paddingBottom: (mobileW * 2) / 100,
                  flexDirection: "row",
                  justifyContent: "flex-end",
                }}
              >
                <Image
                  style={styles.image}
                  source={localimag.leftArrow}
                ></Image>
              </View>
            </TouchableOpacity>
            {/* line */}
            <View style={styles.line}></View>
            {/* share app */}
            <TouchableOpacity
              onPress={() => this.shareappbtn()}
              style={{
                width: (mobileW * 90) / 100,
                alignSelf: "center",
                paddingVertical: (mobileW * 2) / 100,
                flexDirection: "row",
              }}
            >
              <View
                style={{
                  width: (mobileW * 58) / 100,
                  paddingTop: (mobileW * 2) / 100,
                  paddingBottom: (mobileW * 2) / 100,
                }}
              >
                <Text style={styles.text}>
                  {Lang_chg.share_app[config.language]}
                </Text>
              </View>
              <View
                style={{
                  width: (mobileW * 30) / 100,
                  paddingTop: (mobileW * 2) / 100,
                  paddingBottom: (mobileW * 2) / 100,
                  flexDirection: "row",
                  justifyContent: "flex-end",
                }}
              >
                <Image
                  style={styles.image}
                  source={localimag.leftArrow}
                ></Image>
              </View>
            </TouchableOpacity>
            {/* line */}
            <View style={styles.line}></View>
            {/* terms and condition */}
            <TouchableOpacity
              onPress={() =>
                this.props.navigation.navigate("Contentpage", {
                  pagename: Lang_chg.terms_txt[config.language],
                  contentpage: 2,
                  type: this.state.type,
                })
              }
              style={{
                width: (mobileW * 90) / 100,
                alignSelf: "center",
                paddingVertical: (mobileW * 2) / 100,
                flexDirection: "row",
              }}
            >
              <View
                style={{
                  width: (mobileW * 58) / 100,
                  //alignSelf:'center',
                  paddingTop: (mobileW * 2) / 100,
                  paddingBottom: (mobileW * 2) / 100,
                }}
              >
                <Text style={styles.text}>
                  {Lang_chg.terms_and_condition_txt[config.language]}
                </Text>
              </View>
              <View
                style={{
                  width: (mobileW * 30) / 100,
                  paddingTop: (mobileW * 2) / 100,
                  paddingBottom: (mobileW * 2) / 100,
                  flexDirection: "row",
                  justifyContent: "flex-end",
                }}
              >
                <Image
                  style={styles.image}
                  source={localimag.leftArrow}
                ></Image>
              </View>
            </TouchableOpacity>
            {/* line */}
            <View style={styles.line}></View>
            {/* privacy policy */}
            <TouchableOpacity
              onPress={() =>
                this.props.navigation.navigate("Contentpage", {
                  pagename: Lang_chg.privacy_policy_txt[config.language],
                  contentpage: 1,
                  type: this.state.type,
                })
              }
              style={{
                width: (mobileW * 90) / 100,
                alignSelf: "center",
                paddingVertical: (mobileW * 2) / 100,
                flexDirection: "row",
              }}
            >
              <View
                style={{
                  width: (mobileW * 58) / 100,
                  //alignSelf:'center',
                  paddingTop: (mobileW * 2) / 100,
                  paddingBottom: (mobileW * 2) / 100,
                }}
              >
                <Text style={styles.text}>
                  {Lang_chg.privacy_policy_txt[config.language]}
                </Text>
              </View>
              <View
                style={{
                  width: (mobileW * 30) / 100,
                  paddingTop: (mobileW * 2) / 100,
                  paddingBottom: (mobileW * 2) / 100,
                  flexDirection: "row",
                  justifyContent: "flex-end",
                }}
              >
                <Image
                  style={styles.image}
                  source={localimag.leftArrow}
                ></Image>
              </View>
            </TouchableOpacity>
            {/* line */}
            <View style={styles.line}></View>
            {/* </ScrollView> */}
          </View>
          {/* logout btn start  */}
          <TouchableOpacity
            onPress={() => this.logoutbtn()}
            style={{
              width: (mobileW * 100) / 100,
              backgroundColor: Colors.logoutRedColor,
              marginTop: (mobileH * 20) / 100,
            }}
          >
            <View
              style={{
                width: (mobileW * 90) / 100,
                alignSelf: "center",
                paddingVertical:
                  Platform.OS == "ios"
                    ? (mobileW * 3.2) / 100
                    : (mobileW * 2) / 100,
                backgroundColor: Colors.logoutRedColor,
              }}
            >
              <Text
                style={{
                  color: Colors.whiteColor,
                  fontFamily: Font.FontSemiBold,
                  fontSize: (mobileW * 4) / 100,
                  paddingVertical: (mobileH * 0.5) / 100,
                  textAlign: "center",
                }}
              >
                {Lang_chg.Logout_txt[config.language]}
              </Text>
            </View>
          </TouchableOpacity>
          {/* logout btn end*/}
        </SafeAreaView>
      </View>
    );
  }
}
export default T_Settings;

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: Colors.whiteColor,
  },
  line: {
    width: (mobileW * 100) / 100,
    height: 1,
    backgroundColor: Colors.lightGray,
  },
  text: {
    color: Colors.black_color,
    fontFamily: Font.FontSemiBold,
    fontSize: (mobileW * 3.3) / 100,
  },
  image: {
    height: (mobileW * 3.7) / 100,
    width: (mobileW * 3.7) / 100,
    marginTop: (mobileW * 0.4) / 100,
  },
});
