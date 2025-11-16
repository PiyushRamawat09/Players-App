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
} from "../Provider/utilslib/Utils";
import Entypo from "react-native-vector-icons/Entypo";
import { KeyboardAwareScrollView } from "react-native-keyboard-aware-scroll-view";
import LinearGradient from "react-native-linear-gradient";
const windowWidth = Dimensions.get("window").width;
const windowHeight = Dimensions.get("window").height;

class DeleteAccount extends Component {
  constructor(props) {
    super(props);

    this.state = {
      message: "",
      user_id: "",
      type: "",
    };
  }
  componentDidMount() {
    consolepro.consolelog("iamdelete account");
  }
  submit_btn = async () => {
    if (config.app_status == 0) {
      this.props.navigation.navigate("Login");
      return false;
    } else {
      let { message } = this.state;
      let result = await localStorage.getItemString("user_id");
      consolepro.consolelog("result", result);
      let user_id_get = "";
      if (result != null) {
        if (result != null) {
          user_id_get = result;
        }
        this.setState({
          user_id: user_id_get,
        });
      }
      consolepro.consolelog({ message, user_id_get });
      //-----------------------message--------------
      if (message.trim().length <= 0) {
        msgProvider.toast(
          msgText.emptyDeleteReasonMessage[config.language],
          "center"
        );
        return false;
      }

      //-------------------api calling--------------

      let url = config.baseURL + "Delete_account.php";
      var data = new FormData();
      data.append("user_id", user_id_get);
      data.append("reason", message.trim());
      consolepro.consolelog("data", data);
      apifuntion
        .postApi(url, data)
        .then((obj) => {
          consolepro.consolelog("res_arr", obj);

          if (obj.success == "true") {
            localStorage.clear();
            setTimeout(() => {
              msgProvider.toast(obj.msg[config.language], "center");
              this.props.navigation.navigate("Login", {
                type: this.state.type,
              });
            }, 400);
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
    }
  };

  render() {
    return (
      <SafeAreaView style={styles.container}>
        <StatusBar
          hidden={false}
          // backgroundColor={Colors.back_color}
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
                {Lang_chg.delete_acc_txt[config.language]}
              </Text>
            </View>
            <View style={{ width: (mobileW * 10) / 100 }}></View>
          </View>
          <View
            style={{
              alignSelf: "center",
              marginTop: (mobileW * 1) / 100,
              backgroundColor: Colors.whiteColor,
              width: (mobileW * 100) / 100,
              borderTopLeftRadius: (mobileW * 5) / 100,
              borderTopRightRadius: (mobileW * 5) / 100,
            }}
          >
            <KeyboardAwareScrollView
              showsVerticalScrollIndicator={false}
              showsHorizontalScrollIndicator={false}
              contentContainerStyle={{ width: mobileW, flexGrow: 1 }}
              keyboardShouldPersistTaps="handled"
            >
              <View
                style={{
                  width: (mobileW * 90) / 100,
                  alignSelf: "center",
                  backgroundColor: Colors.whiteColor,
                }}
              >
                {/* message */}
                <Text
                  style={{
                    fontFamily: Font.FontSemiBold,
                    fontSize: (mobileW * 3.5) / 100,
                    color: Colors.lightBlck,
                    marginTop: (mobileW * 5) / 100,
                    marginLeft: (mobileW * 2) / 100,
                  }}
                >
                  {Lang_chg.message[config.language]}
                </Text>
                <View
                  style={{
                    width: (mobileW * 90) / 100,
                    borderRadius: 7,
                    flexDirection: "row",
                    marginTop: (mobileH * 1.5) / 100,
                    marginLeft: (mobileW * 3) / 100,
                  }}
                >
                  <View
                    style={{
                      width: (mobileW * 8) / 100,
                      marginTop:
                        Platform.OS == "android"
                          ? (mobileH * 1.5) / 100
                          : Font.NoteIosMarginTop,
                    }}
                  >
                    <Image
                      style={{ width: 16, height: 16, resizeMode: "contain" }}
                      source={localimag.NotePen}
                    ></Image>
                  </View>
                  <TextInput
                    style={{
                      width: (mobileW * 75) / 100,
                      fontSize: Font.placeholdersize,
                      fontFamily: Font.placeholderstyle,
                      //marginLeft: mobileW * 2 / 100,
                      height: 100,
                      textAlignVertical: "top",
                      color: Colors.black_color,
                    }}
                    multiline={true}
                    maxLength={250}
                    placeholderTextColor={Colors.placeholder_color}
                    placeholder={Lang_chg.entermsg[config.language]}
                    keyboardType="default"
                    returnKeyLabel="done"
                    returnKeyType="done"
                    ref={(input) => {
                      this.mobilefield = input;
                    }}
                    onSubmitEditing={() => {
                      Keyboard.dismiss();
                    }}
                    onFocus={() => {
                      this.setState({ errorno: 0, activeinput: 1 });
                    }}
                    onChangeText={(txt) => {
                      this.setState({ message: txt });
                    }}
                  />
                </View>
                <View
                  style={{
                    width: (mobileW * 90) / 100,
                    alignSelf: "center",
                    borderBottomWidth: 0.8,
                    borderBottomColor: Colors.greyColor,
                  }}
                ></View>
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
                      {Lang_chg.submit_txt[config.language]}
                    </Text>
                  </LinearGradient>
                </TouchableOpacity>
              </View>
            </KeyboardAwareScrollView>
          </View>
        </View>
      </SafeAreaView>
    );
  }
}
export default DeleteAccount;

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: Colors.white_color,
  },
  ViewText: {
    flexDirection: "row",
    width: (mobileW * 90) / 100,
    borderBottomColor: Colors.greyColor,
    borderBottomWidth: 1,
    alignSelf: "center",
    marginTop: (mobileW * 1) / 100,
    justifyContent: "center",
    alignItems: "center",
    borderRadius: (mobileW * 2.5) / 100,
    //padding: mobileW * 0.2 / 100,
    backgroundColor: "#fff",
  },
});
