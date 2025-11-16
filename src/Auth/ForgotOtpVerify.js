import React, { Component, useRef } from "react";
import {
  View,
  Text,
  SafeAreaView,
  StatusBar,
  ImageBackground,
  StyleSheet,
  Image,
  TouchableOpacity,
  TextInput,
  BackHandler,
  Alert,
  Keyboard,
} from "react-native";
import OTPTextView from "react-native-otp-textinput";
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
import OTPTextInput from "react-native-otp-textinput";
import LinearGradient from "react-native-linear-gradient";
import CountDown from "react-native-countdown-component";
export default class ForgotOtpVerify extends Component {
  constructor(props) {
    super(props);
    this.state = {
      otpText: "",

      user_id: this.props.route.params.user_id,
      email: this.props.route.params.email,
      type: this.props.route.params.type,
      showbtn: false,
      otp: "",
    };
    this._didFocusSubscription = props.navigation.addListener(
      "focus",
      (payload) =>
        BackHandler.addEventListener("hardwareBackPress", this.handleBackPress)
    );
  }
  componentDidMount() {
    this._willBlurSubscription = this.props.navigation.addListener(
      "blur",
      (payload) =>
        BackHandler.removeEventListener(
          "hardwareBackPress",
          this.handleBackPress
        )
    );
    consolepro.consolelog("userIDRock", this.state.user_id);
  }
  handleBackPress = () => {
    return true;
  };

  //--------------------------resend funcation ---------------------
  forgotresendOtp = async () => {
    Keyboard.dismiss();
    this.setState({ showbtn: false });

    let url = config.baseURL + "forgot_password_resend_otp.php";
    var data = new FormData();
    data.append("user_id", this.state.user_id);
    consolepro.consolelog("data", data);
    apifuntion
      .postApi(url, data)
      .then((obj) => {
        consolepro.consolelog("user_arr", obj);
        if (obj.success == "true") {
          this.setState({ showbtn: false });
          // var forgot_id = obj.forgot_id;
          var otp = obj.otp;
          setTimeout(() => {
            //msgProvider.alert(msgTitle.information[config.language], obj.msg[config.language], false);
            msgProvider.toast(
              Lang_chg.otpresendSuccess[config.language],
              "center"
            );

            this.otpInput.clear();
            return false;
          }, 300);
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
      });
  };

  //-------------------otp verification funcation----------------------

  Otpveryfication = async () => {
    Keyboard.dismiss();
    var otp = this.state.otp;
    if (otp.length <= 0) {
      msgProvider.toast(Lang_chg.emptyOtp[config.language], "center");
      return false;
    }
    if (otp.length < 4) {
      msgProvider.toast(Lang_chg.otpMinLength[config.language], "center");
      return false;
    }
    let url = config.baseURL + "forgot_password_otp_verify.php";
    var data = new FormData();
    data.append("user_id", this.state.user_id);
    data.append("otp", otp);
    consolepro.consolelog("data", data);
    apifuntion
      .postApi(url, data)
      .then((obj) => {
        consolepro.consolelog("otp res", obj);
        if (obj.success == "true") {
          this.props.navigation.navigate("CreatePassword", {
            user_id: this.state.user_id,
            type: this.state.type,
          });
        } else {
          setTimeout(() => {
            msgProvider.alert(
              msgTitle.information[config.language],
              obj.msg[config.language],
              false
            );
            return false;
          }, 300);
        }
      })
      .catch((error) => {
        consolepro.consolelog("-------- error ------- " + error);
      });
  };

  render() {
    return (
      <View style={{ flex: 1, backgroundColor: "#fff" }}>
        <SafeAreaView style={{ backgroundColor: Colors.whiteColor, flex: 0 }} />
        <StatusBar
          backgroundColor={Colors.whiteColor}
          translucent={false}
          barStyle="dark-content"
          hidden={false}
          networkActivityIndicatorVisible={true}
        />
        {/* --------------header start-------------------------- */}
        <View
          style={{
            backgroundColor: Colors.whiteColor,
            height: (mobileW * 15) / 100,
            flexDirection: "row",
          }}
        >
          <TouchableOpacity
            style={{ width: "15%", alignSelf: "center", alignItems: "center" }}
            onPress={() => {
              this.props.navigation.goBack();
            }}
          >
            <Image
              style={{
                height: (mobileW * 6) / 100,
                width: (mobileW * 6) / 100,
                marginTop: (mobileW * 3) / 100,
              }}
              source={localimag.BackArrow}
            ></Image>
          </TouchableOpacity>
        </View>
        {/* --------------header end-------------------------- */}
        <KeyboardAwareScrollView
          contentContainerStyle={{ flexGrow: 1 }}
          keyboardDismissMode="interactive"
          keyboardShouldPersistTaps="always"
          showsVerticalScrollIndicator={false}
          alwaysBounceHorizontal={false}
          alwaysBounceVertical={false}
          bounces={false}
        >
          <TouchableOpacity
            activeOpacity={1}
            style={{ flex: 1 }}
            onPress={() => {
              Keyboard.dismiss();
            }}
          >
            <View
              style={{
                paddingVertical: (mobileW * 3) / 100,
                justifyContent: "center",
                marginTop: (mobileW * 30) / 100,
              }}
            >
              <Text
                style={{
                  color: Colors.black_color,
                  fontFamily: Font.FontSemiBold,
                  fontSize: (mobileW * 7.5) / 100,
                  textAlign: "center",
                }}
              >
                {Lang_chg.OTPVerification[config.language]}
              </Text>
            </View>
            <Text
              style={{
                color: Colors.Grey1,
                fontFamily: Font.FontSemiBold,
                fontSize: (mobileW * 3.8) / 100,
                textAlign: "center",
                width: "80%",
                alignSelf: "center",
              }}
            >
              {Lang_chg.please_enter_the_4_digit_code[config.language]}{" "}
              {this.state.email}
            </Text>
            {/* ----------------------------------round-------------------------- */}
            <View style={styles.container_otp}>
              <OTPTextInput
                // handleChange={(code) => console.log(code)}
                containerStyle={styles.textInputContainer}
                handleTextChange={(text) => this.setState({ otp: text })}
                textInputStyle={styles.roundedTextInput}
                numberOfInputs={4}
                cellTextLength={1}
                tintColor={Colors.theme_color}
                offTintColor={Colors.theme_color}
                keyboardType={"number-pad"}
                ref={(e) => (this.otpInput = e)}
                // defaultValue={''+this.state.otp+''}
              />
            </View>

            {/* ----------button---------- */}
            <View
              style={{
                alignItems: "center",
                alignSelf: "center",
                marginTop: (mobileH * 4) / 100,
              }}
            >
              <TouchableOpacity
                activeOpacity={0.7}
                onPress={() => {
                  this.Otpveryfication();
                }}
              >
                <LinearGradient
                  style={styles.LinearButton}
                  start={{ x: 1, y: 0 }}
                  end={{ x: 1, y: 1 }}
                  colors={[Colors.ButtonGreen, Colors.ButtonYellow]}
                >
                  <Text style={styles.Buttontxt}>
                    {" "}
                    {Lang_chg.submit_txt[config.language]}
                  </Text>
                </LinearGradient>
              </TouchableOpacity>
            </View>

            <TouchableOpacity
              onPress={() => {
                this.props.navigation.goBack();
              }}
              activeOpacity={0.7}
              style={{ alignItems: "center", alignSelf: "center" }}
            >
              <View
                style={{
                  width: (mobileW * 86) / 100,
                  paddingVertical: (mobileH * 1.8) / 100,
                  alignSelf: "center",
                  justifyContent: "center",
                  alignItems: "center",
                  borderRadius: (mobileW * 15) / 100,
                  marginTop: (mobileH * 2) / 100,
                  borderColor: Colors.theme_color,
                  borderWidth: 1,
                }}
              >
                <Text
                  style={{
                    fontSize: (mobileW * 4) / 100,
                    fontFamily: Font.FontSemiBold,
                    color: Colors.black_color,
                  }}
                >
                  {Lang_chg.ModifyEmail[config.language]}
                </Text>
              </View>
            </TouchableOpacity>

            <View style={{ marginTop: (mobileH * 1) / 100 }}>
              {this.state.showbtn == true && (
                <TouchableOpacity
                  style={{
                    width: "50%",
                    alignSelf: "center",
                    marginTop: (mobileH * 1) / 100,
                  }}
                  activeOpacity={0.9}
                  onPress={() => this.forgotresendOtp()}
                >
                  <Text
                    style={{
                      textAlign: "center",
                      fontFamily: Font.FontSemiBold,
                      color: Colors.black_color,
                      fontSize: (mobileW * 4) / 100,
                    }}
                  >
                    {Lang_chg.resend_txt[config.language]}
                  </Text>
                  <View
                    style={{
                      width: (mobileW * 28) / 100,
                      height: (mobileW * 0.15) / 100,
                      backgroundColor: Colors.black_color,
                      alignSelf: "center",
                    }}
                  ></View>
                </TouchableOpacity>
              )}
              {this.state.showbtn == false && (
                <CountDown
                  until={2 * 60}
                  size={(mobileW * 3.3) / 100}
                  onFinish={() => {
                    this.setState({ showbtn: true });
                  }}
                  digitStyle={{ backgroundColor: Colors.whiteColor }}
                  digitTxtStyle={{ color: Colors.redColor }}
                  timeLabelStyle={{
                    color: Colors.time_lable_color,
                    fontSize: 1,
                  }}
                  timeToShow={["M", "S"]}
                  timeLabels={{ m: "", s: "" }}
                  showSeparator={true}
                  separatorStyle={{ color: Colors.redColor }}
                  style={{
                    marginTop: (mobileH * 2) / 100,
                    paddingTop: 5.5,
                    marginHorizontal: 5,
                    paddingBottom: 5.5,
                  }}
                />
              )}
            </View>
          </TouchableOpacity>
        </KeyboardAwareScrollView>
      </View>
    );
  }
}
const styles = StyleSheet.create({
  headerView: {
    width: (mobileW * 100) / 100,
    backgroundColor: Colors.whiteColor,
    height: (mobileH * 5) / 100,
  },
  container_otp: {
    width: (mobileW * 80) / 100,
    alignSelf: "center",
    justifyContent: "center",
    marginTop: (mobileW * 18) / 100,
    // marginBottom:mobileW*3/100,
  },
  textInputContainer: {
    alignSelf: "center",
    alignItems: "center",
  },
  roundedTextInput: {
    //borderRadius: mobileW * 6 / 100,
    borderBottomColor: Colors.theme_color,
    borderBottomWidth: (mobileW * 0.7) / 100,
    //borderWidth: mobileW * 0.6 / 100,
    color: Colors.black_color,
    height: (mobileW * 12) / 100,
    width: (mobileW * 18) / 100,
    fontSize: (mobileW * 4.5) / 100,
    fontFamily: Font.FontSemiBold,
    // borderStyle:'double'
  },
  LinearButton: {
    width: (mobileW * 86) / 100,
    paddingVertical: (mobileH * 2) / 100,
    alignSelf: "center",
    justifyContent: "center",
    alignItems: "center",
    borderRadius: (mobileW * 8) / 100,
    // elevation: 4,
    // shadowColor: Colors.red,
    // shadowOffset: { width: 0, height: 0 },
    // shadowOpacity: 0.2,
    // shadowRadius: 5,
  },
  Buttontxt: {
    fontSize: (mobileW * 4) / 100,
    fontFamily: Font.FontSemiBold,
    color: Colors.whiteColor,
  },
});
