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
import FooterRrcruiter from "../Provider/FooterRrcruiter";
import LinearGradient from "react-native-linear-gradient";
import HideWithKeyboard from "react-native-hide-with-keyboard";
import MultiSlider from "@ptomasroos/react-native-multi-slider";
import OneSignal from "react-native-onesignal";
import { pushnotification } from "../Provider/Pushnotificationredirection";
import { firebaseprovider } from "../Provider/utilslib/Utils";
import Carousel from "react-native-banner-carousel";
class R_Home extends Component {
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
      banner_arr: "NA",
      user_id: "",
      search_player: "",
      search_club: "",
      player_arr: "",
      club_arr: "",
      user_name: "",
      user_img: "",
      email: "",
      refresh: false,
      modalFilter: false,
      // -------------------filter----------------
      values: [25, 50],
      height: [10, 140],
      nationality: "",
      position: "",
      location: "",
      latitude: "",
      longitude: "",
      position_id: "",
      nationality_id: "",
      inbox_count: 0,
    };
    this._didFocusSubscription = props.navigation.addListener(
      "focus",
      (payload) =>
        BackHandler.addEventListener("hardwareBackPress", this.handleBackPress)
    );
  }

  componentDidMount() {
    pushnotification.redirectfun(this.props);
    consolepro.consolelog("939393939939399339");
    this._willBlurSubscription = this.props.navigation.addListener(
      "blur",
      (payload) =>
        BackHandler.removeEventListener(
          "hardwareBackPress",
          this.handleBackPress
        )
    );

    this.setProfile();
    setTimeout(() => {
      // this.getplayerHome(0)
      this.getclubHome(0);
    }, 500);

    this.focusListener = this.props.navigation.addListener(
      "focus",
      async () => {
        consolepro.consolelog("I am in focus");
        // firebaseprovider.firebaseUserGetInboxCount();
        this.setState({ search_club: "", search_player: "" });
        this.setProfile();
        let filter_arr = await localStorage.getItemObject("filter_arr");
        let filter_for = await localStorage.getItemString("filter_for");
        consolepro.consolelog("filter_arr", filter_arr);
        consolepro.consolelog("filter_for", filter_for);
        //   consolepro.consolelog('tabID',this.state.tabId)

        // return false
        if (filter_arr != null) {
          if (filter_for == 1) {
            this.setState({ player_arr: filter_arr });
          }
          if (filter_for == 2) {
            this.setState({ club_arr: filter_arr });
          }
        } else {
          setTimeout(() => {
            this.getclubHome(1);
          }, 500);
        }
        //    this.getplayerHome(1)
      }
    );
  }

  multiSliderValuesChange = (values) => {
    this.setState({
      values,
    });
  };
  _onRefresh = async () => {
    consolepro.consolelog("_onRefresh", "_onRefresh");
    let filter_arr = await localStorage.getItemObject("filter_arr");
    if (filter_arr != null) {
      this.setState({ refresh: true });
      this.setState({ searchClub: "", searchPlayer: "" });
      setTimeout(() => {
        // this.getplayerHome(1)
        this.getclubHome(1);
      }, 500);
    }
  };
  setProfile = async () => {
    let user_arr = await localStorage.getItemObject("user_arr");
    if (user_arr != null) {
      this.setState({
        user_id: user_arr.user_id,
        user_name: user_arr.name,
        user_img: user_arr.image,
        email: user_arr.email,
      });
    }
  };
  getplayerHome = async (page) => {
    let user_id = await localStorage.getItemString("user_id");
    let url =
      config.baseURL +
      "recruiter_search_player_home.php?user_id=" +
      user_id +
      "&player_name=" +
      this.state.search_player;
    consolepro.consolelog("url", url);
    apifuntion
      .getApi(url, page)
      .then((obj) => {
        consolepro.consolelog(obj);
        if (obj.success == "true") {
          consolepro.consolelog("obj", obj);
          if (obj.notification_count > 0) {
            global.notification_count_1 = obj.notification_count;
          }
          consolepro.consolelog(
            "global.notification_count_1",
            global.notification_count_1
          );
          this.setState({ refresh: false });
          var data = obj.player_arr;
          if (data != "NA") {
            this.setState({ player_arr: data });
          } else {
            this.setState({ player_arr: "NA" });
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
  getclubHome = async (page) => {
    let filter_arr = await localStorage.getItemObject("filter_arr");
    let filter_for = await localStorage.getItemString("filter_for");
    consolepro.consolelog("filter_arr", filter_arr);
    consolepro.consolelog("tabID", this.state.tabId);
    if (filter_arr == null) {
      let user_id = await localStorage.getItemString("user_id");
      let url = "";
      if (user_id != null) {
        // 1 =player  , 2 = club

        if (this.state.search_club == "" && this.state.search_player == "") {
          url =
            config.baseURL +
            "recruiter_search_club_home.php?user_id=" +
            user_id;
        } else {
          if (this.state.search_club != "") {
            url =
              config.baseURL +
              "recruiter_search_club_home.php?user_id=" +
              user_id +
              "&club_name=" +
              this.state.search_club;
          } else {
            url =
              config.baseURL +
              "recruiter_search_club_home.php?user_id=" +
              user_id +
              "&player_name=" +
              this.state.search_player;
          }
        }
        consolepro.consolelog("url", url);
      }
      //    url = config.baseURL + "recruiter_search_club_home.php?user_id=" + user_id+'&club_name='+this.state.search_club;

      apifuntion
        .getApi(url, page)
        .then((obj) => {
          consolepro.consolelog(obj);
          if (obj.success == "true") {
            consolepro.consolelog("obj", obj);
            this.setState({ refresh: false });

            setTimeout(() => {
              firebaseprovider.firebaseUserGetInboxCount();
            }, 700);
            setTimeout(() => {
              let count = global.count_inbox;
              this.setState({ inbox_count: count });
              consolepro.consolelog("inbox_count", count);
            }, 2000);

            if (obj.notification_count > 0) {
              global.notification_count_1 = obj.notification_count;
            }
            var data = obj.club_arr;
            if (data != "NA") {
              this.setState({ club_arr: data, club_arr1: data });
            } else {
              this.setState({ club_arr: "NA", club_arr1: "NA" });
            }
            var data = obj.player_arr;
            if (data != "NA") {
              this.setState({ player_arr: data });
            } else {
              this.setState({ player_arr: "NA" });
            }
            var data = obj.banner_arr;
            if (data != "NA") {
              this.setState({ banner_arr: data });
            } else {
              this.setState({ banner_arr: "NA" });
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
    } else {
      this.setState({ refresh: false });
      if (filter_for == 1) {
        this.setState({ player_arr: filter_arr });
      }
      if (filter_for == 2) {
        this.setState({ club_arr: filter_arr });
      }
    }
  };

  //    for backhandler
  handleBackPress = () => {
    Alert.alert(
      Lang_chg.exit_txt[config.language],
      Lang_chg.do_you_want_exit_txt[config.language],
      [
        {
          text: Lang_chg.no_txt[config.language],
          onPress: () => consolepro.consolelog("Cancel Pressed"),
        },
        {
          text: Lang_chg.yes_txt[config.language],
          onPress: () => BackHandler.exitApp(),
        },
      ],
      {
        cancelable: false,
      }
    ); // works best when the goBack is async
    return true;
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
      search_club: "",
      search_player: "",
    });
    this.getclubHome(1);
  };

  saveplayer = (item, index) => {
    // let url = config.baseURL + "recruiter_save_unsave.php";
    let url =
      config.baseURL +
      "recruiter_save_unsave.php?user_id=" +
      this.state.user_id +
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
          var player_arr = this.state.player_arr;
          for (let i = 0; i < player_arr.length; i++) {
            if (player_arr[i].user_id == item.user_id) {
              player_arr[i].saved_status = !player_arr[i].saved_status;
            }
          }

          this.setState({
            player_arr: player_arr,
          });
          this.getplayerHome(1);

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
  saveclub = (item, index) => {
    let url =
      config.baseURL +
      "recruiter_save_unsave.php?user_id=" +
      this.state.user_id +
      "&other_user_id=" +
      item.club_id +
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
          var club_arr = this.state.club_arr;
          for (let i = 0; i < club_arr.length; i++) {
            if (club_arr[i].club_id == item.club_id) {
              club_arr[i].saved_status = !club_arr[i].saved_status;
            }
          }

          this.setState({
            club_arr: club_arr,
          });
          this.getclubHome(1);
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

  render() {
    return (
      <View style={styles.container}>
        <SafeAreaView />
        <StatusBar
          hidden={false}
          translucent={false}
          barStyle="dark-content"
          networkActivityIndicatorVisible={true}
        />
        <View
          style={{
            paddingVertical: (mobileH * 1.5) / 100,
            width: mobileW,
            backgroundColor: Colors.theme_color,
          }}
        >
          <View
            style={{
              width: (mobileW * 90) / 100,
              //alignSelf:'center',
              //justifyContent: 'center',
              marginTop: (mobileW * 8) / 100,
              marginBottom: (mobileW * 8) / 100,
            }}
          >
            <Image
              resizeMode="contain"
              style={{
                width: (mobileW * 20) / 100,
                height: (mobileW * 10) / 100,
              }}
              source={localimag.LOGO}
            ></Image>
          </View>
          <View
            style={{
              width: (mobileW * 90) / 100,
              flexDirection: "row",
              alignSelf: "center",
            }}
          >
            <View style={{ width: (mobileW * 14) / 100, alignSelf: "center" }}>
              <Image
                source={{ uri: config.img_url + this.state.user_img }}
                style={{
                  height: (mobileW * 11) / 100,
                  width: (mobileW * 11) / 100,
                  borderRadius: (mobileW * 6) / 100,
                }}
              />
            </View>
            <View style={{ width: (mobileW * 59) / 100, alignSelf: "center" }}>
              <Text
                style={{
                  fontSize: (mobileW * 4.5) / 100,
                  fontFamily: Font.FontSemiBold,
                  color: Colors.white_color,
                }}
              >
                {this.state.user_name}
              </Text>
              <Text
                style={{
                  fontSize: (mobileW * 3.1) / 100,
                  fontFamily: Font.FontMedium,
                  color: Colors.whiteColor,
                  marginTop: (mobileH * 0.5) / 100,
                }}
              >
                {this.state.email}
              </Text>
            </View>
            <TouchableOpacity
              onPress={() => {
                this.props.navigation.navigate("R_FilterHome", {
                  tabId: this.state.tabId,
                });
              }}
              style={{ width: (mobileW * 8) / 100, justifyContent: "center" }}
            >
              <Image
                source={localimag.filter1}
                style={{
                  height: (mobileW * 5) / 100,
                  width: (mobileW * 5) / 100,
                  alignSelf: "center",
                }}
              ></Image>
            </TouchableOpacity>
            <TouchableOpacity
              activeOpacity={1}
              onPress={() => {
                this.props.navigation.navigate("Notification");
              }}
              style={{ width: (mobileW * 10) / 100, justifyContent: "center" }}
            >
              <Image
                source={
                  global.notification_count_1 > 0
                    ? localimag.notification_icon
                    : localimag.bell_white
                }
                style={{
                  height: (mobileW * 5) / 100,
                  width: (mobileW * 5) / 100,
                  alignSelf: "center",
                }}
              ></Image>
            </TouchableOpacity>
          </View>
        </View>
        {/* banner start */}
        <View style={{ width: (mobileW * 90) / 100, alignSelf: "center" }}>
          {this.state.banner_arr != "NA" && (
            <Carousel
              autoplay
              style={{
                borderRadius: 20,
              }}
              autoplayTimeout={5000}
              showsPageIndicator={false}
              loop
              index={0}
              pageIndicatorStyle={{ backgroundColor: "#c3c3c3" }}
              activePageIndicatorStyle={{
                backgroundColor: Colors.theme_color,
                width: 10,
                height: 10,
                alignSelf: "center",
                borderRadius: 2,
              }}
              pageSize={(mobileW * 95) / 100}
            >
              {this.state.banner_arr.map((item, index) => {
                return (
                  <View
                    style={{
                      width: mobileW,
                      paddingVertical: (mobileH * 1) / 100,
                      borderRadius: (mobileW * 1) / 100,
                      marginTop: (mobileH * 1) / 100,
                    }}
                  >
                    <Image
                      style={{
                        width: (mobileW * 90) / 100,
                        height: (mobileW * 35) / 100,
                        borderRadius: (mobileW * 1) / 100,
                      }}
                      source={{ uri: config.img_url3 + item.image }}
                    ></Image>
                  </View>
                );
              })}
            </Carousel>
          )}
        </View>
        {/* banner end */}
        {/* tab view start */}
        <View>
          <FlatList
            data={this.state.headerList}
            contentContainerStyle={{}}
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
                    paddingVertical: (mobileW * 2) / 100,
                    width: (mobileW * 50) / 100,
                  },
                  item.status == true
                    ? {
                        borderBottomColor: Colors.greentabbottom,
                        borderBottomWidth: (mobileW * 1) / 100,
                        borderRightWidth:
                          item.id == 0
                            ? (mobileW * 1) / 100
                            : (mobileW * 0) / 100,
                        borderRightColor: "#F5F5F5",
                      }
                    : {
                        borderBottomColor: Colors.lightGray,
                        borderBottomWidth: 1,
                        borderRightWidth:
                          item.id == 0
                            ? (mobileW * 1) / 100
                            : (mobileW * 0) / 100,
                        borderRightColor: "#F5F5F5",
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
          refreshControl={
            <RefreshControl
              refreshing={this.state.refresh}
              onRefresh={this._onRefresh}
              // tintColor="black"
              colors={[Colors.theme_color]}
            />
          }
          contentContainerStyle={{
            paddingBottom: (mobileH * 10) / 100,
          }}
          keyboardShouldPersistTaps="handled"
        >
          <View style={{ width: (mobileW * 90) / 100, alignSelf: "center" }}>
            {/* -----------------Playerslist--------------------- */}
            {this.state.tabId == 0 && (
              <>
                {this.state.player_arr != "NA" ? (
                  <View
                    style={{ width: (mobileW * 90) / 100, alignSelf: "center" }}
                  >
                    {/* search  */}
                    <View
                      style={{
                        marginTop: (mobileW * 4) / 100,
                        width: (mobileW * 90) / 100,
                        alignSelf: "center",
                        flexDirection: "row",
                        justifyContent: "center",
                        alignItems: "center",
                        paddingVertical: (mobileW * 1.5) / 100,
                        // height: mobileH * 6 / 100,
                        //paddingVertical:mobileW*0./100,
                        borderRadius: (mobileW * 7) / 100,
                        borderColor: Colors.Grey2,
                        borderWidth: (mobileW * 0.1) / 100,
                        backgroundColor: Colors.whiteColor,
                      }}
                    >
                      <View
                        style={
                          {
                            //alignItems: 'center',
                            //justifyContent: 'center',
                          }
                        }
                      >
                        <Image
                          resizeMode="contain"
                          style={{
                            width: (mobileW * 4.5) / 100,
                            height: (mobileW * 4.5) / 100,
                          }}
                          source={localimag.SearchIcon}
                        ></Image>
                      </View>
                      <TextInput
                        keyboardType="default"
                        returnKeyType="done"
                        onChangeText={(txt) => {
                          this.setState({ search_player: txt });
                        }}
                        onSubmitEditing={() => {
                          Keyboard.dismiss(), this.getclubHome(1);
                        }}
                        maxLength={50}
                        style={{
                          color: Colors.black_color,
                          width: (mobileW * 70) / 100,
                          fontSize: (mobileW * 3.2) / 100,
                          fontFamily: Font.FontBold,
                          paddingVertical: (mobileW * 1.5) / 100,
                        }}
                        placeholder={Lang_chg.searchPlayer[config.language]}
                        placeholderTextColor={Colors.placeholder_color}
                        ref={(input) => {
                          this.search_player = input;
                        }}
                        value={"" + this.state.search_player + ""}
                      ></TextInput>
                      <TouchableOpacity
                        onPress={() => {
                          this.state.search_player != "" &&
                            (this.search_player.clear(),
                            this.setState({ search_player: "" }),
                            this.getclubHome(1));
                        }}
                        style={{
                          width: "10%",
                          alignItems: "flex-end",
                          justifyContent: "center",
                          paddingRight: (mobileW * 2) / 100,
                        }}
                      >
                        <Image
                          style={{
                            width: 15,
                            height: 15,
                            resizeMode: "contain",
                          }}
                          source={localimag.gray_cancel}
                        ></Image>
                      </TouchableOpacity>
                    </View>
                    {/*  */}

                    <FlatList
                      data={this.state.player_arr}
                      //horizontal={true}
                      numColumns={2}
                      showsHorizontalScrollIndicator={false}
                      showsVerticalScrollIndicator={false}
                      contentContainerStyle={{
                        paddingBottom: (mobileH * 10) / 100,
                        marginTop: (mobileW * 4) / 100,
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
                              <View
                                style={{
                                  width: (mobileW * 5) / 100,
                                  alignSelf: "flex-end",
                                }}
                              >
                                <TouchableOpacity
                                  style={{
                                    height: (mobileW * 5) / 100,
                                    width: (mobileW * 5) / 100,
                                  }}
                                  activeOpacity={1}
                                  onPress={() => this.saveplayer(item, index)}
                                >
                                  {item.save_status == 0 ? (
                                    <Image
                                      source={localimag.BookmarkIcon}
                                      style={{
                                        height: (mobileW * 5) / 100,
                                        width: (mobileW * 5) / 100,
                                        borderRadius: (mobileW * 10) / 100,
                                      }}
                                    />
                                  ) : (
                                    <Image
                                      source={localimag.BookmarkIcon}
                                      style={{
                                        height: (mobileW * 5) / 100,
                                        width: (mobileW * 5) / 100,
                                        borderRadius: (mobileW * 10) / 100,
                                        tintColor: Colors.greentabbottom,
                                      }}
                                    />
                                  )}
                                </TouchableOpacity>
                              </View>
                              <Image
                                source={
                                  item.image != null
                                    ? { uri: config.img_url + item.image }
                                    : localimag.userplaceholder
                                }
                                style={{
                                  height: (mobileW * 12) / 100,
                                  width: (mobileW * 12) / 100,
                                  borderRadius: (mobileW * 10) / 100,
                                }}
                              />
                              <View style={{ flexDirection: "row" }}>
                                <Text style={styles.Nametxt}>{item.name}</Text>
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
                                        item.nationality_image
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
                                  textAlign: "center",
                                  fontSize: (mobileW * 2.8) / 100,
                                  fontFamily: Font.FontRegular,
                                  color: Colors.theme_color,
                                }}
                              >
                                {item.position_name_string}
                              </Text>
                              <Image
                                source={{
                                  uri: config.img_url + item.club_image,
                                }}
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
                  </View>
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
                      No players available
                    </Text>
                  </View>
                )}
              </>
            )}
            {this.state.tabId == 1 && (
              <>
                {this.state.club_arr != "NA" ? (
                  <View
                    style={{ width: (mobileW * 90) / 100, alignSelf: "center" }}
                  >
                    {/* search  */}
                    <View
                      style={{
                        marginTop: (mobileW * 4) / 100,
                        width: (mobileW * 90) / 100,
                        alignSelf: "center",
                        flexDirection: "row",
                        justifyContent: "center",
                        alignItems: "center",
                        // height: mobileH * 6 / 100,
                        paddingVertical: (mobileW * 1.5) / 100,
                        borderRadius: (mobileW * 7) / 100,
                        borderColor: Colors.Grey2,
                        borderWidth: (mobileW * 0.1) / 100,
                        backgroundColor: Colors.whiteColor,
                      }}
                    >
                      <View
                        style={
                          {
                            //alignItems: 'center',
                            //justifyContent: 'center',
                          }
                        }
                      >
                        <Image
                          resizeMode="contain"
                          style={{
                            width: (mobileW * 4.5) / 100,
                            height: (mobileW * 4.5) / 100,
                          }}
                          source={localimag.SearchIcon}
                        ></Image>
                      </View>
                      <TextInput
                        keyboardType="default"
                        returnKeyType="done"
                        onChangeText={(txt) => {
                          this.setState({ search_club: txt });
                        }}
                        onSubmitEditing={() => {
                          Keyboard.dismiss(), this.getclubHome(1);
                        }}
                        maxLength={50}
                        style={{
                          color: Colors.black_color,
                          width: (mobileW * 70) / 100,
                          fontSize: (mobileW * 3.2) / 100,
                          fontFamily: Font.FontBold,
                          paddingVertical: (mobileW * 1.5) / 100,
                        }}
                        placeholder={Lang_chg.searchClub[config.language]}
                        placeholderTextColor={Colors.placeholder_color}
                        ref={(input) => {
                          this.search_club = input;
                        }}
                        value={"" + this.state.search_club + ""}
                      ></TextInput>
                      <TouchableOpacity
                        onPress={() => {
                          this.state.search_club != "" &&
                            (this.search_club.clear(),
                            this.setState({ search_club: "" }),
                            this.getclubHome(1));
                        }}
                        style={{
                          width: "10%",
                          alignItems: "flex-end",
                          justifyContent: "center",
                          paddingRight: (mobileW * 2) / 100,
                        }}
                      >
                        <Image
                          style={{
                            width: 15,
                            height: 15,
                            resizeMode: "contain",
                          }}
                          source={localimag.gray_cancel}
                        ></Image>
                      </TouchableOpacity>
                    </View>
                    {/*  */}

                    <FlatList
                      data={this.state.club_arr}
                      numColumns={2}
                      showsHorizontalScrollIndicator={false}
                      showsVerticalScrollIndicator={false}
                      contentContainerStyle={{
                        paddingBottom: (mobileH * 10) / 100,
                        marginTop: (mobileW * 4) / 100,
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
                            activeOpacity={0.9}
                            onPress={() =>
                              this.props.navigation.navigate("R_ClubsDetails", {
                                club_id: item.club_id,
                              })
                            }
                            style={styles.RecruiterView}
                          >
                            <View style={styles.RecruiterView1}>
                              <View
                                style={{
                                  width: (mobileW * 5) / 100,
                                  alignSelf: "flex-end",
                                }}
                              >
                                <TouchableOpacity
                                  style={{
                                    height: (mobileW * 5) / 100,
                                    width: (mobileW * 5) / 100,
                                  }}
                                  activeOpacity={1}
                                  onPress={() => this.saveclub(item, index)}
                                >
                                  {item.save_status == 0 ? (
                                    <Image
                                      source={localimag.BookmarkIcon}
                                      style={{
                                        height: (mobileW * 5) / 100,
                                        width: (mobileW * 5) / 100,
                                        borderRadius: (mobileW * 10) / 100,
                                        // tintColor:Colors.greentabbottom
                                      }}
                                    />
                                  ) : (
                                    <Image
                                      source={localimag.BookmarkIcon}
                                      style={{
                                        height: (mobileW * 5) / 100,
                                        width: (mobileW * 5) / 100,
                                        borderRadius: (mobileW * 10) / 100,
                                        tintColor: Colors.greentabbottom,
                                      }}
                                    />
                                  )}
                                </TouchableOpacity>
                              </View>
                              <Image
                                source={
                                  item.image != null
                                    ? { uri: config.img_url + item.image }
                                    : localimag.userplaceholder
                                }
                                style={{
                                  height: (mobileW * 12) / 100,
                                  width: (mobileW * 12) / 100,
                                }}
                              />
                              <View style={{ flexDirection: "row" }}>
                                <Text style={styles.Nametxt}>{item.name}</Text>
                                <View
                                  style={{
                                    width: (mobileW * 6) / 100,
                                    alignSelf: "center",
                                  }}
                                >
                                  <Image
                                    source={{
                                      uri:
                                        config.img_url + item.nationality_image,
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
                                  fontSize: (mobileW * 2.3) / 100,
                                  fontFamily: Font.FontRegular,
                                  color: Colors.theme_color,
                                }}
                              >
                                {Lang_chg.foundedin[config.language]}{" "}
                                {item.founded_years}
                              </Text>
                              <View
                                style={{
                                  marginTop: (mobileW * 2.5) / 100,
                                  flexDirection: "row",
                                  width: (mobileW * 8) / 100,
                                  justifyContent: "space-between",
                                }}
                              >
                                {/* <Image source={localimag.groupColor1}
                                        style={{
                                            height: mobileW * 3 / 100,
                                            width: mobileW * 3/ 100,
                                            marginTop:mobileW*2.5/100,
                                            alignSelf:'center'
                                        }} /> */}
                                <View
                                  style={{
                                    borderRadius: 50,
                                    borderWidth: (mobileW * 1.5) / 100,
                                    borderColor: item.club_color_arr[0],
                                    height: (mobileW * 3) / 100,
                                    width: (mobileW * 3) / 100,
                                    backgroundColor: item.club_color_arr[0],
                                  }}
                                ></View>
                                {item.club_color_arr.length > 1 && (
                                  <View
                                    style={{
                                      borderRadius: 50,
                                      borderWidth: (mobileW * 1.5) / 100,
                                      borderColor: item.club_color_arr[1],
                                      height: (mobileW * 3) / 100,
                                      width: (mobileW * 3) / 100,
                                      backgroundColor: item.club_color_arr[1],
                                    }}
                                  ></View>
                                )}
                                {/* <Image source={localimag.whiteDot}
                                        style={{
                                            height: mobileW * 3 / 100,
                                            width: mobileW * 3/ 100,
                                            marginTop:mobileW*2.5/100,
                                            alignSelf:'center'
                                        }} /> */}
                              </View>
                            </View>
                          </TouchableOpacity>
                        </View>
                      )}
                    />
                  </View>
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
                      No clubs available
                    </Text>
                  </View>
                )}
              </>
            )}
          </View>
        </KeyboardAwareScrollView>
        {/* ------------modalhome filter------------- */}
        <Modal
          animationType="slide"
          transparent={true}
          visible={this.state.modalFilter}
          onRequestClose={() => {
            this.setState({ modalFilter: false });
          }}
        >
          <View style={{ flex: 1, backgroundColor: Colors.whiteColor }}>
            <SafeAreaView style={styles.container}>
              <StatusBar
                hidden={false}
                backgroundColor={Colors.whiteColor}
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
                  onPress={() => {
                    this.setState({ modalFilter: false });
                  }}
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
                    {Lang_chg.Filter_txt[config.language]}
                  </Text>
                </View>
                <View style={{ width: (mobileW * 10) / 100 }}></View>
              </View>
              {/* Header end*/}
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
                    width: (mobileW * 90) / 100,
                    alignSelf: "center",
                    marginTop: (mobileH * 10) / 100,
                  }}
                >
                  {/* --------------location--------------- */}

                  <Text style={styles.Labeltxt}>
                    {Lang_chg.location[config.language]}
                  </Text>
                  <TouchableOpacity
                    onPress={() => {
                      this.setState({ modalFilter: false }),
                        this.props.navigation.navigate("Location");
                    }}
                    style={styles.ViewText}
                  >
                    <View style={{ width: "6%" }}>
                      <Image
                        style={styles.image}
                        source={localimag.location}
                      ></Image>
                    </View>
                    {this.state.location != "" ? (
                      <Text
                        style={{
                          width: (mobileW * 77) / 100,
                          color: Colors.black_color,
                          // justifyContent: 'center',
                          paddingLeft: (mobileW * 1.5) / 100,
                          alignSelf: "center",
                          fontSize: (mobileW * 3.3) / 100,
                          fontFamily: Font.FontMedium,
                          paddingTop:
                            config.device_type == "ios"
                              ? (mobileW * 3) / 100
                              : (mobileW * 2) / 100,
                          paddingBottom:
                            config.device_type == "ios"
                              ? (mobileW * 3.5) / 100
                              : (mobileW * 3) / 100,
                        }}
                      >
                        {this.state.location}
                      </Text>
                    ) : (
                      <Text
                        style={{
                          width: (mobileW * 77) / 100,
                          color: Colors.GreyPlaceholder,
                          // justifyContent: 'center',
                          paddingLeft: (mobileW * 1.5) / 100,
                          alignSelf: "center",
                          fontSize: (mobileW * 3.3) / 100,
                          fontFamily: Font.FontMedium,
                          paddingTop:
                            config.device_type == "ios"
                              ? (mobileW * 3) / 100
                              : (mobileW * 2) / 100,
                          paddingBottom:
                            config.device_type == "ios"
                              ? (mobileW * 3.5) / 100
                              : (mobileW * 3) / 100,
                        }}
                      >
                        {Lang_chg.SelectLocation[config.language]}
                      </Text>
                    )}
                    <Image
                      style={styles.ArrowStyle}
                      source={localimag.RightArrow}
                    ></Image>
                  </TouchableOpacity>
                  <View style={styles.BottomLine}></View>
                  {/* --------------position on the playing field------------ */}
                  <Text
                    style={[
                      styles.Labeltxt,
                      { marginTop: (mobileH * 3) / 100 },
                    ]}
                  >
                    {Lang_chg.PositionPlayingField[config.language]}
                  </Text>
                  <TouchableOpacity
                    onPress={() => this.setState({})}
                    style={styles.ViewText}
                  >
                    <View style={{ width: "6%" }}>
                      <Image
                        style={styles.image}
                        source={localimag.soccer_playerGray}
                      ></Image>
                    </View>
                    {this.state.position != "" ? (
                      <Text
                        style={{
                          width: (mobileW * 77) / 100,
                          color: Colors.black_color,
                          // justifyContent: 'center',
                          paddingLeft: (mobileW * 1.5) / 100,
                          alignSelf: "center",
                          fontSize: (mobileW * 3.3) / 100,
                          fontFamily: Font.FontMedium,
                          paddingTop:
                            config.device_type == "ios"
                              ? (mobileW * 3) / 100
                              : (mobileW * 2) / 100,
                          paddingBottom:
                            config.device_type == "ios"
                              ? (mobileW * 3.5) / 100
                              : (mobileW * 3) / 100,
                        }}
                      >
                        {this.state.position}
                      </Text>
                    ) : (
                      <Text
                        style={{
                          width: (mobileW * 77) / 100,
                          color: Colors.GreyPlaceholder,
                          // justifyContent: 'center',
                          paddingLeft: (mobileW * 1.5) / 100,
                          alignSelf: "center",
                          fontSize: (mobileW * 3.3) / 100,
                          fontFamily: Font.FontMedium,
                          paddingTop:
                            config.device_type == "ios"
                              ? (mobileW * 3) / 100
                              : (mobileW * 2) / 100,
                          paddingBottom:
                            config.device_type == "ios"
                              ? (mobileW * 3.5) / 100
                              : (mobileW * 3) / 100,
                        }}
                      >
                        {Lang_chg.select_position_txt[config.language]}
                      </Text>
                    )}
                    <Image
                      style={styles.ArrowStyle}
                      source={localimag.RightArrow}
                    ></Image>
                  </TouchableOpacity>
                  <View style={styles.BottomLine}></View>
                  {/* --------------nationality--------------- */}

                  <Text
                    style={[
                      styles.Labeltxt,
                      { marginTop: (mobileH * 3) / 100 },
                    ]}
                  >
                    {Lang_chg.Nationality[config.language]}
                  </Text>
                  <TouchableOpacity
                    onPress={() =>
                      this.setState({
                        nationality_arr: this.state.nationality_arr1,
                        modalNationality: true,
                      })
                    }
                    style={styles.ViewText}
                  >
                    <View style={{ width: "6%" }}>
                      <Image
                        style={styles.image}
                        source={localimag.Nationality}
                      ></Image>
                    </View>
                    {this.state.nationality != "" ? (
                      <Text
                        style={{
                          width: (mobileW * 77) / 100,
                          color: Colors.black_color,
                          // justifyContent: 'center',
                          paddingLeft: (mobileW * 1.5) / 100,
                          alignSelf: "center",
                          fontSize: (mobileW * 3.3) / 100,
                          fontFamily: Font.FontMedium,
                          paddingTop:
                            config.device_type == "ios"
                              ? (mobileW * 3) / 100
                              : (mobileW * 2) / 100,
                          paddingBottom:
                            config.device_type == "ios"
                              ? (mobileW * 3.5) / 100
                              : (mobileW * 3) / 100,
                        }}
                      >
                        {this.state.nationality}
                      </Text>
                    ) : (
                      <Text
                        style={{
                          width: (mobileW * 77) / 100,
                          color: Colors.GreyPlaceholder,
                          // justifyContent: 'center',
                          paddingLeft: (mobileW * 1.5) / 100,
                          alignSelf: "center",
                          fontSize: (mobileW * 3.3) / 100,
                          fontFamily: Font.FontMedium,
                          paddingTop:
                            config.device_type == "ios"
                              ? (mobileW * 3) / 100
                              : (mobileW * 2) / 100,
                          paddingBottom:
                            config.device_type == "ios"
                              ? (mobileW * 3.5) / 100
                              : (mobileW * 3) / 100,
                        }}
                      >
                        {Lang_chg.SelectNationality[config.language]}
                      </Text>
                    )}
                    <Image
                      style={styles.ArrowStyle}
                      source={localimag.RightArrow}
                    ></Image>
                  </TouchableOpacity>
                  <View style={styles.BottomLine}></View>

                  {/* --------------slider------------- */}

                  <Text
                    style={[
                      styles.Labeltxt,
                      { marginTop: (mobileH * 3) / 100 },
                    ]}
                  >
                    {Lang_chg.Age[config.language]}
                  </Text>
                  <View style={styles.ViewText}>
                    <MultiSlider
                      values={[this.state.values[0], this.state.values[1]]}
                      sliderLength={(mobileW * 90) / 100}
                      onValuesChange={this.multiSliderValuesChange}
                      min={18}
                      max={110}
                      step={1}
                      selectedStyle={{
                        backgroundColor: Colors.theme_color,
                        paddingVertical: (mobileW * 0.5) / 100,
                      }}
                      unselectedStyle={{
                        backgroundColor: Colors.theme_color,
                        borderRadius: (mobileW * 10) / 100,
                        paddingVertical: (mobileW * 0.5) / 100,
                      }}
                      markerStyle={{
                        backgroundColor: Colors.whiteColor,
                        borderColor: Colors.theme_color,
                        borderWidth: 5,
                        elevation: 5,
                        shadowColor: "#000",
                        shadowOffset: { width: 1, height: 1 },
                        shadowOpacity: 0.5,
                        height: (mobileW * 5) / 100,
                        width: (mobileW * 5) / 100,
                      }}
                      pressedMarkerStyle={{
                        backgroundColor: Colors.theme_color,
                        borderColor: Colors.whiteColor,
                        borderRadius: (mobileW * 10) / 100,
                      }}
                    />
                  </View>
                  <View
                    style={[
                      styles.ViewText,
                      { justifyContent: "space-between" },
                    ]}
                  >
                    <Text style={styles.Labeltxt}>{this.state.values[0]}</Text>
                    <Text style={styles.Labeltxt}>{this.state.values[1]}</Text>
                  </View>

                  {/* ----------button---------- */}
                  <View
                    style={{
                      width: (mobileW * 90) / 100,
                      marginTop: (mobileH * 35) / 100,
                      flexDirection: "row",
                      justifyContent: "space-between",
                    }}
                  >
                    <TouchableOpacity
                      activeOpacity={0.7}
                      style={{
                        width: (mobileW * 43) / 100,
                        paddingVertical: (mobileW * 3) / 100,
                        alignSelf: "center",
                        justifyContent: "center",
                        alignItems: "center",
                        borderRadius: (mobileW * 8) / 100,
                        borderWidth: 1,
                        borderColor: Colors.lightGreen1,
                      }}
                      //onPress={() => { this.props.navigation.navigate('R_Search_Candidate') }}
                    >
                      <Text
                        style={{
                          fontSize: (mobileW * 3.7) / 100,
                          fontFamily: Font.FontSemiBold,
                          color: Colors.ButtonYellow,
                        }}
                      >
                        {Lang_chg.reset_txt[config.language]}
                      </Text>
                    </TouchableOpacity>
                    <TouchableOpacity
                      activeOpacity={0.7}
                      // onPress={() => { this.props.navigation.navigate('R_Search_Candidate') }}
                    >
                      <LinearGradient
                        style={{
                          width: (mobileW * 43) / 100,
                          paddingVertical: (mobileW * 3.2) / 100,
                          alignSelf: "center",
                          justifyContent: "center",
                          alignItems: "center",
                          borderRadius: (mobileW * 8) / 100,
                        }}
                        start={{ x: 1, y: 0 }}
                        end={{ x: 1, y: 1 }}
                        colors={[Colors.ButtonGreen, Colors.ButtonYellow]}
                      >
                        <Text
                          style={{
                            fontSize: (mobileW * 3.7) / 100,
                            fontFamily: Font.FontSemiBold,
                            color: Colors.whiteColor,
                          }}
                        >
                          {Lang_chg.search[config.language]}
                        </Text>
                      </LinearGradient>
                    </TouchableOpacity>
                  </View>
                </View>
              </KeyboardAwareScrollView>
            </SafeAreaView>
          </View>
        </Modal>

        {/* ============================Footer ====================== */}
        <HideWithKeyboard>
          <View style={{ width: mobileW, position: "absolute", bottom: 0 }}>
            <FooterRrcruiter
              activepage="R_Home"
              usertype={1}
              footerpage={[
                {
                  fname: "Home",
                  name: "R_Home",
                  image: localimag.homeinactive_icon,
                  activeimage: localimag.homeactive_icon,
                  countshow: false,
                },
                {
                  fname: "My Projects",
                  name: "R_MyProject",
                  image: localimag.myproject,
                  activeimage: localimag.project_active,
                  countshow: false,
                },
                {
                  fname: "Messages",
                  name: "R_Messages",
                  image: localimag.message,
                  activeimage: localimag.mesage_active,
                  countshow: this.state.inbox_count,
                },
                {
                  fname: "My Earnings",
                  name: "R_MyEarnings",
                  image: localimag.coin,
                  activeimage: localimag.earningactive,
                  countshow: false,
                },
                {
                  fname: "Profile",
                  name: "R_Profile",
                  image: localimag.profileinactive_icon,
                  activeimage: localimag.profileactive_icon,
                  countshow: false,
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
          </View>
        </HideWithKeyboard>
      </View>
    );
  }
}
export default R_Home;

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
    width: (mobileW * 41) / 100,
    borderRadius: (mobileW * 2) / 100,
    alignItems: "center",
    alignSelf: "center",
    paddingVertical: (mobileH * 1) / 100,
    //marginRight: mobileW * 5 / 100,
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
  BottomLine: {
    width: "100%",
    alignSelf: "center",
    borderBottomWidth: 0.8,
    borderBottomColor: Colors.greyColor,
  },
  ArrowStyle: {
    width: (mobileW * 4) / 100,
    height: (mobileW * 5) / 100,
    resizeMode: "contain",
  },
  image: {
    marginLeft: (-mobileW * 0.5) / 100,
    width: (mobileW * 4) / 100,
    height: (mobileW * 4) / 100,
    resizeMode: "contain",
  },
  ViewText: {
    flexDirection: "row",
    width: (mobileW * 90) / 100,
    alignSelf: "center",
    justifyContent: "center",
    alignItems: "center",
    //padding: mobileW * 0.2 / 100,
  },
});
