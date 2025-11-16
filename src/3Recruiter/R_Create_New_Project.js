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
  notification,
} from "../Provider/utilslib/Utils";
import { KeyboardAwareScrollView } from "react-native-keyboard-aware-scroll-view";
import LinearGradient from "react-native-linear-gradient";

class R_Create_New_Project extends Component {
  _didFocusSubscription;
  _willBlurSubscription;

  constructor(props) {
    super(props);
    this.state = {
      selectType: false,
      project_name: "",
      best_position_id: "",
      description: "",
      who_are_you: 0, //0-club, 1-player

      // ------bestProfile------------
      modalBestProfile: false,
      best_position_id: "",
      best_position: "",
      positionArr: "",
      positionArr1: "",
      // ------nationality------------
      modalNationality: false,
      search_nationality: "",
      nationality_id: "", // nationality id of player (if we search for club according to clubs player`s nationality (which are open to pofile) clubs will come)
      nationality: "",
      nationality_arr: "",
      nationality_arr1: "",
    };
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
      async () => {}
    );

    this.getpositionArr();
    this.getnationalityArr();
  }
  handleBackPress = () => {
    this.props.navigation.goBack();
    return true;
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
          let best_position_name = "";
          if (data != "NA") {
            for (let i = 0; i < data.length; i++) {
              if (data[i].position_id == this.state.best_position_id) {
                data[i].status = true;
                best_position_name = data[i].position;
              }
            }
            this.setState({
              best_position: best_position_name,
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
          let nationality = "";
          var data = obj.nationality_arr;
          if (data != "NA") {
            for (let i = 0; i < data.length; i++) {
              if (data[i].nationality_id == this.state.nationality_id) {
                data[i].status = true;
                nationality = data[i].nationality_name;
              }
            }
            this.setState({
              nationality: nationality,
              nationality_arr: data,
              nationality_arr1: data,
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
  create_new_project = async () => {
    let {
      project_name,
      best_position_id,
      description,
      nationality_id,
      who_are_you,
    } = this.state;
    consolepro.consolelog({
      project_name,
      best_position_id,
      description,
      nationality_id,
      who_are_you,
    });

    let result = await localStorage.getItemString("user_id");
    let user_id_get = "";
    if (result != null) {
      user_id_get = result;
      this.setState({ user_id: result });
    }
    let url = "";
    if (project_name == "") {
      msgProvider.toast(msgText.empty_project_name[config.language], "center");
      return false;
    }
    if (description == "") {
      msgProvider.toast(msgText.emptyMessage[config.language], "center");
      return false;
    }
    // if (nationality_id == '') {
    //     msgProvider.toast(msgText.emptynationality[config.language], 'center')
    //     return false
    // }
    if (best_position_id == "") {
      msgProvider.toast(msgText.emptypositionsingle[config.language], "center");
      return false;
    }

    this.props.navigation.navigate("R_Search_Candidate", {
      who_you_are: who_are_you,
      nationality_id: nationality_id,
      position_id: best_position_id,
      project_name: project_name,
      project_description: description,
    });

    //   url = config.baseURL + "recruiter_create_new_project.php";

    //   var data = new FormData();
    //   data.append('user_id', user_id_get)
    //   data.append('project_name',project_name )
    //   data.append('project_description', description)
    //   data.append('who_you_are', who_are_you)//0 = club , 1 = player
    //   data.append('nationality_id', nationality_id)
    //   data.append("position", best_position_id)

    //       consolepro.consolelog('url', url)
    //       consolepro.consolelog('data', data)
    //     //   return false;
    //       apifuntion.postApi(url,data).then((obj) => {
    //         consolepro.consolelog(obj)
    //         if (obj.success == 'true') {
    //           consolepro.consolelog('obj', obj);

    //           this.props.navigation.navigate('R_Search_Candidate',{
    //             'who_you_are':who_are_you,'nationality_id':nationality_id,'position_id':best_position_id,
    //             'project_name':project_name,'project_description':description
    //           })

    //         } else {
    //           if (obj.active_status == 0 || obj.account_active_status==0 || obj.active_status == '0') {
    //               config.checkUserDeactivate(this.props.navigation);
    //               return false;
    //           }
    //              setTimeout(() => {
    //               msgProvider.alert(msgTitle.information[config.language], obj.msg[config.language], false);
    //               return false;
    //           }, 300);
    //         }
    //       }).catch((error) => {
    //         consolepro.consolelog("-------- error ------- " + error);
    //         msgProvider.alert(msgTitle.internet[config.language], msgText.networkconnection[config.language], false);
    //       })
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
                {Lang_chg.create_new_project[config.language]}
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
            <View style={{ width: (mobileW * 90) / 100, alignSelf: "center" }}>
              <Text
                style={{
                  fontSize: (mobileW * 3.5) / 100,
                  fontFamily: Font.FontBold,
                  color: "#53A13A",
                  marginTop: (mobileW * 8) / 100,
                }}
              >
                {Lang_chg.project_detail[config.language]}
              </Text>
              {/* ----------project name---------- */}
              <Text style={styles.Labeltxt}>
                {Lang_chg.project_name[config.language]}
              </Text>
              <View style={styles.ViewText}>
                <TextInput
                  style={styles.TextInputStyle}
                  ref={(input) => {
                    this.textinput = input;
                  }}
                  onChangeText={(txt) => {
                    this.setState({ project_name: txt });
                  }}
                  maxLength={100}
                  keyboardType={"default"}
                  returnKeyLabel="done"
                  returnKeyType="done"
                  onSubmitEditing={() => {
                    Keyboard.dismiss();
                  }}
                  placeholderTextColor={Colors.GreyPlaceholder}
                  placeholder={Lang_chg.enter_project_name[config.language]}
                />
              </View>
              {/* ----------project Description---------- */}
              <Text style={styles.Labeltxt}>
                {Lang_chg.project_des[config.language]}
              </Text>
              <View
                style={{
                  width: (mobileW * 90) / 100,
                  borderRadius: 7,
                  flexDirection: "row",
                  marginTop: (mobileH * 0.5) / 100,
                  borderColor: Colors.Grey4,
                  borderWidth: 1,
                  borderRadius: (mobileW * 1) / 100,
                }}
              >
                <TextInput
                  style={{
                    width: (mobileW * 80) / 100,
                    fontSize: (mobileW * 3.5) / 100,
                    fontFamily: Font.FontMedium,
                    marginLeft:
                      config.device_type == "ios"
                        ? (mobileW * 3) / 100
                        : (mobileW * 1.8) / 100,
                    height: (mobileW * 35) / 100,
                    textAlignVertical: "top",
                    color: Colors.black_color,
                  }}
                  multiline={true}
                  maxLength={250}
                  placeholderTextColor={Colors.GreyPlaceholder}
                  placeholder={Lang_chg.enter_project_des[config.language]}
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
                    this.setState({ description: txt });
                  }}
                />
              </View>
              {/* ----------Country---------- */}
              <Text style={styles.Labeltxt}>
                {Lang_chg.Nationality[config.language]}
              </Text>
              <TouchableOpacity
                style={styles.ViewText}
                activeOpacity={1}
                onPress={() => this.check_nationality()}
              >
                {this.state.nationality == "" ? (
                  <Text
                    style={{
                      width: (mobileW * 84) / 100,
                      color: Colors.GreyPlaceholder,
                      paddingLeft: (mobileW * 1) / 100,
                      alignSelf: "center",
                      fontSize: (mobileW * 3.3) / 100,
                      fontFamily: Font.FontMedium,
                      paddingVertical: (mobileW * 3.3) / 100,
                    }}
                  >
                    {Lang_chg.SelectNationality[config.language]}
                  </Text>
                ) : (
                  <Text
                    style={{
                      width: (mobileW * 84) / 100,
                      color: Colors.black_color,
                      // justifyContent: 'center',
                      paddingLeft: (mobileW * 1) / 100,
                      alignSelf: "center",
                      fontSize: (mobileW * 3.3) / 100,
                      fontFamily: Font.FontMedium,
                      paddingVertical: (mobileW * 3.3) / 100,
                    }}
                  >
                    {this.state.nationality}
                  </Text>
                )}
                <Image
                  style={{
                    width: (mobileW * 4) / 100,
                    height: (mobileW * 5) / 100,
                    resizeMode: "contain",
                  }}
                  source={localimag.RightArrow}
                ></Image>
              </TouchableOpacity>
              {/* who you are  */}
              <Text
                style={{
                  fontSize: (mobileW * 3.5) / 100,
                  fontFamily: Font.FontBold,
                  color: "#53A13A",
                  marginTop: (mobileW * 6) / 100,
                  marginBottom: (mobileW * 1) / 100,
                }}
              >
                {Lang_chg.WhoAreYouTryingToHire[config.language]}
              </Text>
              {/* <Text style={styles.Labeltxt}>{Lang_chg.WAY[config.language]}</Text> */}

              <View
                style={{
                  width: (mobileW * 80) / 100,
                  flexDirection: "row",
                  marginTop: (mobileW * 3) / 100,
                  marginBottom: (mobileW * 2) / 100,
                }}
              >
                <TouchableOpacity
                  onPress={() =>
                    this.setState({
                      selectType: !this.state.selectType,
                      who_are_you: 0,
                    })
                  }
                  style={{ width: (mobileW * 20) / 100, flexDirection: "row" }}
                >
                  <View style={{ width: (mobileW * 5) / 100 }}>
                    <Image
                      style={styles.image}
                      source={
                        this.state.selectType == false
                          ? localimag.checkSelected
                          : localimag.grayDot
                      }
                    ></Image>
                  </View>
                  <Text
                    style={{
                      fontSize: (mobileW * 3.4) / 100,
                      fontFamily: Font.FontBold,
                      color: Colors.lightBlck,
                    }}
                  >
                    {Lang_chg.Club[config.language]}
                  </Text>
                </TouchableOpacity>
                <TouchableOpacity
                  onPress={() =>
                    this.setState({
                      selectType: !this.state.selectType,
                      who_are_you: 1,
                    })
                  }
                  style={{ width: (mobileW * 20) / 100, flexDirection: "row" }}
                >
                  <View style={{ width: (mobileW * 5) / 100 }}>
                    <Image
                      style={styles.image}
                      source={
                        this.state.selectType == true
                          ? localimag.checkSelected
                          : localimag.grayDot
                      }
                    ></Image>
                  </View>
                  <Text
                    style={{
                      fontSize: (mobileW * 3.4) / 100,
                      fontFamily: Font.FontBold,
                      color: Colors.lightBlck,
                    }}
                  >
                    {Lang_chg.player[config.language]}
                  </Text>
                </TouchableOpacity>
              </View>
              {/* ----------name---------- */}
              <Text style={styles.Labeltxt}>
                {Lang_chg.postion[config.language]}
              </Text>
              <TouchableOpacity
                activeOpacity={1}
                onPress={() => {
                  this.setState({
                    positionArr: this.state.positionArr1,
                    modalBestProfile: true,
                  });
                }}
                style={styles.ViewText}
              >
                {this.state.best_position == "" ? (
                  <Text
                    style={{
                      width: (mobileW * 84) / 100,
                      color: Colors.GreyPlaceholder,
                      paddingLeft: (mobileW * 1) / 100,
                      alignSelf: "center",
                      fontSize: (mobileW * 3.3) / 100,
                      fontFamily: Font.FontMedium,
                      paddingVertical: (mobileW * 3.3) / 100,
                    }}
                  >
                    {Lang_chg.Select_postion[config.language]}
                  </Text>
                ) : (
                  <Text
                    style={{
                      width: (mobileW * 84) / 100,
                      color: Colors.black_color,
                      // justifyContent: 'center',
                      paddingLeft: (mobileW * 1) / 100,
                      alignSelf: "center",
                      fontSize: (mobileW * 3.3) / 100,
                      fontFamily: Font.FontMedium,
                      paddingVertical: (mobileW * 3.3) / 100,
                    }}
                  >
                    {this.state.best_position}
                  </Text>
                )}
                <Image
                  style={{
                    width: (mobileW * 4) / 100,
                    height: (mobileW * 5) / 100,
                    resizeMode: "contain",
                  }}
                  source={localimag.RightArrow}
                ></Image>
              </TouchableOpacity>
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
                    this.create_new_project();
                  }}
                >
                  <LinearGradient
                    style={{
                      width: (mobileW * 90) / 100,
                      paddingVertical: (mobileW * 3) / 100,
                      alignSelf: "center",
                      justifyContent: "center",
                      alignItems: "center",
                      borderRadius: (mobileW * 8) / 100,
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
                      {Lang_chg.Create[config.language]}
                    </Text>
                  </LinearGradient>
                </TouchableOpacity>
              </View>
            </View>
          </KeyboardAwareScrollView>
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
      </View>
    );
  }
}
export default R_Create_New_Project;

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: Colors.whiteColor,
  },
  image: {
    height: (mobileW * 3.7) / 100,
    width: (mobileW * 3.7) / 100,
    marginTop: (mobileW * 0.4) / 100,
  },
  Labeltxt: {
    fontSize: (mobileW * 3.4) / 100,
    fontFamily: Font.FontBold,
    color: Colors.lightBlck,
    marginTop: (mobileW * 4) / 100,
    marginBottom: (mobileW * 2) / 100,
  },
  ViewText: {
    flexDirection: "row",
    width: (mobileW * 90) / 100,
    alignSelf: "center",
    justifyContent: "center",
    alignItems: "center",
    borderColor: Colors.Grey4,
    borderWidth: 1,
    borderRadius: (mobileW * 1) / 100,
    //padding: mobileW * 0.2 / 100,
  },
  TextInputStyle: {
    width: (mobileW * 88) / 100,
    color: Colors.black_color,
    paddingLeft:
      config.device_type == "ios" ? (mobileW * 2) / 100 : (mobileW * 2) / 100,
    // justifyContent: 'center',
    //paddingLeft: mobileW * 1.5 / 100,
    alignSelf: "center",
    fontSize: (mobileW * 3.3) / 100,
    fontFamily: Font.FontMedium,
    paddingVertical:
      config.device_type == "ios"
        ? (mobileW * 3.2) / 100
        : (mobileW * 2.4) / 100,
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
  BottomLine: {
    width: (mobileW * 90) / 100,
    alignSelf: "center",
    borderBottomWidth: 0.4,
    borderBottomColor: Colors.black_color,
    marginTop: (mobileH * 1) / 100,
  },
});
