import React, { Component } from "react";
import {
  Text,
  StyleSheet,
  View,
  KeyboardAvoidingView,
  Image,
  TouchableOpacity,
  BackHandler,
  SafeAreaView,
  StatusBar,
  ImageBackground,
  TextInput,
  Keyboard,
  FlatList,
  Modal,
} from "react-native";
import {
  config,
  Cameragallery,
  mediaprovider,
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

export default class EditCarrer extends Component {
  _didFocusSubscription;
  _willBlurSubscription;
  constructor(props) {
    super(props);
    this.state = {
      PlusStatus: false,
      ModalPlayingField: false,
      PlayingField: [
        {
          id: 0,
          Name: "English",
          status: true,
        },
        {
          id: 1,
          Name: "Hindi",
          status: false,
        },
        {
          id: 2,
          Name: "Spanish",
          status: false,
        },
        {
          id: 3,
          Name: "Arabic",
          status: false,
        },
      ],
      PlusStatus: false,
      modalBestProfile: false,
      teamStatusYes: false,
      teamStatusNo: false,

      // ------bestProfile------------
      modalActualTeam: false,
      search_best_position: "",
      actual_team_id: "",
      search_actualTeam: "",
      actual_team: "",
      actualTeamArr: "",
      actualTeamArr1: "",

      previousTeamArr: "",
      previousTeamArr1: "",
      search_previousTeam: "",
      previous_team_name: "",
      previous_team_id: "",
      modalPreviousTeam: false,

      user_id: 0,

      // ------bestProfile------------
      modalBestProfile: false,
      best_position_ids: "",
      best_position: "",
      positionArr: "",
      positionArr1: "",
      // ------------date picker----
      selectedClosingTime: new Date(),
      // row_date: global.default,
      row_date: new Date(),
      row_date1: new Date(),
      row_date3: new Date(),
      row_date4: new Date(),
      showStartDate: "",
      selectStartDate: "",

      showEndDate: "",
      selectEndDate: "",
      date_for: 0,
      btn_status: true,

      selectStartDate1: "",
      showStartDate1: "",
      showEndDate1: "",
      selectEndDate1: "",

      previous_arr: "",
      extra_status: true,
      others: "",
      user_type: "",
    };
  }

  async componentDidMount() {
    let result = await localStorage.getItemString("user_id");
    let user_type = await localStorage.getItemString("user_type");
    if (result != null) {
      this.setState({ user_id: result, user_type: user_type });
    }
    this.setProfile();

    setTimeout(() => {
      this.getpositionArr();
    }, 500);

    this._willBlurSubscription = this.props.navigation.addListener(
      "blur",
      (payload) =>
        BackHandler.removeEventListener(
          "hardwareBackPress",
          this.handleBackPress
        )
    );

    this.props.navigation.addListener("focus", async () => {});
    // TEST
  }
  handleBackPress = () => {
    this.props.navigation.goBack();
    return false;
  };

  // TEST
  // console.log( LightenDarkenColor("3F6D2A",40) );

  setProfile = async () => {
    let user_arr = await localStorage.getItemObject("user_arr");
    consolepro.consolelog("user_arr", user_arr);
    if (user_arr != null) {
      this.setState({
        user_id: user_arr.user_id,

        extra_status: user_arr.have_in_national_team,
        others: user_arr.others,
        actual_team: user_arr.actual_team_name.name,
        actual_team_id: user_arr.actual_team_id,
        selectStartDate: user_arr.actual_team_from_date,
        selectEndDate: user_arr.actual_team_to_date,
        showStartDate: user_arr.actual_team_from_date,
        showEndDate: user_arr.actual_team_to_date,
        previous_arr: user_arr.previous_team_id,
        previous_team_id: "",
        best_position: user_arr.position_name,
        best_position_ids: user_arr.position_id,
      });
      let len = user_arr.previous_team_id.length;
      let previous_arr = user_arr.previous_team_id;

      this.getActualTeamArr();
    }
  };
  // ----------PlayingField-----------
  ChoosePlayingField = (item, index) => {
    let data1 = this.state.PlayingField;
    let length = data1.length;
    for (let i = 0; i < data1.length; i++) {
      data1[i].status = false;
    }
    data1[index].status = true;
    this.setState({
      PlayingField: data1,
    });
    this.setState({ ModalPlayingField: false });
  };

  // --------------best position-------------
  addPreviousTeam = () => {
    if (this.state.selectStartDate1 == "" && this.state.selectEndDate1 == "") {
      msgProvider.toast(msgText.emptypreviousteam[config.language], "center");
      return false;
    } else {
      let previous_arr = this.state.previous_arr;
      let {
        previous_team_name,
        previous_team_id,
        selectStartDate1,
        selectEndDate1,
        showEndDate1,
        showStartDate1,
      } = this.state;
      consolepro.consolelog({
        previous_arr,
        previous_team_name,
        previous_team_id,
        selectStartDate1,
        selectEndDate1,
        showEndDate1,
        showStartDate1,
      });

      var date1 = new Date(this.state.selectStartDate1);
      var date2 = new Date(this.state.selectEndDate1);
      consolepro.consolelog("date1 ", date1.getTime());
      consolepro.consolelog("date2 ", date2.getTime());

      if (date1.getTime() > date2.getTime()) {
        consolepro.consolelog("In if");
        msgProvider.toast(msgText.Startdatemustless[config.language], "center");
        return false;
      }

      let arr1 = [];
      let arr = {
        name: previous_team_name,
        previous_team_id_get: previous_team_id,
        previous_team_from_date: selectStartDate1,
        previous_team_to_date: selectEndDate1,
        previous_team_from_date_format: showStartDate1,
        previous_team_to_date_format: showEndDate1,
      };
      if (previous_arr == "") {
        consolepro.consolelog("I am in if 233");
        arr1.push(arr);
        this.setState({ previous_arr: arr1 });
      } else {
        consolepro.consolelog("I am in else 237");
        previous_arr.push(arr);
        this.setState({ previous_arr: previous_arr });
        consolepro.consolelog("previous_arr", previous_arr);
      }

      let data = this.state.previousTeamArr;
      let data1 = this.state.previousTeamArr1;
      consolepro.consolelog("arr", arr);
      consolepro.consolelog("arr1", arr1);
      for (let i = 0; i < data.length; i++) {
        data[i].status = false;
      }
      for (let i = 0; i < data1.length; i++) {
        data1[i].status = false;
      }

      this.setState({
        previousTeamArr: data,
        previousTeamArr1: data1,
        previous_team_name: "",
        previous_team_id: "",
        selectStartDate1: "",
        selectEndDate1: "",
        showStartDate1: "",
        showEndDate1: "",
      });
    }
  };
  removeteam = (item, index) => {
    let data = this.state.previous_arr;
    consolepro.consolelog("data", data);
    data.splice(index, 1);
    consolepro.consolelog("data", data);
    this.setState({ previous_arr: data });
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
  // -------------previous team--------
  _closeDatePicker3 = () => {
    this.DatePicker3.close();
  };

  Select_start_date_check1 = async (date) => {
    var d = new Date(this.state.row_date3);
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
      // var fulldate = date + '/' + m + '/' + y;
      var fulldate = y;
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
      // var fulldate = date + '/' + m + '/' + y;
      var fulldate = y;
      // var fulldate = m1 + ' ' + date + ', ' + y;
      var fulldate1 = y + "-" + m + "-" + date;
    }
    consolepro.consolelog({ fulldate, fulldate1 });

    this.setState({
      showStartDate1: fulldate,
      selectStartDate1: fulldate1,
    });

    this.DatePicker3.close();
  };

  setstartDate1 = (d) => {
    this.setState({ row_date3: d });
  };
  _closeDatePicker4 = () => {
    this.DatePicker4.close();
  };

  Select_end_date_check1 = async (date) => {
    var d = new Date(this.state.row_date4);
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
      // var fulldate = date + '/' + m + '/' + y;
      var fulldate = y;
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
      // var fulldate = date + '/' + m + '/' + y;
      var fulldate = y;
      // var fulldate = m1 + ' ' + date + ', ' + y;
      var fulldate1 = y + "-" + m + "-" + date;
    }
    consolepro.consolelog({ fulldate, fulldate1 });

    this.setState({
      showEndDate1: fulldate,
      selectEndDate1: fulldate1,
    });

    this.DatePicker4.close();
  };

  setEndDate2 = (d) => {
    this.setState({ row_date4: d });
  };
  // -------------previous team--------

  getActualTeamArr = async () => {
    let url =
      config.baseURL +
      "get_all_clubs.php?user_id=" +
      this.state.user_id +
      "&club_name=" +
      "";
    consolepro.consolelog("url", url);
    apifuntion
      .getApi(url, 1)
      .then((obj) => {
        consolepro.consolelog(obj);
        if (obj.success == "true") {
          consolepro.consolelog("obj", obj);
          var data = obj.club_arr;
          consolepro.consolelog(
            "this.state.actual_team_id",
            this.state.actual_team_id
          );
          for (let i = 0; i < data.length; i++) {
            if (data[i].club_id == this.state.actual_team_id) {
              data[i].status = true;
            }
          }
          var data1 = obj.club_arr1;

          if (data != "NA") {
            this.setState({
              btn_status: true,
              actualTeamArr: data,
              actualTeamArr1: data,
              previousTeamArr: data1,
              previousTeamArr1: data1,
            });
          } else {
            this.setState({
              actualTeamArr: "NA",
              actualTeamArr1: "NA",
              previousTeamArr: "NA",
              previousTeamArr1: "NA",
            });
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

  ChooseLanguage = (item, index) => {
    let data1 = this.state.PlayingField;
    let length = data1.length;
    for (let i = 0; i < data1.length; i++) {
      data1[i].status = false;
    }
    data1[index].status = true;
    this.setState({
      PlayingField: data1,
      modalBestProfile: false,
    });
  };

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
          if (data != "NA") {
            let best_position_ids = this.state.best_position_ids;
            best_position_ids = best_position_ids.split(",");
            consolepro.consolelog("best_position_ids", best_position_ids);
            for (let i = 0; i < data.length; i++) {
              for (let j = 0; j < best_position_ids.length; j++) {
                if (data[i].position_id == best_position_ids[j]) {
                  consolepro.consolelog(
                    "best_position_ids[j]",
                    best_position_ids[j]
                  );
                  data[i].status = true;
                }
              }
            }
            this.setState({
              btn_status: false,
              positionArr: data,
              positionArr1: obj.position_arr,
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

  // -------------best position-------------
  selectBestProfile1232 = (item, index) => {
    let data1 = this.state.positionArr;
    let data2 = this.state.positionArr1;
    let best_position_ids = this.state.best_position_ids;
    consolepro.consolelog("best_position_ids", best_position_ids);

    // for (let i = 0; i < data1.length; i++) {
    //   data1[i].status = false
    // }
    // for (let i = 0; i < data2.length; i++) {
    //   data2[i].status = false
    // }
    data1[index].status = true;
    best_position_ids.push(data1[index].position_id);

    this.setState({
      positionArr: data1,
      positionArr1: data2,
      best_position_ids: best_position_ids,
      best_position: data1[index].position,
    });
    this.setState({ modalBestProfile: false });
  };
  checkPosition = () => {
    let best_position_ids = this.state.best_position_ids;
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
      best_position_ids: send_position_ids.join(","),
    });
    this.setState({ best_position: send_data_name.join(",") });
    setTimeout(() => {
      consolepro.consolelog("best_position", this.state.best_position);
    }, 500);
    if (send_position_ids == "") {
      msgProvider.toast(msgText.emptyposition[config.language], "center");
      return false;
    }
    this.setState({ modalBestProfile: false });
  };
  selectActualTeam = (item, index) => {
    let data1 = this.state.actualTeamArr;
    let data2 = this.state.actualTeamArr1;
    consolepro.consolelog({ data1, data2 });

    for (let i = 0; i < data1.length; i++) {
      data1[i].status = false;
    }
    for (let i = 0; i < data2.length; i++) {
      data2[i].status = false;
    }
    data1[index].status = true;

    this.setState({
      actualTeamArr: data1,
      actualTeamArr1: data2,
      actual_team_id: data1[index].club_id,
      actual_team: data1[index].name,
    });
    this.setState({ modalActualTeam: false });
  };
  _searchactualteam = (textToSearch) => {
    let { actualTeamArr } = this.state;
    this.setState({ search_actualTeam: textToSearch });
    let data1 = this.state.actualTeamArr1;
    if (data1 != "NA") {
      consolepro.consolelog("data1", data1);
      if (data1 != "NA") {
        var text_data = textToSearch.toString().toLowerCase();
        let newData = data1.filter(function (item) {
          return item.name.toString().toLowerCase().indexOf(text_data) >= 0;
        });

        if (newData.length > 0) {
          this.setState({ actualTeamArr: newData });
        } else if (newData.length <= 0) {
          this.setState({ actualTeamArr: "NA" });
        }
      }
    }
  };
  // --------------previous team-------------
  selectPreviousTeam = (item, index) => {
    let data1 = this.state.previousTeamArr;
    let data2 = this.state.previousTeamArr1;
    consolepro.consolelog({ data1, data2 });
    for (let i = 0; i < data1.length; i++) {
      data1[i].status = false;
    }
    for (let i = 0; i < data2.length; i++) {
      data2[i].status = false;
    }
    data1[index].status = true;

    this.setState({
      previousTeamArr: data1,
      previousTeamArr1: data2,
      previous_team_id: data1[index].club_id,
      previous_team_name: data1[index].name,
    });
    this.setState({ modalPreviousTeam: false });
  };
  _searchpreviousteam = (textToSearch) => {
    let { previousTeamArr } = this.state;
    this.setState({ search_previousTeam: textToSearch });
    let data1 = this.state.previousTeamArr1;
    if (data1 != "NA") {
      consolepro.consolelog("data1", data1);
      if (data1 != "NA") {
        var text_data = textToSearch.toString().toLowerCase();
        let newData = data1.filter(function (item) {
          return item.name.toString().toLowerCase().indexOf(text_data) >= 0;
        });

        if (newData.length > 0) {
          this.setState({ previousTeamArr: newData });
        } else if (newData.length <= 0) {
          this.setState({ previousTeamArr: "NA" });
        }
      }
    }
  };

  continueToNextStep = async () => {
    consolepro.consolelog("I am in continue function");

    let {
      actual_team_id,
      actual_team,
      showEndDate,
      selectEndDate,
      previous_team_name,
      previous_team_id,
      showStartDate,
      selectStartDate,
      previous_arr,
      showEndDate1,
      showStartDate1,
      selectStartDate1,
      selectEndDate1,
      position_id,
      best_position_ids,
      best_position,
      extra_status,
      others,
    } = this.state;
    consolepro.consolelog({
      actual_team_id,
      actual_team,
      showEndDate,
      selectEndDate,
      previous_team_name,
      previous_team_id,
      showStartDate,
      selectStartDate,
      previous_arr,
      showEndDate1,
      showStartDate1,
      selectStartDate1,
      selectEndDate1,
      position_id,
      best_position_ids,
      best_position,
      extra_status,
      others,
    });
    //  previous_arr,showEndDate1,showStartDate1,

    // if(showEndDate1!=''|| showStartDate1!=''){
    //   let arr={
    //     'team_name':previous_team_name,
    //     'team_id':previous_team_id,
    //     'selectStartDate1':selectStartDate1,
    //     'selectEndDate1':selectEndDate1,
    //     'showStartDate1':showStartDate1,
    //     'showEndDate1':showEndDate1,

    //  }
    //  previous_arr.push(arr)
    //  this.setState({previous_arr,previous_arr})
    //  }

    var send_from_date = [];
    var send_to_date = [];
    var send_previous_id = [];
    let data1 = this.state.previous_arr;
    for (let i = 0; i < data1.length; i++) {
      send_from_date.push(data1[i].previous_team_from_date);
      send_to_date.push(data1[i].previous_team_to_date);
      send_previous_id.push(data1[i].previous_team_id_get);
    }

    consolepro.consolelog("send_from_date", send_from_date.join(","));
    consolepro.consolelog("send_to_date", send_to_date.join(","));
    consolepro.consolelog("send_previous_id", send_previous_id.join(","));

    // return false

    if (actual_team == "") {
      msgProvider.toast(msgText.emptyactualteam[config.language], "center");
      return false;
    }
    if (showStartDate == "" || showEndDate == "") {
      msgProvider.toast(msgText.emptteamdate[config.language], "center");
      return false;
    }
    var date1 = new Date(this.state.selectStartDate);
    var date2 = new Date(this.state.selectEndDate);
    consolepro.consolelog("date1 ", date1.getTime());
    consolepro.consolelog("date2 ", date2.getTime());

    if (date1.getTime() > date2.getTime()) {
      consolepro.consolelog("In if");
      msgProvider.toast(
        msgText.Startdatemustlessactual[config.language],
        "center"
      );
      return false;
    }
    //  -----------------------

    if (previous_arr.length == 0) {
      msgProvider.toast(msgText.emptypreviousteam[config.language], "center");
      return false;
    }
    //  if (previous_team_name == '') {
    //   msgProvider.toast(msgText.emptypreviousteam[config.language], 'center')
    //   return false
    //  }
    //  if (showStartDate1 == ''|| showEndDate1=='') {
    //   msgProvider.toast(msgText.emptteamdate[config.language], 'center')
    //   return false
    //  }
    if (best_position == "") {
      msgProvider.toast(msgText.emptyposition[config.language], "center");
      return false;
    }
    //  if (extra_status == '') {
    //   msgProvider.toast(msgText.emptyheight[config.language], 'center')
    //   return false
    //  }

    let user_id = await localStorage.getItemString("user_id");
    let url = config.baseURL + "update_player_career_profile.php";
    var data = new FormData();
    data.append("user_id", user_id);
    data.append("actual_team_id", actual_team_id);
    data.append("actual_team_from_date", selectStartDate);
    data.append("actual_team_to_date", selectEndDate);
    data.append("previous_team_id", send_previous_id.join(","));
    data.append("previous_team_from_date", send_from_date.join(","));
    data.append("previous_team_to_date", send_to_date.join(",")); //0=admin,1=player,2=club,3=recuriter,4=subadmin
    data.append("position_id", best_position_ids);
    if (extra_status == true) {
      data.append("have_in_national_team", 1);
    } else {
      data.append("have_in_national_team", 0);
    }
    data.append("others", others);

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
        <RBSheet
          ref={(ref) => {
            this.DatePicker3 = ref;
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
                this._closeDatePicker3();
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
                this.Select_start_date_check1();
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
              date={new Date(this.state.row_date3)}
              onDateChange={(date) => this.setstartDate1(date)}
              mode="date"
              maximumDate={new Date()}
              theme="auto"
            />
          </View>
        </RBSheet>
        <RBSheet
          ref={(ref) => {
            this.DatePicker4 = ref;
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
                this._closeDatePicker4();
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
                this.Select_end_date_check1();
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
              date={new Date(this.state.row_date4)}
              onDateChange={(date) => this.setEndDate2(date)}
              mode="date"
              maximumDate={new Date()}
              theme="auto"
            />
          </View>
        </RBSheet>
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
                  {Lang_chg.edit_career_txt[config.language]}
                </Text>
              </View>
              <View style={{ width: (mobileW * 10) / 100 }}></View>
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
                  marginTop: (mobileH * 4) / 100,
                }}
              >
                {/* ----------ActualTeam---------- */}
                <Text style={styles.Labeltxt}>
                  {Lang_chg.ActualTeam[config.language]}
                </Text>
                <TouchableOpacity
                  activeOpacity={1}
                  onPress={() => {
                    this.setState({
                      actualTeamArr: this.state.actualTeamArr1,
                      modalActualTeam: true,
                    });
                  }}
                  style={styles.ViewText}
                >
                  <View style={{ width: "6%" }}>
                    <Image
                      style={styles.image}
                      source={localimag.football}
                    ></Image>
                  </View>
                  {this.state.actual_team == "" ? (
                    <Text style={styles.TextInputStyle}>
                      {Lang_chg.SelectTeam[config.language]}
                    </Text>
                  ) : (
                    <Text
                      style={[
                        styles.TextInputStyle,
                        { color: Colors.black_color },
                      ]}
                    >
                      {this.state.actual_team}
                    </Text>
                  )}

                  <Image
                    style={styles.ArrowStyle}
                    source={localimag.RightArrow}
                  ></Image>
                </TouchableOpacity>
                <View style={styles.BottomLine}></View>

                {/* ----------From/ToDate---------- */}
                <View
                  style={{
                    flexDirection: "row",
                    alignItems: "center",
                    justifyContent: "space-between",
                    width: (mobileW * 90) / 100,
                  }}
                >
                  <View
                    style={{
                      width: (mobileW * 43.5) / 100,
                      marginTop: (mobileH * 2.5) / 100,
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
                            { width: (mobileW * 29) / 100 },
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
                              width: (mobileW * 29) / 100,
                            },
                          ]}
                        >
                          {this.state.showStartDate}
                        </Text>
                      )}
                      <Image
                        style={styles.ArrowStyle}
                        source={localimag.DownArrow}
                      ></Image>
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
                      width: (mobileW * 43.5) / 100,
                      marginTop: (mobileH * 2.5) / 100,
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
                            { width: (mobileW * 29) / 100 },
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
                              width: (mobileW * 29) / 100,
                            },
                          ]}
                        >
                          {this.state.showEndDate}
                        </Text>
                      )}
                      <Image
                        style={styles.ArrowStyle}
                        source={localimag.DownArrow}
                      ></Image>
                    </TouchableOpacity>
                    <View
                      style={[
                        styles.BottomLine,
                        { width: (mobileW * 42) / 100 },
                      ]}
                    ></View>
                  </View>
                </View>

                {/* ----------PreviousTeam---------- */}
                <View
                  style={{
                    flexDirection: "row",
                    alignItems: "center",
                    marginTop: (mobileH * 4) / 100,
                  }}
                >
                  <Text
                    style={[
                      styles.Labeltxt,
                      { marginTop: (mobileH * 0) / 100 },
                    ]}
                  >
                    {Lang_chg.PreviousTeam[config.language]}
                  </Text>
                  <TouchableOpacity
                    onPress={() => {
                      this.setState({ PlusStatus: true }),
                        this.addPreviousTeam();
                    }}
                  >
                    <Image
                      source={localimag.AddPhotoPlusIcon}
                      style={{
                        height: (mobileW * 4) / 100,
                        width: (mobileW * 4) / 100,
                        marginLeft: (mobileW * 1.2) / 100,
                      }}
                    />
                  </TouchableOpacity>
                </View>
                {/* ----------------------------- */}
                {this.state.previous_arr != "NA" && (
                  <FlatList
                    data={this.state.previous_arr}
                    horizontal={true}
                    showsHorizontalScrollIndicator={false}
                    renderItem={({ item, index }) => (
                      //  index > 1 &&
                      // index < (this.state.previous_arr.length - 1) &&
                      <View
                        style={{
                          flexDirection: "row",
                          alignItems: "center",
                          justifyContent: "space-between",
                          marginTop: (mobileH * 2.5) / 100,
                          marginHorizontal: (mobileW * 1) / 100,
                        }}
                      >
                        <View style={styles.AddedView}>
                          <Text style={styles.Addedtxt}>
                            {item.name} - {item.previous_team_from_date_format}{" "}
                            to {item.previous_team_to_date_format}
                          </Text>
                          <TouchableOpacity
                            style={styles.CancelTouchStyle}
                            onPress={() => {
                              this.removeteam(item, index);
                            }}
                          >
                            <Image
                              source={localimag.CancelIcon}
                              style={styles.CancelStyle}
                            ></Image>
                          </TouchableOpacity>
                        </View>
                      </View>
                    )}
                  />
                )}
                {/* ----------------------------- */}

                <TouchableOpacity
                  activeOpacity={1}
                  onPress={() => {
                    this.setState({
                      previousTeamArr: this.state.previousTeamArr1,
                      modalPreviousTeam: true,
                    });
                  }}
                  style={styles.ViewText}
                >
                  <View style={{ width: "6%" }}>
                    <Image
                      style={styles.image}
                      source={localimag.football}
                    ></Image>
                  </View>
                  {this.state.previous_team_name == "" ? (
                    <Text style={styles.TextInputStyle}>
                      {Lang_chg.SelectTeam[config.language]}
                    </Text>
                  ) : (
                    <Text
                      style={[
                        styles.TextInputStyle,
                        { color: Colors.black_color },
                      ]}
                    >
                      {this.state.previous_team_name}
                    </Text>
                  )}
                  <Image
                    style={styles.ArrowStyle}
                    source={localimag.RightArrow}
                  ></Image>
                </TouchableOpacity>
                <View style={styles.BottomLine}></View>

                {/* ----------From/ToDate---------- */}
                <View
                  style={{
                    flexDirection: "row",
                    alignItems: "center",
                    justifyContent: "space-between",
                    width: (mobileW * 90) / 100,
                  }}
                >
                  <View
                    style={{
                      width: (mobileW * 43.5) / 100,
                      marginTop: (mobileH * 2.5) / 100,
                    }}
                  >
                    <TouchableOpacity
                      onPress={() => {
                        Keyboard.dismiss(), this.DatePicker3.open();
                      }}
                      style={styles.ViewText1}
                    >
                      <View style={{ width: "6%" }}>
                        <Image
                          style={styles.image}
                          source={localimag.CalenderIcon}
                        ></Image>
                      </View>
                      {this.state.showStartDate1 == "" ? (
                        <Text
                          style={[
                            styles.TextInputStyle,
                            { width: (mobileW * 29) / 100 },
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
                              width: (mobileW * 29) / 100,
                            },
                          ]}
                        >
                          {this.state.showStartDate1}
                        </Text>
                      )}
                      <Image
                        style={styles.ArrowStyle}
                        source={localimag.DownArrow}
                      ></Image>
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
                      width: (mobileW * 43.5) / 100,
                      marginTop: (mobileH * 2.5) / 100,
                    }}
                  >
                    <TouchableOpacity
                      onPress={() => {
                        Keyboard.dismiss(), this.DatePicker4.open();
                      }}
                      style={styles.ViewText1}
                    >
                      <View style={{ width: "6%" }}>
                        <Image
                          style={styles.image}
                          source={localimag.CalenderIcon}
                        ></Image>
                      </View>
                      {this.state.showEndDate1 == "" ? (
                        <Text
                          style={[
                            styles.TextInputStyle,
                            { width: (mobileW * 29) / 100 },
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
                              width: (mobileW * 29) / 100,
                            },
                          ]}
                        >
                          {this.state.showEndDate1}
                        </Text>
                      )}
                      <Image
                        style={styles.ArrowStyle}
                        source={localimag.DownArrow}
                      ></Image>
                    </TouchableOpacity>
                    <View
                      style={[
                        styles.BottomLine,
                        { width: (mobileW * 42) / 100 },
                      ]}
                    ></View>
                  </View>
                </View>

                {/* ----------PositionPlayingField---------- */}
                <Text style={styles.Labeltxt}>
                  {Lang_chg.PositionPlayingField[config.language]}
                </Text>
                <TouchableOpacity
                  onPress={() => {
                    this.checkPosition();
                  }}
                  style={styles.ViewText}
                >
                  <View style={{ width: "6%" }}>
                    <Image
                      style={styles.image}
                      source={localimag.soccer_player}
                    ></Image>
                  </View>
                  {this.state.best_position == "" ? (
                    <Text style={styles.TextInputStyle}>
                      {Lang_chg.SelectPosition[config.language]}
                    </Text>
                  ) : (
                    <Text
                      style={[
                        styles.TextInputStyle,
                        { color: Colors.black_color },
                      ]}
                    >
                      {this.state.best_position}
                    </Text>
                  )}
                  <Image
                    style={styles.ArrowStyle}
                    source={localimag.RightArrow}
                  ></Image>
                </TouchableOpacity>
                <View style={styles.BottomLine}></View>

                {/* ------------Extra---------- */}
                <Text
                  style={{
                    fontSize: (mobileW * 3.5) / 100,
                    fontFamily: Font.FontSemiBold,
                    color: Colors.lightBlck,
                    marginTop: (mobileW * 6) / 100,
                    // marginBottom:-mobileH*1/100,
                    marginLeft: (mobileW * 1) / 100,
                  }}
                >
                  {Lang_chg.Extra[config.language]}
                </Text>
                <Text
                  style={[
                    styles.Labeltxt,
                    { marginTop: (mobileH * 1.5) / 100 },
                  ]}
                >
                  {Lang_chg.HaveYou_Nationteam[config.language]}
                </Text>
                {/* ------------Yes/No------------- */}
                <View
                  style={{
                    flexDirection: "row",
                    alignSelf: "center",
                    width: (mobileW * 90) / 100,
                  }}
                >
                  <TouchableOpacity
                    onPress={() => this.setState({ extra_status: true })}
                    style={styles.YesNoView}
                  >
                    <Image
                      style={styles.Round}
                      source={
                        this.state.extra_status == 1
                          ? localimag.checkSelected
                          : localimag.grayDot
                      }
                    ></Image>
                    <Text style={styles.YesNotxt}>
                      {Lang_chg.Yes[config.language]}
                    </Text>
                  </TouchableOpacity>
                  <TouchableOpacity
                    onPress={() => this.setState({ extra_status: false })}
                    style={styles.YesNoView}
                  >
                    <Image
                      style={styles.Round}
                      source={
                        this.state.extra_status == 0
                          ? localimag.checkSelected
                          : localimag.grayDot
                      }
                    ></Image>
                    <Text style={styles.YesNotxt}>
                      {Lang_chg.No[config.language]}
                    </Text>
                  </TouchableOpacity>
                </View>
                {/* --------------Other-------------- */}
                <Text
                  style={{
                    fontSize: (mobileW * 3.5) / 100,
                    fontFamily: Font.FontSemiBold,
                    color: Colors.lightBlck,
                    marginTop: (mobileW * 6) / 100,
                    marginBottom: (mobileW * 1) / 100,
                    marginLeft: (mobileW * 1) / 100,
                  }}
                >
                  {Lang_chg.others[config.language]}
                </Text>
                <View
                  style={{
                    flexDirection: "row",
                    width: (mobileW * 90) / 100,
                    alignSelf: "center",
                    justifyContent: "center",
                    alignItems: "center",
                    padding: (mobileW * 0.2) / 100,
                  }}
                >
                  <View
                    style={{
                      width: "6%",
                    }}
                  >
                    <Image
                      style={styles.image}
                      source={localimag.football}
                    ></Image>
                  </View>
                  <TextInput
                    style={[
                      styles.TextInputStyle,
                      {
                        width: (mobileW * 81.5) / 100,
                        color: Colors.black_color,
                        //paddingVertical: mobileW * 2 / 100,
                      },
                    ]}
                    ref={(input) => {
                      this.textinput = input;
                    }}
                    onChangeText={(txt) => {
                      this.setState({ others: txt });
                    }}
                    maxLength={250}
                    keyboardType={"default"}
                    returnKeyLabel="done"
                    returnKeyType="done"
                    onSubmitEditing={() => {
                      Keyboard.dismiss();
                    }}
                    placeholderTextColor={Colors.GreyPlaceholder}
                    placeholder={Lang_chg.EnterOthers[config.language]}
                    value={"" + this.state.others + ""}
                  />
                </View>
                <View style={styles.BottomLine}></View>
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

        <Modal
          animationType="slide"
          transparent={true}
          visible={this.state.modalActualTeam}
          onRequestClose={() => {
            this.setState({ modalActualTeam: false });
          }}
        >
          <View style={{ flex: 1, backgroundColor: Colors.whiteColor }}>
            <SafeAreaView
              style={{ flex: 0, backgroundColor: Colors.whiteColor }}
            />
            <StatusBar
              hidden={false}
              backgroundColor={Colors.whiteColor}
              translucent={false}
              barStyle="dark-content"
              networkActivityIndicatorVisible={true}
            />
            <View style={{ flex: 1 }}>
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
                  onPress={() => this.setState({ modalActualTeam: false })}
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
                    {Lang_chg.ActualTeam[config.language]}
                  </Text>
                </View>
              </View>

              <KeyboardAwareScrollView
                showsVerticalScrollIndicator={false}
                showsHorizontalScrollIndicator={false}
                contentContainerStyle={{
                  // width: mobileW,
                  // height: mobileH,
                  flex: 1,
                  alignItems: "center",
                  borderTopRightRadius: (mobileW * 2) / 100,
                  borderTopLeftRadius: (mobileW * 2) / 100,
                  backgroundColor: Colors.whiteColor,
                }}
                keyboardShouldPersistTaps="handled"
              >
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
                    // onChangeText={(txt) => { this.search(txt, 1) }}
                    maxLength={50}
                    style={{
                      color: Colors.black_color,
                      width: (mobileW * 65) / 100,
                      fontSize: (mobileW * 3.75) / 100,
                      fontFamily: Font.FontMedium,
                    }}
                    onChangeText={(txt) => this._searchactualteam(txt)}
                    ref={(input) => {
                      this.search_actualTeam = input;
                    }}
                    placeholder={Lang_chg.SearchText[config.language]}
                    placeholderTextColor={Colors.placeholder_color}
                  ></TextInput>
                  <TouchableOpacity
                    onPress={() => {
                      this.search_actualTeam.clear(),
                        this.setState({
                          actualTeamArr: this.state.actualTeamArr1,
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

                <View
                  style={{ width: (mobileW * 90) / 100, alignSelf: "center" }}
                >
                  {this.state.actualTeamArr != "NA" ? (
                    <FlatList
                      data={this.state.actualTeamArr}
                      contentContainerStyle={{
                        marginBottom: (mobileH * 5) / 100,
                        paddingBottom: (mobileH * 5) / 100,
                      }}
                      showsVerticalScrollIndicator={false}
                      renderItem={({ item, index }) => (
                        <View>
                          <TouchableOpacity
                            onPress={() => this.selectActualTeam(item, index)}
                            style={{
                              width: (mobileW * 90) / 100,
                              alignSelf: "center",
                              flexDirection: "row",
                              alignItems: "center",
                              paddingVertical: (mobileH * 0.8) / 100,
                              marginTop: (mobileH * 3.5) / 100,
                            }}
                          >
                            <Image
                              source={{ uri: config.img_url + item.image }}
                              resizeMode="contain"
                              style={{
                                height: (mobileW * 6) / 100,
                                width: (mobileW * 6) / 100,
                              }}
                            />
                            <View style={styles.justifyContentStyle}>
                              <Text
                                style={{
                                  fontSize: (mobileW * 3.5) / 100,
                                  fontFamily: Font.FontRegular,
                                  color: Colors.black_color,
                                  marginLeft: (mobileW * 2.5) / 100,
                                }}
                              >
                                {item.name}
                              </Text>
                              {item.status == true && (
                                <Image
                                  source={localimag.Greencheck}
                                  resizeMode="contain"
                                  style={{
                                    height: (mobileW * 4) / 100,
                                    width: (mobileW * 4) / 100,
                                    marginTop: (mobileW * 0.8) / 100,
                                  }}
                                />
                              )}
                            </View>
                          </TouchableOpacity>
                          <View style={styles.BottomLine}></View>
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
                        {Lang_chg.emptyteamarr}
                      </Text>
                    </View>
                  )}
                </View>
              </KeyboardAwareScrollView>
            </View>
          </View>
        </Modal>
        {/* -----------previous team arr----------- */}
        <Modal
          animationType="slide"
          transparent={true}
          visible={this.state.modalPreviousTeam}
          onRequestClose={() => {
            this.setState({ modalPreviousTeam: false });
          }}
        >
          <View style={{ flex: 1, backgroundColor: Colors.whiteColor }}>
            <SafeAreaView
              style={{ flex: 0, backgroundColor: Colors.whiteColor }}
            />
            <StatusBar
              hidden={false}
              backgroundColor={Colors.whiteColor}
              translucent={false}
              barStyle="dark-content"
              networkActivityIndicatorVisible={true}
            />
            <View style={{ flex: 1 }}>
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
                  onPress={() => this.setState({ modalPreviousTeam: false })}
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
                    {Lang_chg.PreviousTeam[config.language]}
                  </Text>
                </View>
              </View>

              <KeyboardAwareScrollView
                showsVerticalScrollIndicator={false}
                showsHorizontalScrollIndicator={false}
                contentContainerStyle={{
                  // width: mobileW,
                  // height: mobileH,
                  flex: 1,
                  alignItems: "center",
                  borderTopRightRadius: (mobileW * 2) / 100,
                  borderTopLeftRadius: (mobileW * 2) / 100,
                  backgroundColor: Colors.whiteColor,
                }}
                keyboardShouldPersistTaps="handled"
              >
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
                    // onChangeText={(txt) => { this.search(txt, 1) }}
                    maxLength={50}
                    style={{
                      color: Colors.black_color,
                      width: (mobileW * 65) / 100,
                      fontSize: (mobileW * 3.75) / 100,
                      fontFamily: Font.FontMedium,
                    }}
                    onChangeText={(txt) => this._searchpreviousteam(txt)}
                    ref={(input) => {
                      this.search_previousTeam = input;
                    }}
                    placeholder={Lang_chg.SearchText[config.language]}
                    placeholderTextColor={Colors.placeholder_color}
                  ></TextInput>
                  <TouchableOpacity
                    onPress={() => {
                      this.search_previousTeam.clear(),
                        this.setState({
                          previousTeamArr: this.state.previousTeamArr1,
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

                <View
                  style={{ width: (mobileW * 90) / 100, alignSelf: "center" }}
                >
                  {this.state.previousTeamArr != "NA" ? (
                    <FlatList
                      data={this.state.previousTeamArr}
                      contentContainerStyle={{
                        marginBottom: (mobileH * 5) / 100,
                      }}
                      renderItem={({ item, index }) => (
                        <View>
                          <TouchableOpacity
                            onPress={() => this.selectPreviousTeam(item, index)}
                            style={{
                              width: (mobileW * 90) / 100,
                              alignSelf: "center",
                              flexDirection: "row",
                              alignItems: "center",
                              paddingVertical: (mobileH * 0.8) / 100,
                              marginTop: (mobileH * 3.5) / 100,
                            }}
                          >
                            <Image
                              source={{ uri: config.img_url + item.image }}
                              resizeMode="contain"
                              style={{
                                height: (mobileW * 6) / 100,
                                width: (mobileW * 6) / 100,
                              }}
                            />
                            <View style={styles.justifyContentStyle}>
                              <Text
                                style={{
                                  fontSize: (mobileW * 3.5) / 100,
                                  fontFamily: Font.FontRegular,
                                  color: Colors.black_color,
                                  marginLeft: (mobileW * 2.5) / 100,
                                }}
                              >
                                {item.name}
                              </Text>
                              {item.status == true && (
                                <Image
                                  source={localimag.Greencheck}
                                  resizeMode="contain"
                                  style={{
                                    height: (mobileW * 4) / 100,
                                    width: (mobileW * 4) / 100,
                                    marginTop: (mobileW * 0.8) / 100,
                                  }}
                                />
                              )}
                            </View>
                          </TouchableOpacity>
                          <View style={styles.BottomLine}></View>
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
                        {Lang_chg.emptyteamarr}
                      </Text>
                    </View>
                  )}
                </View>
              </KeyboardAwareScrollView>
            </View>
          </View>
        </Modal>

        {/* ------------modalBestProfile------------- */}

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
              {/* <View style={{
              backgroundColor: Colors.theme_color,
              paddingVertical:mobileH*2/100,
              flexDirection: 'row',
              alignItems: 'center',           
              width: mobileW,
          
            }}>
              <TouchableOpacity
                style={{
                  width: mobileW * 5 / 100, height: mobileW * 5 / 100,
                  alignItems: 'center',
                  // marginTop:config.device_type=='ios'?mobileH*1.5/100: mobileH*1/100,
                  
                  justifyContent: 'center',
                  borderRadius: mobileW * 4.5 / 100,
                }}
                onPress={() => this.setState({ modalBestProfile: false })}
              >
                <Image resizeMode='contain'
                  style={{ width: mobileW * 5 / 100, height: mobileW * 5 / 100, }}
                  source={localimag.back}></Image>
              </TouchableOpacity>
              <View style={{
                width: mobileW * 80 / 100,
                alignItems: 'center',
                  // marginTop:config.device_type=='ios'?mobileH*1.5/100: mobileH*1.5/100,
                justifyContent:'center'
              }}><Text style={{
                fontSize: mobileW * 5 / 100,
                fontFamily: Font.FontSemiBold,
                color: Colors.whiteColor
              }}>{Lang_chg.PositionPlayingField[config.language]}</Text></View>
            </View> */}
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
                          <View style={styles.justifyContentStyle}>
                            <Text
                              style={[
                                styles.Labeltxt,
                                { marginTop: (mobileH * 2.5) / 100 },
                              ]}
                            >
                              {item.position}
                            </Text>
                            {item.status == true && (
                              <Image
                                source={localimag.Greencheck}
                                resizeMode="contain"
                                style={styles.Check}
                              />
                            )}
                          </View>
                        </TouchableOpacity>
                        <View style={styles.BottomLine1}></View>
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
  image: {
    width: (mobileW * 4) / 100,
    height: (mobileW * 4) / 100,
    resizeMode: "contain",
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
    width: (mobileW * 79) / 100,
    color: Colors.GreyPlaceholder,
    // justifyContent: 'center',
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
    fontSize: (mobileW * 3.5) / 100,
    fontFamily: Font.FontSemiBold,
    color: Colors.lightBlck,
    marginTop: (mobileW * 6) / 100,
    marginLeft: (mobileW * 1) / 100,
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
  FlagImage: {
    height: (mobileW * 8.5) / 100,
    width: (mobileW * 8.5) / 100,
  },
  Check: {
    height: (mobileW * 4) / 100,
    width: (mobileW * 4) / 100,
    marginTop: (mobileW * 2) / 100,
  },
  language: {
    fontSize: (mobileW * 5) / 100,
    fontFamily: Font.FontRegular,
    color: Colors.black_color,
    marginLeft: (mobileW * 2.5) / 100,
  },
  BottomLine1: {
    borderBottomWidth: 0.8,
    borderBottomColor: Colors.Grey3,
    width: (mobileW * 90) / 100,
    alignSelf: "center",
    paddingTop: (mobileH * 0.7) / 100,
  },
  ComomFlexDirection: {
    width: (mobileW * 90) / 100,
    alignSelf: "center",
    flexDirection: "row",
    alignItems: "center",
    paddingVertical: (mobileH * 0.8) / 100,
  },
  justifyContentStyle: {
    flexDirection: "row",
    justifyContent: "space-between",
    alignSelf: "center",
    alignItems: "center",
    width: (mobileW * 80) / 100,
  },
  YesNoView: {
    flexDirection: "row",
    width: (mobileW * 15) / 100,
    alignItems: "center",
    marginTop: (mobileH * 2) / 100,
    marginRight: (mobileW * 25) / 100,
  },
  YesNotxt: {
    color: Colors.black_color,
    fontSize: (mobileW * 3.5) / 100,
    fontFamily: Font.FontMedium,
    marginLeft: (mobileW * 2.5) / 100,
  },
  Round: {
    width: (mobileW * 4.2) / 100,
    height: (mobileW * 4.2) / 100,
    resizeMode: "contain",
  },
  AddedView: {
    backgroundColor: Colors.LightGreen,
    paddingVertical: (mobileH * 1.2) / 100,
    width: (mobileW * 43) / 100,
    borderRadius: (mobileW * 20) / 100,
    alignItems: "center",
  },
  Addedtxt: {
    color: Colors.Greentxt1,
    fontSize: (mobileW * 2.7) / 100,
    fontFamily: Font.FontSemiBold,
  },
  CancelStyle: {
    height: (mobileW * 3) / 100,
    width: (mobileW * 3) / 100,
  },
  CancelTouchStyle: {
    height: (mobileW * 3) / 100,
    width: (mobileW * 3) / 100,
    position: "absolute",
    top: (mobileH * -0.5) / 100,
    right: (mobileW * 0) / 100,
  },
});
