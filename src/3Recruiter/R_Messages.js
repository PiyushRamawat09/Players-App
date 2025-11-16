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
  firebaseprovider,
} from "../Provider/utilslib/Utils";
import { KeyboardAwareScrollView } from "react-native-keyboard-aware-scroll-view";
import HideWithKeyboard from "react-native-hide-with-keyboard";
import firebase from "../ChatProvider/Config1";
import FooterRrcruiter from "../Provider/FooterRrcruiter";
import LinearGradient from "react-native-linear-gradient";

class R_Messages extends Component {
  _didFocusSubscription;
  _willBlurSubscription;

  constructor(props) {
    super(props);
    this.state = {
      tabId: 0,
      headerList: [
        { id: 0, name: Lang_chg.All[config.language], status: true },
        { id: 1, name: Lang_chg.players[config.language], status: false },
        { id: 2, name: Lang_chg.Clubs[config.language], status: false },
      ],
      allMsgArr: [
        {
          index: 1,
          name: "Atlético  Madrid",
          date: "10:00 AM",
          chech: localimag.check_icon_c2,
          details: "Atlético sent a counter offer",
          // del: 'Decorators',
          message: "Club",
          img: localimag.whitebglogo,
          pagename: "Chat1",
          status: true,
        },
        {
          index: 2,
          name: "Johannes Schenk, 20",
          date: "08:00 AM",
          details: "Hello",
          // del: 'Caterers',
          message: "Player",
          img: localimag.boy5,
          pagename: "ChatDemo",
          status: true,
        },
        {
          index: 3,
          name: "Michael jonas, 21",
          date: "07:00 AM",
          chech: localimag.check_icon_c2,
          details: "johannas accepted the cost fee",
          // del: 'Dj & Sound',
          message: "Player",
          img: localimag.Boy2,
          pagename: "ChatDemo",
        },
        {
          index: 4,
          name: "Bayern Munich",
          date: "06:00 AM",
          details: "Sure i will wait",
          // del: 'Dj & Sound',
          message: "club",
          img: localimag.FrameProfile,
          pagename: "ChatDemo",
        },
      ],
      playersArr: [
        {
          index: 0,
          name: "Johannes Schenk, 20",
          date: "08:00 AM",
          details: "Hello",
          // del: 'Caterers',
          message: "Player",
          img: localimag.boy5,
          pagename: "ChatDemo",
          status: true,
        },
        {
          index: 2,
          name: "Michael jonas, 21",
          date: "07:00 AM",
          chech: localimag.check_icon_c2,
          details: "johannas accepted the cost fee",
          // del: 'Dj & Sound',
          message: "Player",
          img: localimag.Boy2,
          pagename: "ChatDemo",
        },
      ],
      ClubsArr: [
        {
          index: 1,
          name: "Atlético  Madrid",
          date: "10:00 AM",
          chech: localimag.check_icon_c2,
          details: "Atlético sent a counter offer",
          // del: 'Decorators',
          message: "Club",
          img: localimag.whitebglogo,
          pagename: "Chat1",
          status: true,
        },
        {
          index: 2,
          name: "Bayern Munich",
          date: "06:00 AM",
          details: "Sure i will wait",
          // del: 'Dj & Sound',
          message: "club",
          img: localimag.FrameProfile,
          pagename: "ChatDemo",
        },
      ],
      user_id: 1,
      search: false,
      searchtxt: "",
      inboxmessage: [],
      inboxmessage2: [],
    };
    this._didFocusSubscription = props.navigation.addListener(
      "focus",
      (payload) =>
        BackHandler.addEventListener("hardwareBackPress", this.handleBackPress)
    );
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
    consolepro.consolelog("I am on Chats page");
    this.props.navigation.addListener("focus", (payload) => {
      firebaseprovider.firebaseUserGetInboxCount();
      //firebaseprovider.getMyInboxAllDataNew()
      this.getMyInboxAllData1();
      this.showUserInbox();
    });
    // firebaseprovider.firebaseUserGetInboxCount();
    //     firebaseprovider.getMyInboxAllDataNew()
    this.getMyInboxAllData1();
    this.showUserInbox();
  }
  handleBackPress = () => {
    return true;
  };

  getMyInboxAllData1 = async () => {
    consolepro.consolelog("getMyInboxAllData123");
    userdata = await localStorage.getItemObject("user_arr");
    //---------- firbase code get user inbox ---------------
    if (userdata != null) {
      var id = "u_" + userdata.user_id;
      consolepro.consolelog("id", id);
      consolepro.consolelog("inboxoffcheck", inboxoffcheck);
      consolepro.consolelog("userChatIdGlobal", userChatIdGlobal);
      if (inboxoffcheck > 0) {
        consolepro.consolelog("getMyInboxAllDatainboxoffcheck");
        // var queryOffinbox = firebase.database().ref('users/' + id + '/myInbox/').child(userChatIdGlobal);
        // queryOffinbox.off('child_changed');
      }

      var queryUpdatemyinboxmessage = firebase
        .database()
        .ref("users/" + id + "/myInbox/");
      queryUpdatemyinboxmessage.on("child_changed", (data) => {
        consolepro.consolelog("inboxkachildchangemessage", data.toJSON());
        setTimeout(() => {
          this.showUserInbox();
        }, 1000);
      });

      var queryUpdatemyinboxadded = firebase
        .database()
        .ref("users/" + id + "/myInbox/");
      queryUpdatemyinboxadded.on("child_added", (data) => {
        consolepro.consolelog("inboxkaadded", data.toJSON());
        setTimeout(() => {
          this.showUserInbox();
        }, 1000);
      });
    }
  };
  convertTimeAllFormat = (time11, format) => {
    consolepro.consolelog(" convertTimeAllFormat time11", time11);
    time11 = parseInt(time11);
    var date1 = new Date(time11);
    var curr_day = date1.getDay();
    var curr_date = date1.getDate();
    var curr_month = date1.getMonth(); //Months are zero based
    var curr_year = date1.getFullYear();
    var hours = date1.getHours();
    var minutes = date1.getMinutes();
    if (format == 12) {
      var ampm = hours >= 12 ? "PM" : "AM";
      hours = hours % 12;
      hours = hours ? hours : 12; // the hour '0' should be '12'
      minutes = minutes < 10 ? "0" + minutes : minutes;
      var strTime = hours + ":" + minutes + " " + ampm;
    } else if (format == 24) {
      var ampm = hours >= 12 ? "PM" : "AM";
      //hours = hours < 10 ? '0'+hours : hours;
      minutes = minutes < 10 ? "0" + minutes : minutes;
      var strTime = hours + ":" + minutes;
    } else if (format == "other") {
      var ampm = hours >= 12 ? "PM" : "AM";
      hours = hours % 12;
      hours = hours ? hours : 12; // the hour '0' should be '12'
      minutes = minutes < 10 ? "0" + minutes : minutes;
      var strTimeAll = hours + ":" + minutes + " " + ampm;
      var strTime =
        curr_date +
        ". " +
        m_names_sort[curr_month] +
        " " +
        curr_year +
        " " +
        strTimeAll;
    } else if (format == "ago") {
      var strTime = timeSince(new Date(time11));
    } else if (format == "date_time") {
      var date = new Date(time11);

      var seconds = Math.floor((new Date() - date) / 1000);
      var interval = Math.floor(seconds / 3600);
      if (interval <= 24) {
        var ampm = hours >= 12 ? "PM" : "AM";
        hours = hours % 12;
        hours = hours ? hours : 12; // the hour '0' should be '12'
        minutes = minutes < 10 ? "0" + minutes : minutes;
        var strTime = hours + ":" + minutes + " " + ampm;
      } else {
        var curr_month = date1.getMonth() + 1; //Months are zero based
        var curr_year = date1.getFullYear();
        var curr_year_small = String(curr_year);
        consolepro.consolelog("curr_year_small", curr_year_small);
        curr_year_small = curr_year_small.substring(2, 4);
        consolepro.consolelog("curr_year_small", curr_year_small);
        var strTime = curr_month + "/" + curr_date + "/" + curr_year_small;
      }
    } else if (format == "date_time_full") {
      var date = new Date(time11);

      var seconds = Math.floor((new Date() - date) / 1000);
      var interval = Math.floor(seconds / 3600);
      if (interval <= 24) {
        var ampm = hours >= 12 ? "PM" : "AM";
        hours = hours % 12;
        hours = hours ? hours : 12; // the hour '0' should be '12'
        minutes = minutes < 10 ? "0" + minutes : minutes;
        var strTime = hours + ":" + minutes + " " + ampm;
      } else {
        var curr_month = date1.getMonth() + 1; //Months are zero based
        var curr_year = date1.getFullYear();
        var curr_year_small = String(curr_year);
        consolepro.consolelog("curr_year_small", curr_year_small);
        curr_year_small = curr_year_small.substring(2, 4);
        consolepro.consolelog("curr_year_small", curr_year_small);

        var ampm = hours >= 12 ? "PM" : "AM";
        hours = hours % 12;
        hours = hours ? hours : 12; // the hour '0' should be '12'
        minutes = minutes < 10 ? "0" + minutes : minutes;
        var strTimeAll = hours + ":" + minutes + " " + ampm;

        var strTime =
          curr_month +
          "/" +
          curr_date +
          "/" +
          curr_year_small +
          " " +
          strTimeAll;
      }
    }

    return strTime;
  };

  showUserInbox = async () => {
    consolepro.consolelog("showUserInboxmesssagepabgewala");
    let userdata = await localStorage.getItemObject("user_arr");
    var user_id = userdata.user_id;
    var login_type = userdata.login_type;

    var user_id_send = "u_" + user_id;
    var other_user_id_send = "u_" + other_user_id;
    var inbox_id_me = "u_" + other_user_id;
    var inbox_id_other = "u_" + user_id;

    var FirebaseInboxJsonInbox = [];
    var query = firebase.database().ref("users/" + user_id_send + "/myInbox/");
    consolepro.consolelog("queryyyy", query);
    query.once("value", (snap) => {
      consolepro.consolelog("inbox data me", snap.toJSON());

      snap.forEach(function (item) {
        var itemVal = item.val();
        consolepro.consolelog("itemVal@@", itemVal);
        FirebaseInboxJsonInbox.push(itemVal);
      });
    });

    consolepro.consolelog("FirebaseInboxJsonInbox", FirebaseInboxJsonInbox);
    var len = FirebaseInboxJsonInbox.length;
    consolepro.consolelog("FirebaseInboxJsonInbox len", len);

    // consolepro.consolelog('user inbox data',data.val().count);
    // var count_old = data.val() == null ? 0 : data.val().count;
    // consolepro.consolelog('count_old_check', count_old);

    inboxoffcheck = 1;
    var inbox = [];
    consolepro.consolelog(
      "FirebaseInboxJsonInbox get in-box121",
      FirebaseInboxJsonInbox
    );
    var len = FirebaseInboxJsonInbox.length;
    consolepro.consolelog("FirebaseInboxJson len", len);
    if (len > 0) {
      FirebaseInboxJsonInbox.sort((a, b) => {
        var x = a.lastMsgTime,
          y = b.lastMsgTime;
        return x > y ? -1 : x < y ? 1 : 0;
      });
      consolepro.consolelog("FirebaseInboxJsonmessage", FirebaseInboxJson);
      console.log("FirebaseInboxJsonmessage", FirebaseInboxJsonInbox);
      let other_user_id55 = 0;

      for (let k = 0; k < FirebaseInboxJsonInbox.length; k++) {
        let keyValue = FirebaseInboxJsonInbox[k];

        consolepro.consolelog("message user_id", keyValue);
        var other_user_id = keyValue.user_id;
        var blockstatus = keyValue.block_status;
        other_user_id55 = keyValue.user_id;
        consolepro.consolelog("other_user_id55", other_user_id55);
        consolepro.consolelog("other_user_id", other_user_id);
        consolepro.consolelog("FirebaseUserJson131234", FirebaseUserJson);
        var user_data_other = FirebaseUserJson.findIndex(
          (x) => x.user_id == other_user_id
        );
        consolepro.consolelog("user_data_other", user_data_other);
        if (user_data_other != -1) {
          var userDataMe = FirebaseUserJson[user_data_other];

          consolepro.consolelog("userdata", userDataMe);
          var count = keyValue.count;
          var lastMessageType = keyValue.lastMessageType;
          var lastMsg = keyValue.lastMsg;
          var lastMsgTime = keyValue.lastMsgTime;

          consolepro.consolelog("lastMsg", lastMsg);
          var userId = userDataMe.user_id;
          if (userDataMe.login_type == "app") {
            var userImage = config.img_url + userDataMe.image;
          } else {
            var userImage = config.img_url + userDataMe.image;
          }

          var userName = userDataMe.name;
          var onlineStatus = userDataMe.onlineStatus;
          var user_type = userDataMe.user_type;
          var age = userDataMe.age;

          var lastMsgShow = "";
          if (lastMessageType == "text") {
            lastMsgShow = lastMsg;
          } else if (lastMessageType == "image") {
            lastMsgShow = "Photo";
          }

          var imgOnline = "";

          var countHtml = "";
          consolepro.consolelog("lastMsgTime", lastMsgTime);
          if (lastMsgTime != "") {
            lastMsgTime = this.convertTimeAllFormat(lastMsgTime, "date_time");
            countHtml = "";
          } else {
            lastMsgTime = "";
          }
          if (count > 0) {
            countHtml = count;
          }
          consolepro.consolelog("myuserid", user_id);
          consolepro.consolelog("otheruserid", other_user_id);
          var blockinbox = "no";

          if (FirebaseUserJson.length > 0) {
            var find_inbox_index2 = FirebaseUserJson.findIndex(
              (x) => x.user_id == other_user_id
            );
            consolepro.consolelog("find_inbox_index", find_inbox_index2);

            if (find_inbox_index2 != -1) {
              if ("myInbox" in FirebaseUserJson[find_inbox_index2]) {
                let myinbox2 = FirebaseUserJson[find_inbox_index2].myInbox;
                if (myinbox2 != undefined) {
                  //  myinbox=myinbox.findIndex(x => x.user_id == other_user_id)
                  consolepro.consolelog("myinbox2", myinbox2);
                  if (inbox_id_other in myinbox2) {
                    let myinboxdata = myinbox2[inbox_id_other];

                    consolepro.consolelog("inbox_id_me", inbox_id_me);
                    consolepro.consolelog("inbox_id_other", inbox_id_other);

                    blockinbox = myinboxdata.block_status;

                    consolepro.consolelog("blockinbox290", blockinbox);

                    // this.setState({blocked_by_other_user:blockinbox})
                  }
                }
              }
            }
          }

          if (user_id != other_user_id) {
            let data5 = {
              name: userName,
              images: userImage,
              message: lastMsgShow,
              time: lastMsgTime,
              count: count,
              other_user_id: other_user_id,
              blockstatus: blockstatus,
              vip_staus_me: userdata.vip_staus_me,
              online_status: onlineStatus,
              blockinbox: blockinbox,
              user_type: user_type,
              age: age,
            };
            consolepro.consolelog("lastMsgShowlastMsgShow", lastMsgShow);
            consolepro.consolelog("nilesh1 count", count);
            consolepro.consolelog("upervalapushdataconsole", data5);

            inbox.push(data5);
            consolepro.consolelog("pushdataconsoleafter", inbox);
          }
        }
        consolepro.consolelog("inboxmessage", inbox);

        // }
      }
    }

    this.setState({
      inboxmessage: inbox,
      inboxmessage2: inbox,
      refresh: false,
    });
  };

  SearchFilterFunction = (text) => {
    let data1 = this.state.inboxmessage2;
    const newData = data1.filter(function (item) {
      const itemData = item.name ? item.name.toUpperCase() : "".toUpperCase();
      const textData = text.toUpperCase();
      return itemData.indexOf(textData) > -1;
    });

    if (newData.length > 0) {
      this.setState({
        inboxmessage: newData,
      });
    } else {
      this.setState({
        inboxmessage: "NA",
      });
      this.setState({ msg: "This Type of data is not available" });
    }
  };

  _onRefresh = () => {
    this.setState({ refresh: true });
    this.showUserInbox();
  };

  loadMore = () => {
    consolepro.consolelog("vikas");
    if (this.state.notification_arr != "NA") {
      this.setState(
        {
          loadMoreloading: true,
          page: this.state.page + 1,
        },
        () => {
          this.getallnotification1();
        }
      );
    }
  };

  checkfreindstatus = async (item) => {
    this.props.navigation.navigate("Chat", {
      chatdata: {
        other_user_id: item.other_user_id,
        other_user_name: item.name,
        image: item.images,
        blockstatus: item.blockstatus,
      },
    });
  };
  //2-------  class_arr1 error-------//
  StudentErrorImage2 = (item, index) => {
    consolepro.consolelog("I am in image error image");
    let data = this.state.inboxmessage;
    data[index].images = null;
    this.setState({ inboxmessage: data });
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
  renderitem = ({ item, index }) => {
    if (this.state.inboxmessage.length >= 0) {
      consolepro.consolelog("item.image", item.images);
      consolepro.consolelog("titleee-", item);
      return (
        <>
          {this.state.tabId == 0 && (
            <TouchableOpacity
              onPress={() => {
                this.checkfreindstatus(item);
              }}
              style={{
                width: mobileW,
                paddingHorizontal: (mobileW * 2) / 100,
                backgroundColor: Colors.whiteColor,
                paddingVertical: (mobileH * 1.5) / 100,
                marginTop: (mobileH * 0.5) / 100,
                justifyContent: "center",
                alignItems: "center",
                alignSelf: "center",
                borderBottomWidth: (mobileW * 0.3) / 100,
                borderColor: Colors.lightGray,
              }}
            >
              <View
                style={{
                  alignItems: "flex-start",
                  flexDirection: "row",
                  alignSelf: "center",
                  justifyContent: "center",
                }}
              >
                <View
                  style={{
                    alignSelf: "flex-start",
                    paddingRight: (mobileW * 3) / 100,
                    alignItems: "center",
                    marginTop: (mobileH * 0.8) / 100,
                  }}
                >
                  <Image
                    style={{
                      width: (mobileW * 12) / 100,
                      height: (mobileW * 12) / 100,
                      borderRadius: (mobileW * 15) / 100,
                    }}
                    source={
                      item.images != null &&
                      item.images !=
                        "https://youngdecade.org/2023/soccer/webservice/images/undefined"
                        ? { uri: item.images }
                        : localimag.userplaceholder
                    }
                  ></Image>
                </View>
                <View>
                  <View
                    style={{
                      flexDirection: "row",
                      width: (mobileW * 75) / 100,
                      justifyContent: "space-between",
                      alignItems: "center",
                    }}
                  >
                    <View
                      style={{ alignItems: "flex-start", flexDirection: "row" }}
                    >
                      {item.user_type == 1 ? (
                        <Text
                          style={{
                            fontFamily: Font.FontSemiBold,
                            color: Colors.black_color,
                            fontSize: (mobileW * 3.7) / 100,
                          }}
                        >
                          {item.name}, {item.age}
                        </Text>
                      ) : (
                        <Text
                          style={{
                            fontFamily: Font.FontSemiBold,
                            color: Colors.black_color,
                            fontSize: (mobileW * 3.7) / 100,
                          }}
                        >
                          {item.name}
                        </Text>
                      )}
                    </View>
                    <View style={{ alignItems: "flex-end" }}>
                      <Text
                        style={{
                          fontFamily: Font.FontSemiBold,
                          color: Colors.black_color,
                          fontSize: (mobileW * 2.7) / 100,
                        }}
                      >
                        {item.time}
                      </Text>
                    </View>
                  </View>
                  <View
                    style={{ alignItems: "flex-start", flexDirection: "row" }}
                  >
                    <View
                      style={{
                        flexDirection: "row",
                        width: (mobileW * 75) / 100,
                        justifyContent: "space-between",
                      }}
                    >
                      <View
                        style={{
                          width: (mobileW * 65) / 100,
                          alignItems: "flex-start",
                        }}
                      >
                        <Text
                          style={{
                            fontFamily: Font.FontMedium,
                            color: Colors.black_color,
                            fontSize: (mobileW * 3) / 100,
                          }}
                        >
                          {item.message}
                        </Text>
                        <Text
                          style={{
                            fontFamily: Font.FontMedium,
                            color: Colors.theme_color,
                            fontSize: (mobileW * 2.8) / 100,
                          }}
                        >
                          {item.user_type == 1 ? "Player" : "Club"}
                        </Text>
                      </View>
                      <View
                        style={{
                          width: (mobileW * 10) / 100,
                          alignItems: "center",
                          marginTop: (mobileH * 0) / 100,
                          marginRight: (mobileW * 0.3) / 100,
                        }}
                      >
                        {item.count > 0 && (
                          <View
                            style={{
                              backgroundColor: Colors.ButtonYellow,
                              borderRadius: (mobileW * 15) / 100,
                              paddingHorizontal: (mobileW * 1.5) / 100,
                              paddingVertical: (mobileW * 0.3) / 100,
                              alignItems: "center",
                              alignSelf: "center",
                              justifyContent: "center",
                            }}
                          >
                            <Text
                              style={{
                                color: Colors.whiteColor,
                                fontFamily: Font.FontBold,
                                fontSize: (mobileW * 2.5) / 100,
                                textAlign: "center",
                              }}
                            >
                              {item.count}
                            </Text>
                          </View>
                        )}
                      </View>
                    </View>
                  </View>
                </View>
              </View>
            </TouchableOpacity>
          )}
          {this.state.tabId == 1 && item.user_type == 1 && (
            <TouchableOpacity
              onPress={() => {
                this.checkfreindstatus(item);
              }}
              style={{
                width: mobileW,
                paddingHorizontal: (mobileW * 2) / 100,
                backgroundColor: Colors.whiteColor,
                paddingVertical: (mobileH * 1.5) / 100,
                marginTop: (mobileH * 0.5) / 100,
                justifyContent: "center",
                alignItems: "center",
                alignSelf: "center",
                borderBottomWidth: (mobileW * 0.3) / 100,
                borderColor: Colors.lightGray,
              }}
            >
              <View
                style={{
                  alignItems: "flex-start",
                  flexDirection: "row",
                  alignSelf: "center",
                  justifyContent: "center",
                }}
              >
                <View
                  style={{
                    alignSelf: "flex-start",
                    paddingRight: (mobileW * 3) / 100,
                    alignItems: "center",
                    marginTop: (mobileH * 0.8) / 100,
                  }}
                >
                  <Image
                    style={{
                      width: (mobileW * 12) / 100,
                      height: (mobileW * 12) / 100,
                      borderRadius: (mobileW * 15) / 100,
                    }}
                    source={
                      item.images != null &&
                      item.images !=
                        "https://youngdecade.org/2023/soccer/webservice/images/undefined"
                        ? { uri: item.images }
                        : localimag.userplaceholder
                    }
                  ></Image>
                </View>
                <View>
                  <View
                    style={{
                      flexDirection: "row",
                      width: (mobileW * 75) / 100,
                      justifyContent: "space-between",
                      alignItems: "center",
                    }}
                  >
                    <View
                      style={{ alignItems: "flex-start", flexDirection: "row" }}
                    >
                      {item.user_type == 1 ? (
                        <Text
                          style={{
                            fontFamily: Font.FontSemiBold,
                            color: Colors.black_color,
                            fontSize: (mobileW * 3.7) / 100,
                          }}
                        >
                          {item.name}, {item.age}
                        </Text>
                      ) : (
                        <Text
                          style={{
                            fontFamily: Font.FontSemiBold,
                            color: Colors.black_color,
                            fontSize: (mobileW * 3.7) / 100,
                          }}
                        >
                          {item.name}
                        </Text>
                      )}
                    </View>
                    <View style={{ alignItems: "flex-end" }}>
                      <Text
                        style={{
                          fontFamily: Font.FontSemiBold,
                          color: Colors.black_color,
                          fontSize: (mobileW * 2.7) / 100,
                        }}
                      >
                        {item.time}
                      </Text>
                    </View>
                  </View>
                  <View
                    style={{ alignItems: "flex-start", flexDirection: "row" }}
                  >
                    <View
                      style={{
                        flexDirection: "row",
                        width: (mobileW * 75) / 100,
                        justifyContent: "space-between",
                      }}
                    >
                      <View
                        style={{
                          width: (mobileW * 65) / 100,
                          alignItems: "flex-start",
                        }}
                      >
                        <Text
                          style={{
                            fontFamily: Font.FontMedium,
                            color: Colors.black_color,
                            fontSize: (mobileW * 3) / 100,
                          }}
                        >
                          {item.message}
                        </Text>
                        <Text
                          style={{
                            fontFamily: Font.FontMedium,
                            color: Colors.theme_color,
                            fontSize: (mobileW * 2.8) / 100,
                          }}
                        >
                          {item.user_type == 1 ? "Player" : "Club"}
                        </Text>
                      </View>
                      <View
                        style={{
                          width: (mobileW * 10) / 100,
                          alignItems: "center",
                          marginTop: (mobileH * 0) / 100,
                          marginRight: (mobileW * 0.3) / 100,
                        }}
                      >
                        {item.count > 0 && (
                          <View
                            style={{
                              backgroundColor: Colors.ButtonYellow,
                              borderRadius: (mobileW * 15) / 100,
                              paddingHorizontal: (mobileW * 1.5) / 100,
                              paddingVertical: (mobileW * 0.3) / 100,
                              alignItems: "center",
                              alignSelf: "center",
                              justifyContent: "center",
                            }}
                          >
                            <Text
                              style={{
                                color: Colors.whiteColor,
                                fontFamily: Font.FontBold,
                                fontSize: (mobileW * 2.5) / 100,
                                textAlign: "center",
                              }}
                            >
                              {item.count}
                            </Text>
                          </View>
                        )}
                      </View>
                    </View>
                  </View>
                </View>
              </View>
            </TouchableOpacity>
          )}
          {this.state.tabId == 2 && item.user_type == 2 && (
            <TouchableOpacity
              onPress={() => {
                this.checkfreindstatus(item);
              }}
              style={{
                width: mobileW,
                paddingHorizontal: (mobileW * 2) / 100,
                backgroundColor: Colors.whiteColor,
                paddingVertical: (mobileH * 1.5) / 100,
                marginTop: (mobileH * 0.5) / 100,
                justifyContent: "center",
                alignItems: "center",
                alignSelf: "center",
                borderBottomWidth: (mobileW * 0.3) / 100,
                borderColor: Colors.lightGray,
              }}
            >
              <View
                style={{
                  alignItems: "flex-start",
                  flexDirection: "row",
                  alignSelf: "center",
                  justifyContent: "center",
                }}
              >
                <View
                  style={{
                    alignSelf: "flex-start",
                    paddingRight: (mobileW * 3) / 100,
                    alignItems: "center",
                    marginTop: (mobileH * 0.8) / 100,
                  }}
                >
                  <Image
                    style={{
                      width: (mobileW * 12) / 100,
                      height: (mobileW * 12) / 100,
                      borderRadius: (mobileW * 15) / 100,
                    }}
                    source={
                      item.images != null &&
                      item.images !=
                        "https://youngdecade.org/2023/soccer/webservice/images/undefined"
                        ? { uri: item.images }
                        : localimag.userplaceholder
                    }
                  ></Image>
                </View>
                <View>
                  <View
                    style={{
                      flexDirection: "row",
                      width: (mobileW * 75) / 100,
                      justifyContent: "space-between",
                      alignItems: "center",
                    }}
                  >
                    <View
                      style={{ alignItems: "flex-start", flexDirection: "row" }}
                    >
                      {item.user_type == 1 ? (
                        <Text
                          style={{
                            fontFamily: Font.FontSemiBold,
                            color: Colors.black_color,
                            fontSize: (mobileW * 3.7) / 100,
                          }}
                        >
                          {item.name}, {item.age}
                        </Text>
                      ) : (
                        <Text
                          style={{
                            fontFamily: Font.FontSemiBold,
                            color: Colors.black_color,
                            fontSize: (mobileW * 3.7) / 100,
                          }}
                        >
                          {item.name}
                        </Text>
                      )}
                    </View>
                    <View style={{ alignItems: "flex-end" }}>
                      <Text
                        style={{
                          fontFamily: Font.FontSemiBold,
                          color: Colors.black_color,
                          fontSize: (mobileW * 2.7) / 100,
                        }}
                      >
                        {item.time}
                      </Text>
                    </View>
                  </View>
                  <View
                    style={{ alignItems: "flex-start", flexDirection: "row" }}
                  >
                    <View
                      style={{
                        flexDirection: "row",
                        width: (mobileW * 75) / 100,
                        justifyContent: "space-between",
                      }}
                    >
                      <View
                        style={{
                          width: (mobileW * 65) / 100,
                          alignItems: "flex-start",
                        }}
                      >
                        <Text
                          style={{
                            fontFamily: Font.FontMedium,
                            color: Colors.black_color,
                            fontSize: (mobileW * 3) / 100,
                          }}
                        >
                          {item.message}
                        </Text>
                        <Text
                          style={{
                            fontFamily: Font.FontMedium,
                            color: Colors.theme_color,
                            fontSize: (mobileW * 2.8) / 100,
                          }}
                        >
                          {item.user_type == 1 ? "Player" : "Club"}
                        </Text>
                      </View>
                      <View
                        style={{
                          width: (mobileW * 10) / 100,
                          alignItems: "center",
                          marginTop: (mobileH * 0) / 100,
                          marginRight: (mobileW * 0.3) / 100,
                        }}
                      >
                        {item.count > 0 && (
                          <View
                            style={{
                              backgroundColor: Colors.ButtonYellow,
                              borderRadius: (mobileW * 15) / 100,
                              paddingHorizontal: (mobileW * 1.5) / 100,
                              paddingVertical: (mobileW * 0.3) / 100,
                              alignItems: "center",
                              alignSelf: "center",
                              justifyContent: "center",
                            }}
                          >
                            <Text
                              style={{
                                color: Colors.whiteColor,
                                fontFamily: Font.FontBold,
                                fontSize: (mobileW * 2.5) / 100,
                                textAlign: "center",
                              }}
                            >
                              {item.count}
                            </Text>
                          </View>
                        )}
                      </View>
                    </View>
                  </View>
                </View>
              </View>
            </TouchableOpacity>
          )}
        </>
      );
    }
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
              marginTop: (mobileW * 2) / 100,
            }}
          >
            <Text
              style={{
                fontSize: (mobileW * 4.5) / 100,
                fontFamily: Font.FontBold,
                color: Colors.black_color,

                textAlign: "center",
              }}
            >
              {Lang_chg.Messages[config.language]}
            </Text>
          </View>
          {/* Header end*/}
          {/* tab view start */}
          <View>
            <FlatList
              data={this.state.headerList}
              contentContainerStyle={{ marginTop: (mobileW * 6) / 100 }}
              numColumns={3}
              showsHorizontalScrollIndicator={false}
              renderItem={({ item, index }) => (
                <TouchableOpacity
                  activeOpacity={0.9}
                  onPress={() => {
                    this.getView(item, index);
                  }}
                  style={[
                    {
                      paddingVertical: (mobileW * 5) / 100,
                      width: (mobileW * 33.5) / 100,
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

          <ScrollView
            style={{ backgroundColor: "#fff" }}
            contentContainerStyle={{
              flexGrow: 1,
              paddingBottom: (mobileH * 20) / 100,
            }}
            keyboardDismissMode="interactive"
            keyboardShouldPersistTaps="always"
            showsVerticalScrollIndicator={false}
          >
            <KeyboardAwareScrollView
              showsVerticalScrollIndicator={false}
              showsHorizontalScrollIndicator={false}
              contentContainerStyle={{
                width: mobileW,
                alignItems: "center",
                justifyContent: "center",
                paddingBottom: (mobileH * 10) / 100,
              }}
              keyboardShouldPersistTaps="handled"
            >
              <View>
                <View style={{ marginTop: (mobileH * 2) / 100 }}>
                  {this.state.inboxmessage.length <= 0 ||
                  this.state.inboxmessage == "NA" ? (
                    <View
                      style={{
                        alignItems: "center",
                        justifyContent: "center",
                        alignSelf: "center",
                        height: (mobileH * 50) / 100,
                        width: mobileW,
                      }}
                    >
                      <Image
                        resizeMode="contain"
                        style={{ width: mobileW, height: mobileW }}
                        source={localimag.no_data}
                      ></Image>
                    </View>
                  ) : (
                    <FlatList
                      style={{ marginTop: 10 }}
                      data={this.state.inboxmessage}
                      renderItem={this.renderitem}
                      keyExtractor={(item, index) => index.toString()}
                    />
                  )}
                </View>
              </View>
            </KeyboardAwareScrollView>
          </ScrollView>
        </SafeAreaView>
        {/* ============================Footer ====================== */}
        <FooterRrcruiter
          activepage="R_Messages"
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
              countshow: count_inbox,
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
    );
  }
}
export default R_Messages;

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: Colors.whiteColor,
  },
  line: {
    width: (mobileW * 100) / 100,
    height: 1,
    backgroundColor: Colors.lightGray,
  },
  text: {
    color: Colors.black_color,
    fontFamily: Font.FontSemiBold,
    fontSize: (mobileW * 3.3) / 100,
  },
  image: {
    height: (mobileW * 3.7) / 100,
    width: (mobileW * 3.7) / 100,
    marginTop: (mobileW * 0.4) / 100,
  },
});
