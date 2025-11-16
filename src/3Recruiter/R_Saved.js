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

class R_Saved extends Component {
  _didFocusSubscription;
  _willBlurSubscription;

  constructor(props) {
    super(props);
    this.state = {
      tabId: 0,
      headerList: [
        { id: 0, name: Lang_chg.players[config.language], status: true },
        { id: 1, name: Lang_chg.Clubs[config.language], status: false },
      ],

      club_save_arr: "",
      player_save_arr: "",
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
      this.getsavedList(1);
    });

    this.getsavedList(0);
  }
  handleBackPress = () => {
    this.props.navigation.goBack();
    return true;
  };
  getsavedList = async (page) => {
    let user_id = await localStorage.getItemString("user_id");
    let url =
      config.baseURL +
      "recruiter_save_unsave_list.php?user_id=" +
      user_id +
      "&user_type=" +
      1;
    consolepro.consolelog("url", url);
    apifuntion
      .getApi(url, page)
      .then((obj) => {
        consolepro.consolelog(obj);
        if (obj.success == "true") {
          consolepro.consolelog("obj", obj);

          this.setState({ refresh: false });
          var data = obj.club_save_arr;
          if (data != "NA") {
            this.setState({ club_save_arr: data, club_save_arr: data });
          } else {
            this.setState({ club_save_arr: "NA", club_save_arr: "NA" });
          }
          var data1 = obj.player_save_arr;
          if (data1 != "NA") {
            this.setState({ player_save_arr: data1, player_save_arr: data1 });
          } else {
            this.setState({ player_save_arr: "NA", player_save_arr: "NA" });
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

  getView = (item, index) => {
    let category_arr = this.state.headerList;
    for (let i = 0; i < category_arr.length; i++) {
      category_arr[i].status = false;
    }
    category_arr[index].status = !category_arr[index].status;
    let id = category_arr[index].id;
    consolepro.consolelog("category_arr", category_arr);
    consolepro.consolelog("id", id);
    this.setState({
      headerList: category_arr,
      tabId: id,
    });
  };

  saveplayer = async (item, index) => {
    // let url = config.baseURL + "recruiter_save_unsave.php";
    let user_id = await localStorage.getItemString("user_id");
    let url =
      config.baseURL +
      "recruiter_save_unsave.php?user_id=" +
      user_id +
      "&other_user_id=" +
      item.user_id +
      "&user_type=" +
      1;

    consolepro.consolelog("url", url);

    apifuntion
      .getApi(url, 1)
      .then((obj) => {
        consolepro.consolelog("run", obj);
        if (obj.success == "true") {
          var msg = obj.msg;

          this.getsavedList(1);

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
  saveclub = async (item, index) => {
    let user_id = await localStorage.getItemString("user_id");
    let url =
      config.baseURL +
      "recruiter_save_unsave.php?user_id=" +
      user_id +
      "&other_user_id=" +
      item.user_id +
      "&user_type=" +
      2;
    var data = new FormData();

    // data.append("user_id", this.state.user_id)
    // data.append("other_user_id", item.club_id)
    // data.append("user_type", 2)

    // consolepro.consolelog('data', data)
    consolepro.consolelog("url", url);

    apifuntion
      .getApi(url, 1)
      .then((obj) => {
        consolepro.consolelog("run", obj);
        if (obj.success == "true") {
          var msg = obj.msg;

          this.getsavedList(1);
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
      <View style={styles.container}>
        <SafeAreaView style={{}}>
          <StatusBar
            hidden={false}
            // backgroundColor={Colors.back_color}
            translucent={false}
            barStyle="dark-content"
            networkActivityIndicatorVisible={true}
          />
          {/* Header start */}
          <View
            style={{
              width: (mobileW * 90) / 100,
              alignSelf: "center",
              flexDirection: "row",
              marginTop: (mobileW * 1) / 100,
            }}
          >
            <TouchableOpacity
              onPress={() => this.props.navigation.goBack()}
              style={{ width: (mobileW * 10) / 100 }}
            >
              <Image
                source={localimag.BackArrow}
                style={{
                  height: (mobileW * 5) / 100,
                  width: (mobileW * 5) / 100,
                }}
              />
            </TouchableOpacity>
            <View style={{ width: (mobileW * 70) / 100 }}>
              <Text
                style={{
                  fontSize: (mobileW * 4.5) / 100,
                  fontFamily: Font.FontBold,
                  color: Colors.black_color,
                  //marginTop: mobileH * 0.5 / 100,
                  textAlign: "center",
                }}
              >
                {Lang_chg.saved[config.language]}
              </Text>
            </View>
            <View style={{ width: (mobileW * 10) / 100 }}></View>
          </View>
          {/* Header end*/}
          {/* tab view start */}
          <View>
            <FlatList
              data={this.state.headerList}
              contentContainerStyle={{
                //borderBottomColor:Colors.lightGray,
                //borderBottomWidth:4
                marginTop: (mobileW * 3) / 100,
              }}
              //   numColumns={2}
              horizontal={true}
              scrollEnabled={false}
              showsHorizontalScrollIndicator={false}
              renderItem={({ item, index }) => (
                <TouchableOpacity
                  activeOpacity={0.9}
                  onPress={() => {
                    this.getView(item, index);
                  }}
                  style={[
                    {
                      paddingVertical: (mobileW * 6) / 100,
                      width: (mobileW * 50) / 100,
                    },
                    item.status == true
                      ? {
                          borderBottomColor: Colors.greentabbottom,
                          borderBottomWidth: (mobileW * 1) / 100,
                        }
                      : {
                          borderBottomColor: Colors.lightGray,
                          borderBottomWidth: 1,
                        },
                  ]}
                >
                  <Text
                    style={{
                      textAlign: "center",
                      fontFamily: Font.FontSemiBold,
                      color:
                        item.status == true ? Colors.black_color : Colors.Grey2,
                      fontSize: (mobileW * 3.7) / 100,
                    }}
                    numberOfLines={1}
                  >
                    {item.name}
                  </Text>
                </TouchableOpacity>
              )}
            ></FlatList>
          </View>
          {/* tab view end */}
          <KeyboardAwareScrollView
            showsVerticalScrollIndicator={false}
            showsHorizontalScrollIndicator={false}
            contentContainerStyle={{
              paddingBottom: (mobileH * 10) / 100,
            }}
            keyboardShouldPersistTaps="handled"
          >
            <View style={{ width: (mobileW * 90) / 100, alignSelf: "center" }}>
              {/* -----------------Playerslist--------------------- */}
              {this.state.tabId == 0 && (
                <View
                  style={{ width: (mobileW * 90) / 100, alignSelf: "center" }}
                >
                  {this.state.player_save_arr != "NA" ? (
                    <FlatList
                      data={this.state.player_save_arr}
                      //horizontal={true}
                      numColumns={2}
                      showsHorizontalScrollIndicator={false}
                      showsVerticalScrollIndicator={false}
                      contentContainerStyle={{
                        paddingBottom: (mobileH * 40) / 100,
                        marginTop: (mobileW * 4) / 100,
                      }}
                      renderItem={({ item, index }) => (
                        <View
                          style={{
                            width: (mobileW * 48) / 100,
                            alignSelf: "center",
                          }}
                        >
                          <TouchableOpacity
                            // onPress={() => this.props.navigation.navigate('R_playersDetail')}
                            onPress={() =>
                              this.props.navigation.navigate(
                                "R_playersDetail",
                                { player_id: item.user_id }
                              )
                            }
                            activeOpacity={0.8}
                            style={styles.RecruiterView}
                          >
                            <View style={styles.RecruiterView1}>
                              <TouchableOpacity
                                activeOpacity={1}
                                onPress={() => this.saveplayer(item, index)}
                                style={{
                                  width: (mobileW * 5) / 100,
                                  alignSelf: "flex-end",
                                }}
                              >
                                {item.getSaveStatus == 1 ? (
                                  <Image
                                    resizeMode="contain"
                                    source={localimag.BookmarkIcon}
                                    style={{
                                      height: (mobileW * 6) / 100,
                                      width: (mobileW * 6) / 100,
                                      marginTop: (-mobileH * 1) / 100,
                                      borderRadius: (mobileW * 10) / 100,
                                      marginLeft: (-mobileW * 2) / 100,
                                      tintColor: Colors.greentabbottom,
                                    }}
                                  />
                                ) : (
                                  <Image
                                    resizeMode="contain"
                                    source={localimag.BookmarkIcon}
                                    style={{
                                      height: (mobileW * 6) / 100,
                                      width: (mobileW * 6) / 100,
                                      marginTop: (-mobileH * 1) / 100,
                                      borderRadius: (mobileW * 10) / 100,
                                      marginLeft: (-mobileW * 2) / 100,
                                      // tintColor: Colors.greentabbottom
                                    }}
                                  />
                                )}
                              </TouchableOpacity>
                              <Image
                                source={
                                  item.player_image != null
                                    ? {
                                        uri: config.img_url + item.player_image,
                                      }
                                    : localimag.userplaceholder
                                }
                                style={{
                                  height: (mobileW * 18) / 100,
                                  width: (mobileW * 18) / 100,
                                  marginTop: (-mobileH * 1.5) / 100,
                                  borderRadius: (mobileW * 10) / 100,
                                }}
                              />
                              <View style={{ flexDirection: "row" }}>
                                <Text style={styles.Nametxt}>
                                  {item.player_name}
                                </Text>
                                <View
                                  style={{
                                    width: (mobileW * 6) / 100,
                                    alignSelf: "center",
                                  }}
                                >
                                  <Image
                                    source={{
                                      uri:
                                        config.img_url +
                                        item.getNationalityImage
                                          .nationality_image,
                                    }}
                                    style={{
                                      height: (mobileW * 3) / 100,
                                      width: (mobileW * 3) / 100,
                                      marginTop: (mobileW * 2.5) / 100,
                                      alignSelf: "center",
                                    }}
                                  />
                                </View>
                              </View>
                              <Text
                                style={{
                                  fontSize: (mobileW * 2.7) / 100,
                                  fontFamily: Font.FontSemiBold,
                                  color: Colors.theme_color,
                                }}
                              >
                                {item.getPositionNameByID}
                              </Text>
                              <Image
                                source={
                                  item.getClubImage != "NA" && {
                                    uri:
                                      config.img_url +
                                      item.getClubImage.club_image,
                                  }
                                }
                                style={{
                                  height: (mobileW * 6) / 100,
                                  width: (mobileW * 6) / 100,
                                  marginTop: (mobileW * 1) / 100,
                                  alignSelf: "center",
                                }}
                              />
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
                        {Lang_chg.nosavedPlayers[config.language]}
                      </Text>
                    </View>
                  )}
                </View>
              )}
              {this.state.tabId == 1 && (
                <View
                  style={{ width: (mobileW * 90) / 100, alignSelf: "center" }}
                >
                  {this.state.club_save_arr != "NA" ? (
                    <FlatList
                      data={this.state.club_save_arr}
                      numColumns={2}
                      showsHorizontalScrollIndicator={false}
                      showsVerticalScrollIndicator={false}
                      contentContainerStyle={{
                        marginTop: (mobileW * 4) / 100,
                        paddingBottom: (mobileH * 5) / 100,
                      }}
                      renderItem={({ item, index }) => (
                        <View
                          style={{
                            marginLeft: (mobileW * 2.5) / 100,
                            width: (mobileW * 44) / 100,
                            alignSelf: "center",
                          }}
                        >
                          <TouchableOpacity
                            activeOpacity={0.9}
                            // onPress={() => this.props.navigation.navigate('R_ClubsDetails')}
                            onPress={() =>
                              this.props.navigation.navigate("R_ClubsDetails", {
                                club_id: item.user_id,
                              })
                            }
                            style={styles.RecruiterView}
                          >
                            <View style={styles.RecruiterView1}>
                              <TouchableOpacity
                                activeOpacity={1}
                                onPress={() => this.saveclub(item, index)}
                                style={{
                                  width: (mobileW * 5) / 100,
                                  alignSelf: "flex-end",
                                }}
                              >
                                {item.getSaveStatus == 1 ? (
                                  <Image
                                    source={localimag.BookmarkIcon}
                                    style={{
                                      height: (mobileW * 5) / 100,
                                      width: (mobileW * 5) / 100,
                                      marginTop: (-mobileH * 1) / 100,
                                      borderRadius: (mobileW * 10) / 100,
                                      marginLeft: (-mobileW * 2) / 100,
                                      tintColor: Colors.greentabbottom,
                                    }}
                                  />
                                ) : (
                                  <Image
                                    source={localimag.BookmarkIcon}
                                    style={{
                                      height: (mobileW * 5) / 100,
                                      width: (mobileW * 5) / 100,
                                      marginTop: (-mobileH * 1) / 100,
                                      borderRadius: (mobileW * 10) / 100,
                                      marginLeft: (-mobileW * 2) / 100,
                                      // tintColor: Colors.greentabbottom
                                    }}
                                  />
                                )}
                              </TouchableOpacity>
                              <Image
                                source={
                                  item.club_image != null
                                    ? { uri: config.img_url + item.club_image }
                                    : localimag.userplaceholder
                                }
                                style={{
                                  height: (mobileW * 17) / 100,
                                  width: (mobileW * 17) / 100,
                                  marginTop: (-mobileH * 1) / 100,
                                }}
                              />
                              <View style={{ flexDirection: "row" }}>
                                <Text style={styles.Nametxt}>
                                  {item.club_name}
                                </Text>
                                <View
                                  style={{
                                    width: (mobileW * 6) / 100,
                                    alignSelf: "center",
                                  }}
                                >
                                  {item.getNationalityImage.nationality_image !=
                                    null && (
                                    <Image
                                      source={{
                                        uri:
                                          config.img_url +
                                          item.getNationalityImage
                                            .nationality_image,
                                      }}
                                      style={{
                                        height: (mobileW * 3) / 100,
                                        width: (mobileW * 3) / 100,
                                        marginTop: (mobileW * 2.5) / 100,
                                        alignSelf: "center",
                                      }}
                                    />
                                  )}
                                </View>
                              </View>
                              <Text
                                style={{
                                  fontSize: (mobileW * 2.7) / 100,
                                  fontFamily: Font.FontRegular,
                                  color: Colors.theme_color,
                                }}
                              >
                                {Lang_chg.foundedin[config.language]}{" "}
                                {item.club_founded_year}
                              </Text>
                              <View
                                style={{
                                  flexDirection: "row",
                                  width: (mobileW * 8) / 100,
                                  justifyContent: "space-between",
                                }}
                              >
                                {/* <Image source={localimag.groupColor1}
                                                                style={{
                                                                    height: mobileW * 3 / 100,
                                                                    width: mobileW * 3 / 100,
                                                                    marginTop: mobileW * 2.5 / 100,
                                                                    alignSelf: 'center'
                                                                }} /> */}
                                <View
                                  style={{
                                    height: (mobileW * 3) / 100,
                                    width: (mobileW * 3) / 100,
                                    marginTop: (mobileW * 2.5) / 100,
                                    alignSelf: "center",
                                    borderRadius: (mobileW * 10) / 100,
                                    backgroundColor: item.club_color,
                                  }}
                                ></View>
                                {/* <Image source={localimag.whiteDot}
                                                                style={{
                                                                    height: mobileW * 3 / 100,
                                                                    width: mobileW * 3 / 100,
                                                                    marginTop: mobileW * 2.5 / 100,
                                                                    alignSelf: 'center',
                                                                    // marginBottom:mobileH*1/100
                                                                }} /> */}
                              </View>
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
                        {Lang_chg.nosavedclubs[config.language]}
                      </Text>
                    </View>
                  )}
                </View>
              )}
            </View>
          </KeyboardAwareScrollView>
        </SafeAreaView>
      </View>
    );
  }
}
export default R_Saved;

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
    fontSize: (mobileW * 3.5) / 100,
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
    fontSize: (mobileW * 3) / 100,
    fontFamily: Font.FontSemiBold,
    color: Colors.black_color,
  },
  RecruiterView: {
    elevation: 6,
    shadowColor: "#000",
    shadowOffset: { width: 0, height: 0 },
    shadowOpacity: 0.1,
    shadowRadius: 1,
    backgroundColor: Colors.whiteColor,
    width: (mobileW * 40) / 100,
    borderRadius: (mobileW * 2) / 100,
    marginLeft: (mobileW * 1) / 100,
    alignItems: "center",
    paddingVertical: (mobileH * 2) / 100,

    //marginRight: mobileW * 5 / 100,
    marginVertical: (mobileW * 2) / 100,
  },
  RecruiterView1: {
    width: (mobileW * 36) / 100,
    alignItems: "center",
    // marginLeft:mobileW*2.5/100,
    // marginHorizontal:mobileW*3/100
  },
  Nametxt: {
    fontSize: (mobileW * 2.7) / 100,
    fontFamily: Font.FontSemiBold,
    color: Colors.black_color,
    marginTop: (mobileH * 0.9) / 100,
  },
  Emailtxt: {
    fontSize: (mobileW * 2.8) / 100,
    fontFamily: Font.FontRegular,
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
    fontSize: (mobileW * 2.5) / 100,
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
