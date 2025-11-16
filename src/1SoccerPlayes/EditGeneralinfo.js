import React, { Component } from "react";
import {
  Text,
  StyleSheet,
  View,
  KeyboardAvoidingView,
  Image,
  TouchableOpacity,
  BackHandler,
  Alert,
  SafeAreaView,
  StatusBar,
  ImageBackground,
  TextInput,
  Keyboard,
  FlatList,
  Platform,
  Modal,
} from "react-native";
import {
  config,
  firebaseprovider,
  mediaprovider,
  Cameragallery,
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
import RBSheet from "react-native-raw-bottom-sheet";

global.date_1 = new Date();
global.default = date_1.setFullYear(date_1.getFullYear() - 18);
global.eighteen = new Date(global.default);

export default class EditGeneralinfo extends Component {
  _didFocusSubscription;
  _willBlurSubscription;
  constructor(props) {
    super(props);
    this.state = {
      language: [
        {
          id: 0,
          country: "English",
          flag: localimag.English,
          status: true,
        },
        {
          id: 1,
          country: "Hindi",
          flag: localimag.Hindi,
          status: false,
        },
        {
          id: 2,
          country: "Spanish",
          flag: localimag.Spanish,
          status: false,
        },
        {
          id: 3,
          country: "Arabic",
          flag: localimag.Arabic,
          status: false,
        },
        {
          id: 4,
          country: "Portuguese",
          flag: localimag.Portuguese,
          status: false,
        },
        {
          id: 5,
          country: "Chinese Mandarin",
          flag: localimag.ChineseMandarin,
          status: false,
        },
      ],
      mediamodal: false,
      // ------nationality------------
      modalNationality: false,
      search_nationality: "",
      nationality_id: "",
      nationality: "",
      nationality_arr: "",
      nationality_arr1: "",
      // ------division------------
      modalDivision: false,
      search_division: "",
      division_id: "",
      division: "",
      division_arr: "",
      division_arr1: "",

      // ------------date picker----
      selectedClosingTime: new Date(),
      row_date: global.default,
      showDob: "",
      selectDob: "",

      user_id: "",
      user_name: "",
      user_img: "",
      email: "",
      nationality: "",
      nationality_id: "",
      height: "",
      weight: "",
      experience: "",
      note: "",
      location: "",
      latitude: "",
      longitude: "",

      // ------bestProfile------------
      modalBestProfile: false,
      search_best_profile: "",
      best_profile_id: "",
      best_profile: "",
      bestProfileArr: "",
      bestProfileArr1: "",
    };
    this._didFocusSubscription = props.navigation.addListener(
      "focus",
      (payload) =>
        BackHandler.addEventListener("hardwareBackPress", this.handleBackPress)
    );
  }

  componentDidMount() {
    consolepro.consolelog("iam create password");
    this._willBlurSubscription = this.props.navigation.addListener(
      "blur",
      (payload) =>
        BackHandler.removeEventListener(
          "hardwareBackPress",
          this.handleBackPress
        )
    );

    this.setProfile(0);

    this.focusListener = this.props.navigation.addListener(
      "focus",
      async () => {
        this.setAddress();
      }
    );
    this.getnationalityArr();
    this.getdivisionArr();
    this.getbestArr();
  }

  setAddress = () => {
    consolepro.consolelog("user_address2", user_address2);
    if (global.user_address2 != "NA") {
      this.setState({
        location: user_address2,
        latitude: user_address_lat,
        longitude: user_address_long,
      });
    }
  };
  handleBackPress = () => {
    this.props.navigation.goBack();
    return true;
  };

  setProfile = async (page) => {
    let user_arr = await localStorage.getItemObject("user_arr");
    consolepro.consolelog("user_arr", user_arr);
    if (user_arr != null) {
      this.setState({
        user_id: user_arr.user_id,
        user_name: user_arr.name,
        user_img: config.img_url + user_arr.image,
        email: user_arr.email,
        nationality: user_arr.nationality_name,
        nationality_id: user_arr.nationality_id,
        division: user_arr.division_name,
        division_id: user_arr.division,
        best_profile_id: user_arr.best_profile,
        best_profile: user_arr.best_profile_name,
        height: user_arr.height,
        weight: user_arr.weight,
        experience: user_arr.year_of_experiance,
        note: user_arr.player_notes,
        showDob: user_arr.dob,
        selectDob: user_arr.dob1,
        row_date: user_arr.dob1,
        location: user_arr.address,
        latitude: user_arr.latitude,
        longitude: user_arr.longitude,
      });
    }
  };
  // ------------------------division------------------
  getdivisionArr = async () => {
    let user_id = await localStorage.getItemString("user_id");
    let url = config.baseURL + "get_division.php?user_id=" + user_id;
    consolepro.consolelog("url", url);
    apifuntion
      .getApi(url, 1)
      .then((obj) => {
        consolepro.consolelog(obj);
        if (obj.success == "true") {
          consolepro.consolelog("obj", obj);
          var data = obj.division_arr;
          for (let i = 0; i < data.length; i++) {
            if (data[i].division_id == this.state.division_id) {
              data[i].status = true;
            }
          }
          if (data != "NA") {
            this.setState({
              division_arr: data,
              division_arr1: obj.division_arr,
            });
          } else {
            this.setState({ division_arr: "NA", division_arr1: "NA" });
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
  selectDivision = (item, index) => {
    let data1 = this.state.division_arr;
    let data2 = this.state.division_arr1;
    let division = "";
    let division_id = "";

    for (let i = 0; i < data1.length; i++) {
      data1[i].status = false;
    }
    for (let i = 0; i < data2.length; i++) {
      data2[i].status = false;
    }
    data1[index].status = true;

    this.setState({
      division_arr: data1,
      division_arr1: data2,
      division_id: data1[index].division_id,
      division: data1[index].division,
    });
    this.setState({ modalDivision: false });
  };

  selectNationality = (item, index) => {
    let data1 = this.state.nationality_arr;
    let data2 = this.state.nationality_arr1;
    let nationality = "";
    let nationality_id = "";

    for (let i = 0; i < data1.length; i++) {
      data1[i].status = false;
    }
    for (let i = 0; i < data2.length; i++) {
      data2[i].status = false;
    }
    data1[index].status = true;
    nationality = data1[index].nationality_name;
    nationality_id = data1[index].nationality_id;
    this.setState({
      nationality_arr: data1,
      nationality_arr1: data2,
      nationality_id: data1[index].nationality_id,
      nationality: data1[index].nationality_name,
    });
    this.setState({ modalNationality: false });
  };
  getnationalityArr = async () => {
    let user_id = await localStorage.getItemString("user_id");
    let url = config.baseURL + "get_nationality.php?user_id=" + user_id;
    consolepro.consolelog("url", url);
    apifuntion
      .getApi(url, 1)
      .then((obj) => {
        consolepro.consolelog(obj);
        if (obj.success == "true") {
          consolepro.consolelog("obj", obj);
          var data = obj.nationality_arr;
          for (let i = 0; i < data.length; i++) {
            if (data[i].nationality_id == this.state.nationality_id) {
              data[i].status = true;
            }
          }

          if (data != "NA") {
            this.setState({
              nationality_arr: data,
              nationality_arr1: obj.nationality_arr,
            });
          } else {
            this.setState({ nationality_arr: "NA", nationality_arr1: "NA" });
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
  _searchnationality = (textToSearch) => {
    let { nationality_arr } = this.state;
    this.setState({ search_nationality: textToSearch });
    let data1 = this.state.nationality_arr1;
    if (data1 != "NA") {
      consolepro.consolelog("data1", data1);
      if (data1 != "NA") {
        var text_data = textToSearch.toString().toLowerCase();
        let newData = data1.filter(function (item) {
          return (
            item.nationality_name.toString().toLowerCase().indexOf(text_data) >=
            0
          );
        });

        if (newData.length > 0) {
          this.setState({ nationality_arr: newData });
        } else if (newData.length <= 0) {
          this.setState({ nationality_arr: "NA" });
        }
      }
    }
  };
  // -------------date of birth-------------------
  _closeDatePicker = () => {
    this.DatePicker.close();
  };

  Select_date_check = async (date) => {
    var d = new Date(this.state.row_date);
    if (d != "") {
      var m = d.getMonth() + 1;
      var m1 = d.getMonth();
      var y = d.getFullYear();
      var date = d.getDate();
      // m1 = month[m1]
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
      // m1 = month[m1]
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
      showDob: fulldate,
      selectDob: fulldate1,
    });
    this.DatePicker.close();
  };

  setDate = (d) => {
    this.setState({ row_date: d });
  };
  Camerapopen = async () => {
    mediaprovider
      .launchCamera(true)
      .then((res) => {
        console.log("camerares", res);
        this.setState({
          mediamodal: false,
          user_img: res.path,
        });
      })
      .catch((error) => {
        this.setState({ mediamodal: false });
        consolepro.consolelog("error", error);
      });
  };
  Galleryopen = () => {
    mediaprovider
      .launchGellery(true)
      .then((res) => {
        console.log("camerares", res);
        this.setState({
          mediamodal: false,
          user_img: res.path,
        });
      })
      .catch((error) => {
        this.setState({ mediamodal: false });
        consolepro.consolelog("error", error);
      });
  };

  continue = async () => {
    consolepro.consolelog("I am in continue function");
    let {
      best_profile,
      best_profile_id,
      user_img,
      location,
      latitude,
      longitude,
      showDob,
      selectDob,
      division,
      division_id,
      nationality,
      nationality_id,
      height,
      weight,
      experience,
      note,
    } = this.state;
    consolepro.consolelog({
      best_profile,
      best_profile_id,
      user_img,
      location,
      latitude,
      longitude,
      showDob,
      selectDob,
      division,
      division_id,
      nationality,
      nationality_id,
      height,
      weight,
      experience,
      note,
    });
    if (user_img == "NA") {
      msgProvider.toast(msgText.emptyprofileimage[config.language], "center");
      return false;
    }
    if (showDob == "") {
      msgProvider.toast(msgText.emptydob[config.language], "center");
      return false;
    }

    if (nationality == "") {
      msgProvider.toast(msgText.emptynationality[config.language], "center");
      return false;
    }
    if (location == "") {
      msgProvider.toast(msgText.emptylocation[config.language], "center");
      return false;
    }
    if (division == "") {
      msgProvider.toast(msgText.emptydivision[config.language], "center");
      return false;
    }
    if (best_profile == "") {
      msgProvider.toast(msgText.emptybest_profile[config.language], "center");
      return false;
    }

    if (height == "") {
      msgProvider.toast(msgText.emptyheight[config.language], "center");
      return false;
    }
    if (weight == "") {
      msgProvider.toast(msgText.emptyweight[config.language], "center");
      return false;
    }
    if (experience == "") {
      msgProvider.toast(msgText.emptyexperience[config.language], "center");
      return false;
    }
    if (note == "") {
      msgProvider.toast(msgText.emptynote[config.language], "center");
      return false;
    }

    let user_id = await localStorage.getItemString("user_id");
    let url = config.baseURL + "update_player_general_profile.php";
    var data = new FormData();
    data.append("user_id", user_id);
    data.append("nationality_id", nationality_id);
    data.append("address", location);
    data.append("latitude", latitude);
    data.append("longitude", longitude);
    data.append("division", division_id);
    data.append("best_profile_id", best_profile_id);
    data.append("height", height);
    data.append("weight", weight);
    data.append("dob", selectDob);
    data.append("year_of_experiance", experience); //0=admin,1=player,2=club,3=recuriter,4=subadmin
    data.append("player_notes", note);
    data.append("image", {
      uri: user_img,
      type: "image/jpg", // or photo.type
      name: "image.jpg",
    });

    consolepro.consolelog("data", data);
    consolepro.consolelog("url", url);
    // return false
    apifuntion
      .postApi(url, data)
      .then((obj) => {
        consolepro.consolelog("user_arr", obj);
        if (obj.success == "true") {
          var user_arr = obj.user_arr;
          if (user_arr != undefined) {
            var user_id = user_arr.user_id;
            var user_id = user_arr.user_id;

            localStorage.setItemObject("user_arr", user_arr);
            global.user_address2 = "NA";
            global.user_address_lat = "Na";
            global.user_address_long = "NA";
          }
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

  getbestArr = async () => {
    let user_id = await localStorage.getItemString("user_id");
    let url = config.baseURL + "get_best_profile.php?user_id=" + user_id;
    consolepro.consolelog("url", url);
    apifuntion
      .getApi(url, 1)
      .then((obj) => {
        consolepro.consolelog(obj);
        if (obj.success == "true") {
          consolepro.consolelog("get_best_profile obj", obj);
          consolepro.consolelog("obj", obj);
          var data = obj.best_profile_arr;
          let name = "";
          for (let i = 0; i < data.length; i++) {
            if (data[i].best_profile_id == this.state.best_profile_id) {
              data[i].status = true;
            }
          }
          if (data != "NA") {
            this.setState({
              bestProfileArr: data,
              bestProfileArr1: obj.best_profile_arr,
            });
          } else {
            this.setState({ bestProfileArr: "NA", bestProfileArr1: "NA" });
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
  selectBestProfile = (item, index) => {
    let data1 = this.state.bestProfileArr;
    let data2 = this.state.bestProfileArr1;

    for (let i = 0; i < data1.length; i++) {
      data1[i].status = false;
    }
    for (let i = 0; i < data2.length; i++) {
      data2[i].status = false;
    }
    data1[index].status = true;

    this.setState({
      bestProfileArr: data1,
      bestProfileArr1: data2,
      best_profile_id: data1[index].best_profile_id,
      best_profile: data1[index].best_profile_name,
    });
    this.setState({ modalBestProfile: false });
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
        <Cameragallery
          mediamodal={this.state.mediamodal}
          Camerapopen={() => {
            this.Camerapopen();
          }}
          Galleryopen={() => {
            this.Galleryopen();
          }}
          Canclemedia={() => {
            this.setState({ mediamodal: false });
          }}
        />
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
                this.Select_date_check();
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
              onDateChange={(date) => this.setDate(date)}
              mode="date"
              maximumDate={new Date(eighteen)}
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
                  {Lang_chg.edit_general_txt[config.language]}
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
              {/* ----------ImageDetails--------- */}
              <View
                style={{
                  flexDirection: "row",
                  justifyContent: "space-between",
                  width: (mobileW * 90) / 100,
                  alignItems: "center",
                  alignSelf: "center",
                  marginTop: (mobileW * 7) / 100,
                  marginBottom: (mobileW * 5) / 100,
                }}
              >
                <TouchableOpacity
                  onPress={() => this.setState({ mediamodal: true })}
                  style={{
                    height: (mobileW * 24) / 100,
                    width: (mobileW * 24) / 100,
                  }}
                >
                  <ImageBackground
                    source={
                      this.state.user_img != null
                        ? { uri: this.state.user_img }
                        : localimag.userplaceholder
                    }
                    imageStyle={{ borderRadius: (mobileW * 20) / 100 }}
                    style={{
                      height: (mobileW * 24) / 100,
                      width: (mobileW * 24) / 100,
                    }}
                  >
                    <Image
                      source={localimag.AddPhotoPlusIcon}
                      style={{
                        height: (mobileW * 5) / 100,
                        width: (mobileW * 5) / 100,
                        position: "absolute",
                        bottom: (mobileH * 1) / 100,
                        right: (mobileW * 0) / 100,
                      }}
                    />
                  </ImageBackground>
                </TouchableOpacity>
                <View
                  style={{
                    width: (mobileW * 62) / 100,
                  }}
                >
                  <Text
                    style={{
                      color: Colors.black_color,
                      fontSize: (mobileW * 3.5) / 100,
                      fontFamily: Font.FontSemiBold,
                    }}
                  >
                    {Lang_chg.UploadeYourPhoto[config.language]}
                  </Text>
                  <Text
                    style={{
                      color: Colors.black_color,
                      fontSize: (mobileW * 2.6) / 100,
                      fontFamily: Font.FontMediumItalic,
                      marginTop: (mobileH * 0.5) / 100,
                    }}
                  >
                    {Lang_chg.UploadProfessionalPhoto[config.language]}
                  </Text>
                </View>
              </View>

              {/* -------------------- */}
              <View
                style={{
                  width: (mobileW * 90) / 100,
                  alignSelf: "center",
                  bottom: 10,
                }}
              >
                {/* ----------DateOfBirth---------- */}
                <Text style={styles.Labeltxt}>
                  {Lang_chg.DateOfBirth[config.language]}
                </Text>
                <TouchableOpacity
                  onPress={() => {
                    Keyboard.dismiss(), this.DatePicker.open();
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
                  {/* <TextInput
                  style={[styles.TextInputStyle, {
                    width: mobileW * 81 / 100,
                    paddingVertical: mobileW * 2 / 100,
                  }]}
                  ref={(input) => { this.textinput = input; }}
                  onChangeText={(txt) => { this.setState({ dob: txt }) }}
                  maxLength={100}
                  keyboardType={'default'}
                  returnKeyLabel='done'
                  returnKeyType='done'
                  onSubmitEditing={() => { Keyboard.dismiss() }}
                  placeholderTextColor={Colors.GreyPlaceholder}
                  placeholder={Lang_chg.EnterDateOfBirth[config.language]}
                /> */}
                  {this.state.selectDob == "" ? (
                    <Text style={[styles.TextInputStyle, {}]}>
                      {Lang_chg.EnterDateOfBirth[config.language]}
                    </Text>
                  ) : (
                    <Text
                      style={[
                        styles.TextInputStyle,
                        {
                          color: Colors.black_color,
                        },
                      ]}
                    >
                      {this.state.showDob}
                    </Text>
                  )}
                  <Image
                    style={styles.ArrowStyle}
                    source={localimag.RightArrow}
                  ></Image>
                </TouchableOpacity>
                <View style={styles.BottomLine}></View>

                {/* ----------Nationality---------- */}
                <Text style={styles.Labeltxt}>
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
                  <View style={{ width: "8%" }}>
                    <Image
                      style={{
                        width: (mobileW * 4) / 100,
                        height: (mobileW * 4) / 100,
                        resizeMode: "contain",
                      }}
                      source={localimag.Nationality}
                    ></Image>
                  </View>
                  {this.state.nationality != "" ? (
                    <Text
                      style={[
                        styles.TextInputStyle,
                        { color: Colors.black_color },
                      ]}
                    >
                      {this.state.nationality}
                    </Text>
                  ) : (
                    <Text style={styles.TextInputStyle}>
                      {Lang_chg.SelectNationality[config.language]}
                    </Text>
                  )}
                  <Image
                    style={styles.ArrowStyle}
                    source={localimag.RightArrow}
                  ></Image>
                </TouchableOpacity>
                <View style={styles.BottomLine}></View>
                <View style={styles.BottomLine}></View>

                {/* ----------location---------- */}
                <Text style={styles.Labeltxt}>
                  {Lang_chg.location[config.language]}
                </Text>
                <TouchableOpacity
                  onPress={() => {
                    this.props.navigation.navigate("Location");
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
                      source={localimag.location}
                    ></Image>
                  </View>
                  {this.state.location != "" ? (
                    <Text
                      style={[
                        styles.TextInputStyle,
                        { color: Colors.black_color },
                      ]}
                    >
                      {this.state.location}
                    </Text>
                  ) : (
                    <Text style={styles.TextInputStyle}>
                      {Lang_chg.SelectLocation[config.language]}
                    </Text>
                  )}
                  <Image
                    style={styles.ArrowStyle}
                    source={localimag.RightArrow}
                  ></Image>
                </TouchableOpacity>
                <View style={styles.BottomLine}></View>

                {/* -----------position----------------- */}
                <Text style={styles.Labeltxt}>
                  {Lang_chg.Division[config.language]}
                </Text>
                <TouchableOpacity
                  onPress={() =>
                    this.setState({
                      division_arr: this.state.division_arr1,
                      modalDivision: true,
                    })
                  }
                  style={styles.ViewText}
                >
                  <View style={{ width: "8%" }}>
                    <Image
                      style={{
                        width: (mobileW * 4) / 100,
                        height: (mobileW * 4) / 100,
                        resizeMode: "contain",
                      }}
                      source={localimag.Nationality}
                    ></Image>
                  </View>
                  {this.state.division != "" ? (
                    <Text
                      style={[
                        styles.TextInputStyle,
                        { color: Colors.black_color },
                      ]}
                    >
                      {this.state.division}
                    </Text>
                  ) : (
                    <Text style={styles.TextInputStyle}>
                      {Lang_chg.SelectDivision[config.language]}
                    </Text>
                  )}
                  <Image
                    style={styles.ArrowStyle}
                    source={localimag.RightArrow}
                  ></Image>
                </TouchableOpacity>
                <View style={styles.BottomLine}></View>
                {/* -----------Best profile----------------- */}
                <Text style={styles.Labeltxt}>
                  {Lang_chg.BestProfile[config.language]}
                </Text>
                <TouchableOpacity
                  onPress={() => {
                    this.setState({
                      bestProfileArr: this.state.bestProfileArr1,
                      modalBestProfile: true,
                    });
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
                      source={localimag.Nationality}
                    ></Image>
                  </View>
                  {this.state.best_profile != "" ? (
                    <Text
                      style={[
                        styles.TextInputStyle,
                        { color: Colors.black_color },
                      ]}
                    >
                      {this.state.best_profile}
                    </Text>
                  ) : (
                    <Text style={styles.TextInputStyle}>
                      {Lang_chg.BestProfile[config.language]}
                    </Text>
                  )}
                  <Image
                    style={styles.ArrowStyle}
                    source={localimag.RightArrow}
                  ></Image>
                </TouchableOpacity>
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
                      {Lang_chg.Height[config.language]}
                    </Text>
                    <View style={styles.ViewText1}>
                      <View style={{ width: "8%" }}>
                        <Image
                          style={{
                            width: (mobileW * 4) / 100,
                            height: (mobileW * 4) / 100,
                            resizeMode: "contain",
                          }}
                          source={localimag.Heigth}
                        ></Image>
                      </View>

                      <TextInput
                        style={[
                          styles.TextInputStyle,
                          {
                            width: (mobileW * 36) / 100,
                            paddingVertical: (mobileW * 2) / 100,
                            color: Colors.black_color,
                          },
                        ]}
                        ref={(input) => {
                          this.textinput = input;
                        }}
                        onChangeText={(txt) => {
                          this.setState({ height: txt });
                        }}
                        maxLength={100}
                        keyboardType={"number-pad"}
                        returnKeyLabel="done"
                        returnKeyType="done"
                        onSubmitEditing={() => {
                          Keyboard.dismiss();
                        }}
                        placeholderTextColor={Colors.GreyPlaceholder}
                        placeholder={Lang_chg.EnterHeight[config.language]}
                        value={this.state.height}
                      />
                    </View>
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
                    }}
                  >
                    <Text style={styles.Labeltxt}>
                      {Lang_chg.Weight[config.language]}
                    </Text>
                    <View style={styles.ViewText1}>
                      <View style={{ width: "8%" }}>
                        <Image
                          style={{
                            width: (mobileW * 5) / 100,
                            height: (mobileW * 5) / 100,
                            resizeMode: "contain",
                          }}
                          source={localimag.Weight}
                        ></Image>
                      </View>

                      <TextInput
                        style={[
                          styles.TextInputStyle,
                          {
                            width: (mobileW * 36) / 100,
                            paddingVertical: (mobileW * 2) / 100,
                            color: Colors.black_color,
                          },
                        ]}
                        ref={(input) => {
                          this.textinput = input;
                        }}
                        onChangeText={(txt) => {
                          this.setState({ weight: txt });
                        }}
                        maxLength={100}
                        keyboardType={"number-pad"}
                        returnKeyLabel="done"
                        returnKeyType="done"
                        onSubmitEditing={() => {
                          Keyboard.dismiss();
                        }}
                        placeholderTextColor={Colors.GreyPlaceholder}
                        placeholder={Lang_chg.EnetrWeight[config.language]}
                        value={"" + this.state.weight + ""}
                      />
                    </View>
                    <View
                      style={[
                        styles.BottomLine,
                        { width: (mobileW * 42) / 100 },
                      ]}
                    ></View>
                  </View>
                </View>

                {/* ----------YearOfExperience---------- */}
                <Text style={styles.Labeltxt}>
                  {Lang_chg.YearOfExperience[config.language]}
                </Text>
                <View style={styles.ViewText}>
                  <View style={{ width: "8%" }}>
                    <Image
                      style={{
                        width: (mobileW * 4) / 100,
                        height: (mobileW * 4) / 100,
                        resizeMode: "contain",
                      }}
                      source={localimag.Experience}
                    ></Image>
                  </View>

                  <TextInput
                    style={[
                      styles.TextInputStyle,
                      {
                        paddingVertical: (mobileW * 2) / 100,
                        color: Colors.black_color,
                      },
                    ]}
                    ref={(input) => {
                      this.textinput = input;
                    }}
                    onChangeText={(txt) => {
                      this.setState({ experience: txt });
                    }}
                    maxLength={100}
                    keyboardType={"default"}
                    returnKeyLabel="done"
                    returnKeyType="done"
                    onSubmitEditing={() => {
                      Keyboard.dismiss();
                    }}
                    placeholderTextColor={Colors.GreyPlaceholder}
                    placeholder={
                      Lang_chg.EnterYearOfExperience[config.language]
                    }
                    value={this.state.experience}
                  />
                </View>
                <View style={styles.BottomLine}></View>

                {/* ----------SoccerPlayerNotes---------- */}
                <Text style={styles.Labeltxt}>
                  {Lang_chg.SoccerPlayerNotes[config.language]}
                </Text>
                <View
                  style={{
                    width: (mobileW * 90) / 100,
                    borderRadius: 7,
                    flexDirection: "row",
                    marginTop: (mobileH * 0.5) / 100,
                  }}
                >
                  <View
                    style={{
                      marginLeft: (mobileW * 2) / 100,
                      width: "6%",
                      marginTop:
                        Platform.OS == "ios"
                          ? Font.NoteIosMarginTop
                          : (mobileH * 1.5) / 100,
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
                      marginLeft: (mobileW * 2) / 100,
                      height: 100,
                      textAlignVertical: "top",
                      color: Colors.black_color,
                    }}
                    multiline={true}
                    maxLength={250}
                    placeholderTextColor={Colors.placeholder_color}
                    placeholder={Lang_chg.EnterNotes[config.language]}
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
                      this.setState({ note: txt });
                    }}
                    value={this.state.note}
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
                  onPress={() => {
                    this.continue();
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
                      {Lang_chg.Update[config.language]}
                    </Text>
                  </LinearGradient>
                </TouchableOpacity>
              </View>
            </View>
          </View>
        </KeyboardAwareScrollView>

        {/* ------------modalNationality------------- */}
        <Modal
          animationType="slide"
          transparent={true}
          visible={this.state.modalNationality}
          onRequestClose={() => {
            this.setState({ modalNationality: false });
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
                  onPress={() => this.setState({ modalNationality: false })}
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
                    {Lang_chg.Nationality[config.language]}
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
                    onChangeText={(txt) => this._searchnationality(txt)}
                    ref={(input) => {
                      this.search_nationality = input;
                    }}
                    placeholder={Lang_chg.SearchText[config.language]}
                    placeholderTextColor={Colors.placeholder_color}
                  ></TextInput>
                  <TouchableOpacity
                    onPress={() => {
                      this.search_nationality.clear(),
                        this.setState({
                          nationality_arr: this.state.nationality_arr1,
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
                  {this.state.nationality_arr != "NA" ? (
                    <FlatList
                      data={this.state.nationality_arr}
                      contentContainerStyle={{
                        marginBottom: (mobileH * 5) / 100,
                      }}
                      renderItem={({ item, index }) => (
                        <View>
                          <TouchableOpacity
                            onPress={() => this.selectNationality(item, index)}
                            style={styles.ComomFlexDirection}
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
                                {item.nationality_name}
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
                        {Lang_chg.nonationality}
                      </Text>
                    </View>
                  )}
                </View>
              </KeyboardAwareScrollView>
            </SafeAreaView>
          </View>
        </Modal>
        {/* -------------------------------division modal---------------------- */}
        <Modal
          animationType="slide"
          transparent={true}
          visible={this.state.modalDivision}
          onRequestClose={() => {
            this.setState({ modalDivision: false });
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
                  onPress={() => this.setState({ modalDivision: false })}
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
                    {Lang_chg.Division[config.language]}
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
                <View
                  style={{ width: (mobileW * 90) / 100, alignSelf: "center" }}
                >
                  {this.state.division_arr != "NA" ? (
                    <FlatList
                      data={this.state.division_arr}
                      contentContainerStyle={{
                        marginBottom: (mobileH * 5) / 100,
                      }}
                      renderItem={({ item, index }) => (
                        <View>
                          <TouchableOpacity
                            onPress={() => this.selectDivision(item, index)}
                            style={styles.ComomFlexDirection}
                          >
                            {/* <Image source={{ uri: config.img_url + item.image }}
                              resizeMode='contain'
                              style={{ height: mobileW * 6 / 100,
                              width: mobileW * 6 / 100,}}
                            /> */}
                            <View style={styles.justifyContentStyle}>
                              <Text
                                style={{
                                  fontSize: (mobileW * 3.5) / 100,
                                  fontFamily: Font.FontRegular,
                                  color: Colors.black_color,
                                  marginLeft: (mobileW * 2.5) / 100,
                                }}
                              >
                                {item.division}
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
                        {Lang_chg.no_division}
                      </Text>
                    </View>
                  )}
                </View>
              </KeyboardAwareScrollView>
            </SafeAreaView>
          </View>
        </Modal>
        {/* ------------------best profile-------------- */}
        <Modal
          animationType="slide"
          transparent={true}
          visible={this.state.modalBestProfile}
          onRequestClose={() => {
            this.setState({ modalBestProfile: false });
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
                    {Lang_chg.BestProfile[config.language]}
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
                <View
                  style={{ width: (mobileW * 90) / 100, alignSelf: "center" }}
                >
                  {this.state.bestProfileArr != "NA" ? (
                    <FlatList
                      data={this.state.bestProfileArr}
                      contentContainerStyle={{
                        marginBottom: (mobileH * 5) / 100,
                      }}
                      renderItem={({ item, index }) => (
                        <View>
                          <TouchableOpacity
                            onPress={() => this.selectBestProfile(item, index)}
                            style={styles.ComomFlexDirection}
                          >
                            {/* <Image source={{ uri: config.img_url + item.image }}
                              resizeMode='contain'
                              style={{ height: mobileW * 6 / 100,
                              width: mobileW * 6 / 100,}}
                            /> */}
                            <View style={styles.justifyContentStyle}>
                              <Text
                                style={{
                                  fontSize: (mobileW * 3.5) / 100,
                                  fontFamily: Font.FontRegular,
                                  color: Colors.black_color,
                                  marginLeft: (mobileW * 2.5) / 100,
                                }}
                              >
                                {item.best_profile_name}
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
                        {Lang_chg.no_best_profile}
                      </Text>
                    </View>
                  )}
                </View>
              </KeyboardAwareScrollView>
            </SafeAreaView>
          </View>
        </Modal>
        {/* ------------------best profile-------------- */}
        {/* -------------------------------division modal---------------------- */}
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
    color: Colors.GreyPlaceholder,
    // justifyContent: 'center',
    paddingLeft: (mobileW * 1.5) / 100,
    alignSelf: "center",
    fontSize: (mobileW * 3.3) / 100,
    fontFamily: Font.FontMedium,
    paddingVertical: (mobileW * 3.3) / 100,
  },
  ViewText: {
    flexDirection: "row",
    width: (mobileW * 88) / 100,
    alignSelf: "center",
    justifyContent: "center",
    alignItems: "center",
    padding: (mobileW * 0.2) / 100,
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
    paddingVertical: (mobileH * 0.8) / 100,
    marginTop: (mobileH * 3.5) / 100,
  },
  justifyContentStyle: {
    flexDirection: "row",
    justifyContent: "space-between",
    alignSelf: "center",
    alignItems: "center",
    width: (mobileW * 80) / 100,
  },
});
