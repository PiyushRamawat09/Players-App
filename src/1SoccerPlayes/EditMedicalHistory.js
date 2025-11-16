import React, { Component } from "react";
import {
  Text,
  Linking,
  BackHandler,
  SafeAreaView,
  StatusBar,
  Platform,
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
import Footer from "../Provider/Footer";
import LinearGradient from "react-native-linear-gradient";

export default class EditMedicalHistory extends Component {
  _didFocusSubscription;
  _willBlurSubscription;
  constructor(props) {
    super(props);
    this.state = {
      PlusStatus: false,
      ModalPlayingField: false,
      data: [
        {
          id: 0,
          Name: "Injuries",
          status: false,
          txt: "",
          send_status: 0,
        },
        {
          id: 1,
          Name: "Surgeries",
          status: false,
          txt: "",
          send_status: 0,
        },
        {
          id: 2,
          Name: "Allergies",
          status: false,
          txt: "",
          send_status: 0,
        },
        {
          id: 3,
          Name: "Other",
          status: false,
          txt: "",
          send_status: 0,
        },
      ],
      textinput_placeholder: "",
      user_type: "",
    };
  }

  componentDidMount() {
    this.setdata();
  }
  setdata = async () => {
    let user_details = await localStorage.getItemObject("user_arr");
    consolepro.consolelog("user_details user_details", user_details);

    let injuries = user_details.injuries;
    let injuries_text = user_details.injuries_text;
    let surgeries = user_details.surgeries;
    let surgeries_text = user_details.surgeries_text;
    let allergies = user_details.allergies;
    let allergies_text = user_details.allergies_text;
    let other_medical_history = user_details.other_medical_history;
    let other_medical_history_text = user_details.other_medical_history_text;
    let data = this.state.data;
    consolepro.consolelog("data", data);
    if (injuries != 0) {
      data[0].status = true;
      data[0].txt = injuries_text;
      data[0].send_status = injuries;
    }
    if (surgeries != 0) {
      data[1].status = true;
      data[1].txt = surgeries_text;
      data[1].send_status = surgeries;
    }
    if (allergies != 0) {
      data[2].status = true;
      data[2].txt = allergies_text;
      data[2].send_status = allergies;
    }
    if (other_medical_history != 0) {
      data[3].status = true;
      data[3].txt = other_medical_history_text;
      data[3].send_status = other_medical_history;
    }
    this.setState({ data: data });
  };

  // ----------Data-----------
  SelectYes = (item, index, status) => {
    let data1 = this.state.data;
    consolepro.consolelog({ item, index, status, data1 });

    if (status == 1) {
      // for (let i = 0; i < data1.length; i++) {
      //   data1[i].status = false
      // }
      data1[index].status = true;
      data1[index].send_status = 1;
    } else {
      data1[index].status = false;
      data1[index].send_status = 0;
      data1[index].txt = "";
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
        if (data1[i].txt.trim().length <= 0) {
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
    let url = config.baseURL + "update_player_medical_history_and_skills.php";
    var data = new FormData();
    data.append("user_id", user_id);
    data.append("injuries", data1[0].send_status);
    data.append("injuries_text", data1[0].txt.trim());
    data.append("surgeries", data1[1].send_status);
    data.append("surgeries_text", data1[1].txt.trim());
    data.append("allergies", data1[2].send_status);
    data.append("allergies_text", data1[2].txt.trim()); //0=admin,1=player,2=club,3=recuriter,4=subadmin
    data.append("other_medical_history", data1[3].send_status);
    data.append("other_medical_history_text", data1[3].txt.trim());
    consolepro.consolelog("data", data);
    consolepro.consolelog("url", url);
    //  return false
    apifuntion
      .postApi(url, data)
      .then((obj) => {
        consolepro.consolelog("user_arr", obj);
        if (obj.success == "true") {
          var user_arr = obj.user_arr;

          localStorage.setItemObject("user_arr", user_arr);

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
  };
  change_txt = (item, index, txt) => {
    let data = this.state.data;
    consolepro.consolelog({ item, index, txt });
    data[index].txt = txt;
    this.setState({ data: data });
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
                    fontSize: (mobileW * 5) / 100,
                    textAlign: "center",
                  }}
                >
                  {Lang_chg.editmedical_txt[config.language]}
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
              <View>
                <FlatList
                  data={this.state.data}
                  contentContainerStyle={{
                    paddingBottom: (mobileH * 2.5) / 100,
                  }}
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
                                this.change_txt(item, index, txt);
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
                              value={"" + item.txt + ""}
                            />
                          </View>
                          <View style={styles.BottomLine}></View>
                        </View>
                      )}
                    </View>
                  )}
                />
              </View>
              {/* ----------button---------- */}
              <View
                style={{
                  alignItems: "center",
                  alignSelf: "center",
                  marginTop: (mobileH * 10) / 100,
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
                      {Lang_chg.Update[config.language]}
                    </Text>
                  </LinearGradient>
                </TouchableOpacity>
              </View>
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
    fontSize: (mobileW * 3) / 100,
    fontFamily: Font.FontMedium,
  },
  TextInputStyle: {
    width: (mobileW * 77) / 100,
    color: Colors.Grey1,
    // justifyContent: 'center',
    paddingLeft: (mobileW * 0) / 100,
    alignSelf: "center",
    fontSize: (mobileW * 3.3) / 100,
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
    fontSize: (mobileW * 3.5) / 100,
    fontFamily: Font.FontSemiBold,
    color: Colors.lightBlck,
    width: (mobileW * 55) / 100,
    marginRight: (mobileW * 2) / 100,
  },
  BottomLine: {
    width: "90%",
    alignSelf: "center",
    borderBottomWidth: 0.5,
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
    fontSize: (mobileW * 3.5) / 100,
    fontFamily: Font.FontSemiBold,
    marginLeft: (mobileW * 2.5) / 100,
  },
  Round: {
    width: (mobileW * 4.2) / 100,
    height: (mobileW * 4.2) / 100,
    resizeMode: "contain",
  },
});
