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

export default class SignupStep3CProfile extends Component {
  _didFocusSubscription;
  _willBlurSubscription;
  constructor(props) {
    super(props);
    this.state = {
      PlusStatus: false,
      checkStatus: false,
      ModalPlayingField: false,
      data: [
        {
          id: 0,
          Name: "Injuries",
          status: false,
          text: "",
          send_status: 0,
        },
        {
          id: 1,
          Name: "Surgeries",
          status: false,
          text: "",
          send_status: 0,
        },
        {
          id: 2,
          Name: "Allergies",
          status: false,
          text: "",
          send_status: 0,
        },
        {
          id: 3,
          Name: "Others",
          status: false,
          text: "",
          send_status: 0,
        },
      ],
      textinput_placeholder: "",
      user_id: "",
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

  // ----------Data-----------
  SelectYes = (item, index, status) => {
    let data1 = this.state.data;

    if (status == 1) {
      // for (let i = 0; i < data1.length; i++) {
      //   data1[i].status = false
      // }
      data1[index].status = true;
      data1[index].send_status = 1;
    } else {
      data1[index].status = false;
    }
    this.setState({
      data: data1,
    });
  };
  continueToNextStep = async () => {
    consolepro.consolelog("I am in continue function");
    let data1 = this.state.data;
    consolepro.consolelog("data1", data1);
    for (let i = 0; i < data1.length; i++) {
      consolepro.consolelog("data[i]", i);
      if (data1[i].status == true) {
        if (data1[i].text.trim().length <= 0) {
          if (i == 0) {
            msgProvider.toast(msgText.emptyinjuries[config.language], "center");
          } else if (i == 1) {
            msgProvider.toast(
              msgText.emptysergeries[config.language],
              "center"
            );
          } else if (i == 2) {
            msgProvider.toast(
              msgText.emptyalleergies[config.language],
              "center"
            );
          } else {
            msgProvider.toast(msgText.emptyothers[config.language], "center");
          }
          return false;
        }
      }
    }

    let user_id = await localStorage.getItemString("user_id");
    let url = config.baseURL + "signup_step3.php";
    var data = new FormData();
    data.append("user_id", user_id);
    data.append("injuries", data1[0].send_status);
    data.append("injuries_text", data1[0].text.trim());
    data.append("surgeries", data1[1].send_status);
    data.append("surgeries_text", data1[1].text.trim());
    data.append("allergies", data1[2].send_status);
    data.append("allergies_text", data1[2].text.trim()); //0=admin,1=player,2=club,3=recuriter,4=subadmin
    data.append("other_medical_history", data1[3].send_status);
    data.append("other_medical_history_text", data1[3].text.trim());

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
          this.props.navigation.navigate("SignupStep4CProfile");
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
              {Lang_chg.Step3[config.language]}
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
                  textAlign: "center",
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
              <Text style={styles.StepNumber}>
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
                source={localimag.step3}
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

          <View>
            <FlatList
              data={this.state.data}
              contentContainerStyle={{ paddingBottom: (mobileH * 2.5) / 100 }}
              renderItem={({ item, index }) => (
                <View>
                  <View
                    style={{
                      width: (mobileW * 90) / 100,
                      alignSelf: "center",
                      marginTop: (mobileH * 4) / 100,
                      flexDirection: "row",
                      alignItems: "center",
                    }}
                  >
                    {/* ------------------------------ */}
                    <Text style={styles.Labeltxt}>{item.Name}</Text>
                    {/* ------------Yes/No------------- */}
                    <View
                      style={{
                        flexDirection: "row",
                        alignItems: "center",
                      }}
                    >
                      <TouchableOpacity
                        onPress={() => {
                          this.SelectYes(item, index, 1);
                        }}
                        style={styles.YesNoView}
                      >
                        <Image
                          style={styles.Round}
                          source={
                            item.status == true
                              ? localimag.checkSelected
                              : localimag.grayDot
                          }
                        ></Image>
                        <Text style={styles.YesNotxt}>
                          {Lang_chg.Yes[config.language]}
                        </Text>
                      </TouchableOpacity>
                      <TouchableOpacity
                        onPress={() => this.SelectYes(item, index, 0)}
                        style={styles.YesNoView}
                      >
                        <Image
                          style={styles.Round}
                          source={
                            item.status == false
                              ? localimag.checkSelected
                              : localimag.grayDot
                          }
                        ></Image>
                        <Text style={styles.YesNotxt}>
                          {Lang_chg.No[config.language]}
                        </Text>
                      </TouchableOpacity>
                    </View>
                  </View>

                  {item.status == true && (
                    <View>
                      <View style={styles.ViewText}>
                        <View style={{ width: "8%" }}>
                          <Image
                            style={{
                              width: (mobileW * 5) / 100,
                              height: (mobileW * 5) / 100,
                              resizeMode: "contain",
                            }}
                            source={localimag.injurybroken}
                          ></Image>
                        </View>
                        <TextInput
                          style={[
                            styles.TextInputStyle,
                            {
                              width: (mobileW * 81) / 100,
                              paddingVertical: (mobileW * 2) / 100,
                              color: Colors.black_color,
                            },
                          ]}
                          ref={(input) => {
                            this.textinput = input;
                          }}
                          onChangeText={(txt) => {
                            item.text = txt;
                          }}
                          maxLength={100}
                          keyboardType={"default"}
                          returnKeyLabel="done"
                          returnKeyType="done"
                          onSubmitEditing={() => {
                            Keyboard.dismiss();
                          }}
                          placeholderTextColor={Colors.GreyPlaceholder}
                          placeholder={"Enter" + " " + item.Name}
                        />
                      </View>
                      <View style={styles.BottomLine}></View>
                    </View>
                  )}
                </View>
              )}
            />
          </View>
        </KeyboardAwareScrollView>
        {/* ----------button---------- */}
        <View
          style={{
            alignItems: "center",
            alignSelf: "center",
            marginTop: (mobileH * 10) / 100,
            position: "absolute",
            bottom: 25,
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
    width: (mobileW * 90) / 100,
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
    fontSize: (mobileW * 3.5) / 100,
    fontFamily: Font.FontSemiBold,
    color: Colors.lightBlck,
    width: (mobileW * 55) / 100,
    marginRight: (mobileW * 2) / 100,
  },
  BottomLine: {
    width: "90%",
    alignSelf: "center",
    borderBottomWidth: 0.8,
    borderBottomColor: Colors.greyColor,
  },

  language: {
    fontSize: (mobileW * 5) / 100,
    fontFamily: Font.FontRegular,
    color: Colors.black_color,
    marginLeft: (mobileW * 2.5) / 100,
  },

  YesNoView: {
    flexDirection: "row",
    width: (mobileW * 15) / 100,
    alignItems: "center",
    marginRight: (mobileW * 6) / 100,
  },
  YesNotxt: {
    color: Colors.black_color,
    fontSize: (mobileW * 3.3) / 100,
    fontFamily: Font.FontSemiBold,
    marginLeft: (mobileW * 2.5) / 100,
  },
  Round: {
    width: (mobileW * 3.5) / 100,
    height: (mobileW * 3.5) / 100,
    resizeMode: "contain",
  },
});
