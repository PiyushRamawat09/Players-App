import React, { Component } from "react";
import {
  Text,
  BackHandler,
  SafeAreaView,
  StatusBar,
  FlatList,
  Alert,
  View,
  StyleSheet,
  Keyboard,
  TouchableOpacity,
  Image,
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
  firebaseprovider,
} from "./Provider/utilslib/Utils";
import Fontisto from "react-native-vector-icons/Fontisto";
import { KeyboardAwareScrollView } from "react-native-keyboard-aware-scroll-view";
import { ImageBackground } from "react-native";
import LinearGradient from "react-native-linear-gradient";
export default class EditBackAccount extends Component {
  constructor(props) {
    super(props);
    this.state = {
      account_no: "",
      ifsc_code: "",
      account_name: "",
      refresh: false,
      withdrwal_fee: "",
    };
    this._didFocusSubscription = props.navigation.addListener(
      "focus",
      (payload) =>
        BackHandler.addEventListener("hardwareBackPress", this.handleBackPress)
    );
  }

  async componentDidMount() {
    this.props.navigation.addListener("focus", () => {
      // this.getUserDetails();
      this.getValue(0);
    });
    this.getValue(1);
  }
  handleBackPress = () => {
    this.props.navigation.goBack();
    return true;
  };
  getValue = async (status) => {
    consolepro.consolelog("hello");
    var result = await localStorage.getItemString("user_id");
    var user_id = result;
    consolepro.consolelog("user_id", user_id);
    let url = config.baseURL + "get_bank_account.php?user_id=" + user_id;
    consolepro.consolelog("obj.url", url);
    apifuntion
      .getApi(url, status)
      .then((obj) => {
        if (obj.success == "true") {
          consolepro.consolelog("obj", obj);
          // return false
          this.setState({
            card_arr: obj.bank_arr,
            user_account_id: obj.bank_arr.user_account_id,
            account_name: obj.bank_arr.name,
            account_no: obj.bank_arr.account_no,
            ifsc_code: obj.bank_arr.ifsc_code,
            refresh: false,
          });
        } else {
          consolepro.consolelog("obj", obj);
          if (
            obj.active_status == 0 ||
            obj.msg[config.language] == Lang_chg.usernotexit[config.language]
          ) {
            config.checkUserDeactivate(this.props.navigation);
          } else {
            msgProvider.alert(
              Lang_chg.information[config.language],
              obj.msg[config.language],
              false
            );
          }
          return false;
        }
      })
      .catch((err) => {
        consolepro.consolelog("err", err);
      });
  };

  addBank = async () => {
    consolepro.consolelog("hello");
    var result = await localStorage.getItemString("user_id");
    var user_id = result;
    consolepro.consolelog("user_id", user_id);
    let { account_no, ifsc_code, account_name } = this.state;
    consolepro.consolelog({ account_no, ifsc_code, account_name });
    if (account_no.trim().length <= 0) {
      msgProvider.toast(msgText.emptyAccount[config.language], "center");
      return false;
    }
    if (ifsc_code.trim().length <= 0) {
      msgProvider.toast(msgText.emptyIfsc[config.language], "center");
      return false;
    }
    if (account_name.trim().length <= 0) {
      msgProvider.toast(msgText.emptyAccountName[config.language], "center");
      return false;
    }

    let url = config.baseURL + "add_edit_bank_account.php";
    var data = new FormData();
    data.append("user_id", user_id);
    data.append("account_no", account_no);
    data.append("ifsc_code", ifsc_code);
    data.append("bank_account_name", account_name);

    consolepro.consolelog("data", data);
    consolepro.consolelog("url", url);

    // return false
    apifuntion
      .postApi(url, data)
      .then((obj) => {
        consolepro.consolelog("user_arr", obj);

        if (obj.success == "true") {
          setTimeout(() => {
            this.props.navigation.goBack();
          }, 500);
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
  };

  render() {
    return (
      <View style={styles.container}>
        <SafeAreaView style={{ backgroundColor: Colors.whiteColor }} />
        <StatusBar
          hidden={false}
          backgroundColor={Colors.whiteColor}
          translucent={false}
          barStyle="dark-content"
          networkActivityIndicatorVisible={true}
        />
        {/* ---------header start------------- */}

        <View
          style={{
            flexDirection: "row",
            justifyContent: "space-between",
            width: (mobileW * 90) / 100,
            height: (mobileW * 11) / 100,
            alignSelf: "center",
            marginTop: (mobileW * 2) / 100,
          }}
        >
          <TouchableOpacity
            activeOpacity={1}
            onPress={() => this.props.navigation.goBack()}
          >
            <Image
              style={{
                height: (mobileW * 5) / 100,
                width: (mobileW * 5) / 100,
                borderRadius: (mobileW * 5) / 100,
              }}
              source={localimag.BackArrow}
            ></Image>
          </TouchableOpacity>
          <Text
            style={{
              fontSize: (mobileW * 4.5) / 100,
              fontFamily: Font.FontBold,
              color: Colors.black_color,
            }}
          >
            {Lang_chg.edit_account[config.language]}
          </Text>
          <Image
            style={{
              height: (mobileW * 6) / 100,
              width: (mobileW * 6) / 100,
              borderRadius: (mobileW * 5) / 100,
            }}
          ></Image>
        </View>
        {/* ---------header end------------- */}
        <KeyboardAwareScrollView
          showsVerticalScrollIndicator={false}
          showsHorizontalScrollIndicator={false}
          contentContainerStyle={{
            width: (mobileW * 90) / 100,
            alignSelf: "center",
          }}
          keyboardShouldPersistTaps="handled"
        >
          <Text style={styles.Labeltxt}>
            {Lang_chg.txt_account_no[config.language]}
          </Text>
          <View style={styles.ViewText}>
            {/* <View style={{ width: '8%', }}>
                            <Image style={{ width: mobileW * 4.5 / 100, height: mobileW * 4.5 / 100, resizeMode: 'contain', }}
                                source={localimag.dollar_sign}>
                            </Image>
                        </View> */}
            <TextInput
              style={styles.TextInputStyle}
              ref={(input) => {
                this.textinput = input;
              }}
              onChangeText={(txt) => {
                this.setState({ account_no: txt });
              }}
              maxLength={16}
              keyboardType={"number-pad"}
              returnKeyLabel="done"
              returnKeyType="done"
              onSubmitEditing={() => {
                Keyboard.dismiss();
              }}
              placeholderTextColor={Colors.Grey2}
              placeholder={Lang_chg.enter_account_no[config.language]}
              value={"" + this.state.account_no + ""}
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

          {/* ---------------------------ifsc code-------------- */}

          <Text style={styles.Labeltxt}>
            {Lang_chg.txt_ifsc_code[config.language]}
          </Text>
          <View style={styles.ViewText}>
            {/* <View style={{ width: '8%', }}>
                            <Image style={{ width: mobileW * 4.5 / 100, height: mobileW * 4.5 / 100, resizeMode: 'contain', }}
                                source={localimag.dollar_sign}>
                            </Image>
                        </View> */}
            <TextInput
              style={styles.TextInputStyle}
              ref={(input) => {
                this.textinput = input;
              }}
              onChangeText={(txt) => {
                this.setState({ ifsc_code: txt });
              }}
              maxLength={11}
              keyboardType={"default"}
              returnKeyLabel="done"
              returnKeyType="done"
              onSubmitEditing={() => {
                Keyboard.dismiss();
              }}
              placeholderTextColor={Colors.Grey2}
              placeholder={Lang_chg.enter_ifsc_code[config.language]}
              value={"" + this.state.ifsc_code + ""}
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

          {/* --------------------account name---------------- */}
          <Text style={styles.Labeltxt}>
            {Lang_chg.account_name_txt[config.language]}
          </Text>
          <View style={styles.ViewText}>
            <TextInput
              style={styles.TextInputStyle}
              ref={(input) => {
                this.textinput = input;
              }}
              onChangeText={(txt) => {
                this.setState({ account_name: txt });
              }}
              maxLength={100}
              keyboardType={"default"}
              returnKeyLabel="done"
              returnKeyType="done"
              onSubmitEditing={() => {
                Keyboard.dismiss();
              }}
              placeholderTextColor={Colors.Grey2}
              placeholder={Lang_chg.enter_account_name_txt[config.language]}
              value={"" + this.state.account_name + ""}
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
                this.addBank();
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
    );
  }
}
const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: Colors.whiteColor,
    paddingBottom: (mobileW * 10) / 100,
  },
  inptTxt: {
    width: (mobileW * 80) / 100,
    // paddingVertical: mobileH * 1.5 / 100,
    fontSize: (mobileW * 3.8) / 100,
    paddingLeft: (mobileW * 3) / 100,
    height: (mobileH * 6.8) / 100,
    fontFamily: Font.FontRegular,
    // backgroundColor:'red'
  },
  Labeltxt: {
    fontSize: (mobileW * 3.5) / 100,
    fontFamily: Font.FontSemiBold,
    color: Colors.lightBlck,
    marginTop: (mobileW * 6) / 100,
  },
  ViewText: {
    flexDirection: "row",
    width: (mobileW * 88) / 100,
    alignSelf: "center",
    // justifyContent: 'center',
    alignItems: "center",
    padding: (mobileW * 0.2) / 100,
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
});
