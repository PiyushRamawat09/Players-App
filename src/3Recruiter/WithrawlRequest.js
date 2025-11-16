import React, { Component } from "react";
import {
  Modal,
  Text,
  Linking,
  Alert,
  RefreshControl,
  BackHandler,
  SafeAreaView,
  StatusBar,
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
  msgText,
  localStorage,
  apifuntion,
  msgTitle,
  consolepro,
  Lang_chg,
  Font,
  Colors,
  mobileH,
  mobileW,
  localimag,
  Cameragallery,
  mediaprovider,
} from "../Provider/utilslib/Utils";
import LinearGradient from "react-native-linear-gradient";
import { KeyboardAwareScrollView } from "react-native-keyboard-aware-scroll-view";

export default class WithrawlRequest extends Component {
  constructor(props) {
    super(props);
    this.state = {
      card_arr: "NA",

      user_account_id: "",
      description: "",
      ammount: "",

      refresh: false,
      delete_click_disable: false,
    };
    this._didFocusSubscription = props.navigation.addListener(
      "focus",
      (payload) =>
        BackHandler.addEventListener("hardwareBackPress", this.handleBackPress)
    );
  }
  componentDidMount() {
    this.get_card(1);
    this.props.navigation.addListener("focus", () => {
      this.get_card(0);
    });
  }

  //-------------------function for pull to reload---------------//

  _onRefresh = async () => {
    consolepro.consolelog("_onRefresh", "_onRefresh");
    this.setState({ refresh: true });
    setTimeout(() => {
      this.get_card(1);
    }, 500);
  };
  handleBackPress = () => {
    this.props.navigation.goBack();

    return true;
  };
  get_card = async (page) => {
    let user_details = await localStorage.getItemObject("user_arr");

    let user_id = user_details.user_id;

    let url = config.baseURL + "get_bank_account.php?user_id=" + user_id;

    consolepro.consolelog("url", url);

    apifuntion
      .getApi(url, page)
      .then((obj) => {
        if (obj.success == "true") {
          console.log("obj", obj);
          this.setState({
            card_arr: obj.bank_arr,

            user_account_id: obj.bank_arr.user_account_id,
            refresh: false,
          });
        } else {
          // if (obj.active_status == msgTitle.deactivate[config.language] || obj.msg[config.language] == msgTitle.usererr[config.language]) {
          //   usernotfound.loginFirst(this.props, obj.msg[config.language])
          // } else {
          msgProvider.alert(
            msgTitle.information[config.language],
            obj.msg[config.language],
            false
          );
          // }
          return false;
        }
      })
      .catch((error) => {
        console.log("-------- error ------- " + error);
      });
  };
  delete_click() {
    this.setState({ delete_click_disable: false });
    Alert.alert(
      "Delete",
      "Do you want to delete this card?",
      [
        {
          text: "NO",
        },
        {
          text: "YES",
          onPress: () => this.delete_click_card(),
        },
      ],
      { cancelable: false }
    );
  }
  delete_click_card = async () => {
    let user_details = await localStorage.getItemObject("user_arr");
    let user_id = user_details.user_id;

    let url = config.baseURL + "delete_bank_account.php";
    console.log("url", url);

    var data = new FormData();
    data.append("user_id", user_id);
    data.append("user_account_id", this.state.user_account_id);

    consolepro.consolelog("data", data);

    apifuntion
      .postApi(url, data)
      .then((obj) => {
        consolepro.consolelog("obj", obj);
        if (obj.success == "true") {
          setTimeout(() => {
            this.get_card(1);
          }, 500);
        } else {
          // if (obj.active_status == 0 || obj.msg == msgTitle.user_not_exist[config.language]) {
          //   setTimeout(() => {
          //     msgProvider.alert(msgTitle.information[config.language], obj.msg[config.language], false);
          //   }, 200)
          //   config.checkUserDeactivate(this.props.navigation)
          // } else {
          //   setTimeout(() => {
          msgProvider.alert(
            msgTitle.information[config.language],
            obj.msg[config.language],
            false
          );
          //   }, 200)
          // }
          return false;
        }
      })
      .catch((error) => {
        consolepro.consolelog("-------- error ------- " + error);
        this.setState({ loading: false });
      });
  };

  add_withdrawalrequest = async () => {
    let user_details1 = await localStorage.getItemObject("user_arr");
    // source={{ uri:config.baseURL+'stripe_payment/payment_url_subscription.php?user_id='+this.state.user_id+'&order_id=1&descriptor_suffix=Miksa&transfer_user_id=0&transfer_amount=0&amount='+this.state.subscription_amount+'&charge_type='+this.state.charge_type}}

    if (this.state.card_arr == "NA") {
      msgProvider.toast(msgText.addyouraccount[config.language], "center");
      return false;
    }
    if (this.state.ammount.length <= 0) {
      msgProvider.toast(
        msgText.emptywithdrawalammount[config.language],
        "center"
      );
      return false;
    }
    if (this.state.description.length <= 0) {
      msgProvider.toast(msgText.emptydescription[config.language], "center");
      return false;
    }

    let url = config.baseURL + "withdraw_request.php";
    var data = new FormData();
    data.append("user_id", user_details1.user_id);
    data.append("withdrawal_amount", this.state.ammount);
    data.append("account_no", this.state.card_arr.account_no);
    data.append("ifsc_code", this.state.card_arr.ifsc_code);
    data.append("description", this.state.description);

    consolepro.consolelog("url", url);
    consolepro.consolelog("dataaa", data);
    // return false;
    apifuntion
      .postApi(url, data)
      .then((obj) => {
        consolepro.consolelog("obj", obj);

        if (obj.success == "true") {
          consolepro.consolelog("obj", obj);
          this.props.navigation.goBack();
        } else {
          consolepro.consolelog("else");

          // if (obj.active_status == "0" || obj.msg[config.language] == Lang_chg.usernotexit[config.language]) {
          //     config.checkUserDeactivate(this.props.navigation)
          // }

          // else {
          msgProvider.alert(
            Lang_chg.information[config.language],
            obj.msg[config.language],
            false
          );
        }
        return false;
        // }
      })
      .catch((err) => {
        consolepro.consolelog("err", err);
      });
  };
  render() {
    return (
      <SafeAreaView
        style={{
          backgroundColor: Colors.whiteColor,
          flex: 1,
        }}
      >
        <StatusBar
          hidden={false}
          backgroundColor={Colors.whiteColor}
          translucent={false}
          barStyle="dark-content"
          networkActivityIndicatorVisible={true}
        />
        {/* =============== header Start ================ */}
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
            {Lang_chg.WithrawlRequest_txt[config.language]}
          </Text>
          <Image
            style={{
              height: (mobileW * 6) / 100,
              width: (mobileW * 6) / 100,
              borderRadius: (mobileW * 5) / 100,
            }}
          ></Image>
        </View>
        {/*============= MAin Content =============*/}
        <KeyboardAwareScrollView
          refreshControl={
            <RefreshControl
              refreshing={this.state.refresh}
              onRefresh={this._onRefresh}
              tintColor={Colors.themecolor}
              colors={[Colors.themecolor]}
            />
          }
          showsVerticalScrollIndicator={false}
          style={{
            marginTop: (mobileW * 2) / 100,
            marginBottom: (mobileW * 2) / 100,
          }}
          contentContainerStyle={{
            width: (mobileW * 90) / 100,
            alignSelf: "center",
          }}
        >
          {this.state.card_arr == "NA" && (
            <TouchableOpacity
              //   onPress={()=>this.ContinueShow(this.state.showContinueButton)}
              onPress={() => this.props.navigation.navigate("AddBankAccount")}
              style={[
                styles.Email_pass_box1,
                {
                  width: (mobileW * 90) / 100,
                  alignSelf: "center",
                  justifyContent: "center",
                  backgroundColor: Colors.LightGreen,
                },
              ]}
            >
              <Text
                style={{
                  color: Colors.DarkGreen,
                  alignSelf: "center",
                  // backgroundColor:"red",
                  fontFamily: Font.FontBold,
                  fontSize: (mobileW * 4) / 100,
                }}
                editable={this.state.email_edit}
              >
                {Lang_chg.yourAccount_txt[config.language]}
              </Text>
            </TouchableOpacity>
          )}

          {this.state.card_arr != "NA" && (
            <View style={styles.chefView}>
              <View
                style={{
                  width: (mobileW * 95) / 100,
                  marginHorizontal: (mobileW * 1) / 100,
                }}
              >
                <View
                  style={{ flexDirection: "row", width: (mobileW * 95) / 100 }}
                >
                  <Text
                    style={{
                      fontSize: (mobileW * 4) / 100,
                      fontFamily: Font.FontBold,
                      color: Colors.themecolor,
                      width: (mobileW * 70) / 100,
                      // paddingVertical:mobileW*1/100
                    }}
                  >
                    {this.state.card_arr.name}
                  </Text>

                  <View
                    style={{
                      flexDirection: "row",
                      width: (mobileW * 15) / 100,
                      justifyContent: "space-between",
                    }}
                  >
                    <TouchableOpacity
                      onPress={() => {
                        this.props.navigation.navigate("EditBackAccount");
                      }}
                      style={{
                        height: (mobileW * 6.5) / 100,
                        width: (mobileW * 6.5) / 100,
                        backgroundColor: Colors.whiteColor,
                        borderRadius: (mobileW * 6.5) / 100,
                        alignItems: "center",
                        justifyContent: "center",
                        elevation: 5,
                        shadowColor: "#000",
                        shadowOffset: { width: 0, height: 0 },
                        shadowOpacity: 0.2,
                        shadowRadius: 5,
                      }}
                    >
                      <Image
                        resizeMode="contain"
                        style={{
                          height: (mobileW * 3.5) / 100,
                          width: (mobileW * 3.5) / 100,
                          alignSelf: "center",
                        }}
                        source={localimag.NotePen}
                      />
                    </TouchableOpacity>
                    <TouchableOpacity
                      onPress={() => {
                        this.setState({ delete_click_disable: true }),
                          this.delete_click();
                      }}
                      disabled={this.state.delete_click_disable}
                      style={{
                        height: (mobileW * 6.5) / 100,
                        width: (mobileW * 6.5) / 100,
                        backgroundColor: Colors.whiteColor,
                        borderRadius: (mobileW * 6.5) / 100,
                        alignItems: "center",
                        justifyContent: "center",
                        elevation: 5,
                        shadowColor: "#000",
                        shadowOffset: { width: 0, height: 0 },
                        shadowOpacity: 0.2,
                        shadowRadius: 5,
                      }}
                    >
                      <Image
                        resizeMode="cover"
                        style={{
                          height: (mobileW * 3.5) / 100,
                          width: (mobileW * 3.5) / 100,
                          alignSelf: "center",
                        }}
                        source={localimag.trash68}
                      />
                    </TouchableOpacity>
                  </View>
                </View>
                <Text
                  style={{
                    fontSize: (mobileW * 3.2) / 100,
                    fontFamily: Font.FontBold,
                    color: Colors.txtintxt_color,
                    width: (mobileW * 65) / 100,
                    paddingVertical: (mobileW * 0.5) / 100,
                  }}
                >
                  {this.state.card_arr.account_no}
                </Text>

                <Text
                  style={{
                    fontSize: (mobileW * 3.2) / 100,
                    fontFamily: Font.FontBold,
                    color: Colors.txtintxt_color,
                    width: (mobileW * 65) / 100,
                    paddingVertical: (mobileW * 0.5) / 100,
                  }}
                >
                  {Lang_chg.txt_ifsc_code[config.language]}:
                  {this.state.card_arr.ifsc_code}
                </Text>
              </View>
            </View>
          )}
          {this.state.card_arr != "NA" && (
            <View>
              <Text style={styles.Labeltxt}>
                {Lang_chg.withdrawal_amount[config.language]}
              </Text>
              <View style={styles.ViewText}>
                <View style={{ width: "8%" }}>
                  <Image
                    style={{
                      width: (mobileW * 4.5) / 100,
                      height: (mobileW * 4.5) / 100,
                      resizeMode: "contain",
                    }}
                    source={localimag.dollar_sign}
                  ></Image>
                </View>
                <TextInput
                  style={styles.TextInputStyle}
                  ref={(input) => {
                    this.textinput = input;
                  }}
                  onChangeText={(txt) => {
                    this.setState({ ammount: txt });
                  }}
                  maxLength={100}
                  keyboardType={"number-pad"}
                  returnKeyLabel="done"
                  returnKeyType="done"
                  onSubmitEditing={() => {
                    Keyboard.dismiss();
                  }}
                  placeholderTextColor={Colors.Grey2}
                  placeholder={
                    Lang_chg.enter_withdrawal_amount[config.language]
                  }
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
                {Lang_chg.Description[config.language]}
              </Text>
              <View
                style={{
                  width: (mobileW * 90) / 100,
                  borderRadius: 7,
                  flexDirection: "row",
                  marginTop: (mobileH * 0.5) / 100,
                }}
              >
                <View
                  style={{
                    width: "6%",
                    marginLeft: (mobileW * 2) / 100,
                    marginTop:
                      Platform.OS == "android"
                        ? (mobileH * 1.5) / 100
                        : Font.NoteIosMarginTop,
                  }}
                >
                  <Image
                    style={{
                      width: (mobileW * 4) / 100,
                      height: (mobileW * 4) / 100,
                      marginLeft: (-mobileW * 0.5) / 100,
                      resizeMode: "contain",
                    }}
                    source={localimag.NotePen}
                  ></Image>
                </View>
                <TextInput
                  style={{
                    width: (mobileW * 70) / 100,
                    fontSize: (mobileW * 3.5) / 100,
                    fontFamily: Font.FontMedium,
                    marginLeft: (mobileW * 0.5) / 100,
                    height: 100,
                    textAlignVertical: "top",
                    color: Colors.black_color,
                  }}
                  multiline={true}
                  maxLength={250}
                  placeholderTextColor={Colors.GreyPlaceholder}
                  placeholder={Lang_chg.EnterDescription[config.language]}
                  value={this.state.about}
                  keyboardType="default"
                  returnKeyLabel="done"
                  returnKeyType="done"
                  ref={(input) => {
                    this.mobilefield = input;
                  }}
                  //   onSubmitEditing={() => { Keyboard.dismiss() }}
                  onFocus={() => {
                    this.setState({ errorno: 0, activeinput: 1 });
                  }}
                  onChangeText={(txt) => {
                    this.setState({ description: txt });
                  }}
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
                    this.add_withdrawalrequest();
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
                      {Lang_chg.sendSmall_txt[config.language]}
                    </Text>
                  </LinearGradient>
                </TouchableOpacity>
              </View>
            </View>
          )}
        </KeyboardAwareScrollView>
      </SafeAreaView>
    );
  }
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: Colors.whiteColor,
  },
  backButtons: {
    //backgroundColor:Colors.redColor,
    alignItems: "center",
    // height: mobileW * 8 / 100,
    width: (mobileW * 95) / 100,
    alignSelf: "center",
    marginTop: (mobileW * 4) / 100,
    flexDirection: "row",
    justifyContent: "space-between",
  },
  chefView: {
    backgroundColor: Colors.whiteColor,
    paddingHorizontal: (mobileW * 2) / 100,
    alignSelf: "center",
    marginTop: (mobileW * 3) / 100,
    width: (mobileW * 90) / 100,
    justifyContent: "space-between",
    flexDirection: "row",
    paddingVertical: (mobileW * 4) / 100,
    shadowOpacity: 0.3,
    shadowColor: "black",
    shadowOffset: { width: 1, height: 1 },
    elevation: 2,
    borderRadius: (mobileW * 2) / 100,
  },
  mainheader: {
    height: (mobileW * 15) / 100,
    width: (mobileW * 100) / 100,
    alignItems: "center",
    justifyContent: "space-between",
    flexDirection: "row",
    paddingHorizontal: (mobileW * 2) / 100,
    backgroundColor: Colors.themecolor,
  },
  Email_pass_box1: {
    backgroundColor: Colors.logintextinputcolor,
    borderRadius: (mobileW * 7) / 100,
    height: (mobileW * 14) / 100,
    width: (mobileW * 90) / 100,
    alignSelf: "center",
    // backgroundColor:"blue",
    marginTop: (mobileW * 4) / 100,
    flexDirection: "row",
    alignItems: "center",
  },
  textView: {
    // height: mobileW * 14 / 100,
    width: (mobileW * 82) / 100,
    paddingVertical: (mobileW * 3) / 100,
    // alignSelf: "center",
    marginLeft: (mobileW * 10.7) / 100,
    //  backgroundColor:"blue",
    marginTop: (mobileW * 2) / 100,
  },
  SliderView: {
    backgroundColor: Colors.whiteColor,
    borderRadius: (mobileW * 4) / 100,
    height: (mobileW * 20) / 100,
    width: (mobileW * 90) / 100,
    alignSelf: "center",
    marginTop: (mobileW * 5) / 100,
    alignItems: "center",
    justifyContent: "center",
    elevation: 3,
    shadowOffset: { width: 0 },
    shadowColor: "#000",
    shadowOpacity: 0.1,
  },
  signUpButton1: {
    //backgroundColor:Colors.redColor,
    alignItems: "center",
    height: (mobileW * 12) / 100,
    width: (mobileW * 80) / 100,
    alignSelf: "center",
    marginTop: (mobileW * 8) / 100,
    flexDirection: "row",
    justifyContent: "center",
  },
  //===================Modal Style============
  header: {
    height: (mobileW * 15) / 100,
    width: (mobileW * 100) / 100,
    alignItems: "center",
    justifyContent: "space-between",
    flexDirection: "row",
    paddingHorizontal: (mobileW * 5) / 100,
    backgroundColor: Colors.themecolor,
  },
  Email_pass_box11: {
    borderBottomWidth: (mobileW * 0.4) / 100,
    borderBottomColor: Colors.bordercolor,
    //height: mobileW * 14 / 100,
    width: (mobileW * 80) / 100,
    alignSelf: "center",
    marginTop: (mobileW * 3) / 100,
    flexDirection: "row",
    paddingVertical: (mobileW * 4) / 100,
    paddingHorizontal: (mobileW * 0.5) / 100,
  },
  signUpButton2: {
    //backgroundColor:Colors.redColor,
    alignItems: "center",
    height: (mobileW * 12) / 100,
    width: (mobileW * 80) / 100,
    alignSelf: "center",
    bottom: 0,
    position: "absolute",
    marginBottom: (mobileW * 5) / 100,
    flexDirection: "row",
    justifyContent: "center",
  },
  Email_pass_box2: {
    backgroundColor: Colors.whiteColor,
    height: (mobileW * 13) / 100,
    width: (mobileW * 100) / 100,
    alignSelf: "center",
    flexDirection: "row",
    elevation: 3,
    shadowOffset: { width: 0 },
    shadowColor: "#000",
    shadowOpacity: 0.1,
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
