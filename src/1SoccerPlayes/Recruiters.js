import React, { Component } from "react";
import {
  Text,
  RefreshControl,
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
import Footer from "../Provider/Footer";
import LinearGradient from "react-native-linear-gradient";
import HideWithKeyboard from "react-native-hide-with-keyboard";

class Recruiters extends Component {
  _didFocusSubscription;
  _willBlurSubscription;

  constructor(props) {
    super(props);
    this.state = {
      search_name: "",
      recruiter_arr: "",
      recruiter_arr1: "",
      user_id: "",
    };
    this._didFocusSubscription = props.navigation.addListener(
      "focus",
      (payload) =>
        BackHandler.addEventListener("hardwareBackPress", this.handleBackPress)
    );
    localStorage.removeItem("club_recruiters_arr");
  }

  async componentDidMount() {
    this._willBlurSubscription = this.props.navigation.addListener(
      "blur",
      (payload) =>
        BackHandler.removeEventListener(
          "hardwareBackPress",
          this.handleBackPress
        )
    );
    this.focusListener = this.props.navigation.addListener(
      "focus",
      async () => {
        consolepro.consolelog("797979--7979");
        this.setState({ search_name: "" });
        let filter_arr = await localStorage.getItemObject(
          "club_recruiters_arr"
        );
        if (filter_arr != null) {
          this.setState({
            recruiter_arr: filter_arr.filter_arr,
            recruiter_arr1: filter_arr.filter_arr,
          });
        } else {
          setTimeout(() => {
            this.getRecruiters(1);
          }, 500);
        }
      }
    );
  }
  handleBackPress = () => {
    return true;
  };

  getRecruiters = async (page) => {
    let user_id = await localStorage.getItemString("user_id");
    this.setState({ user_id: user_id });

    let url =
      config.baseURL +
      "get_all_recruiters.php?user_id=" +
      user_id +
      "&recruiter_name=" +
      this.state.search_name;

    consolepro.consolelog("url", url);
    apifuntion
      .getApi(url, page)
      .then((obj) => {
        consolepro.consolelog(obj);
        if (obj.success == "true") {
          consolepro.consolelog("obj", obj);
          this.setState({ refresh: false });

          var data = obj.recruiter_arr;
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
  _searchRecruiters = (textToSearch) => {
    let { club_arr } = this.state;
    this.setState({ search_name: textToSearch });
    let data1 = this.state.recruiter_arr1;
    if (data1 != "NA") {
      consolepro.consolelog("data1", data1);
      if (data1 != "NA") {
        var text_data = textToSearch.toString().toLowerCase();
        let newData = data1.filter(function (item) {
          return item.name.toString().toLowerCase().indexOf(text_data) >= 0;
        });

        if (newData.length > 0) {
          this.setState({ recruiter_arr: newData });
        } else if (newData.length <= 0) {
          this.setState({ recruiter_arr: "NA" });
        }
      }
    }
  };
  likeRecruiter = async (item, index) => {
    consolepro.consolelog((item, index));
    let url =
      config.baseURL +
      "fvrt_unfvrt.php?user_id=" +
      this.state.user_id +
      "&other_user_id=" +
      item.recruiter_id;

    consolepro.consolelog("url", url);

    apifuntion
      .getApi(url, 1)
      .then(async (obj) => {
        consolepro.consolelog("run", obj);
        if (obj.success == "true") {
          var msg = obj.msg;
          var recruiter_arr = this.state.recruiter_arr;
          for (let i = 0; i < recruiter_arr.length; i++) {
            if (recruiter_arr[i].recruiter_id == item.recruiter_id) {
              if (recruiter_arr[i].fvrt_status == 1) {
                recruiter_arr[i].fvrt_status = 0;
              } else {
                recruiter_arr[i].fvrt_status = 1;
              }
            }
          }

          this.setState({
            recruiter_arr: recruiter_arr,
          });
          let filter_arr = await localStorage.getItemObject(
            "club_recruiters_arr"
          );
          if (filter_arr == null) {
            this.getRecruiters(1);
          }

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
  _onRefresh = async () => {
    consolepro.consolelog("_onRefresh", "_onRefresh");
    localStorage.removeItem("club_recruiters_arr");
    this.setState({ refresh: true });
    setTimeout(() => {
      this.getRecruiters(1);
    }, 500);
  };

  checkfreindstatus = async (item) => {
    this.props.navigation.navigate("Chat", {
      chatdata: {
        other_user_id: item.recruiter_id,
        other_user_name: item.name,
        image: config.img_url + item.image,
        blockstatus: item.blockstatus,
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
          <View style={{ alignSelf: "center", marginTop: (mobileW * 2) / 100 }}>
            <View
              style={{
                flexDirection: "row",
                width: (mobileW * 90) / 100,
                alignSelf: "center",
                marginTop: (mobileW * 2) / 100,
              }}
            >
              <View style={{ width: (mobileW * 20) / 100 }}></View>
              <Text
                style={{
                  width: (mobileW * 50) / 100,
                  fontSize: (mobileW * 4.5) / 100,
                  fontFamily: Font.FontBold,
                  color: Colors.black_color,
                  textAlign: "center",
                }}
              >
                {Lang_chg.Recruiters[config.language]}
              </Text>
              <View
                style={{
                  justifyContent: "space-around",
                  width: (mobileW * 20) / 100,
                  flexDirection: "row",
                  alignItems: "center",
                }}
              >
                <TouchableOpacity
                  onPress={() => {
                    this.props.navigation.navigate("FavoriteRecruiters");
                  }}
                  style={{
                    marginRight: (mobileW * 1) / 100,
                    height: (mobileW * 5) / 100,
                    width: (mobileW * 5) / 100,
                  }}
                >
                  <Image
                    resizeMode="contain"
                    style={{
                      height: (mobileW * 6) / 100,
                      width: (mobileW * 6) / 100,
                    }}
                    source={localimag.green_heart}
                  ></Image>
                </TouchableOpacity>
                <TouchableOpacity
                  onPress={() => {
                    this.props.navigation.navigate("T_recruiterFilter");
                  }}
                  style={{
                    height: (mobileW * 5) / 100,
                    width: (mobileW * 5) / 100,
                  }}
                >
                  <Image
                    resizeMode="contain"
                    style={{
                      height: (mobileW * 6) / 100,
                      width: (mobileW * 6) / 100,
                    }}
                    source={localimag.green_filter}
                  ></Image>
                </TouchableOpacity>
              </View>
            </View>

            <View
              style={{
                marginTop: (mobileH * 3.5) / 100,
                marginBottom: (mobileW * 2) / 100,
                width: (mobileW * 90) / 100,
                alignSelf: "center",
                flexDirection: "row",
                justifyContent: "center",
                alignItems: "center",
                // height: mobileH * 6 / 100,
                paddingVertical:
                  config.device_type == "ios"
                    ? (mobileW * 2.5) / 100
                    : (mobileW * 0) / 100,
                borderRadius: (mobileW * 7) / 100,
                borderColor: Colors.Grey2,
                borderWidth: (mobileW * 0.1) / 100,
                backgroundColor: Colors.whiteColor,
              }}
            >
              <View
                style={{
                  alignItems: "center",
                  justifyContent: "center",
                }}
              >
                <Image
                  resizeMode="contain"
                  style={{
                    paddingHorizontal: (mobileW * 2) / 100,
                    width: (mobileW * 5) / 100,
                    height: (mobileW * 5) / 100,
                  }}
                  source={localimag.SearchIcon}
                ></Image>
              </View>
              <TextInput
                keyboardType="default"
                returnKeyType="done"
                onChangeText={(txt) => this._searchRecruiters(txt)}
                onSubmitEditing={() => {
                  Keyboard.dismiss();
                }}
                ref={(input) => {
                  this.search_name = input;
                }}
                maxLength={50}
                style={{
                  color: Colors.black_color,
                  width: (mobileW * 70) / 100,
                  fontSize: (mobileW * 3.75) / 100,
                  fontFamily: Font.FontMedium,
                }}
                placeholder={Lang_chg.searchrecuriters[config.language]}
                placeholderTextColor={Colors.placeholder_color}
                value={"" + this.state.search_name + ""}
              ></TextInput>
              <TouchableOpacity
                // onPress={()=>{ this.state.search_name !=''&& (this.setState({search_name:''}) ,this.getRecruiters(1)) }}
                onPress={() => {
                  this.search_name.clear(),
                    this.setState({
                      recruiter_arr: this.state.recruiter_arr1,
                    });
                }}
                style={{
                  width: "10%",
                  alignItems: "flex-end",
                  justifyContent: "center",
                  paddingRight: (mobileW * 2) / 100,
                }}
              >
                <Image
                  style={{ width: 15, height: 15, resizeMode: "contain" }}
                  source={localimag.gray_cancel}
                ></Image>
              </TouchableOpacity>
            </View>
            <ScrollView
              style={{ backgroundColor: "#fff" }}
              contentContainerStyle={{
                flexGrow: 1,
                paddingBottom: (mobileH * 30) / 100,
              }}
              keyboardDismissMode="interactive"
              keyboardShouldPersistTaps="always"
              showsVerticalScrollIndicator={false}
              refreshControl={
                <RefreshControl
                  refreshing={this.state.refresh}
                  onRefresh={this._onRefresh}
                  tintColor={Colors.theme_color}
                  colors={[Colors.theme_color]}
                />
              }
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
                              source={{ uri: config.img_url + item.image }}
                              style={{
                                height: (mobileW * 15) / 100,
                                width: (mobileW * 15) / 100,
                                borderRadius: (mobileW * 10) / 100,
                              }}
                            />
                            <Text style={styles.Nametxt}>{item.name}</Text>
                            <Text style={styles.Emailtxt}>{item.email}</Text>
                            <Text
                              style={[
                                styles.Emailtxt,
                                { marginTop: (mobileH * 0.5) / 100 },
                              ]}
                            >
                              {config.country_code} {item.mobile}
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
        {/* ============================Footer ====================== */}
        <HideWithKeyboard>
          <Footer
            activepage="Recruiters"
            usertype={1}
            footerpage={[
              {
                fname: "Home",
                name: "PlayerHome",
                image: localimag.homeinactive_icon,
                activeimage: localimag.homeactive_icon,
              },
              {
                fname: "Clubs",
                name: "Club",
                image: localimag.clubinactive_icon,
                activeimage: localimag.clubactive_icon,
              },
              {
                fname: "Recruiters",
                name: "Recruiters",
                image: localimag.Recruitersinactive_icon,
                activeimage: localimag.Recruitersactive_icon,
              },
              {
                fname: "Proposals",
                name: "Proposals",
                image: localimag.proposalinactive_icon,
                activeimage: localimag.propasolactive_icon,
              },
              {
                fname: "Profile",
                name: "PlayerProfile",
                image: localimag.profileinactive_icon,
                activeimage: localimag.profileactive_icon,
              },
            ]}
            navigation={this.props.navigation}
            imagestyle1={{
              width: (mobileW * 5) / 100,
              height: (mobileW * 5) / 100,
              backgroundColor: Colors.whiteColor,
              countcolor: "red",
              countbackground: "red",
            }}
            count_inbox={true}
          />
        </HideWithKeyboard>
      </View>
    );
  }
}
export default Recruiters;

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
