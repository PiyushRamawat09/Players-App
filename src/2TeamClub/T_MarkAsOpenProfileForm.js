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
  Platform,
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

class T_MarkAsOpenProfileForm extends Component {
  _didFocusSubscription;
  _willBlurSubscription;

  constructor(props) {
    super(props);
    this.state = {
      transfer_note: "",
      transfer_price: "",
      transfer_per: "",
      player_id: this.props.route.params.player_id,
    };
  }

  componentDidMount() {
    consolepro.consolelog("iam create password");
    consolepro.consolelog("player_id0", this.state.player_id);
  }
  mark_as_open_profile = async () => {
    let { transfer_note, transfer_price, transfer_per, player_id } = this.state;
    consolepro.consolelog({
      transfer_note,
      transfer_price,
      transfer_per,
      player_id,
    });

    let result = await localStorage.getItemString("user_id");
    let user_id_get = "";
    if (result != null) {
      user_id_get = result;
      this.setState({ user_id: result });
    }
    let url = "";

    if (transfer_price == "") {
      msgProvider.toast(
        msgText.empty_transfer_price[config.language],
        "center"
      );
      return false;
    }
    if (transfer_per == "") {
      msgProvider.toast(msgText.empty_sallery_per[config.language], "center");
      return false;
    }
    if (transfer_note == "") {
      msgProvider.toast(msgText.emptyMessage[config.language], "center");
      return false;
    }

    url = config.baseURL + "club_open_profile.php";

    var data = new FormData();
    data.append("user_id", user_id_get);
    data.append("player_id", player_id);
    data.append("transfer_price", transfer_price);
    data.append("transfer_percentage", transfer_per);
    data.append("note", transfer_note);

    consolepro.consolelog("url", url);
    consolepro.consolelog("data", data);
    // return false;
    apifuntion
      .postApi(url, data)
      .then((obj) => {
        consolepro.consolelog(obj);
        if (obj.success == "true") {
          consolepro.consolelog("obj", obj);

          this.props.navigation.goBack();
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
        msgProvider.alert(
          msgTitle.internet[config.language],
          msgText.networkconnection[config.language],
          false
        );
      });
  };
  render() {
    return (
      <View style={styles.container}>
        <SafeAreaView style={{}}>
          <StatusBar
            hidden={false}
            backgroundColor={Colors.whiteColor}
            translucent={false}
            barStyle="dark-content"
            networkActivityIndicatorVisible={true}
          />
          {/* header start */}
          <View
            style={{
              width: (mobileW * 100) / 100,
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
                style={{
                  height: (mobileW * 4.5) / 100,
                  width: (mobileW * 4.5) / 100,
                  alignSelf: "center",
                }}
                source={localimag.BackArrow}
              ></Image>
            </TouchableOpacity>
            <View style={{ width: (mobileW * 80) / 100, alignSelf: "center" }}>
              <Text
                style={{
                  fontSize: (mobileW * 4.5) / 100,
                  fontFamily: Font.FontBold,
                  color: Colors.black_color,
                  marginTop: (mobileH * 0.5) / 100,
                  textAlign: "center",
                }}
              >
                {Lang_chg.Details[config.language]}
              </Text>
            </View>
            <View
              style={{ width: (mobileW * 10) / 100, alignSelf: "center" }}
            ></View>
          </View>
          {/* header end */}

          <KeyboardAwareScrollView
            showsVerticalScrollIndicator={false}
            showsHorizontalScrollIndicator={false}
            contentContainerStyle={{
              width: mobileW,
              // paddingBottom: mobileH * 30 / 100
            }}
            keyboardShouldPersistTaps="handled"
          >
            {/* ====================for text view============= */}

            <View
              style={{
                width: (mobileW * 90) / 100,
                alignSelf: "center",
                marginTop: (mobileW * 1) / 100,
                borderTopLeftRadius: (mobileW * 18) / 100,
                // bottom: 35,
              }}
            >
              {/* =====trasnsfer price==== */}
              <Text style={styles.Labeltxt}>
                {Lang_chg.TransferPrice[config.language]}
              </Text>
              <View
                style={[
                  styles.ViewText,
                  {
                    alignItems: "center",
                    paddingVertical:
                      config.device_type == "ios" ? (mobileH * 0.5) / 100 : 0,
                  },
                ]}
              >
                <View style={{ width: "5%" }}>
                  <Text
                    style={{
                      color: Colors.black_color,
                      fontFamily: Font.FontSemiBold,
                      fontSize: (mobileW * 3.3) / 100,
                    }}
                  >
                    {"$"}
                  </Text>
                </View>
                <TextInput
                  //value={"" + this.state.Price + ""}
                  style={styles.TextInputStyle}
                  ref={(input) => {
                    this.textinput = input;
                  }}
                  onChangeText={(txt) => {
                    this.setState({ transfer_price: txt });
                  }}
                  maxLength={15}
                  keyboardType={"number-pad"}
                  returnKeyLabel="done"
                  returnKeyType="done"
                  onSubmitEditing={() => {
                    Keyboard.dismiss();
                  }}
                  placeholderTextColor={Colors.GreyPlaceholder}
                  placeholder={Lang_chg.Enter_TransferPrice[config.language]}
                />
              </View>
              <View
                style={{
                  width: "100%",
                  alignSelf: "center",
                  borderBottomWidth: 0.8,
                  borderBottomColor: Colors.Black,
                }}
              ></View>
              {/* ===============transfer percentage======= */}
              <Text style={styles.Labeltxt}>
                {Lang_chg.TransferPercentage[config.language]}
              </Text>
              <View
                style={{
                  flexDirection: "row",
                  width: (mobileW * 88) / 100,

                  alignItems: "center",
                  // alignItems: 'center',
                  padding: (mobileW * 0.2) / 100,
                }}
              >
                <View
                  style={{
                    width: "5%",
                    alignItems: "center",
                    paddingVertical:
                      config.device_type == "ios" ? (mobileH * 1) / 100 : 0,
                  }}
                >
                  <Image
                    style={{
                      width: (mobileW * 3) / 100,
                      height: (mobileW * 3) / 100,
                      resizeMode: "contain",
                      marginTop: (mobileH * 0.6) / 100,
                      marginBottom: (mobileH * 0.4) / 100,
                    }}
                    source={localimag.percentageIcon}
                  ></Image>
                </View>
                <TextInput
                  //value={"" + this.state.salary + ""}
                  style={{
                    width: "95%",
                    color: Colors.black_color,
                    justifyContent: "center",
                    paddingLeft: (mobileW * 1.5) / 100,
                    alignSelf: "center",
                    fontSize: (mobileW * 3) / 100,
                    fontFamily: Font.FontMedium,
                    paddingTop:
                      config.device_type == "ios" ? (mobileW * 1) / 100 : 0,
                    paddingBottom:
                      config.device_type == "ios"
                        ? (mobileW * 0.3) / 100
                        : (mobileW * 2) / 100,
                  }}
                  ref={(input) => {
                    this.textinput = input;
                  }}
                  onChangeText={(txt) => {
                    this.setState({ transfer_per: txt });
                  }}
                  maxLength={15}
                  keyboardType={"number-pad"}
                  returnKeyLabel="done"
                  returnKeyType="done"
                  onSubmitEditing={() => {
                    Keyboard.dismiss();
                  }}
                  placeholderTextColor={Colors.GreyPlaceholder}
                  placeholder={Lang_chg.Enter_Salary_How[config.language]}
                />
              </View>
              <View
                style={{
                  width: "100%",
                  alignSelf: "center",
                  borderBottomWidth: 0.8,
                  borderBottomColor: Colors.Black,
                }}
              ></View>
              {/* ===============note======= */}
              <Text style={styles.Labeltxt}>
                {Lang_chg.Note[config.language]}
              </Text>
              <View style={styles.ViewText}>
                <View style={{ width: "5%" }}>
                  <Image
                    style={{
                      width: (mobileW * 4) / 100,
                      height: (mobileW * 4) / 100,
                      resizeMode: "contain",
                      marginTop:
                        Platform.OS == "android"
                          ? (mobileH * 1.1) / 100
                          : Font.NoteIosMarginTop,
                    }}
                    source={localimag.NotePen}
                  ></Image>
                </View>
                <TextInput
                  //value={"" + this.state.note + ""}
                  style={[
                    styles.TextInputStyle,
                    { height: 120, textAlignVertical: "top" },
                  ]}
                  ref={(input) => {
                    this.textinput = input;
                  }}
                  onChangeText={(txt) => {
                    this.setState({ transfer_note: txt });
                  }}
                  maxLength={250}
                  keyboardType={"default"}
                  returnKeyLabel="done"
                  returnKeyType="done"
                  onSubmitEditing={() => {
                    Keyboard.dismiss();
                  }}
                  placeholderTextColor={Colors.GreyPlaceholder}
                  placeholder={Lang_chg.Note[config.language]}
                  multiline={true}
                />
              </View>
              <View
                style={{
                  width: "100%",
                  alignSelf: "center",
                  borderBottomWidth: 0.8,
                  borderBottomColor: Colors.Black,
                }}
              ></View>

              {/* ==============================for button text============== */}
              <TouchableOpacity
                onPress={() => this.mark_as_open_profile()}
                activeOpacity={0.7}
              >
                <LinearGradient
                  style={[
                    styles.LinearButton,
                    { marginTop: (mobileH * 6) / 100 },
                  ]}
                  start={{ x: 1, y: 0 }}
                  end={{ x: 1, y: 1 }}
                  colors={[Colors.ButtonGreen, Colors.ButtonYellow]}
                >
                  <Text style={styles.Buttontxt}>
                    {Lang_chg.Send[config.language]}
                  </Text>
                </LinearGradient>
              </TouchableOpacity>
            </View>
          </KeyboardAwareScrollView>
        </SafeAreaView>
      </View>
    );
  }
}
export default T_MarkAsOpenProfileForm;

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: Colors.whiteColor,
  },
  Labeltxt: {
    fontSize: (mobileW * 3.3) / 100,
    fontFamily: Font.FontSemiBold,
    color: Colors.lightBlck,
    marginTop: (mobileW * 6) / 100,
    marginLeft: (mobileW * 1) / 100,
  },
  LinearButton: {
    paddingHorizontal: (mobileW * 2) / 100,
    paddingVertical: (mobileH * 0.6) / 100,
    alignSelf: "center",
    justifyContent: "center",
    alignItems: "center",
    borderRadius: (mobileW * 8) / 100,
  },
  ViewText: {
    flexDirection: "row",
    width: (mobileW * 88) / 100,
    alignSelf: "center",
    justifyContent: "center",
    // alignItems: 'center',
    padding: (mobileW * 0.2) / 100,
  },
  TextInputStyle: {
    width: "95%",
    color: Colors.black_color,
    justifyContent: "center",
    paddingLeft: (mobileW * 1.5) / 100,
    alignSelf: "center",
    fontSize: (mobileW * 3) / 100,
    fontFamily: Font.FontMedium,
    paddingVertical: (mobileW * 2) / 100,
    // backgroundColor:'red'
  },
  LinearButton: {
    width: (mobileW * 90) / 100,
    paddingVertical: (mobileW * 3.5) / 100,
    alignSelf: "center",
    justifyContent: "center",
    alignItems: "center",
    borderRadius: (mobileW * 8) / 100,
  },
  Buttontxt: {
    fontSize: (mobileW * 4) / 100,
    fontFamily: Font.FontBold,
    color: Colors.whiteColor,
  },
});
