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
  Alert,
  StatusBar,
  ImageBackground,
  TextInput,
  Keyboard,
  Modal,
  FlatList,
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

export default class R_SignupDetails extends Component {
  _didFocusSubscription;
  _willBlurSubscription;
  constructor(props) {
    super(props);
    this.state = {
      // ------nationality------------
      modalNationality: false,
      modalLanguage: false,
      search_nationality: "",
      nationality_id: "",
      nationality: "",
      nationality_arr: "",
      nationality_arr1: "",

      search_language: "",
      langugae_id: "",
      language: "",
      language_arr: "",
      language_arr1: "",

      mediamodal: false,
      imagefile: "NA",
      email: "",
      mobile: "",
      nationality_id: "",
      language_id: "",
      experience: "",
      costfee: "",
      about: "",
      language: "",
      btn_status: true,
      user_id: "",
      user_type: "",
      name: "",
      location: "",
      latitude: config.latitude,
      longitude: config.longitude,
    };
    this._didFocusSubscription = props.navigation.addListener(
      "focus",
      (payload) =>
        BackHandler.addEventListener("hardwareBackPress", this.handleBackPress)
    );
  }

  async componentDidMount() {
    this.setState({ language_arr1: this.state.language_arr });
    //let result = await localStorage.getItemString('user_id');
    //let user_type = await localStorage.getItemString('user_type');
    let result = await localStorage.getItemObject("user_arr");
    consolepro.consolelog("result", result);
    if (result != null) {
      this.setState({
        user_id: result.user_id,
        user_type: result.user_type,
        email: result.email,
        name: result.name,
      });
    }
    this._willBlurSubscription = this.props.navigation.addListener(
      "blur",
      (payload) =>
        BackHandler.removeEventListener(
          "hardwareBackPress",
          this.handleBackPress
        )
    );
    const { navigation } = this.props;
    this.focusListener = navigation.addListener("focus", () => {
      this.setAddress();
    });
    this.getnationalityArr();
    this.getlanguageArr();
  }
  handleBackPress = () => {
    Alert.alert(
      Lang_chg.go_back_txt[config.language],
      Lang_chg.do_you_want_goback_txt[config.language],
      [
        {
          text: Lang_chg.no_txt[config.language],
          onPress: () => consolepro.consolelog("Cancel Pressed"),
        },
        {
          text: Lang_chg.yes_txt[config.language],
          onPress: () => {
            global.user_address2 = "NA";
            global.user_address_lat = "Na";
            global.user_address_long = "NA";
            this.props.navigation.navigate("Login", {
              type: this.state.user_type,
            });
          },
        },
      ],
      {
        cancelable: false,
      }
    ); // works best when the goBack is async
    return true;
  };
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
  Camerapopen = async () => {
    mediaprovider
      .launchCamera(true)
      .then((res) => {
        console.log("camerares", res);
        this.setState({
          mediamodal: false,
          imagefile: res.path,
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
          imagefile: res.path,
        });
      })
      .catch((error) => {
        this.setState({ mediamodal: false });
        consolepro.consolelog("error", error);
      });
  };
  getlanguageArr = async () => {
    let user_id = await localStorage.getItemString("user_id");
    if (user_id != null) {
      this.setState({ user_id: user_id });
    }
    let url = config.baseURL + "get_all_language.php?user_id=" + user_id;
    consolepro.consolelog("url", url);
    apifuntion
      .getApi(url, 1)
      .then((obj) => {
        consolepro.consolelog(obj);
        if (obj.success == "true") {
          consolepro.consolelog("obj", obj);
          var data = obj.language_arr;
          if (data != "NA") {
            this.setState({
              language_arr: obj.language_arr,
              language_arr1: obj.language_arr,
            });
          } else {
            this.setState({ language_arr: "NA", language_arr1: "NA" });
          }
        } else {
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
        msgProvider.alert(
          msgTitle.internet[config.language],
          msgText.networkconnection[config.language],
          false
        );
      });
  };
  getnationalityArr = async () => {
    let user_id = await localStorage.getItemString("user_id");
    if (user_id != null) {
      this.setState({ user_id: user_id });
    }
    let url = config.baseURL + "get_nationality.php?user_id=" + user_id;
    consolepro.consolelog("url", url);
    apifuntion
      .getApi(url, 1)
      .then((obj) => {
        consolepro.consolelog(obj);
        if (obj.success == "true") {
          consolepro.consolelog("obj", obj);
          var data = obj.nationality_arr;
          if (data != "NA") {
            this.setState({
              nationality_arr: obj.nationality_arr,
              nationality_arr1: obj.nationality_arr,
            });
          } else {
            this.setState({ nationality_arr: "NA", nationality_arr1: "NA" });
          }
        } else {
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
  checkNationality = () => {
    let data1 = this.state.nationality_arr;
    let id = this.state.nationality_id;
    consolepro.consolelog({ data1, id });
    for (let i = 0; i < data1.length; i++) {
      if (data1[i].nationality_id == id) {
        data1[i].status = true;
      }
    }
    setTimeout(() => {
      consolepro.consolelog("nationality_arr", data1);
      this.setState({ nationality_arr: data1 });
    }, 500);
  };
  _searchlanguage = (textToSearch) => {
    let { nationality_arr } = this.state;
    this.setState({ search_language: textToSearch });
    let data1 = this.state.language_arr1;
    if (data1 != "NA") {
      consolepro.consolelog("data1", data1);
      if (data1 != "NA") {
        var text_data = textToSearch.toString().toLowerCase();
        let newData = data1.filter(function (item) {
          return item.language.toString().toLowerCase().indexOf(text_data) >= 0;
        });

        if (newData.length > 0) {
          this.setState({ language_arr: newData });
        } else if (newData.length <= 0) {
          this.setState({ language_arr: "NA" });
        }
      }
    }
  };
  selectlangugae = (item, index) => {
    let data1 = this.state.language_arr;
    let data2 = this.state.language_arr1;
    consolepro.consolelog({ data1, item });
    let count = 0;
    // for (let i = 0; i < data2.length; i++) {
    //   data2[i].status=false
    // }
    for (let i = 0; i < data1.length; i++) {
      if (item.language_id == data1[i].language_id) {
        data1[i].status = !data1[i].status;
      }
      if (data1[i].status == true) {
        count = 1;
      }
    }
    if (count == 1) {
      this.setState({ btn_status: false });
    } else {
      this.setState({ btn_status: true });
    }
  };

  continuelanguage = async () => {
    // this.setState({subcategory_arr:this.state.subcategory_arr1})
    var send_data_name = [];
    var send_data_name_1 = [];
    var send_language_ids = [];
    let data1 = this.state.language_arr;
    for (let i = 0; i < data1.length; i++) {
      if (data1[i].status == true) {
        send_data_name.push(data1[i].language);
        send_language_ids.push(data1[i].language_id);
      }
    }

    consolepro.consolelog("send_subcategory_ids", send_language_ids.join(","));
    consolepro.consolelog("send_data_name_1", send_data_name.join(","));
    this.setState({
      language_id: send_language_ids.join(","),
    });
    this.setState({
      language: send_data_name.join(","),
    });

    if (send_language_ids == "") {
      msgProvider.toast(msgText.emptylanguage[config.language], "center");
      return false;
    }
    this.setState({ modalLanguage: false });
  };
  checkAddedlanguage = () => {
    consolepro.consolelog("i am in cusines  check");
    let { language_id, language_arr } = this.state;
    language_id = language_id.split(",");
    consolepro.consolelog({ language_id, language_arr });
    if (language_arr != "NA") {
      var lan_ids_len = language_id.length;
      consolepro.consolelog("lan_ids_len", lan_ids_len);
      var language_arr_len = language_arr.length;

      consolepro.consolelog({ lan_ids_len, language_arr_len });
      for (var i = 0; i < language_arr.length; i++) {
        language_arr[i].status = false;
      }

      for (var i = 0; i < language_arr_len; i++) {
        for (var j = 0; j <= language_id.length; j++) {
          if (language_arr[i].language_id == language_id[j]) {
            consolepro.consolelog("language_arr[i]----", language_arr[i]);
            consolepro.consolelog("language_id[j]----", language_id[j]);
            language_arr[i].status = true;
          }
        }
      }

      // return false
      consolepro.consolelog({ language_arr });
      this.setState({ language_arr: language_arr });
    }
  };
  continue = async () => {
    consolepro.consolelog("I am in continue function");
    let {
      location,
      latitude,
      longitude,
      language,
      name,
      nationality,
      imagefile,
      email,
      mobile,
      nationality_id,
      language_id,
      experience,
      costfee,
      about,
    } = this.state;
    consolepro.consolelog({
      location,
      latitude,
      longitude,
      language,
      name,
      nationality,
      imagefile,
      email,
      mobile,
      nationality_id,
      language_id,
      experience,
      costfee,
      about,
    });
    if (imagefile == "NA") {
      msgProvider.toast(msgText.emptyprofileimage[config.language], "center");
      return false;
    }
    if (name.trim().length == "") {
      msgProvider.toast(msgText.emptyName[config.language], "center");
      return false;
    }
    if (email.trim().length <= 0) {
      msgProvider.toast(msgText.emptyEmail[config.language], "center");
      return false;
    }
    var emailvalidation = config.emailvalidation;
    if (emailvalidation.test(email.trim()) !== true) {
      msgProvider.toast(msgText.validEmail[config.language], "center");
      return false;
    }
    if (mobile.trim().length <= 0) {
      msgProvider.toast(msgText.emptyMobile[config.language], "center");
      return false;
    }
    if (mobile.length < 7) {
      msgProvider.toast(msgText.mobileMinLength[config.language], "center");
      return false;
    }
    var mobilevalidation = config.mobilevalidation;
    if (mobilevalidation.test(mobile) !== true) {
      msgProvider.toast(msgText.validMobile[config.language], "center");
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
    if (language == "") {
      msgProvider.toast(msgText.emptylanguage[config.language], "center");
      return false;
    }

    if (experience.trim() == "") {
      msgProvider.toast(msgText.emptyexperience[config.language], "center");
      return false;
    }
    var amountvalidation = config.amountvalidation;
    if (amountvalidation.test(experience.trim()) !== true) {
      msgProvider.toast(msgText.validnumber[config.language], "center");
      return false;
    }
    if (costfee.trim() == "") {
      msgProvider.toast(msgText.emptycostfee[config.language], "center");
      return false;
    }
    var amountvalidation = config.amountvalidation;
    if (amountvalidation.test(costfee.trim()) !== true) {
      msgProvider.toast(msgText.validcostFee[config.language], "center");
      return false;
    }
    if (about.trim() == "") {
      msgProvider.toast(msgText.emptyAbout[config.language], "center");
      return false;
    }

    let user_id = await localStorage.getItemString("user_id");
    let url = config.baseURL + "recruiter_signup_step.php";
    var data = new FormData();
    data.append("user_id", user_id);
    data.append("email", email.trim());
    data.append("name", name.trim());
    data.append("mobile", mobile.trim());
    data.append("nationality_id", nationality_id);
    data.append("language_id", language_id);
    data.append("address", location);
    data.append("latitude", latitude);
    data.append("longitude", longitude);
    data.append("year_of_experiance", experience);
    data.append("about", about.trim());
    data.append("cost_fee", costfee.trim());
    data.append("phone_code", config.country_code);
    data.append("image", {
      uri: imagefile,
      type: "image/jpg", // or photo.type
      name: "image.jpg",
    });

    consolepro.consolelog("data", data);
    consolepro.consolelog("url", url);
    //return false
    apifuntion
      .postApi(url, data)
      .then((obj) => {
        consolepro.consolelog("user_arr", obj);
        if (obj.success == "true") {
          var user_arr = obj.user_details;
          var user_id = user_arr.user_id;
          var user_id = user_arr.user_id;

          var profile_complete = user_arr.profile_complete;
          localStorage.setItemObject("user_arr", user_arr);
          global.user_address2 = "NA";
          global.user_address_lat = "Na";
          global.user_address_long = "NA";
          setTimeout(() => {
            // this.props.navigation.navigate('R_Home')
            this.props.navigation.navigate("SignupStep6BuySubscription", {
              pagenev: 0,
            });
          }, 300);
        } else {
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

        <KeyboardAwareScrollView
          contentContainerStyle={{
            flexGrow: 1,
            backgroundColor: Colors.whiteColor,
            paddingBottom: (mobileH * 5) / 100,
          }}
          showsVerticalScrollIndicator={false}
        >
          <ImageBackground
            source={localimag.StepHeaderImage}
            resizeMode="cover"
            style={styles.HeaderImage}
          >
            <View style={styles.RowView}>
              <TouchableOpacity
                onPress={() => this.handleBackPress()}
                style={{ width: (mobileW * 7) / 100 }}
              >
                <Image source={localimag.BackArrow} style={styles.ArrowImage} />
              </TouchableOpacity>
              <View style={{ width: (mobileW * 83) / 100 }}>
                <Text style={styles.Steptxt}>
                  {Lang_chg.PersonalDetailsCost[config.language]}
                </Text>
              </View>
            </View>
            <Text style={styles.Profiletxt}>
              {Lang_chg.CompleteYourProfile[config.language]}
            </Text>
          </ImageBackground>

          <View
            style={{
              alignSelf: "center",
              marginTop: (mobileW * 8) / 100,
            }}
          >
            {/* ----------ImageDetails--------- */}
            <View
              style={{
                flexDirection: "row",
                justifyContent: "space-between",
                width: (mobileW * 90) / 100,
                alignSelf: "center",
                //marginTop: mobileH * 5 / 100
              }}
            >
              <TouchableOpacity
                style={{
                  height: (mobileW * 24) / 100,
                  width: (mobileW * 24) / 100,
                }}
                activeOpacity={1}
                onPress={() => this.setState({ mediamodal: true })}
              >
                <ImageBackground
                  source={
                    this.state.imagefile != "NA"
                      ? { uri: this.state.imagefile }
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
                  justifyContent: "center",
                }}
              >
                <Text
                  style={{
                    color: Colors.lightBlck,
                    fontSize: (mobileW * 3.8) / 100,
                    fontFamily: Font.FontSemiBold,
                  }}
                >
                  {Lang_chg.UploadeYourPhoto[config.language]}
                </Text>
                <Text
                  style={{
                    color: Colors.lightBlck,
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
              {/* ----------full name---------- */}
              <Text style={styles.Labeltxt}>
                {Lang_chg.fullname_txt[config.language]}
              </Text>
              <View style={styles.ViewText}>
                <View style={{ width: "6%" }}>
                  <Image
                    style={styles.image}
                    source={localimag.UserIcon}
                  ></Image>
                </View>
                <TextInput
                  style={[
                    styles.TextInputStyle,
                    {
                      width: (mobileW * 81) / 100,
                      paddingTop:
                        config.device_type == "ios"
                          ? (mobileW * 3) / 100
                          : (mobileW * 2) / 100,
                      paddingBottom:
                        config.device_type == "ios"
                          ? (mobileW * 3.5) / 100
                          : (mobileW * 3) / 100,
                    },
                  ]}
                  ref={(input) => {
                    this.textinput = input;
                  }}
                  onChangeText={(txt) => {
                    this.setState({ name: txt });
                  }}
                  maxLength={100}
                  keyboardType={"default"}
                  returnKeyLabel="done"
                  returnKeyType="done"
                  onSubmitEditing={() => {
                    Keyboard.dismiss();
                  }}
                  placeholderTextColor={Colors.GreyPlaceholder}
                  placeholder={Lang_chg.EnterFullName[config.language]}
                  value={"" + this.state.name + ""}
                />
              </View>
              <View style={styles.BottomLine}></View>

              {/* ----------Email---------- */}
              <Text style={styles.Labeltxt}>
                {Lang_chg.email_txt[config.language]}
              </Text>
              <View style={styles.ViewText}>
                <View style={{ width: "6%" }}>
                  <Image
                    style={styles.image}
                    source={localimag.MailIcon}
                  ></Image>
                </View>
                <TextInput
                  style={[
                    styles.TextInputStyle,
                    {
                      width: (mobileW * 81) / 100,
                      paddingTop:
                        config.device_type == "ios"
                          ? (mobileW * 2.5) / 100
                          : (mobileW * 2) / 100,
                      paddingBottom:
                        config.device_type == "ios"
                          ? (mobileW * 3.5) / 100
                          : (mobileW * 3) / 100,
                    },
                  ]}
                  ref={(input) => {
                    this.textinput = input;
                  }}
                  onChangeText={(txt) => {
                    this.setState({ email: txt });
                  }}
                  maxLength={100}
                  keyboardType={"default"}
                  returnKeyLabel="done"
                  returnKeyType="done"
                  onSubmitEditing={() => {
                    Keyboard.dismiss();
                  }}
                  placeholderTextColor={Colors.GreyPlaceholder}
                  placeholder={Lang_chg.enteremail[config.language]}
                  value={"" + this.state.email + ""}
                />
              </View>
              <View style={styles.BottomLine}></View>

              {/* ----------mobile number---------- */}
              <Text style={styles.Labeltxt}>
                {Lang_chg.mobile_no_txt[config.language]}
              </Text>
              <View style={styles.ViewText}>
                <View style={{ width: "6%" }}>
                  <Image
                    style={[styles.image, { tintColor: Colors.black_color }]}
                    source={localimag.telephone}
                  ></Image>
                </View>
                <TextInput
                  style={[
                    styles.TextInputStyle,
                    {
                      width: (mobileW * 81) / 100,
                      paddingTop:
                        config.device_type == "ios"
                          ? (mobileW * 2.5) / 100
                          : (mobileW * 2) / 100,
                      paddingBottom:
                        config.device_type == "ios"
                          ? (mobileW * 3.5) / 100
                          : (mobileW * 3) / 100,
                    },
                  ]}
                  ref={(input) => {
                    this.textinput = input;
                  }}
                  onChangeText={(txt) => {
                    this.setState({ mobile: txt });
                  }}
                  maxLength={15}
                  keyboardType={"number-pad"}
                  returnKeyLabel="done"
                  returnKeyType="done"
                  onSubmitEditing={() => {
                    Keyboard.dismiss();
                  }}
                  placeholderTextColor={Colors.GreyPlaceholder}
                  placeholder={Lang_chg.enterMobileNumber[config.language]}
                />
              </View>
              <View style={styles.BottomLine}></View>

              {/* ----------Nationality---------- */}
              <Text style={styles.Labeltxt}>
                {Lang_chg.Nationality[config.language]}
              </Text>
              <TouchableOpacity
                onPress={() => {
                  this.checkNationality(),
                    this.setState({ modalNationality: true });
                }}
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
              {/* -----------location-------------- */}
              <Text style={styles.Labeltxt}>
                {Lang_chg.location[config.language]}
              </Text>
              <TouchableOpacity
                onPress={() => {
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
              {/* -----------------Language--------------------
               */}
              <Text style={styles.Labeltxt}>
                {Lang_chg.language[config.language]}
              </Text>
              <TouchableOpacity
                onPress={() => {
                  this.checkAddedlanguage(),
                    this.setState({ modalLanguage: true });
                }}
                style={styles.ViewText}
              >
                <View style={{ width: "6%" }}>
                  <Image
                    style={styles.image}
                    source={localimag.Nationality}
                  ></Image>
                </View>
                {this.state.language != "" ? (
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
                    {this.state.language}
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
                    {Lang_chg.SelectLanguange[config.language]}
                  </Text>
                )}
                <Image
                  style={styles.ArrowStyle}
                  source={localimag.RightArrow}
                ></Image>
              </TouchableOpacity>
              <View style={styles.BottomLine}></View>

              {/* ----------YearOfExperience---------- */}
              <Text style={styles.Labeltxt}>
                {Lang_chg.YearOfExperience[config.language]}
              </Text>
              <View style={styles.ViewText}>
                <View style={{ width: "6%" }}>
                  <Image
                    style={styles.image}
                    source={localimag.Experience}
                  ></Image>
                </View>
                <TextInput
                  style={[
                    styles.TextInputStyle,
                    {
                      width: (mobileW * 81) / 100,
                      paddingTop:
                        config.device_type == "ios"
                          ? (mobileW * 2.5) / 100
                          : (mobileW * 2) / 100,
                      paddingBottom:
                        config.device_type == "ios"
                          ? (mobileW * 3.5) / 100
                          : (mobileW * 3) / 100,
                    },
                  ]}
                  ref={(input) => {
                    this.textinput = input;
                  }}
                  onChangeText={(txt) => {
                    this.setState({ experience: txt });
                  }}
                  maxLength={50}
                  keyboardType={"numeric"}
                  returnKeyLabel="done"
                  returnKeyType="done"
                  onSubmitEditing={() => {
                    Keyboard.dismiss();
                  }}
                  placeholderTextColor={Colors.GreyPlaceholder}
                  placeholder={Lang_chg.EnterYearOfExperience[config.language]}
                />
              </View>
              <View style={styles.BottomLine}></View>
              {/* ----------Cost Fee---------- */}
              <Text style={styles.Labeltxt}>
                {Lang_chg.CostFee[config.language]}
              </Text>
              <View style={styles.ViewText}>
                <View style={{ width: "6%" }}>
                  <Image
                    style={styles.image}
                    source={localimag.dollar_sign}
                  ></Image>
                </View>
                <TextInput
                  style={[
                    styles.TextInputStyle,
                    {
                      width: (mobileW * 81) / 100,
                      paddingTop:
                        config.device_type == "ios"
                          ? (mobileW * 2.5) / 100
                          : (mobileW * 2) / 100,
                      paddingBottom:
                        config.device_type == "ios"
                          ? (mobileW * 3.5) / 100
                          : (mobileW * 3) / 100,
                    },
                  ]}
                  ref={(input) => {
                    this.textinput = input;
                  }}
                  onChangeText={(txt) => {
                    this.setState({ costfee: txt });
                  }}
                  maxLength={10}
                  keyboardType={"numeric"}
                  returnKeyLabel="done"
                  returnKeyType="done"
                  onSubmitEditing={() => {
                    Keyboard.dismiss();
                  }}
                  placeholderTextColor={Colors.GreyPlaceholder}
                  placeholder={Lang_chg.enterCostFee[config.language]}
                />
              </View>
              <View style={styles.BottomLine}></View>

              {/* ----------SoccerPlayerNotes---------- */}
              <Text style={styles.Labeltxt}>
                {Lang_chg.about[config.language]}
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
                    width: "6%",
                    marginTop:
                      config.device_type == "ios"
                        ? (mobileH * 1) / 100
                        : (mobileH * 1) / 100,
                  }}
                >
                  <Image
                    style={{
                      marginLeft: (mobileW * 1.5) / 100,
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
                    marginLeft: (mobileW * 3) / 100,
                    marginTop:
                      config.device_type == "ios" ? (mobileW * 1) / 100 : 0,
                    height: 100,
                    textAlignVertical: "top",
                    color: Colors.black_color,
                  }}
                  multiline={true}
                  maxLength={250}
                  placeholderTextColor={Colors.GreyPlaceholder}
                  placeholder={Lang_chg.enter_about[config.language]}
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
                    this.setState({ about: txt });
                  }}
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
                  this.continue();
                }}
                // onPress={() => { this.props.navigation.navigate('R_Home') }}
              >
                <LinearGradient
                  style={styles.LinearButton}
                  start={{ x: 1, y: 0 }}
                  end={{ x: 1, y: 1 }}
                  colors={[Colors.ButtonGreen, Colors.ButtonYellow]}
                >
                  <Text style={styles.Buttontxt}>
                    {Lang_chg.Continue[config.language]}
                  </Text>
                </LinearGradient>
              </TouchableOpacity>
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
        {/* ------------------language-------------- */}
        <Modal
          animationType="slide"
          transparent={true}
          visible={this.state.modalLanguage}
          onRequestClose={() => {
            this.setState({ modalLanguage: false });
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
                  onPress={() => this.setState({ modalLanguage: false })}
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
                    {Lang_chg.language[config.language]}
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
                {/* <View
                  style={{
                    marginTop: mobileH * 3.5 / 100,
                    // marginBottom: mobileH * 1.2 / 100,
                    width: mobileW * 90 / 100, alignSelf: 'center',
                    flexDirection: 'row',
                    justifyContent: 'center',
                    alignItems: 'center',
                    height: mobileH * 6 / 100,
                    borderRadius: mobileW * 7 / 100,
                    borderColor: Colors.Grey2,
                    borderWidth: mobileW * 0.1 / 100,
                    backgroundColor: Colors.whiteColor
                  }}>
                  <View style={{
                    alignItems: 'center',
                    justifyContent: 'center',
                  }}>
                    <Image resizeMode='contain'
                      style={{
                        paddingLeft: mobileW * 6 / 100,
                        width: mobileW * 5 / 100,
                        height: mobileW * 5 / 100,
                      }}
                      source={localimag.SearchIcon}>
                    </Image>
                  </View>
                  <TextInput
                    keyboardType='default'
                    returnKeyType="done"
                    // onChangeText={(txt) => { this.search(txt, 1) }}
                    maxLength={50}
                    style={{
                      color: Colors.black_color,
                      width: mobileW * 65 / 100,
                      fontSize: mobileW * 3.75 / 100,
                      fontFamily: Font.FontMedium,
                    }}
                    onChangeText={(txt) => this._searchlanguage(txt)}
                    ref={(input) => { this.search_language = input; }}
                    placeholder={Lang_chg.SearchText[config.language]}
                    placeholderTextColor={Colors.placeholder_color}
           
                  >
                  </TextInput>
                  <TouchableOpacity 
                            onPress={()=>{ this.search_language.clear(), this.setState({
                                language_arr: this.state.language_arr1,

                            })}} 
                            style={{  width: '10%', alignItems:'flex-end',justifyContent:'center',paddingRight:mobileW*2/100}}>
                        <Image style={{ width: 15, height: 15, resizeMode: 'contain' }} source={localimag.gray_cancel}>
                        </Image>
                      </TouchableOpacity>
                </View> */}

                <View
                  style={{ width: (mobileW * 90) / 100, alignSelf: "center" }}
                >
                  {this.state.language_arr != "NA" ? (
                    <FlatList
                      data={this.state.language_arr}
                      contentContainerStyle={{
                        marginBottom: (mobileH * 5) / 100,
                      }}
                      renderItem={({ item, index }) => (
                        <View>
                          <TouchableOpacity
                            onPress={() => this.selectlangugae(item, index)}
                            style={styles.ComomFlexDirection}
                          >
                            {/* <Image source={item.image}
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
                                {item.language}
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
                        {Lang_chg.nolangugae}
                      </Text>
                    </View>
                  )}
                </View>
              </KeyboardAwareScrollView>
              <TouchableOpacity
                activeOpacity={0.7}
                onPress={() => this.continuelanguage()}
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
            </SafeAreaView>
          </View>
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
    alignSelf: "center",
    alignItems: "center",
    width: (mobileW * 90) / 100,
    justifyContent: "space-between",
    //marginLeft: mobileW * 4 / 100
  },
  Steptxt: {
    color: Colors.whiteColor,
    fontSize: (mobileW * 5.5) / 100,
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
    fontSize: (mobileW * 2.8) / 100,
    fontFamily: Font.FontMedium,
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
  ViewText: {
    flexDirection: "row",
    width: (mobileW * 90) / 100,
    alignSelf: "center",
    justifyContent: "center",
    alignItems: "center",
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
  image: {
    marginLeft: (-mobileW * 0.5) / 100,
    width: (mobileW * 4) / 100,
    height: (mobileW * 4) / 100,
    resizeMode: "contain",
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
    width: (mobileW * 86) / 100,
  },
});
