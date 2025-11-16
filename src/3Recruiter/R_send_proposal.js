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
import { Dropdown } from "react-native-element-dropdown";
import HideWithKeyboard from "react-native-hide-with-keyboard";

class R_send_proposal extends Component {
  _didFocusSubscription;
  _willBlurSubscription;

  constructor(props) {
    super(props);
    this.state = {
      project_id: this.props.route.params.project_id,
      player_ids: this.props.route.params.player_ids,
      who_you_are: this.props.route.params.who_you_are,
      saveStatus: false,
      continueBtnStatus: false,
      search_CandidateArr: [
        {
          id: 0,
          image: localimag.boy3,
          name: "Johannes Schenk, 20",
          status: false,
        },
        {
          id: 1,
          image: localimag.boy5,
          name: "Johannes Schenk, 20",
          status: false,
        },
        {
          id: 2,
          image: localimag.boy3,
          name: "Johannes Schenk, 20",
          status: false,
        },
        {
          id: 3,
          image: localimag.boy5,
          name: "Johannes Schenk, 20",
          status: false,
        },
      ],
      player_arr: "",
      player_arr1: "",
      club_arr: "",
      club_arr1: "",
      search_name: "",
    };
  }

  componentDidMount() {
    this._willBlurSubscription = this.props.navigation.addListener(
      "blur",
      (payload) =>
        BackHandler.removeEventListener(
          "hardwareBackPress",
          this.handleBackPress
        )
    );
    let { project_id, player_ids, who_you_are } = this.state;
    consolepro.consolelog({ project_id, player_ids, who_you_are });

    this.getplayerHome(1);
    //    this.getAllPlayers(1)

    this.focusListener = this.props.navigation.addListener(
      "focus",
      async () => {}
    );
  }
  sendproposalToClub = async (item, index) => {
    let user_id = await localStorage.getItemString("user_id");
    let url = config.baseURL + "recruiter_send_player_list_to_club.php";
    var data = new FormData();
    data.append("user_id", user_id);
    data.append("player_id", this.state.player_ids);
    data.append("project_id", this.state.project_id);
    data.append("club_id", item.club_id);

    consolepro.consolelog("url", url);
    consolepro.consolelog("data", data);
    apifuntion
      .postApi(url, data, 1)
      .then((obj) => {
        consolepro.consolelog("run", obj);
        if (obj.success == "true") {
          var msg = obj.msg;
          setTimeout(() => {
            this.getplayerHome(1);
            msgProvider.toast(msg[config.language], "center");
          }, 300);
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
  sendproposaToplayer = async (item, index) => {
    let user_id = await localStorage.getItemString("user_id");
    let url = config.baseURL + "recruiter_send_club_list_to_player.php";
    var data = new FormData();
    data.append("user_id", user_id);
    data.append("player_id", item.player_id);
    data.append("project_id", this.state.project_id);
    data.append("club_id", this.state.player_ids);

    consolepro.consolelog("url", url);
    consolepro.consolelog("data", data);
    apifuntion
      .postApi(url, data, 1)
      .then((obj) => {
        consolepro.consolelog("run", obj);
        if (obj.success == "true") {
          var msg = obj.msg;
          setTimeout(() => {
            this.getplayerHome(1);
            msgProvider.toast(msg[config.language], "center");
          }, 300);

          //this.props.navigation.navigate('R_MyProject')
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

  getplayerHome = async (page) => {
    let result = await localStorage.getItemString("user_id");
    let user_id_get = "";
    if (result != null) {
      user_id_get = result;
      this.setState({ user_id: result });
    }

    let { project_id } = this.state;
    consolepro.consolelog({ project_id });

    // let url = config.baseURL + "get_all_clubs.php?user_id=" + user_id_get;
    let url =
      config.baseURL +
      "recruiter_sent_proposal_list.php?user_id=" +
      user_id_get +
      "&project_id=" +
      project_id;

    consolepro.consolelog("url", url);
    apifuntion
      .getApi(url, page)
      .then((obj) => {
        consolepro.consolelog(obj);
        if (obj.success == "true") {
          consolepro.consolelog("obj", obj);

          var data1 = obj.club_arr;

          if (data1 != "NA") {
            this.setState({ club_arr: data1, club_arr1: data1 });
          } else {
            this.setState({ club_arr: "NA", club_arr1: "NA" });
          }
          var data = obj.player_arr;

          if (data != "NA") {
            this.setState({ player_arr: data, player_arr1: data });
          } else {
            this.setState({ player_arr: "NA", player_arr1: "NA" });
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
  _searchclub = (textToSearch) => {
    let { player_arr, who_you_are } = this.state;
    this.setState({ search_name: textToSearch });
    if (who_you_are == 0) {
      let data1 = this.state.player_arr1;
      if (data1 != "NA") {
        consolepro.consolelog("data1", data1);
        if (data1 != "NA") {
          var text_data = textToSearch.toString().toLowerCase();
          let newData = data1.filter(function (item) {
            return (
              item.player_name.toString().toLowerCase().indexOf(text_data) >= 0
            );
          });

          if (newData.length > 0) {
            this.setState({ player_arr: newData });
          } else if (newData.length <= 0) {
            this.setState({ player_arr: "NA" });
          }
        }
      }
    } else {
      let data1 = this.state.club_arr1;
      if (data1 != "NA") {
        consolepro.consolelog("data1", data1);
        if (data1 != "NA") {
          var text_data = textToSearch.toString().toLowerCase();
          let newData = data1.filter(function (item) {
            return item.name.toString().toLowerCase().indexOf(text_data) >= 0;
          });

          if (newData.length > 0) {
            this.setState({ club_arr: newData });
          } else if (newData.length <= 0) {
            this.setState({ club_arr: "NA" });
          }
        }
      }
    }
  };

  render() {
    return (
      <View style={styles.container}>
        <SafeAreaView style={{ flex: 1 }}>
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
              marginTop: (mobileW * 3) / 100,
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
            <View style={{ width: (mobileW * 72) / 100 }}>
              <Text
                style={{
                  fontSize: (mobileW * 4.5) / 100,
                  fontFamily: Font.FontBold,
                  color: Colors.black_color,
                  //marginTop: mobileH * 0.5 / 100,
                  textAlign: "center",
                }}
              >
                {Lang_chg.sent_proposals[config.language]}
              </Text>
            </View>
            <View style={{ width: (mobileW * 10) / 100 }}></View>
          </View>
          {/* Header end*/}
          {/* search  */}
          <View
            style={{
              marginTop: (mobileH * 3.5) / 100,
              // marginBottom: mobileH * 1.2 / 100,
              width: (mobileW * 90) / 100,
              alignSelf: "center",
              flexDirection: "row",
              justifyContent: "center",
              alignItems: "center",
              height: (mobileH * 6) / 100,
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
                  paddingLeft: (mobileW * 6) / 100,
                  width: (mobileW * 5) / 100,
                  height: (mobileW * 5) / 100,
                }}
                source={localimag.SearchIcon}
              ></Image>
            </View>
            <TextInput
              keyboardType="default"
              returnKeyType="done"
              onChangeText={(txt) => this._searchclub(txt)}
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
              placeholder={
                this.state.who_you_are == 1
                  ? Lang_chg.searchClubs[config.language]
                  : Lang_chg.searchPlayer[config.language]
              }
              placeholderTextColor={Colors.placeholder_color}
              //value={"" + this.state.search + ""}
            ></TextInput>
            <TouchableOpacity
              onPress={() => {
                this.search_name.clear(),
                  this.setState({
                    player_arr: this.state.player_arr1,
                    club_arr: this.state.club_arr1,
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
          <View></View>
          <KeyboardAwareScrollView
            contentContainerStyle={{
              flexGrow: 1,
              backgroundColor: Colors.whiteColor,
              paddingBottom: (mobileH * 5) / 100,
            }}
            showsVerticalScrollIndicator={false}
          >
            <View
              style={{
                width: (mobileW * 100) / 100,
                alignSelf: "center",
                marginTop: (mobileW * 2) / 100,
              }}
            >
              {this.state.who_you_are == 1 ? (
                <>
                  {this.state.club_arr != "NA" ? (
                    <FlatList
                      data={this.state.club_arr}
                      contentContainerStyle={{
                        marginTop: (mobileW * 3) / 100,

                        paddingBottom: (mobileW * 53) / 100,
                      }}
                      showsHorizontalScrollIndicator={false}
                      renderItem={({ item, index }) => (
                        <>
                          <View
                            style={{
                              backgroundColor: Colors.whiteColor,
                              paddingVertical: (mobileW * 2) / 100,
                              width: (mobileW * 100) / 100,
                              alignSelf: "center",
                            }}
                          >
                            {/*  */}
                            <TouchableOpacity
                              activeOpacity={0.9}
                              style={{
                                width: (mobileW * 95) / 100,
                                flexDirection: "row",
                                marginBottom: (mobileW * 1) / 100,
                                alignSelf: "center",
                                alignItems: "center",
                                backgroundColor: Colors.whiteColor,
                                borderRadius: (mobileW * 2) / 100,
                              }}
                            >
                              <View
                                style={{
                                  width: (mobileW * 19) / 100,
                                  alignSelf: "center",
                                }}
                              >
                                <Image
                                  source={
                                    item.image != null
                                      ? { uri: config.img_url + item.image }
                                      : localimag.userplaceholder
                                  }
                                  style={{
                                    height: (mobileW * 14) / 100,
                                    width: (mobileW * 14) / 100,
                                    borderRadius: (mobileW * 7) / 100,
                                    alignSelf: "center",
                                  }}
                                />
                              </View>

                              <View
                                style={{
                                  width: (mobileW * 50) / 100,
                                  alignSelf: "center",
                                }}
                              >
                                <View
                                  style={{
                                    alignItems: "center",
                                    width: (mobileW * 50) / 100,
                                    alignSelf: "center",
                                    flexDirection: "row",
                                  }}
                                >
                                  <Text
                                    style={{
                                      fontSize: (mobileW * 3.3) / 100,
                                      fontFamily: Font.FontSemiBold,
                                      color: Colors.black_color,
                                      //marginTop: mobileH * 0.5 / 100
                                    }}
                                  >
                                    {item.club_name}
                                  </Text>
                                </View>
                                <View
                                  style={{
                                    alignItems: "center",
                                    width: (mobileW * 50) / 100,
                                    alignSelf: "center",
                                    flexDirection: "row",
                                  }}
                                >
                                  <Text
                                    style={{
                                      fontSize: (mobileW * 3.3) / 100,
                                      fontFamily: Font.FontSemiBold,
                                      color: Colors.black_color,
                                      //marginTop: mobileH * 0.5 / 100
                                    }}
                                  >
                                    {item.nationality_name}
                                  </Text>
                                  <Image
                                    source={{
                                      uri:
                                        config.img_url + item.nationality_image,
                                    }}
                                    style={{
                                      height: (mobileW * 3.5) / 100,
                                      width: (mobileW * 3.5) / 100,
                                      marginLeft: (mobileW * 2) / 100,
                                    }}
                                  ></Image>
                                </View>
                                <Text
                                  style={{
                                    fontSize: (mobileW * 3.3) / 100,
                                    fontFamily: Font.FontSemiBold,
                                    color: Colors.greentabbottom,
                                    //marginTop: mobileH * 0.5 / 100
                                  }}
                                >
                                  {Lang_chg.foundedin[config.language]}{" "}
                                  {item.founded_years}
                                </Text>
                              </View>
                              {item.already_send == 0 ? (
                                <TouchableOpacity
                                  style={{
                                    width: (mobileW * 25) / 100,
                                    alignItems: "center",
                                  }}
                                  onPress={() => {
                                    this.sendproposalToClub(item, index);
                                  }}
                                  activeOpacity={0.7}
                                >
                                  <LinearGradient
                                    style={{
                                      paddingVertical: (mobileH * 0.6) / 100,
                                      borderRadius: (mobileW * 8) / 100,
                                      width: (mobileW * 25) / 100,
                                    }}
                                    start={{ x: 1, y: 0 }}
                                    end={{ x: 1, y: 1 }}
                                    colors={[
                                      Colors.ButtonGreen,
                                      Colors.ButtonYellow,
                                    ]}
                                  >
                                    <View
                                      style={{
                                        width: "100%",
                                        flexDirection: "row",
                                        alignItems: "center",
                                        justifyContent: "space-around",
                                      }}
                                    >
                                      <Text
                                        style={{
                                          fontSize: (mobileW * 2.5) / 100,
                                          fontFamily: Font.FontSemiBold,
                                          color: Colors.whiteColor,
                                          textAlign: "center",
                                        }}
                                      >
                                        {Lang_chg.sendproposal[config.language]}
                                      </Text>
                                    </View>
                                  </LinearGradient>
                                </TouchableOpacity>
                              ) : (
                                <View
                                  style={{
                                    width: (mobileW * 25) / 100,
                                    alignItems: "center",
                                  }}
                                >
                                  <LinearGradient
                                    style={{
                                      paddingVertical: (mobileH * 0.6) / 100,
                                      borderRadius: (mobileW * 8) / 100,
                                      width: (mobileW * 25) / 100,
                                    }}
                                    start={{ x: 1, y: 0 }}
                                    end={{ x: 1, y: 1 }}
                                    colors={[
                                      Colors.ButtonGreen,
                                      Colors.ButtonYellow,
                                    ]}
                                  >
                                    <View
                                      style={{
                                        width: "100%",
                                        flexDirection: "row",
                                        alignItems: "center",
                                        justifyContent: "space-around",
                                      }}
                                    >
                                      <Text
                                        style={{
                                          fontSize: (mobileW * 2.5) / 100,
                                          fontFamily: Font.FontSemiBold,
                                          color: Colors.whiteColor,
                                          textAlign: "center",
                                        }}
                                      >
                                        {Lang_chg.Sent_txt[config.language]}
                                      </Text>
                                    </View>
                                  </LinearGradient>
                                </View>
                              )}
                            </TouchableOpacity>
                          </View>
                        </>
                      )}
                    />
                  ) : (
                    <View
                      style={{
                        width: (mobileW * 90) / 100,
                        alignSelf: "center",
                        alignItems: "center",
                        marginTop: (mobileH * 3) / 100,
                      }}
                    >
                      <Text
                        style={{
                          fontSize: (mobileW * 4) / 100,
                          color: Colors.black_color,
                          fontFamily: Font.FontMedium,
                        }}
                      >
                        {Lang_chg.empthyclub[config.language]}
                      </Text>
                    </View>
                  )}
                </>
              ) : (
                <>
                  {this.state.player_arr != "NA" ? (
                    <FlatList
                      data={this.state.player_arr}
                      contentContainerStyle={{
                        marginTop: (mobileW * 3) / 100,

                        paddingBottom: (mobileW * 53) / 100,
                      }}
                      showsHorizontalScrollIndicator={false}
                      renderItem={({ item, index }) => (
                        <>
                          <View
                            style={{
                              backgroundColor: Colors.whiteColor,
                              paddingVertical: (mobileW * 2) / 100,
                              width: (mobileW * 100) / 100,
                              alignSelf: "center",
                            }}
                          >
                            {/*  */}
                            <TouchableOpacity
                              activeOpacity={0.9}
                              style={{
                                width: (mobileW * 95) / 100,
                                flexDirection: "row",
                                marginBottom: (mobileW * 1) / 100,
                                alignSelf: "center",
                              }}
                            >
                              <View
                                style={{
                                  width: (mobileW * 19) / 100,
                                  alignSelf: "center",
                                }}
                              >
                                <Image
                                  source={
                                    item.image != null
                                      ? { uri: config.img_url + item.image }
                                      : localimag.userplaceholder
                                  }
                                  style={{
                                    height: (mobileW * 14) / 100,
                                    width: (mobileW * 14) / 100,
                                    borderRadius: (mobileW * 7) / 100,
                                    alignSelf: "center",
                                  }}
                                />
                              </View>
                              <View
                                style={{
                                  width: (mobileW * 75) / 100,
                                  alignSelf: "center",
                                }}
                              >
                                <View
                                  style={{
                                    width: (mobileW * 75) / 100,
                                    justifyContent: "space-between",
                                    alignSelf: "center",
                                    flexDirection: "row",
                                  }}
                                >
                                  <Text
                                    style={{
                                      fontSize: (mobileW * 3.3) / 100,
                                      fontFamily: Font.FontSemiBold,
                                      color: Colors.black_color,
                                      //marginTop: mobileH * 0.5 / 100
                                    }}
                                  >
                                    {item.name}, {item.age}
                                  </Text>
                                  <View style={{ flexDirection: "row" }}>
                                    <View
                                      style={{ width: (mobileW * 4) / 100 }}
                                    >
                                      <Image
                                        source={{
                                          uri: config.img_url + item.club_image,
                                        }}
                                        style={{
                                          height: (mobileW * 3.5) / 100,
                                          width: (mobileW * 3.5) / 100,
                                          marginTop: (mobileW * 1.3) / 100,
                                        }}
                                      ></Image>
                                    </View>
                                    <Text
                                      style={{
                                        fontSize: (mobileW * 2.5) / 100,
                                        fontFamily: Font.FontMedium,
                                        color: Colors.lightBlck,
                                        marginTop: (mobileH * 0.5) / 100,
                                      }}
                                    >
                                      {item.club_name}
                                    </Text>
                                  </View>
                                </View>
                                <View
                                  style={{
                                    width: (mobileW * 75) / 100,
                                    justifyContent: "space-between",
                                    alignSelf: "center",
                                    flexDirection: "row",
                                  }}
                                >
                                  <View style={{ width: (mobileW * 25) / 100 }}>
                                    <Text
                                      style={{
                                        fontSize: (mobileW * 3.3) / 100,
                                        fontFamily: Font.FontSemiBold,
                                        color: Colors.theme_color,
                                        marginTop: (mobileW * 1) / 100,
                                      }}
                                    >
                                      {item.position_name}
                                    </Text>
                                    <View
                                      style={{
                                        flexDirection: "row",
                                        marginTop: (mobileW * 0.5) / 100,
                                        alignItems: "center",
                                      }}
                                    >
                                      <View
                                        style={{ width: (mobileW * 4) / 100 }}
                                      >
                                        <Image
                                          source={{
                                            uri:
                                              config.img_url +
                                              item.nationality_image,
                                          }}
                                          style={{
                                            height: (mobileW * 3.5) / 100,
                                            width: (mobileW * 3.5) / 100,
                                            //    marginTop:mobileW*1.1/100,
                                          }}
                                        ></Image>
                                      </View>
                                      <View
                                        style={{ width: (mobileW * 15) / 100 }}
                                      >
                                        <Text
                                          style={{
                                            fontSize: (mobileW * 2.7) / 100,
                                            fontFamily: Font.FontMedium,
                                            color: Colors.lightBlck,
                                            //    marginTop: mobileH * 0.5 / 100 ,
                                          }}
                                        >
                                          {item.nationality_name}
                                        </Text>
                                      </View>
                                    </View>
                                  </View>
                                  {/* save to pipeline btn */}

                                  <View
                                    style={{
                                      width: (mobileW * 50) / 100,
                                      alignSelf: "center",
                                      flexDirection: "row",
                                      justifyContent: "flex-end",
                                      marginTop: (mobileW * 3) / 100,
                                    }}
                                  >
                                    {item.already_send == 0 ? (
                                      <TouchableOpacity
                                        style={{
                                          width: (mobileW * 25) / 100,
                                          alignItems: "center",
                                        }}
                                        onPress={() => {
                                          this.sendproposaToplayer(item, index);
                                        }}
                                        activeOpacity={0.7}
                                      >
                                        <LinearGradient
                                          style={{
                                            paddingVertical:
                                              (mobileH * 0.6) / 100,
                                            borderRadius: (mobileW * 8) / 100,
                                            width: (mobileW * 25) / 100,
                                          }}
                                          start={{ x: 1, y: 0 }}
                                          end={{ x: 1, y: 1 }}
                                          colors={[
                                            Colors.ButtonGreen,
                                            Colors.ButtonYellow,
                                          ]}
                                        >
                                          <View
                                            style={{
                                              width: "100%",
                                              flexDirection: "row",
                                              alignItems: "center",
                                              justifyContent: "space-around",
                                            }}
                                          >
                                            <Text
                                              style={{
                                                fontSize: (mobileW * 2.5) / 100,
                                                fontFamily: Font.FontSemiBold,
                                                color: Colors.whiteColor,
                                                textAlign: "center",
                                              }}
                                            >
                                              {
                                                Lang_chg.sendproposal[
                                                  config.language
                                                ]
                                              }
                                            </Text>
                                          </View>
                                        </LinearGradient>
                                      </TouchableOpacity>
                                    ) : (
                                      <View
                                        style={{
                                          width: (mobileW * 25) / 100,
                                          alignItems: "center",
                                        }}
                                      >
                                        <LinearGradient
                                          style={{
                                            paddingVertical:
                                              (mobileH * 0.6) / 100,
                                            borderRadius: (mobileW * 8) / 100,
                                            width: (mobileW * 25) / 100,
                                          }}
                                          start={{ x: 1, y: 0 }}
                                          end={{ x: 1, y: 1 }}
                                          colors={[
                                            Colors.ButtonGreen,
                                            Colors.ButtonYellow,
                                          ]}
                                        >
                                          <View
                                            style={{
                                              width: "100%",
                                              flexDirection: "row",
                                              alignItems: "center",
                                              justifyContent: "space-around",
                                            }}
                                          >
                                            <Text
                                              style={{
                                                fontSize: (mobileW * 2.5) / 100,
                                                fontFamily: Font.FontSemiBold,
                                                color: Colors.whiteColor,
                                                textAlign: "center",
                                              }}
                                            >
                                              {
                                                Lang_chg.Sent_txt[
                                                  config.language
                                                ]
                                              }
                                            </Text>
                                          </View>
                                        </LinearGradient>
                                      </View>
                                    )}
                                  </View>
                                </View>
                              </View>
                            </TouchableOpacity>
                            {/*  */}
                            <View
                              style={{
                                backgroundColor: Colors.lightGray,
                                height: (mobileW * 1) / 100,
                                width: (mobileW * 100) / 100,
                                marginTop: (mobileW * 3) / 100,
                              }}
                            ></View>
                          </View>
                        </>
                      )}
                    />
                  ) : (
                    <View
                      style={{
                        width: (mobileW * 90) / 100,
                        alignSelf: "center",
                        alignItems: "center",
                        marginTop: (mobileH * 3) / 100,
                      }}
                    >
                      <Text
                        style={{
                          fontSize: (mobileW * 4) / 100,
                          color: Colors.black_color,
                          fontFamily: Font.FontMedium,
                        }}
                      >
                        {Lang_chg.empthyclub[config.language]}
                      </Text>
                    </View>
                  )}
                </>
              )}
            </View>
          </KeyboardAwareScrollView>
          {/* ----------button---------- */}
        </SafeAreaView>
        <HideWithKeyboard>
          {this.state.continueBtnStatus == true && (
            <TouchableOpacity
              style={{
                position: "absolute",
                bottom: 0,
                width: (mobileW * 100) / 100,
                paddingVertical: (mobileW * 3) / 100,
                backgroundColor: Colors.greentabbottom,
              }}
              activeOpacity={0.7}
              // onPress={() => { this.props.navigation.navigate('R_AcceptedPlayersList') }}
              // onPress={() => { this.props.navigation.navigate('R_MyProject') }}
              onPress={() => {
                this.props.navigation.navigate("R_AcceptedPlayersList", {
                  project_id: this.state.project_id,
                });
              }}
            >
              <Text
                style={{
                  fontSize: (mobileW * 4.3) / 100,
                  fontFamily: Font.FontSemiBold,
                  color: Colors.whiteColor,
                  textAlign: "center",
                }}
              >
                {Lang_chg.Continue[config.language]}
              </Text>
            </TouchableOpacity>
          )}
        </HideWithKeyboard>
      </View>
    );
  }
}
export default R_send_proposal;

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: Colors.whiteColor,
  },
});
