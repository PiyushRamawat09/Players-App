import React, { Component } from "react";
import {
  Text,
  StyleSheet,
  View,
  KeyboardAvoidingView,
  Image,
  TouchableOpacity,
  ScrollView,
  SafeAreaView,
  StatusBar,
  FlatList,
  Modal,
  BackHandler,
  Alert,
  TextInput,
  Keyboard,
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
import DatePicker from "react-native-date-picker";
const month = [
  "Jan",
  "Feb",
  "Mar",
  "Apr",
  "May",
  "Jun",
  "Jul",
  "Aug",
  "Sep",
  "Oct",
  "Nov",
  "Dec",
];

import RBSheet from "react-native-raw-bottom-sheet";
global.date_1 = new Date();
export default class T_ProposalByRecruitersDetail extends Component {
  _didFocusSubscription;
  _willBlurSubscription;
  constructor(props) {
    super(props);
    this.state = {
      proposalRequestArr: [
        { id: 0, image: localimag.boy3, name: "Alex james, 20", status: false },
        {
          id: 0,
          image: localimag.boy5,
          name: "Michael Hopper, 20",
          status: false,
        },
      ],

      scheduleMeetingModal: false,
      meetingStatus: false,

      addQue: false,

      selectedClosingTime: new Date(),
      row_date: new Date(),
      showDate: "",
      selectDate: "",
      row_time: new Date(),
      showTime: "",
      selectTime: "",
      player_id: "",
      proposal_id: "",
      project_id: this.props.route.params.project_id,
      players_arr: "NA",
      project_description: "",
      position_name: "",
      meeting_id: "",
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
    this.focusListener = this.props.navigation.addListener(
      "focus",
      async () => {
        this.getproposalbyTeam(1);
      }
    );
    this.getproposalbyTeam(0);
  }
  getproposalbyTeam = async (page) => {
    let { project_id } = this.state;
    consolepro.consolelog({ project_id });
    let result = await localStorage.getItemString("user_id");
    let user_id_get = "";
    if (result != null) {
      user_id_get = result;
      this.setState({ user_id: result });
    }
    let url =
      config.baseURL +
      "club_get_player_to_send_by_recruiter.php?user_id=" +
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
          this.setState({ refresh: false });

          var data = obj.project_arr;
          if (data != "NA") {
            this.setState({
              position_name: data.position_name,
              project_description: data.project_description,
            });
          }
          var data1 = obj.proposal_arr;
          if (data1 != "NA") {
            this.setState({
              players_arr: data1,
            });
          }

          // var combined = new Date(data3.scheduled_date_get + ' ' + data3.scheduled_time_get);
          // consolepro.consolelog('combinedddddd',combined)
          // this.setState({row_time:combined})
          // }
          // var data2 = obj.counter_letter_arr;
          // if(data2!='NA'){
          //    this.setState({counter_letter_arr
          //     :data2})
          // }
          // var data = obj.information_submitted_by_player ;
          // var data1 = obj.offer_letter_arr;
          // if(data1!='NA'){
          //    this.setState({offer_letter_arr:data1})
          // }
          // if (data != 'NA') {
          //   this.setState({
          //     in_sub_by_player: data ,in_sub_by_player1:data,
          //     position_name:data.position_name,
          //     proposal_status:data.proposal_status,
          //     description:data.note,
          //     nationality_image:data.nationality_image,
          //     nationality_name:data.nationality_name,
          //     player_age:data.player_age,
          //     player_image:data.player_image,
          //     player_id:data.player_id,
          //     player_name:data.player_name,
          //     player_nationality_image:data.player_nationality_image,
          //     player_nationality_name:data.player_nationality_name,
          //     player_position_name:data.player_position_name,
          //     transfer_owner_note:data.transfer_owner_note,
          //     transfer_owner_percentage:data.transfer_owner_percentage,
          //     contract_period_from_date:data.contract_period_from_date,
          //     contract_period_to_date:data.contract_period_to_date,

          // })
          // } else {
          //   this.setState({ in_sub_by_player: 'NA',in_sub_by_player1:'NA' })

          // }
          // if(obj.more_information_arr!='NA'){
          //     this.setState({info_sub_by_player:obj.more_information_arr})
          //     let q_arr=obj.more_information_arr.Question_and_answer;
          //     if(q_arr!='NA'){
          //       this.setState({
          //         question_arr:q_arr
          //       })
          //     }
          // }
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
  scheduleMeeting = (index) => {
    consolepro.consolelog("index", index);

    let meetingArr = this.state.proposalRequestArr;

    var category_arr = this.state.proposalRequestArr;
    category_arr[index].status = !category_arr[index].status;
    this.setState({
      proposalRequestArr: category_arr,
    });
    consolepro.consolelog("category_arr", category_arr);

    this.setState({ scheduleMeetingModal: false });
  };
  schedule_meeting = () => {
    let {
      player_id,
      proposal_id,
      selectDate,
      selectTime,
      meeting_id,
    } = this.state;
    consolepro.consolelog({
      player_id,
      proposal_id,
      selectDate,
      selectTime,
      meeting_id,
    });

    if (selectDate == "") {
      msgProvider.toast(msgText.emptydate[config.language], "center");
      return false;
    }
    if (selectTime == "") {
      msgProvider.toast(msgText.emptytime[config.language], "center");
      return false;
    }

    let url = config.baseURL + "club_meeting_scheduled.php";

    var data = new FormData();
    data.append("user_id", this.state.user_id);
    data.append("player_id", player_id);
    data.append("proposal_id", proposal_id);
    data.append("scheduled_date", selectDate);
    data.append("scheduled_time", selectTime);
    data.append("meeting_id", meeting_id);

    consolepro.consolelog("url", url);
    consolepro.consolelog("data", data);
    this.RBSheet1.close();

    apifuntion
      .postApi(url, data)
      .then((obj) => {
        consolepro.consolelog("obj", obj);

        if (obj.success == "true") {
          this.getproposalbyTeam(1);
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
  //   ---------scheduled date ----------
  Select_date_check = async (date) => {
    var d = new Date(this.state.row_date);
    if (d != "") {
      var m = d.getMonth() + 1;
      var m1 = d.getMonth();
      var y = d.getFullYear();
      var date = d.getDate();
      m1 = month[m1];
      if (m.toString().length == 1) {
        m = "0" + m;
      }
      if (date.toString().length == 1) {
        date = "0" + date;
      }
      var fulldate = date + "/" + m + "/" + y;
      // var fulldate = m1 + ' ' + date + ', ' + y;
      var fulldate1 = y + "-" + m + "-" + date;
      consolepro.consolelog("h", h);
      consolepro.consolelog("m", m);
    } else {
      let d = new Date();
      var m = d.getMonth() + 1;
      var m1 = d.getMonth();
      var h = d.getHours();
      var m = d.getMinutes();
      var y = d.getFullYear();
      var date = d.getDate();
      m1 = month[m1];
      if (m.toString().length == 1) {
        m = "0" + m;
      }
      if (date.toString().length == 1) {
        date = "0" + date;
      }
      var fulldate = date + "/" + m + "/" + y;
      // var fulldate = m1 + ' ' + date + ', ' + y;
      var fulldate1 = y + "-" + m + "-" + date;
    }
    consolepro.consolelog("h", h);
    consolepro.consolelog("m", m);
    consolepro.consolelog({ fulldate, fulldate1 });

    this.setState({
      showDate: fulldate,
      selectDate: fulldate1,
    });

    this.DatePicker.close();
  };

  setDate = (d) => {
    this.setState({ row_date: d });
  };
  _closeDatePicker = () => {
    this.DatePicker.close();
  };
  //   schedule time--------------

  Select_time_check = async (date) => {
    var d = new Date(this.state.row_time);
    if (d != "") {
      var h = d.getHours();
      var m = d.getMinutes();
      var s = d.getSeconds();

      var ampm = h >= 12 ? "PM" : "AM";
      h = h % 12;
      h = h ? h : 12; // the hour '0' should be '12'

      m = m < 10 ? "0" + m : m;

      if (s.toString().length == 1) {
        s = "0" + s;
      }

      var time = h + ":" + m + ":" + ampm;
      var time1 = h + ":" + m + ":" + s;
    } else {
      var h = d.getHours();
      var m = d.getMinutes();
      var m = d.getSeconds();

      var ampm = h >= 12 ? "PM" : "AM";
      h = h % 12;
      h = h ? h : 12; // the hour '0' should be '12'

      m = m < 10 ? "0" + m : m;

      if (s.toString().length == 1) {
        s = "0" + s;
      }

      var time = h + ":" + m + ":" + ampm;
      var time1 = h + ":" + m + ":" + s;
    }

    consolepro.consolelog({ time, time1 });

    this.setState({
      showTime: time,
      selectTime: time1,
    });

    this.TimePicker.close();
  };

  setTime = (d) => {
    this.setState({ row_time: d });
  };
  _closeTimePicker = () => {
    this.TimePicker.close();
  };
  render() {
    return (
      <View
        style={{
          flex: 1,
          backgroundColor: Colors.whiteColor,
        }}
      >
        {/* Schedule a meeting  modal */}
        <Modal
          animationType="slide"
          transparent={true}
          visible={this.state.scheduleMeetingModal}
          onRequestClose={() => {
            this.setState({ scheduleMeetingModal: false });
          }}
        >
          <View style={{ flex: 1, backgroundColor: "#00000090", opacity: 4 }}>
            <SafeAreaView
              style={{ flex: 0, backgroundColor: Colors.whiteColor }}
            />
            <StatusBar
              barStyle="dark-content"
              backgroundColor={Colors.whiteColor}
              hidden={false}
              translucent={false}
              networkActivityIndicatorVisible={true}
            />
            <View
              style={{
                width: mobileW,
                height: (mobileH * 50) / 100,
                backgroundColor: Colors.whiteColor,
                position: "absolute",
                bottom: 0,
                borderTopLeftRadius: (mobileW * 4) / 100,
                borderTopRightRadius: (mobileW * 4) / 100,
              }}
            >
              {/* line */}
              <TouchableOpacity
                onPress={() => this.setState({ scheduleMeetingModal: false })}
                style={{
                  width: (mobileW * 18) / 100,
                  height: (mobileW * 0.8) / 100,
                  backgroundColor: Colors.black_color,
                  marginTop: (mobileW * 2.5) / 100,
                  marginBottom: (mobileW * 12) / 100,
                  alignSelf: "center",
                  borderRadius: (mobileW * 2) / 100,
                }}
              ></TouchableOpacity>
              <View
                style={{
                  width: (mobileW * 90) / 100,
                  alignSelf: "center",
                  bottom: 10,
                }}
              >
                {/* ----------Scheduled date---------- */}
                <Text
                  style={{
                    fontSize: (mobileW * 3.3) / 100,
                    fontFamily: Font.FontSemiBold,
                    color: Colors.lightBlck,
                  }}
                >
                  {Lang_chg.scheduledDate[config.language]}
                </Text>
                <View style={styles.ViewText}>
                  <View style={{ width: "8%" }}>
                    <Image
                      style={{
                        width: (mobileW * 4) / 100,
                        height: (mobileW * 4) / 100,
                        resizeMode: "contain",
                      }}
                      source={localimag.CalenderIcon}
                    ></Image>
                  </View>
                  <Text
                    style={[
                      styles.TextInputStyle,
                      {
                        paddingVertical: (mobileW * 2) / 100,
                      },
                    ]}
                  >
                    {Lang_chg.SelectDate[config.language]}
                  </Text>
                  <View style={{ width: "8%" }}>
                    <Image
                      style={{
                        width: (mobileW * 4) / 100,
                        height: (mobileW * 3) / 100,
                        resizeMode: "contain",
                      }}
                      source={localimag.DownArrow}
                    ></Image>
                  </View>
                </View>
                <View style={styles.BottomLine}></View>
                {/* ----------Scheduled Time---------- */}
                <Text
                  style={{
                    fontSize: (mobileW * 3.3) / 100,
                    fontFamily: Font.FontSemiBold,
                    color: Colors.lightBlck,
                    marginTop: (mobileW * 5) / 100,
                  }}
                >
                  {Lang_chg.scheduledTime[config.language]}
                </Text>
                <View style={styles.ViewText}>
                  <View style={{ width: "8%" }}>
                    <Image
                      style={{
                        width: (mobileW * 4) / 100,
                        height: (mobileW * 4) / 100,
                        resizeMode: "contain",
                      }}
                      source={localimag.time}
                    ></Image>
                  </View>
                  <Text
                    style={[
                      styles.TextInputStyle,
                      {
                        paddingVertical: (mobileW * 2) / 100,
                      },
                    ]}
                  >
                    {Lang_chg.SelectTime[config.language]}
                  </Text>
                  <View style={{ width: "8%" }}>
                    <Image
                      style={{
                        width: (mobileW * 4) / 100,
                        height: (mobileW * 3) / 100,
                        resizeMode: "contain",
                      }}
                      source={localimag.upArrow}
                    ></Image>
                    <Image
                      style={{
                        width: (mobileW * 4) / 100,
                        height: (mobileW * 3) / 100,
                        resizeMode: "contain",
                      }}
                      source={localimag.DownArrow}
                    ></Image>
                  </View>
                </View>
                <View style={styles.BottomLine}></View>
              </View>

              <TouchableOpacity
                onPress={() => {
                  this.scheduleMeeting(this.state.index);
                }}
                activeOpacity={0.7}
                style={{
                  width: (mobileW * 90) / 100,
                  alignSelf: "center",
                  marginBottom: (mobileW * 10) / 100,
                  marginTop: (mobileW * 10) / 100,
                }}
              >
                <LinearGradient
                  style={{
                    paddingHorizontal: (mobileW * 2) / 100,
                    alignSelf: "center",
                    justifyContent: "center",
                    alignItems: "center",
                    borderRadius: (mobileW * 8) / 100,
                    width: (mobileW * 90) / 100,
                    paddingVertical: (mobileW * 2.5) / 100,
                    marginTop: (mobileW * 5) / 100,
                    marginBottom: (mobileW * 3) / 100,
                  }}
                  start={{ x: 1, y: 0 }}
                  end={{ x: 1, y: 1 }}
                  colors={[Colors.ButtonGreen, Colors.ButtonYellow]}
                >
                  <Text
                    style={{
                      fontSize: (mobileW * 4) / 100,
                      fontFamily: Font.FontSemiBold,
                      color: Colors.whiteColor,
                    }}
                  >
                    {Lang_chg.scheduled[config.language]}
                  </Text>
                </LinearGradient>
              </TouchableOpacity>
            </View>
          </View>
        </Modal>

        <SafeAreaView style={{}}>
          <StatusBar
            hidden={false}
            backgroundColor={Colors.statusbarcolor}
            translucent={false}
            barStyle="dark-content"
            networkActivityIndicatorVisible={true}
          />
          {/* --------------scheduled meeting--------- */}
          <RBSheet
            ref={(ref) => {
              this.RBSheet1 = ref;
            }}
            closeOnPressMask={true}
            closeOnDragDown={true}
            dragFromTopOnly={true}
            height={(mobileH * 50) / 100}
            openDuration={250}
            animationType={"slide"}
            customStyles={{
              container: {
                justifyContent: "center",
                alignItems: "center",
                borderRadius: (mobileW * 4) / 100,
              },
              draggableIcon: {
                backgroundColor: "#000",
                width: (mobileW * 18) / 100,
                height: (mobileH * 0.6) / 100,
              },
            }}
          >
            <KeyboardAwareScrollView
              showsVerticalScrollIndicator={false}
              showsHorizontalScrollIndicator={false}
              contentContainerStyle={{
                flex: 1,
                width: mobileW,
                paddingBottom: (mobileH * 5) / 100,
              }}
              keyboardShouldPersistTaps="handled"
            >
              <View
                style={{ width: (mobileW * 90) / 100, alignSelf: "center" }}
              >
                {/* ----------Scheduled date---------- */}
                <Text
                  style={{
                    fontSize: (mobileW * 3.3) / 100,
                    fontFamily: Font.FontSemiBold,
                    color: Colors.lightBlck,
                    marginTop: (mobileH * 3) / 100,
                  }}
                >
                  {Lang_chg.scheduledDate[config.language]}
                </Text>
                <TouchableOpacity
                  onPress={() => {
                    this.RBSheet1.close();
                    setTimeout(() => {
                      this.DatePicker.open();
                    }, 500);
                  }}
                  style={styles.ViewText}
                >
                  <View style={{ width: "8%" }}>
                    <Image
                      style={{
                        width: (mobileW * 4) / 100,
                        height: (mobileW * 4) / 100,
                        resizeMode: "contain",
                      }}
                      source={localimag.CalenderIcon}
                    ></Image>
                  </View>
                  {this.state.showDate != "" ? (
                    <Text
                      style={[
                        styles.TextInputStyle,
                        {
                          color: Colors.black_color,
                          paddingVertical: (mobileW * 2) / 100,
                        },
                      ]}
                    >
                      {this.state.showDate}
                    </Text>
                  ) : (
                    <Text
                      style={[
                        styles.TextInputStyle,
                        {
                          paddingVertical: (mobileW * 2) / 100,
                        },
                      ]}
                    >
                      {Lang_chg.SelectDate[config.language]}
                    </Text>
                  )}
                  <View style={{ width: "8%" }}>
                    <Image
                      style={{
                        width: (mobileW * 4) / 100,
                        height: (mobileW * 3) / 100,
                        resizeMode: "contain",
                      }}
                      source={localimag.DownArrow}
                    ></Image>
                  </View>
                </TouchableOpacity>
                <View style={styles.BottomLine}></View>
                {/* ----------Scheduled Time---------- */}
                <Text
                  style={{
                    fontSize: (mobileW * 3.3) / 100,
                    fontFamily: Font.FontSemiBold,
                    color: Colors.lightBlck,
                    marginTop: (mobileW * 5) / 100,
                  }}
                >
                  {Lang_chg.scheduledTime[config.language]}
                </Text>
                <TouchableOpacity
                  //onPress={()=>{this.TimePicker.open()}}
                  onPress={() => {
                    this.RBSheet1.close();
                    setTimeout(() => {
                      this.TimePicker.open();
                    }, 500);
                  }}
                  style={styles.ViewText}
                >
                  <View style={{ width: "8%" }}>
                    <Image
                      style={{
                        width: (mobileW * 4) / 100,
                        height: (mobileW * 4) / 100,
                        resizeMode: "contain",
                      }}
                      source={localimag.time}
                    ></Image>
                  </View>
                  {this.state.showTime != "" ? (
                    <Text
                      style={[
                        styles.TextInputStyle,
                        {
                          color: Colors.black_color,
                          paddingVertical: (mobileW * 2) / 100,
                        },
                      ]}
                    >
                      {this.state.showTime}
                    </Text>
                  ) : (
                    <Text
                      style={[
                        styles.TextInputStyle,
                        {
                          paddingVertical: (mobileW * 2) / 100,
                        },
                      ]}
                    >
                      {Lang_chg.SelectTime[config.language]}
                    </Text>
                  )}
                  <View style={{ width: "8%" }}>
                    <Image
                      style={{
                        width: (mobileW * 4) / 100,
                        height: (mobileW * 3) / 100,
                        resizeMode: "contain",
                      }}
                      source={localimag.upArrow}
                    ></Image>
                    <Image
                      style={{
                        width: (mobileW * 4) / 100,
                        height: (mobileW * 3) / 100,
                        resizeMode: "contain",
                      }}
                      source={localimag.DownArrow}
                    ></Image>
                  </View>
                </TouchableOpacity>
                <View style={styles.BottomLine}></View>
              </View>
              <TouchableOpacity
                onPress={() => {
                  this.RBSheet1.close(), this.schedule_meeting();
                }}
                activeOpacity={0.7}
                style={{
                  width: (mobileW * 90) / 100,
                  alignSelf: "center",
                  marginBottom: (mobileW * 10) / 100,
                  marginTop: (mobileW * 10) / 100,
                }}
              >
                <LinearGradient
                  style={{
                    paddingHorizontal: (mobileW * 2) / 100,
                    alignSelf: "center",
                    justifyContent: "center",
                    alignItems: "center",
                    borderRadius: (mobileW * 8) / 100,
                    width: (mobileW * 90) / 100,
                    paddingVertical: (mobileW * 2.5) / 100,
                    marginTop: (mobileW * 5) / 100,
                    marginBottom: (mobileW * 3) / 100,
                  }}
                  start={{ x: 1, y: 0 }}
                  end={{ x: 1, y: 1 }}
                  colors={[Colors.ButtonGreen, Colors.ButtonYellow]}
                >
                  <Text
                    style={{
                      fontSize: (mobileW * 4) / 100,
                      fontFamily: Font.FontSemiBold,
                      color: Colors.whiteColor,
                    }}
                  >
                    {Lang_chg.scheduled[config.language]}
                  </Text>
                </LinearGradient>
              </TouchableOpacity>
            </KeyboardAwareScrollView>
          </RBSheet>
          {/* ------date picker------------ */}
          <RBSheet
            ref={(ref) => {
              this.DatePicker = ref;
            }}
            height={300}
            openDuration={200}
            closeDuration={200}
            customStyles={{
              container: {},
            }}
          >
            <View
              style={{
                backgroundColor: Colors.theme_color,
                paddingLeft: 20,
                paddingRight: 20,
                flexDirection: "row",
                justifyContent: "space-between",
              }}
            >
              <TouchableOpacity
                activeOpacity={0.7}
                style={{
                  width: (mobileW * 15) / 100,
                  paddingVertical: (mobileH * 3) / 100,
                  alignItems: "center",
                }}
                onPress={() => {
                  this._closeDatePicker();
                  setTimeout(() => {
                    this.RBSheet1.open();
                  }, 500);
                }}
              >
                <Text
                  style={{
                    color: Colors.white_color,
                    fontFamily: Font.FontBold,
                  }}
                >
                  Close
                </Text>
              </TouchableOpacity>
              <TouchableOpacity
                activeOpacity={0.7}
                style={{
                  width: (mobileW * 15) / 100,
                  paddingVertical: (mobileH * 3) / 100,
                  alignItems: "center",
                }}
                onPress={() => {
                  Keyboard.dismiss(),
                    setTimeout(() => {
                      this.Select_date_check();
                    }, 200);
                  setTimeout(() => {
                    this.RBSheet1.open();
                  }, 500);
                }}
              >
                <Text
                  style={{
                    color: Colors.white_color,
                    fontFamily: Font.FontBold,
                  }}
                >
                  Done
                </Text>
              </TouchableOpacity>
            </View>
            <View style={{ justifyContent: "center", alignItems: "center" }}>
              <DatePicker
                textColor={Colors.black_color}
                date={new Date(this.state.row_date)}
                onDateChange={(date) => this.setDate(date)}
                mode="date"
                minimumDate={new Date()}
                theme="auto"
              />
            </View>
          </RBSheet>
          {/* ------------time picker-------- */}
          <RBSheet
            ref={(ref) => {
              this.TimePicker = ref;
            }}
            height={300}
            openDuration={200}
            closeDuration={200}
            customStyles={{
              container: {},
            }}
          >
            <View
              style={{
                backgroundColor: Colors.theme_color,
                paddingLeft: 20,
                paddingRight: 20,
                flexDirection: "row",
                justifyContent: "space-between",
              }}
            >
              <TouchableOpacity
                activeOpacity={0.7}
                style={{
                  width: (mobileW * 15) / 100,
                  paddingVertical: (mobileH * 3) / 100,
                  alignItems: "center",
                }}
                onPress={() => {
                  this._closeTimePicker();
                  setTimeout(() => {
                    this.RBSheet1.open();
                  }, 500);
                }}
              >
                <Text
                  style={{
                    color: Colors.white_color,
                    fontFamily: Font.FontBold,
                  }}
                >
                  Close
                </Text>
              </TouchableOpacity>
              <TouchableOpacity
                activeOpacity={0.7}
                style={{
                  width: (mobileW * 15) / 100,
                  paddingVertical: (mobileH * 3) / 100,
                  alignItems: "center",
                }}
                onPress={() => {
                  Keyboard.dismiss(),
                    setTimeout(() => {
                      this.Select_time_check();
                    }, 200);
                  setTimeout(() => {
                    this.RBSheet1.open();
                  }, 500);
                }}
              >
                <Text
                  style={{
                    color: Colors.white_color,
                    fontFamily: Font.FontBold,
                  }}
                >
                  Done
                </Text>
              </TouchableOpacity>
            </View>
            <View style={{ justifyContent: "center", alignItems: "center" }}>
              <DatePicker
                textColor={Colors.black_color}
                date={new Date(this.state.row_time)}
                onDateChange={(time) => this.setTime(time)}
                mode="time"
                //   minimumDate={new Date()}
                theme="auto"
              />
            </View>
          </RBSheet>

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
              style={{ width: (mobileW * 10) / 100, alignSelf: "center" }}
            >
              <Image
                resizeMode="contain"
                style={{
                  width: (mobileW * 4) / 100,
                  height: (mobileW * 4) / 100,
                }}
                source={localimag.BackArrow}
              ></Image>
            </TouchableOpacity>
            <View style={{ width: (mobileW * 70) / 100, alignSelf: "center" }}>
              <Text
                style={{
                  fontSize: (mobileW * 4.5) / 100,
                  fontFamily: Font.FontBold,
                  color: Colors.black_color,
                  marginTop: (mobileH * 0.5) / 100,
                  textAlign: "center",
                }}
              >
                {Lang_chg.Details[config.language]}
              </Text>
            </View>
            <View
              style={{ width: (mobileW * 10) / 100, alignSelf: "center" }}
            ></View>
          </View>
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
            <View style={{ width: (mobileW * 100) / 100, alignSelf: "center" }}>
              <View
                style={{ width: (mobileW * 90) / 100, alignSelf: "center" }}
              >
                <Text
                  style={{
                    fontSize: (mobileW * 3.9) / 100,
                    fontFamily: Font.FontBold,
                    color: Colors.black_color,
                    marginTop: (mobileW * 5) / 100,
                  }}
                >
                  {Lang_chg.ProposalDetail[config.language]}
                </Text>
                <Text
                  style={{
                    fontSize: (mobileW * 3.5) / 100,
                    fontFamily: Font.FontSemiBold,
                    color: Colors.greentabbottom,
                    marginTop: (mobileW * 2) / 100,
                  }}
                >
                  {this.state.position_name}
                </Text>
                <Text
                  style={{
                    fontSize: (mobileW * 3.3) / 100,
                    fontFamily: Font.FontMedium,
                    color: Colors.greyColor,
                    marginTop: (mobileH * 0.5) / 100,
                    lineHeight: (mobileW * 4.5) / 100,
                  }}
                >
                  {this.state.project_description}
                </Text>
              </View>
              {/* line */}
              <View
                style={{
                  width: (mobileW * 100) / 100,
                  height: (mobileW * 0.7) / 100,
                  backgroundColor: Colors.lightGray,
                  marginTop: (mobileW * 5) / 100,
                }}
              ></View>
              <View
                style={{ width: (mobileW * 90) / 100, alignSelf: "center" }}
              >
                <Text
                  style={{
                    fontSize: (mobileW * 3.9) / 100,
                    fontFamily: Font.FontBold,
                    color: Colors.black_color,
                    marginTop: (mobileW * 5) / 100,
                  }}
                >
                  {Lang_chg.players[config.language]}
                </Text>
                {this.state.players_arr != "NA" ? (
                  <FlatList
                    data={this.state.players_arr}
                    contentContainerStyle={{ marginTop: (mobileW * 3) / 100 }}
                    //   numColumns={3}
                    showsHorizontalScrollIndicator={false}
                    renderItem={({ item, index }) => (
                      <LinearGradient
                        colors={["#E9F2DF", Colors.whiteColor]}
                        start={{ x: 0, y: 0 }}
                        end={{ x: 0, y: 1 }}
                        style={{
                          backgroundColor: Colors.whiteColor,
                          paddingVertical: (mobileH * 2) / 100,
                          width: (mobileW * 90) / 100,
                          alignSelf: "center",
                          //paddingBottom: mobileH * 2.5 / 100,
                          marginTop: (mobileW * 2.5) / 100,
                          borderWidth: 1,
                          borderColor: Colors.lightGreen1,
                          borderRadius: (mobileW * 1.5) / 100,
                        }}
                      >
                        {/*  */}
                        <TouchableOpacity
                          onPress={() => {
                            (item.proposal_status >= 8 ||
                              item.proposal_status == 3 ||
                              item.proposal_status == 1) &&
                              this.props.navigation.navigate(
                                "T_ScheduleMeetDetailRecruiters",
                                {
                                  proposal_id: item.proposal_id,
                                  other_user_id: item.player_id,
                                }
                              );
                          }}
                          activeOpacity={0.9}
                          style={{
                            width: (mobileW * 80) / 100,
                            flexDirection: "row",
                            marginBottom: (mobileW * 1) / 100,
                            alignSelf: "center",
                          }}
                        >
                          <View
                            style={{
                              width: (mobileW * 12) / 100,
                              alignSelf: "center",
                            }}
                          >
                            <Image
                              source={{
                                uri: config.img_url + item.player_image,
                              }}
                              style={{
                                height: (mobileW * 8.5) / 100,
                                width: (mobileW * 8.5) / 100,
                                borderRadius: (mobileW * 4.3) / 100,
                              }}
                            />
                          </View>
                          <View
                            style={{
                              width: (mobileW * 35) / 100,
                              alignSelf: "center",
                            }}
                          >
                            <Text
                              style={{
                                fontSize: (mobileW * 3.5) / 100,
                                fontFamily: Font.FontSemiBold,
                                color: Colors.black_color,
                                //marginTop: mobileH * 0.5 / 100
                              }}
                            >
                              {item.player_name}
                            </Text>
                            <View style={{ flexDirection: "row" }}>
                              <View style={{ width: (mobileW * 5) / 100 }}>
                                <Image
                                  source={{
                                    uri:
                                      config.img_url +
                                      item.player_nationality_image,
                                  }}
                                  style={{
                                    height: (mobileW * 3.5) / 100,
                                    width: (mobileW * 3.5) / 100,
                                    marginTop: (mobileW * 1.3) / 100,
                                  }}
                                ></Image>
                              </View>
                              <View
                                style={{
                                  width: (mobileW * 30) / 100,
                                  flexDirection: "row",
                                }}
                              >
                                <Text
                                  style={{
                                    fontSize: (mobileW * 3) / 100,
                                    fontFamily: Font.FontSemiBold,
                                    color: Colors.black_color,
                                    marginTop: (mobileH * 0.5) / 100,
                                  }}
                                >
                                  {item.player_nationality_name}
                                </Text>
                                {item.player_age != "" && (
                                  <Text
                                    style={{
                                      fontSize: (mobileW * 3) / 100,
                                      fontFamily: Font.FontSemiBold,
                                      color: Colors.black_color,
                                      marginTop: (mobileH * 0.5) / 100,
                                    }}
                                  >
                                    , {item.player_age}
                                  </Text>
                                )}
                              </View>
                            </View>
                          </View>
                          {item.proposal_status == 0 && (
                            <TouchableOpacity
                              style={{
                                width: (mobileW * 35) / 100,
                                marginTop: (mobileW * 1) / 100,
                                justifyContent: "center",
                              }}
                              onPress={() => {
                                // this.setState({index:index,scheduleMeetingModal:true})
                                this.setState({
                                  player_id: item.player_id,
                                  proposal_id: item.proposal_id,
                                });
                                this.RBSheet1.open();
                              }}
                              activeOpacity={0.7}
                            >
                              <LinearGradient
                                style={{
                                  paddingVertical: (mobileH * 1) / 100,
                                  borderRadius: (mobileW * 8) / 100,
                                  width: (mobileW * 28) / 100,
                                  alignSelf: "flex-end",
                                }}
                                start={{ x: 1, y: 0 }}
                                end={{ x: 1, y: 1 }}
                                colors={[
                                  Colors.ButtonGreen,
                                  Colors.ButtonYellow,
                                ]}
                              >
                                <Text
                                  style={{
                                    fontSize: (mobileW * 2.5) / 100,
                                    fontFamily: Font.FontSemiBold,
                                    color: Colors.whiteColor,
                                    textAlign: "center",
                                  }}
                                >
                                  {Lang_chg.schedule_Meeting[config.language]}
                                </Text>
                              </LinearGradient>
                            </TouchableOpacity>
                          )}
                          {item.proposal_status != 9 && item.meeting != "NA" && (
                            <View style={{ width: (mobileW * 35) / 100 }}>
                              <Text
                                style={{
                                  fontSize: (mobileW * 2.6) / 100,
                                  fontFamily: Font.FontSemiBold,
                                  color: Colors.black_color,
                                  marginTop: (mobileH * 0.5) / 100,
                                  alignSelf: "flex-end",
                                }}
                              >
                                {item.meeting.scheduled_date},{" "}
                                {item.meeting.scheduled_time}
                              </Text>
                              <View
                                style={{
                                  flexDirection: "row",
                                  width: (mobileW * 30) / 100,
                                  marginTop: (mobileW * 2) / 100,
                                  justifyContent: "flex-end",
                                  alignSelf: "flex-end",
                                }}
                              >
                                <View
                                  style={{
                                    height: (mobileW * 1.5) / 100,
                                    width: (mobileW * 1.5) / 100,
                                    borderRadius: (mobileW * 0.7) / 100,
                                    backgroundColor: Colors.DarkGreen,
                                    marginTop: (mobileW * 1.4) / 100,
                                    marginRight: (mobileW * 1) / 100,
                                  }}
                                ></View>
                                <Text
                                  style={{
                                    fontSize: (mobileW * 2.8) / 100,
                                    fontFamily: Font.FontSemiBold,
                                    color: Colors.DarkGreen,
                                  }}
                                >
                                  scheduled
                                </Text>
                              </View>
                            </View>
                          )}
                          {item.proposal_status == 9 && (
                            <View
                              style={{
                                width: (mobileW * 30) / 100,
                                flexDirection: "row",
                                justifyContent: "flex-end",
                                alignItems: "center",
                              }}
                            >
                              <View
                                style={{
                                  marginTop: (mobileH * 0.5) / 100,
                                  borderRadius: (mobileW * 5) / 100,
                                  width: (mobileW * 1.5) / 100,
                                  height: (mobileW * 1.5) / 100,
                                  backgroundColor: Colors.ButtonGreen,
                                }}
                              ></View>
                              <Text
                                style={{
                                  fontSize: (mobileW * 2.5) / 100,
                                  fontFamily: Font.FontBold,
                                  color: Colors.Greentxt1,
                                  marginTop: (mobileH * 0.5) / 100,
                                  marginLeft: (mobileW * 0.5) / 100,
                                }}
                              >
                                {Lang_chg.selecetd_player_txt[config.language]}
                              </Text>
                            </View>
                          )}
                          {item.proposal_status == 7 && (
                            <View
                              style={{
                                width: (mobileW * 30) / 100,
                                flexDirection: "row",
                                justifyContent: "flex-end",
                                alignItems: "center",
                              }}
                            >
                              <View
                                style={{
                                  marginTop: (mobileH * 0.5) / 100,
                                  borderRadius: (mobileW * 5) / 100,
                                  width: (mobileW * 1.5) / 100,
                                  height: (mobileW * 1.5) / 100,
                                  backgroundColor: Colors.redColor,
                                }}
                              ></View>
                              <Text
                                style={{
                                  fontSize: (mobileW * 2.5) / 100,
                                  fontFamily: Font.FontBold,
                                  color: Colors.Greentxt1,
                                  marginTop: (mobileH * 0.5) / 100,
                                  marginLeft: (mobileW * 0.5) / 100,
                                }}
                              >
                                {Lang_chg.Rejected_txt[config.language]}
                              </Text>
                            </View>
                          )}
                        </TouchableOpacity>
                        {/*  */}
                      </LinearGradient>
                    )}
                  ></FlatList>
                ) : (
                  <View
                    style={{
                      width: (mobileW * 90) / 100,
                      alignSelf: "center",
                      alignItems: "center",
                      marginTop: (mobileH * 5) / 100,
                    }}
                  >
                    <Text
                      style={{
                        fontSize: (mobileW * 4) / 100,
                        color: Colors.black_color,
                        fontFamily: Font.FontMedium,
                      }}
                    >
                      {Lang_chg.nosavedPlayersav[config.Language]}
                    </Text>
                  </View>
                )}
              </View>
            </View>
          </ScrollView>
        </SafeAreaView>
      </View>
    );
  }
}

const styles = StyleSheet.create({
  ComomFlexDirection: {
    width: (mobileW * 90) / 100,
    alignSelf: "center",
    flexDirection: "row",
    alignItems: "center",
    paddingVertical: (mobileH * 0.8) / 100,
    marginTop: (mobileH * 1.5) / 100,
    height: (mobileH * 5.7) / 100,
  },
  justifyContentStyle: {
    flexDirection: "row",
    justifyContent: "space-between",
    alignSelf: "center",
    alignItems: "center",
    width: (mobileW * 80) / 100,
    height: (mobileH * 5.7) / 100,
  },

  Image: {
    height: (mobileW * 35) / 100,
    width: (mobileW * 27) / 100,
    borderRadius: (mobileW * 1.5) / 100,
    marginRight: (mobileW * 2.2) / 100,
  },

  SearchIconStyle: {
    paddingHorizontal: (mobileW * 6) / 100,
    width: (mobileW * 6) / 100,
    height: (mobileW * 6) / 100,
  },
  SearchInput: {
    color: Colors.black_color,
    width: (mobileW * 75) / 100,
    fontSize: (mobileW * 3.75) / 100,
    fontFamily: Font.FontMedium,
  },
  SearchView: {
    marginTop: (mobileH * 3.5) / 100,
    // marginBottom: mobileH * 1.2 / 100,
    width: (mobileW * 90) / 100,
    alignSelf: "center",
    flexDirection: "row",
    justifyContent: "center",
    alignItems: "center",
    height: (mobileH * 6.5) / 100,
    borderRadius: (mobileW * 7) / 100,
    borderColor: Colors.Grey2,
    borderWidth: (mobileW * 0.1) / 100,
    backgroundColor: Colors.whiteColor,
  },
  RecruiterView: {
    elevation: 3,
    shadowColor: "#000",
    shadowOffset: { width: 0, height: 0 },
    shadowOpacity: 0.1,
    shadowRadius: 5,
    width: (mobileW * 46) / 100,
    borderRadius: (mobileW * 2) / 100,
    alignItems: "center",
    paddingVertical: (mobileH * 2) / 100,
    marginRight: (mobileW * 1) / 100,
    marginTop: (mobileW * 1) / 100,
  },
  RecruiterView1: {
    width: (mobileW * 38) / 100,
    alignItems: "center",
  },
  Nametxt: {
    fontSize: (mobileW * 4.5) / 100,
    fontFamily: Font.FontSemiBold,
    color: Colors.black_color,
    marginTop: (mobileH * 0.9) / 100,
  },
  Emailtxt: {
    fontSize: (mobileW * 3.5) / 100,
    fontFamily: Font.FontRegular,
    color: Colors.Grey1,
  },
  LinearButton: {
    paddingHorizontal: (mobileW * 4) / 100,
    paddingVertical: (mobileH * 1.2) / 100,
    alignSelf: "flex-start",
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
    marginTop: (mobileH * 2) / 100,
    alignSelf: "center",
  },
  RejectBox: {
    paddingHorizontal: (mobileW * 4) / 100,
    paddingVertical: (mobileH * 1.2) / 100,
    alignSelf: "center",
    justifyContent: "center",
    alignItems: "center",
    borderRadius: (mobileW * 15) / 100,
    borderColor: Colors.Red1,
    borderWidth: 1,
    marginLeft: (mobileW * 2) / 100,
  },
  Labeltxt: {
    fontSize: (mobileW * 3.3) / 100,
    fontFamily: Font.FontSemiBold,
    color: Colors.lightBlck,
  },
  BottomLine: {
    width: "100%",
    alignSelf: "center",
    borderBottomWidth: 0.5,
    borderBottomColor: Colors.Grey2,
  },
  ViewText1: {
    flexDirection: "row",
    width: (mobileW * 42) / 100,
    alignSelf: "center",
    justifyContent: "space-between",
    alignItems: "center",
    padding: (mobileW * 0.2) / 100,
  },
  ArrowStyle: {
    width: (mobileW * 4) / 100,
    height: (mobileW * 5) / 100,
    resizeMode: "contain",
  },
  TextInputStyle: {
    width: (mobileW * 75) / 100,
    color: Colors.Grey1,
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
  ProposalView1: {
    width: (mobileW * 92) / 100,
    borderRadius: (mobileW * 1) / 100,
    alignItems: "center",
    paddingVertical: (mobileH * 2.2) / 100,
    marginTop: (mobileH * 2.5) / 100,
    alignSelf: "center",
    borderColor: Colors.Greentxt,
    borderWidth: 0.4,
  },
});
