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
import FooterTeam from "../Provider/FooterTeam";
import LinearGradient from "react-native-linear-gradient";

class FavoriteRecruiters extends Component {
  _didFocusSubscription;
  _willBlurSubscription;

  constructor(props) {
    super(props);
    this.state = {
      search_name: "",
      recruiter_arr: "",
      user_id: "",
    };
    this._didFocusSubscription = props.navigation.addListener(
      "focus",
      (payload) =>
        BackHandler.addEventListener("hardwareBackPress", this.handleBackPress)
    );
  }

  componentDidMount() {
    consolepro.consolelog("iam  in players tab club side ");
    consolepro.consolelog("iam create password");
    this._willBlurSubscription = this.props.navigation.addListener(
      "blur",
      (payload) =>
        BackHandler.removeEventListener(
          "hardwareBackPress",
          this.handleBackPress
        )
    );
    this.focusListener = this.props.navigation.addListener("focus", () => {
      this.setState({ search_name: "" });
    });

    this.get_player_fvrt_list(1);
  }
  handleBackPress = () => {
    this.props.navigation.goBack();
    return true;
  };
  get_player_fvrt_list = async (page) => {
    let user_id = await localStorage.getItemString("user_id");
    this.setState({ user_id: user_id });

    url = config.baseURL + "get_player_fvrt_list.php?user_id=" + user_id;

    consolepro.consolelog("url", url);
    apifuntion
      .getApi(url, page)
      .then((obj) => {
        consolepro.consolelog(obj);
        if (obj.success == "true") {
          consolepro.consolelog("obj", obj);
          this.setState({ refresh: false });

          var data = obj.fvrt_arr;
          if (data != "NA") {
            this.setState({ recruiter_arr: data, recruiter_arr1: data });
          } else {
            this.setState({ recruiter_arr: "NA", recruiter_arr1: "NA" });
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
  likeRecruiter = (item, index) => {
    // let url = config.baseURL + "recruiter_save_unsave.php";
    let url =
      config.baseURL +
      "fvrt_unfvrt.php?user_id=" +
      this.state.user_id +
      "&other_user_id=" +
      item.other_user_id;

    consolepro.consolelog("url", url);

    apifuntion
      .getApi(url, 1)
      .then((obj) => {
        consolepro.consolelog("run", obj);
        if (obj.success == "true") {
          var msg = obj.msg;
          var recruiter_arr = this.state.recruiter_arr;
          // for (let i = 0; i < recruiter_arr.length; i++) {
          //   if (recruiter_arr[i].recruiter_id == item.recruiter_id) {
          //     if (recruiter_arr[i].fvrt_status == 1) {
          //       recruiter_arr[i].fvrt_status = 0;
          //     } else {
          //       recruiter_arr[i].fvrt_status = 1;
          //     }
          //   }
          // }

          // this.setState({
          //   recruiter_arr: recruiter_arr,
          // });
          setTimeout(() => {
            this.get_player_fvrt_list(1);
          }, 200);

          if (obj.save_status == "save") {
            msgProvider.toast(msg[config.language], "center");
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
      });
  };

  checkfreindstatus = async (item) => {
    consolepro.consolelog(
      "item.recruiter_information",
      item.recruiter_information
    );
    this.props.navigation.navigate("Chat", {
      chatdata: {
        other_user_id: item.recruiter_information.user_id,
        other_user_name: item.recruiter_information.name,
        image: config.img_url + item.recruiter_information.recruiter_image,
        // blockstatus: item.blockstatus
      },
    });
  };

  render() {
    return (
      <View style={styles.container}>
        <SafeAreaView style={{}}>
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
              marginTop: (mobileW * 2) / 100,
              justifyContent: "center",
            }}
          >
            <View
              style={{
                flexDirection: "row",
                width: (mobileW * 90) / 100,
                alignSelf: "center",
                marginTop: (mobileW * 2) / 100,
              }}
            >
              <View style={{ width: (mobileW * 20) / 100 }}>
                <TouchableOpacity
                  onPress={() => {
                    this.props.navigation.goBack();
                  }}
                  style={{ width: (mobileW * 10) / 100, alignSelf: "center" }}
                >
                  <Image
                    source={localimag.BackArrow}
                    resizeMode="cover"
                    style={{
                      width: (mobileW * 4.5) / 100,
                      height: (mobileW * 4.5) / 100,
                    }}
                  ></Image>
                </TouchableOpacity>
              </View>
              <Text
                style={{
                  width: (mobileW * 50) / 100,
                  fontSize: (mobileW * 4.5) / 100,
                  fontFamily: Font.FontBold,
                  color: Colors.black_color,
                  textAlign: "center",
                }}
              >
                {Lang_chg.Favorites_txt[config.language]}
              </Text>
              <View
                style={{
                  justifyContent: "space-around",
                  width: (mobileW * 20) / 100,
                  flexDirection: "row",
                  alignItems: "center",
                }}
              ></View>
            </View>

            <ScrollView
              style={{ backgroundColor: "#fff" }}
              contentContainerStyle={{
                flexGrow: 1,
                paddingBottom: (mobileH * 40) / 100,
              }}
              keyboardDismissMode="interactive"
              keyboardShouldPersistTaps="always"
              showsVerticalScrollIndicator={false}
            >
              {/* -----------------recomendedPlayers--------------------- */}
              <View
                style={{
                  width: (mobileW * 90) / 100,
                  alignSelf: "center",
                  marginTop: (mobileW * 2) / 100,
                }}
              >
                {this.state.recruiter_arr != "NA" ? (
                  <FlatList
                    data={this.state.recruiter_arr}
                    //horizontal={true}
                    numColumns={2}
                    showsHorizontalScrollIndicator={false}
                    contentContainerStyle={{
                      paddingBottom: (mobileH * 5) / 100,
                    }}
                    renderItem={({ item, index }) => (
                      <View
                        style={{
                          width: (mobileW * 45) / 100,
                          alignSelf: "center",
                          marginTop: (mobileW * 2) / 100,
                        }}
                      >
                        <TouchableOpacity
                          activeOpacity={0.8}
                          style={styles.RecruiterView}
                        >
                          <View
                            style={{
                              width: "95%",
                              alignItems: "flex-start",
                              alignSelf: "center",
                            }}
                          >
                            <TouchableOpacity
                              style={{
                                height: (mobileW * 5) / 100,
                                width: (mobileW * 5) / 100,
                              }}
                              onPress={() => this.likeRecruiter(item, index)}
                            >
                              <Image
                                source={
                                  item.fvrt_status == 0
                                    ? localimag.deactive_heart
                                    : localimag.active_heart
                                }
                                style={{
                                  height: (mobileW * 5) / 100,
                                  width: (mobileW * 5) / 100,
                                }}
                              />
                            </TouchableOpacity>
                          </View>
                          <View style={styles.RecruiterView1}>
                            <Image
                              source={{
                                uri:
                                  config.img_url +
                                  item.recruiter_information.recruiter_image,
                              }}
                              style={{
                                height: (mobileW * 15) / 100,
                                width: (mobileW * 15) / 100,
                                borderRadius: (mobileW * 10) / 100,
                              }}
                            />
                            <Text style={styles.Nametxt}>
                              {item.recruiter_information.name}
                            </Text>
                            <Text style={styles.Emailtxt}>
                              {item.recruiter_information.email}
                            </Text>
                            <Text
                              style={[
                                styles.Emailtxt,
                                { marginTop: (mobileH * 0.5) / 100 },
                              ]}
                            >
                              {config.country_code}{" "}
                              {item.recruiter_information.mobile}
                            </Text>
                            {/* ----------button---------- */}
                            <TouchableOpacity
                              activeOpacity={0.7}
                              onPress={() => {
                                this.checkfreindstatus(item);
                              }}
                              style={{ marginTop: (mobileH * 1.2) / 100 }}
                            >
                              <LinearGradient
                                style={styles.LinearButton}
                                start={{ x: 1, y: 0 }}
                                end={{ x: 1, y: 1 }}
                                colors={[
                                  Colors.ButtonGreen,
                                  Colors.ButtonYellow,
                                ]}
                              >
                                <Text style={styles.Buttontxt}>
                                  {Lang_chg.SendMessage[config.language]}
                                </Text>
                              </LinearGradient>
                            </TouchableOpacity>
                          </View>
                        </TouchableOpacity>
                      </View>
                    )}
                  />
                ) : (
                  <View
                    style={{
                      width: (mobileW * 90) / 100,
                      alignSelf: "center",
                      alignItems: "center",
                      marginTop: (mobileH * 15) / 100,
                    }}
                  >
                    <Text
                      style={{
                        fontSize: (mobileW * 4) / 100,
                        color: Colors.black_color,
                        fontFamily: Font.FontMedium,
                      }}
                    >
                      {Lang_chg.empthyrecruiter[config.language]}
                    </Text>
                  </View>
                )}
              </View>
            </ScrollView>
          </View>
        </SafeAreaView>
      </View>
    );
  }
}
export default FavoriteRecruiters;

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: Colors.whiteColor,
  },
  HeaderImages: {
    width: (mobileW * 7.5) / 100,
    height: (mobileW * 7.5) / 100,
  },
  HeaderImages1: {
    width: (mobileW * 10) / 100,
    height: (mobileW * 10) / 100,
    borderRadius: (mobileW * 5) / 100,
    backgroundColor: "red",
    borderWidth: (mobileW * 0.4) / 100,
    borderColor: Colors.whiteColor,
  },
  HeaderText: {
    fontSize: (mobileW * 4) / 100,
    fontFamily: Font.FontMedium,
    color: Colors.whiteColor,
    width: (mobileW * 55) / 100,
    marginLeft: (mobileW * 1) / 100,
  },
  HeaderText1: {
    fontSize: (mobileW * 3.1) / 100,
    fontFamily: Font.FontRegular,
    color: Colors.whiteColor,
    width: (mobileW * 55) / 100,
  },
  Labeltxt: {
    fontSize: (mobileW * 4.2) / 100,
    fontFamily: Font.FontSemiBold,
    color: Colors.black_color,
    marginRight: (mobileW * 2) / 100,
  },
  ComomFlexDirection: {
    width: (mobileW * 90) / 100,
    alignSelf: "center",
    flexDirection: "row",
    alignItems: "center",
    paddingVertical: (mobileH * 0.8) / 100,
    marginTop: (mobileH * 2.5) / 100,
    backgroundColor: "red",
  },
  justifyContentStyle: {
    flexDirection: "row",
    justifyContent: "space-between",
    alignSelf: "center",
    alignItems: "center",
    width: (mobileW * 90) / 100,
  },

  ViewAlltxt: {
    fontSize: (mobileW * 3.2) / 100,
    fontFamily: Font.FontMedium,
    color: Colors.black_color,
  },
  RecruiterView: {
    elevation: 3,
    shadowColor: "#000",
    shadowOffset: { width: 0, height: 0 },
    shadowOpacity: 0.1,
    shadowRadius: 5,
    backgroundColor: Colors.whiteColor,
    width: (mobileW * 40) / 100,
    borderRadius: (mobileW * 2) / 100,
    // alignItems: 'center',
    alignSelf: "center",
    paddingVertical: (mobileH * 2) / 100,
    paddingHorizontal: (mobileW * 1) / 100,
    //marginRight: mobileW * 1 / 100,
    marginBottom: (mobileW * 2) / 100,
  },
  RecruiterView1: {
    width: (mobileW * 36) / 100,
    alignItems: "center",
  },
  Nametxt: {
    fontSize: (mobileW * 3) / 100,
    fontFamily: Font.FontSemiBold,
    color: Colors.black_color,
    marginTop: (mobileH * 0.9) / 100,
  },
  Emailtxt: {
    fontSize: (mobileW * 2.8) / 100,
    fontFamily: Font.FontSemiBold,
    color: Colors.Grey1,
  },
  LinearButton: {
    paddingHorizontal: (mobileW * 2) / 100,
    paddingVertical: (mobileH * 0.6) / 100,
    alignSelf: "center",
    justifyContent: "center",
    alignItems: "center",
    borderRadius: (mobileW * 8) / 100,
  },
  Buttontxt: {
    fontSize: (mobileW * 2) / 100,
    fontFamily: Font.FontSemiBold,
    color: Colors.whiteColor,
  },
  ProposalView: {
    width: (mobileW * 92) / 100,
    borderRadius: (mobileW * 2) / 100,
    alignItems: "center",
    paddingVertical: (mobileH * 2) / 100,
    marginRight: (mobileW * 1) / 100,
    marginTop: (mobileH * 3) / 100,
    elevation: 3,
    shadowColor: "#000",
    shadowOffset: { width: 0, height: 0 },
    shadowOpacity: 0.1,
    shadowRadius: 5,
  },
  RejectBox: {
    paddingHorizontal: (mobileW * 2) / 100,
    paddingVertical: (mobileH * 0.4) / 100,
    alignSelf: "center",
    justifyContent: "center",
    alignItems: "center",
    borderRadius: (mobileW * 15) / 100,
    borderColor: Colors.Red1,
    borderWidth: 1,
    marginLeft: (mobileW * 1) / 100,
  },
  realestateBox: {
    width: (mobileW * 92) / 100,
    paddingBottom: (mobileW * 3) / 100,
    alignSelf: "center",
    borderRadius: (mobileW * 3) / 100,
    marginTop: (mobileW * 2) / 100,
    backgroundColor: Colors.white_color,
    alignItems: "center",
    shadowColor: "#000000",
    marginBottom: (mobileW * 2) / 100,
    shadowOffset: { width: 0, height: 3 },
    shadowOpacity: 0.17,
    shadowRadius: 3.05,
    elevation: 4,
  },
  realestateImage: {
    width: (mobileW * 92) / 100,
    height: (mobileW * 36) / 100,
    borderTopLeftRadius: (mobileW * 3) / 100,
    borderTopRightRadius: (mobileW * 3) / 100,
  },
  SaleViewProperty: {
    width: (mobileW * 43) / 100,
    height: (mobileW * 16) / 100,
    borderRadius: (mobileW * 2.5) / 100,
    borderWidth: (mobileW * 0.1) / 100,
    borderColor: Colors.black,
  },
  SaleViewProperty1: {
    flexDirection: "row",
    width: (mobileW * 29) / 100,
    alignSelf: "center",
    alignItems: "center",
    justifyContent: "space-between",
    marginTop: (mobileH * 1.5) / 100,
  },
  estatehomeImage: {
    width: (mobileW * 6.5) / 100,
    height: (mobileW * 6.5) / 100,
  },
  KoloMuanitxt: {
    fontSize: (mobileW * 4.4) / 100,
    fontFamily: Font.FontSemiBold,
    color: Colors.black_color,
    paddingTop: (mobileH * 0.8) / 100,
  },
  KoloMuanitxt1: {
    fontSize: (mobileW * 3) / 100,
    fontFamily: Font.FontRegular,
    color: Colors.Grey1,
    paddingTop: (mobileH * 0.8) / 100,
  },
  Bayerntxt: {
    fontSize: (mobileW * 3.5) / 100,
    fontFamily: Font.FontMedium,
    color: Colors.black_color,
    paddingLeft: (mobileW * 1.5) / 100,
  },
  residentalSmallImage: {
    height: (mobileW * 2) / 100,
    width: (mobileW * 2) / 100,
  },
  residentalSmalltxt: {
    fontSize: (mobileW * 2.7) / 100,
    color: Colors.grey,
    fontFamily: Font.Fontregular,
    marginLeft: (mobileW * 1.5) / 100,
  },
  residentalSmallView: {
    flexDirection: "row",
    alignItems: "center",
    paddingRight: (mobileW * 3) / 100,
  },
});
