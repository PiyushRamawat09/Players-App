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
// global.default = date_1.se
export default class PlayerOpenToNegotiate extends Component {
  _didFocusSubscription;
  _willBlurSubscription;
  constructor(props) {
    super(props);
    this.state = {
      // openToNegotiationModal: false,
      // openToNegoStatus: false,
      // askMoreInfoModal: false,
      // askMoreInfoStatus: false,
      // sendOfferModal: false,
      // offerStatus: false,
      // meetingStatus: false,
      // rejectModal: false,
      // club_id:this.props.route.params.club_id,
      // proposal_id:this.props.route.params.proposal_id,
      proposal_arr: this.props.route.params.proposal_arr,
      selectedClosingTime: new Date(),
      // row_date: global.default,
      row_date: new Date(),
      row_date1: new Date(),
      showStartDate: "",
      selectStartDate: "",

      showEndDate: "",
      selectEndDate: "",
      transfer_per: "",
      transfer_note: "",
    };

    this._didFocusSubscription = props.navigation.addListener(
      "focus",
      (payload) =>
        BackHandler.addEventListener("hardwareBackPress", this.handleBackPress)
    );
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
      async () => {}
    );
  }
  send_opentonegotiate = async () => {
    let {
      showEndDate,
      selectEndDate,
      showStartDate,
      selectStartDate,
      transfer_note,
      transfer_per,
    } = this.state;
    consolepro.consolelog({
      showEndDate,
      selectEndDate,
      showStartDate,
      selectStartDate,
      transfer_note,
      transfer_per,
    });

    let result = await localStorage.getItemString("user_id");
    let user_id_get = "";
    if (result != null) {
      user_id_get = result;
      this.setState({ user_id: result });
    }
    let url = "";

    if (showStartDate == "" || showEndDate == "") {
      msgProvider.toast(
        msgText.empty_contract_period[config.language],
        "center"
      );
      return false;
    }
    var date1 = new Date(this.state.selectStartDate);
    var date2 = new Date(this.state.selectEndDate);
    consolepro.consolelog("date1 ", date1.getTime());
    consolepro.consolelog("date2 ", date2.getTime());

    if (date1.getTime() > date2.getTime()) {
      consolepro.consolelog("In if");
      msgProvider.toast(
        msgText.Startdatemustlessactualproposal[config.language],
        "center"
      );
      return false;
    }
    if (transfer_per == "") {
      msgProvider.toast(msgText.empty_transfer_per[config.language], "center");
      return false;
    }
    if (transfer_note == "") {
      msgProvider.toast(msgText.emptyMessage[config.language], "center");
      return false;
    }

    url = config.baseURL + "player_open_to_negotiate.php";

    var data = new FormData();
    data.append("user_id", user_id_get);
    // data.append('project_id',this.state.proposal_arr.project_id )
    data.append("proposal_id", this.state.proposal_arr.proposal_id);
    data.append("contract_period_from_date", selectStartDate);
    data.append("contract_period_to_date", selectEndDate);
    data.append("transfer_owner_percentage", transfer_per);
    data.append("transfer_owner_note", transfer_note); //0=admin,1=player,2=club,3=recuriter,4=subadmin

    consolepro.consolelog("url", url);
    consolepro.consolelog("data", data);
    // return false;
    apifuntion
      .postApi(url, data)
      .then((obj) => {
        consolepro.consolelog(obj);
        if (obj.success == "true") {
          consolepro.consolelog("obj", obj);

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
        msgProvider.alert(
          msgTitle.internet[config.language],
          msgText.networkconnection[config.language],
          false
        );
      });
  };
  // -------------date of birth-------------------
  _closeDatePicker = () => {
    this.DatePicker1.close();
  };
  _closeDatePicker1 = () => {
    this.DatePicker2.close();
  };

  Select_start_date_check = async (date) => {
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
    } else {
      let d = new Date();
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
    }
    consolepro.consolelog({ fulldate, fulldate1 });

    this.setState({
      showStartDate: fulldate,
      selectStartDate: fulldate1,
    });

    this.DatePicker1.close();
  };

  setstartDate = (d) => {
    this.setState({ row_date: d });
  };
  Select_end_date_check = async (date) => {
    var d = new Date(this.state.row_date1);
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
    } else {
      let d = new Date();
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
    }
    consolepro.consolelog({ fulldate, fulldate1 });

    this.setState({
      showEndDate: fulldate,
      selectEndDate: fulldate1,
    });

    this.DatePicker2.close();
  };

  setendDate = (d) => {
    this.setState({ row_date1: d });
  };
  handleBackPress = () => {
    this.props.navigation.goBack();
    return true;
  };
  getproposalbyTeam = async (page) => {
    let { proposal_id, club_id } = this.state;
    consolepro.consolelog({ proposal_id, club_id });
    let result = await localStorage.getItemString("user_id");
    let user_id_get = "";
    if (result != null) {
      user_id_get = result;
      this.setState({ user_id: result });
    }
    let url =
      config.baseURL +
      "get_information_submitted_you_to_club.php?user_id=" +
      user_id_get +
      "&club_id=" +
      club_id +
      "&proposal_id=" +
      proposal_id;

    consolepro.consolelog("url", url);
    apifuntion
      .getApi(url, page)
      .then((obj) => {
        consolepro.consolelog(obj);
        if (obj.success == "true") {
          consolepro.consolelog("obj", obj);
          this.setState({ refresh: false });

          var data = obj.proposal_arr;
          if (data != "NA") {
            this.setState({ proposal_arr: data[0], proposal_arr1: data[0] });
          } else {
            this.setState({ proposal_arr: "NA", proposal_arr1: "NA" });
          }
          // var data1 = obj.proposal_by_me_arr ;
          // if (data1 != 'NA') {
          //   this.setState({ proposal_by_me: data1 ,proposal_by_me1:data1})
          // } else {
          //   this.setState({ proposal_by_me: 'NA',proposal_by_me1:'NA' })

          // }
          // var data2 = obj.recruiter_proposal_arr ;
          // if (data2 != 'NA') {
          //   this.setState({ proposal_by_recruiter: data2 ,proposal_by_recruiter1:data2})
          // } else {
          //   this.setState({ proposal_by_recruiter: 'NA',proposal_by_recruiter1:'NA' })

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
  render() {
    return (
      <View style={{ flex: 1, backgroundColor: Colors.theme_color }}>
        <SafeAreaView
          style={{ flex: 1, backgroundColor: Colors.theme_color }}
        />
        <StatusBar
          barStyle="dark-content"
          backgroundColor={Colors.theme_color}
          hidden={false}
          translucent={false}
          networkActivityIndicatorVisible={true}
        />
        <RBSheet
          ref={(ref) => {
            this.DatePicker1 = ref;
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
              }}
            >
              <Text
                style={{ color: Colors.white_color, fontFamily: Font.FontBold }}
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
                this.Select_start_date_check();
              }}
            >
              <Text
                style={{ color: Colors.white_color, fontFamily: Font.FontBold }}
              >
                Done
              </Text>
            </TouchableOpacity>
          </View>
          <View style={{ justifyContent: "center", alignItems: "center" }}>
            <DatePicker
              textColor={Colors.black_color}
              date={new Date(this.state.row_date)}
              onDateChange={(date) => this.setstartDate(date)}
              mode="date"
              // maximumDate={new Date()}
              theme="auto"
            />
          </View>
        </RBSheet>

        <RBSheet
          ref={(ref) => {
            this.DatePicker2 = ref;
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
                this._closeDatePicker1();
              }}
            >
              <Text
                style={{ color: Colors.white_color, fontFamily: Font.FontBold }}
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
                this.Select_end_date_check();
              }}
            >
              <Text
                style={{ color: Colors.white_color, fontFamily: Font.FontBold }}
              >
                Done
              </Text>
            </TouchableOpacity>
          </View>
          <View style={{ justifyContent: "center", alignItems: "center" }}>
            <DatePicker
              textColor={Colors.black_color}
              date={new Date(this.state.row_date1)}
              onDateChange={(date) => this.setendDate(date)}
              mode="date"
              // maximumDate={new Date()}
              theme="auto"
            />
          </View>
        </RBSheet>

        <View
          style={{
            backgroundColor: Colors.theme_color,
            height: (mobileH * 9) / 100,
            flexDirection: "row",
            alignItems: "center",
            width: mobileW,
          }}
        >
          <TouchableOpacity
            style={{
              width: (mobileW * 14) / 100,
              height: (mobileW * 9) / 100,
              alignItems: "center",
              justifyContent: "center",
              borderRadius: (mobileW * 4.5) / 100,
            }}
            onPress={() => this.props.navigation.goBack()}
          >
            <Image
              resizeMode="contain"
              style={{
                width: (mobileW * 5) / 100,
                height: (mobileW * 5) / 100,
              }}
              source={localimag.back}
            ></Image>
          </TouchableOpacity>
          <View
            style={{
              width: (mobileW * 74) / 100,
              alignItems: "center",
            }}
          >
            <Text
              style={{
                fontSize: (mobileW * 5) / 100,
                fontFamily: Font.FontSemiBold,
                color: Colors.whiteColor,
              }}
            >
              {Lang_chg.aboutyou[config.language]}
            </Text>
          </View>
        </View>

        {/* <View style={{
                backgroundColor: Colors.theme_color,
                height: mobileH * 9 / 100,
                flexDirection: 'row',
                alignItems: 'center',
                width: mobileW
            }}>
                <TouchableOpacity
                    style={{
                        width: mobileW * 14 / 100,
                        height: mobileW * 9 / 100,
                        alignItems: 'center',
                        justifyContent: 'center',
                        borderRadius: mobileW * 4.5 / 100,
                    }}
                    onPress={() => this.props.navigation.goBack()}
                >
                    <Image resizeMode='contain'
                        style={{ width: mobileW * 5 / 100, height: mobileW * 5 / 100, }}
                        source={localimag.back}></Image>
                </TouchableOpacity>
                <Text style={{
                            fontSize: mobileW * 3.5 / 100,
                            fontFamily: Font.FontSemiBold,
                            color: Colors.lightBlck,
                            marginTop: mobileW * 6 / 100,
                        }}>{Lang_chg.aboutyou[config.language]}
                </Text>
            </View> */}

        <View
          style={{
            alignItems: "center",
            borderTopRightRadius: (mobileW * 4) / 100,
            borderTopLeftRadius: (mobileW * 4) / 100,
            backgroundColor: Colors.whiteColor,
          }}
        >
          <KeyboardAwareScrollView
            showsVerticalScrollIndicator={false}
            showsHorizontalScrollIndicator={false}
            contentContainerStyle={{ paddingBottom: (mobileH * 40) / 100 }}
            keyboardShouldPersistTaps="handled"
          >
            <View
              style={{
                width: (mobileW * 90) / 100,
                alignSelf: "center",
                marginTop: (mobileW * 1) / 100,
                borderTopLeftRadius: (mobileW * 18) / 100,
                // bottom: 35,
              }}
            >
              {/* ----------contract period---------- */}
              <Text
                style={{
                  fontSize: (mobileW * 3.5) / 100,
                  fontFamily: Font.FontSemiBold,
                  color: Colors.lightBlck,
                  marginTop: (mobileW * 6) / 100,
                }}
              >
                {Lang_chg.CurrentContractPeriod[config.language]}
              </Text>
              <View
                style={{
                  flexDirection: "row",
                  alignItems: "center",
                  justifyContent: "space-between",
                  marginTop: (mobileW * 2) / 100,
                }}
              >
                <View
                  style={{
                    width: (mobileW * 42) / 100,
                  }}
                >
                  <TouchableOpacity
                    onPress={() => {
                      Keyboard.dismiss(),
                        this.setState({ date_for: 1 }),
                        this.DatePicker1.open();
                    }}
                    style={styles.ViewText1}
                  >
                    <View style={{ width: "6%" }}>
                      <Image
                        style={styles.image}
                        source={localimag.CalenderIcon}
                      ></Image>
                    </View>
                    {this.state.showStartDate == "" ? (
                      <Text
                        style={[
                          styles.TextInputStyle,
                          {
                            width: (mobileW * 36) / 100,
                            color: Colors.GreyPlaceholder,
                          },
                        ]}
                      >
                        {Lang_chg.FromDate[config.language]}
                      </Text>
                    ) : (
                      <Text
                        style={[
                          styles.TextInputStyle,
                          {
                            width: (mobileW * 36) / 100,
                            color: Colors.black_color,
                          },
                        ]}
                      >
                        {this.state.showStartDate}
                      </Text>
                    )}
                  </TouchableOpacity>
                  <View
                    style={[styles.BottomLine, { width: (mobileW * 42) / 100 }]}
                  ></View>
                </View>

                <View
                  style={{
                    width: (mobileW * 42) / 100,
                  }}
                >
                  <TouchableOpacity
                    onPress={() => {
                      Keyboard.dismiss(),
                        this.setState({ date_for: 2 }),
                        this.DatePicker2.open();
                    }}
                    style={styles.ViewText1}
                  >
                    <View style={{ width: "6%" }}>
                      <Image
                        style={styles.image}
                        source={localimag.CalenderIcon}
                      ></Image>
                    </View>
                    {this.state.showEndDate == "" ? (
                      <Text
                        style={[
                          styles.TextInputStyle,
                          {
                            width: (mobileW * 36) / 100,
                            color: Colors.GreyPlaceholder,
                          },
                        ]}
                      >
                        {Lang_chg.ToDate[config.language]}
                      </Text>
                    ) : (
                      <Text
                        style={[
                          styles.TextInputStyle,
                          {
                            width: (mobileW * 36) / 100,
                            color: Colors.black_color,
                          },
                        ]}
                      >
                        {this.state.showEndDate}
                      </Text>
                    )}
                  </TouchableOpacity>
                  <View
                    style={[styles.BottomLine, { width: (mobileW * 42) / 100 }]}
                  ></View>
                </View>
              </View>

              {/* ----------Transfer owner---------- */}
              <View
                style={{ flexDirection: "row", marginTop: (mobileW * 6) / 100 }}
              >
                <Text
                  style={{
                    fontSize: (mobileW * 3.5) / 100,
                    fontFamily: Font.FontSemiBold,
                    color: Colors.lightBlck,
                  }}
                >
                  {Lang_chg.playerOwnstheTrans[config.language]}
                </Text>
                {/* <View style={{ width: mobileW * 8 / 100 }}>
                                <Image style={{
                                    width: mobileW * 3.3 / 100,
                                    height: mobileW * 3.3 / 100,
                                    resizeMode: 'contain',
                                    marginTop: mobileW * 1 / 100,
                                    alignSelf: 'center'
                                }}
                                    source={localimag.AddPhotoPlusIcon}>
                                </Image>
                            </View> */}
              </View>
              <View
                style={{
                  flexDirection: "row",
                  width: (mobileW * 90) / 100,
                  alignItems: "center",
                  //padding: mobileW * 0.2 / 100,
                }}
              >
                <View
                  style={{
                    paddingBottom:
                      config.device_type == "ios" ? (mobileW * 3) / 100 : 0,
                    width: "6%",
                    marginTop: (mobileW * 4.5) / 100,
                  }}
                >
                  <Image
                    style={{
                      width: (mobileW * 3) / 100,
                      height: (mobileW * 3) / 100,
                      resizeMode: "contain",
                    }}
                    source={localimag.percentageIcon}
                  ></Image>
                </View>
                <TextInput
                  style={{
                    width: (mobileW * 77) / 100,
                    color: Colors.black_color,
                    fontSize: (mobileW * 3.3) / 100,
                    fontFamily: Font.FontMedium,
                    paddingBottom:
                      config.device_type == "ios" ? (mobileW * 3) / 100 : 0,
                    paddingTop: (mobileW * 3.3) / 100,
                    // paddingBottom:mobileW*2/100,\
                    //  marginBottom: mobileW * 5/ 100,
                    //  backgroundColor:Colors.redColor,
                    textAlign: "left",
                  }}
                  ref={(input) => {
                    this.textinput = input;
                  }}
                  onChangeText={(txt) => {
                    this.setState({ transfer_per: txt });
                  }}
                  maxLength={100}
                  keyboardType={"default"}
                  returnKeyLabel="done"
                  returnKeyType="done"
                  onSubmitEditing={() => {
                    Keyboard.dismiss();
                  }}
                  placeholderTextColor={Colors.GreyPlaceholder}
                  placeholder={Lang_chg.enter_Percentage[config.language]}
                />
              </View>
              <View style={styles.BottomLine}></View>
              {/* ----------Notes---------- */}
              <View
                style={{
                  width: (mobileW * 90) / 100,
                  borderRadius: 7,
                  flexDirection: "row",
                  marginTop: (mobileW * 4) / 100,
                }}
              >
                <View
                  style={{
                    width: "5%",
                    marginTop:
                      Platform.OS == "android"
                        ? (mobileH * 1.5) / 100
                        : Font.NoteIosMarginTop,
                  }}
                >
                  <Image
                    style={{
                      width: (mobileW * 4) / 100,
                      height: (mobileW * 4) / 100,
                      resizeMode: "contain",
                    }}
                    source={localimag.NotePen}
                  ></Image>
                </View>
                <TextInput
                  style={{
                    width: (mobileW * 80) / 100,
                    fontSize: (mobileW * 3.5) / 100,
                    fontFamily: Font.FontMedium,
                    marginLeft: (mobileW * 1.5) / 100,
                    height: 100,
                    textAlignVertical: "top",
                    color: Colors.black_color,
                  }}
                  multiline={true}
                  maxLength={250}
                  placeholderTextColor={Colors.GreyPlaceholder}
                  placeholder={
                    Lang_chg.DescribeYourCurrentsitu[config.language]
                  }
                  // keyboardType='default'
                  returnKeyLabel="done"
                  returnKeyType="done"
                  ref={(input) => {
                    this.mobilefield = input;
                  }}
                  onSubmitEditing={() => {
                    Keyboard.dismiss();
                  }}
                  onFocus={() => {
                    this.setState({ errorno: 0, activeinput: 1 });
                  }}
                  onChangeText={(txt) => {
                    this.setState({ transfer_note: txt });
                  }}
                />
              </View>
              <View style={styles.BottomLine}></View>
              {/* */}
              <Text
                style={{
                  fontSize: (mobileW * 3.5) / 100,
                  fontFamily: Font.FontSemiBold,
                  color: Colors.lightBlck,
                  marginTop: (mobileW * 6) / 100,
                }}
              >
                {Lang_chg.profile[config.language]}
              </Text>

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
                  marginTop: (mobileW * 6) / 100,
                  borderWidth: (mobileW * 0.4) / 100,
                  borderColor: Colors.lightGreen1,
                  borderRadius: (mobileW * 1.5) / 100,
                }}
              >
                {/*  */}
                <View
                  style={{
                    width: (mobileW * 80) / 100,
                    flexDirection: "row",
                    marginBottom: (mobileW * 1) / 100,
                    alignSelf: "center",
                  }}
                >
                  <View
                    style={{ width: (mobileW * 15) / 100, alignSelf: "center" }}
                  >
                    <Image
                      source={{
                        uri:
                          config.img_url + this.state.proposal_arr.player_image,
                      }}
                      style={{
                        height: (mobileW * 12) / 100,
                        width: (mobileW * 12) / 100,
                        borderRadius: (mobileW * 6) / 100,
                      }}
                    />
                  </View>
                  <View
                    style={{ width: (mobileW * 50) / 100, alignSelf: "center" }}
                  >
                    <Text
                      style={{
                        fontSize: (mobileW * 3.6) / 100,
                        fontFamily: Font.FontSemiBold,
                        color: Colors.black_color,
                        //marginTop: mobileH * 0.5 / 100
                      }}
                    >
                      {this.state.proposal_arr.player_name},
                    </Text>
                    <Text
                      style={{
                        fontSize: (mobileW * 3.2) / 100,
                        fontFamily: Font.FontSemiBold,
                        color: Colors.greentabbottom,
                        marginTop: (mobileW * 0.5) / 100,
                      }}
                    >
                      {this.state.proposal_arr.player_position_name}
                    </Text>
                  </View>
                  <View
                    style={{
                      width: (mobileW * 20) / 100,
                      flexDirection: "row",
                    }}
                  >
                    <View
                      style={{
                        width: (mobileW * 4) / 100,
                        marginLeft: (mobileW * 1) / 100,
                      }}
                    >
                      <Image
                        source={{
                          uri:
                            config.img_url +
                            this.state.proposal_arr.player_nationality_image,
                        }}
                        style={{
                          height: (mobileW * 3.5) / 100,
                          width: (mobileW * 3.5) / 100,
                          marginTop: (mobileW * 1.3) / 100,
                          resizeMode: "contain",
                        }}
                      ></Image>
                    </View>
                    <View style={{ width: (mobileW * 15) / 100 }}>
                      <Text
                        style={{
                          fontSize: (mobileW * 2.8) / 100,
                          fontFamily: Font.FontSemiBold,
                          color: Colors.lightBlck,
                          marginTop: (mobileH * 0.5) / 100,
                        }}
                      >
                        {this.state.proposal_arr.player_nationality_name}
                      </Text>
                    </View>
                  </View>
                </View>
                {/*  */}
              </LinearGradient>
              {/* ----------button---------- */}
              <View
                style={{
                  alignItems: "center",
                  alignSelf: "center",
                  marginTop: (mobileH * 8) / 100,
                }}
              >
                <TouchableOpacity
                  activeOpacity={0.7}
                  onPress={() => {
                    this.send_opentonegotiate();
                  }}
                >
                  <LinearGradient
                    style={styles.LinearButton}
                    start={{ x: 1, y: 0 }}
                    end={{ x: 1, y: 1 }}
                    colors={[Colors.ButtonGreen, Colors.ButtonYellow]}
                  >
                    <Text style={styles.Buttontxt}>
                      {Lang_chg.Send[config.language]}
                    </Text>
                  </LinearGradient>
                </TouchableOpacity>
              </View>
            </View>
          </KeyboardAwareScrollView>
        </View>
      </View>
    );
  }
}

const styles = StyleSheet.create({
  Labeltxt: {
    fontSize: (mobileW * 3.5) / 100,
    fontFamily: Font.FontMedium,
    color: Colors.lightBlck,
    marginTop: (mobileW * 6) / 100,
  },
  image: {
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
  TextInputStyle: {
    width: (mobileW * 77) / 100,
    color: Colors.black_color,
    // justifyContent: 'center',
    paddingLeft: (mobileW * 1.5) / 100,
    alignSelf: "center",
    fontSize: (mobileW * 3.3) / 100,
    fontFamily: Font.FontMedium,
    paddingVertical: (mobileW * 3.3) / 100,
  },
  BottomLine: {
    width: "100%",
    alignSelf: "center",
    borderBottomWidth: 0.8,
    borderBottomColor: Colors.greyColor,
  },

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
