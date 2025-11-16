import React, { Component } from "react";
import {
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
  TextInput,
  Keyboard,
  Alert,
  FlatList,
} from "react-native";
import {
  config,
  Cameragallery,
  mediaprovider,
  firebaseprovider,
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
import { Modal } from "react-native-paper";

export default class SignupStep4CProfile extends Component {
  _didFocusSubscription;
  _willBlurSubscription;
  constructor(props) {
    super(props);
    this.state = {
      user_id: "",
      skill_arr: [],
      user_type: "",
    };
    this._didFocusSubscription = props.navigation.addListener(
      "focus",
      (payload) =>
        BackHandler.addEventListener("hardwareBackPress", this.handleBackPress)
    );
  }

  async componentDidMount() {
    let result = await localStorage.getItemObject("user_arr");
    if (result != null) {
      this.setState({ user_id: result.user_id, user_type: result.user_type });
    }
    this._willBlurSubscription = this.props.navigation.addListener(
      "blur",
      (payload) =>
        BackHandler.removeEventListener(
          "hardwareBackPress",
          this.handleBackPress
        )
    );

    this.getskillsArr();
  }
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
          onPress: () =>
            this.props.navigation.navigate("Login", {
              type: this.state.user_type,
            }),
        },
      ],
      {
        cancelable: false,
      }
    ); // works best when the goBack is async
    return true;
  };
  getskillsArr = async () => {
    let user_id = await localStorage.getItemString("user_id");
    this.setState({ user_id: user_id });
    let url = config.baseURL + "get_all_skills.php?user_id=" + user_id;
    consolepro.consolelog("url", url);
    apifuntion
      .getApi(url, 1)
      .then((obj) => {
        consolepro.consolelog(obj);
        if (obj.success == "true") {
          consolepro.consolelog("obj", obj);
          var data = obj.skill_arr;
          if (data != "NA") {
            this.setState({
              skill_arr: obj.skill_arr,
              skill_arr1: obj.skill_arr,
            });
          } else {
            this.setState({ skill_arr: "NA", skill_arr1: "NA" });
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
  getView(item, index) {
    var data1 = this.state.skill_arr;

    data1[index].status = !data1[index].status;

    this.setState({
      skill_arr: data1,
    });
  }
  continueToNextStep = async () => {
    consolepro.consolelog("I am in continue function");
    let data1 = this.state.skill_arr;
    consolepro.consolelog("data1", data1);
    let send_data_ids = [];
    let send_name = [];

    for (let i = 0; i < data1.length; i++) {
      consolepro.consolelog("data[i]", i);
      if (data1[i].status == true) {
        send_data_ids.push(data1[i].skill_id);
        send_name.push(data1[i].skill_name);
      }
    }
    consolepro.consolelog("send_data_ids", send_data_ids.join(","));
    consolepro.consolelog("send_name", send_name.join(","));

    if (send_data_ids.length <= 0) {
      msgProvider.toast(msgText.emptyskills[config.language], "center");
      return false;
    }

    let url = config.baseURL + "signup_step4.php";
    var data = new FormData();
    data.append("user_id", this.state.user_id);
    data.append("skills_ids", send_data_ids.join(","));

    consolepro.consolelog("data", data);
    consolepro.consolelog("url", url);
    //  return false
    apifuntion
      .postApi(url, data)
      .then((obj) => {
        consolepro.consolelog("user_arr", obj);
        if (obj.success == "true") {
          var user_arr = obj.user_details;
          var user_id = user_arr.user_id;

          var profile_complete = user_arr.profile_complete;
          localStorage.setItemObject("user_arr", user_arr);
          this.props.navigation.navigate("SignupStep5CProfile");
        } else {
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
          backgroundColor={Colors.statusbarcolor}
          translucent={false}
          barStyle="dark-content"
          networkActivityIndicatorVisible={true}
        />
        <ImageBackground
          source={localimag.StepHeaderImage}
          resizeMode="cover"
          style={styles.HeaderImage}
        >
          <View style={styles.RowView}>
            <TouchableOpacity onPress={() => this.handleBackPress()}>
              <Image source={localimag.BackArrow} style={styles.ArrowImage} />
            </TouchableOpacity>
            <Text style={styles.Steptxt}>
              {Lang_chg.Step4[config.language]}
            </Text>
          </View>
          <Text style={styles.Profiletxt}>
            {Lang_chg.CompleteYourProfile[config.language]}
          </Text>
        </ImageBackground>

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
              width: (mobileW * 95) / 100,
              alignSelf: "center",
              marginRight: (mobileW * 3) / 100,
            }}
          >
            <View
              style={{
                flexDirection: "row",
                justifyContent: "space-between",
                width: (mobileW * 98) / 100,
                alignSelf: "center",
                marginTop: (mobileW * 8) / 100,
              }}
            >
              <Text
                style={{
                  color: Colors.black_color,
                  fontSize: (mobileW * 2.5) / 100,
                  fontFamily: Font.FontSemiBold,
                  width: (mobileW * 20) / 100,
                  // textAlign:'center',
                  paddingLeft: (mobileW * 6) / 100,
                }}
              >
                {Lang_chg.Personal[config.language]}
              </Text>
              <Text
                style={{
                  color: Colors.black_color,
                  fontSize: (mobileW * 2.5) / 100,
                  fontFamily: Font.FontSemiBold,
                  width: (mobileW * 20) / 100,
                  textAlign: "center",
                }}
              >
                {Lang_chg.Career[config.language]}
              </Text>
              <Text
                style={{
                  color: Colors.black_color,
                  fontSize: (mobileW * 2.5) / 100,
                  fontFamily: Font.FontSemiBold,
                  width: (mobileW * 20) / 100,
                  textAlign: "center",
                }}
              >
                {Lang_chg.MedicalHistory[config.language]}
              </Text>
              <Text
                style={{
                  color: Colors.black_color,
                  fontSize: (mobileW * 2.5) / 100,
                  fontFamily: Font.FontSemiBold,
                  width: (mobileW * 20) / 100,
                  textAlign: "center",
                }}
              >
                {Lang_chg.Skills[config.language]}
              </Text>
              <Text style={styles.StepNumber}>
                {Lang_chg.Images[config.language]}
              </Text>
            </View>

            <View
              style={{
                width: mobileW,
                alignSelf: "center",
                marginTop: (mobileW * 2) / 100,
              }}
            >
              <Image
                source={localimag.step4}
                style={{
                  height: (mobileW * 5.7) / 100,
                  width: (mobileW * 90) / 100,
                  resizeMode: "contain",
                  alignSelf: "center",
                  marginLeft: (mobileW * 4) / 100,
                }}
              />
            </View>
          </View>

          {/* -------------------- */}
          <View
            style={{
              width: (mobileW * 90) / 100,
              alignSelf: "center",
              bottom: 10,
              marginTop: (mobileH * 4) / 100,
            }}
          >
            <Text style={styles.Labeltxt}>
              {Lang_chg.skills[config.language]}
            </Text>
            <View
              style={{
                flexDirection: "row",
                flexWrap: "wrap",
                alignSelf: "center",
                alignItems: "center",
                width: (mobileW * 91) / 100,
                marginTop: (mobileH * 2.5) / 100,
              }}
            >
              {this.state.skill_arr.map((item, index) => {
                return (
                  <TouchableOpacity onPress={() => this.getView(item, index)}>
                    <View
                      style={{
                        paddingHorizontal: (mobileW * 4) / 100,
                        paddingVertical: (mobileW * 2) / 100,
                        borderRadius: (mobileW * 8) / 100,
                        alignItems: "center",
                        alignSelf: "center",
                        justifyContent: "center",
                        marginVertical: (mobileW * 1) / 100,
                        marginHorizontal: (mobileW * 0.6) / 100,
                        backgroundColor:
                          item.status == true
                            ? Colors.Greentxt1
                            : Colors.LightYellow,
                      }}
                    >
                      <Text
                        style={{
                          color:
                            item.status == true
                              ? Colors.whiteColor
                              : Colors.Grey1,
                          fontFamily:
                            item.status == true
                              ? Font.FontMedium
                              : Font.FontMedium,
                          fontSize: (mobileW * 3.2) / 100,
                        }}
                      >
                        {item.skill_name}
                      </Text>
                    </View>
                  </TouchableOpacity>
                );
              })}
            </View>

            {/* ----------button---------- */}
            <View
              style={{
                alignItems: "center",
                alignSelf: "center",
                marginTop: (mobileH * 20) / 100,
              }}
            >
              <TouchableOpacity
                activeOpacity={0.7}
                onPress={() => {
                  this.continueToNextStep();
                }}
              >
                <LinearGradient
                  style={styles.LinearButton}
                  start={{ x: 1, y: 0 }}
                  end={{ x: 1, y: 1 }}
                  colors={[Colors.ButtonGreen, Colors.ButtonYellow]}
                >
                  <Text style={styles.Buttontxt}>
                    {Lang_chg.Continue[config.language]}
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

const styles = StyleSheet.create({
  container: {
    flex: 1,
    // alignItems: 'center',
    backgroundColor: Colors.whiteColor,
  },

  Touchable: {
    alignItems: "center",
    marginTop: (mobileH * 5) / 100,
    width: (mobileW * 56) / 100,
  },
  // --------Header--------
  HeaderImage: {
    height: (mobileW * 30) / 100,
    width: mobileW,
    justifyContent: "center",
    alignSelf: "center",
  },
  RowView: {
    flexDirection: "row",
    alignItems: "center",
    width: (mobileW * 28) / 100,
    justifyContent: "space-between",
    marginLeft: (mobileW * 4) / 100,
  },
  Steptxt: {
    color: Colors.whiteColor,
    fontSize: (mobileW * 6) / 100,
    fontFamily: Font.FontSemiBold,
  },
  ArrowImage: {
    height: (mobileW * 5) / 100,
    width: (mobileW * 5) / 100,
    tintColor: Colors.whiteColor,
  },
  Profiletxt: {
    color: Colors.whiteColor,
    fontSize: (mobileW * 4) / 100,
    fontFamily: Font.FontSemiBold,
    marginLeft: (mobileW * 4) / 100,
    paddingTop: (mobileH * 1) / 100,
  },
  // --------Header--------

  StepNumber: {
    color: Colors.Grey1,
    fontSize: (mobileW * 2.5) / 100,
    fontFamily: Font.FontSemiBold,
    width: (mobileW * 20) / 100,
    textAlign: "center",
  },
  TextInputStyle: {
    width: (mobileW * 77) / 100,
    color: Colors.Grey1,
    // justifyContent: 'center',
    paddingLeft: (mobileW * 1.5) / 100,
    alignSelf: "center",
    fontSize: (mobileW * 3.5) / 100,
    fontFamily: Font.FontMedium,
    paddingVertical: (mobileW * 3.3) / 100,
  },
  ViewText: {
    flexDirection: "row",
    width: (mobileW * 88) / 100,
    alignSelf: "center",
    justifyContent: "center",
    alignItems: "center",
    padding: (mobileW * 0.2) / 100,
    marginTop: (mobileH * 2) / 100,
  },
  ViewText1: {
    flexDirection: "row",
    width: (mobileW * 42) / 100,
    alignSelf: "center",
    justifyContent: "space-between",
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
    fontSize: (mobileW * 3.7) / 100,
    fontFamily: Font.FontSemiBold,
    color: Colors.black_color,
    width: (mobileW * 55) / 100,
    marginRight: (mobileW * 2) / 100,
  },

  language: {
    fontSize: (mobileW * 5) / 100,
    fontFamily: Font.FontRegular,
    color: Colors.black_color,
    marginLeft: (mobileW * 2.5) / 100,
  },
});
