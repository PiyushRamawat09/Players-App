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
  SocialLogin,
} from "../Provider/utilslib/Utils";
import Fontisto from "react-native-vector-icons/Fontisto";
import { KeyboardAwareScrollView } from "react-native-keyboard-aware-scroll-view";

import LinearGradient from "react-native-linear-gradient";
import { floor } from "react-native-reanimated";

class Login extends Component {
  _didFocusSubscription;
  _willBlurSubscription;
  constructor(props) {
    super(props);

    this.state = {
      //predefined don't change
      securetext: true,
      remember_me: false,
      email: "",
      password: "",
      //your variable start here
      type: this.props.route.params.type,
      eyeshow: true,
    };
    this._didFocusSubscription = props.navigation.addListener(
      "focus",
      (payload) =>
        BackHandler.addEventListener("hardwareBackPress", this.handleBackPress)
    );
  }
  async componentDidMount() {
    consolepro.consolelog("type", this.state.type);
    // this.checkRememberMe();
    this.focusListener = this.props.navigation.addListener("focus", () => {
      //-------firebase code start ------------
      global.FirebaseInboxJson = [];
      //-------firebase code end---------------
      consolepro.consolelog("I am in social");
      this.setState({ email: "", password: "" });
      localStorage.removeItem("socialdata");

      if (config.device_type == "android") {
        config.on_skip_click();
      }
    });
    if (config.device_type == "android") {
      config.on_skip_click();
    }

    localStorage.removeItem("socialdata");
    let socialdata = await localStorage.getItemObject("socialdata");
    consolepro.consolelog("is socialdata removed", socialdata);
    this._willBlurSubscription = this.props.navigation.addListener(
      "blur",
      (payload) =>
        BackHandler.removeEventListener(
          "hardwareBackPress",
          this.handleBackPress
        )
    );
  }
  //-------do not change ------------//
  //--------------remember me check function---------------------
  checkRememberMe = async () => {
    var remember_me = await localStorage.getItemString("remember_me");
    consolepro.consolelog("rememberme", remember_me);
    if (remember_me == "yes") {
      let email = await localStorage.getItemString("email");
      let password = await localStorage.getItemString("password");
      consolepro.consolelog("email", email);
      consolepro.consolelog("password", password);
      this.setState({
        email: email,
        password: password,
        remember_me: true,
      });
    } else {
      this.setState({
        email: "",
        password: "",
        remember_me: false,
      });
    }
  };
  handleBackPress = () => {
    this.props.navigation.navigate("SelectType");
    return true;
  };
  eyepress = () => {
    if (this.state.securetext) {
      this.setState({ securetext: false });
    } else {
      this.setState({ securetext: true });
    }
  };
  // for remember me
  remember_me = () => {
    if (this.state.remember_me) {
      this.setState({ remember_me: false });
    } else {
      this.setState({ remember_me: true });
    }
  };
  //-------function for login start---
  loginBtn = () => {
    Keyboard.dismiss();

    //----for dynamic----------//
    consolepro.consolelog("iam dynamic");
    let { email, password, remember_me } = this.state;
    consolepro.consolelog({ email, password, remember_me });

    //======================================email============================
    if (email.length <= 0) {
      msgProvider.toast(msgText.emptyEmail[config.language], "center");
      return false;
    }
    var reg = config.emailvalidation;
    if (reg.test(email) !== true) {
      msgProvider.toast(msgText.validEmail[config.language], "center");
      return false;
    }
    //=====================================password===================
    if (password.length <= 0) {
      msgProvider.toast(msgText.emptyPassword[config.language], "center");
      return false;
    }
    if (password.length <= 5) {
      msgProvider.toast(msgText.passwordMinLength[config.language], "center");
      return false;
    }
    let url = config.baseURL + "login.php";
    var data = new FormData();
    data.append("email", email);
    data.append("password", password);
    data.append("login_type", config.login_type);
    data.append("device_type", config.device_type);
    data.append("player_id", global.player_id_me1);
    data.append("user_type", this.state.type);

    consolepro.consolelog("data", data);
    consolepro.consolelog("url", url);
    apifuntion
      .postApi(url, data)
      .then((obj) => {
        consolepro.consolelog("user_arr", obj);

        if (obj.success == "true") {
          global.token_key = obj.token;
          var user_arr = obj.user_details;
          var user_id = user_arr.user_id;
          var email_arr = obj.email_arr;
          var otp_verfiy = user_arr.otp_verify;
          var profile_complete = user_arr.profile_complete;
          var signup_step = obj.user_details.signup_step;
          var subscription_status = obj.user_details.subscription_status;
          if (remember_me) {
            localStorage.setItemString("remember_me", "yes");
          } else {
            localStorage.setItemString("remember_me", "no");
          }
          localStorage.setItemString("user_id", JSON.stringify(user_id));
          localStorage.setItemObject("user_arr", user_arr);
          localStorage.setItemString("password", this.state.password);
          localStorage.setItemString("email", this.state.email);
          setTimeout(() => {
            firebaseprovider.firebaseUserCreate();
            firebaseprovider.getMyInboxAllData();
          }, 1500);

          consolepro.consolelog("type", this.state.type);
          // if (profile_complete == 1) {
          //     if(this.state.type == 1){
          //         this.props.navigation.navigate('PlayerHome')
          //     }
          //     if(this.state.type == 2){
          //         this.props.navigation.navigate('TeamHome')
          //     }
          //     if(this.state.type == 3){
          //         this.props.navigation.navigate('R_Home')
          //     }

          // }
          consolepro.consolelog("signup_stepppppppppppp", signup_step);
          consolepro.consolelog("this.state.type", this.state.type);

          if (profile_complete == 1) {
            if (this.state.type == 1) {
              this.props.navigation.navigate("PlayerHome");
              return false;
            }
            if (this.state.type == 2) {
              // this.props.navigation.navigate('TeamHome')
              if (subscription_status == 1) {
                this.props.navigation.navigate("TeamHome");
              } else {
                this.props.navigation.navigate("SignupStep6BuySubscription", {
                  pagenev: 0,
                });
              }

              return false;
            }
            if (this.state.type == 3) {
              this.props.navigation.navigate("R_Home");
              return false;
            }
          } else {
            if (otp_verfiy == 1) {
              if (this.state.type == 1) {
                if (signup_step == 0) {
                  this.props.navigation.navigate("SignupStep1CProfile");
                  return false;
                }
                if (signup_step == 1) {
                  this.props.navigation.navigate("SignupStep2CProfile");
                  return false;
                }
                if (signup_step == 2) {
                  this.props.navigation.navigate("SignupStep3CProfile");
                  return false;
                }
                if (signup_step == 3) {
                  this.props.navigation.navigate("SignupStep4CProfile");
                  return false;
                }
                if (signup_step == 4) {
                  this.props.navigation.navigate("SignupStep5CProfile");
                  return false;
                }
                if (signup_step == 5) {
                  this.props.navigation.navigate("SignupStep6BuySubscription", {
                    pagenev: 0,
                  });
                  return false;
                }
              } else {
                consolepro.consolelog("I am recruiter");
                this.props.navigation.navigate("R_SignupDetails");
                return false;
              }
            }
            // else{
            //     this.props.navigation.navigate('OtpVerification', { type: this.state.type })

            // }
          }
        } else {
          if (
            obj.active_status == 0 ||
            obj.account_active_status == 0 ||
            obj.active_status == "0"
          ) {
            config.checkUserDeactivate(this.props.navigation);
            return false;
          }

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

  googleLogin(navigation) {
    SocialLogin.Socialfunction(navigation, "google", "google", this.state.type);
  }
  appleLogin(navigation) {
    SocialLogin.Socialfunction(navigation, "apple", "apple", this.state.type);
  }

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
                this.props.navigation.navigate("SelectType");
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
              {Lang_chg.Welcome[config.language]}
            </Text>
            <Text
              style={{
                fontSize: (mobileW * 4.3) / 100,
                fontFamily: Font.FontSemiBold,
                color: Colors.Grey3,
                paddingTop: (mobileH * 0.5) / 100,
              }}
            >
              {Lang_chg.SignInToContinue[config.language]}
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

            <Text style={styles.Labeltxt}>
              {Lang_chg.Password[config.language]}
            </Text>

            <View style={styles.ViewText}>
              <View style={{ width: "8%" }}>
                <Image
                  style={{
                    width: (mobileW * 5) / 100,
                    height: (mobileW * 5) / 100,
                    resizeMode: "contain",
                  }}
                  source={localimag.PasswordIcon}
                ></Image>
              </View>
              <TextInput
                value={"" + this.state.password + ""}
                style={{
                  width: "94%",
                  color: Colors.black_color,
                  justifyContent: "center",
                  paddingLeft: (mobileW * 0.5) / 100,
                  alignSelf: "center",
                  fontSize: (mobileW * 3.5) / 100,
                  fontFamily: Font.FontMedium,
                  paddingTop:
                    config.device_type == "ios"
                      ? (mobileW * 3.2) / 100
                      : (mobileW * 2.5) / 100,
                  paddingBottom:
                    config.device_type == "ios"
                      ? (mobileW * 3.3) / 100
                      : (mobileW * 3) / 100,
                }}
                ref={(input) => {
                  this.textinput = input;
                }}
                onChangeText={(txt) => {
                  this.setState({ password: txt });
                }}
                maxLength={16}
                keyboardType={"default"}
                returnKeyLabel="done"
                returnKeyType="done"
                secureTextEntry={this.state.eyeshow}
                onSubmitEditing={() => {
                  Keyboard.dismiss();
                }}
                placeholderTextColor={Colors.GreyPlaceholder}
                placeholder={Lang_chg.PasswordText[config.language]}
              />
              <TouchableOpacity
                activeOpacity={1}
                onPress={() => {
                  this.setState({ eyeshow: !this.state.eyeshow });
                }}
                style={{
                  alignSelf: "center",
                  position: "absolute",
                  justifyContent: "center",
                  right: -2,
                  alignSelf: "center",
                }}
              >
                {this.state.eyeshow ? (
                  <Image
                    resizeMode="contain"
                    source={localimag.hideEyeIcon}
                    style={{
                      height:
                        config.device_type == "ios"
                          ? (mobileW * 4.5) / 100
                          : (mobileW * 4) / 100,
                      width:
                        config.device_type == "ios"
                          ? (mobileW * 4.5) / 100
                          : (mobileW * 4) / 100,
                    }}
                  ></Image>
                ) : (
                  <Image
                    resizeMode="contain"
                    source={localimag.ShowIcon}
                    style={{
                      height:
                        config.device_type == "ios"
                          ? (mobileW * 4.5) / 100
                          : (mobileW * 4) / 100,
                      width:
                        config.device_type == "ios"
                          ? (mobileW * 4.5) / 100
                          : (mobileW * 4) / 100,
                    }}
                  ></Image>
                )}
              </TouchableOpacity>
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
                  this.loginBtn();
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
                    {Lang_chg.SignIn[config.language]}
                  </Text>
                </LinearGradient>
              </TouchableOpacity>
            </View>

            <TouchableOpacity
              activeOpacity={0.7}
              onPress={() =>
                this.props.navigation.navigate("Forgotpassword", {
                  type: this.state.type,
                })
              }
              // onPress={() => this.props.navigation.navigate('ForgotOtpVerify')}
              style={{
                width: "45%",
                alignSelf: "center",
                marginTop: (mobileH * 2) / 100,
                alignItems: "center",
              }}
            >
              <Text
                style={{
                  fontSize: (mobileW * 3.7) / 100,
                  color: Colors.black_color,
                  fontFamily: Font.FontSemiBold,
                }}
              >
                {Lang_chg.ForgotPassword[config.language]}
              </Text>
            </TouchableOpacity>
            {this.state.type != 2 && (
              <View>
                <View
                  style={{
                    alignSelf: "center",
                    width: (mobileW * 88) / 100,
                    flexDirection: "row",
                    justifyContent: "space-between",
                    marginTop: (mobileW * 4) / 100,
                    alignItems: "center",
                    paddingVertical: (mobileH * 1) / 100,
                  }}
                >
                  <View
                    style={{
                      height: (mobileW * 0.2) / 100,
                      backgroundColor: Colors.black_color,
                      width: "44%",
                    }}
                  ></View>

                  <Text
                    style={{
                      fontFamily: Font.FontSemiBold,
                      fontSize: (mobileW * 3.5) / 100,
                      color: Colors.black_color,
                    }}
                  >
                    {Lang_chg.OR[config.language]}
                  </Text>

                  <View
                    style={{
                      height: (mobileW * 0.2) / 100,
                      backgroundColor: Colors.black_color,
                      width: "44%",
                    }}
                  ></View>
                </View>

                <View
                  style={{
                    width: "45%",
                    alignSelf: "center",
                    marginTop: (mobileH * 2) / 100,
                    alignItems: "center",
                  }}
                >
                  <TouchableOpacity
                    activeOpacity={1}
                    onPress={() => {
                      this.props.navigation.navigate("ForgotPassword");
                    }}
                  >
                    <Text
                      style={{
                        fontSize: (mobileW * 3.7) / 100,
                        color: Colors.black_color,
                        fontFamily: Font.FontSemiBold,
                      }}
                    >
                      {Lang_chg.SocialMediaLogin[config.language]}
                    </Text>
                  </TouchableOpacity>
                </View>

                {/* ---------Social---------- */}
                <View
                  style={{
                    flexDirection: "row",
                    width: (mobileW * 30) / 100,
                    alignSelf: "center",
                    alignItems: "center",
                    justifyContent: "center",
                    marginTop: (mobileH * 3) / 100,
                    paddingHorizontal: (mobileW * 2) / 100,
                  }}
                >
                  {config.device_type == "android" ? (
                    <TouchableOpacity
                      onPress={() => this.googleLogin(this.props.navigation)}
                      style={{
                        borderWidth: (mobileW * 0.3) / 100,
                        borderRadius: (mobileW * 2) / 100,
                        borderColor: Colors.border_color,
                      }}
                      activeOpacity={1}
                    >
                      <Image
                        resizeMode="cover"
                        source={localimag.Google}
                        style={{
                          height: (mobileW * 14) / 100,
                          width: (mobileW * 14) / 100,
                        }}
                      />
                    </TouchableOpacity>
                  ) : (
                    <View
                      style={{
                        flexDirection: "row",
                        width: (mobileW * 38) / 100,
                        paddingVertical: (mobileW * 2) / 100,
                        alignSelf: "center",
                        alignItems: "center",
                        justifyContent: "space-between",
                        paddingHorizontal: (mobileW * 2) / 100,
                      }}
                    >
                      <TouchableOpacity
                        onPress={() => this.googleLogin(this.props.navigation)}
                        style={{
                          borderWidth: (mobileW * 0.3) / 100,
                          borderRadius: (mobileW * 2) / 100,
                          borderColor: Colors.border_color,
                        }}
                        resizeMode="cover"
                        activeOpacity={1}
                      >
                        <Image
                          source={localimag.Google}
                          style={{
                            height: (mobileW * 14) / 100,
                            width: (mobileW * 14) / 100,
                          }}
                        />
                      </TouchableOpacity>
                      <TouchableOpacity
                        onPress={() => this.appleLogin(this.props.navigation)}
                        style={{
                          borderWidth: (mobileW * 0.3) / 100,
                          borderRadius: (mobileW * 2) / 100,
                          borderColor: Colors.border_color,
                        }}
                        resizeMode="cover"
                        activeOpacity={1}
                      >
                        <Image
                          source={localimag.Apple}
                          style={{
                            height: (mobileW * 14) / 100,
                            width: (mobileW * 14) / 100,
                          }}
                        />
                      </TouchableOpacity>
                    </View>
                  )}
                </View>

                {/* ---------already have an account--------- */}
                <View
                  style={{
                    flexDirection: "row",
                    justifyContent: "center",
                    marginTop: (mobileW * 6) / 100,
                    // position:'absolute',bottom:1,
                    marginBottom: (mobileW * 6) / 100,
                  }}
                >
                  <Text
                    style={{
                      fontSize: (mobileW * 3.8) / 100,
                      fontFamily: Font.FontSemiBold,
                      color: Colors.black_color,
                    }}
                  >
                    {Lang_chg.DontAccount[config.language]}
                  </Text>
                  <TouchableOpacity
                    activeOpacity={1}
                    onPress={() => {
                      this.props.navigation.navigate("Signup", {
                        type: this.state.type,
                      });
                    }}
                  >
                    <Text
                      style={{
                        fontSize: (mobileW * 3.8) / 100,
                        fontFamily: Font.FontBold,
                        color: Colors.Greentxt,
                        paddingLeft: (mobileW * 1) / 100,
                      }}
                    >
                      {Lang_chg.SignUp[config.language]}
                    </Text>
                  </TouchableOpacity>
                </View>
              </View>
            )}
          </View>
        </KeyboardAwareScrollView>
      </SafeAreaView>
    );
  }
}
export default Login;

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
