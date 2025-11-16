import React, { Component } from "react";
import {
  Text,
  Linking,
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
import Share from "react-native-share";
import { firebaseprovider } from "../Provider/utilslib/Utils";

class R_Profile extends Component {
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
      nationality_name: "",
      nationality_flag: "",
      type: "",
      rateappurl: "",
      sharemsg: "",
      phone_code: "",
    };
    this._didFocusSubscription = props.navigation.addListener(
      "focus",
      (payload) =>
        BackHandler.addEventListener("hardwareBackPress", this.handleBackPress)
    );
  }

  componentDidMount() {
    firebaseprovider.firebaseUserGetInboxCount();
    consolepro.consolelog("iam create password");
    this._willBlurSubscription = this.props.navigation.addListener(
      "blur",
      (payload) =>
        BackHandler.removeEventListener(
          "hardwareBackPress",
          this.handleBackPress
        )
    );
    this.getProfileDetails();
    this.getContent();
    this.focusListener = this.props.navigation.addListener(
      "focus",
      async () => {
        consolepro.consolelog("I am in focus");
        this.getProfileDetails();
      }
    );
  }
  getContent = async () => {
    let url =
      config.baseURL + "get_all_content.php?user_id=0" + "&user_type=" + 3;
    consolepro.consolelog("url", url);
    apifuntion
      .getApi(url, 1)
      .then((obj) => {
        consolepro.consolelog(obj);
        if (obj.success == "true") {
          consolepro.consolelog("content_obj", obj);
          var data = obj.content_arr;
          if (data != "NA") {
            content_arr = obj.content_arr;
            consolepro.consolelog("global content arr", content_arr);

            var rateappurl = "";

            if (config.device_type == "ios") {
              rateappurl = obj.content_arr[5].content[0];
            }
            if (config.device_type == "android") {
              rateappurl = obj.content_arr[4].content[0];
            }
            consolepro.consolelog("sharemsg", obj.content_arr[5].content[0]);
            this.setState({ sharemsg: obj.content_arr[6].content[0] });
            consolepro.consolelog("rateapp", rateappurl);
            this.setState({ rateappurl: rateappurl });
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

  handleBackPress = () => {
    return true;
  };
  getProfileDetails = async () => {
    let user_details = await localStorage.getItemObject("user_arr");
    consolepro.consolelog("user_details user_details", user_details);
    consolepro.consolelog("langugae_arr_name", user_details.language_id);
    consolepro.consolelog(
      "langugae_arr_name",
      user_details.language_id.join(",")
    );

    this.setState({
      nationality_name: user_details.nationality_name,
      nationality_flag: user_details.nationality_image,
      email: user_details.email,
      experience: user_details.year_of_experiance,
      mobile: user_details.mobile,
      phone_code: user_details.phone_code,
      about: user_details.about,
      name: user_details.name,
      type: user_details.user_type,
      langugae_arr_name: user_details.language_id.join(","),
    });
    if (
      user_details.image != null ||
      user_details.image != "NA" ||
      user_details.image != ""
    ) {
      this.setState({ user_image: user_details.image });
    }
  };

  //--------rate us ------------------==
  rate_app = () => {
    consolepro.consolelog("I am in rate app ");
    consolepro.consolelog("this.state.rateappurl)", this.state.rateappurl);

    Linking.openURL(this.state.rateappurl).catch((err) =>
      alert("Please check for the Google Play Store")
    );
  };

  //------------------function for share app message-------------------
  shareappbtn = () => {
    console.log(this.state.sharemsg);

    let shareOptions = {
      message: this.state.sharemsg,
      failOnCancel: false,
    };
    Share.open(shareOptions);
  };
  //--------for logout ---------//
  logoutbtn = () => {
    Alert.alert(
      Lang_chg.Logout_txt[config.language],
      Lang_chg.are_you_logout[config.language],
      [
        {
          text: Lang_chg.no_txt[config.language],
          onPress: () => {
            consolepro.consolelog("nothing");
          },
        },
        {
          text: Lang_chg.yes_txt[config.language],
          onPress: () => config.AppLogout(this.props.navigation),
        },
      ],
      { cancelable: false }
    );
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
              width: (mobileW * 100) / 100,
              alignSelf: "center",
              backgroundColor: "#F9FBF5",
            }}
          >
            <Text
              style={{
                fontSize: (mobileW * 4.5) / 100,
                fontFamily: Font.FontBold,
                color: Colors.black_color,
                marginTop: (mobileH * 2) / 100,
                marginBottom: (mobileH * 2) / 100,
                textAlign: "center",
              }}
            >
              {Lang_chg.profile[config.language]}
            </Text>
          </View>
          {/* Header end*/}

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
                style={{
                  width: (mobileW * 90) / 100,
                  flexDirection: "row",
                  marginBottom: (mobileW * 1) / 100,
                  alignSelf: "center",
                  marginTop: (mobileW * 6) / 100,
                }}
              >
                <View
                  style={{ width: (mobileW * 15) / 100, alignSelf: "center" }}
                >
                  <Image
                    source={
                      this.state.user_image != "NA"
                        ? { uri: config.img_url + this.state.user_image }
                        : localimag.userplaceholder
                    }
                    style={{
                      height: (mobileW * 12) / 100,
                      width: (mobileW * 12) / 100,
                      borderRadius: (mobileW * 6) / 100,
                    }}
                  />
                </View>
                <View
                  style={{ width: (mobileW * 55) / 100, alignSelf: "center" }}
                >
                  <Text
                    style={{
                      fontSize: (mobileW * 3.8) / 100,
                      fontFamily: Font.FontSemiBold,
                      color: Colors.black_color,
                      //marginTop: mobileH * 0.5 / 100
                    }}
                  >
                    {this.state.name}
                  </Text>
                  <View
                    style={{
                      width: (mobileW * 55) / 100,
                      flexDirection: "row",
                      marginTop: (mobileW * 1) / 100,
                    }}
                  >
                    <View style={{ width: (mobileW * 5) / 100 }}>
                      <Image
                        source={{
                          uri: config.img_url + this.state.nationality_flag,
                        }}
                        style={{
                          height: (mobileW * 4) / 100,
                          width: (mobileW * 4) / 100,
                          marginTop: (mobileW * 0.5) / 100,
                        }}
                      ></Image>
                    </View>
                    <View style={{ width: (mobileW * 15) / 100 }}>
                      <Text
                        style={{
                          fontSize: (mobileW * 3.2) / 100,
                          fontFamily: Font.FontSemiBold,
                          color: Colors.black_color,
                        }}
                      >
                        {this.state.nationality_name}
                      </Text>
                    </View>
                  </View>
                </View>
              </View>
              {/* email field */}
              <View
                style={{
                  width: (mobileW * 90) / 100,
                  alignSelf: "center",
                  flexDirection: "row",
                  marginTop: (mobileW * 3) / 100,
                }}
              >
                <View
                  style={{
                    width: (mobileW * 6) / 100,
                    justifyContent: "center",
                  }}
                >
                  <Image
                    source={localimag.MailIcon}
                    style={{
                      height: (mobileW * 3.5) / 100,
                      width: (mobileW * 3.5) / 100,
                    }}
                  ></Image>
                </View>
                <View style={{ width: (mobileW * 80) / 100 }}>
                  <Text
                    style={{
                      fontSize: (mobileW * 3.3) / 100,
                      fontFamily: Font.FontMedium,
                      color: Colors.lightBlck,
                    }}
                  >
                    {this.state.email}
                  </Text>
                </View>
              </View>
              {/* mobile field */}
              <View
                style={{
                  width: (mobileW * 90) / 100,
                  alignSelf: "center",
                  flexDirection: "row",
                  marginTop: (mobileW * 3) / 100,
                }}
              >
                <View
                  style={{
                    width: (mobileW * 6) / 100,
                    justifyContent: "center",
                  }}
                >
                  <Image
                    source={localimag.telephone}
                    style={{
                      height: (mobileW * 4) / 100,
                      width: (mobileW * 4) / 100,
                      tintColor: Colors.black_color,
                    }}
                  ></Image>
                </View>
                <View style={{ width: (mobileW * 60) / 100 }}>
                  <Text
                    style={{
                      fontSize: (mobileW * 3.3) / 100,
                      fontFamily: Font.FontMedium,
                      color: Colors.lightBlck,
                    }}
                  >
                    +{this.state.phone_code} {this.state.mobile}
                  </Text>
                </View>
              </View>
              {/* Experience */}
              <View
                style={{
                  width: (mobileW * 90) / 100,
                  alignSelf: "center",
                  flexDirection: "row",
                  marginTop: (mobileW * 3) / 100,
                }}
              >
                <View
                  style={{
                    width: (mobileW * 6) / 100,
                    justifyContent: "center",
                  }}
                >
                  <Image
                    source={localimag.Experience}
                    style={{
                      height: (mobileW * 4) / 100,
                      width: (mobileW * 4) / 100,
                    }}
                  ></Image>
                </View>
                <View style={{ width: (mobileW * 60) / 100 }}>
                  <Text
                    style={{
                      fontSize: (mobileW * 3.3) / 100,
                      fontFamily: Font.FontMedium,
                      color: Colors.lightBlck,
                    }}
                  >
                    {this.state.experience} Years Experienced
                  </Text>
                </View>
              </View>
              {/* ------------language----------------- */}
              <View
                style={{
                  width: (mobileW * 90) / 100,
                  alignSelf: "center",
                  flexDirection: "row",
                  marginTop: (mobileW * 3) / 100,
                }}
              >
                <View
                  style={{
                    width: (mobileW * 6) / 100,
                    justifyContent: "center",
                  }}
                >
                  <Image
                    source={localimag.Nationality}
                    style={{
                      height: (mobileW * 4) / 100,
                      width: (mobileW * 4) / 100,
                    }}
                  ></Image>
                </View>
                <View style={{ width: (mobileW * 60) / 100 }}>
                  <Text
                    style={{
                      fontSize: (mobileW * 3.3) / 100,
                      fontFamily: Font.FontMedium,
                      color: Colors.lightBlck,
                    }}
                  >
                    {this.state.langugae_arr_name}
                  </Text>
                </View>
              </View>
              {/* detail */}
              <View
                style={{
                  width: (mobileW * 90) / 100,
                  alignSelf: "center",
                  marginTop: (mobileW * 2) / 100,
                }}
              >
                <Text
                  style={{
                    fontSize: (mobileW * 3.3) / 100,
                    fontFamily: Font.FontMedium,
                    color: Colors.lightBlck,
                  }}
                >
                  {this.state.about}
                </Text>
              </View>
              {/* thick line */}
              <View
                style={{
                  width: (mobileW * 100) / 100,
                  height: (mobileW * 1) / 100,
                  backgroundColor: "#F0F0F0",
                  marginTop: (mobileW * 4) / 100,
                  marginBottom: (mobileW * 4) / 100,
                }}
              ></View>
              <View
                style={{ width: (mobileW * 90) / 100, alignSelf: "center" }}
              >
                {/* subscription history */}
                <TouchableOpacity
                  onPress={() =>
                    this.props.navigation.navigate("SubscriptionHistory")
                  }
                  style={{
                    width: (mobileW * 90) / 100,
                    alignSelf: "center",
                    paddingVertical: (mobileW * 2) / 100,
                    flexDirection: "row",
                    //marginTop:mobileW*2/100,
                  }}
                >
                  <View
                    style={{
                      width: (mobileW * 58) / 100,
                      //alignSelf:'center',
                      paddingTop: (mobileW * 2) / 100,
                      paddingBottom: (mobileW * 2) / 100,
                    }}
                  >
                    <Text style={styles.text}>
                      {Lang_chg.SubscriptionHistory[config.language]}
                    </Text>
                  </View>
                  <View
                    style={{
                      width: (mobileW * 30) / 100,
                      paddingTop: (mobileW * 2) / 100,
                      paddingBottom: (mobileW * 2) / 100,
                      flexDirection: "row",
                      justifyContent: "flex-end",
                    }}
                  >
                    <Image
                      style={styles.image}
                      source={localimag.leftArrow}
                    ></Image>
                  </View>
                </TouchableOpacity>
                {/* line */}
                <View style={styles.line}></View>
                {/* Edit profile */}
                <TouchableOpacity
                  onPress={() =>
                    this.props.navigation.navigate("R_Edit_Profile")
                  }
                  style={{
                    width: (mobileW * 90) / 100,
                    alignSelf: "center",
                    paddingVertical: (mobileW * 2) / 100,
                    flexDirection: "row",
                    //marginTop:mobileW*2/100,
                  }}
                >
                  <View
                    style={{
                      width: (mobileW * 58) / 100,
                      //alignSelf:'center',
                      paddingTop: (mobileW * 2) / 100,
                      paddingBottom: (mobileW * 2) / 100,
                    }}
                  >
                    <Text style={styles.text}>
                      {Lang_chg.edit_profile_txt[config.language]}
                    </Text>
                  </View>
                  <View
                    style={{
                      width: (mobileW * 30) / 100,
                      paddingTop: (mobileW * 2) / 100,
                      paddingBottom: (mobileW * 2) / 100,
                      flexDirection: "row",
                      justifyContent: "flex-end",
                    }}
                  >
                    <Image
                      style={styles.image}
                      source={localimag.leftArrow}
                    ></Image>
                  </View>
                </TouchableOpacity>
                {/* line */}
                <View style={styles.line}></View>
                {/* saved */}
                <TouchableOpacity
                  onPress={() => this.props.navigation.navigate("R_Saved")}
                  style={{
                    width: (mobileW * 90) / 100,
                    alignSelf: "center",
                    paddingVertical: (mobileW * 2) / 100,
                    flexDirection: "row",
                    //marginTop:mobileW*8/100,
                  }}
                >
                  <View
                    style={{
                      width: (mobileW * 58) / 100,
                      //alignSelf:'center',
                      paddingTop: (mobileW * 2) / 100,
                      paddingBottom: (mobileW * 2) / 100,
                    }}
                  >
                    <Text style={styles.text}>
                      {Lang_chg.saved[config.language]}
                    </Text>
                  </View>
                  <View
                    style={{
                      width: (mobileW * 30) / 100,
                      paddingTop: (mobileW * 2) / 100,
                      paddingBottom: (mobileW * 2) / 100,
                      flexDirection: "row",
                      justifyContent: "flex-end",
                    }}
                  >
                    <Image
                      style={styles.image}
                      source={localimag.leftArrow}
                    ></Image>
                  </View>
                </TouchableOpacity>
                {/* line */}
                <View style={styles.line}></View>
                {/* change Password */}
                <TouchableOpacity
                  onPress={() =>
                    this.props.navigation.navigate("Changepassword")
                  }
                  style={{
                    width: (mobileW * 90) / 100,
                    alignSelf: "center",
                    paddingVertical: (mobileW * 2) / 100,
                    flexDirection: "row",
                    //  marginTop:mobileW*2/100,
                  }}
                >
                  <View
                    style={{
                      width: (mobileW * 58) / 100,
                      //alignSelf:'center',
                      paddingTop: (mobileW * 2) / 100,
                      paddingBottom: (mobileW * 2) / 100,
                    }}
                  >
                    <Text style={styles.text}>
                      {Lang_chg.changepassword_txt[config.language]}
                    </Text>
                  </View>
                  <View
                    style={{
                      width: (mobileW * 30) / 100,
                      paddingTop: (mobileW * 2) / 100,
                      paddingBottom: (mobileW * 2) / 100,
                      flexDirection: "row",
                      justifyContent: "flex-end",
                    }}
                  >
                    <Image
                      style={styles.image}
                      source={localimag.leftArrow}
                    ></Image>
                  </View>
                </TouchableOpacity>
                {/* line */}
                <View style={styles.line}></View>
                {/* contact us */}
                <TouchableOpacity
                  onPress={() => this.props.navigation.navigate("Contactus")}
                  style={{
                    width: (mobileW * 90) / 100,
                    alignSelf: "center",
                    paddingVertical: (mobileW * 2) / 100,
                    flexDirection: "row",
                  }}
                >
                  <View
                    style={{
                      width: (mobileW * 58) / 100,
                      //alignSelf:'center',
                      paddingTop: (mobileW * 2) / 100,
                      paddingBottom: (mobileW * 2) / 100,
                    }}
                  >
                    <Text style={styles.text}>
                      {Lang_chg.Contactus[config.language]}
                    </Text>
                  </View>
                  <View
                    style={{
                      width: (mobileW * 30) / 100,
                      paddingTop: (mobileW * 2) / 100,
                      paddingBottom: (mobileW * 2) / 100,
                      flexDirection: "row",
                      justifyContent: "flex-end",
                    }}
                  >
                    <Image
                      style={styles.image}
                      source={localimag.leftArrow}
                    ></Image>
                  </View>
                </TouchableOpacity>
                {/* line */}
                <View style={styles.line}></View>
                {/* about us */}
                <TouchableOpacity
                  onPress={() =>
                    this.props.navigation.navigate("Contentpage", {
                      pagename: Lang_chg.about_us_txt[config.language],
                      contentpage: 0,
                      type: this.state.type,
                    })
                  }
                  style={{
                    width: (mobileW * 90) / 100,
                    alignSelf: "center",
                    paddingVertical: (mobileW * 2) / 100,
                    flexDirection: "row",
                  }}
                >
                  <View
                    style={{
                      width: (mobileW * 58) / 100,
                      //alignSelf:'center',
                      paddingTop: (mobileW * 2) / 100,
                      paddingBottom: (mobileW * 2) / 100,
                    }}
                  >
                    <Text style={styles.text}>
                      {Lang_chg.about_us_txt[config.language]}
                    </Text>
                  </View>
                  <View
                    style={{
                      width: (mobileW * 30) / 100,
                      paddingTop: (mobileW * 2) / 100,
                      paddingBottom: (mobileW * 2) / 100,
                      flexDirection: "row",
                      justifyContent: "flex-end",
                    }}
                  >
                    <Image
                      style={styles.image}
                      source={localimag.leftArrow}
                    ></Image>
                  </View>
                </TouchableOpacity>
                {/* line */}
                <View style={styles.line}></View>
                {/* rate app */}
                <TouchableOpacity
                  onPress={() => this.rate_app()}
                  style={{
                    width: (mobileW * 90) / 100,
                    alignSelf: "center",
                    paddingVertical: (mobileW * 2) / 100,
                    flexDirection: "row",
                  }}
                >
                  <View
                    style={{
                      width: (mobileW * 58) / 100,
                      //alignSelf:'center',
                      paddingTop: (mobileW * 2) / 100,
                      paddingBottom: (mobileW * 2) / 100,
                    }}
                  >
                    <Text style={styles.text}>
                      {Lang_chg.rate_app[config.language]}
                    </Text>
                  </View>
                  <View
                    style={{
                      width: (mobileW * 30) / 100,
                      paddingTop: (mobileW * 2) / 100,
                      paddingBottom: (mobileW * 2) / 100,
                      flexDirection: "row",
                      justifyContent: "flex-end",
                    }}
                  >
                    <Image
                      style={styles.image}
                      source={localimag.leftArrow}
                    ></Image>
                  </View>
                </TouchableOpacity>
                {/* line */}
                <View style={styles.line}></View>
                {/* share app */}
                <TouchableOpacity
                  onPress={() => this.shareappbtn()}
                  style={{
                    width: (mobileW * 90) / 100,
                    alignSelf: "center",
                    paddingVertical: (mobileW * 2) / 100,
                    flexDirection: "row",
                  }}
                >
                  <View
                    style={{
                      width: (mobileW * 58) / 100,
                      //alignSelf:'center',
                      paddingTop: (mobileW * 2) / 100,
                      paddingBottom: (mobileW * 2) / 100,
                    }}
                  >
                    <Text style={styles.text}>
                      {Lang_chg.share_app[config.language]}
                    </Text>
                  </View>
                  <View
                    style={{
                      width: (mobileW * 30) / 100,
                      paddingTop: (mobileW * 2) / 100,
                      paddingBottom: (mobileW * 2) / 100,
                      flexDirection: "row",
                      justifyContent: "flex-end",
                    }}
                  >
                    <Image
                      style={styles.image}
                      source={localimag.leftArrow}
                    ></Image>
                  </View>
                </TouchableOpacity>
                {/* line */}
                <View style={styles.line}></View>
                {/* terms and condition */}
                <TouchableOpacity
                  onPress={() =>
                    this.props.navigation.navigate("Contentpage", {
                      pagename: Lang_chg.terms_txt[config.language],
                      contentpage: 2,
                      type: this.state.type,
                    })
                  }
                  style={{
                    width: (mobileW * 90) / 100,
                    alignSelf: "center",
                    paddingVertical: (mobileW * 2) / 100,
                    flexDirection: "row",
                  }}
                >
                  <View
                    style={{
                      width: (mobileW * 58) / 100,
                      //alignSelf:'center',
                      paddingTop: (mobileW * 2) / 100,
                      paddingBottom: (mobileW * 2) / 100,
                    }}
                  >
                    <Text style={styles.text}>
                      {Lang_chg.terms_and_condition_txt[config.language]}
                    </Text>
                  </View>
                  <View
                    style={{
                      width: (mobileW * 30) / 100,
                      paddingTop: (mobileW * 2) / 100,
                      paddingBottom: (mobileW * 2) / 100,
                      flexDirection: "row",
                      justifyContent: "flex-end",
                    }}
                  >
                    <Image
                      style={styles.image}
                      source={localimag.leftArrow}
                    ></Image>
                  </View>
                </TouchableOpacity>
                {/* line */}
                <View style={styles.line}></View>
                {/* privacy policy */}
                <TouchableOpacity
                  onPress={() =>
                    this.props.navigation.navigate("Contentpage", {
                      pagename: Lang_chg.Privacy_policy_txt[config.language],
                      contentpage: 1,
                      type: this.state.type,
                    })
                  }
                  style={{
                    width: (mobileW * 90) / 100,
                    alignSelf: "center",
                    paddingVertical: (mobileW * 2) / 100,
                    flexDirection: "row",
                  }}
                >
                  <View
                    style={{
                      width: (mobileW * 58) / 100,
                      //alignSelf:'center',
                      paddingTop: (mobileW * 2) / 100,
                      paddingBottom: (mobileW * 2) / 100,
                    }}
                  >
                    <Text style={styles.text}>
                      {Lang_chg.privacy_policy_txt[config.language]}
                    </Text>
                  </View>
                  <View
                    style={{
                      width: (mobileW * 30) / 100,
                      paddingTop: (mobileW * 2) / 100,
                      paddingBottom: (mobileW * 2) / 100,
                      flexDirection: "row",
                      justifyContent: "flex-end",
                    }}
                  >
                    <Image
                      style={styles.image}
                      source={localimag.leftArrow}
                    ></Image>
                  </View>
                </TouchableOpacity>
                {/* line */}
                <View style={styles.line}></View>
                {/* privacy policy */}
                <TouchableOpacity
                  onPress={() =>
                    this.props.navigation.navigate("DeleteAccount", { type: 3 })
                  }
                  style={{
                    width: (mobileW * 90) / 100,
                    alignSelf: "center",
                    paddingVertical: (mobileW * 2) / 100,
                    flexDirection: "row",
                  }}
                >
                  <View
                    style={{
                      width: (mobileW * 58) / 100,
                      //alignSelf:'center',
                      paddingTop: (mobileW * 2) / 100,
                      paddingBottom: (mobileW * 2) / 100,
                    }}
                  >
                    <Text style={styles.text}>
                      {Lang_chg.delete_acc_txt[config.language]}
                    </Text>
                  </View>
                  <View
                    style={{
                      width: (mobileW * 30) / 100,
                      paddingTop: (mobileW * 2) / 100,
                      paddingBottom: (mobileW * 2) / 100,
                      flexDirection: "row",
                      justifyContent: "flex-end",
                    }}
                  >
                    <Image
                      style={styles.image}
                      source={localimag.leftArrow}
                    ></Image>
                  </View>
                </TouchableOpacity>
              </View>
              {/* logout btn start  */}
              <TouchableOpacity
                onPress={() => this.logoutbtn()}
                style={{
                  width: (mobileW * 100) / 100,
                  backgroundColor: Colors.logoutRedColor,
                  marginTop: (mobileH * 1) / 100,
                }}
              >
                <View
                  style={{
                    width: (mobileW * 90) / 100,
                    alignSelf: "center",
                    paddingVertical:
                      Platform.OS == "ios"
                        ? (mobileW * 3.2) / 100
                        : (mobileW * 2) / 100,
                    backgroundColor: Colors.logoutRedColor,
                  }}
                >
                  <Text
                    style={{
                      color: Colors.whiteColor,
                      fontFamily: Font.FontSemiBold,
                      fontSize: (mobileW * 4) / 100,
                      paddingVertical:
                        config.device_type == "android"
                          ? (mobileH * 0.8) / 100
                          : 0,
                      textAlign: "center",
                    }}
                  >
                    {Lang_chg.Logout_txt[config.language]}
                  </Text>
                </View>
              </TouchableOpacity>
              {/* logout btn end*/}
            </View>
          </ScrollView>
        </SafeAreaView>
        {/* ============================Footer ====================== */}
        <FooterRrcruiter
          activepage="R_Profile"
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
export default R_Profile;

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
