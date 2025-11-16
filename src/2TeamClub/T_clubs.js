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
import FooterTeam from "../Provider/FooterTeam";
import LinearGradient from "react-native-linear-gradient";
import HideWithKeyboard from "react-native-hide-with-keyboard";

class T_clubs extends Component {
  _didFocusSubscription;
  _willBlurSubscription;

  constructor(props) {
    super(props);
    this.state = {
      FlatelistData: [
        {
          id: 0,
          Image: localimag.groplogo,
          Name: "Man. city",
          foundedIn: "founded in 1990",
          Email: "Michaelalex@gmail.com",
          Number: "+61 6372873889",
          BorderColor: Colors.CreamClr,
          navigation: "top",
        },
        {
          id: 2,
          Image: localimag.GroupNew,
          Name: "Bayern Munich",
          foundedIn: "founded in 1990",
          Email: "James12@gmail.com",
          Number: "+61 6372873889",
          BorderColor: Colors.Purple,
          navigation: "event",
        },
        {
          id: 3,
          Image: localimag.GroupNew,
          Name: "Bayern Munich",
          foundedIn: "founded in 1990",
          Email: "Michaelalex@gmail.com",
          Number: "+61 6372873889",
          BorderColor: Colors.Blue,
          navigation: "suppliers",
        },
        {
          id: 4,
          Image: localimag.FrameProfile,
          Name: "James William",
          foundedIn: "founded in 1990",
          Email: "James12@gmail.com",
          Number: "+61 6372873889",
          BorderColor: Colors.Blue,
          navigation: "suppliers",
        },
        {
          id: 5,
          Image: localimag.groplogo1,
          Name: "Michael Alexander",
          foundedIn: "founded in 1990",
          Email: "Michaelalex@gmail.com",
          Number: "+61 6372873889",
          BorderColor: Colors.Blue,
          navigation: "suppliers",
        },
        {
          id: 6,
          Image: localimag.GroupNew,
          Name: "James William",
          foundedIn: "founded in 1990",
          Email: "James12@gmail.com",
          Number: "+61 6372873889",
          BorderColor: Colors.Blue,
          navigation: "suppliers",
        },
      ],
      club_arr: "",
      refresh: "",
      search_name: "",
      user_id: "",
      isFilter: false,
      position: "",
      division: "",
      country: "",
      age: "",
      // ------bestProfile------------
      modalBestProfile: false,
      best_position_id: "",
      best_position: "",
      positionArr: "",
      positionArr1: "",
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
      filter: 0,
    };
    this._didFocusSubscription = props.navigation.addListener(
      "focus",
      (payload) =>
        BackHandler.addEventListener("hardwareBackPress", this.handleBackPress)
    );
  }

  async componentDidMount() {
    let result = await localStorage.getItemString("user_id");
    let user_id_get = "";
    if (result != null) {
      user_id_get = result;
      this.setState({ user_id: result });
    }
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
        this.setState({ search_name: "" });
        this.setState({
          filter: 0,
          refresh: true,
          division_id: "",
          best_position_id: "",
          best_position: "",
          nationality_id: "",
          team_id: "",
          age: "",
          position: "",
          nationality: "",
          division: "",
        });
        this.getClubs(1, this.state.filter);
      }
    );
    this.getClubs(0, this.state.filter);
    this.getdivisionArr();
    this.getpositionArr();
    this.getnationalityArr();
  }
  handleBackPress = () => {
    return true;
  };

  getClubs = async (page, filter_status) => {
    let {
      division_id,
      best_position_id,
      nationality_id,
      team_id,
      age,
    } = this.state;
    consolepro.consolelog({
      division_id,
      best_position_id,
      nationality_id,
      team_id,
      age,
    });

    let result = await localStorage.getItemString("user_id");
    let user_id_get = "";
    if (result != null) {
      user_id_get = result;
      this.setState({ user_id: result });
    }
    let url = "";
    if (filter_status == 1) {
      if (nationality_id == "") {
        msgProvider.toast(msgText.emptynationality[config.language], "center");
        return false;
      }
      if (best_position_id == "") {
        msgProvider.toast(
          msgText.emptypositionsingle[config.language],
          "center"
        );
        return false;
      }
      if (division_id == "") {
        msgProvider.toast(msgText.emptydivision[config.language], "center");
        return false;
      }

      if (age.trim() == "") {
        msgProvider.toast(msgText.empty_age[config.language], "center");
        return false;
      }
      var agevalidation = config.amountvalidation;
      if (agevalidation.test(age.trim()) !== true) {
        msgProvider.toast(msgText.validnumber[config.language], "center");
        return false;
      }

      url =
        config.baseURL +
        "get_all_clubs_filter.php?user_id=" +
        user_id_get +
        "&position_id=" +
        this.state.best_position_id +
        "&nationality_id=" +
        this.state.nationality_id +
        "&division_id=" +
        division_id +
        "&age=" +
        age.trim() +
        "&filter=" +
        1;
    } else {
      url =
        config.baseURL +
        "get_all_clubs_filter.php?user_id=" +
        user_id_get +
        "&position_id=" +
        this.state.best_position_id +
        "&nationality_id=" +
        this.state.nationality_id +
        "&division_id=" +
        division_id +
        "&age=" +
        age.trim() +
        "&filter=" +
        0;
      //    url = config.baseURL + "get_all_clubs.php?user_id=" + user_id_get +'&club_name='+this.state.search_name;
    }

    consolepro.consolelog("url", url);
    // return false;
    apifuntion
      .getApi(url, page)
      .then((obj) => {
        consolepro.consolelog(obj);
        if (obj.success == "true") {
          consolepro.consolelog("obj", obj);
          this.setState({ refresh: false });

          var data = obj.club_arr;
          if (data != "NA") {
            this.setState({ club_arr: data, club_arr1: data });
          } else {
            this.setState({ club_arr: "NA", club_arr1: "NA" });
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
          if (data != "NA") {
            this.setState({
              positionArr: obj.position_arr,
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

  selectBestProfile = (id) => {
    consolepro.consolelog("id", id);
    let data = this.state.positionArr;
    let data1 = this.state.positionArr1;

    let best_position_id = "";
    let best_position_name = "";

    for (let i = 0; i < data.length; i++) {
      data[i].status = false;
    }
    for (let i = 0; i < data1.length; i++) {
      data1[i].status = false;
    }
    for (let i = 0; i < data.length; i++) {
      if (id == data[i].position_id) {
        data[i].status = true;
        best_position_id = data[i].position_id;
        best_position_name = data[i].position;
      }
    }

    this.setState({
      positionArr: data,
      positionArr1: data,
      best_position_id: best_position_id,
      best_position: best_position_name,
    });
    this.setState({ modalBestProfile: false });
  };
  //    ----------position end-----------
  getnationalityArr = async () => {
    let url =
      config.baseURL + "get_nationality.php?user_id=" + this.state.user_id;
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
    consolepro.consolelog({ data1, data2 });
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
    setTimeout(() => {
      consolepro.consolelog("nationality_arrrrrr", this.state.nationality_arr);
    }, 500);
    this.setState({ modalNationality: false });
  };
  check_nationality = () => {
    let data = this.state.nationality_arr;
    let data1 = this.state.nationality_arr1;
    let nationality_id = this.state.nationality_id;
    consolepro.consolelog({ data, nationality_id });

    this.setState({ nationality_arr: data1, modalNationality: true });
  };
  _onRefresh = async () => {
    this.setState({
      filter: 0,
      refresh: true,
      division_id: "",
      best_position_id: "",
      best_position: "",
      nationality_id: "",
      team_id: "",
      age: "",
      position: "",
      nationality: "",
      division: "",
    });
    this.setState({ search_name: "" });
    setTimeout(() => {
      this.getClubs(1, 0);
    }, 500);
  };

  // -------------------------division-------------------
  // ------------------------division------------------
  getdivisionArr = async () => {
    let url = config.baseURL + "get_division.php?user_id=" + this.state.user_id;
    consolepro.consolelog("url", url);
    apifuntion
      .getApi(url, 1)
      .then((obj) => {
        consolepro.consolelog(obj);
        if (obj.success == "true") {
          consolepro.consolelog("obj", obj);
          var data = obj.division_arr;
          if (data != "NA") {
            this.setState({
              division_arr: obj.division_arr,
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

  render() {
    return (
      <View style={styles.container}>
        <SafeAreaView style={{ flex: 1 }}>
          <StatusBar
            hidden={false}
            // backgroundColor={Colors.back_color}
            translucent={false}
            barStyle="dark-content"
            networkActivityIndicatorVisible={true}
          />
          <View style={{ width: (mobileW * 100) / 100, alignSelf: "center" }}>
            <Text
              style={{
                fontSize: (mobileW * 4.5) / 100,
                fontFamily: Font.FontBold,
                color: Colors.black_color,
                marginTop: (mobileH * 1.5) / 100,
                textAlign: "center",
              }}
            >
              {Lang_chg.Clubs[config.language]}
            </Text>
            {/* line */}
            <View
              style={{
                width: (mobileW * 100) / 100,
                height: (mobileW * 0.5) / 100,
                backgroundColor: Colors.lightGray,
                marginTop: (mobileW * 4) / 100,
              }}
            ></View>
          </View>
          <View
            style={{
              width: (mobileW * 100) / 100,
              elevation: 3,
              shadowColor: "#000",
              shadowOffset: { width: 0, height: 0 },
              shadowOpacity: 0.1,
              shadowRadius: 5,
              backgroundColor: Colors.whiteColor,
              marginBottom: (mobileH * 1) / 100,
            }}
          >
            <View style={{ width: (mobileW * 90) / 100, alignSelf: "center" }}>
              <TouchableOpacity
                activeOpacity={1}
                onPress={() => this.check_nationality()}
                style={{
                  marginTop: (mobileH * 2) / 100,
                  width: (mobileW * 90) / 100,
                  flexDirection: "row",
                  borderRadius: (mobileW * 1) / 100,
                  borderColor: Colors.Grey2,
                  borderWidth: (mobileW * 0.1) / 100,
                  paddingVertical: (mobileW * 4) / 100,
                  backgroundColor: Colors.whiteColor,
                }}
              >
                <View
                  style={{
                    width: (mobileW * 80) / 100,
                    marginLeft: (mobileW * 2) / 100,
                  }}
                >
                  {this.state.nationality == "" ? (
                    <Text
                      style={{
                        color: Colors.placeholder_color,
                        fontSize: (mobileW * 3.3) / 100,
                        fontFamily: Font.FontBold,
                      }}
                    >
                      {" "}
                      {Lang_chg.select_country_txt[config.language]}
                    </Text>
                  ) : (
                    <Text
                      style={{
                        color: Colors.black_color,
                        fontSize: (mobileW * 3.3) / 100,
                        fontFamily: Font.FontBold,
                      }}
                    >
                      {this.state.nationality}
                    </Text>
                  )}
                </View>
                <View
                  style={{
                    width: (mobileW * 5) / 100,
                    alignItems: "center",
                    justifyContent: "center",
                  }}
                >
                  <Image
                    resizeMode="contain"
                    style={{
                      paddingHorizontal: (mobileW * 2) / 100,
                      width: (mobileW * 3) / 100,
                      height: (mobileW * 3) / 100,
                    }}
                    source={localimag.RightArrow}
                  ></Image>
                </View>
              </TouchableOpacity>
              <TouchableOpacity
                activeOpacity={1}
                onPress={() => {
                  this.setState({
                    positionArr: this.state.positionArr1,
                    modalBestProfile: true,
                  });
                }}
                style={{
                  marginTop: (mobileH * 2) / 100,
                  width: (mobileW * 90) / 100,
                  flexDirection: "row",
                  borderRadius: (mobileW * 1) / 100,
                  borderColor: Colors.Grey2,
                  borderWidth: (mobileW * 0.1) / 100,
                  paddingVertical: (mobileW * 4) / 100,
                  backgroundColor: Colors.whiteColor,
                }}
              >
                <View
                  style={{
                    width: (mobileW * 80) / 100,
                    marginLeft: (mobileW * 2) / 100,
                  }}
                >
                  {this.state.best_position == "" ? (
                    <Text
                      style={{
                        color: Colors.placeholder_color,
                        fontSize: (mobileW * 3.3) / 100,
                        fontFamily: Font.FontBold,
                      }}
                    >
                      {" "}
                      {Lang_chg.SelectPosition[config.language]}
                    </Text>
                  ) : (
                    <Text
                      style={{
                        color: Colors.black_color,
                        fontSize: (mobileW * 3.3) / 100,
                        fontFamily: Font.FontBold,
                      }}
                    >
                      {" "}
                      {this.state.best_position}
                    </Text>
                  )}
                </View>
                <View
                  style={{
                    width: (mobileW * 5) / 100,
                    alignItems: "center",
                    justifyContent: "center",
                  }}
                >
                  <Image
                    resizeMode="contain"
                    style={{
                      paddingHorizontal: (mobileW * 2) / 100,
                      width: (mobileW * 3) / 100,
                      height: (mobileW * 3) / 100,
                    }}
                    source={localimag.RightArrow}
                  ></Image>
                </View>
              </TouchableOpacity>
              <View
                style={{
                  flexDirection: "row",
                  justifyContent: "space-between",
                  width: (mobileW * 90) / 100,
                  marginTop: (mobileH * 1.5) / 100,
                }}
              >
                <TouchableOpacity
                  onPress={() => this.setState({ modalDivision: true })}
                  style={{
                    width: (mobileW * 43) / 100,
                    flexDirection: "row",
                    borderRadius: (mobileW * 1) / 100,
                    borderColor: Colors.Grey2,
                    borderWidth: (mobileW * 0.1) / 100,
                    backgroundColor: Colors.whiteColor,
                    paddingVertical: (mobileW * 4) / 100,
                  }}
                >
                  <View
                    style={{
                      width: (mobileW * 33) / 100,
                      marginLeft: (mobileW * 2) / 100,
                    }}
                  >
                    {this.state.division != "" ? (
                      <Text
                        style={{
                          color: Colors.black_color,
                          fontSize: (mobileW * 3.3) / 100,
                          fontFamily: Font.FontBold,
                        }}
                      >
                        {" "}
                        {this.state.division}
                      </Text>
                    ) : (
                      <Text
                        style={{
                          color: Colors.placeholder_color,
                          fontSize: (mobileW * 3.3) / 100,
                          fontFamily: Font.FontBold,
                        }}
                      >
                        {" "}
                        {Lang_chg.SelectDivision[config.language]}
                      </Text>
                    )}
                  </View>
                  <View
                    style={{
                      width: (mobileW * 5) / 100,
                      alignItems: "center",
                      justifyContent: "center",
                    }}
                  >
                    <Image
                      resizeMode="contain"
                      style={{
                        paddingHorizontal: (mobileW * 2) / 100,
                        width: (mobileW * 3) / 100,
                        height: (mobileW * 3) / 100,
                      }}
                      source={localimag.RightArrow}
                    ></Image>
                  </View>
                </TouchableOpacity>
                <View
                  style={{
                    width: (mobileW * 43) / 100,
                    flexDirection: "row",
                    borderRadius: (mobileW * 1) / 100,
                    borderColor: Colors.Grey2,
                    borderWidth: (mobileW * 0.1) / 100,
                    backgroundColor: Colors.whiteColor,
                    // paddingVertical: mobileW * 4 / 100
                  }}
                >
                  <View
                    style={{
                      width: (mobileW * 35) / 100,
                      marginLeft: (mobileW * 2) / 100,
                      justifyContent: "center",
                    }}
                  >
                    <TextInput
                      style={{
                        color: Colors.black_color,
                        fontSize: (mobileW * 3.3) / 100,
                        fontFamily: Font.FontBold,
                      }}
                      maxLength={50}
                      keyboardType={"numeric"}
                      returnKeyLabel="done"
                      returnKeyType="done"
                      onSubmitEditing={() => {
                        Keyboard.dismiss();
                      }}
                      placeholderTextColor={Colors.GreyPlaceholder}
                      onChangeText={(val) => this.setState({ age: val })}
                      value={this.state.age}
                      placeholder={Lang_chg.enterAge[config.language]}
                    />
                  </View>
                </View>
              </View>

              {/* ==============================for button search============== */}
              <TouchableOpacity
                onPress={() => this.getClubs(1, 1)}
                activeOpacity={0.7}
                style={{ width: (mobileW * 90) / 100 }}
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
                    {Lang_chg.SearchText[config.language]}
                  </Text>
                </LinearGradient>
              </TouchableOpacity>
            </View>
          </View>
          {/*            
                <View   style={{marginTop: mobileH * 3.5 / 100,
                                marginBottom:mobileW*2/100,
                                width: mobileW * 90 / 100, 
                                alignSelf: 'center',
                                flexDirection: 'row',
                                justifyContent: 'center',
                                alignItems: 'center',
                               // height: mobileH * 6 / 100,
                                //paddingVertical:mobileW*0./100,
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
                                        style={{paddingHorizontal: mobileW * 2 / 100,
                                                width: mobileW * 5/ 100,
                                                height: mobileW * 5 / 100,
                                               }}
                                        source={localimag.SearchIcon}>
                                    </Image>
                                </View>
                                <TextInput
                                    keyboardType='default'
                                    returnKeyType="done"
                                   
                                    maxLength={50}
                                    style={{color: Colors.black_color,
                                            width: mobileW * 70 / 100,
                                            fontSize: mobileW * 3.4 / 100,
                                            fontFamily: Font.FontBold,
                                            paddingVertical:mobileW*3/100,
                                        }}
                                    placeholder={Lang_chg.searchClubs[config.language]}
                                    placeholderTextColor={Colors.placeholder_color}
                                    value={"" + this.state.search_name + ""}
                                    onChangeText={(txt) => { this.setState({search_name:txt}) }}
                                    onSubmitEditing={() => { Keyboard.dismiss(),this.getClubs(1) }}     
                                >
                                </TextInput>
                                <TouchableOpacity 
                            onPress={()=>{ this.state.search_name !=''&& (this.setState({search_name:''}) ,this.getClubs(1)) }} 
                            style={{  width: '10%', alignItems:'flex-end',justifyContent:'center',paddingRight:mobileW*2/100}}>
                        <Image style={{ width: 15, height: 15, resizeMode: 'contain' }} source={localimag.gray_cancel}>
                        </Image>
                      </TouchableOpacity>
                </View> */}
          <View style={{ width: (mobileW * 90) / 100, alignSelf: "center" }}>
            <ScrollView
              style={{ backgroundColor: "#fff" }}
              contentContainerStyle={{
                flexGrow: 1,
                paddingBottom: (mobileH * 50) / 100,
              }}
              keyboardDismissMode="interactive"
              keyboardShouldPersistTaps="always"
              showsVerticalScrollIndicator={false}
            >
              {/* -----------------clubs--------------------- */}

              <View
                style={{
                  width: (mobileW * 90) / 100,
                  alignSelf: "center",
                  marginTop: (mobileW * 2) / 100,
                }}
              >
                {this.state.club_arr != "NA" ? (
                  <FlatList
                    data={this.state.club_arr}
                    numColumns={2}
                    showsHorizontalScrollIndicator={false}
                    contentContainerStyle={{
                      paddingBottom: (mobileH * 5) / 100,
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
                            this.props.navigation.navigate("T_ClubDetails", {
                              club_id: item.club_id,
                            })
                          }
                          // onPress={()=>this.props.navigation.navigate('ClubDetail',{'club_id':item.club_id })}

                          style={styles.RecruiterView}
                        >
                          <View style={styles.RecruiterView1}>
                            <Image
                              source={{ uri: config.img_url + item.image }}
                              style={{
                                height: (mobileW * 17) / 100,
                                width: (mobileW * 17) / 100,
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
                                fontFamily: Font.FontSemiBold,
                                color: Colors.theme_color,
                              }}
                            >
                              {Lang_chg.foundedin} {item.founded_years}
                            </Text>
                            <View
                              style={{
                                flexDirection: "row",
                                width: (mobileW * 8) / 100,
                                justifyContent: "space-between",
                              }}
                            >
                              <View
                                style={{
                                  borderRadius: 50,
                                  borderWidth: (mobileW * 1.5) / 100,
                                  borderColor: item.club_color[0],
                                  height: (mobileW * 3) / 100,
                                  marginRight: (mobileW * 1) / 100,
                                  width: (mobileW * 3) / 100,
                                  backgroundColor: item.club_color[0],
                                }}
                              ></View>
                              {item.club_color.length > 1 && (
                                <View
                                  style={{
                                    borderRadius: 50,
                                    borderWidth: (mobileW * 1.5) / 100,
                                    borderColor: item.club_color[1],
                                    height: (mobileW * 3) / 100,
                                    width: (mobileW * 3) / 100,
                                    backgroundColor: item.club_color[1],
                                  }}
                                ></View>
                              )}
                            </View>
                          </View>
                        </TouchableOpacity>
                      </View>
                    )}
                  />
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
                      {Lang_chg.empthyclub[config.language]}
                    </Text>
                  </View>
                )}
              </View>
            </ScrollView>
          </View>
        </SafeAreaView>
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
                refreshControl={
                  <RefreshControl
                    refreshing={this.state.refresh}
                    onRefresh={this._onRefresh}
                    tintColor={Colors.theme_color}
                    colors={[Colors.theme_color]}
                  />
                }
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
                              width: (mobileW * 80) / 100,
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
            </View>
          </SafeAreaView>
        </Modal>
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
                      renderItem={({ item, index }) => {
                        consolepro.consolelog("item", item);
                        return (
                          <View>
                            <TouchableOpacity
                              onPress={() =>
                                this.selectNationality(item, index)
                              }
                              style={{
                                width: (mobileW * 90) / 100,
                                alignSelf: "center",
                                flexDirection: "row",
                                alignItems: "center",
                                paddingVertical: (mobileH * 0.8) / 100,
                                marginTop: (mobileH * 2.5) / 100,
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
                              <View
                                style={[
                                  {
                                    flexDirection: "row",
                                    justifyContent: "space-between",
                                    alignSelf: "center",
                                    alignItems: "center",
                                    width: (mobileW * 84) / 100,
                                  },
                                ]}
                              >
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
                        );
                      }}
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
        {/* ============================Footer ====================== */}
        <HideWithKeyboard>
          <FooterTeam
            activepage="T_clubs"
            usertype={1}
            footerpage={[
              {
                fname: "Home",
                name: "TeamHome",
                image: localimag.homeinactive_icon,
                activeimage: localimag.homeactive_icon,
              },
              {
                fname: "Players",
                name: "T_Players",
                image: localimag.profileinactive_icon,
                activeimage: localimag.profileactive_icon,
              },
              {
                fname: "Recruiters",
                name: "TeamRecruiters",
                image: localimag.Recruitersinactive_icon,
                activeimage: localimag.Recruitersactive_icon,
              },
              {
                fname: "Clubs",
                name: "T_clubs",
                image: localimag.clubinactive_icon,
                activeimage: localimag.clubactive_icon,
              },
              {
                fname: "Proposal",
                name: "T_proposals",
                image: localimag.proposalinactive_icon,
                activeimage: localimag.propasolactive_icon,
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
        </HideWithKeyboard>
      </View>
    );
  }
}
export default T_clubs;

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
    fontSize: (mobileW * 4.2) / 100,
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
    // backgroundColor: 'red'
  },
  justifyContentStyle: {
    flexDirection: "row",
    justifyContent: "space-between",
    alignSelf: "center",
    alignItems: "center",
    width: (mobileW * 90) / 100,
  },

  ViewAlltxt: {
    fontSize: (mobileW * 3.2) / 100,
    fontFamily: Font.FontMedium,
    color: Colors.black_color,
  },
  RecruiterView: {
    elevation: 3,
    shadowColor: "#000",
    shadowOffset: { width: 0, height: 0 },
    shadowOpacity: 0.1,
    shadowRadius: 5,
    backgroundColor: Colors.whiteColor,
    width: (mobileW * 41) / 100,
    borderRadius: (mobileW * 2) / 100,
    alignItems: "center",
    alignSelf: "center",
    paddingVertical: (mobileH * 4) / 100,
    //marginRight: mobileW * 2 / 100,
    marginBottom: (mobileW * 2) / 100,
  },
  RecruiterView1: {
    width: (mobileW * 36) / 100,
    alignItems: "center",
  },
  Nametxt: {
    fontSize: (mobileW * 3.3) / 100,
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
    fontSize: (mobileW * 2) / 100,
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
});
