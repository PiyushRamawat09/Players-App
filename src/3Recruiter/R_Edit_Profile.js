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
  Modal,
  StatusBar,
  ImageBackground,
  TextInput,
  Keyboard,
  Platform,
  FlatList,
} from "react-native";
import {
  config,
  Cameragallery,
  mediaprovider,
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
import { firebaseprovider } from "../Provider/FirebaseProvider";

export default class R_SignupDetails extends Component {
  _didFocusSubscription;
  _willBlurSubscription;
  constructor(props) {
    super(props);
    this.state = {
      user_image: "NA",
      email: "",
      mobile: "",
      experience: "",
      about: "",

      nationality_id: "",
      nationality_flag: "",
      type: "",
      cost_fee: "",
      mediamodal: false,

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
      btn_status: true,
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

  componentDidMount() {
    this.setState({ language_arr1: this.state.language_arr });
    this.getProfileDetails();
    this.getnationalityArr();
    this.getlanguageArr();
    this.focusListener = this.props.navigation.addListener("focus", () => {
      this.setAddress();
    });
    this._willBlurSubscription = this.props.navigation.addListener(
      "blur",
      (payload) =>
        BackHandler.removeEventListener(
          "hardwareBackPress",
          this.handleBackPress
        )
    );
  }
  handleBackPress = () => {
    global.user_address2 = "NA";
    global.user_address_lat = "Na";
    global.user_address_long = "NA";
    this.props.navigation.goBack();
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
  getProfileDetails = async () => {
    let user_details = await localStorage.getItemObject("user_arr");
    consolepro.consolelog("user_details user_details", user_details);

    this.setState({
      nationality_id: user_details.nationality_id,
      nationality: user_details.nationality_name,
      nationality_flag: user_details.nationality_image,
      email: user_details.email,
      experience: user_details.year_of_experiance,
      mobile: user_details.mobile,
      about: user_details.about,
      name: user_details.name,
      type: user_details.user_type,
      cost_fee: user_details.cost_fee,

      // language_id:user_details.language_id_arr,
      // language:user_details.language_id,
    });
    if (user_details.address != null) {
      this.setState({
        location: user_details.address,
        latitude: user_details.latitude,
        longitude: user_details.longitude,
      });
    }
    let language_name = user_details.language_id;
    let language_names = [];
    let language_id = user_details.language_id_arr;
    let language_ids = [];
    for (let i = 0; i < language_name.length; i++) {
      language_names.push(language_name[i]);
    }
    consolepro.consolelog("language_names", language_names.join(","));
    this.setState({ language: language_names.join(",") });

    for (let i = 0; i < language_id.length; i++) {
      language_ids.push(language_id[i]);
    }
    consolepro.consolelog("language_ids", language_ids.join(","));
    this.setState({ language_id: language_ids.join(",") });

    if (
      user_details.image != null ||
      user_details.image != "NA" ||
      user_details.image != ""
    ) {
      this.setState({ user_image: config.img_url + user_details.image });
    }
    // let data=this.state.language_arr;
    // for(let i=0;i< data.length;i++){
    //   if(data[i].id==this.state.langugae_id){
    //      data[i].status=true
    //   }
    // }
    // this.setState({language_arr:language_arr})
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
      let count = 0;
      for (var i = 0; i < language_arr_len; i++) {
        for (var j = 0; j <= language_id.length; j++) {
          if (language_arr[i].language_id == language_id[j]) {
            consolepro.consolelog("language_arr[i]----", language_arr[i]);
            consolepro.consolelog("language_id[j]----", language_id[j]);
            language_arr[i].status = true;
          }
          if (language_arr[i].status == true) {
            count = 1;
          }
        }
      }
      if (count == 1) {
        this.setState({ btn_status: false });
      } else {
        this.setState({ btn_status: true });
      }

      // return false
      consolepro.consolelog({ language_arr });
      this.setState({ language_arr: language_arr });
    }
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
            for (let i = 0; i < data.length; i++) {
              if (data[i].nationality_id == this.state.nationality_id) {
                data[i].status = true;
              }
            }
            this.setState({ nationality_arr: data, nationality_arr1: data });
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
  _searchlanguage = (textToSearch) => {
    let { nationality_arr } = this.state;
    this.setState({ search_language: textToSearch });
    let data1 = this.state.language_arr1;
    if (data1 != "NA") {
      consolepro.consolelog("data1", data1);
      if (data1 != "NA") {
        var text_data = textToSearch.toString().toLowerCase();
        let newData = data1.filter(function (item) {
          return item.country.toString().toLowerCase().indexOf(text_data) >= 0;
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
  update = async () => {
    consolepro.consolelog("I am in continue function");
    let {
      location,
      latitude,
      longitude,
      language,
      name,
      nationality,
      user_image,
      email,
      mobile,
      nationality_id,
      language_id,
      experience,
      cost_fee,
      about,
    } = this.state;
    consolepro.consolelog({
      location,
      latitude,
      longitude,
      language,
      name,
      nationality,
      user_image,
      email,
      mobile,
      nationality_id,
      language_id,
      experience,
      cost_fee,
      about,
    });
    if (user_image == "NA") {
      msgProvider.toast(msgText.emptyprofileimage[config.language], "center");
      return false;
    }
    if (name.length <= 0) {
      msgProvider.toast(msgText.emptyName[config.language], "center");
      return false;
    }
    if (email.length <= 0) {
      msgProvider.toast(msgText.emptyEmail[config.language], "center");
      return false;
    }
    var emailvalidation = config.emailvalidation;
    if (emailvalidation.test(email) !== true) {
      msgProvider.toast(msgText.validEmail[config.language], "center");
      return false;
    }
    if (mobile.length <= 0) {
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

    if (experience == "") {
      msgProvider.toast(msgText.emptyexperience[config.language], "center");
      return false;
    }
    if (cost_fee == "") {
      msgProvider.toast(msgText.emptycostfee[config.language], "center");
      return false;
    }
    if (about == "") {
      msgProvider.toast(msgText.emptyContactMessage[config.language], "center");
      return false;
    }

    //  return false
    let user_id = await localStorage.getItemString("user_id");
    let url = config.baseURL + "recruiter_edit_profile.php";
    var data = new FormData();
    data.append("user_id", user_id);
    data.append("email", email);
    data.append("name", name);
    data.append("mobile_number", mobile);
    data.append("nationality_id", nationality_id);
    data.append("language_id", language_id);
    data.append("address", location);
    data.append("latitude", latitude);
    data.append("longitude", longitude);
    data.append("year_of_experiance", experience);
    data.append("about", about);
    data.append("cost_fee", cost_fee);
    data.append("phone_code", config.country_code);
    data.append("image", {
      uri: user_image,
      type: "image/jpg", // or photo.type
      name: "image.jpg",
    });

    consolepro.consolelog("data", data);
    consolepro.consolelog("url", url);
    //  return false
    apifuntion
      .postApi(url, data)
      .then((obj) => {
        consolepro.consolelog("user_arr", obj);
        if (obj.success == "true") {
          var user_arr = obj.user_details;
          if (
            obj.user_details != "" &&
            obj.user_details != undefined &&
            obj.user_details != "NA"
          ) {
            localStorage.setItemObject("user_arr", user_arr);
            setTimeout(() => {
              firebaseprovider.firebaseUserCreate();
              firebaseprovider.getMyInboxAllData();
            }, 1500);
          }

          global.user_address2 = "NA";
          global.user_address_lat = "Na";
          global.user_address_long = "NA";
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
  Camerapopen = async () => {
    mediaprovider
      .launchCamera(true)
      .then((res) => {
        console.log("camerares", res);
        this.setState({
          mediamodal: false,
          user_image: res.path,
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
          user_image: res.path,
        });
      })
      .catch((error) => {
        this.setState({ mediamodal: false });
        consolepro.consolelog("error", error);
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

        {/* Header start */}
        <View
          style={{
            width: (mobileW * 90) / 100,
            alignSelf: "center",
            flexDirection: "row",
            marginTop: (mobileW * 2) / 100,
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
              {Lang_chg.edit_profile_txt[config.language]}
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
                    this.state.user_image != "NA"
                      ? { uri: this.state.user_image }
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
                  {Lang_chg.UpdatedPhoto[config.language]}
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
              <Text
                style={[styles.Labeltx, { marginTop: (mobileH * 4) / 100 }]}
              >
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
                      paddingVertical: (mobileW * 2) / 100,
                    },
                  ]}
                  ref={(input) => {
                    this.textinput = input;
                  }}
                  onChangeText={(txt) => {
                    this.setState({ name: txt });
                  }}
                  value={this.state.name}
                  maxLength={50}
                  keyboardType={"default"}
                  returnKeyLabel="done"
                  returnKeyType="done"
                  onSubmitEditing={() => {
                    Keyboard.dismiss();
                  }}
                  placeholderTextColor={Colors.GreyPlaceholder}
                  placeholder={Lang_chg.EnterFullName[config.language]}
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
                      paddingVertical: (mobileW * 2) / 100,
                      color: Colors.GreyPlaceholder,
                    },
                  ]}
                  editable={false}
                  ref={(input) => {
                    this.textinput = input;
                  }}
                  onChangeText={(txt) => {
                    this.setState({ email: txt });
                  }}
                  value={this.state.email}
                  maxLength={100}
                  keyboardType={"email-address"}
                  returnKeyLabel="done"
                  returnKeyType="done"
                  onSubmitEditing={() => {
                    Keyboard.dismiss();
                  }}
                  placeholderTextColor={Colors.GreyPlaceholder}
                  placeholder={Lang_chg.enteremail[config.language]}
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
                      paddingVertical: (mobileW * 2) / 100,
                    },
                  ]}
                  ref={(input) => {
                    this.textinput = input;
                  }}
                  onChangeText={(txt) => {
                    this.setState({ mobile: txt });
                  }}
                  value={"" + this.state.mobile + ""}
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
                onPress={() =>
                  this.setState({
                    nationality_arr: this.state.nationality_arr1,
                    modalNationality: true,
                  })
                }
                style={{
                  flexDirection: "row",
                  width: (mobileW * 90) / 100,
                  alignSelf: "center",
                  justifyContent: "center",
                  alignItems: "center",
                }}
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
                      paddingVertical: (mobileW * 3.3) / 100,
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
                      paddingVertical: (mobileW * 3.3) / 100,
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
              {/* ---------------------location------------------------ */}
              <Text style={styles.Labeltxt}>
                {Lang_chg.location[config.language]}
              </Text>
              <TouchableOpacity
                onPress={() => {
                  this.props.navigation.navigate("Location");
                }}
                style={{
                  flexDirection: "row",
                  width: (mobileW * 90) / 100,
                  alignSelf: "center",
                  justifyContent: "center",
                  alignItems: "center",
                }}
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
                      paddingVertical: (mobileW * 3.3) / 100,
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
                      paddingVertical: (mobileW * 3.3) / 100,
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
              {/* ----------------language----------------- */}
              <Text style={styles.Labeltxt}>
                {Lang_chg.language[config.language]}
              </Text>
              <TouchableOpacity
                onPress={() => {
                  this.checkAddedlanguage(),
                    this.setState({ modalLanguage: true });
                }}
                style={{
                  flexDirection: "row",
                  width: (mobileW * 90) / 100,
                  alignSelf: "center",
                  justifyContent: "center",
                  alignItems: "center",
                }}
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
                      paddingVertical: (mobileW * 3.3) / 100,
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
                      paddingVertical: (mobileW * 3.3) / 100,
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
                      paddingVertical: (mobileW * 2) / 100,
                    },
                  ]}
                  ref={(input) => {
                    this.textinput = input;
                  }}
                  onChangeText={(txt) => {
                    this.setState({ experience: txt });
                  }}
                  value={this.state.experience}
                  maxLength={4}
                  keyboardType={"default"}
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
                      paddingVertical: (mobileW * 2) / 100,
                    },
                  ]}
                  ref={(input) => {
                    this.textinput = input;
                  }}
                  onChangeText={(txt) => {
                    this.setState({ cost_fee: txt });
                  }}
                  value={this.state.cost_fee}
                  maxLength={4}
                  keyboardType={"number-pad"}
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

              {/* ----------About---------- */}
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
                    marginLeft: (mobileW * 2) / 100,
                    marginTop:
                      Platform.OS == "android"
                        ? (mobileH * 1.5) / 100
                        : Font.NoteIosMarginTop,
                  }}
                >
                  <Image
                    style={styles.image}
                    source={localimag.NotePen}
                  ></Image>
                </View>
                <TextInput
                  style={{
                    width: (mobileW * 70) / 100,
                    fontSize: (mobileW * 3.5) / 100,
                    fontFamily: Font.FontMedium,
                    marginLeft: (mobileW * 0.5) / 100,
                    height: 100,
                    textAlignVertical: "top",
                    color: Colors.black_color,
                  }}
                  multiline={true}
                  maxLength={250}
                  placeholderTextColor={Colors.GreyPlaceholder}
                  placeholder={Lang_chg.enter_about[config.language]}
                  value={this.state.about}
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
                  this.update();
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
    paddingTop: config.device_type == "ios" ? (mobileW * 1) / 100 : 0,
    paddingBottom: (mobileW * 2) / 100,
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
    width: (mobileW * 4) / 100,
    height: (mobileW * 4) / 100,
    marginLeft: (-mobileW * 0.5) / 100,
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
