import React, { Component } from "react";
import {
  Text,
  BackHandler,
  SafeAreaView,
  StatusBar,
  Alert,
  View,
  StyleSheet,
  Keyboard,
  TouchableOpacity,
  Image,
  TextInput,
  ImageBackground,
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
  firebaseprovider,
} from "../Provider/utilslib/Utils";
import Fontisto from "react-native-vector-icons/Fontisto";
import { KeyboardAwareScrollView } from "react-native-keyboard-aware-scroll-view";

import LinearGradient from "react-native-linear-gradient";

class Forgotpassword extends Component {
  _didFocusSubscription;
  _willBlurSubscription;
  constructor(props) {
    super(props);

    this.state = {
      type: this.props.route.params.type,
      otpText: "",
      otp: "",
      user_id: 0,
      showbtn: false,
      email: "",
    };
    this._didFocusSubscription = props.navigation.addListener(
      "focus",
      (payload) =>
        BackHandler.addEventListener("hardwareBackPress", this.handleBackPress)
    );
  }
  componentDidMount() {
    consolepro.consolelog("type", this.state.type);

    this._willBlurSubscription = this.props.navigation.addListener(
      "blur",
      (payload) =>
        BackHandler.removeEventListener(
          "hardwareBackPress",
          this.handleBackPress
        )
    );
  }

  handleBackPress = () => {
    this.props.navigation.goBack();
    return true;
  };

  forgot_btn = () => {
    Keyboard.dismiss();
    // this.props.navigation.navigate('ForgotOtpVerify')
    // return false
    let { email } = this.state;

    if (email.length <= 0) {
      msgProvider.toast(msgText.emptyEmail[config.language], "center");
      return false;
    }
    var reg = config.emailvalidation;
    if (reg.test(email) !== true) {
      msgProvider.toast(msgText.validEmail[config.language], "center");
      return false;
    }

    let url = config.baseURL + "forgot_password.php";
    var data = new FormData();
    data.append("email", email);
    data.append("user_type", this.state.type); //0=admin,1=player,2=club,3=recuriter,4=subadmin
    consolepro.consolelog("data", data);
    apifuntion
      .postApi(url, data)
      .then((obj) => {
        consolepro.consolelog("res", obj);
        if (obj.success == "true") {
          var user_id = obj.user_details.user_id;
          var forgot_id = obj.forgot_id;
          var otp = obj.user_details.otp;

          setTimeout(() => {
            msgProvider.toast("OTP sent successfully", "center");
            return false;
          }, 300);

          consolepro.consolelog({ user_id });
          this.props.navigation.navigate("ForgotOtpVerify", {
            type: this.state.type,
            email: email,
            user_id: user_id,
            // forgot_id: forgot_id,
          });
        } else {
          if (obj.active_status == 0) {
            config.checkUserDeactivate(this.props.navigation);
            return false;
          }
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
    // }
  };

  render() {
    return (
      <SafeAreaView style={styles.container}>
        <StatusBar
          hidden={false}
          translucent={false}
          barStyle="dark-content"
          networkActivityIndicatorVisible={true}
        />
        <KeyboardAwareScrollView
          contentContainerStyle={{
            flexGrow: 1,
            backgroundColor: Colors.whiteColor,
          }}
          showsVerticalScrollIndicator={false}
        >
          <ImageBackground
            source={localimag.LoginTop}
            resizeMode="cover"
            style={{
              height: (mobileW * 68) / 100,
              width: mobileW,
              //justifyContent: 'center',
              alignSelf: "center",
            }}
          >
            <TouchableOpacity
              onPress={() => {
                this.props.navigation.goBack();
              }}
              activeOpacity={0.7}
            >
              <Image
                style={{
                  width: (mobileW * 5) / 100,
                  height: (mobileW * 5) / 100,
                  marginTop: (mobileH * 3) / 100,
                  marginLeft: (mobileW * 3.5) / 100,
                }}
                source={localimag.back}
              ></Image>
            </TouchableOpacity>
            <View
              style={{
                width: (mobileW * 90) / 100,
                alignSelf: "center",
                marginLeft: (mobileW * 15) / 100,
                marginTop: (mobileW * 7) / 100,
              }}
            >
              <Image
                style={{
                  width: (mobileW * 25) / 100,
                  height: (mobileW * 25) / 100,
                  resizeMode: "contain",
                }}
                source={localimag.logotransparent}
              ></Image>
            </View>
          </ImageBackground>

          <View
            style={{
              width: (mobileW * 90) / 100,
              alignSelf: "center",
              marginTop: (mobileW * 6) / 100,
              borderTopLeftRadius: (mobileW * 18) / 100,
              bottom: 35,
            }}
          >
            <Text
              style={{
                fontSize: (mobileW * 6.8) / 100,
                fontFamily: Font.FontBold,
                color: Colors.black_color,
              }}
            >
              {Lang_chg.ForgotPassword[config.language]}
            </Text>

            <Text style={styles.Labeltxt}>
              {Lang_chg.Email[config.language]}
            </Text>
            <View style={styles.ViewText}>
              <View style={{ width: "8%" }}>
                <Image
                  style={{
                    width: (mobileW * 4.5) / 100,
                    height: (mobileW * 4.5) / 100,
                    resizeMode: "contain",
                  }}
                  source={localimag.MailIcon}
                ></Image>
              </View>
              <TextInput
                value={"" + this.state.email + ""}
                style={styles.TextInputStyle}
                ref={(input) => {
                  this.textinput = input;
                }}
                onChangeText={(txt) => {
                  this.setState({ email: txt });
                }}
                maxLength={100}
                keyboardType={"email-address"}
                returnKeyLabel="done"
                returnKeyType="done"
                onSubmitEditing={() => {
                  Keyboard.dismiss();
                }}
                placeholderTextColor={Colors.Grey2}
                placeholder={Lang_chg.EmailText[config.language]}
              />
            </View>
            <View
              style={{
                width: "100%",
                alignSelf: "center",
                borderBottomWidth: 0.8,
                borderBottomColor: Colors.greyColor,
              }}
            ></View>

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
                  this.forgot_btn();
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
          </View>
        </KeyboardAwareScrollView>
      </SafeAreaView>
    );
  }
}
export default Forgotpassword;

const styles = StyleSheet.create({
  container: {
    flex: 1,
    justifyContent: "center",
    alignItems: "center",
    backgroundColor: Colors.theme_color,
  },
  view1: {
    backgroundColor: Colors.back_color,
    height: (mobileH * 8) / 100,
    flexDirection: "row",
    width: (mobileW * 88) / 100,
    alignSelf: "center",
    alignItems: "center",
  },
  TextInputStyle: {
    width: "94%",
    color: Colors.black_color,
    justifyContent: "center",
    paddingLeft: (mobileW * 0.5) / 100,
    alignSelf: "center",
    fontSize: (mobileW * 3.5) / 100,
    fontFamily: Font.FontMedium,
    paddingTop:
      config.device_type == "ios" ? (mobileW * 3.2) / 100 : (mobileW * 2) / 100,
    paddingBottom:
      config.device_type == "ios" ? (mobileW * 3.2) / 100 : (mobileW * 2) / 100,
  },
  ViewText: {
    flexDirection: "row",
    width: (mobileW * 88) / 100,
    alignSelf: "center",
    justifyContent: "center",
    alignItems: "center",
    padding: (mobileW * 0.2) / 100,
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
  Labeltxt: {
    fontSize: (mobileW * 3.5) / 100,
    fontFamily: Font.FontSemiBold,
    color: Colors.lightBlck,
    marginTop: (mobileW * 6) / 100,
  },
});
