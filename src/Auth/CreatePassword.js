import React, { Component } from "react";
import {
  Text,
  BackHandler,
  SafeAreaView,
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

import LinearGradient from "react-native-linear-gradient";

class CreatePassword extends Component {
  _didFocusSubscription;
  _willBlurSubscription;

  constructor(props) {
    super(props);
    this.state = {
      securetext1: true,
      securetext2: true,
      securetext3: true,
      oldpassword: "",
      newpassword: "",
      cpassword: "",
      confirmpassword: "",
      type: this.props.route.params.type,
      user_id: this.props.route.params.user_id,
    };
    this._didFocusSubscription = props.navigation.addListener(
      "focus",
      (payload) =>
        BackHandler.addEventListener("hardwareBackPress", this.handleBackPress)
    );
  }

  componentDidMount() {
    consolepro.consolelog("iam create password");
    this._willBlurSubscription = this.props.navigation.addListener(
      "blur",
      (payload) =>
        BackHandler.removeEventListener(
          "hardwareBackPress",
          this.handleBackPress
        )
    );
  }

  //    for backhandler
  handleBackPress = () => {
    Alert.alert(
      Lang_chg.go_back_txt[config.language],
      Lang_chg.do_you_want_goback_txt[config.language],
      [
        {
          text: Lang_chg.no_txt[config.language],
          onPress: () => consolepro.consolelog("Cancel Pressed"),
        },
        {
          text: Lang_chg.yes_txt[config.language],
          onPress: () => this.props.navigation.navigate("Login"),
        },
      ],
      {
        cancelable: false,
      }
    ); // works best when the goBack is async
    return true;
  };

  eyepress1 = () => {
    if (this.state.securetext1) {
      this.setState({ securetext1: false });
    } else {
      this.setState({ securetext1: true });
    }
  };
  eyepress2 = () => {
    if (this.state.securetext2) {
      this.setState({ securetext2: false });
    } else {
      this.setState({ securetext2: true });
    }
  };

  onSubmit = () => {
    consolepro.consolelog("Iamonsubmit...");

    if (config.app_status == 0) {
      //----for prototype----------//
      consolepro.consolelog("iam prototype");
      this.props.navigation.navigate("Login");
      return false;
    } else {
      let { user_id, newpassword, confirmpassword } = this.state;
      consolepro.consolelog({ user_id, newpassword, confirmpassword });
      var pattern = config.passwordvalidation;
      //======================================= newpassword===================
      if (newpassword.length <= 0) {
        msgProvider.toast(msgText.emptyNewPassword[config.language], "center");
        return false;
      }
      if (newpassword.length <= 5) {
        msgProvider.toast(
          msgText.newPasswordMinLength[config.language],
          "center"
        );
        return false;
      }
      //================================confirmpassword===================
      if (confirmpassword.length <= 0) {
        msgProvider.toast(
          msgText.emptyConfirmPassword[config.language],
          "center"
        );
        return false;
      }
      if (confirmpassword.length <= 5) {
        msgProvider.toast(
          msgText.confirmPasswordMinLength[config.language],
          "center"
        );
        return false;
      }

      if (confirmpassword !== newpassword) {
        msgProvider.toast(msgText.passwordNotMatch[config.language], "center");
        return false;
      }
      //----------------------api calling----------

      let url = config.baseURL + "create_new_password.php";
      var data = new FormData();
      data.append("user_id", user_id);
      data.append("new_password", newpassword);
      consolepro.consolelog("data", data);
      // return false
      apifuntion
        .postApi(url, data)
        .then((obj) => {
          consolepro.consolelog("user_arr", obj);
          if (obj.success == "true") {
            setTimeout(() => {
              msgProvider.toast(obj.msg[config.language], "center");
            }, 300);
            this.props.navigation.navigate("Login", { type: this.state.type });
          } else {
            if (obj.account_active_status == 0) {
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
    }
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

          <View
            style={{
              backgroundColor: Colors.theme_color,
              height: (mobileH * 9) / 100,
              flexDirection: "row",
              alignItems: "center",
              width: mobileW,
            }}
          >
            <TouchableOpacity
              style={{
                width: (mobileW * 14) / 100,
                height: (mobileW * 9) / 100,
                alignItems: "center",
                justifyContent: "center",
                borderRadius: (mobileW * 4.5) / 100,
              }}
              onPress={() => this.handleBackPress()}
            >
              <Image
                resizeMode="contain"
                style={{
                  width: (mobileW * 5) / 100,
                  height: (mobileW * 5) / 100,
                }}
                source={localimag.back}
              ></Image>
            </TouchableOpacity>
            <View
              style={{
                width: (mobileW * 70) / 100,
                alignItems: "center",
              }}
            >
              <Text
                style={{
                  fontSize: (mobileW * 5) / 100,
                  fontFamily: Font.FontSemiBold,
                  color: Colors.whiteColor,
                }}
              >
                {Lang_chg.ResetPassword[config.language]}
              </Text>
            </View>
          </View>

          <KeyboardAwareScrollView
            showsVerticalScrollIndicator={false}
            showsHorizontalScrollIndicator={false}
            contentContainerStyle={{
              width: mobileW,
              height: mobileH,
              alignItems: "center",
              borderTopRightRadius: (mobileW * 2) / 100,
              borderTopLeftRadius: (mobileW * 2) / 100,
              backgroundColor: Colors.whiteColor,
            }}
            keyboardShouldPersistTaps="handled"
          >
            <View
              style={{
                width: (mobileW * 100) / 100,
                alignSelf: "center",
                borderTopRightRadius: (mobileW * 2) / 100,
                borderTopLeftRadius: (mobileW * 2) / 100,
                // backgroundColor: 'red',
                // marginTop: mobileH * -2 / 100,
              }}
            >
              <View
                style={{
                  width: (mobileW * 90) / 100,
                  alignSelf: "center",
                }}
              >
                {/* ----------------newpassword--------------- */}

                <Text
                  style={{
                    fontSize: (mobileW * 4) / 100,
                    fontFamily: Font.FontMedium,
                    color: Colors.black_color,
                    marginTop: (mobileW * 7) / 100,
                  }}
                >
                  {Lang_chg.NewPassword[config.language]}
                </Text>

                <View style={styles.ViewText}>
                  <View style={{ width: (mobileW * 7) / 100 }}>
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
                    style={styles.TextInputStyle}
                    ref={(input) => {
                      this.textinput = input;
                    }}
                    onChangeText={(txt) => {
                      this.setState({ newpassword: txt });
                    }}
                    maxLength={16}
                    keyboardType={"default"}
                    returnKeyLabel="done"
                    returnKeyType="done"
                    secureTextEntry={this.state.securetext1}
                    onSubmitEditing={() => {
                      Keyboard.dismiss();
                    }}
                    placeholderTextColor={Colors.placeholder_color}
                    placeholder={Lang_chg.EnterNewPassword[config.language]}
                  />
                  <TouchableOpacity
                    activeOpacity={1}
                    onPress={() => {
                      this.setState({ securetext1: !this.state.securetext1 });
                    }}
                    style={{ width: (mobileW * 5) / 100, alignSelf: "center" }}
                  >
                    {this.state.securetext1 ? (
                      <Image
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
                    width: (mobileW * 90) / 100,
                    alignSelf: "center",
                    borderBottomWidth: 0.8,
                    borderBottomColor: Colors.black_color,
                  }}
                ></View>
                {/* ------------confirmnewpassword---------- */}

                <Text
                  style={{
                    fontSize: (mobileW * 4) / 100,
                    fontFamily: Font.FontMedium,
                    color: Colors.black_color,
                    marginTop: (mobileW * 7) / 100,
                  }}
                >
                  {Lang_chg.ConfirmNewPassword[config.language]}
                </Text>

                <View style={styles.ViewText}>
                  <View style={{ width: (mobileW * 7) / 100 }}>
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
                    style={styles.TextInputStyle}
                    ref={(input) => {
                      this.textinput = input;
                    }}
                    onChangeText={(txt) => {
                      this.setState({ confirmpassword: txt });
                    }}
                    maxLength={16}
                    keyboardType={"default"}
                    returnKeyLabel="done"
                    returnKeyType="done"
                    secureTextEntry={this.state.securetext2}
                    onSubmitEditing={() => {
                      Keyboard.dismiss();
                    }}
                    placeholderTextColor={Colors.placeholder_color}
                    placeholder={
                      Lang_chg.EnterConfirmNewPassword[config.language]
                    }
                  />
                  <TouchableOpacity
                    activeOpacity={1}
                    onPress={() => {
                      this.setState({ securetext2: !this.state.securetext2 });
                    }}
                    style={{ alignSelf: "center" }}
                  >
                    {this.state.securetext2 ? (
                      <Image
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
                    width: "98%",
                    alignSelf: "center",
                    borderBottomWidth: 0.8,
                    borderBottomColor: Colors.black_color,
                  }}
                ></View>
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
                    this.onSubmit();
                  }}
                >
                  <LinearGradient
                    style={styles.LinearButton}
                    start={{ x: 1, y: 0 }}
                    end={{ x: 1, y: 1 }}
                    colors={[Colors.ButtonGreen, Colors.ButtonYellow]}
                  >
                    <Text style={styles.Buttontxt}>
                      {Lang_chg.ResetPassword[config.language]}
                    </Text>
                  </LinearGradient>
                </TouchableOpacity>
              </View>
            </View>
          </KeyboardAwareScrollView>
        </SafeAreaView>
      </View>
    );
  }
}
export default CreatePassword;

const styles = StyleSheet.create({
  container: {
    flex: 1,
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
  setting_icons: {
    height: (mobileH * 6) / 100,
    width: (mobileW * 11) / 100,
    borderRadius: 10,
    backgroundColor: Colors.theme_color,
    alignItems: "center",
    justifyContent: "center",
  },
  setting_view: {
    flexDirection: "row",
    height: (mobileH * 8) / 100,
    justifyContent: "space-between",
    width: (mobileW * 90) / 100,
    alignItems: "center",
  },

  TextInputStyle: {
    width: (mobileW * 77) / 100,
    color: Colors.black_color,
    justifyContent: "center",
    paddingLeft: (mobileW * 1.5) / 100,
    alignSelf: "center",
    fontSize: (mobileW * 3.5) / 100,
    borderRadius: (mobileW * 2) / 100,
    fontFamily: Font.fontregular,
    paddingVertical:
      config.device_type == "ios" ? (mobileW * 3) / 100 : (mobileW * 2) / 100,
  },

  ViewText: {
    flexDirection: "row",
    width: (mobileW * 89) / 100,
    alignSelf: "center",
    marginTop: (mobileW * 1) / 100,
    justifyContent: "center",
    paddingBottom: (mobileW * 1) / 100,
    alignItems: "center",
    borderRadius: (mobileW * 2.5) / 100,
    padding: (mobileW * 0.2) / 100,
  },
  LinearButton: {
    width: (mobileW * 86) / 100,
    paddingVertical: (mobileH * 2.2) / 100,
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
