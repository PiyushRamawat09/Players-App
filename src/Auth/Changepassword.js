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
class Changepassword extends Component {
  constructor(props) {
    super(props);
    this.state = {
      securetext1: true,
      securetext2: true,
      securetext3: true,
      oldpassword: "",
      newpassword: "",
      confirmpassword: "",
      user_id: 0,
    };
  }

  componentDidMount() {
    this.getUserDetails();
    consolepro.consolelog("iam change password");
  }

  getUserDetails = async () => {
    let result = await localStorage.getItemString("user_id");
    consolepro.consolelog("result", result);
    if (result != null) {
      let user_id_get = "";
      if (result != null) {
        user_id_get = result;
      }
      this.setState({
        user_id: user_id_get,
      });
    }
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
  eyepress3 = () => {
    if (this.state.securetext3) {
      this.setState({ securetext3: false });
    } else {
      this.setState({ securetext3: true });
    }
  };

  //--------------------------function for update password---------------

  submit_btn = () => {
    let { user_id, oldpassword, newpassword, confirmpassword } = this.state;
    consolepro.consolelog({
      user_id,
      oldpassword,
      newpassword,
      confirmpassword,
    });
    var pattern = config.passwordvalidation;
    // ===============================oldpassword===================
    if (oldpassword.length <= 0) {
      msgProvider.toast(msgText.emptyOldPassword[config.language], "center");
      return false;
    }
    if (oldpassword.length <= 5) {
      msgProvider.toast(msgText.passwordMinLength[config.language], "center");
      return false;
    }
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

    let url = config.baseURL + "change_password.php";
    var data = new FormData();
    data.append("user_id", user_id);
    data.append("password_old", oldpassword);
    data.append("password_new", newpassword);
    consolepro.consolelog("data", data);
    apifuntion
      .postApi(url, data)
      .then((obj) => {
        consolepro.consolelog("user_arr", obj);
        if (obj.success == "true") {
          localStorage.setItemString("password", newpassword);
          setTimeout(() => {
            msgProvider.toast(obj.msg[config.language], "center");
            this.props.navigation.goBack();
          }, 300);
        } else {
          if (
            obj.active_status == 0 ||
            obj.account_active_status == 0 ||
            obj.active_status == "0"
          ) {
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
  };

  render() {
    return (
      <SafeAreaView style={styles.container}>
        <StatusBar
          hidden={false}
          backgroundColor={Colors.whiteColor}
          translucent={false}
          barStyle="dark-content"
          networkActivityIndicatorVisible={true}
        />
        <View
          style={{
            alignSelf: "center",
            backgroundColor: Colors.theme_color,
            width: (mobileW * 100) / 100,
          }}
        >
          <View
            style={{
              alignSelf: "center",
              backgroundColor: Colors.theme_color,
              width: (mobileW * 90) / 100,
              flexDirection: "row",
              paddingVertical: (mobileW * 3) / 100,
              marginTop: (mobileW * 2) / 100,
            }}
          >
            <TouchableOpacity
              onPress={() => {
                this.props.navigation.goBack();
              }}
              style={{ width: (mobileW * 10) / 100 }}
            >
              <Image
                style={{
                  height: (mobileW * 5) / 100,
                  width: (mobileW * 5) / 100,
                }}
                source={localimag.back}
              ></Image>
            </TouchableOpacity>
            <View style={{ width: (mobileW * 70) / 100 }}>
              <Text
                style={{
                  color: Colors.white_color,
                  fontFamily: Font.FontSemiBold,
                  fontSize: (mobileW * 4.5) / 100,
                  textAlign: "center",
                }}
              >
                {Lang_chg.changepassword_txt[config.language]}
              </Text>
            </View>
            <View style={{ width: (mobileW * 10) / 100 }}></View>
          </View>

          <KeyboardAwareScrollView
            showsVerticalScrollIndicator={false}
            showsHorizontalScrollIndicator={false}
            contentContainerStyle={{
              width: mobileW,
              flexGrow: 1,
            }}
            keyboardShouldPersistTaps="handled"
          >
            <View
              style={{
                alignSelf: "center",
                marginTop: (mobileW * 1) / 100,
                backgroundColor: Colors.whiteColor,
                width: mobileW,
                height: mobileH,
                borderTopLeftRadius: (mobileW * 5) / 100,
                borderTopRightRadius: (mobileW * 5) / 100,
              }}
            >
              <View
                style={{
                  width: (mobileW * 90) / 100,
                  alignSelf: "center",
                  backgroundColor: Colors.whiteColor,
                }}
              >
                {/* old password start */}
                <Text
                  style={{
                    fontFamily: Font.FontSemiBold,
                    fontSize: (mobileW * 3.5) / 100,
                    color: Colors.lightBlck,
                    marginTop: (mobileW * 7) / 100,
                    marginLeft: (mobileW * 1) / 100,
                  }}
                >
                  {Lang_chg.oldPass[config.language]}
                </Text>
                <View style={styles.ViewText}>
                  <View style={styles.ImageView}>
                    <Image
                      style={{ width: 20, height: 20, resizeMode: "contain" }}
                      source={localimag.PasswordIcon}
                    ></Image>
                  </View>
                  <TextInput
                    style={styles.textInputView}
                    onChangeText={(txt) => {
                      this.setState({ oldpassword: txt });
                    }}
                    maxLength={16}
                    returnKeyLabel="done"
                    returnKeyType="done"
                    secureTextEntry={this.state.securetext2}
                    onSubmitEditing={() => {
                      Keyboard.dismiss();
                    }}
                    placeholderTextColor={Colors.GreyPlaceholder}
                    placeholder={Lang_chg.PasswordOldText[config.language]}
                  />
                  <TouchableOpacity
                    activeOpacity={0.7}
                    style={{
                      justifyContent: "center",
                      alignSelf: "center",
                    }}
                    onPress={() => {
                      this.eyepress2();
                    }}
                  >
                    {this.state.securetext2 ? (
                      <Image
                        style={{
                          marginRight: (mobileW * 2) / 100,
                          height:
                            config.device_type == "ios"
                              ? (mobileW * 4.5) / 100
                              : (mobileW * 4) / 100,
                          width:
                            config.device_type == "ios"
                              ? (mobileW * 4.5) / 100
                              : (mobileW * 4) / 100,
                        }}
                        source={localimag.hideEyeIcon}
                      ></Image>
                    ) : (
                      <Image
                        style={{
                          marginRight: (mobileW * 2) / 100,
                          height:
                            config.device_type == "ios"
                              ? (mobileW * 4.5) / 100
                              : (mobileW * 4) / 100,
                          width:
                            config.device_type == "ios"
                              ? (mobileW * 4.5) / 100
                              : (mobileW * 4) / 100,
                        }}
                        source={localimag.ShowIcon}
                      ></Image>
                    )}
                  </TouchableOpacity>
                </View>
                {/* new password start */}
                <Text
                  style={{
                    fontFamily: Font.FontSemiBold,
                    fontSize: (mobileW * 3.5) / 100,
                    color: Colors.lightBlck,
                    marginTop: (mobileW * 10) / 100,
                    marginLeft: (mobileW * 1) / 100,
                  }}
                >
                  {Lang_chg.NewPassword[config.language]}
                </Text>
                <View style={styles.ViewText}>
                  <View style={styles.ImageView}>
                    <Image
                      style={{ width: 20, height: 20, resizeMode: "contain" }}
                      source={localimag.PasswordIcon}
                    ></Image>
                  </View>
                  <TextInput
                    style={styles.textInputView}
                    onChangeText={(txt) => {
                      this.setState({ newpassword: txt });
                    }}
                    maxLength={16}
                    returnKeyLabel="done"
                    returnKeyType="done"
                    secureTextEntry={this.state.securetext1}
                    onSubmitEditing={() => {
                      Keyboard.dismiss();
                    }}
                    placeholderTextColor={Colors.GreyPlaceholder}
                    placeholder={Lang_chg.PasswordNewText[config.language]}
                  />
                  <TouchableOpacity
                    activeOpacity={0.7}
                    style={{
                      justifyContent: "center",
                      alignSelf: "center",
                    }}
                    onPress={() => {
                      this.eyepress1();
                    }}
                  >
                    {this.state.securetext1 ? (
                      <Image
                        style={{
                          marginRight: (mobileW * 2) / 100,
                          height:
                            config.device_type == "ios"
                              ? (mobileW * 4.5) / 100
                              : (mobileW * 4) / 100,
                          width:
                            config.device_type == "ios"
                              ? (mobileW * 4.5) / 100
                              : (mobileW * 4) / 100,
                        }}
                        source={localimag.hideEyeIcon}
                      ></Image>
                    ) : (
                      <Image
                        style={{
                          marginRight: (mobileW * 2) / 100,
                          height:
                            config.device_type == "ios"
                              ? (mobileW * 4.5) / 100
                              : (mobileW * 4) / 100,
                          width:
                            config.device_type == "ios"
                              ? (mobileW * 4.5) / 100
                              : (mobileW * 4) / 100,
                        }}
                        source={localimag.ShowIcon}
                      ></Image>
                    )}
                  </TouchableOpacity>
                </View>
                {/* confirm new password start */}
                <Text
                  style={{
                    fontFamily: Font.FontSemiBold,
                    fontSize: (mobileW * 3.5) / 100,
                    color: Colors.lightBlck,
                    marginTop: (mobileW * 7) / 100,
                    marginLeft: (mobileW * 1) / 100,
                  }}
                >
                  {Lang_chg.ConfirmNewPassword[config.language]}
                </Text>
                <View style={styles.ViewText}>
                  <View style={styles.ImageView}>
                    <Image
                      style={{ width: 20, height: 20, resizeMode: "contain" }}
                      source={localimag.PasswordIcon}
                    ></Image>
                  </View>
                  <TextInput
                    style={styles.textInputView}
                    onChangeText={(txt) => {
                      this.setState({ confirmpassword: txt });
                    }}
                    maxLength={16}
                    returnKeyLabel="done"
                    returnKeyType="done"
                    secureTextEntry={this.state.securetext3}
                    onSubmitEditing={() => {
                      Keyboard.dismiss();
                    }}
                    placeholderTextColor={Colors.GreyPlaceholder}
                    placeholder={Lang_chg.PasswordConNewText[config.language]}
                  />
                  <TouchableOpacity
                    activeOpacity={0.7}
                    style={{
                      justifyContent: "center",
                      alignSelf: "center",
                    }}
                    onPress={() => {
                      this.eyepress3();
                    }}
                  >
                    {this.state.securetext3 ? (
                      <Image
                        style={{
                          marginRight: (mobileW * 2) / 100,
                          height:
                            config.device_type == "ios"
                              ? (mobileW * 4.5) / 100
                              : (mobileW * 4) / 100,
                          width:
                            config.device_type == "ios"
                              ? (mobileW * 4.5) / 100
                              : (mobileW * 4) / 100,
                        }}
                        source={localimag.hideEyeIcon}
                      ></Image>
                    ) : (
                      <Image
                        style={{
                          marginRight: (mobileW * 2) / 100,
                          height:
                            config.device_type == "ios"
                              ? (mobileW * 4.5) / 100
                              : (mobileW * 4) / 100,
                          width:
                            config.device_type == "ios"
                              ? (mobileW * 4.5) / 100
                              : (mobileW * 4) / 100,
                        }}
                        source={localimag.ShowIcon}
                      ></Image>
                    )}
                  </TouchableOpacity>
                </View>
              </View>
              {/* ----------button---------- */}

              <TouchableOpacity
                style={{
                  alignItems: "center",
                  alignSelf: "center",
                  marginTop: (mobileW * 20) / 100,
                }}
                activeOpacity={0.7}
                onPress={() => {
                  this.submit_btn();
                }}
              >
                <LinearGradient
                  style={{
                    width: (mobileW * 86) / 100,
                    paddingVertical: (mobileH * 2) / 100,
                    alignSelf: "center",
                    justifyContent: "center",
                    alignItems: "center",
                    borderRadius: (mobileW * 8) / 100,
                  }}
                  start={{ x: 1, y: 0 }}
                  end={{ x: 1, y: 1 }}
                  colors={[Colors.ButtonGreen, Colors.ButtonYellow]}
                >
                  <Text
                    style={{
                      fontSize: (mobileW * 4) / 100,
                      fontFamily: Font.FontSemiBold,
                      color: Colors.whiteColor,
                    }}
                  >
                    {Lang_chg.update_password[config.language]}
                  </Text>
                </LinearGradient>
              </TouchableOpacity>
            </View>
          </KeyboardAwareScrollView>
        </View>
      </SafeAreaView>
    );
  }
}
export default Changepassword;

const styles = StyleSheet.create({
  container: {
    flex: 1,
    //justifyContent: 'center',
    // alignItems: 'center',
    backgroundColor: Colors.whiteColor,
  },

  ViewText: {
    flexDirection: "row",
    width: (mobileW * 90) / 100,
    borderBottomColor: Colors.greyColor,
    borderBottomWidth: 1,
    alignSelf: "center",
    marginTop: (mobileW * 1) / 100,
    paddingBottom: (mobileW * 1) / 100,
    justifyContent: "center",
    alignItems: "center",
    borderRadius: (mobileW * 2.5) / 100,
    //padding: mobileW * 0.2 / 100,
    backgroundColor: "#fff",
  },
  textInputView: {
    width: "85%",
    backgroundColor: Colors.whiteColor,
    justifyContent: "center",
    paddingLeft: (mobileW * 1) / 100,
    alignSelf: "center",
    fontSize: Font.placeholdersize,
    borderRadius: (mobileW * 2) / 100,
    fontFamily: Font.placeholderstyle,
    paddingVertical: (mobileW * 1.5) / 100,
    color: Colors.black_color,
  },
  ImageView: {
    paddingVertical: (mobileW * 2) / 100,
    width: "8%",
    justifyContent: "center",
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
});
