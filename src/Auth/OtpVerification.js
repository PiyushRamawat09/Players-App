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
export default class OtpVerification extends Component {
  constructor(props) {
    super(props);
    this.state = {
      otpText: "",
      otp: "",
      user_id: 0,
      showbtn: false,
      email: "AlexMichel@gmail.com",

      type: this.props.route.params.type,
      disable: false,
    };
  }
  componentDidMount() {
    consolepro.consolelog("Iam otp page ");
    this.get_email();
  }
  get_email = async () => {
    let result = await localStorage.getItemObject("user_arr");
    if (result != null) {
      consolepro.consolelog("user_arr", result);
      consolepro.consolelog("user_arr", result.email);
      this.setState({ email: result.email });
      this.setState({ user_id: result.user_id });
    }
  };

  //--------------------------resend funcation ---------------------
  Resendotpbtn = async () => {
    // if (config.app_status == 0) {
    //     this.setState({ showbtn: false, })
    //     return false
    // } else {
    this.setState({ showbtn: false });
    Keyboard.dismiss();
    let result = await localStorage.getItemString("user_id");
    consolepro.consolelog("result", result);
    let user_id_get = 0;
    if (result != null) {
      user_id_get = result;
      this.setState({
        user_id: user_id_get,
      });
    }
    let url = config.baseURL + "resend_otp.php";
    var data = new FormData();
    data.append("user_id", user_id_get);
    consolepro.consolelog("data", data);
    apifuntion
      .postApi(url, data)
      .then((obj) => {
        consolepro.consolelog("user_arr", obj);
        if (obj.success == "true") {
          let otp = obj.otp.toString();

          consolepro.consolelog("resend", obj);
          setTimeout(() => {
            msgProvider.toast("OTP resent successfully", "center");
          }, 500);

          this.setState({ showbtn: false });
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
    // if (config.app_status == 0) {
    //     this.props.navigation.navigate('Home')
    //     return false
    // } else {
    Keyboard.dismiss();
    let result = await localStorage.getItemString("user_id");
    consolepro.consolelog("result", result);
    let user_id_get = 0;
    if (result != null) {
      user_id_get = result;
      this.setState({
        user_id: user_id_get,
      });
    }
    var otp = this.state.otp;
    if (otp.length <= 0) {
      msgProvider.toast(msgText.emptyOtp[config.language], "center");
      return false;
    }
    if (otp.length < 4) {
      msgProvider.toast(msgText.otpMinLength[config.language], "center");
      return false;
    }
    let url = config.baseURL + "otp_verify.php";
    var data = new FormData();
    data.append("user_id", user_id_get);
    data.append("otp", otp);
    consolepro.consolelog("data", data);
    apifuntion
      .postApi(url, data)
      .then((obj) => {
        consolepro.consolelog("otp res", obj);
        if (obj.success == "true") {
          this.setState({ disable: false });
          var user_arr = obj.user_details;
          let user_id = user_arr.user_id;
          var user_type = user_arr.user_type;
          let email = user_arr.email;
          let otp_verify = user_arr.otp_verify;

          if (otp_verify == 0) {
            this.setState({
              user_id: user_id,
              email: email,
              showbtn: false,
            });
          }
          if (otp_verify == 1) {
            {
              this.setState({
                otppopup: false,
              });
              localStorage.setItemString(
                "user_type",
                JSON.stringify(user_type)
              );

              localStorage.setItemString("user_id", JSON.stringify(user_id));
              localStorage.setItemObject("user_arr", user_arr);
              localStorage.setItemString("email", email);

              if (this.state.type == 1) {
                this.props.navigation.navigate("SignupStep1CProfile");
              } else {
                this.props.navigation.navigate("R_SignupDetails");
              }
            }
          }
        } else {
          this.setState({ disable: false });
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
            style={{
              width: (mobileW * 17) / 100,
              alignSelf: "center",
              alignItems: "center",
            }}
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
                marginTop: (mobileW * 7) / 100,
              }}
            >
              <Text
                style={{
                  color: Colors.black_color,
                  fontFamily: Font.FontSemiBold,
                  fontSize: (mobileW * 7.3) / 100,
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
                marginTop: (mobileH * 6) / 100,
              }}
            >
              <TouchableOpacity
                activeOpacity={0.7}
                disabled={this.state.disable}
                onPress={() => {
                  this.setState({ disable: true }), this.Otpveryfication();
                }}
                // onPress={() => { this.state.type == 0 ? this.props.navigation.navigate('SignupStep1CProfile') : this.props.navigation.navigate('R_SignupDetails') }}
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
              activeOpacity={0.9}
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
                  marginTop: (mobileH * 3.5) / 100,
                  borderColor: Colors.greentabbottom,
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
                    marginTop: (mobileH * 2) / 100,
                  }}
                  activeOpacity={0.9}
                  onPress={() => {
                    this.Resendotpbtn();
                  }}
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
                      width: (mobileW * 26.8) / 100,
                      height: (mobileW * 0.28) / 100,
                      backgroundColor: Colors.GreyPlaceholder,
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
                  digitTxtStyle={{ color: Colors.black_color }}
                  timeLabelStyle={{
                    color: Colors.time_lable_color,
                    fontSize: 1,
                  }}
                  timeToShow={["M", "S"]}
                  timeLabels={{ m: "", s: "" }}
                  showSeparator={true}
                  separatorStyle={{ color: Colors.black_color }}
                  style={{
                    paddingTop: 5.5,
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
  },
  Buttontxt: {
    fontSize: (mobileW * 4) / 100,
    fontFamily: Font.FontSemiBold,
    color: Colors.whiteColor,
  },
});
