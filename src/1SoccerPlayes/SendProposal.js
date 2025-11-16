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
export default class SendProposal extends Component {
  _didFocusSubscription;
  _willBlurSubscription;
  constructor(props) {
    super(props);
    this.state = {
      project_id: this.props.route.params.project_id,
      club_id: this.props.route.params.club_id,
      user_id: "",
      // ------bestProfile------------
      modalBestProfile: false,
      best_position_id: "",
      best_position: "",
      positionArr: "",
      positionArr1: "",
      position_note: "",
      selectedClosingTime: new Date(),
      row_date: new Date(),
      row_date1: new Date(),
      showStartDate: "",
      selectStartDate: "",
      date_for: 0,
      showEndDate: "",
      selectEndDate: "",
      transfer_per: "",
      transfer_note: "",

      user_id: "",
      name: "",
      age: "",
      user_img: "",
      nationality: "",
      nationality_img: "",
      user_position: "",

      btn_status: true,
    };
  }

  async componentDidMount() {
    let result = await localStorage.getItemString("user_id");
    let user_id_get = "";
    if (result != null) {
      user_id_get = result;
      this.setState({ user_id: result });
    }
    this.setuserdetails();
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
    this.getpositionArr();
  }
  setuserdetails = async () => {
    let result = await localStorage.getItemObject("user_arr");
    consolepro.consolelog("result", result);
    if (result != null) {
      this.setState({
        user_id: result.user_id,
        name: result.name,
        age: result.age,
        user_img: config.img_url + result.image,
        nationality: result.nationality_name,
        nationality_img: config.img_url + result.nationality_image,
        best_position: result.position_name,
        best_position_id: result.position_id,
        // club_id:result.actual_team_id,
        // selectStartDate:result.actual_team_from_date,
        // selectEndDate:result.actual_team_to_date,
        // row_date:result.actual_team_from_date,
        // row_date1:result.actual_team_to_date,
      });
    }
    //  this.Select_start_date_check(result.actual_team_from_date)
    //  this.Select_end_date_check(result.actual_team_to_date)
  };
  send_proposal = async () => {
    let {
      project_id,
      club_id,
      best_position_id,
      showEndDate,
      selectEndDate,
      showStartDate,
      selectStartDate,
      position_note,
      transfer_note,
      transfer_per,
    } = this.state;
    consolepro.consolelog({
      project_id,
      club_id,
      best_position_id,
      showEndDate,
      selectEndDate,
      showStartDate,
      selectStartDate,
      position_note,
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
    if (best_position_id == "") {
      msgProvider.toast(msgText.emptypositionsingle[config.language], "center");
      return false;
    }
    if (position_note.trim() == "") {
      msgProvider.toast(msgText.empty_position_note[config.language], "center");
      return false;
    }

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
    if (transfer_note.trim() == "") {
      msgProvider.toast(msgText.empty_position_note[config.language], "center");
      return false;
    }

    url = config.baseURL + "send_proposal.php";

    var data = new FormData();
    data.append("user_id", user_id_get);
    data.append("project_id", project_id);
    data.append("position_id", best_position_id);
    data.append("club_id", club_id);
    data.append("note", position_note.trim());
    data.append("contract_period_from_date", selectStartDate);
    data.append("contract_period_to_date", selectEndDate);
    data.append("transfer_owner_percentage", transfer_per);
    data.append("transfer_owner_note", transfer_note.trim()); //0=admin,1=player,2=club,3=recuriter,4=subadmin

    consolepro.consolelog("url", url);
    consolepro.consolelog("data", data);
    //return false;
    apifuntion
      .postApi(url, data)
      .then((obj) => {
        consolepro.consolelog(obj);
        if (obj.success == "true") {
          consolepro.consolelog("obj", obj);
          localStorage.setItemObject("user_arr", obj.user_arr);

          this.props.navigation.navigate("SendProposalSucess");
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
  // ----------ChooseLanguage-----------
  ChooseLanguage = (item, index) => {
    let data1 = this.state.language;
    let length = data1.length;
    for (let i = 0; i < data1.length; i++) {
      data1[i].status = false;
    }
    data1[index].status = true;
    this.setState({
      language: data1,
    });
  };
  //    ----------position start-----------
  // ------------------------best profile------------------
  getpositionArr = async () => {
    let url =
      config.baseURL +
      "best_profile_position.php?user_id=" +
      this.state.user_id;
    consolepro.consolelog("url", url);
    apifuntion
      .getApi(url, 1)
      .then((obj) => {
        consolepro.consolelog(obj);
        if (obj.success == "true") {
          consolepro.consolelog("obj", obj);
          var data = obj.position_arr;

          consolepro.consolelog("data", data);
          if (data != "NA") {
            let position_ids = this.state.best_position_id;
            consolepro.consolelog("position_ids", position_ids);
            consolepro.consolelog("data", data);
            position_ids = position_ids.split(",");
            consolepro.consolelog("position_ids", position_ids);
            for (let i = 0; i < data.length; i++) {
              for (let j = 0; j < position_ids.length; j++) {
                if (data[i].position_id == position_ids[j]) {
                  data[i].status = true;
                }
              }
            }
            consolepro.consolelog("data2", data);
            this.setState({
              btn_status: false,
              positionArr: data,
              positionArr1: data,
            });
          } else {
            this.setState({ positionArr: "NA", positionArr1: "NA" });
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

  checkPosition = () => {
    let best_position_ids = this.state.best_position_id;
    let data = this.state.positionArr;
    best_position_ids = best_position_ids.split(",");
    consolepro.consolelog("best_position_ids", best_position_ids);
    consolepro.consolelog("positionArr", this.state.positionArr);
    for (let i = 0; i < data.length; i++) {
      data[i].status = false;
    }
    for (let i = 0; i < data.length; i++) {
      for (let j = 0; j < best_position_ids.length; j++) {
        if (data[i].position_id == best_position_ids[j]) {
          consolepro.consolelog("best_position_ids[j]", best_position_ids[j]);
          data[i].status = true;
        }
      }
    }
    this.setState({ positionArr: data });
    this.setState({ modalBestProfile: true });
  };
  selectBestProfile = (id) => {
    consolepro.consolelog("id", id);
    let data = this.state.positionArr;
    let data1 = this.state.positionArr1;

    let best_position_id = "";
    let count = 0;
    for (let i = 0; i < data.length; i++) {
      if (id == data[i].position_id) {
        data[i].status = !data[i].status;
      }
      if (data[i].status == true) {
        count = 1;
      }
    }
    if (count == 1) {
      this.setState({ btn_status: false });
    } else {
      this.setState({ btn_status: true });
    }

    this.setState({ positionArr: data, positionArr1: data });
  };
  continue = async () => {
    // this.setState({subcategory_arr:this.state.subcategory_arr1})
    var send_data_name = [];
    var send_data_name_1 = [];
    var send_position_ids = [];
    let data1 = this.state.positionArr;
    for (let i = 0; i < data1.length; i++) {
      if (data1[i].status == true) {
        send_data_name.push(data1[i].position);
        send_position_ids.push(data1[i].position_id);
      }
    }

    consolepro.consolelog("send_subcategory_ids", send_position_ids.join(","));
    consolepro.consolelog("send_data_name_1", send_data_name.join(","));
    this.setState({
      best_position_id: send_position_ids.join(","),
    });
    this.setState({ best_position: send_data_name.join(",") });
    setTimeout(() => {
      consolepro.consolelog("best_position", this.state.best_position);
    }, 500);

    this.setState({ modalBestProfile: false });
  };
  //    ----------position end-----------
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
              // minimumDate={new Date()}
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
              // minimumDate={new Date()}
              theme="auto"
            />
          </View>
        </RBSheet>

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
                paddingVertical: (mobileW * 4) / 100,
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
              {/* -------------------- */}
              <View
                style={{
                  width: (mobileW * 90) / 100,
                  alignSelf: "center",
                  bottom: 10,
                  marginTop: (mobileW * 4) / 100,
                }}
              >
                {/* ----------position on  the playing field---------- */}
                <Text style={styles.Labeltxt}>
                  {Lang_chg.whatisYourPositionOnField[config.language]}
                </Text>
                <TouchableOpacity
                  activeOpacity={1}
                  onPress={() => {
                    this.checkPosition();
                  }}
                  style={styles.ViewText}
                >
                  <View style={{ width: (mobileW * 5) / 100 }}>
                    <Image
                      style={{
                        width: (mobileW * 3.5) / 100,
                        height: (mobileW * 3.5) / 100,
                        resizeMode: "contain",
                      }}
                      source={localimag.soccer_player}
                    ></Image>
                  </View>

                  {this.state.best_position == "" ? (
                    <Text
                      style={{
                        width: (mobileW * 85) / 100,
                        paddingVertical: (mobileW * 2) / 100,
                        color: Colors.Grey1,
                        paddingLeft: (mobileW * 1.5) / 100,
                        alignSelf: "center",
                        fontSize: (mobileW * 3) / 100,
                        fontFamily: Font.FontMedium,
                      }}
                    >
                      {Lang_chg.select_position_txt[config.language]}
                    </Text>
                  ) : (
                    <Text
                      style={{
                        width: (mobileW * 85) / 100,
                        paddingVertical: (mobileW * 2) / 100,
                        color: Colors.black_color,
                        paddingLeft: (mobileW * 1.5) / 100,
                        alignSelf: "center",
                        fontSize: (mobileW * 3) / 100,
                        fontFamily: Font.FontMedium,
                      }}
                    >
                      {this.state.best_position}
                    </Text>
                  )}
                </TouchableOpacity>
                <View style={styles.BottomLine}></View>
                {/* ----------Notes---------- */}
                <Text style={styles.Labeltxt}>
                  {Lang_chg.whyDoYouBelong[config.language]}
                </Text>

                <View
                  style={{
                    width: (mobileW * 90) / 100,
                    borderRadius: 7,
                    flexDirection: "row",
                    marginTop: (mobileH * 1.5) / 100,
                  }}
                >
                  <View
                    style={{
                      width: (mobileW * 5) / 100,
                      marginTop:
                        Platform.OS == "android"
                          ? (mobileH * 1.5) / 100
                          : Font.NoteIosMarginTop,
                    }}
                  >
                    <Image
                      style={{
                        width: (mobileW * 3.5) / 100,
                        height: (mobileW * 3.5) / 100,
                        resizeMode: "contain",
                      }}
                      source={localimag.NotePen}
                    ></Image>
                  </View>
                  <TextInput
                    style={{
                      width: (mobileW * 80) / 100,
                      fontSize: (mobileW * 3) / 100,
                      fontFamily: Font.FontMedium,
                      //marginLeft: mobileW * 2 / 100,
                      height: 100,
                      textAlignVertical: "top",
                      color: Colors.black_color,
                    }}
                    multiline={true}
                    maxLength={250}
                    placeholderTextColor={Colors.placeholder_color}
                    placeholder={Lang_chg.Note[config.language]}
                    keyboardType="default"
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
                      this.setState({ position_note: txt });
                    }}
                  />
                </View>
                <View style={styles.BottomLine}></View>
                {/* ----------Height/Weight---------- */}
                <View
                  style={{
                    flexDirection: "row",
                    alignItems: "center",
                    justifyContent: "space-between",
                  }}
                >
                  <View
                    style={{
                      width: (mobileW * 42) / 100,
                    }}
                  >
                    <Text style={styles.Labeltxt}>
                      {Lang_chg.CurrentContractPeriod[config.language]}
                    </Text>
                    <TouchableOpacity
                      onPress={() => {
                        Keyboard.dismiss(),
                          this.setState({ date_for: 1 }),
                          this.DatePicker1.open();
                      }}
                      style={styles.ViewText1}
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
                      {this.state.showStartDate == "" ? (
                        <Text
                          style={[
                            styles.TextInputStyle,
                            { width: (mobileW * 28) / 100 },
                          ]}
                        >
                          {Lang_chg.FromDate[config.language]}
                        </Text>
                      ) : (
                        <Text
                          style={[
                            styles.TextInputStyle,
                            {
                              color: Colors.black_color,
                              width: (mobileW * 28) / 100,
                            },
                          ]}
                        >
                          {this.state.showStartDate}
                        </Text>
                      )}
                      <View style={{ width: (mobileW * 5) / 100 }}>
                        <Image
                          style={{
                            width: (mobileW * 4) / 100,
                            height: (mobileW * 4) / 100,
                            resizeMode: "contain",
                          }}
                          source={localimag.DownArrow}
                        ></Image>
                      </View>
                    </TouchableOpacity>
                    <View
                      style={[
                        styles.BottomLine,
                        { width: (mobileW * 42) / 100 },
                      ]}
                    ></View>
                  </View>

                  <View
                    style={{
                      width: (mobileW * 42) / 100,
                      marginTop: (mobileW * 10) / 100,
                    }}
                  >
                    {/* <Text style={styles.Labeltxt}>{Lang_chg.Weight[config.language]} */}
                    {/* </Text> */}
                    <TouchableOpacity
                      onPress={() => {
                        Keyboard.dismiss(),
                          this.setState({ date_for: 2 }),
                          this.DatePicker2.open();
                      }}
                      style={styles.ViewText1}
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
                      {this.state.showEndDate == "" ? (
                        <Text
                          style={[
                            styles.TextInputStyle,
                            { width: (mobileW * 28) / 100 },
                          ]}
                        >
                          {Lang_chg.ToDate[config.language]}
                        </Text>
                      ) : (
                        <Text
                          style={[
                            styles.TextInputStyle,
                            {
                              color: Colors.black_color,
                              width: (mobileW * 28) / 100,
                            },
                          ]}
                        >
                          {this.state.showEndDate}
                        </Text>
                      )}
                      <View style={{ width: (mobileW * 5) / 100 }}>
                        <Image
                          style={{
                            width: (mobileW * 4) / 100,
                            height: (mobileW * 4) / 100,
                            resizeMode: "contain",
                          }}
                          source={localimag.DownArrow}
                        ></Image>
                      </View>
                    </TouchableOpacity>
                    <View
                      style={[
                        styles.BottomLine,
                        { width: (mobileW * 42) / 100 },
                      ]}
                    ></View>
                  </View>
                </View>
                {/* ----------Transfer owner---------- */}
                <View style={{ flexDirection: "row" }}>
                  <Text style={styles.Labeltxt}>
                    {Lang_chg.DoYouOWn[config.language]}
                  </Text>
                </View>
                <View style={styles.ViewText}>
                  <View style={{ width: (mobileW * 5) / 100 }}>
                    <Image
                      style={{
                        width: (mobileW * 3.5) / 100,
                        height: (mobileW * 3.5) / 100,
                        resizeMode: "contain",
                      }}
                      source={localimag.percentageIcon}
                    ></Image>
                  </View>
                  <TextInput
                    style={{
                      width: (mobileW * 85) / 100,
                      paddingVertical: (mobileW * 2) / 100,
                      color: Colors.black_color,
                      paddingLeft: (mobileW * 1.5) / 100,
                      alignSelf: "center",
                      fontSize: (mobileW * 3) / 100,
                      fontFamily: Font.FontMedium,
                    }}
                    ref={(input) => {
                      this.textinput = input;
                    }}
                    onChangeText={(txt) => {
                      this.setState({ transfer_per: txt });
                    }}
                    maxLength={100}
                    keyboardType={"number-pad"}
                    returnKeyLabel="done"
                    returnKeyType="done"
                    onSubmitEditing={() => {
                      Keyboard.dismiss();
                    }}
                    placeholderTextColor={Colors.Grey1}
                    placeholder="Enter Percentage"
                    value={"" + this.state.transfer_per + ""}
                  />
                </View>
                <View style={styles.BottomLine}></View>
                {/* -----------Note------------ */}
                <View
                  style={{
                    width: (mobileW * 90) / 100,
                    borderRadius: 7,
                    flexDirection: "row",
                    marginTop: (mobileH * 1.5) / 100,
                  }}
                >
                  <View
                    style={{
                      width: (mobileW * 5) / 100,
                      marginTop:
                        Platform.OS == "android"
                          ? (mobileH * 1.5) / 100
                          : Font.NoteIosMarginTop,
                    }}
                  >
                    <Image
                      style={{
                        width: (mobileW * 3.5) / 100,
                        height: (mobileW * 3.5) / 100,
                        resizeMode: "contain",
                      }}
                      source={localimag.NotePen}
                    ></Image>
                  </View>
                  <TextInput
                    style={{
                      width: (mobileW * 80) / 100,
                      fontSize: (mobileW * 3) / 100,
                      fontFamily: Font.FontMedium,
                      //marginLeft: mobileW * 2 / 100,
                      height: 100,
                      textAlignVertical: "top",
                      color: Colors.black_color,
                    }}
                    multiline={true}
                    maxLength={250}
                    placeholderTextColor={Colors.placeholder_color}
                    placeholder={Lang_chg.CouldYouExplain[config.language]}
                    keyboardType="default"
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
                    value={"" + this.state.transfer_note + ""}
                  />
                </View>
                <View style={styles.BottomLine}></View>

                {/* -----profile-------------- */}
                <Text style={styles.Labeltxt}>
                  {Lang_chg.Profile[config.language]}
                </Text>
                <LinearGradient
                  colors={["#F6F9F1", "#EAF2E0"]}
                  start={{ x: 0, y: 1 }}
                  end={{ x: 0, y: 0 }}
                  style={{
                    backgroundColor: Colors.whiteColor,
                    paddingVertical: (mobileH * 2) / 100,
                    width: (mobileW * 90) / 100,
                    //paddingBottom: mobileH * 2.5 / 100,
                    flexDirection: "row",
                    marginTop: (mobileW * 5) / 100,
                    borderWidth: (mobileW * 0.4) / 100,
                    borderColor: Colors.lightGreen1,

                    borderRadius: (mobileW * 2) / 100,
                  }}
                >
                  <View
                    style={{
                      width: (mobileW * 20) / 100,
                      alignSelf: "center",
                      alignItems: "center",
                    }}
                  >
                    <Image
                      source={{ uri: this.state.user_img }}
                      style={{
                        height: (mobileW * 12) / 100,
                        width: (mobileW * 12) / 100,
                        borderRadius: (mobileW * 6) / 100,
                      }}
                    />
                  </View>
                  <View
                    style={{
                      width: (mobileW * 50) / 100,
                      alignSelf: "center",
                      flexDirection: "row",
                    }}
                  >
                    <View
                      style={{
                        width: (mobileW * 45) / 100,
                        alignSelf: "center",
                      }}
                    >
                      <Text
                        style={{
                          fontSize: (mobileW * 3.5) / 100,
                          fontFamily: Font.FontSemiBold,
                          color: Colors.black_color,
                          marginTop: (mobileH * 0.5) / 100,
                        }}
                      >
                        {this.state.name}, {this.state.age}
                      </Text>
                      <Text
                        style={{
                          fontSize: (mobileW * 2.7) / 100,
                          fontFamily: Font.FontMedium,
                          color: Colors.greentabbottom,
                          marginTop: (mobileH * 0.5) / 100,
                        }}
                      >
                        {this.state.best_position}
                      </Text>
                    </View>
                    <View
                      style={{
                        width: (mobileW * 20) / 100,
                        // alignSelf:'center',
                        alignItems: "flex-end",
                        margintop: (mobileW * 2) / 100,
                      }}
                    >
                      <View style={{ flexDirection: "row" }}>
                        <View style={{ width: (mobileW * 5) / 100 }}>
                          <Image
                            source={{ uri: this.state.nationality_img }}
                            style={{
                              height: (mobileW * 3.4) / 100,
                              width: (mobileW * 3.4) / 100,
                              marginTop: (mobileW * 1) / 100,
                            }}
                          ></Image>
                        </View>
                        <View style={{}}>
                          <Text
                            style={{
                              fontSize: (mobileW * 2.7) / 100,
                              fontFamily: Font.FontMedium,
                              color: Colors.black_color,
                              marginTop: (mobileH * 0.5) / 100,
                            }}
                          >
                            {this.state.nationality}
                          </Text>
                        </View>
                      </View>
                    </View>
                  </View>
                </LinearGradient>
              </View>

              {/* ----------button---------- */}
              <View
                style={{
                  alignItems: "center",
                  alignSelf: "center",
                  marginTop: (mobileH * 4) / 100,
                }}
              >
                <TouchableOpacity
                  onPress={() => {
                    this.send_proposal();
                  }}
                  activeOpacity={0.7}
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
          </View>
        </KeyboardAwareScrollView>
        <Modal
          animationType="slide"
          transparent
          visible={this.state.modalBestProfile}
          onRequestClose={() => {
            this.setState({ modalBestProfile: false });
          }}
        >
          <SafeAreaView
            style={{ flex: 1, backgroundColor: Colors.white_color }}
          >
            <StatusBar
              hidden={false}
              backgroundColor={Colors.white_color}
              translucent={false}
              barStyle="dark-content"
              networkActivityIndicatorVisible={true}
            />

            <View style={{ flex: 1, backgroundColor: Colors.whiteColor }}>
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
                  onPress={() => this.setState({ modalBestProfile: false })}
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
                    {Lang_chg.PositionPlayingField[config.language]}
                  </Text>
                </View>
              </View>

              <KeyboardAwareScrollView
                showsVerticalScrollIndicator={false}
                showsHorizontalScrollIndicator={false}
                contentContainerStyle={{
                  width: mobileW,
                  height: mobileH,
                  alignItems: "center",
                  borderTopRightRadius: (mobileW * 2) / 100,
                  borderTopLeftRadius: (mobileW * 2) / 100,
                  backgroundColor: Colors.whiteColor,
                }}
                keyboardShouldPersistTaps="handled"
              >
                {this.state.positionArr != "NA" ? (
                  <FlatList
                    data={this.state.positionArr}
                    renderItem={({ item, index }) => (
                      <View>
                        <TouchableOpacity
                          onPress={() =>
                            this.selectBestProfile(item.position_id)
                          }
                          style={styles.ComomFlexDirection}
                        >
                          <View
                            style={{
                              flexDirection: "row",
                              justifyContent: "space-between",
                              alignSelf: "center",
                              alignItems: "center",
                              width: (mobileW * 88) / 100,
                            }}
                          >
                            <Text
                              style={[
                                {
                                  fontSize: (mobileW * 3.5) / 100,
                                  fontFamily: Font.FontSemiBold,
                                  color: Colors.lightBlck,
                                  marginTop: (mobileW * 6) / 100,
                                  marginLeft: (mobileW * 1) / 100,
                                  marginTop: (mobileH * 2) / 100,
                                },
                              ]}
                            >
                              {item.position}
                            </Text>
                            {item.status == true && (
                              <Image
                                source={localimag.Greencheck}
                                resizeMode="contain"
                                style={{
                                  height: (mobileW * 4) / 100,
                                  width: (mobileW * 4) / 100,
                                  marginTop: (mobileH * 3) / 100,
                                }}
                              />
                            )}
                          </View>
                        </TouchableOpacity>
                        <View
                          style={{
                            borderBottomWidth: 0.8,
                            borderBottomColor: Colors.Grey3,
                            width: (mobileW * 90) / 100,
                            alignSelf: "center",
                            paddingTop: (mobileH * 0.7) / 100,
                          }}
                        ></View>
                      </View>
                    )}
                  />
                ) : (
                  <View
                    style={{
                      width: (mobileW * 90) / 100,
                      alignSelf: "center",
                      alignItems: "center",
                      marginTop: (mobileH * 10) / 100,
                    }}
                  >
                    <Text
                      style={{
                        fontSize: (mobileW * 3.5) / 100,
                        fontFamily: Font.FontRegular,
                        color: Colors.black_color,
                        marginLeft: (mobileW * 3.5) / 100,
                      }}
                    >
                      {Lang_chg.no_division}
                    </Text>
                  </View>
                )}
              </KeyboardAwareScrollView>
              <TouchableOpacity
                activeOpacity={0.7}
                onPress={() => this.continue()}
                disabled={this.state.btn_status}
                style={{
                  bottom: (mobileH * 10) / 100,
                  alignSelf: "center",
                  position: "absolute",
                  height: (mobileH * 7) / 100,
                  width: (mobileW * 90) / 100,
                  borderRadius: (mobileW * 3) / 100,
                  backgroundColor: Colors.theme_color,
                  opacity: this.state.btn_status == true ? 0.7 : null,
                  justifyContent: "center",
                  alignItems: "center",
                }}
              >
                <Text
                  style={{
                    fontFamily: Font.FontSemiBold,
                    fontSize: (mobileW * 4) / 100,
                    color: Colors.whiteColor,
                  }}
                >
                  {Lang_chg.Continue[config.language]}
                </Text>
              </TouchableOpacity>
            </View>
          </SafeAreaView>
        </Modal>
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
  ImageStyle: {
    height: (mobileW * 30) / 100,
    width: (mobileW * 62) / 100,
    marginBottom: (mobileH * 1.9) / 100,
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
    fontSize: (mobileW * 3) / 100,
    fontFamily: Font.FontMedium,
    paddingVertical: (mobileW * 3.3) / 100,
  },
  ViewText: {
    flexDirection: "row",
    width: (mobileW * 88) / 100,
    alignSelf: "center",
    justifyContent: "center",
    alignItems: "center",
    marginTop: (mobileH * 1.5) / 100,
    //padding: mobileW * 0.2 / 100,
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
    fontSize: (mobileW * 3.2) / 100,
    fontFamily: Font.FontSemiBold,
    color: Colors.lightBlck,
    marginTop: (mobileW * 6) / 100,
  },
  BottomLine: {
    width: "100%",
    alignSelf: "center",
    borderBottomWidth: 0.8,
    borderBottomColor: Colors.black_color,
  },
  ArrowStyle: {
    width: (mobileW * 4) / 100,
    height: (mobileW * 5) / 100,
    resizeMode: "contain",
  },
  FlagImage: {
    height: (mobileW * 8.5) / 100,
    width: (mobileW * 8.5) / 100,
  },
  Check: {
    height: (mobileW * 7) / 100,
    width: (mobileW * 7) / 100,
  },
  language: {
    fontSize: (mobileW * 5) / 100,
    fontFamily: Font.FontRegular,
    color: Colors.black_color,
    marginLeft: (mobileW * 2.5) / 100,
  },
  BottomLine1: {
    borderBottomWidth: (mobileW * 0.15) / 100,
    borderBottomColor: Colors.black_color,
    width: (mobileW * 90) / 100,
    alignSelf: "center",
  },
  ComomFlexDirection: {
    width: (mobileW * 90) / 100,
    alignSelf: "center",
    flexDirection: "row",
    alignItems: "center",
    paddingVertical: (mobileH * 0.2) / 100,
    marginTop: (mobileH * 3) / 100,
  },
  justifyContentStyle: {
    flexDirection: "row",
    justifyContent: "space-between",
    alignSelf: "center",
    alignItems: "center",
    width: (mobileW * 80) / 100,
  },
});
