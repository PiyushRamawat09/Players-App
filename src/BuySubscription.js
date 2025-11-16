import React, { Component } from "react";
import {
  Alert,
  Text,
  StyleSheet,
  View,
  KeyboardAvoidingView,
  Image,
  TouchableOpacity,
  BackHandler,
  SafeAreaView,
  StatusBar,
  ImageBackground,
  Modal,
  TextInput,
  Keyboard,
  FlatList,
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
} from "./Provider/utilslib/Utils";
import { KeyboardAwareScrollView } from "react-native-keyboard-aware-scroll-view";
import LinearGradient from "react-native-linear-gradient";

export default class BuySubscription extends Component {
  _didFocusSubscription;
  _willBlurSubscription;
  constructor(props) {
    super(props);
    this.state = {
      pagenev: this.props.route.params.pagenev,
      status: false,
      user_subscription_id: "",
      subscription_id: "",
      subscription_start_date: "",
      subscription_end_date: "",
      amount: "",
      subscription_arr: "",
      user_type: "",
      user_id: "",
    };
  }

  componentDidMount() {
    consolepro.consolelog("pagenev", this.state.pagenev);
    this.getsubcription_details();
  }

  getsubcription_details = async (page) => {
    let result = await localStorage.getItemObject("user_arr");
    if (result != null) {
      this.setState({ user_id: result.user_id, user_type: result.user_type });
    }
    let url =
      config.baseURL +
      "get_player_subscription_history.php?user_id=" +
      result.user_id;

    consolepro.consolelog("url", url);
    apifuntion
      .getApi(url, page)
      .then((obj) => {
        consolepro.consolelog(obj);
        if (obj.success == "true") {
          consolepro.consolelog("obj", obj);
          this.setState({ refresh: false });
          var subscription_arr = obj.subscription_arr;
          if (obj.subscription_arr != "NA") {
            let data = obj.subscription_arr[0];

            this.setState({
              // password_hide: false
              user_subscription_id: data.user_subscription_id,
              subscription_id: data.subscription_id,
              subscription_start_date: data.subscription_start_date,
              subscription_end_date: data.subscription_end_date,
              amount: data.amount,
              subscription_arr: data,
            });
          }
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
        msgProvider.alert(
          msgTitle.internet[config.language],
          msgText.networkconnection[config.language],
          false
        );
      });
  };
  navigate_according_to_user_type = () => {
    this.setState({ status: false });
    let user_type = this.state;
    consolepro.consolelog("user_type", user_type);
    if (user_type == 2) {
      this.props.navigation.navigate("TeamHome");
    }
    if (user_type == 3) {
      this.props.navigation.navigate("R_Profile");
    }
  };

  render() {
    return (
      <View style={styles.container}>
        <View style={{ justifyContent: "center" }}>
          <Modal visible={this.state.status}>
            <View style={{ backgroundColor: "#11150a", flex: 1 }}>
              <View
                style={{
                  alignItems: "center",
                  marginTop: (mobileH * 4.5) / 100,
                  width: (mobileW * 62) / 100,
                  justifyContent: "center",
                  alignSelf: "center",
                  marginTop: (mobileH * 40) / 100,
                }}
              >
                <Image
                  source={localimag.RoundCheck}
                  style={{
                    height: (mobileW * 30) / 100,
                    width: (mobileW * 30) / 100,
                  }}
                />
                <Text
                  style={{
                    color: Colors.whiteColor,
                    fontSize: (mobileW * 4.5) / 100,
                    fontFamily: Font.FontSemiBold,
                    marginTop: (mobileH * 1.2) / 100,
                    textAlign: "center",
                  }}
                >
                  {Lang_chg.SuccesfullyBuySubscription[config.language]}
                </Text>

                {/* ----------button---------- */}
                <View
                  style={{
                    alignItems: "center",
                    alignSelf: "center",
                    marginTop: (mobileH * 2) / 100,
                  }}
                >
                  <TouchableOpacity
                    activeOpacity={0.7}
                    onPress={() => {
                      this.navigate_according_to_user_type();
                    }}
                  >
                    <LinearGradient
                      style={styles.LinearButton}
                      start={{ x: 1, y: 0 }}
                      end={{ x: 1, y: 1 }}
                      colors={[Colors.ButtonGreen, Colors.ButtonYellow]}
                    >
                      <Text style={styles.Buttontxt}>
                        {Lang_chg.Done[config.language]}
                      </Text>
                    </LinearGradient>
                  </TouchableOpacity>
                </View>
              </View>
            </View>
          </Modal>
          <ImageBackground
            blurRadius={2}
            style={styles.logo}
            source={localimag.iPhone}
          >
            <KeyboardAwareScrollView
              showsVerticalScrollIndicator={false}
              showsHorizontalScrollIndicator={false}
              contentContainerStyle={{
                width: mobileW,
                paddingBottom: (mobileH * 2) / 100,
              }}
              keyboardShouldPersistTaps="handled"
            >
              <View
                style={{
                  width: (mobileW * 80) / 100,
                  alignSelf: "center",
                  marginTop: (mobileH * 13) / 100,
                }}
              >
                <Text style={styles.BuySubscription}>
                  {Lang_chg.Buy[config.language]}
                </Text>
                <Text style={styles.BuySubscription}>
                  {Lang_chg.Subscription[config.language]}
                </Text>

                <Text
                  style={{
                    color: Colors.whiteColor,
                    fontSize: (mobileW * 6) / 100,
                    fontFamily: Font.FontSemiBold,
                    marginTop: (mobileH * 3) / 100,
                  }}
                >
                  ${this.state.amount}/{"Month"}
                </Text>

                <View
                  style={{
                    flexDirection: "row",
                    alignItems: "center",
                    marginTop: (mobileH * 4.5) / 100,
                  }}
                >
                  <Image
                    source={localimag.checkwhite}
                    style={{
                      height: (mobileW * 5) / 100,
                      width: (mobileW * 5) / 100,
                    }}
                  />
                  <Text style={styles.Smalltxt}>{"Get Unlimited Access"}</Text>
                </View>

                <View
                  style={{
                    flexDirection: "row",
                    alignItems: "center",
                    marginTop: (mobileH * 3) / 100,
                  }}
                >
                  <Image
                    source={localimag.checkwhite}
                    style={{
                      height: (mobileW * 5) / 100,
                      width: (mobileW * 5) / 100,
                    }}
                  />
                  <Text style={styles.Smalltxt}>{"Easily Find Team/Club"}</Text>
                </View>

                <View
                  style={{
                    flexDirection: "row",
                    alignItems: "center",
                    marginTop: (mobileH * 3) / 100,
                  }}
                >
                  <Image
                    source={localimag.checkwhite}
                    style={{
                      height: (mobileW * 5) / 100,
                      width: (mobileW * 5) / 100,
                    }}
                  />
                  <Text style={styles.Smalltxt}>{"Get Latest Updates"}</Text>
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
                      // this.setState({status:true})
                      this.props.navigation.navigate("Add_card", {
                        subcription_arr: this.state.subscription_arr,
                        pagenev: this.state.pagenev,
                      });
                    }}
                    style={styles.LinearButton}
                  >
                    <Text style={styles.Buttontxt}>
                      {" "}
                      {Lang_chg.Buy[config.language]}
                    </Text>
                  </TouchableOpacity>
                </View>

                <TouchableOpacity
                  onPress={() => {
                    this.state.pagenev == 0
                      ? this.props.navigation.navigate(
                          "SignupProfileCreateSuccessfull"
                        )
                      : this.props.navigation.goBack();
                  }}
                  activeOpacity={0.7}
                  style={{ alignItems: "center", alignSelf: "center" }}
                >
                  <View style={styles.NotNowView}></View>
                  <Text
                    style={{
                      fontSize: (mobileW * 4) / 100,
                      fontFamily: Font.FontSemiBold,
                      color: Colors.whiteColor,
                      position: "absolute",
                      top: (mobileH * 4.2) / 100,
                    }}
                  >
                    {Lang_chg.NotNow[config.language]}
                  </Text>
                </TouchableOpacity>

                <Text
                  style={[
                    styles.Smalltxt1,
                    { marginTop: (mobileH * 2.2) / 100 },
                  ]}
                >
                  {Lang_chg.LoremIpsum[config.language]}
                </Text>
              </View>
            </KeyboardAwareScrollView>
          </ImageBackground>
        </View>
      </View>
    );
  }
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    alignItems: "center",
    justifyContent: "center",
  },
  logo: {
    width: mobileW,
    height: mobileH,
  },
  BuySubscription: {
    color: Colors.whiteColor,
    fontSize: (mobileW * 10) / 100,
    fontFamily: Font.FontBold,
  },
  Smalltxt: {
    color: Colors.whiteColor,
    fontSize: (mobileW * 3.8) / 100,
    fontFamily: Font.FontRegular,
    marginLeft: (mobileW * 3) / 100,
  },
  LinearButton: {
    width: (mobileW * 86) / 100,
    paddingVertical: (mobileH * 2) / 100,
    alignSelf: "center",
    justifyContent: "center",
    alignItems: "center",
    borderRadius: (mobileW * 8) / 100,
    backgroundColor: Colors.black_color,
  },
  Buttontxt: {
    fontSize: (mobileW * 4) / 100,
    fontFamily: Font.FontSemiBold,
    color: Colors.whiteColor,
  },
  Smalltxt1: {
    color: Colors.whiteColor,
    fontSize: (mobileW * 3.3) / 100,
    fontFamily: Font.FontRegular,
    textAlign: "center",
    marginTop: (mobileH * 2) / 100,
  },
  NotNowView: {
    width: (mobileW * 86) / 100,
    paddingVertical: (mobileH * 1.8) / 100,
    alignSelf: "center",
    justifyContent: "center",
    alignItems: "center",
    borderRadius: (mobileW * 15) / 100,
    marginTop: (mobileH * 2.4) / 100,
    borderColor: Colors.whiteColor,
    borderWidth: 0.5,
    backgroundColor: "white",
    opacity: 0.3,
    height: (mobileH * 6.3) / 100,
  },
});
