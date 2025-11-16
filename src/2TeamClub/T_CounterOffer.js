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

class T_CounterOffer extends Component {
  _didFocusSubscription;
  _willBlurSubscription;

  constructor(props) {
    super(props);
    this.state = {
      transfer_price_club: "",
      transfer_owner_percentege_club: "",
      transfer_note_club: "",
      open_profile_id: this.props.route.params.open_profile_id,
    };
  }

  componentDidMount() {
    consolepro.consolelog("iam create password");
  }
  sendRequest = async () => {
    let user_id = await localStorage.getItemString("user_id");
    let {
      transfer_price_club,
      transfer_owner_percentege_club,
      transfer_note_club,
    } = this.state;
    consolepro.consolelog({
      transfer_price_club,
      transfer_owner_percentege_club,
      transfer_note_club,
    });
    if (transfer_price_club == "") {
      msgProvider.toast(
        msgText.empty_transfer_price[config.language],
        "center"
      );
      return false;
    }
    if (transfer_owner_percentege_club == "") {
      msgProvider.toast(msgText.empty_transfer_per[config.language], "center");
      return false;
    }
    if (transfer_note_club.trim().length <= 0) {
      msgProvider.toast(msgText.emptyMessage[config.language], "center");
      return false;
    }

    this.setState({ user_id: user_id });
    if (user_id != null) {
      let url = config.baseURL + "club_to_club_send_proposal.php";

      var data = new FormData();
      data.append("user_id", user_id);
      data.append("proposal_status", 5); //4=send request , 5 = counter offer
      data.append("open_profile_id", this.state.open_profile_id);
      data.append("transfer_price_club", transfer_price_club);
      data.append(
        "transfer_owner_percentege_club",
        transfer_owner_percentege_club
      );
      data.append("transfer_note_club", transfer_note_club.trim());

      consolepro.consolelog("url", url);
      consolepro.consolelog("data", data);

      apifuntion
        .postApi(url, data)
        .then((obj) => {
          consolepro.consolelog("obj", obj);

          if (obj.success == "true") {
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
        });
    }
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
              marginTop: (mobileW * 3) / 100,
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
                {Lang_chg.CounterOffer[config.language]}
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
              <View style={[styles.ViewText, { alignItems: "center" }]}>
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
                  style={[
                    styles.TextInputStyle,
                    { marginLeft: (-mobileW * 1) / 100 },
                  ]}
                  ref={(input) => {
                    this.textinput = input;
                  }}
                  onChangeText={(txt) => {
                    this.setState({ transfer_price_club: txt });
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
              <View style={[styles.ViewText, { alignItems: "center" }]}>
                <View style={{ width: "5%" }}>
                  <Image
                    style={{
                      width: (mobileW * 3) / 100,
                      height: (mobileW * 3) / 100,
                      resizeMode: "contain",
                      marginTop: (mobileH * 0.7) / 100,
                    }}
                    source={localimag.percentageIcon}
                  ></Image>
                </View>
                <TextInput
                  //value={"" + this.state.salary + ""}
                  style={[
                    styles.TextInputStyle,
                    { paddingTop: (mobileH * 2) / 100 },
                  ]}
                  ref={(input) => {
                    this.textinput = input;
                  }}
                  onChangeText={(txt) => {
                    this.setState({ transfer_owner_percentege_club: txt });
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
                          : (mobileH * 0.5) / 100,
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
                    this.setState({ transfer_note_club: txt });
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
                onPress={() => this.sendRequest()}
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
export default T_CounterOffer;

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
    paddingBottom: (mobileW * 2) / 100,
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
