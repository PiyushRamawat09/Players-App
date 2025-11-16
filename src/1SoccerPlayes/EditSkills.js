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
} from "../Provider/utilslib/Utils";
import { KeyboardAwareScrollView } from "react-native-keyboard-aware-scroll-view";
import Footer from "../Provider/Footer";
import LinearGradient from "react-native-linear-gradient";

export default class EditSkills extends Component {
  _didFocusSubscription;
  _willBlurSubscription;
  constructor(props) {
    super(props);
    this.state = {
      Skills: [
        { id: 1, Skill: "Blocking", status: true },
        { id: 2, Skill: "Catching", status: false },
        { id: 3, Skill: "Route Running", status: false },
        { id: 4, Skill: "Passing", status: false },
        { id: 5, Skill: "Running", status: false },
        { id: 6, Skill: "Reading the Defence", status: false },
        { id: 7, Skill: "Forcing Turnover", status: false },
        { id: 8, Skill: "Pass Defending", status: true },
        { id: 9, Skill: "Pass Rushing", status: false },
        { id: 10, Skill: "Run Stopping", status: false },
        { id: 11, Skill: "Tackling", status: false },
        { id: 12, Skill: "Covering Punts and Kickoffs", status: false },
        { id: 13, Skill: "Punting", status: false },
        { id: 14, Skill: "Kicking", status: false },
        { id: 15, Skill: "Kick and Punt Returning", status: false },
      ],
      skills_ids: "",
      user_id: "",
    };
  }

  componentDidMount() {
    this.setdata();
  }
  setdata = async () => {
    let user_details = await localStorage.getItemObject("user_arr");
    consolepro.consolelog("user_details user_details", user_details);
    let skills_ids = user_details.skills_ids;

    this.setState({
      userData: user_details,
      user_id: user_details.user_id,
      skills_ids: user_details.skills_ids,
    });
    this.getskillsArr(skills_ids);
  };

  getskillsArr = async (skills_ids) => {
    let send_name = [];
    let send_data_ids = [];
    consolepro.consolelog("skill_ids", skills_ids);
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
            for (let i = 0; i < data.length; i++) {
              for (let j = 0; j < skills_ids.length; j++) {
                if (data[i].skill_id == skills_ids[j].skills_id) {
                  send_data_ids.push(data[i].skill_id);
                  send_name.push(data[i].skill_name);
                  data[i].status = true;
                }
              }
            }

            this.setState({});

            this.setState({ skill_arr: data, skill_ids: send_data_ids });
          } else {
            this.setState({ skill_arr: "NA" });
          }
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

    let url = config.baseURL + "update_player_skills.php";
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
          var user_arr = obj.user_arr;
          localStorage.setItemObject("user_arr", user_arr);
          setTimeout(() => {
            firebaseprovider.firebaseUserCreate();
            firebaseprovider.getMyInboxAllData();
          }, 500);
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
                    fontSize: (mobileW * 5) / 100,
                    textAlign: "center",
                  }}
                >
                  {Lang_chg.editSkils_txt[config.language]}
                </Text>
              </View>
              <View style={{ width: (mobileW * 10) / 100 }}></View>
            </View>
            {/* -------------------- */}
            {/* <View style={{
            width: mobileW * 90 / 100,
            alignSelf: 'center',
            bottom: 10,
            marginTop: mobileH * 4 / 100
          }}> */}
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
                {/* {this.state.Skills.map((item, index) => { */}
                <FlatList
                  data={this.state.skill_arr}
                  contentContainerStyle={{
                    marginTop: (mobileW * 7) / 100,
                    marginVertical: (mobileH * 1) / 100,
                  }}
                  numColumns={3}
                  scrollEnabled={false}
                  showsHorizontalScrollIndicator={false}
                  renderItem={({ item, index }) => (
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
                  )}
                />
              </View>

              {/* ----------button---------- */}
              <View
                style={{
                  alignItems: "center",
                  alignSelf: "center",
                  marginTop: (mobileW * 15) / 100,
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
    // marginRight: mobileW * 2 / 100
  },

  language: {
    fontSize: (mobileW * 5) / 100,
    fontFamily: Font.FontRegular,
    color: Colors.black_color,
    marginLeft: (mobileW * 2.5) / 100,
  },
});
